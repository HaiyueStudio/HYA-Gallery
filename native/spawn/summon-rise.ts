// Native port of spawn/summon-rise; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1944{v_length:f64=NaN;}
class Record2864{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record4733{v_w:f64=NaN;v_h:f64=NaN;v_part:Uint8Array=changetype<Uint8Array>(0);v_amb:Float32Array=changetype<Float32Array>(0);v_down:Float32Array=changetype<Float32Array>(0);v_rim:Float32Array=changetype<Float32Array>(0);v_crease:Uint8Array=changetype<Uint8Array>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_eyes:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_tusks:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_glints:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);}
class Record1448{v_palette:Array<f64>=changetype<Array<f64>>(0);v_body:Array<f64>=changetype<Array<f64>>(0);v_horn:Array<f64>=changetype<Array<f64>>(0);v_stone:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record5074{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record5141{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record5153{v_length:f64=NaN;}
class Record5159{v_a:f64=NaN;v_g:Array<Array<Array<f64>|null>>|null=null;}
class Record5551{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record2078{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_dusted:bool=false;has_v_dusted:bool=false;}
class support_Class616{v_list:Array<Record2078|null>=changetype<Array<Record2078|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record5141=$object9248()){(this.v_list = []);
(this.v_ground = ($nullish9249=support_opts_622.v_ground,($nullish9249==null?(support_fn625):$nullish9249)));}
add(support_b_632:Record2078|null=null):void{let support_life_634:f64=($nullish9231=support_b_632!.v_life,(isNaN($nullish9231)?1.0:$nullish9231));
this.v_list.push($object9232(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record2078|null=$get9234(this.v_list,support_i_646);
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
if(($logical9236=($logical9235=(support_b_648!.v_g <= f64(0.0)),$logical9235?true:(support_b_648!.v_y < f64(support_floor_650))),$logical9236?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical9237=(support_b_648!.v_bounce > f64(0.0)),$logical9237?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items9238=this.v_list;for(let $i9239:i32=0;$i9239<$items9238.length;$i9239++){let support_b_660:Record2078|null=$items9238[$i9239];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array9241(((($nullish9242=support_b_660!.v_ramp,($nullish9242==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish9242))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get9243(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get9244(support_R_670,(f64(support_n_672) - f64(1.0))):$get9245(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get9246(support_R_670,(f64(support_n_672) - f64(3.0))):$get9247(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record2021{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2033{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical8923:bool=false;
let $logical8932:f64=NaN;
let $logical8933:f64=NaN;
let $logical8952:bool=false;
let $nullish8960:f64=NaN;
let $nullish8961:f64=NaN;
let $logical8962:bool=false;
let $logical8963:bool=false;
let $logical8964:bool=false;
let $logical8965:bool=false;
let $logical8967:bool=false;
let $logical8969:bool=false;
let $logical8970:bool=false;
let $logical8978:bool=false;
let $logical8979:bool=false;
let $logical8980:bool=false;
let $logical8981:bool=false;
let $logical8982:bool=false;
let $logical8989:bool=false;
let $logical8990:bool=false;
let $logical8991:bool=false;
let $logical9015:bool=false;
let $logical9016:bool=false;
let $logical9017:bool=false;
let $logical9019:bool=false;
let $logical9022:bool=false;
let $logical9024:bool=false;
let $logical9027:f64=NaN;
let $logical9028:bool=false;
let $logical9033:bool=false;
let $logical9034:bool=false;
let $logical9035:bool=false;
let $logical9036:bool=false;
let $logical9065:bool=false;
let $logical9067:bool=false;
let $logical9073:bool=false;
let $logical9074:bool=false;
let $logical9076:bool=false;
let $logical9077:bool=false;
let $logical9078:bool=false;
let $logical9081:bool=false;
let $logical9082:bool=false;
let $logical9092:bool=false;
let $logical9093:bool=false;
let $logical9109:bool=false;
let $logical9110:bool=false;
let $logical9127:bool=false;
let $logical9128:bool=false;
let $logical9133:bool=false;
let $logical9148:bool=false;
let $logical9184:bool=false;
let $logical9187:bool=false;
let $logical9190:bool=false;
let $logical9196:bool=false;
let $logical9198:bool=false;
let $logical9201:bool=false;
let $logical9207:bool=false;
let $logical9213:bool=false;
let $logical9221:bool=false;
let $logical9223:bool=false;
let $logical9226:bool=false;
let $nullish9231:f64=NaN;
let $logical9235:bool=false;
let $logical9236:bool=false;
let $logical9237:bool=false;
let $nullish9240:Array<f64>=changetype<Array<f64>>(0);
let $nullish9242:Array<f64>=changetype<Array<f64>>(0);
let $nullish9249:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_H_1373:f64=NaN;
let scene_fade_1369:f64=NaN;
let scene_hw_1346:f64=NaN;
let scene_na_1318:Array<f64>=changetype<Array<f64>>(0);
let scene_ta_1316:Array<f64>=changetype<Array<f64>>(0);
let scene_mid_1314:f64=NaN;
let scene_topEdge_1170:(()=>Array<Array<f64>>)=changetype<(()=>Array<Array<f64>>)>(0);
let scene_once_1161:((a0:string,a1:f64)=>Map<string,bool>)=changetype<((a0:string,a1:f64)=>Map<string,bool>)>(0);
let scene_left_1152:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_done_1150:Map<string,bool>=changetype<Map<string,bool>>(0);
let scene_t_1148:f64=NaN;
let scene_heat_1141:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_rise_1128:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_cracks_1116:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);
let scene_runes_1107:Array<Record5159>=changetype<Array<Record5159>>(0);
let scene_lights_1105:Lights=changetype<Lights>(0);
let scene_rocks_1103:support_Class616=changetype<support_Class616>(0);
let scene_RUB_1101:Array<f64>=changetype<Array<f64>>(0);
let scene_ps_1099:Particles=changetype<Particles>(0);
let scene_R_1092:Rng=changetype<Rng>(0);
let scene_DUST_1090:f64=NaN;
let scene_ST_1088:Array<f64>=changetype<Array<f64>>(0);
let scene_HR_1086:Array<f64>=changetype<Array<f64>>(0);
let scene_SH_1084:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1082:Array<f64>=changetype<Array<f64>>(0);
let scene_B_1019:Float32Array=changetype<Float32Array>(0);
let scene_s_951:f64=NaN;
let scene_crease_1010:Uint8Array=changetype<Uint8Array>(0);
let scene_down_1006:Float32Array=changetype<Float32Array>(0);
let scene_amb_1004:Float32Array=changetype<Float32Array>(0);
let scene_blur_975:((a0:Uint8Array|null)=>Float32Array)=changetype<((a0:Uint8Array|null)=>Float32Array)>(0);
let scene_on_966:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_part_960:Uint8Array=changetype<Uint8Array>(0);
let scene_ell_884:((a0:f64,a1:f64,a2:f64,a3:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>void)>(0);
let scene_put_875:((a0:f64,a1:f64)=>void)=changetype<((a0:f64,a1:f64)=>void)>(0);
let scene_cur_873:Uint8Array|null=null;
let scene_C_866:f64=NaN;
let scene_N_864:f64=NaN;
let scene_H_862:f64=NaN;
let scene_W_860:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical8923=(numbers_t_412 <= f64(numbers_t0_413)),$logical8923?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array8924((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object8925()):Array<Array<f64>|null>{const $bind8926:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind8926.v_jag)?0.22:$bind8926.v_jag);let shape_depth_482:f64=(isNaN($bind8926.v_depth)?5.0:$bind8926.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get8927(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind8929:Array<f64>|null=$get8928(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind8929![0];let shape_ay_495:f64=$bind8929![1];const $bind8931:Array<f64>|null=$get8930(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind8931![0];let shape_by_500:f64=$bind8931![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push8935(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical8932=shape_L_506,truth($logical8932)?$logical8932:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical8933=shape_L_506,truth($logical8933)?$logical8933:1.0)))))) * f64(shape_off_508))))],$get8934(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object8936()):Array<Array<Array<f64>|null>>{const $bind8937:Record511=$arg2;let shape_count_518:f64=(isNaN($bind8937.v_count)?3.0:$bind8937.v_count);let shape_len_520:f64=(isNaN($bind8937.v_len)?20.0:$bind8937.v_len);let shape_jag_522:f64=(isNaN($bind8937.v_jag)?0.3:$bind8937.v_jag);let shape_spread_524:f64=(isNaN($bind8937.v_spread)?0.9:$bind8937.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind8939:Array<f64>|null=$get8938(shape_path_516,shape_i_530);let shape_x_533:f64=$bind8939![0];let shape_y_535:f64=$bind8939![1];const $bind8941:Array<f64>|null=$get8940(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind8941![0];let shape_py_540:f64=$bind8941![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object8942(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from8947(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array8949((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get8950(support_R_704,(f64(support_n_706) - f64(2.0))):$get8951(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical8952=(support_r_736 <= f64(0.0)),$logical8952?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array8953((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get8954(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get8955(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get8956(support_R_747,(f64(support_n_749) - f64(3.0))):$get8957(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2864=$object8958()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array8959((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish8960=support_opts_783.v_a,(isNaN($nullish8960)?1.0:$nullish8960));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish8961=support_opts_783.v_glint,(isNaN($nullish8961)?-(1.0):$nullish8961));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical8965=($logical8963=($logical8962=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical8962?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical8963?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical8965?true:(($logical8964=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical8964?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get8966(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical8967=(support_glint_802 >= f64(0.0)),$logical8967?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get8968(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical8970=($logical8969=(support_u_813 >= f64(0.0)),$logical8969?(support_u_813 <= f64(1.0)):false),$logical8970?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function scene_beast_833():Record4733{scene_W_860=46.0;scene_H_862=46.0;scene_N_864=(f64(scene_W_860) * f64(scene_H_862));scene_C_866=22.5;let scene_parts_868:Array<Uint8Array|null>=$array8971((scene_PARTS_855)!,scene_fn871);
scene_cur_873=null;
scene_put_875=scene_fn880;
scene_ell_884=scene_fn891;
let scene_stroke_905:((a0:Array<Array<f64>|null>,a1:f64,a2:f64)=>void)=scene_fn911;
const $bind8972:Array<Uint8Array|null>=scene_parts_868;let scene_HEAD_935:Uint8Array|null=$bind8972[0];let scene_HORNS_937:Uint8Array|null=$bind8972[1];let scene_ARMS_939:Uint8Array|null=$bind8972[2];let scene_SHOULDERS_941:Uint8Array|null=$bind8972[3];let scene_CHEST_943:Uint8Array|null=$bind8972[4];let scene_WAIST_945:Uint8Array|null=$bind8972[5];let scene_LEGS_947:Uint8Array|null=$bind8972[6];let scene_TAIL_949:Uint8Array|null=$bind8972[7];
{const $items8973=[-(1.0),1.0];for(let $i8974:i32=0;$i8974<$items8973.length;$i8974++){scene_s_951=$items8973[$i8974];{let scene_X_953:((a0:f64)=>f64)=scene_fn957;
(scene_cur_873 = scene_HORNS_937);
scene_stroke_905([[scene_X_953(4.0),11.0],[scene_X_953(8.0),8.0],[scene_X_953(12.0),6.5],[scene_X_953(15.0),4.0],[scene_X_953(16.0),1.5],[scene_X_953(15.2),0.0]],2.3,0.45);
(scene_cur_873 = scene_SHOULDERS_941);
scene_ell_884(scene_X_953(10.0),16.0,7.0,5.0);
scene_ell_884(scene_X_953(8.5),19.5,5.5,4.2);
(scene_cur_873 = scene_ARMS_939);
scene_stroke_905([[scene_X_953(14.5),16.5],[scene_X_953(17.5),22.0],[scene_X_953(18.5),28.0]],4.0,3.2);
scene_stroke_905([[scene_X_953(18.5),28.0],[scene_X_953(19.0),33.0],[scene_X_953(19.2),36.5]],3.4,2.8);
scene_ell_884(scene_X_953(19.2),37.8,3.0,2.3);
scene_stroke_905([[scene_X_953(17.2),39.0],[scene_X_953(16.6),41.8]],0.9,0.4);
scene_stroke_905([[scene_X_953(19.2),39.5],[scene_X_953(19.3),42.6]],0.9,0.4);
scene_stroke_905([[scene_X_953(21.2),38.8],[scene_X_953(22.0),41.4]],0.9,0.4);
(scene_cur_873 = scene_LEGS_947);
scene_stroke_905([[scene_X_953(5.5),31.0],[scene_X_953(8.0),37.0],[scene_X_953(7.5),42.0]],4.0,3.0);
scene_ell_884(scene_X_953(8.5),44.3,4.2,1.7);}}}
(scene_cur_873 = scene_TAIL_949);
scene_stroke_905([[scene_C_866,30.0],[(f64(scene_C_866) + f64(0.5)),36.0],[(f64(scene_C_866) + f64(2.5)),41.5],[(f64(scene_C_866) + f64(7.0)),44.6],[(f64(scene_C_866) + f64(12.5)),44.2],[(f64(scene_C_866) + f64(14.5)),42.5]],2.3,0.6);
(scene_cur_873 = scene_CHEST_943);
scene_ell_884(scene_C_866,22.5,8.2,7.5);
(scene_cur_873 = scene_WAIST_945);
scene_ell_884(scene_C_866,29.5,6.2,4.5);
(scene_cur_873 = scene_HEAD_935);
scene_ell_884(scene_C_866,12.5,5.2,4.6);
scene_ell_884(scene_C_866,16.0,4.2,2.8);
scene_part_960=new Uint8Array(i32(scene_N_864));
{let scene_i_962:f64=0.0;for(;(scene_i_962 < f64(scene_N_864));scene_i_962++){let scene_k_964:f64=0.0;for(;(scene_k_964 < f64(scene_parts_868.length));scene_k_964++)if(truth($get8975($get8976(scene_parts_868,scene_k_964),scene_i_962))){scene_part_960[i32(scene_i_962)]=u8((f64(scene_k_964) + f64(1.0)));
break;}}}
scene_on_966=scene_fn971;
scene_blur_975=scene_fn979;
scene_amb_1004=new Float32Array(i32(scene_N_864));scene_down_1006=new Float32Array(i32(scene_N_864));let scene_rim_1008:Float32Array=new Float32Array(i32(scene_N_864));scene_crease_1010=new Uint8Array(i32(scene_N_864));
$array8977((scene_parts_868)!,scene_fn1015);
{let scene_y_1055:f64=0.0;for(;(scene_y_1055 < f64(scene_H_862));scene_y_1055++){let scene_x_1057:f64=0.0;for(;(scene_x_1057 < f64(scene_W_860));scene_x_1057++){if(!(scene_on_966(scene_x_1057,scene_y_1055)))continue;
let scene_k_1059:f64=(!(scene_on_966(scene_x_1057,(f64(scene_y_1055) + f64(1.0))))?1.0:(!(scene_on_966(scene_x_1057,(f64(scene_y_1055) + f64(2.0))))?0.5:0.0));
scene_rim_1008[i32((f64((f64(scene_y_1055) * f64(scene_W_860))) + f64(scene_x_1057)))]=f32((($logical8978=(Math.abs((f64((f64(scene_x_1057) + f64(0.5))) - f64(scene_C_866))) < f64(7.0)),$logical8978?(scene_y_1055 > f64(27.0)):false)?(f64(scene_k_1059) * f64(0.3)):scene_k_1059));}}}
let scene_outline_1061:Array<Array<f64>>=[];
{let scene_y_1063:f64=-(1.0);for(;(scene_y_1063 <= f64(scene_H_862));scene_y_1063++){let scene_x_1065:f64=-(1.0);for(;(scene_x_1065 <= f64(scene_W_860));scene_x_1065++)if(($logical8982=!(scene_on_966(scene_x_1065,scene_y_1063)),$logical8982?(($logical8981=($logical8980=($logical8979=scene_on_966((f64(scene_x_1065) - f64(1.0)),scene_y_1063),$logical8979?true:scene_on_966((f64(scene_x_1065) + f64(1.0)),scene_y_1063)),$logical8980?true:scene_on_966(scene_x_1065,(f64(scene_y_1063) - f64(1.0)))),$logical8981?true:scene_on_966(scene_x_1065,(f64(scene_y_1063) + f64(1.0))))):false))scene_outline_1061.push([scene_x_1065,scene_y_1063]);}}
let scene_eyes_1067:Array<Array<f64>>=[];let scene_tusks_1069:Array<Array<f64>>=[];
{const $items8984=[-(1.0),1.0];for(let $i8985:i32=0;$i8985<$items8984.length;$i8985++){let scene_s_1071:f64=$items8984[$i8985];{$push8986(scene_eyes_1067,[round((f64((f64(scene_C_866) + f64((f64(scene_s_1071) * f64(2.2))))) - f64(0.5))),12.0],[round((f64((f64(scene_C_866) + f64((f64(scene_s_1071) * f64(3.2))))) - f64(0.5))),12.0]);
$push8987(scene_tusks_1069,[round((f64((f64(scene_C_866) + f64((f64(scene_s_1071) * f64(3.4))))) - f64(0.5))),16.0],[round((f64((f64(scene_C_866) + f64((f64(scene_s_1071) * f64(3.6))))) - f64(0.5))),15.0]);}}}
return $object8988(scene_W_860,scene_H_862,scene_part_960,scene_amb_1004,scene_down_1006,scene_rim_1008,scene_crease_1010,scene_outline_1061,scene_eyes_1067,scene_tusks_1069,[[(f64(round((f64((f64(scene_C_866) - f64(2.7))) - f64(0.5)))) - f64((f64(scene_W_860) / f64(2.0)))),(f64(12.0) - f64(scene_H_862))],[(f64(round((f64((f64(scene_C_866) + f64(2.7))) - f64(0.5)))) - f64((f64(scene_W_860) / f64(2.0)))),(f64(12.0) - f64(scene_H_862))]]);
return changetype<Record4733>(0);}
function scene_fn871($arg0:string="",$arg1:f64=NaN,$arg2:Array<string>=changetype<Array<string>>(0)):Uint8Array|null{return new Uint8Array(i32(scene_N_864));
return null;}
function scene_fn880(scene_x_881:f64=NaN,scene_y_882:f64=NaN):void{((scene_x_881 = round(scene_x_881)) , (scene_y_882 = round(scene_y_882)));
if(($logical8991=($logical8990=($logical8989=(scene_x_881 >= f64(0.0)),$logical8989?(scene_y_882 >= f64(0.0)):false),$logical8990?(scene_x_881 < f64(scene_W_860)):false),$logical8991?(scene_y_882 < f64(scene_H_862)):false))scene_cur_873![i32((f64((f64(scene_y_882) * f64(scene_W_860))) + f64(scene_x_881)))]=u8(1.0);}
function scene_fn891(scene_cx_892:f64=NaN,scene_cy_893:f64=NaN,scene_rx_894:f64=NaN,scene_ry_895:f64=NaN):void{{let scene_y_897:f64=Math.floor((f64(scene_cy_893) - f64(scene_ry_895)));for(;(scene_y_897 <= f64(Math.ceil((f64(scene_cy_893) + f64(scene_ry_895)))));scene_y_897++){let scene_x_899:f64=Math.floor((f64(scene_cx_892) - f64(scene_rx_894)));for(;(scene_x_899 <= f64(Math.ceil((f64(scene_cx_892) + f64(scene_rx_894)))));scene_x_899++){let scene_dx_901:f64=(f64(((f64((f64(scene_x_899) + f64(0.5))) - f64(scene_cx_892)))) / f64(scene_rx_894));let scene_dy_903:f64=(f64(((f64((f64(scene_y_897) + f64(0.5))) - f64(scene_cy_893)))) / f64(scene_ry_895));
if(((f64((f64(scene_dx_901) * f64(scene_dx_901))) + f64((f64(scene_dy_903) * f64(scene_dy_903)))) <= f64(1.0)))scene_put_875(scene_x_899,scene_y_897);}}}}
function scene_fn911(scene_pts_912:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),scene_r0_913:f64=NaN,scene_r1_914:f64=NaN):void{let scene_L_916:Array<f64>=[];
let scene_total_918:f64=0.0;
{let scene_i_920:f64=1.0;for(;(scene_i_920 < f64(scene_pts_912.length));scene_i_920++)(scene_total_918 += (scene_L_916[i32((f64(scene_i_920) - f64(1.0)))] = hypot((f64($get8992($get8993(scene_pts_912,scene_i_920),0.0)) - f64($get8994($get8995(scene_pts_912,(f64(scene_i_920) - f64(1.0))),0.0))),(f64($get8996($get8997(scene_pts_912,scene_i_920),1.0)) - f64($get8998($get8999(scene_pts_912,(f64(scene_i_920) - f64(1.0))),1.0))))));}
{let scene_i_922:f64=1.0;let scene_acc_924:f64=0.0;for(;(scene_i_922 < f64(scene_pts_912.length));((scene_acc_924 += $get9000(scene_L_916,(f64(scene_i_922) - f64(1.0)))) , scene_i_922++)){let scene_n_926:f64=(f64(Math.ceil((f64($get9001(scene_L_916,(f64(scene_i_922) - f64(1.0)))) * f64(3.0)))) + f64(1.0));
{let scene_j_928:f64=0.0;for(;(scene_j_928 <= f64(scene_n_926));scene_j_928++){let scene_u_930:f64=(f64(scene_j_928) / f64(scene_n_926));let scene_r_932:f64=(f64(scene_r0_913) + f64((f64(((f64(scene_r1_914) - f64(scene_r0_913)))) * f64(((f64(((f64(scene_acc_924) + f64((f64($get9002(scene_L_916,(f64(scene_i_922) - f64(1.0)))) * f64(scene_u_930)))))) / f64(scene_total_918)))))));
scene_ell_884((f64($get9003($get9004(scene_pts_912,(f64(scene_i_922) - f64(1.0))),0.0)) + f64((f64(((f64($get9005($get9006(scene_pts_912,scene_i_922),0.0)) - f64($get9007($get9008(scene_pts_912,(f64(scene_i_922) - f64(1.0))),0.0))))) * f64(scene_u_930)))),(f64($get9009($get9010(scene_pts_912,(f64(scene_i_922) - f64(1.0))),1.0)) + f64((f64(((f64($get9011($get9012(scene_pts_912,scene_i_922),1.0)) - f64($get9013($get9014(scene_pts_912,(f64(scene_i_922) - f64(1.0))),1.0))))) * f64(scene_u_930)))),scene_r_932,scene_r_932);}}}}}
function scene_fn957(scene_d_958:f64=NaN):f64{return (f64(scene_C_866) + f64((f64(scene_s_951) * f64(scene_d_958))));
return NaN;}
function scene_fn971(scene_x_972:f64=NaN,scene_y_973:f64=NaN):bool{return ($logical9019=($logical9017=($logical9016=($logical9015=(scene_x_972 >= f64(0.0)),$logical9015?(scene_y_973 >= f64(0.0)):false),$logical9016?(scene_x_972 < f64(scene_W_860)):false),$logical9017?(scene_y_973 < f64(scene_H_862)):false),$logical9019?($get9018(scene_part_960,(f64((f64(scene_y_973) * f64(scene_W_860))) + f64(scene_x_972))) > f64(0.0)):false);
return false;}
function scene_fn979(scene_src_980:Uint8Array|null=null):Float32Array{let scene_a_982:Float32Array=$typedfrom9021(scene_src_980);let scene_b_984:Float32Array=new Float32Array(i32(scene_N_864));
{let scene_pass_986:f64=0.0;for(;(scene_pass_986 < f64(2.0));scene_pass_986++){{let scene_y_988:f64=0.0;for(;(scene_y_988 < f64(scene_H_862));scene_y_988++){let scene_x_990:f64=0.0;for(;(scene_x_990 < f64(scene_W_860));scene_x_990++){let scene_s_992:f64=0.0;
{let scene_d_994:f64=-(2.0);for(;(scene_d_994 <= f64(2.0));scene_d_994++)(scene_s_992 += (($logical9022=((f64(scene_x_990) + f64(scene_d_994)) >= f64(0.0)),$logical9022?((f64(scene_x_990) + f64(scene_d_994)) < f64(scene_W_860)):false)?$get9023(scene_a_982,(f64((f64((f64(scene_y_988) * f64(scene_W_860))) + f64(scene_x_990))) + f64(scene_d_994))):0.0));}
scene_b_984[i32((f64((f64(scene_y_988) * f64(scene_W_860))) + f64(scene_x_990)))]=f32((f64(scene_s_992) / f64(5.0)));}}}
{let scene_y_996:f64=0.0;for(;(scene_y_996 < f64(scene_H_862));scene_y_996++){let scene_x_998:f64=0.0;for(;(scene_x_998 < f64(scene_W_860));scene_x_998++){let scene_s_1000:f64=0.0;
{let scene_d_1002:f64=-(2.0);for(;(scene_d_1002 <= f64(2.0));scene_d_1002++)(scene_s_1000 += (($logical9024=((f64(scene_y_996) + f64(scene_d_1002)) >= f64(0.0)),$logical9024?((f64(scene_y_996) + f64(scene_d_1002)) < f64(scene_H_862)):false)?$get9025(scene_b_984,(f64((f64(((f64(scene_y_996) + f64(scene_d_1002)))) * f64(scene_W_860))) + f64(scene_x_998))):0.0));}
scene_a_982[i32((f64((f64(scene_y_996) * f64(scene_W_860))) + f64(scene_x_998)))]=f32((f64(scene_s_1000) / f64(5.0)));}}}}}
return scene_a_982;
return changetype<Float32Array>(0);}
function scene_fn1015(scene_pm_1016:Uint8Array|null=null,scene_k_1017:f64=NaN,$arg2:Array<Uint8Array|null>=changetype<Array<Uint8Array|null>>(0)):void{scene_B_1019=scene_blur_975(scene_pm_1016);let scene_at_1021:((a0:f64,a1:f64)=>f64)=scene_fn1026;
{let scene_y_1030:f64=0.0;for(;(scene_y_1030 < f64(scene_H_862));scene_y_1030++){let scene_x_1032:f64=0.0;for(;(scene_x_1032 < f64(scene_W_860));scene_x_1032++){let scene_i_1034:f64=(f64((f64(scene_y_1030) * f64(scene_W_860))) + f64(scene_x_1032));
if(($get9026(scene_part_960,scene_i_1034) != (f64(scene_k_1017) + f64(1.0))))continue;
let scene_gx_1036:f64=(f64(scene_at_1021((f64(scene_x_1032) + f64(1.0)),scene_y_1030)) - f64(scene_at_1021((f64(scene_x_1032) - f64(1.0)),scene_y_1030)));let scene_gy_1038:f64=(f64(scene_at_1021(scene_x_1032,(f64(scene_y_1030) + f64(1.0)))) - f64(scene_at_1021(scene_x_1032,(f64(scene_y_1030) - f64(1.0)))));let scene_g_1040:f64=($logical9027=hypot(scene_gx_1036,scene_gy_1038),truth($logical9027)?$logical9027:0.000001);
let scene_ox_1042:f64=(f64(-(scene_gx_1036)) / f64(scene_g_1040));let scene_oy_1044:f64=(f64(-(scene_gy_1038)) / f64(scene_g_1040));let scene_e_1046:f64=clamp((f64(scene_g_1040) / f64(0.28)));
scene_amb_1004[i32(scene_i_1034)]=f32((f64(0.42) + f64((f64(scene_e_1046) * f64(((f64((f64((f64((f64(0.4) * f64(Math.max(0.0,-(scene_oy_1044))))) + f64((f64(0.14) * f64(Math.max(0.0,-(scene_ox_1042))))))) - f64((f64(0.3) * f64(Math.max(0.0,scene_oy_1044)))))) - f64((f64(0.08) * f64(Math.max(0.0,scene_ox_1042)))))))))));
scene_down_1006[i32(scene_i_1034)]=f32((f64((f64(scene_e_1046) * f64(Math.max(0.0,scene_oy_1044)))) * f64(((($logical9028=(Math.abs((f64((f64(scene_x_1032) + f64(0.5))) - f64(scene_C_866))) < f64(7.0)),$logical9028?(scene_y_1030 > f64(27.0)):false)?0.3:1.0)))));
{const $items9029=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i9030:i32=0;$i9030<$items9029.length;$i9030++){const $bind9031:Array<f64>=$items9029[$i9030];let scene_dx_1049:f64=$bind9031[0];let scene_dy_1051:f64=$bind9031[1];{let scene_j_1053:f64=(f64((f64((f64(((f64(scene_y_1030) + f64(scene_dy_1051)))) * f64(scene_W_860))) + f64(scene_x_1032))) + f64(scene_dx_1049));
if(($logical9033=scene_on_966((f64(scene_x_1032) + f64(scene_dx_1049)),(f64(scene_y_1030) + f64(scene_dy_1051))),$logical9033?($get9032(scene_part_960,scene_j_1053) > f64((f64(scene_k_1017) + f64(1.0)))):false))scene_crease_1010[i32(scene_i_1034)]=u8(1.0);}}}}}}}
function scene_fn1026(scene_x_1027:f64=NaN,scene_y_1028:f64=NaN):f64{return ((($logical9036=($logical9035=($logical9034=(scene_x_1027 >= f64(0.0)),$logical9034?(scene_y_1028 >= f64(0.0)):false),$logical9035?(scene_x_1027 < f64(scene_W_860)):false),$logical9036?(scene_y_1028 < f64(scene_H_862)):false)?$get9037(scene_B_1019,(f64((f64(scene_y_1028) * f64(scene_W_860))) + f64(scene_x_1027))):0.0));
return NaN;}
function scene_create_835(scene_o_1080:Record1448=changetype<Record1448>(0)):Record5551{scene_C_1082=fit(scene_o_1080.v_palette,8.0);scene_SH_1084=fit(scene_o_1080.v_body,5.0);scene_HR_1086=fit(scene_o_1080.v_horn,5.0);scene_ST_1088=fit(scene_o_1080.v_stone,5.0);scene_DUST_1090=mix($get9038(scene_ST_1088,2.0),hex(-8885126.0),0.45);scene_R_1092=new Rng(scene_o_1080.v_seed);let scene_floor_1094:((a0:f64)=>f64)=scene_fn1097;
scene_ps_1099=new Particles(scene_R_1092,scene_floor_1094,[$get9044(scene_C_1082,6.0),$get9045(scene_C_1082,5.0),$get9046(scene_C_1082,4.0),$get9047(scene_C_1082,3.0)],0);
scene_RUB_1101=[$get9048(scene_ST_1088,0.0),$get9049(scene_ST_1088,1.0),mix($get9050(scene_ST_1088,2.0),$get9051(scene_C_1082,2.0),0.3),mix($get9052(scene_ST_1088,3.0),$get9053(scene_C_1082,4.0),0.3),mix($get9054(scene_ST_1088,4.0),$get9055(scene_C_1082,5.0),0.35)];
scene_rocks_1103=new support_Class616($object9056(scene_floor_1094));scene_lights_1105=new Lights();
scene_runes_1107=$from9059(12.0,scene_fn1112);
scene_cracks_1116=[];
{let scene_i_1118:f64=0.0;for(;(scene_i_1118 < f64(7.0));scene_i_1118++){let scene_a_1120:f64=(f64((f64(((f64(scene_i_1118) / f64(7.0)))) * f64(TAU))) + f64(scene_R_1092.range(-(0.25),0.25)));let scene_r_1122:f64=3.0;
let scene_pts_1124:Array<Array<f64>|null>=[[0.0,0.0]];
let scene_len_1126:f64=scene_R_1092.range((f64(scene_R1_853) * f64(0.6)),(f64(scene_R1_853) * f64(1.05)));
while((scene_r_1122 < f64(scene_len_1126))){(scene_r_1122 += scene_R_1092.range(2.0,4.0));
(scene_a_1120 += scene_R_1092.range(-(0.3),0.3));
scene_pts_1124.push([(f64(cos(scene_a_1120)) * f64(scene_r_1122)),(f64((f64(sin(scene_a_1120)) * f64(scene_r_1122))) * f64(scene_SY_849))]);}
scene_cracks_1116.push(scene_pts_1124);}}
scene_rise_1128=scene_fn1132;
scene_heat_1141=scene_fn1145;
scene_t_1148=0.0;
scene_done_1150=new Map<string,bool>();
scene_left_1152=scene_fn1157;
scene_once_1161=scene_fn1166;
scene_topEdge_1170=scene_fn1173;
return $object9062(scene_fn1187,scene_fn1271,scene_fn1360);
return changetype<Record5551>(0);}
function scene_fn1097($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1112(scene___1113:f64=NaN,scene_i_1114:f64=NaN):Record5159{return ($object9063((f64((f64(((f64(scene_i_1114) / f64(12.0)))) * f64(TAU))) + f64(0.13)),$get9064(scene_GLYPHS_1075,(f64(((f64((f64(scene_i_1114) * f64(5.0))) + f64(2.0)))) % f64(scene_GLYPHS_1075.length)))));
return changetype<Record5159>(0);}
function scene_fn1132(scene_t_1133:f64=NaN):f64{if((scene_t_1133 < f64(scene_BREAK_843)))return 0.0;
let scene_a_1135:f64=(f64(ease_outCubic(clamp((f64(((f64(scene_t_1133) - f64(scene_BREAK_843)))) / f64(0.4))))) * f64(0.56));let scene_sag_1137:f64=(f64(0.04) * f64(sin((f64(Math.PI) * f64(clamp((f64(((f64((f64(scene_t_1133) - f64(scene_BREAK_843))) - f64(0.42)))) / f64(0.3))))))));
let scene_b_1139:f64=(f64(ease_outBack(clamp((f64(((f64((f64(scene_t_1133) - f64(scene_BREAK_843))) - f64(0.62)))) / f64(0.45))),1.4)) * f64(0.44));
return (f64((f64(scene_a_1135) - f64(scene_sag_1137))) + f64(scene_b_1139));
return NaN;}
function scene_fn1145(scene_t_1146:f64=NaN):f64{return (f64((f64((f64(smooth(0.0,scene_IGN_839,scene_t_1146)) * f64(((f64(1.0) - f64(smooth(scene_FADE_847,(f64(scene_FADE_847) + f64(0.8)),scene_t_1146))))))) * f64(((f64(1.0) - f64((f64(0.25) * f64(smooth((f64(scene_EYES_845) + f64(0.2)),(f64(scene_EYES_845) + f64(0.9)),scene_t_1146))))))))) * f64(((f64((f64((f64(0.85) + f64((f64(0.15) * f64(noise((f64(scene_t_1146) * f64(9.0)),3.0)))))) + f64((f64(0.5) * f64(exp((f64(-((pow(((f64(scene_t_1146) - f64(scene_BREAK_843))),2.0)))) / f64(0.02)))))))) + f64((f64(0.3) * f64(exp((f64(-((pow(((f64(scene_t_1146) - f64(scene_EYES_845))),2.0)))) / f64(0.01))))))))));
return NaN;}
function scene_fn1157(scene_a_1158:f64=NaN,scene_b_1159:f64=NaN):f64{return Math.max(0.05,Math.min(scene_R_1092.range(scene_a_1158,scene_b_1159),(f64((f64(4.6) - f64(0.1))) - f64(scene_t_1148))));
return NaN;}
function scene_fn1166(scene_k_1167:string="",scene_at_1168:f64=NaN):Map<string,bool>{return ($logical9067=($logical9065=!((scene_done_1150.has(scene_k_1167)?scene_done_1150.get(scene_k_1167):false)),$logical9065?(scene_t_1148 >= f64(scene_at_1168)):false),$logical9067?scene_done_1150.set(scene_k_1167,true):changetype<Map<string,bool>>(0));
return changetype<Map<string,bool>>(0);}
function scene_fn1173():Array<Array<f64>>{let scene_off_1175:f64=(f64(scene_BEAST_1073.v_h) * f64(((f64(1.0) - f64(scene_rise_1128(scene_t_1148))))));let scene_pts_1177:Array<Array<f64>>=[];
{let scene_x_1179:f64=0.0;for(;(scene_x_1179 < f64(scene_BEAST_1073.v_w));scene_x_1179++){let scene_y_1181:f64=0.0;for(;(scene_y_1181 < f64(scene_BEAST_1073.v_h));scene_y_1181++)if(truth($get9068(scene_BEAST_1073.v_part,(f64((f64(scene_y_1181) * f64(scene_BEAST_1073.v_w))) + f64(scene_x_1179))))){let scene_ly_1183:f64=(f64((f64(scene_y_1181) - f64(scene_BEAST_1073.v_h))) + f64(scene_off_1175));
if((scene_ly_1183 < f64(0.0)))scene_pts_1177.push([(f64(scene_x_1179) - f64((f64(scene_BEAST_1073.v_w) / f64(2.0)))),scene_ly_1183]);
break;}}}
return scene_pts_1177;
return changetype<Array<Array<f64>>>(0);}
function scene_fn1187(scene_dt_1188:f64=NaN):void{(scene_t_1148 += scene_dt_1188);
let scene_h_1190:f64=scene_heat_1141(scene_t_1148);
if((scene_t_1148 < f64(scene_IGN_839))){let scene_ph_1192:f64=(f64(((f64(scene_t_1148) / f64(scene_IGN_839)))) * f64(Math.PI));
{const $items9070=[-(1.0),1.0];for(let $i9071:i32=0;$i9071<$items9070.length;$i9071++){let scene_s_1194:f64=$items9070[$i9071];{let scene_a_1196:f64=(f64((f64(Math.PI) / f64(2.0))) + f64((f64(scene_s_1194) * f64(scene_ph_1192))));
let scene_y_1198:f64=(f64((f64(sin(scene_a_1196)) * f64(scene_R0_851))) * f64(scene_SY_849));
if(scene_R_1092.chance(0.5))((scene_y_1198 < f64(-(0.5)))?scene_ps_1099.spawn(0.0,(f64(cos(scene_a_1196)) * f64(scene_R0_851)),scene_y_1198,scene_R_1092.range(-(40.0),40.0),-(scene_R_1092.range(40.0,130.0)),scene_R_1092.range(0.2,0.45)):scene_ps_1099.spawn(7.0,(f64(cos(scene_a_1196)) * f64(scene_R0_851)),scene_y_1198,scene_R_1092.range(-(20.0),20.0),-(scene_R_1092.range(30.0,70.0)),scene_R_1092.range(0.3,0.6),$get9072(scene_C_1082,6.0),1.4));}}}}
if(($logical9074=($logical9073=(scene_t_1148 > f64(0.2)),$logical9073?(scene_t_1148 < f64((f64(scene_FADE_847) + f64(0.6)))):false),$logical9074?scene_R_1092.chance((f64(0.2) * f64(scene_h_1190))):false)){let scene_a_1200:f64=scene_R_1092.range(0.0,TAU);let scene_r_1202:f64=[scene_R0_851,scene_R1_853,scene_R0_851][i32(Math.floor(scene_R_1092.next()*[scene_R0_851,scene_R1_853,scene_R0_851].length))];
scene_ps_1099.spawn(7.0,(f64(cos(scene_a_1200)) * f64(scene_r_1202)),(f64((f64(sin(scene_a_1200)) * f64(scene_r_1202))) * f64(scene_SY_849)),scene_R_1092.range(-(10.0),10.0),-(scene_R_1092.range(20.0,50.0)),scene_left_1152(0.8,1.6),$get9075(scene_C_1082,5.0),scene_R_1092.range(1.0,1.8));}
if(($logical9076=(scene_t_1148 > f64(0.15)),$logical9076?scene_R_1092.chance((f64(0.4) * f64(Math.min(1.0,scene_h_1190)))):false)){let scene_a_1204:f64=scene_R_1092.range(0.0,TAU);let scene_r_1206:f64=(scene_R_1092.chance(0.7)?scene_R0_851:scene_R1_853);
if(((scene_t_1148 < f64(scene_IGN_839))?(Math.abs((f64(((f64(((f64((f64(scene_a_1204) - f64((f64(Math.PI) / f64(2.0))))) + f64((f64(Math.PI) * f64(3.0)))))) % f64(TAU)))) - f64(Math.PI))) < f64((f64(((f64(scene_t_1148) / f64(scene_IGN_839)))) * f64(Math.PI)))):true))scene_ps_1099.spawn(9.0,(f64(cos(scene_a_1204)) * f64(scene_r_1206)),(f64((f64((f64(sin(scene_a_1204)) * f64(scene_r_1206))) * f64(scene_SY_849))) - f64(0.5)),scene_R_1092.range(-(4.0),4.0),-(scene_R_1092.range(6.0,16.0)),scene_R_1092.range(0.18,0.4),0.0,(f64(scene_R_1092.range(0.8,1.6)) * f64(Math.min(1.0,scene_h_1190))),0.0,(scene_R_1092.chance(0.25)?support_PF_612.v_SMOKES:0.0));}
if(($logical9078=($logical9077=(scene_t_1148 > f64(0.3)),$logical9077?(scene_t_1148 < f64((f64(scene_FADE_847) + f64(0.4)))):false),$logical9078?scene_R_1092.chance((f64(0.05) * f64(scene_h_1190))):false)){let scene_a_1208:f64=scene_R_1092.range(0.0,TAU);
scene_ps_1099.spawn(8.0,(f64((f64(cos(scene_a_1208)) * f64(scene_R0_851))) * f64(0.9)),(f64((f64((f64(sin(scene_a_1208)) * f64(scene_R0_851))) * f64(scene_SY_849))) - f64(1.0)),scene_R_1092.range(-(4.0),4.0),-(scene_R_1092.range(12.0,24.0)),scene_left_1152(1.4,2.2),0.0,scene_R_1092.range(2.2,3.4));}
if((scene_once_1161("ign",scene_IGN_839)!=null))scene_lights_1105.add(0.0,-(4.0),60.0,$get9079(scene_C_1082,4.0),0.55,0.5);
if((scene_once_1161("runes",scene_RUNES_841)!=null))scene_lights_1105.add(0.0,-(4.0),50.0,$get9080(scene_C_1082,5.0),0.5,0.35);
if(($logical9082=($logical9081=(scene_t_1148 > f64(scene_RUNES_841)),$logical9081?(scene_t_1148 < f64(scene_BREAK_843)):false),$logical9082?scene_R_1092.chance(0.35):false))scene_ps_1099.spawn(11.0,scene_R_1092.range(-(scene_R1_853),scene_R1_853),-(0.5),scene_R_1092.range(-(20.0),20.0),-(scene_R_1092.range(40.0,120.0)),scene_R_1092.range(0.5,0.9),[$get9086(scene_ST_1088,2.0),$get9087(scene_ST_1088,3.0),$get9088(scene_ST_1088,4.0)][i32(Math.floor(scene_R_1092.next()*[$get9089(scene_ST_1088,2.0),$get9090(scene_ST_1088,3.0),$get9091(scene_ST_1088,4.0)].length))],1.0);
if(($logical9093=($logical9092=(scene_t_1148 > f64(scene_RUNES_841)),$logical9092?(scene_t_1148 < f64(scene_BREAK_843)):false),$logical9093?scene_R_1092.chance(0.1):false))scene_ps_1099.spawn(5.0,scene_R_1092.range(-(scene_R1_853),scene_R1_853),-(1.0),scene_R_1092.range(-(12.0),12.0),-(scene_R_1092.range(4.0,12.0)),scene_R_1092.range(0.4,0.7),scene_DUST_1090,scene_R_1092.range(1.5,2.5));
if((scene_once_1161("break",scene_BREAK_843)!=null)){scene_lights_1105.add(0.0,-(18.0),64.0,$get9094(scene_C_1082,4.0),0.9,0.6);
scene_lights_1105.add(0.0,-(8.0),26.0,$get9095(scene_C_1082,6.0),0.8,0.14);
{let scene_i_1210:f64=0.0;for(;(scene_i_1210 < f64(18.0));scene_i_1210++)scene_rocks_1103.add($object9096(support_B_614.v_CHUNK,scene_R_1092.range(-(14.0),14.0),-(2.0),scene_R_1092.range(-(75.0),75.0),-(scene_R_1092.range(170.0,320.0)),1.0,0.7,0.32,scene_R_1092.range(1.6,2.4),scene_R_1092.range(0.0,TAU),scene_R_1092.range(-(14.0),14.0),scene_R_1092.range(1.3,3.0),scene_RUB_1101));}
{let scene_i_1212:f64=0.0;for(;(scene_i_1212 < f64(60.0));scene_i_1212++){let scene_u_1214:f64=scene_R_1092.range(-(1.0),1.0);let scene_a_1216:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_u_1214) * f64(0.7))));let scene_sp_1218:f64=(f64(scene_R_1092.range(80.0,230.0)) * f64(((f64(1.0) - f64((f64(0.4) * f64(Math.abs(scene_u_1214))))))));
scene_ps_1099.spawn(11.0,(f64(scene_u_1214) * f64(10.0)),-(1.0),(f64(cos(scene_a_1216)) * f64(scene_sp_1218)),(f64(sin(scene_a_1216)) * f64(scene_sp_1218)),scene_R_1092.range(1.0,1.8),[$get9101(scene_ST_1088,2.0),$get9102(scene_ST_1088,3.0),$get9103(scene_ST_1088,3.0),$get9104(scene_ST_1088,4.0)][i32(Math.floor(scene_R_1092.next()*[$get9105(scene_ST_1088,2.0),$get9106(scene_ST_1088,3.0),$get9107(scene_ST_1088,3.0),$get9108(scene_ST_1088,4.0)].length))],(scene_R_1092.chance(0.4)?2.0:1.0));}}
{let scene_i_1220:f64=0.0;for(;(scene_i_1220 < f64(12.0));scene_i_1220++){let scene_s_1222:f64=scene_R_1092.sign();
scene_ps_1099.spawn(8.0,(f64(scene_s_1222) * f64(scene_R_1092.range(2.0,14.0))),-(scene_R_1092.range(1.0,5.0)),(f64(scene_s_1222) * f64(scene_R_1092.range(35.0,100.0))),-(scene_R_1092.range(4.0,24.0)),scene_R_1092.range(1.2,2.0),scene_DUST_1090,scene_R_1092.range(3.5,6.0),scene_R_1092.range(0.0,0.1),support_PF_612.v_BIG);}}
{let scene_i_1224:f64=0.0;for(;(scene_i_1224 < f64(4.0));scene_i_1224++){let scene_s_1226:f64=scene_R_1092.sign();
scene_ps_1099.spawn(8.0,(f64(scene_s_1226) * f64(scene_R_1092.range(10.0,18.0))),-(scene_R_1092.range(2.0,8.0)),(f64(scene_s_1226) * f64(scene_R_1092.range(10.0,30.0))),-(scene_R_1092.range(40.0,90.0)),scene_R_1092.range(1.4,2.2),scene_DUST_1090,scene_R_1092.range(4.0,6.5),scene_R_1092.range(0.0,0.12),support_PF_612.v_BIG);}}
{let scene_i_1228:f64=0.0;for(;(scene_i_1228 < f64(24.0));scene_i_1228++){let scene_a_1230:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1092.range(-(1.1),1.1)));let scene_sp_1232:f64=scene_R_1092.range(150.0,360.0);
scene_ps_1099.spawn(0.0,scene_R_1092.range(-(6.0),6.0),-(2.0),(f64(cos(scene_a_1230)) * f64(scene_sp_1232)),(f64(sin(scene_a_1230)) * f64(scene_sp_1232)),scene_R_1092.range(0.25,0.65));}}}
let scene_rv_1234:f64=(f64(scene_rise_1128(scene_t_1148)) - f64(scene_rise_1128((f64(scene_t_1148) - f64(scene_dt_1188)))));
if(($logical9110=($logical9109=(scene_t_1148 > f64(scene_BREAK_843)),$logical9109?(scene_t_1148 < f64((f64(scene_BREAK_843) + f64(1.2)))):false),$logical9110?(scene_rv_1234 > f64(0.0)):false)){if(scene_R_1092.chance(Math.min(0.9,(f64(scene_rv_1234) * f64(140.0))))){let scene_e_1236:Array<Array<f64>>=scene_topEdge_1170();
if(truth(scene_e_1236.length)){const $bind9111:Array<f64>=scene_e_1236[i32(Math.floor(scene_R_1092.next()*scene_e_1236.length))];let scene_x_1239:f64=$bind9111[0];let scene_y_1241:f64=$bind9111[1];
scene_ps_1099.spawn(11.0,scene_x_1239,scene_y_1241,scene_R_1092.range(-(25.0),25.0),-(scene_R_1092.range(10.0,60.0)),scene_R_1092.range(0.8,1.4),[$get9115(scene_ST_1088,2.0),$get9116(scene_ST_1088,3.0),$get9117(scene_ST_1088,4.0)][i32(Math.floor(scene_R_1092.next()*[$get9118(scene_ST_1088,2.0),$get9119(scene_ST_1088,3.0),$get9120(scene_ST_1088,4.0)].length))],(scene_R_1092.chance(0.3)?2.0:1.0));}}
if(scene_R_1092.chance(Math.min(0.8,(f64(scene_rv_1234) * f64(70.0))))){let scene_s_1243:f64=scene_R_1092.sign();
scene_ps_1099.spawn(8.0,(f64(scene_s_1243) * f64(scene_R_1092.range(10.0,22.0))),-(scene_R_1092.range(1.0,4.0)),(f64(scene_s_1243) * f64(scene_R_1092.range(30.0,80.0))),-(scene_R_1092.range(2.0,12.0)),scene_R_1092.range(1.0,1.8),scene_DUST_1090,scene_R_1092.range(3.0,5.5),0.0,support_PF_612.v_BIG);}}
if((scene_once_1161("heave2",(f64(scene_BREAK_843) + f64(0.64)))!=null)){scene_lights_1105.add(0.0,-(10.0),56.0,$get9121(scene_C_1082,4.0),0.6,0.4);
{let scene_i_1245:f64=0.0;for(;(scene_i_1245 < f64(8.0));scene_i_1245++)scene_rocks_1103.add($object9122(support_B_614.v_CHUNK,(f64(scene_R_1092.sign()) * f64(scene_R_1092.range(10.0,22.0))),-(2.0),(f64(scene_R_1092.sign()) * f64(scene_R_1092.range(25.0,70.0))),-(scene_R_1092.range(90.0,180.0)),1.0,0.7,0.3,scene_R_1092.range(1.2,1.8),scene_R_1092.range(0.0,TAU),scene_R_1092.range(-(12.0),12.0),scene_R_1092.range(1.2,2.4),scene_RUB_1101));}}
if((scene_once_1161("eyes",scene_EYES_845)!=null)){{const $items9123=scene_BEAST_1073.v_glints;for(let $i9124:i32=0;$i9124<$items9123.length;$i9124++){const $bind9125:Array<f64>=$items9123[$i9124];let scene_ex_1248:f64=$bind9125[0];let scene_ey_1250:f64=$bind9125[1];{scene_lights_1105.add(scene_ex_1248,scene_ey_1250,14.0,$get9126(scene_C_1082,6.0),0.7,0.3);
{let scene_i_1252:f64=0.0;for(;(scene_i_1252 < f64(5.0));scene_i_1252++)scene_ps_1099.spawn(0.0,scene_ex_1248,scene_ey_1250,scene_R_1092.range(-(90.0),90.0),scene_R_1092.range(-(90.0),20.0),scene_R_1092.range(0.15,0.35));}}}}
{let scene_i_1254:f64=0.0;for(;(scene_i_1254 < f64(10.0));scene_i_1254++){let scene_s_1256:f64=scene_R_1092.sign();
scene_ps_1099.spawn(5.0,(f64(scene_s_1256) * f64(scene_R_1092.range(8.0,20.0))),-(1.0),(f64(scene_s_1256) * f64(scene_R_1092.range(30.0,80.0))),-(scene_R_1092.range(3.0,10.0)),scene_R_1092.range(0.4,0.8),scene_DUST_1090,scene_R_1092.range(1.5,3.0));}}}
if(($logical9128=($logical9127=(scene_t_1148 > f64((f64(scene_FADE_847) + f64(0.05)))),$logical9127?(scene_t_1148 < f64((f64(scene_FADE_847) + f64(0.75)))):false),$logical9128?scene_R_1092.chance(0.45):false)){let scene_x_1258:f64=scene_R_1092.int(4.0,(f64(scene_BEAST_1073.v_w) - f64(5.0)));let scene_y_1260:f64=scene_R_1092.int(2.0,(f64(scene_BEAST_1073.v_h) - f64(4.0)));
if(truth($get9129(scene_BEAST_1073.v_part,(f64((f64(scene_y_1260) * f64(scene_BEAST_1073.v_w))) + f64(scene_x_1258))))){let scene_lx_1262:f64=(f64(scene_x_1258) - f64((f64(scene_BEAST_1073.v_w) / f64(2.0))));let scene_ly_1264:f64=(f64(scene_y_1260) - f64(scene_BEAST_1073.v_h));
scene_ps_1099.spawn(8.0,scene_lx_1262,scene_ly_1264,scene_R_1092.range(-(6.0),6.0),-(scene_R_1092.range(10.0,26.0)),scene_left_1152(0.9,1.5),scene_SOOT_837,scene_R_1092.range(2.0,3.4));
if(scene_R_1092.chance(0.3))scene_ps_1099.spawn(7.0,scene_lx_1262,scene_ly_1264,scene_R_1092.range(-(10.0),10.0),-(scene_R_1092.range(15.0,40.0)),scene_left_1152(0.6,1.2),$get9130(scene_C_1082,4.0),1.0);}}
scene_rocks_1103.update(scene_dt_1188);
{const $items9131=scene_rocks_1103.v_list;for(let $i9132:i32=0;$i9132<$items9131.length;$i9132++){let scene_b_1266:Record2078|null=$items9131[$i9132];if(($logical9133=scene_b_1266!.v_rest,$logical9133?!(scene_b_1266!.v_dusted):false)){(scene_b_1266!.v_dusted = true);
{let scene_i_1268:f64=0.0;for(;(scene_i_1268 < f64(2.0));scene_i_1268++)scene_ps_1099.spawn(5.0,(f64(scene_b_1266!.v_x) + f64(scene_R_1092.range(-(1.5),1.5))),-(0.5),(f64(scene_R_1092.sign()) * f64(scene_R_1092.range(6.0,30.0))),-(scene_R_1092.range(2.0,12.0)),scene_R_1092.range(0.3,0.6),scene_DUST_1090,scene_R_1092.range(1.2,2.4));}}}}
scene_ps_1099.update(scene_dt_1188);
scene_lights_1105.update(scene_dt_1188);}
function scene_fn1271(scene_p_1272:Writer=changetype<Writer>(0)):void{let scene_h_1274:f64=scene_heat_1141(scene_t_1148);
if((scene_h_1274 <= f64(0.01)))return;
scene_p_1272.glow(0.0,-(2.0),52.0,$get9134(scene_C_1082,4.0),(f64(0.28) * f64(scene_h_1274)));
scene_p_1272.glow(0.0,-(22.0),72.0,$get9135(scene_C_1082,4.0),(f64(0.1) * f64(scene_h_1274)));
scene_p_1272.glow(0.0,-(1.0),22.0,$get9136(scene_C_1082,5.0),(f64(0.2) * f64(scene_h_1274)));
let scene_ck_1276:f64=(f64(smooth(scene_RUNES_841,scene_BREAK_843,scene_t_1148)) * f64(((f64(1.0) - f64(smooth(scene_FADE_847,(f64(scene_FADE_847) + f64(0.7)),scene_t_1148))))));
if((scene_ck_1276 > f64(0.0))){const $items9137=scene_cracks_1116;for(let $i9138:i32=0;$i9138<$items9137.length;$i9138++){let scene_pts_1278:Array<Array<f64>|null>=$items9137[$i9138];{let scene_i_1280:f64=1.0;for(;(scene_i_1280 < f64(scene_pts_1278.length));scene_i_1280++){let scene_u_1282:f64=(f64(scene_i_1280) / f64(scene_pts_1278.length));
if((scene_u_1282 > f64((f64(scene_ck_1276) * f64(1.1)))))break;
let scene_cool_1284:f64=smooth((f64(scene_BREAK_843) + f64(0.1)),(f64(scene_BREAK_843) + f64(1.1)),scene_t_1148);let scene_ci_1286:f64=round((f64((f64(6.0) - f64((f64(scene_u_1282) * f64(2.0))))) - f64((f64(scene_cool_1284) * f64(2.6)))));
scene_p_1272.line($get9139($get9140(scene_pts_1278,(f64(scene_i_1280) - f64(1.0))),0.0),$get9141($get9142(scene_pts_1278,(f64(scene_i_1280) - f64(1.0))),1.0),$get9143($get9144(scene_pts_1278,scene_i_1280),0.0),$get9145($get9146(scene_pts_1278,scene_i_1280),1.0),$get9147(scene_C_1082,clamp(scene_ci_1286,2.0,6.0)),1.0);}}}}
let scene_n_1288:f64=220.0;let scene_prog_1290:f64=(f64(clamp((f64(scene_t_1148) / f64(scene_IGN_839)))) * f64(Math.PI));
{let scene_j_1292:f64=0.0;for(;(scene_j_1292 < f64(scene_n_1288));scene_j_1292++){let scene_a_1294:f64=(f64(((f64(scene_j_1292) / f64(scene_n_1288)))) * f64(TAU));let scene_d_1296:f64=Math.abs((f64(((f64(((f64((f64(scene_a_1294) - f64((f64(Math.PI) / f64(2.0))))) + f64((f64(Math.PI) * f64(3.0)))))) % f64(TAU)))) - f64(Math.PI)));
if((scene_d_1296 > f64(scene_prog_1290)))continue;
let scene_fresh_1298:bool=($logical9148=((f64(scene_prog_1290) - f64(scene_d_1296)) < f64(0.25)),$logical9148?(scene_t_1148 < f64((f64(scene_IGN_839) + f64(0.1)))):false);let scene_f_1300:f64=(f64((f64(noise((f64((f64(scene_a_1294) * f64(6.0))) + f64((f64(scene_t_1148) * f64(5.0)))),4.0)) * f64(0.5))) + f64(0.5));let scene_k_1302:f64=(f64(scene_h_1274) * f64(((f64(0.7) + f64((f64(0.5) * f64(scene_f_1300)))))));
let scene_ca_1304:f64=cos(scene_a_1294);let scene_sa_1306:f64=sin(scene_a_1294);
scene_p_1272.dot((f64(scene_ca_1304) * f64(scene_R0_851)),(f64((f64(scene_sa_1306) * f64(scene_R0_851))) * f64(scene_SY_849)),(scene_fresh_1298?WHITE:((scene_k_1302 > f64(0.95))?$get9149(scene_C_1082,6.0):((scene_k_1302 > f64(0.6))?$get9150(scene_C_1082,5.0):((scene_k_1302 > f64(0.35))?$get9151(scene_C_1082,4.0):$get9152(scene_C_1082,3.0))))));
scene_p_1272.dot((f64(scene_ca_1304) * f64(((f64(scene_R0_851) + f64(2.2))))),(f64((f64(scene_sa_1306) * f64(((f64(scene_R0_851) + f64(2.2)))))) * f64(scene_SY_849)),((scene_k_1302 > f64(0.8))?$get9153(scene_C_1082,4.0):$get9154(scene_C_1082,3.0)),0.9);
if((scene_t_1148 > f64((f64(scene_RUNES_841) - f64(0.15)))))scene_p_1272.dot((f64(scene_ca_1304) * f64(scene_R1_853)),(f64((f64(scene_sa_1306) * f64(scene_R1_853))) * f64(scene_SY_849)),((scene_k_1302 > f64(0.9))?$get9155(scene_C_1082,5.0):((scene_k_1302 > f64(0.5))?$get9156(scene_C_1082,4.0):$get9157(scene_C_1082,3.0))),smooth((f64(scene_RUNES_841) - f64(0.15)),(f64(scene_RUNES_841) + f64(0.05)),scene_t_1148));
if(((f64(scene_j_1292) % f64(11.0)) == 0.0))scene_p_1272.glow((f64(scene_ca_1304) * f64(scene_R0_851)),(f64((f64(scene_sa_1306) * f64(scene_R0_851))) * f64(scene_SY_849)),9.0,$get9158(scene_C_1082,4.0),(f64(0.22) * f64(scene_k_1302)));}}
let scene_rk_1308:f64=smooth((f64(scene_RUNES_841) - f64(0.1)),(f64(scene_RUNES_841) + f64(0.15)),scene_t_1148);
if((scene_rk_1308 > f64(0.0))){const $items9159=scene_runes_1107;for(let $i9160:i32=0;$i9160<$items9159.length;$i9160++){let scene_r_1310:Record5159=$items9159[$i9160];{let scene_k_1312:f64=(f64((f64(scene_h_1274) * f64(scene_rk_1308))) * f64(((f64(0.75) + f64((f64(0.35) * f64(noise((f64((f64(scene_t_1148) * f64(4.0))) + f64((f64(scene_r_1310.v_a) * f64(5.0)))),8.0))))))));scene_mid_1314=(f64((f64(((f64(scene_R0_851) + f64(scene_R1_853)))) / f64(2.0))) + f64(0.5));scene_ta_1316=[-(sin(scene_r_1310.v_a)),cos(scene_r_1310.v_a)];scene_na_1318=[cos(scene_r_1310.v_a),sin(scene_r_1310.v_a)];
let scene_proj_1320:((a0:Array<f64>|null)=>Array<f64>)=scene_fn1324;
{const $items9161=scene_r_1310.v_g!;for(let $i9162:i32=0;$i9162<$items9161.length;$i9162++){let scene_stroke_1330:Array<Array<f64>|null>=$items9161[$i9162];{let scene_i_1332:f64=1.0;for(;(scene_i_1332 < f64(scene_stroke_1330.length));scene_i_1332++){const $bind9164:Array<f64>=scene_proj_1320($get9163(scene_stroke_1330,(f64(scene_i_1332) - f64(1.0))));let scene_x0_1335:f64=$bind9164[0];let scene_y0_1337:f64=$bind9164[1];const $bind9166:Array<f64>=scene_proj_1320($get9165(scene_stroke_1330,scene_i_1332));let scene_x1_1340:f64=$bind9166[0];let scene_y1_1342:f64=$bind9166[1];
scene_p_1272.line(scene_x0_1335,scene_y0_1337,scene_x1_1340,scene_y1_1342,((scene_k_1312 > f64(0.9))?$get9167(scene_C_1082,6.0):((scene_k_1312 > f64(0.55))?$get9168(scene_C_1082,5.0):$get9169(scene_C_1082,4.0))),Math.min(1.0,(f64(scene_k_1312) * f64(1.5))));}}}}}}}
let scene_hole_1344:f64=(f64(smooth((f64(scene_BREAK_843) - f64(0.05)),(f64(scene_BREAK_843) + f64(0.15)),scene_t_1148)) * f64(((f64(1.0) - f64(smooth((f64(scene_BREAK_843) + f64(0.95)),(f64(scene_BREAK_843) + f64(1.5)),scene_t_1148))))));
if((scene_hole_1344 > f64(0.0))){scene_hw_1346=(f64(15.0) * f64(scene_hole_1344));
scene_p_1272.shade((f64(-(scene_hw_1346)) - f64(1.0)),-(1.0),(f64(scene_hw_1346) + f64(1.0)),4.0,scene_fn1352);
scene_p_1272.glow(0.0,0.0,24.0,$get9170(scene_C_1082,5.0),(f64((f64(0.3) * f64(scene_hole_1344))) * f64(scene_h_1274)));}
scene_ps_1099.draw(1);}
function scene_fn1324($arg0:Array<f64>|null=null):Array<f64>{const $bind9171:Array<f64>|null=$arg0;let scene_u_1326:f64=$bind9171![0];let scene_v_1328:f64=$bind9171![1];return [((f64((f64((f64($get9172(scene_na_1318,0.0)) * f64(scene_mid_1314))) + f64((f64((f64($get9173(scene_ta_1316,0.0)) * f64(scene_u_1326))) * f64(1.1))))) + f64((f64($get9174(scene_na_1318,0.0)) * f64(scene_v_1328))))),(f64(((f64((f64((f64($get9175(scene_na_1318,1.0)) * f64(scene_mid_1314))) + f64((f64((f64($get9176(scene_ta_1316,1.0)) * f64(scene_u_1326))) * f64(1.1))))) + f64((f64($get9177(scene_na_1318,1.0)) * f64(scene_v_1328)))))) * f64(scene_SY_849))];
return changetype<Array<f64>>(0);}
function scene_fn1352(scene_x_1353:f64=NaN,scene_y_1354:f64=NaN,scene_out_1355:PaintValue=changetype<PaintValue>(0)):f64{let scene_d_1357:f64=hypot((f64(scene_x_1353) / f64(scene_hw_1346)),(f64(((f64(scene_y_1354) - f64(0.5)))) / f64(3.2)));
if((scene_d_1357 > f64(1.0)))return NaN;
(scene_out_1355.c = ((scene_d_1357 > f64(0.86))?$get9178(scene_C_1082,4.0):((scene_d_1357 > f64(0.62))?$get9179(scene_C_1082,1.0):$get9180(scene_C_1082,0.0))));
return NaN;}
function scene_fn1360(scene_p_1361:Writer=changetype<Writer>(0)):void{let scene_r_1363:f64=scene_rise_1128(scene_t_1148);let scene_off_1365:f64=(f64(scene_BEAST_1073.v_h) * f64(((f64(1.0) - f64(scene_r_1363)))));let scene_h_1367:f64=scene_heat_1141(scene_t_1148);scene_fade_1369=smooth((f64(scene_FADE_847) + f64(0.1)),(f64(scene_FADE_847) + f64(0.8)),scene_t_1148);
if((scene_r_1363 > f64(0.0))){let scene_W_1371:f64=scene_BEAST_1073.v_w;scene_H_1373=scene_BEAST_1073.v_h;let scene_x0_1375:f64=(f64(-(scene_W_1371)) / f64(2.0));let scene_oy_1377:f64=(f64(scene_off_1365) - f64(scene_H_1373));let scene_k_1379:f64=Math.min(1.0,scene_h_1367);
let scene_gone_1381:((a0:f64,a1:f64)=>bool)=scene_fn1386;
{const $items9181=scene_BEAST_1073.v_outline;for(let $i9182:i32=0;$i9182<$items9181.length;$i9182++){const $bind9183:Array<f64>=$items9181[$i9182];let scene_x_1391:f64=$bind9183[0];let scene_y_1393:f64=$bind9183[1];if(($logical9184=((f64(scene_y_1393) + f64(scene_oy_1377)) < f64(0.0)),$logical9184?!(scene_gone_1381(scene_x_1391,Math.min((f64(scene_H_1373) - f64(1.0)),Math.max(0.0,scene_y_1393)))):false))scene_p_1361.px((f64(scene_x0_1375) + f64(scene_x_1391)),(f64(scene_y_1393) + f64(scene_oy_1377)),$get9185(scene_SH_1084,0.0));}}
{let scene_y_1395:f64=0.0;for(;(scene_y_1395 < f64(scene_H_1373));scene_y_1395++){let scene_ly_1397:f64=(f64(scene_y_1395) + f64(scene_oy_1377));
if((scene_ly_1397 >= f64(0.0)))break;
let scene_upRim_1399:f64=(f64(exp((f64(scene_ly_1397) / f64(17.0)))) * f64(scene_k_1379));let scene_upPlane_1401:f64=(f64(exp((f64(scene_ly_1397) / f64(19.0)))) * f64(scene_k_1379));
{let scene_x_1403:f64=0.0;for(;(scene_x_1403 < f64(scene_W_1371));scene_x_1403++){let scene_i_1405:f64=(f64((f64(scene_y_1395) * f64(scene_W_1371))) + f64(scene_x_1403));let scene_pt_1407:f64=$get9186(scene_BEAST_1073.v_part,scene_i_1405);
if(($logical9187=!(truth(scene_pt_1407)),$logical9187?true:scene_gone_1381(scene_x_1403,scene_y_1395)))continue;
let scene_ramp_1409:Array<f64>=((scene_pt_1407 == 2.0)?scene_HR_1086:scene_SH_1084);let scene_a_1411:f64=$get9188(scene_BEAST_1073.v_amb,scene_i_1405);
let scene_si_1413:f64=(truth($get9189(scene_BEAST_1073.v_crease,scene_i_1405))?0.0:((scene_a_1411 > f64(0.74))?4.0:((scene_a_1411 > f64(0.56))?3.0:((scene_a_1411 > f64(0.36))?2.0:1.0))));
if(($logical9190=(scene_pt_1407 == 2.0),$logical9190?(scene_si_1413 > f64(0.0)):false))(scene_si_1413 = Math.min(4.0,(f64(scene_si_1413) + f64((((scene_y_1395 < f64(3.0))?2.0:1.0))))));
let scene_Lr_1415:f64=(f64($get9191(scene_BEAST_1073.v_rim,scene_i_1405)) * f64(scene_upRim_1399));let scene_Lp_1417:f64=(f64((f64($get9192(scene_BEAST_1073.v_down,scene_i_1405)) * f64(scene_upPlane_1401))) * f64(0.6));
let scene_c_1419:f64=$get9193(scene_ramp_1409,scene_si_1413);
if((scene_Lr_1415 > f64(0.7)))(scene_c_1419 = $get9194(scene_C_1082,5.0));else if((scene_Lr_1415 > f64(0.48)))(scene_c_1419 = $get9195(scene_C_1082,4.0));else if(($logical9196=(scene_Lr_1415 > f64(0.3)),$logical9196?true:(scene_Lp_1417 > f64(0.42))))(scene_c_1419 = $get9197(scene_C_1082,3.0));else if(($logical9198=(scene_Lr_1415 > f64(0.17)),$logical9198?true:(scene_Lp_1417 > f64(0.26))))(scene_c_1419 = mix($get9199(scene_C_1082,2.0),$get9200(scene_ramp_1409,scene_si_1413),0.3));else if(($logical9201=(scene_Lr_1415 > f64(0.08)),$logical9201?true:(scene_Lp_1417 > f64(0.12))))(scene_c_1419 = mix($get9202(scene_ramp_1409,scene_si_1413),$get9203(scene_C_1082,1.0),0.6));
scene_p_1361.px((f64(scene_x0_1375) + f64(scene_x_1403)),scene_ly_1397,scene_c_1419);}}}}
{const $items9204=scene_BEAST_1073.v_tusks;for(let $i9205:i32=0;$i9205<$items9204.length;$i9205++){const $bind9206:Array<f64>=$items9204[$i9205];let scene_x_1422:f64=$bind9206[0];let scene_y_1424:f64=$bind9206[1];if(($logical9207=((f64(scene_y_1424) + f64(scene_oy_1377)) < f64(0.0)),$logical9207?!(scene_gone_1381(scene_x_1422,scene_y_1424)):false))scene_p_1361.px((f64(scene_x0_1375) + f64(scene_x_1422)),(f64(scene_y_1424) + f64(scene_oy_1377)),mix($get9208(scene_HR_1086,4.0),$get9209(scene_C_1082,4.0),(f64(0.35) * f64(scene_k_1379))));}}
{const $items9210=scene_BEAST_1073.v_eyes;for(let $i9211:i32=0;$i9211<$items9210.length;$i9211++){const $bind9212:Array<f64>=$items9210[$i9211];let scene_x_1427:f64=$bind9212[0];let scene_y_1429:f64=$bind9212[1];if(($logical9213=((f64(scene_y_1429) + f64(scene_oy_1377)) < f64(0.0)),$logical9213?!(scene_gone_1381(scene_x_1427,scene_y_1429)):false))scene_p_1361.px((f64(scene_x0_1375) + f64(scene_x_1427)),(f64(scene_y_1429) + f64(scene_oy_1377)),((scene_t_1148 > f64((f64(scene_EYES_845) - f64(0.05))))?(((scene_t_1148 < f64((f64(scene_EYES_845) + f64(0.1))))?WHITE:$get9214(scene_C_1082,6.0))):((scene_t_1148 > f64((f64(scene_BREAK_843) + f64(0.5))))?$get9215(scene_C_1082,2.0):$get9216(scene_SH_1084,0.0))));}}
if((scene_t_1148 > f64((f64(scene_EYES_845) - f64(0.05))))){let scene_k_1431:f64=(f64(((f64(1.0) - f64(smooth((f64(scene_FADE_847) + f64(0.6)),(f64(scene_FADE_847) + f64(1.0)),scene_t_1148))))) * f64(((f64(0.85) + f64((f64(0.15) * f64(sin((f64(scene_t_1148) * f64(13.0))))))))));
{const $items9217=scene_BEAST_1073.v_glints;for(let $i9218:i32=0;$i9218<$items9217.length;$i9218++){const $bind9219:Array<f64>=$items9217[$i9218];let scene_ex_1434:f64=$bind9219[0];let scene_ey0_1436:f64=$bind9219[1];{let scene_ey_1438:f64=(f64(scene_ey0_1436) + f64(scene_off_1365));
if((scene_ey_1438 >= f64(0.0)))continue;
scene_p_1361.glow((f64(scene_ex_1434) + f64(0.5)),scene_ey_1438,6.0,$get9220(scene_C_1082,5.0),(f64(0.5) * f64(scene_k_1431)));
let scene_g_1440:f64=(f64(((f64(scene_t_1148) - f64(scene_EYES_845)))) / f64(0.3));
if(($logical9221=(scene_g_1440 > f64(0.0)),$logical9221?(scene_g_1440 < f64(1.0)):false)){let scene_L_1442:f64=(f64(9.0) * f64(pow((f64(1.0) - f64(scene_g_1440)),1.5)));
scene_p_1361.lineFn((f64(scene_ex_1434) - f64(scene_L_1442)),scene_ey_1438,(f64(scene_ex_1434) + f64(scene_L_1442)),scene_ey_1438,scene_fn1446);
if((scene_g_1440 < f64(0.4)))scene_p_1361.line(scene_ex_1434,(f64(scene_ey_1438) - f64((f64(2.0) * f64(((f64(1.0) - f64(scene_g_1440))))))),scene_ex_1434,(f64(scene_ey_1438) + f64((f64(2.0) * f64(((f64(1.0) - f64(scene_g_1440))))))),$get9222(scene_C_1082,6.0));}else if(($logical9223=(scene_fade_1369 > f64(0.6)),$logical9223?(scene_k_1431 > f64(0.05)):false))scene_p_1361.px(scene_ex_1434,scene_ey_1438,$get9224(scene_C_1082,6.0));}}}}
scene_p_1361.glow(0.0,-(6.0),30.0,$get9225(scene_C_1082,4.0),(f64((f64(0.25) * f64(scene_h_1367))) * f64(scene_r_1363)));}
scene_rocks_1103.draw(scene_p_1361);
scene_ps_1099.draw(0);
scene_lights_1105.draw();}
function scene_fn1386(scene_x_1387:f64=NaN,scene_y_1388:f64=NaN):bool{return ($logical9226=(scene_fade_1369 > f64(0.0)),$logical9226?(scene_fade_1369 > f64((f64(0.06) + f64((f64(0.86) * f64(((f64((f64(0.55) * f64(((f64(1.0) - f64((f64(scene_y_1388) / f64(scene_H_1373)))))))) + f64((f64(0.45) * f64(rand(scene_x_1387,scene_y_1388,3.0)))))))))))):false);
return false;}
function scene_fn1446(scene_u_1447:f64=NaN):f64{return (((Math.abs((f64(scene_u_1447) - f64(0.5))) < f64(0.18))?WHITE:((Math.abs((f64(scene_u_1447) - f64(0.5))) < f64(0.35))?$get9227(scene_C_1082,6.0):$get9228(scene_C_1082,5.0))));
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
let support_PF_612:Record2021=$object9229(1.0,2.0,4.0);
let support_B_614:Record2033=$object9230(0.0,1.0,2.0);
let scene_SOOT_837:f64=hex(-14016982.0);let scene_IGN_839:f64=0.5;let scene_RUNES_841:f64=0.78;let scene_BREAK_843:f64=1.05;let scene_EYES_845:f64=2.3;let scene_FADE_847:f64=3.4;let scene_SY_849:f64=0.3;let scene_R0_851:f64=36.0;let scene_R1_853:f64=27.0;
let scene_PARTS_855:Array<string>=["head","horns","arms","shoulders","chest","waist","legs","tail"];
let scene_BEAST_1073:Record4733=scene_beast_833();
let scene_GLYPHS_1075:Array<Array<Array<Array<f64>|null>>|null>=[[[[0.0,-(2.0)],[0.0,2.0]],[[-(1.5),-(1.0)],[1.5,1.0]]],[[[-(1.5),2.0],[0.0,-(2.0)],[1.5,2.0]],[[-(0.8),0.4],[0.8,0.4]]],[[[-(1.5),-(2.0)],[-(1.5),2.0],[1.5,2.0]],[[0.0,-(2.0)],[1.5,-(0.5)]]],[[[0.0,-(2.0)],[0.0,2.0]],[[0.0,-(2.0)],[1.6,-(0.6)],[0.0,0.6]]],[[[-(1.5),-(2.0)],[1.5,2.0]],[[1.5,-(2.0)],[-(1.5),2.0]],[[-(1.5),0.0],[1.5,0.0]]],[[[-(1.4),-(2.0)],[1.4,-(2.0)],[-(1.4),2.0],[1.4,2.0]]]];
function $array8924(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object8925():Record470{const r=new Record470();return r;}
function $get8927(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get8928(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get8930(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get8934(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push8935(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object8936():Record511{const r=new Record511();return r;}
function $get8938(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get8940(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object8942(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object8945(a0:f64):Record1944{const r=new Record1944();r.v_length=a0;return r;}
function $from8947(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array8949(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8950(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8951(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array8953(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8954(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8955(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8956(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8957(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8958():Record2864{const r=new Record2864();return r;}
function $array8959(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8966(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8968(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array8971(a:Array<string>,cb:((a0:string,a1:f64,a2:Array<string>)=>Uint8Array|null)):Array<Uint8Array|null>{const out=new Array<Uint8Array|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get8975(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8976(a:Array<Uint8Array|null>,i:f64):Uint8Array|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array8977(a:Array<Uint8Array|null>,cb:((a0:Uint8Array|null,a1:f64,a2:Array<Uint8Array|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $push8986(a:Array<Array<f64>>,v0:Array<f64>,v1:Array<f64>):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $push8987(a:Array<Array<f64>>,v0:Array<f64>,v1:Array<f64>):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object8988(a0:f64,a1:f64,a2:Uint8Array,a3:Float32Array,a4:Float32Array,a5:Float32Array,a6:Uint8Array,a7:Array<Array<f64>>,a8:Array<Array<f64>>,a9:Array<Array<f64>>,a10:Array<Array<f64>>):Record4733{const r=new Record4733();r.v_w=a0;r.v_h=a1;r.v_part=a2;r.v_amb=a3;r.v_down=a4;r.v_rim=a5;r.v_crease=a6;r.v_outline=a7;r.v_eyes=a8;r.v_tusks=a9;r.v_glints=a10;return r;}
function $get8992(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8993(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get8994(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8995(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get8996(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8997(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get8998(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8999(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9000(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9001(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9002(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9003(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9004(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9005(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9006(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9007(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9008(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9009(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9010(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9011(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9012(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9013(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9014(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9018(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $typedfrom9021(a:Uint8Array|null):Float32Array{const r=new Float32Array(a!.length);for(let i:i32=0;i<a!.length;i++)r[i]=f32(a![i]);return r;}
function $get9023(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9025(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9026(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9032(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9037(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9038(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9040(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9041(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9042(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9043(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9039(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record5074{const r=new Record5074();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get9044(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9045(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9046(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9047(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9048(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9049(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9050(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9051(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9052(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9053(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9054(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9055(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9056(a0:((a0:f64)=>f64)):Record5141{const r=new Record5141();r.v_ground=a0;return r;}
function $object9057(a0:f64):Record5153{const r=new Record5153();r.v_length=a0;return r;}
function $from9059(n:f64,cb:((a0:f64,a1:f64)=>Record5159)):Array<Record5159>{const out=new Array<Record5159>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object9062(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record5551{const r=new Record5551();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get9064(a:Array<Array<Array<Array<f64>|null>>|null>,i:f64):Array<Array<Array<f64>|null>>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object9063(a0:f64,a1:Array<Array<Array<f64>|null>>|null):Record5159{const r=new Record5159();r.v_a=a0;r.v_g=a1;return r;}
function $get9068(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9072(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9075(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9079(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9080(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9083(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9084(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9085(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9086(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9087(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9088(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9089(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9090(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9091(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9094(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9095(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9096(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Array<f64>):Record2078|null{const r=new Record2078();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_ramp=a12;return r;}
function $get9097(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9098(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9099(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9100(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9101(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9102(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9103(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9104(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9105(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9106(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9107(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9108(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9112(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9113(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9114(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9115(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9116(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9117(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9118(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9119(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9120(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9121(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9122(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Array<f64>):Record2078|null{const r=new Record2078();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_ramp=a12;return r;}
function $get9126(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9129(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9130(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9134(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9135(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9136(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9139(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9140(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9141(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9142(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9143(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9144(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9145(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9146(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9147(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9149(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9150(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9151(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9152(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9153(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9154(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9155(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9156(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9157(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9158(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9163(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9165(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9167(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9168(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9169(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9170(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9172(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9173(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9174(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9175(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9176(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9177(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9178(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9179(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9180(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9185(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9186(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9188(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9189(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9191(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9192(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9193(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9194(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9195(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9197(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9199(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9200(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9202(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9203(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9208(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9209(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9214(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9215(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9216(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9220(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9222(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9224(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9225(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9227(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9228(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9229(a0:f64,a1:f64,a2:f64):Record2021{const r=new Record2021();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object9230(a0:f64,a1:f64,a2:f64):Record2033{const r=new Record2033();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object9232(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2078|null,a12:f64,a13:f64):Record2078|null{const r=new Record2078();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}if(a11!.has_v_dusted){r.v_dusted=a11!.v_dusted;r.has_v_dusted=true;}r.v_life=a12;r.v_max=a13;return r;}
function $get9234(a:Array<Record2078|null>,i:f64):Record2078|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array9241(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9243(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9244(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9245(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9246(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9247(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9248():Record5141{const r=new Record5141();return r;}
let savedFx:Record5551=changetype<Record5551>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1448();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_body=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28])))];o.v_horn=[f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31]))),f64(i32(u32(PARAM[32]))),f64(i32(u32(PARAM[33])))];o.v_stone=[f64(i32(u32(PARAM[34]))),f64(i32(u32(PARAM[35]))),f64(i32(u32(PARAM[36]))),f64(i32(u32(PARAM[37]))),f64(i32(u32(PARAM[38])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_835(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
