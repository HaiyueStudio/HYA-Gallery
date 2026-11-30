// Native port of spawn/shatter-death; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1717{v_length:f64=NaN;}
class Record2637{v_a:f64=NaN;v_glint:f64=NaN;v_white:bool=false;has_v_white:bool=false;}
class Record3180{v_x:f64=NaN;v_y:f64=NaN;v_mx:f64=NaN;v_my:f64=NaN;v_c:f64=NaN;v_edge:bool=false;has_v_edge:bool=false;}
class Record3248{v_list:Array<Record3180|null>=changetype<Array<Record3180|null>>(0);v_w:f64=NaN;v_h:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_cell:((a0:f64,a1:f64)=>Record3180|null)=changetype<((a0:f64,a1:f64)=>Record3180|null)>(0);}
class Record1229{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3914{v_x:f64=NaN;v_base:f64=NaN;v_h:f64=NaN;v_w:f64=NaN;v_lean:f64=NaN;v_at:f64=NaN;}
class Record4196{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record4226{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record4810{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record4478{v_id:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_r:f64=NaN;v_map:Map<string,f64>=changetype<Map<string,f64>>(0);v_life:f64=NaN;v_max:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_n:f64=NaN;}
class Record1851{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record5340{v_x:f64=NaN;v_w:f64=NaN;v_t0:f64=NaN;}
class support_Class616{v_list:Array<Record1851|null>=changetype<Array<Record1851|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record4226=$object7107()){(this.v_list = []);
(this.v_ground = ($nullish7108=support_opts_622.v_ground,($nullish7108==null?(support_fn625):$nullish7108)));}
add(support_b_632:Record1851|null=null):void{let support_life_634:f64=($nullish7090=support_b_632!.v_life,(isNaN($nullish7090)?1.0:$nullish7090));
this.v_list.push($object7091(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1851|null=$get7093(this.v_list,support_i_646);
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
if(($logical7095=($logical7094=(support_b_648!.v_g <= f64(0.0)),$logical7094?true:(support_b_648!.v_y < f64(support_floor_650))),$logical7095?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical7096=(support_b_648!.v_bounce > f64(0.0)),$logical7096?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items7097=this.v_list;for(let $i7098:i32=0;$i7098<$items7097.length;$i7098++){let support_b_660:Record1851|null=$items7097[$i7098];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array7100(((($nullish7101=support_b_660!.v_ramp,($nullish7101==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish7101))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get7102(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get7103(support_R_670,(f64(support_n_672) - f64(1.0))):$get7104(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get7105(support_R_670,(f64(support_n_672) - f64(3.0))):$get7106(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1794{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1806{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical6860:bool=false;
let $logical6869:f64=NaN;
let $logical6870:f64=NaN;
let $logical6889:bool=false;
let $nullish6897:f64=NaN;
let $nullish6898:f64=NaN;
let $logical6899:bool=false;
let $logical6900:bool=false;
let $logical6901:bool=false;
let $logical6902:bool=false;
let $logical6904:bool=false;
let $logical6906:bool=false;
let $logical6907:bool=false;
let $logical6912:bool=false;
let $logical6913:bool=false;
let $logical6914:bool=false;
let $logical6917:bool=false;
let $logical6918:bool=false;
let $logical6919:bool=false;
let $logical6921:bool=false;
let $logical6923:bool=false;
let $logical6924:bool=false;
let $logical6925:bool=false;
let $logical6926:bool=false;
let $logical6927:bool=false;
let $logical6929:bool=false;
let $logical6938:bool=false;
let $logical6943:bool=false;
let $logical6945:bool=false;
let $logical6946:bool=false;
let $logical6948:bool=false;
let $logical6966:bool=false;
let $logical6967:bool=false;
let $logical6968:bool=false;
let $logical6970:bool=false;
let $logical6973:bool=false;
let $logical6974:bool=false;
let $logical6996:f64=NaN;
let $logical7018:bool=false;
let $logical7023:bool=false;
let $logical7024:bool=false;
let $logical7028:bool=false;
let $logical7031:bool=false;
let $logical7033:bool=false;
let $logical7035:bool=false;
let $logical7041:bool=false;
let $logical7048:bool=false;
let $logical7050:bool=false;
let $logical7052:bool=false;
let $logical7054:bool=false;
let $logical7055:bool=false;
let $logical7056:bool=false;
let $logical7058:bool=false;
let $logical7062:bool=false;
let $logical7064:bool=false;
let $logical7065:bool=false;
let $logical7066:bool=false;
let $logical7067:bool=false;
let $logical7068:bool=false;
let $logical7069:bool=false;
let $logical7078:bool=false;
let $logical7082:bool=false;
let $logical7086:f64=NaN;
let $nullish7090:f64=NaN;
let $logical7094:bool=false;
let $logical7095:bool=false;
let $logical7096:bool=false;
let $nullish7099:Array<f64>=changetype<Array<f64>>(0);
let $nullish7101:Array<f64>=changetype<Array<f64>>(0);
let $nullish7108:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_cy_1072:f64=NaN;
let scene_cx_1070:f64=NaN;
let scene_k_962:f64=NaN;
let scene_d2_960:f64=NaN;
let scene_d1_958:f64=NaN;
let scene_x_954:f64=NaN;
let scene_y_952:f64=NaN;
let scene_level_1046:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_burst_1044:bool=false;
let scene_cracked_1042:bool=false;
let scene_locked_1040:bool=false;
let scene_t_1038:f64=NaN;
let scene_rime_1036:Array<Record5340>=changetype<Array<Record5340>>(0);
let scene_pieces_1034:Array<Record4478|null>=changetype<Array<Record4478|null>>(0);
let scene_lights_1032:Lights=changetype<Lights>(0);
let scene_bits_1030:support_Class616=changetype<support_Class616>(0);
let scene_ps_1028:Particles=changetype<Particles>(0);
let scene_walk_1009:((a0:f64,a1:f64,a2:f64,a3:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>void)>(0);
let scene_cracks_1007:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);
let scene_IY_1005:f64=NaN;
let scene_IX_1003:f64=NaN;
let scene_spikes_987:Array<Record3914>=changetype<Array<Record3914>>(0);
let scene_at_943:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_solid_914:Uint8Array=changetype<Uint8Array>(0);
let scene_glass_912:Uint32Array=changetype<Uint32Array>(0);
let scene_col_910:Uint32Array=changetype<Uint32Array>(0);
let scene_ice_908:Int16Array=changetype<Int16Array>(0);
let scene_Y0_906:f64=NaN;
let scene_X0_904:f64=NaN;
let scene_H_902:f64=NaN;
let scene_W_900:f64=NaN;
let scene_body_898:Record3248=changetype<Record3248>(0);
let scene_R_891:Rng=changetype<Rng>(0);
let scene_C_889:Array<f64>=changetype<Array<f64>>(0);
let shared_on_850:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let shared_cells_848:Array<Record3180|null>=changetype<Array<Record3180|null>>(0);
let shared_m_842:MaskBits=changetype<MaskBits>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical6860=(numbers_t_412 <= f64(numbers_t0_413)),$logical6860?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6861((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object6862()):Array<Array<f64>|null>{const $bind6863:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind6863.v_jag)?0.22:$bind6863.v_jag);let shape_depth_482:f64=(isNaN($bind6863.v_depth)?5.0:$bind6863.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get6864(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind6866:Array<f64>|null=$get6865(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind6866![0];let shape_ay_495:f64=$bind6866![1];const $bind6868:Array<f64>|null=$get6867(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind6868![0];let shape_by_500:f64=$bind6868![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push6872(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical6869=shape_L_506,truth($logical6869)?$logical6869:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical6870=shape_L_506,truth($logical6870)?$logical6870:1.0)))))) * f64(shape_off_508))))],$get6871(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object6873()):Array<Array<Array<f64>|null>>{const $bind6874:Record511=$arg2;let shape_count_518:f64=(isNaN($bind6874.v_count)?3.0:$bind6874.v_count);let shape_len_520:f64=(isNaN($bind6874.v_len)?20.0:$bind6874.v_len);let shape_jag_522:f64=(isNaN($bind6874.v_jag)?0.3:$bind6874.v_jag);let shape_spread_524:f64=(isNaN($bind6874.v_spread)?0.9:$bind6874.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind6876:Array<f64>|null=$get6875(shape_path_516,shape_i_530);let shape_x_533:f64=$bind6876![0];let shape_y_535:f64=$bind6876![1];const $bind6878:Array<f64>|null=$get6877(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind6878![0];let shape_py_540:f64=$bind6878![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object6879(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from6884(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array6886((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get6887(support_R_704,(f64(support_n_706) - f64(2.0))):$get6888(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical6889=(support_r_736 <= f64(0.0)),$logical6889?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array6890((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get6891(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get6892(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get6893(support_R_747,(f64(support_n_749) - f64(3.0))):$get6894(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2637=$object6895()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array6896((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish6897=support_opts_783.v_a,(isNaN($nullish6897)?1.0:$nullish6897));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish6898=support_opts_783.v_glint,(isNaN($nullish6898)?-(1.0):$nullish6898));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical6902=($logical6900=($logical6899=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical6899?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical6900?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical6902?true:(($logical6901=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical6901?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get6903(support_R_785,0.0),support_a_796);
continue;}
if(support_opts_783.v_white){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical6904=(support_glint_802 >= f64(0.0)),$logical6904?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get6905(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical6907=($logical6906=(support_u_813 >= f64(0.0)),$logical6906?(support_u_813 <= f64(1.0)):false),$logical6907?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_bodyOf_833(shared_actor_839:MaskActor=changetype<MaskActor>(0),shared_C_840:Array<f64>=changetype<Array<f64>>(0)):Record3248{shared_m_842=shared_actor_839.mask;let shared_px_844:Uint32Array=shared_actor_839.pixels;let shared_list_846:Array<Record3180|null>=[];shared_cells_848=new Array<Record3180|null>(i32((f64(shared_m_842.w) * f64(shared_m_842.h)))).fill(null);
shared_on_850=shared_fn855;
{let shared_my_859:f64=0.0;for(;(shared_my_859 < f64(shared_m_842.h));shared_my_859++){let shared_mx_861:f64=0.0;for(;(shared_mx_861 < f64(shared_m_842.w));shared_mx_861++){if(!(shared_on_850(shared_mx_861,shared_my_859)))continue;
let shared_own_863:f64=$get6909(shared_px_844,(f64((f64(shared_my_859) * f64(shared_m_842.w))) + f64(shared_mx_861)));
let shared_c_865:f64=(truth(shared_own_863)?hex(shared_own_863):$get6910(shared_C_840,Math.max(1.0,Math.min((f64(shared_C_840.length) - f64(2.0)),round((f64(((f64(shared_C_840.length) - f64(2.0)))) * f64(((f64(0.85) - f64((f64(((f64(shared_my_859) / f64(shared_m_842.h)))) * f64(0.5))))))))))));
let shared_b_867:Record3180|null=$object6911((f64(shared_actor_839.x) + f64(shared_mx_861)),(f64(shared_actor_839.y) + f64(shared_my_859)),shared_mx_861,shared_my_859,shared_c_865,($logical6914=($logical6913=($logical6912=!(shared_on_850((f64(shared_mx_861) - f64(1.0)),shared_my_859)),$logical6912?true:!(shared_on_850((f64(shared_mx_861) + f64(1.0)),shared_my_859))),$logical6913?true:!(shared_on_850(shared_mx_861,(f64(shared_my_859) - f64(1.0))))),$logical6914?true:!(shared_on_850(shared_mx_861,(f64(shared_my_859) + f64(1.0))))));
shared_list_846.push(shared_b_867);
(shared_cells_848[i32((f64((f64(shared_my_859) * f64(shared_m_842.w))) + f64(shared_mx_861)))] = shared_b_867);}}}
return $object6916(shared_list_846,shared_m_842.w,shared_m_842.h,shared_actor_839.x,shared_actor_839.y,shared_on_850,shared_fn872);
return changetype<Record3248>(0);}
function shared_fn855(shared_mx_856:f64=NaN,shared_my_857:f64=NaN):bool{return ($logical6921=($logical6919=($logical6918=($logical6917=(shared_mx_856 >= f64(0.0)),$logical6917?(shared_my_857 >= f64(0.0)):false),$logical6918?(shared_mx_856 < f64(shared_m_842.w)):false),$logical6919?(shared_my_857 < f64(shared_m_842.h)):false),$logical6921?!(!(truth($get6920(shared_m_842.data,(f64((f64(shared_my_857) * f64(shared_m_842.w))) + f64(shared_mx_856)))))):false);
return false;}
function shared_fn872(shared_mx_873:f64=NaN,shared_my_874:f64=NaN):Record3180|null{return ((shared_on_850(shared_mx_873,shared_my_874)?$get6922(shared_cells_848,(f64((f64(shared_my_874) * f64(shared_m_842.w))) + f64(shared_mx_873))):null));
return null;}
function scene_create_876(scene_o_887:Record1229=changetype<Record1229>(0)):Record4810{scene_C_889=fit(scene_o_887.v_palette,8.0);scene_R_891=new Rng(scene_o_887.v_seed);let scene_floor_893:((a0:f64)=>f64)=scene_fn896;
scene_body_898=shared_bodyOf_833(scene_o_887.v_actor,scene_C_889);scene_W_900=(f64(scene_body_898.v_w) + f64(2.0));scene_H_902=(f64(scene_body_898.v_h) + f64(1.0));scene_X0_904=(f64(scene_body_898.v_x) - f64(1.0));scene_Y0_906=(f64(scene_body_898.v_y) - f64(1.0));
scene_ice_908=new Int16Array(i32((f64(scene_W_900) * f64(scene_H_902)))).fill(i32(-(1.0)));scene_col_910=new Uint32Array(i32((f64(scene_W_900) * f64(scene_H_902))));scene_glass_912=new Uint32Array(i32((f64(scene_W_900) * f64(scene_H_902))));scene_solid_914=new Uint8Array(i32((f64(scene_W_900) * f64(scene_H_902))));
let scene_inBody_916:((a0:f64,a1:f64)=>bool)=scene_fn921;
{let scene_y_925:f64=0.0;for(;(scene_y_925 < f64(scene_H_902));scene_y_925++){let scene_x_927:f64=0.0;for(;(scene_x_927 < f64(scene_W_900));scene_x_927++){let scene_mx_929:f64=(f64(scene_x_927) - f64(1.0));let scene_my_931:f64=(f64(scene_y_925) - f64(1.0));
if(($logical6927=scene_inBody_916(scene_mx_929,scene_my_931),$logical6927?true:(($logical6926=(scene_my_931 < f64((f64(scene_body_898.v_h) - f64(1.0)))),$logical6926?(($logical6925=($logical6924=($logical6923=scene_inBody_916((f64(scene_mx_929) - f64(1.0)),scene_my_931),$logical6923?true:scene_inBody_916((f64(scene_mx_929) + f64(1.0)),scene_my_931)),$logical6924?true:scene_inBody_916(scene_mx_929,(f64(scene_my_931) - f64(1.0)))),$logical6925?true:scene_inBody_916(scene_mx_929,(f64(scene_my_931) + f64(1.0))))):false))))scene_ice_908[i32((f64((f64(scene_y_925) * f64(scene_W_900))) + f64(scene_x_927)))]=i16(0.0);}}}
let scene_seeds_933:Array<Array<f64>|null>=[];
{let scene_i_935:f64=0.0;for(;(scene_i_935 < f64(22.0));scene_i_935++){let scene_x_937:f64=NaN;let scene_y_939:f64=NaN;let scene_tries_941:f64=0.0;
do (((scene_x_937 = scene_R_891.range(0.0,scene_W_900))) , ((scene_y_939 = scene_R_891.range(0.0,scene_H_902))));while(($logical6929=($get6928(scene_ice_908,(f64((f64(Math.floor(scene_y_939)) * f64(scene_W_900))) + f64(Math.floor(scene_x_937)))) < f64(0.0)),$logical6929?(++scene_tries_941 < f64(40.0)):false));
scene_seeds_933.push([scene_x_937,scene_y_939]);}}
scene_at_943=scene_fn948;
{scene_y_952=0.0;for(;(scene_y_952 < f64(scene_H_902));scene_y_952++){scene_x_954=0.0;for(;(scene_x_954 < f64(scene_W_900));scene_x_954++){let scene_i_956:f64=(f64((f64(scene_y_952) * f64(scene_W_900))) + f64(scene_x_954));
if(($get6931(scene_ice_908,scene_i_956) < f64(0.0)))continue;
scene_d1_958=1000000000.0;scene_d2_960=1000000000.0;scene_k_962=0.0;
$array6932((scene_seeds_933)!,scene_fn967);
scene_ice_908[i32(scene_i_956)]=i16(scene_k_962);
const $bind6934:Array<f64>|null=$get6933(scene_seeds_933,scene_k_962);let scene_sx_977:f64=$bind6934![0];let scene_sy_979:f64=$bind6934![1];let scene_lit_981:f64=clamp((f64((f64((f64(0.55) + f64((f64(0.35) * f64(((f64(rand(scene_k_962,41.0)) - f64(0.5)))))))) - f64((f64(0.5) * f64(((f64(((f64(scene_sx_977) - f64((f64(scene_W_900) / f64(2.0)))))) / f64(scene_W_900)))))))) - f64((f64(0.55) * f64(((f64(((f64(scene_sy_979) - f64((f64(scene_H_902) / f64(2.0)))))) / f64(scene_H_902))))))));
let scene_own_983:f64=scene_body_898.v_cell((f64(scene_x_954) - f64(1.0)),(f64(scene_y_952) - f64(1.0)))!.v_c;
scene_col_910[i32(scene_i_956)]=colorBits((truth(scene_own_983)?mix(scene_own_983,$get6935(scene_C_889,4.0),0.36):$get6936(scene_C_889,3.0)));
scene_glass_912[i32(scene_i_956)]=colorBits($get6937(scene_C_889,(f64(3.0) + f64(Math.min(2.0,Math.floor((f64(scene_lit_981) * f64(3.0))))))));
let scene_sc_985:f64=0.0;
if(($logical6938=((f64(scene_d2_960) - f64(scene_d1_958)) < f64(0.42)),$logical6938?!(truth(scene_own_983)):false))(scene_sc_985 = ((scene_lit_981 > f64(0.5))?$get6939(scene_C_889,6.0):$get6940(scene_C_889,5.0)));else if(((f64(scene_d2_960) - f64(scene_d1_958)) < f64(0.42)))scene_col_910[i32(scene_i_956)]=colorBits(mix($get6941(scene_col_910,scene_i_956),$get6942(scene_C_889,6.0),0.45));
if(($logical6943=!(scene_at_943((f64(scene_x_954) - f64(1.0)),scene_y_952)),$logical6943?true:!(scene_at_943(scene_x_954,(f64(scene_y_952) - f64(1.0))))))(scene_sc_985 = $get6944(scene_C_889,6.0));
if(($logical6946=!(scene_at_943((f64(scene_x_954) + f64(1.0)),scene_y_952)),$logical6946?true:(($logical6945=!(scene_at_943(scene_x_954,(f64(scene_y_952) + f64(1.0)))),$logical6945?(scene_y_952 < f64((f64(scene_H_902) - f64(1.0)))):false))))(scene_sc_985 = $get6947(scene_C_889,3.0));
if(truth(scene_sc_985))((scene_col_910[i32(scene_i_956)]=colorBits(scene_sc_985)) , (scene_solid_914[i32(scene_i_956)]=u8(1.0)));}}}
scene_spikes_987=[];
{let scene_i_989:f64=0.0;for(;(scene_i_989 < f64(7.0));scene_i_989++){let scene_x_991:f64=scene_R_891.int(1.0,(f64(scene_W_900) - f64(2.0)));let scene_y0_993:f64=scene_R_891.int(2.0,(f64(scene_H_902) - f64(3.0)));
let scene_y_995:f64=scene_y0_993;
while(($logical6948=(scene_y_995 > f64(0.0)),$logical6948?scene_at_943(scene_x_991,(f64(scene_y_995) - f64(1.0))):false))scene_y_995--;
if(scene_at_943(scene_x_991,scene_y_995))scene_spikes_987.push($object6949((f64((f64(scene_X0_904) + f64(scene_x_991))) + f64(0.5)),(f64((f64(scene_Y0_906) + f64(scene_y_995))) + f64(1.0)),scene_R_891.range(3.0,6.0),scene_R_891.range(2.5,3.5),scene_R_891.range(-(2.5),2.5),(f64(scene_LOCK_878) + f64(scene_R_891.range(-(0.02),0.08)))));}}
{const $items6951=[-(1.0),1.0];for(let $i6952:i32=0;$i6952<$items6951.length;$i6952++){let scene_sd_997:f64=$items6951[$i6952];{let scene_i_999:f64=0.0;for(;(scene_i_999 < f64(2.0));scene_i_999++){let scene_h_1001:f64=(truth(scene_i_999)?scene_R_891.range(5.0,7.0):scene_R_891.range(8.0,11.0));
scene_spikes_987.push($object6953((f64(scene_sd_997) * f64(((truth(scene_i_999)?scene_R_891.range(11.0,13.0):scene_R_891.range(7.0,9.0))))),0.0,scene_h_1001,(truth(scene_i_999)?3.5:4.5),(f64((f64(scene_sd_997) * f64(scene_h_1001))) * f64(scene_R_891.range(0.25,0.45))),scene_R_891.range(0.08,0.2)));}}}}
scene_IX_1003=round((f64(scene_W_900) * f64(0.48)));scene_IY_1005=round((f64(scene_H_902) * f64(0.42)));scene_cracks_1007=[];
scene_walk_1009=scene_fn1016;
{let scene_i_1026:f64=0.0;for(;(scene_i_1026 < f64(7.0));scene_i_1026++)scene_walk_1009(scene_IX_1003,scene_IY_1005,(f64((f64(((f64(scene_i_1026) / f64(7.0)))) * f64(TAU))) + f64(scene_R_891.range(-(0.3),0.3))),20.0);}
scene_ps_1028=new Particles(scene_R_891,scene_floor_893,[WHITE,$get6960(scene_C_889,6.0),$get6961(scene_C_889,5.0),$get6962(scene_C_889,4.0)],$get6963(scene_C_889,5.0));
scene_bits_1030=new support_Class616($object6964(scene_floor_893));scene_lights_1032=new Lights();scene_pieces_1034=[];scene_rime_1036=[];
scene_t_1038=0.0;scene_locked_1040=false;scene_cracked_1042=false;scene_burst_1044=false;
scene_level_1046=scene_fn1050;
scene_shatter_1053
return $object6965(scene_fn1120,scene_fn1142,scene_fn1164);
return changetype<Record4810>(0);}
function scene_fn896($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn921(scene_mx_922:f64=NaN,scene_my_923:f64=NaN):bool{return scene_body_898.v_on(scene_mx_922,scene_my_923);
return false;}
function scene_fn948(scene_x_949:f64=NaN,scene_y_950:f64=NaN):bool{return ($logical6970=($logical6968=($logical6967=($logical6966=(scene_x_949 >= f64(0.0)),$logical6966?(scene_y_950 >= f64(0.0)):false),$logical6967?(scene_x_949 < f64(scene_W_900)):false),$logical6968?(scene_y_950 < f64(scene_H_902)):false),$logical6970?($get6969(scene_ice_908,(f64((f64(scene_y_950) * f64(scene_W_900))) + f64(scene_x_949))) >= f64(0.0)):false);
return false;}
function scene_fn967($arg0:Array<f64>|null=null,scene_j_972:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):void{const $bind6971:Array<f64>|null=$arg0;let scene_sx_969:f64=$bind6971![0];let scene_sy_971:f64=$bind6971![1];let scene_d_974:f64=hypot((f64((f64(scene_x_954) + f64(0.5))) - f64(scene_sx_969)),(f64(((f64((f64(scene_y_952) + f64(0.5))) - f64(scene_sy_971)))) * f64(0.85)));
if((scene_d_974 < f64(scene_d1_958)))((((scene_d2_960 = scene_d1_958)) , ((scene_d1_958 = scene_d_974))) , ((scene_k_962 = scene_j_972)));else if((scene_d_974 < f64(scene_d2_960)))(scene_d2_960 = scene_d_974);}
function scene_fn1016(scene_x_1017:f64=NaN,scene_y_1018:f64=NaN,scene_a_1019:f64=NaN,scene_len_1020:f64=NaN):void{let scene_pts_1022:Array<Array<f64>|null>=[[scene_x_1017,scene_y_1018]];
{let scene_s_1024:f64=0.0;for(;(scene_s_1024 < f64(scene_len_1020));scene_s_1024++){(scene_a_1019 += scene_R_891.range(-(0.5),0.5));
(scene_x_1017 += (f64(cos(scene_a_1019)) * f64(scene_R_891.range(1.4,2.4))));
(scene_y_1018 += (f64(sin(scene_a_1019)) * f64(scene_R_891.range(1.4,2.4))));
if(!(scene_at_943(Math.floor(scene_x_1017),Math.floor(scene_y_1018))))break;
scene_pts_1022.push([scene_x_1017,scene_y_1018]);
if(($logical6974=($logical6973=(scene_pts_1022.length > f64(3.0)),$logical6973?(scene_cracks_1007.length < f64(18.0)):false),$logical6974?scene_R_891.chance(0.15):false))scene_walk_1009(scene_x_1017,scene_y_1018,(f64(scene_a_1019) + f64((f64(scene_R_891.sign()) * f64(scene_R_891.range(0.6,1.1))))),(f64(scene_len_1020) / f64(2.0)));}}
scene_cracks_1007.push(scene_pts_1022);}
function scene_fn1050(scene_t_1051:f64=NaN):f64{return (f64(scene_H_902) * f64(((f64(1.0) - f64(ease_outCubic(clamp((f64(scene_t_1051) / f64(scene_LOCK_878)))))))));
return NaN;}
function scene_shatter_1053():void{let scene_cells_1058:Map<f64,Array<Array<f64>>|null>=new Map<f64,Array<Array<f64>>|null>();
{let scene_y_1060:f64=0.0;for(;(scene_y_1060 < f64(scene_H_902));scene_y_1060++){let scene_x_1062:f64=0.0;for(;(scene_x_1062 < f64(scene_W_900));scene_x_1062++){let scene_k_1064:f64=$get6976(scene_ice_908,(f64((f64(scene_y_1060) * f64(scene_W_900))) + f64(scene_x_1062)));
if((scene_k_1064 < f64(0.0)))continue;
if(!(scene_cells_1058.has(scene_k_1064)))scene_cells_1058.set(scene_k_1064,[]);
let scene_i_1066:f64=(f64((f64(scene_y_1060) * f64(scene_W_900))) + f64(scene_x_1062));
(scene_cells_1058.has(scene_k_1064)?scene_cells_1058.get(scene_k_1064):null)!.push([scene_x_1062,scene_y_1060,(truth($get6979(scene_solid_914,scene_i_1066))?$get6980(scene_col_910,scene_i_1066):mix($get6981(scene_col_910,scene_i_1066),$get6982(scene_glass_912,scene_i_1066),0.3))]);}}}
{const $items6984=scene_cells_1058.values();for(let $i6985:i32=0;$i6985<$items6984.length;$i6985++){let scene_px_1068:Array<Array<f64>>|null=$items6984[$i6985];{scene_cx_1070=0.0;scene_cy_1072=0.0;
{const $items6987=scene_px_1068!;for(let $i6988:i32=0;$i6988<$items6987.length;$i6988++){const $bind6989:Array<f64>=$items6987[$i6988];let scene_x_1075:f64=$bind6989[0];let scene_y_1077:f64=$bind6989[1];(((scene_cx_1070 += (f64(scene_x_1075) + f64(0.5)))) , ((scene_cy_1072 += (f64(scene_y_1077) + f64(0.5)))));}}
(((scene_cx_1070 /= scene_px_1068!.length)) , ((scene_cy_1072 /= scene_px_1068!.length)));
let scene_map_1079:Map<string,f64>=new Map<string,f64>();let scene_r_1081:f64=(f64($variadic6990($array6991((scene_px_1068)!,scene_fn1085))) + f64(1.0));
{const $items6992=scene_px_1068!;for(let $i6993:i32=0;$i6993<$items6992.length;$i6993++){const $bind6994:Array<f64>=$items6992[$i6993];let scene_x_1092:f64=$bind6994[0];let scene_y_1094:f64=$bind6994[1];let scene_c_1096:f64=$bind6994[2];scene_map_1079.set((""+jsString(round((f64((f64(scene_x_1092) + f64(0.5))) - f64(scene_cx_1070))))+","+jsString(round((f64((f64(scene_y_1094) + f64(0.5))) - f64(scene_cy_1072))))+""),scene_c_1096);}}
let scene_dx_1098:f64=(f64(scene_cx_1070) - f64(scene_IX_1003));let scene_dy_1100:f64=(f64(scene_cy_1072) - f64(scene_IY_1005));let scene_d_1102:f64=($logical6996=hypot(scene_dx_1098,scene_dy_1100),truth($logical6996)?$logical6996:1.0);let scene_sp_1104:f64=scene_R_891.range(55.0,115.0);
let scene_life_1106:f64=scene_R_891.range(1.3,1.85);
scene_pieces_1034.push($object6997((f64(scene_pieces_1034.length) + f64(1.0)),(f64(scene_X0_904) + f64(scene_cx_1070)),(f64(scene_Y0_906) + f64(scene_cy_1072)),(f64((f64(((f64(scene_dx_1098) / f64(scene_d_1102)))) * f64(scene_sp_1104))) + f64(scene_R_891.range(-(18.0),18.0))),(f64((f64((f64(((f64(scene_dy_1100) / f64(scene_d_1102)))) * f64(scene_sp_1104))) * f64(0.6))) - f64(scene_R_891.range(110.0,220.0))),0.0,scene_R_891.range(-(9.0),9.0),scene_r_1081,scene_map_1079,scene_life_1106,scene_life_1106,false,scene_px_1068!.length));}}}
{let scene_i_1108:f64=0.0;for(;(scene_i_1108 < f64(64.0));scene_i_1108++){let scene_a_1110:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_891.range(-(1.45),1.45)));let scene_sp_1112:f64=scene_R_891.range(60.0,180.0);
scene_bits_1030.add($object6999(support_B_614.v_SHARD,(f64((f64(scene_X0_904) + f64(scene_IX_1003))) + f64(scene_R_891.range(-(6.0),6.0))),(f64((f64(scene_Y0_906) + f64(scene_IY_1005))) + f64(scene_R_891.range(-(8.0),8.0))),(f64(cos(scene_a_1110)) * f64(scene_sp_1112)),(f64(sin(scene_a_1110)) * f64(scene_sp_1112)),0.85,0.6,0.3,scene_R_891.range(0.9,1.6),scene_R_891.range(0.0,TAU),scene_R_891.range(-(20.0),20.0),scene_R_891.range(1.5,3.2),[$get7003(scene_C_889,7.0),$get7004(scene_C_889,6.0),$get7005(scene_C_889,5.0)][i32(Math.floor(scene_R_891.next()*[$get7006(scene_C_889,7.0),$get7007(scene_C_889,6.0),$get7008(scene_C_889,5.0)].length))]));}}
{let scene_i_1114:f64=0.0;for(;(scene_i_1114 < f64(14.0));scene_i_1114++)scene_ps_1028.spawn(4.0,scene_R_891.range(-(10.0),10.0),-(scene_R_891.range(1.0,20.0)),(f64(scene_R_891.sign()) * f64(scene_R_891.range(20.0,80.0))),-(scene_R_891.range(4.0,20.0)),scene_R_891.range(0.6,1.1),(scene_R_891.chance(0.5)?$get7009(scene_C_889,6.0):$get7010(scene_C_889,5.0)),scene_R_891.range(2.5,4.5));}
{let scene_i_1116:f64=0.0;for(;(scene_i_1116 < f64(16.0));scene_i_1116++)scene_ps_1028.spawn(6.0,scene_R_891.range(-(16.0),16.0),-(scene_R_891.range(4.0,38.0)),scene_R_891.range(-(40.0),40.0),-(scene_R_891.range(10.0,60.0)),scene_R_891.range(0.4,1.0),[WHITE,$get7012(scene_C_889,6.0)][i32(Math.floor(scene_R_891.next()*[WHITE,$get7013(scene_C_889,6.0)].length))],scene_R_891.range(1.0,2.4));}
scene_lights_1032.add(0.0,(f64(scene_Y0_906) + f64(scene_IY_1005)),46.0,WHITE,0.75,0.14);
scene_lights_1032.add(0.0,(f64(scene_Y0_906) + f64(scene_IY_1005)),70.0,$get7014(scene_C_889,4.0),0.6,0.5);}
function scene_fn1085($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>|null=null):f64{const $bind7015:Array<f64>=$arg0;let scene_x_1087:f64=$bind7015[0];let scene_y_1089:f64=$bind7015[1];return hypot((f64((f64(scene_x_1087) + f64(0.5))) - f64(scene_cx_1070)),(f64((f64(scene_y_1089) + f64(0.5))) - f64(scene_cy_1072)));
return NaN;}
function scene_fn1120(scene_dt_1121:f64=NaN):void{(scene_t_1038 += scene_dt_1121);
if((scene_t_1038 < f64(scene_LOCK_878))){let scene_y_1123:f64=(f64(scene_Y0_906) + f64(scene_level_1046(scene_t_1038)));
if(scene_R_891.chance(0.7))scene_ps_1028.spawn(6.0,scene_R_891.range(-(10.0),10.0),scene_y_1123,scene_R_891.range(-(12.0),12.0),-(scene_R_891.range(0.0,18.0)),scene_R_891.range(0.25,0.5),(scene_R_891.chance(0.5)?WHITE:$get7016(scene_C_889,6.0)),scene_R_891.range(0.8,1.8));
if(scene_R_891.chance(0.25))scene_ps_1028.spawn(4.0,scene_R_891.range(-(8.0),8.0),-(1.0),(f64(scene_R_891.sign()) * f64(scene_R_891.range(15.0,50.0))),-(scene_R_891.range(2.0,10.0)),scene_R_891.range(0.6,1.0),$get7017(scene_C_889,6.0),scene_R_891.range(2.0,3.5));}
if(($logical7018=!(scene_locked_1040),$logical7018?(scene_t_1038 >= f64(scene_LOCK_878)):false)){(scene_locked_1040 = true);
scene_lights_1032.add(0.0,-(20.0),54.0,$get7019(scene_C_889,4.0),0.6,0.3);
{let scene_i_1125:f64=0.0;for(;(scene_i_1125 < f64(6.0));scene_i_1125++)scene_ps_1028.spawn(6.0,scene_R_891.range(-(12.0),12.0),-(scene_R_891.range(4.0,36.0)),0.0,-(4.0),scene_R_891.range(0.35,0.7),[WHITE,$get7021(scene_C_889,6.0)][i32(Math.floor(scene_R_891.next()*[WHITE,$get7022(scene_C_889,6.0)].length))],scene_R_891.range(1.2,2.4));}}
if(($logical7024=($logical7023=scene_locked_1040,$logical7023?(scene_t_1038 < f64(scene_CRACK_880)):false),$logical7024?scene_R_891.chance(0.08):false))scene_ps_1028.spawn(6.0,scene_R_891.range(-(11.0),11.0),-(scene_R_891.range(2.0,36.0)),0.0,-(3.0),scene_R_891.range(0.3,0.6),[WHITE,$get7026(scene_C_889,6.0)][i32(Math.floor(scene_R_891.next()*[WHITE,$get7027(scene_C_889,6.0)].length))],scene_R_891.range(0.8,2.0));
if(($logical7028=!(scene_cracked_1042),$logical7028?(scene_t_1038 >= f64(scene_CRACK_880)):false)){(scene_cracked_1042 = true);
{let scene_i_1127:f64=0.0;for(;(scene_i_1127 < f64(5.0));scene_i_1127++){let scene_a_1129:f64=scene_R_891.range(0.0,TAU);let scene_sp_1131:f64=scene_R_891.range(60.0,150.0);
scene_bits_1030.add($object7029(support_B_614.v_SHARD,(f64(scene_X0_904) + f64(scene_IX_1003)),(f64(scene_Y0_906) + f64(scene_IY_1005)),(f64(cos(scene_a_1129)) * f64(scene_sp_1131)),(f64((f64(sin(scene_a_1129)) * f64(scene_sp_1131))) - f64(60.0)),0.8,0.6,0.3,scene_R_891.range(0.5,0.9),scene_R_891.range(0.0,TAU),scene_R_891.range(-(20.0),20.0),scene_R_891.range(1.0,2.0),$get7030(scene_C_889,6.0)));}}
scene_lights_1032.add(0.0,(f64(scene_Y0_906) + f64(scene_IY_1005)),24.0,WHITE,0.7,0.1);}
if(($logical7031=!(scene_burst_1044),$logical7031?(scene_t_1038 >= f64(scene_BURST_882)):false)){(scene_burst_1044 = true);
scene_shatter_1053();}
{let scene_i_1133:f64=(f64(scene_pieces_1034.length) - f64(1.0));for(;(scene_i_1133 >= f64(0.0));scene_i_1133--){let scene_q_1135:Record4478|null=$get7032(scene_pieces_1034,scene_i_1133);
if((((scene_q_1135!.v_life -= scene_dt_1121)) <= f64(0.0))){scene_pieces_1034.splice(i32(scene_i_1133),i32(1.0));
continue;}
if(scene_q_1135!.v_rest){if(($logical7033=(scene_t_1038 < f64((f64(3.3) - f64(0.9)))),$logical7033?scene_R_891.chance(0.02):false))scene_ps_1028.spawn(4.0,scene_q_1135!.v_x,(f64(scene_q_1135!.v_y) - f64(1.0)),scene_R_891.range(-(4.0),4.0),-(scene_R_891.range(4.0,10.0)),scene_R_891.range(0.5,0.8),$get7034(scene_C_889,5.0),scene_R_891.range(1.5,2.5));
continue;}
(scene_q_1135!.v_vy += (f64(900.0) * f64(scene_dt_1121)));
(scene_q_1135!.v_vx -= (f64((f64(scene_q_1135!.v_vx) * f64(0.5))) * f64(scene_dt_1121)));
(scene_q_1135!.v_x += (f64(scene_q_1135!.v_vx) * f64(scene_dt_1121)));
(scene_q_1135!.v_y += (f64(scene_q_1135!.v_vy) * f64(scene_dt_1121)));
(scene_q_1135!.v_a += (f64(scene_q_1135!.v_va) * f64(scene_dt_1121)));
let scene_g_1137:f64=(f64(-(scene_q_1135!.v_r)) * f64(0.55));
if(($logical7035=(scene_q_1135!.v_y > f64(scene_g_1137)),$logical7035?(scene_q_1135!.v_vy > f64(0.0)):false)){(scene_q_1135!.v_y = scene_g_1137);
if((scene_q_1135!.v_vy > f64(90.0))){scene_rime_1036.push($object7036(scene_q_1135!.v_x,(f64(2.0) + f64((f64(scene_q_1135!.v_r) * f64(0.6)))),scene_t_1038));
(scene_q_1135!.v_vy *= -(0.32));
(scene_q_1135!.v_vx *= 0.65);
(scene_q_1135!.v_va = (f64((f64(scene_q_1135!.v_va) * f64(0.5))) + f64(scene_R_891.range(-(4.0),4.0))));
if((scene_q_1135!.v_n > f64(8.0)))scene_ps_1028.spawn(6.0,scene_q_1135!.v_x,scene_q_1135!.v_y,0.0,-(6.0),0.3,WHITE,1.2);
{let scene_j_1139:f64=0.0;for(;(scene_j_1139 < f64(2.0));scene_j_1139++)scene_ps_1028.spawn(5.0,(f64(scene_q_1135!.v_x) + f64(scene_R_891.range(-(2.0),2.0))),-(0.5),(f64(scene_R_891.sign()) * f64(scene_R_891.range(10.0,30.0))),-(scene_R_891.range(2.0,8.0)),scene_R_891.range(0.3,0.5),$get7038(scene_C_889,5.0),scene_R_891.range(1.2,2.0));}}else if((Math.abs(scene_q_1135!.v_vx) > f64(12.0)))((((scene_q_1135!.v_vy = 0.0)) , ((scene_q_1135!.v_vx *= 0.9))) , ((scene_q_1135!.v_va *= 0.85)));else (((scene_q_1135!.v_rest = true)) , ((scene_q_1135!.v_vx = (scene_q_1135!.v_vy = 0.0))));}}}
scene_bits_1030.update(scene_dt_1121);
scene_ps_1028.update(scene_dt_1121);
scene_lights_1032.update(scene_dt_1121);}
function scene_fn1142(scene_p_1143:Writer=changetype<Writer>(0)):void{let scene_k_1145:f64=(f64(smooth(0.1,scene_LOCK_878,scene_t_1038)) * f64(((f64(1.0) - f64(smooth((f64(scene_BURST_882) + f64(0.6)),(f64(scene_BURST_882) + f64(1.6)),scene_t_1038))))));let scene_reach_1147:f64=(f64(6.0) + f64((f64(12.0) * f64(smooth(0.0,(f64(scene_LOCK_878) + f64(0.3)),scene_t_1038)))));
if((scene_k_1145 > f64(0.0))){let scene_x_1149:f64=Math.floor(-(scene_reach_1147));for(;(scene_x_1149 <= f64(Math.ceil(scene_reach_1147)));scene_x_1149++){let scene_h_1151:f64=rand(scene_x_1149,17.0);let scene_e_1153:f64=(f64(1.0) - f64((f64(Math.abs(scene_x_1149)) / f64(((f64(scene_reach_1147) + f64(1.0)))))));
scene_p_1143.dot(scene_x_1149,0.0,((scene_h_1151 < f64(0.3))?WHITE:$get7039(scene_C_889,6.0)),(f64(scene_k_1145) * f64(Math.min(1.0,(f64(scene_e_1153) * f64(2.0))))));
if((scene_h_1151 < f64(0.5)))scene_p_1143.dot(scene_x_1149,1.0,$get7040(scene_C_889,5.0),(f64(scene_k_1145) * f64(scene_e_1153)));
if(($logical7041=(scene_h_1151 < f64(0.35)),$logical7041?(scene_e_1153 > f64(0.3)):false))scene_p_1143.dot(scene_x_1149,-(1.0),$get7042(scene_C_889,6.0),(f64(scene_k_1145) * f64(scene_e_1153)));}}
if((scene_k_1145 > f64(0.0)))scene_p_1143.glow(0.0,-(2.0),26.0,$get7043(scene_C_889,4.0),(f64(0.25) * f64(scene_k_1145)));
{const $items7044=scene_rime_1036;for(let $i7045:i32=0;$i7045<$items7044.length;$i7045++){let scene_r_1155:Record5340=$items7044[$i7045];{let scene_a_1157:f64=(f64(clamp((f64(((f64(scene_t_1038) - f64(scene_r_1155.v_t0)))) / f64(0.08)))) * f64(((f64(1.0) - f64(smooth((f64(3.3) - f64(1.0)),(f64(3.3) - f64(0.15)),scene_t_1038))))));
{let scene_x_1159:f64=Math.floor((f64(scene_r_1155.v_x) - f64(scene_r_1155.v_w)));for(;(scene_x_1159 <= f64((f64(scene_r_1155.v_x) + f64(scene_r_1155.v_w))));scene_x_1159++){let scene_h_1161:f64=rand(scene_x_1159,23.0);
if((scene_h_1161 < f64(0.7)))scene_p_1143.dot(scene_x_1159,0.0,((scene_h_1161 < f64(0.25))?WHITE:$get7046(scene_C_889,6.0)),scene_a_1157);
if((scene_h_1161 < f64(0.3)))scene_p_1143.dot(scene_x_1159,1.0,$get7047(scene_C_889,5.0),(f64(scene_a_1157) * f64(0.7)));}}}}}
scene_ps_1028.draw(1);}
function scene_fn1164(scene_p_1165:Writer=changetype<Writer>(0)):void{if(!(scene_burst_1044)){let scene_lv_1167:f64=scene_level_1046(scene_t_1038);let scene_shake_1169:f64=(($logical7048=(scene_t_1038 > f64(scene_CRACK_880)),$logical7048?(scene_t_1038 < f64(scene_BURST_882)):false)?(f64(((truth((f64(Math.floor((f64(scene_t_1038) * f64(50.0)))) % f64(2.0)))?1.0:-(1.0)))) * f64((((scene_t_1038 > f64((f64(scene_BURST_882) - f64(0.15))))?1.0:0.5)))):0.0);
let scene_glint_1171:f64=((scene_t_1038 > f64(scene_LOCK_878))?(f64(((f64(((f64(scene_t_1038) - f64(scene_LOCK_878)))) * f64(0.9)))) % f64(1.6)):-(1.0));
{let scene_y_1173:f64=0.0;for(;(scene_y_1173 < f64(scene_H_902));scene_y_1173++){if((scene_y_1173 < f64(Math.floor(scene_lv_1167))))continue;
{let scene_x_1175:f64=0.0;for(;(scene_x_1175 < f64(scene_W_900));scene_x_1175++){let scene_i_1177:f64=(f64((f64(scene_y_1173) * f64(scene_W_900))) + f64(scene_x_1175));
if(($get7049(scene_ice_908,scene_i_1177) < f64(0.0)))continue;
let scene_c_1179:f64=(($logical7050=(scene_y_1173 == Math.floor(scene_lv_1167)),$logical7050?(scene_t_1038 < f64(scene_LOCK_878)):false)?(((rand(scene_x_1175,5.0) < f64(0.6))?WHITE:$get7051(scene_C_889,6.0))):(($logical7052=(scene_t_1038 >= f64(scene_LOCK_878)),$logical7052?(scene_t_1038 < f64((f64(scene_LOCK_878) + f64(0.05)))):false)?WHITE:$get7053(scene_col_910,scene_i_1177)));
let scene_g_1181:f64=Math.abs((f64((f64(((f64(scene_x_1175) + f64((f64(((f64(scene_H_902) - f64(scene_y_1173)))) * f64(0.6)))))) / f64(((f64(scene_W_900) + f64((f64(scene_H_902) * f64(0.6)))))))) - f64(scene_glint_1171)));let scene_on_1183:bool=($logical7054=(scene_glint_1171 >= f64(0.0)),$logical7054?(scene_glint_1171 <= f64(1.0)):false);
if(($logical7055=scene_on_1183,$logical7055?(scene_g_1181 < f64(0.035)):false))(scene_c_1179 = WHITE);else if(($logical7058=($logical7056=scene_on_1183,$logical7056?(scene_g_1181 < f64(0.07)):false),$logical7058?(scene_c_1179 != $get7057(scene_C_889,3.0)):false))(scene_c_1179 = $get7059(scene_C_889,6.0));
scene_p_1165.px((f64((f64(scene_X0_904) + f64(scene_x_1175))) + f64(scene_shake_1169)),(f64(scene_Y0_906) + f64(scene_y_1173)),scene_c_1179);
if(($logical7062=!(truth($get7060(scene_solid_914,scene_i_1177))),$logical7062?(scene_c_1179 == $get7061(scene_col_910,scene_i_1177)):false))scene_p_1165.blend((f64((f64(scene_X0_904) + f64(scene_x_1175))) + f64(scene_shake_1169)),(f64(scene_Y0_906) + f64(scene_y_1173)),$get7063(scene_glass_912,scene_i_1177),0.3);}}}}
{let scene_y_1185:f64=Math.max(0.0,(f64(Math.floor(scene_lv_1167)) - f64(1.0)));for(;(scene_y_1185 <= f64(scene_H_902));scene_y_1185++){let scene_x_1187:f64=-(1.0);for(;(scene_x_1187 <= f64(scene_W_900));scene_x_1187++)if(($logical7069=($logical7068=!(scene_at_943(scene_x_1187,scene_y_1185)),$logical7068?(($logical7067=($logical7066=($logical7064=scene_at_943((f64(scene_x_1187) - f64(1.0)),scene_y_1185),$logical7064?true:scene_at_943((f64(scene_x_1187) + f64(1.0)),scene_y_1185)),$logical7066?true:(($logical7065=scene_at_943(scene_x_1187,(f64(scene_y_1185) + f64(1.0))),$logical7065?((f64(scene_y_1185) + f64(1.0)) >= f64(scene_lv_1167)):false))),$logical7067?true:scene_at_943(scene_x_1187,(f64(scene_y_1185) - f64(1.0))))):false),$logical7069?(scene_y_1185 < f64(scene_H_902)):false))scene_p_1165.px((f64((f64(scene_X0_904) + f64(scene_x_1187))) + f64(scene_shake_1169)),(f64(scene_Y0_906) + f64(scene_y_1185)),$get7070(scene_C_889,0.0));}}
{const $items7071=scene_spikes_987;for(let $i7072:i32=0;$i7072<$items7071.length;$i7072++){let scene_s_1189:Record3914=$items7071[$i7072];{let scene_g_1191:f64=ease_outBack(clamp((f64(((f64(scene_t_1038) - f64(scene_s_1189.v_at)))) / f64(0.12))),2.4);
if((scene_g_1191 > f64(0.0)))support_crystal_608(scene_p_1165,(f64(scene_s_1189.v_x) + f64(scene_shake_1169)),scene_s_1189.v_base,(f64(scene_s_1189.v_h) * f64(scene_g_1191)),scene_s_1189.v_w,(f64(scene_s_1189.v_lean) * f64(scene_g_1191)),scene_C_889,$object7073((scene_t_1038 < f64((f64(scene_s_1189.v_at) + f64(0.04))))));}}}
if(scene_cracked_1042){let scene_k_1193:f64=clamp((f64(((f64(scene_t_1038) - f64(scene_CRACK_880)))) / f64(0.25)));
{const $items7074=scene_cracks_1007;for(let $i7075:i32=0;$i7075<$items7074.length;$i7075++){let scene_pts_1195:Array<Array<f64>|null>=$items7074[$i7075];{let scene_i_1197:f64=0.0;let scene_n_1199:f64=Math.floor((f64(scene_pts_1195.length) * f64(scene_k_1193)));for(;(scene_i_1197 < f64(scene_n_1199));scene_i_1197++){const $bind7077:Array<f64>|null=$get7076(scene_pts_1195,scene_i_1197);let scene_x_1202:f64=$bind7077![0];let scene_y_1204:f64=$bind7077![1];let scene_fresh_1206:bool=($logical7078=(scene_i_1197 > f64((f64(scene_n_1199) - f64(3.0)))),$logical7078?((f64(scene_t_1038) - f64(scene_CRACK_880)) < f64(0.3)):false);
scene_p_1165.px((f64((f64(scene_X0_904) + f64(scene_x_1202))) + f64(scene_shake_1169)),(f64(scene_Y0_906) + f64(scene_y_1204)),(scene_fresh_1206?WHITE:$get7079(scene_C_889,7.0)));
if(!(scene_fresh_1206))scene_p_1165.px((f64((f64(scene_X0_904) + f64(scene_x_1202))) + f64(scene_shake_1169)),(f64((f64(scene_Y0_906) + f64(scene_y_1204))) + f64(1.0)),$get7080(scene_C_889,1.0));}}}}}
scene_p_1165.glow(0.0,-(18.0),30.0,$get7081(scene_C_889,4.0),(f64(0.18) * f64(smooth(0.0,scene_LOCK_878,scene_t_1038))));
if(($logical7082=(scene_t_1038 > f64(scene_LOCK_878)),$logical7082?(scene_t_1038 < f64((f64(scene_LOCK_878) + f64(0.18)))):false))sparkle(scene_p_1165,-(4.0),(f64(scene_Y0_906) + f64(8.0)),round((f64(8.0) * f64(((f64(1.0) - f64((f64(((f64(scene_t_1038) - f64(scene_LOCK_878)))) / f64(0.18)))))))),WHITE,$get7083(scene_C_889,5.0),0.6);}else if((scene_t_1038 < f64((f64(scene_BURST_882) + f64(0.08))))){let scene_k_1208:f64=(f64(((f64(scene_t_1038) - f64(scene_BURST_882)))) / f64(0.08));
scene_p_1165.circle((f64(scene_X0_904) + f64(scene_IX_1003)),(f64(scene_Y0_906) + f64(scene_IY_1005)),(f64((f64(10.0) * f64(((f64(1.0) - f64(scene_k_1208)))))) + f64(3.0)),WHITE);}
{const $items7084=scene_pieces_1034;for(let $i7085:i32=0;$i7085<$items7084.length;$i7085++){let scene_q_1210:Record4478|null=$items7084[$i7085];{let scene_ca_1212:f64=cos(scene_q_1210!.v_a);let scene_sa_1214:f64=sin(scene_q_1210!.v_a);let scene_fade_1216:f64=Math.min(1.0,(f64(scene_q_1210!.v_life) / f64(0.5)));let scene_r_1218:f64=Math.ceil(scene_q_1210!.v_r);
{let scene_py_1220:f64=-(scene_r_1218);for(;(scene_py_1220 <= f64(scene_r_1218));scene_py_1220++){let scene_px_1222:f64=-(scene_r_1218);for(;(scene_px_1222 <= f64(scene_r_1218));scene_px_1222++){let scene_ux_1224:f64=round((f64((f64(scene_px_1222) * f64(scene_ca_1212))) + f64((f64(scene_py_1220) * f64(scene_sa_1214)))));let scene_uy_1226:f64=round((f64((f64(-(scene_px_1222)) * f64(scene_sa_1214))) + f64((f64(scene_py_1220) * f64(scene_ca_1212)))));let scene_c_1228:f64=(scene_q_1210!.v_map.has((""+jsString(scene_ux_1224)+","+jsString(scene_uy_1226)+""))?scene_q_1210!.v_map.get((""+jsString(scene_ux_1224)+","+jsString(scene_uy_1226)+"")):NaN);
if(($logical7086=scene_c_1228,truth($logical7086)?(rand(scene_ux_1224,scene_uy_1226,scene_q_1210!.v_id) < f64(scene_fade_1216)):false))scene_p_1165.px((f64(Math.floor(scene_q_1210!.v_x)) + f64(scene_px_1222)),(f64(Math.floor(scene_q_1210!.v_y)) + f64(scene_py_1220)),(((f64(scene_q_1210!.v_max) - f64(scene_q_1210!.v_life)) < f64(0.05))?WHITE:scene_c_1228));}}}
if((scene_q_1210!.v_n > f64(6.0)))scene_p_1165.glow(scene_q_1210!.v_x,scene_q_1210!.v_y,6.0,$get7087(scene_C_889,5.0),(f64(0.2) * f64(scene_fade_1216)));}}}
scene_bits_1030.draw(scene_p_1165);
scene_ps_1028.draw(0);
scene_lights_1032.draw();}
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
let support_PF_612:Record1794=$object7088(1.0,2.0,4.0);
let support_B_614:Record1806=$object7089(0.0,1.0,2.0);
let scene_LOCK_878:f64=0.5;let scene_CRACK_880:f64=1.05;let scene_BURST_882:f64=1.4;
function $array6861(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6862():Record470{const r=new Record470();return r;}
function $get6864(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6865(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6867(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6871(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push6872(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6873():Record511{const r=new Record511();return r;}
function $get6875(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6877(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object6879(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6882(a0:f64):Record1717{const r=new Record1717();r.v_length=a0;return r;}
function $from6884(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6886(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6887(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6888(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6890(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6891(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6892(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6893(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6894(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6895():Record2637{const r=new Record2637();return r;}
function $array6896(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6903(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6905(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6909(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6910(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6911(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool):Record3180|null{const r=new Record3180();r.v_x=a0;r.v_y=a1;r.v_mx=a2;r.v_my=a3;r.v_c=a4;r.v_edge=a5;r.has_v_edge=true;return r;}
function $object6916(a0:Array<Record3180|null>,a1:f64,a2:f64,a3:f64,a4:f64,a5:((a0:f64,a1:f64)=>bool),a6:((a0:f64,a1:f64)=>Record3180|null)):Record3248{const r=new Record3248();r.v_list=a0;r.v_w=a1;r.v_h=a2;r.v_x=a3;r.v_y=a4;r.v_on=a5;r.v_cell=a6;return r;}
function $get6920(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6922(a:Array<Record3180|null>,i:f64):Record3180|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6928(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6931(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6932(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get6933(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6935(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6936(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6937(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6939(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6940(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6941(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6942(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6944(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6947(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6949(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3914{const r=new Record3914();r.v_x=a0;r.v_base=a1;r.v_h=a2;r.v_w=a3;r.v_lean=a4;r.v_at=a5;return r;}
function $object6953(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3914{const r=new Record3914();r.v_x=a0;r.v_base=a1;r.v_h=a2;r.v_w=a3;r.v_lean=a4;r.v_at=a5;return r;}
function $get6956(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6957(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6958(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6959(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6955(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>,a3:f64):Record4196{const r=new Record4196();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;r.v_haze=a3;return r;}
function $get6960(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6961(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6962(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6963(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6964(a0:((a0:f64)=>f64)):Record4226{const r=new Record4226();r.v_ground=a0;return r;}
function $object6965(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4810{const r=new Record4810();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get6969(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6976(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6979(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6980(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6981(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6982(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $variadic6990(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $array6991(a:Array<Array<f64>>|null,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>|null)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a!.length;i++)out.push(cb(a![i],f64(i),a));return out;}
function $object6997(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:Map<string,f64>,a9:f64,a10:f64,a11:bool,a12:f64):Record4478|null{const r=new Record4478();r.v_id=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_a=a5;r.v_va=a6;r.v_r=a7;r.v_map=a8;r.v_life=a9;r.v_max=a10;r.v_rest=a11;r.has_v_rest=true;r.v_n=a12;return r;}
function $get7000(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7001(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7002(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7003(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7004(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7005(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7006(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7007(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7008(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6999(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Record1851|null{const r=new Record1851();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_c=a12;return r;}
function $get7009(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7010(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7011(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7012(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7013(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7014(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7016(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7017(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7019(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7020(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7021(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7022(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7025(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7026(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7027(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7030(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7029(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Record1851|null{const r=new Record1851();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_c=a12;return r;}
function $get7032(a:Array<Record4478|null>,i:f64):Record4478|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7034(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7036(a0:f64,a1:f64,a2:f64):Record5340{const r=new Record5340();r.v_x=a0;r.v_w=a1;r.v_t0=a2;return r;}
function $get7038(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7039(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7040(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7042(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7043(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7046(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7047(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7049(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7051(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7053(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7057(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7059(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7060(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7061(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7063(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7070(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7073(a0:bool):Record2637{const r=new Record2637();r.v_white=a0;r.has_v_white=true;return r;}
function $get7076(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7079(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7080(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7081(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7083(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7087(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7088(a0:f64,a1:f64,a2:f64):Record1794{const r=new Record1794();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object7089(a0:f64,a1:f64,a2:f64):Record1806{const r=new Record1806();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object7091(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1851|null,a12:f64,a13:f64):Record1851|null{const r=new Record1851();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get7093(a:Array<Record1851|null>,i:f64):Record1851|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array7100(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7102(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7103(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7104(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7105(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7106(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7107():Record4226{const r=new Record4226();return r;}
let savedFx:Record4810=changetype<Record4810>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1229();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_876(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
