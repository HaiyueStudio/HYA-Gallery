// Native port of status/confused; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1864{v_length:f64=NaN;}
class Record2784{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3546{v_w:f64=NaN;v_h:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_body:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_up:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_side:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:Array<f64>=changetype<Array<f64>>(0);v_rows:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);}
class Record958{}
class Record3934{v_x0:f64=NaN;v_x1:f64=NaN;v_y0:f64=NaN;v_y1:f64=NaN;v_px:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_skin:f64=NaN;}
class Record1373{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_marks:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record4803{v_x:f64=NaN;v_y:f64=NaN;v_t0:f64=NaN;v_big:f64=NaN;}
class support_Class616{v_list:Array<Record1998|null>=changetype<Array<Record1998|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1963=$object6196()){(this.v_list = []);
(this.v_ground = ($nullish6197=support_opts_622.v_ground,($nullish6197==null?(support_fn625):$nullish6197)));}
add(support_b_632:Record1998|null=null):void{let support_life_634:f64=($nullish6179=support_b_632!.v_life,(isNaN($nullish6179)?1.0:$nullish6179));
this.v_list.push($object6180(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1998|null=$get6182(this.v_list,support_i_646);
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
if(($logical6184=($logical6183=(support_b_648!.v_g <= f64(0.0)),$logical6183?true:(support_b_648!.v_y < f64(support_floor_650))),$logical6184?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical6185=(support_b_648!.v_bounce > f64(0.0)),$logical6185?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items6186=this.v_list;for(let $i6187:i32=0;$i6187<$items6186.length;$i6187++){let support_b_660:Record1998|null=$items6186[$i6187];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array6189(((($nullish6190=support_b_660!.v_ramp,($nullish6190==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6190))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get6191(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get6192(support_R_670,(f64(support_n_672) - f64(1.0))):$get6193(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get6194(support_R_670,(f64(support_n_672) - f64(3.0))):$get6195(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1941{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1953{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1998{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1963{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5966:bool=false;
let $logical5975:f64=NaN;
let $logical5976:f64=NaN;
let $logical5995:bool=false;
let $nullish6003:f64=NaN;
let $nullish6004:f64=NaN;
let $logical6005:bool=false;
let $logical6006:bool=false;
let $logical6007:bool=false;
let $logical6008:bool=false;
let $logical6010:bool=false;
let $logical6012:bool=false;
let $logical6013:bool=false;
let $logical6015:bool=false;
let $logical6022:bool=false;
let $logical6023:bool=false;
let $logical6024:bool=false;
let $logical6025:f64=NaN;
let $logical6029:bool=false;
let $logical6030:bool=false;
let $logical6031:bool=false;
let $logical6033:bool=false;
let $logical6037:bool=false;
let $logical6038:bool=false;
let $logical6039:bool=false;
let $logical6043:Record958|null=null;
let $logical6045:bool=false;
let $logical6047:bool=false;
let $logical6051:bool=false;
let $logical6052:bool=false;
let $logical6053:bool=false;
let $logical6054:f64=NaN;
let $logical6062:bool=false;
let $logical6071:bool=false;
let $logical6072:bool=false;
let $logical6073:bool=false;
let $logical6076:bool=false;
let $logical6090:f64=NaN;
let $logical6091:bool=false;
let $logical6093:bool=false;
let $nullish6094:f64=NaN;
let $logical6100:f64=NaN;
let $logical6101:bool=false;
let $logical6106:bool=false;
let $logical6107:bool=false;
let $logical6108:bool=false;
let $logical6109:bool=false;
let $logical6110:bool=false;
let $logical6111:bool=false;
let $logical6116:bool=false;
let $logical6120:bool=false;
let $logical6121:bool=false;
let $logical6122:bool=false;
let $logical6125:bool=false;
let $logical6126:bool=false;
let $logical6127:bool=false;
let $logical6130:bool=false;
let $logical6131:bool=false;
let $logical6132:bool=false;
let $logical6156:bool=false;
let $logical6157:bool=false;
let $logical6158:bool=false;
let $logical6169:bool=false;
let $nullish6179:f64=NaN;
let $logical6183:bool=false;
let $logical6184:bool=false;
let $logical6185:bool=false;
let $nullish6188:Array<f64>=changetype<Array<f64>>(0);
let $nullish6190:Array<f64>=changetype<Array<f64>>(0);
let $nullish6197:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_a_1307:MaskActor=changetype<MaskActor>(0);
let scene_C_1303:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1299:Writer=changetype<Writer>(0);
let scene_breathe_1237:f64=NaN;
let scene_turns_1233:f64=NaN;
let scene_rot_1231:f64=NaN;
let scene_cy_1228:f64=NaN;
let scene_cx_1227:f64=NaN;
let shared_oy_1192:f64=NaN;
let shared_ox_1190:f64=NaN;
let shared_w_1188:f64=NaN;
let shared_h_1186:f64=NaN;
let shared_flip_1184:bool=false;
let shared_k_1183:f64=NaN;
let shared_rows_1182:Array<string>=changetype<Array<string>>(0);
let shared_oy_1162:f64=NaN;
let shared_ox_1160:f64=NaN;
let shared_w_1158:f64=NaN;
let shared_h_1156:f64=NaN;
let shared_flip_1154:bool=false;
let shared_k_1153:f64=NaN;
let shared_rows_1152:Array<string>=changetype<Array<string>>(0);
let shared_oy_1132:f64=NaN;
let shared_ox_1130:f64=NaN;
let shared_w_1128:f64=NaN;
let shared_h_1126:f64=NaN;
let shared_flip_1124:bool=false;
let shared_k_1123:f64=NaN;
let shared_rows_1122:Array<string>=changetype<Array<string>>(0);
let shared_dy_1092:f64=NaN;
let shared_dx_1090:f64=NaN;
let shared_y_1087:f64=NaN;
let shared_x_1085:f64=NaN;
let shared_col_1021:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_S_1017:Record3546|null=null;
let shared_a_1005:MaskActor=changetype<MaskActor>(0);
let shared_inside_966:((a0:f64,a1:f64)=>string)|null=null;
let shared_oy_938:f64=NaN;
let shared_ox_936:f64=NaN;
let shared_w_934:f64=NaN;
let shared_h_932:f64=NaN;
let shared_flip_930:bool=false;
let shared_k_929:f64=NaN;
let shared_rows_928:Array<string>=changetype<Array<string>>(0);
let shared_data_863:Uint8Array=changetype<Uint8Array>(0);
let shared_h_861:f64=NaN;
let shared_w_859:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5966=(numbers_t_412 <= f64(numbers_t0_413)),$logical5966?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5967((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5968()):Array<Array<f64>|null>{const $bind5969:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5969.v_jag)?0.22:$bind5969.v_jag);let shape_depth_482:f64=(isNaN($bind5969.v_depth)?5.0:$bind5969.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5970(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5972:Array<f64>|null=$get5971(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5972![0];let shape_ay_495:f64=$bind5972![1];const $bind5974:Array<f64>|null=$get5973(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5974![0];let shape_by_500:f64=$bind5974![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5978(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5975=shape_L_506,truth($logical5975)?$logical5975:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5976=shape_L_506,truth($logical5976)?$logical5976:1.0)))))) * f64(shape_off_508))))],$get5977(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5979()):Array<Array<Array<f64>|null>>{const $bind5980:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5980.v_count)?3.0:$bind5980.v_count);let shape_len_520:f64=(isNaN($bind5980.v_len)?20.0:$bind5980.v_len);let shape_jag_522:f64=(isNaN($bind5980.v_jag)?0.3:$bind5980.v_jag);let shape_spread_524:f64=(isNaN($bind5980.v_spread)?0.9:$bind5980.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5982:Array<f64>|null=$get5981(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5982![0];let shape_y_535:f64=$bind5982![1];const $bind5984:Array<f64>|null=$get5983(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5984![0];let shape_py_540:f64=$bind5984![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5985(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5990(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5992((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5993(support_R_704,(f64(support_n_706) - f64(2.0))):$get5994(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5995=(support_r_736 <= f64(0.0)),$logical5995?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5996((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5997(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5998(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5999(support_R_747,(f64(support_n_749) - f64(3.0))):$get6000(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2784=$object6001()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array6002((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish6003=support_opts_783.v_a,(isNaN($nullish6003)?1.0:$nullish6003));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish6004=support_opts_783.v_glint,(isNaN($nullish6004)?-(1.0):$nullish6004));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical6008=($logical6006=($logical6005=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical6005?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical6006?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical6008?true:(($logical6007=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical6007?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get6009(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical6010=(support_glint_802 >= f64(0.0)),$logical6010?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get6011(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical6013=($logical6012=(support_u_813 >= f64(0.0)),$logical6012?(support_u_813 <= f64(1.0)):false),$logical6013?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shape_833(shared_a_852:MaskActor=changetype<MaskActor>(0)):Record3546|null{let shared_m_854:MaskBits=shared_a_852.mask;
let shared_s_856:Record3546|null=(shared_SHAPES_847.has(shared_m_854)?shared_SHAPES_847.get(shared_m_854):null);
if((shared_s_856!=null))return shared_s_856;
const $bind6014:MaskBits=shared_m_854;shared_w_859=$bind6014.w;shared_h_861=$bind6014.h;shared_data_863=$bind6014.data;let shared_on_865:((a0:f64,a1:f64)=>bool)=shared_fn870;
let shared_body_874:Array<Array<f64>>=[];let shared_up_876:Array<Array<f64>>=[];let shared_side_878:Array<Array<f64>>=[];let shared_outline_880:Array<Array<f64>>=[];let shared_top_882:Array<f64>=[];let shared_rows_884:Array<Array<f64>>=[];
{let shared_x_886:f64=0.0;for(;(shared_x_886 < f64(shared_w_859));shared_x_886++){let shared_y_888:f64=0.0;
while(($logical6015=(shared_y_888 < f64(shared_h_861)),$logical6015?!(shared_on_865(shared_x_886,shared_y_888)):false))shared_y_888++;
shared_top_882.push(((shared_y_888 < f64(shared_h_861))?shared_y_888:-(1.0)));}}
{let shared_y_890:f64=0.0;for(;(shared_y_890 < f64(shared_h_861));shared_y_890++){let shared_l_892:f64=-(1.0);let shared_r_894:f64=-(1.0);
{let shared_x_896:f64=0.0;for(;(shared_x_896 < f64(shared_w_859));shared_x_896++){if(!(shared_on_865(shared_x_896,shared_y_890)))continue;
if((shared_l_892 < f64(0.0)))(shared_l_892 = shared_x_896);
(shared_r_894 = shared_x_896);
shared_body_874.push([shared_x_896,shared_y_890]);
if(!(shared_on_865(shared_x_896,(f64(shared_y_890) - f64(1.0)))))shared_up_876.push([shared_x_896,shared_y_890]);
if(!(shared_on_865((f64(shared_x_896) - f64(1.0)),shared_y_890)))shared_side_878.push([shared_x_896,shared_y_890,-(1.0)]);
if(!(shared_on_865((f64(shared_x_896) + f64(1.0)),shared_y_890)))shared_side_878.push([shared_x_896,shared_y_890,1.0]);}}
shared_rows_884.push([shared_l_892,shared_r_894]);}}
{let shared_y_898:f64=-(1.0);for(;(shared_y_898 <= f64(shared_h_861));shared_y_898++){let shared_x_900:f64=-(1.0);for(;(shared_x_900 <= f64(shared_w_859));shared_x_900++){if(shared_on_865(shared_x_900,shared_y_898))continue;
let shared_nx_902:f64=0.0;let shared_ny_904:f64=0.0;
{let shared_dy_906:f64=-(1.0);for(;(shared_dy_906 <= f64(1.0));shared_dy_906++){let shared_dx_908:f64=-(1.0);for(;(shared_dx_908 <= f64(1.0));shared_dx_908++)if(shared_on_865((f64(shared_x_900) + f64(shared_dx_908)),(f64(shared_y_898) + f64(shared_dy_906))))(((shared_nx_902 -= shared_dx_908)) , ((shared_ny_904 -= shared_dy_906)));}}
if(($logical6024=($logical6023=($logical6022=shared_on_865((f64(shared_x_900) - f64(1.0)),shared_y_898),$logical6022?true:shared_on_865((f64(shared_x_900) + f64(1.0)),shared_y_898)),$logical6023?true:shared_on_865(shared_x_900,(f64(shared_y_898) - f64(1.0)))),$logical6024?true:shared_on_865(shared_x_900,(f64(shared_y_898) + f64(1.0))))){let shared_l_910:f64=($logical6025=hypot(shared_nx_902,shared_ny_904),truth($logical6025)?$logical6025:1.0);
shared_outline_880.push([shared_x_900,shared_y_898,(f64(shared_nx_902) / f64(shared_l_910)),(f64(shared_ny_904) / f64(shared_l_910))]);}}}}
(shared_s_856 = $object6027(shared_w_859,shared_h_861,shared_on_865,shared_body_874,shared_up_876,shared_side_878,shared_outline_880,shared_top_882,shared_rows_884));
shared_SHAPES_847.set(shared_m_854,shared_s_856);
return shared_s_856;
return null;}
function shared_fn870(shared_x_871:f64=NaN,shared_y_872:f64=NaN):bool{return ($logical6033=($logical6031=($logical6030=($logical6029=(shared_x_871 >= f64(0.0)),$logical6029?(shared_y_872 >= f64(0.0)):false),$logical6030?(shared_x_871 < f64(shared_w_859)):false),$logical6031?(shared_y_872 < f64(shared_h_861)):false),$logical6033?($get6032(shared_data_863,(f64((f64(shared_y_872) * f64(shared_w_859))) + f64(shared_x_871))) > f64(0.0)):false);
return false;}
function shared_fn918(shared_a_919:MaskActor=changetype<MaskActor>(0),shared_x_920:f64=NaN,shared_y_921:f64=NaN):f64{return (((shared_a_919.pixels!=null)?$get6034(shared_a_919.pixels,(f64((f64(shared_y_921) * f64(shared_a_919.mask.w))) + f64(shared_x_920))):(truth($get6035(shared_a_919.mask.data,(f64((f64(shared_y_921) * f64(shared_a_919.mask.w))) + f64(shared_x_920))))?4285229931.0:0.0)));
return NaN;}
function shared_bitmap_835($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string){shared_rows_928=$arg0;shared_k_929=$arg1;shared_flip_930=$arg2;shared_h_932=shared_rows_928.length;shared_w_934=$get6036(shared_rows_928,0.0).length;shared_ox_936=Math.floor((f64(((f64(shared_w_934) * f64(shared_k_929)))) / f64(2.0)));shared_oy_938=Math.floor((f64(((f64(shared_h_932) * f64(shared_k_929)))) / f64(2.0)));
return shared_fn943;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn943(shared_dx_944:f64=NaN,shared_dy_945:f64=NaN):string{let shared_bx_947:f64=Math.floor((f64(((f64(shared_dx_944) + f64(shared_ox_936)))) / f64(shared_k_929)));
let shared_by_949:f64=Math.floor((f64(((f64(shared_dy_945) + f64(shared_oy_938)))) / f64(shared_k_929)));
if(($logical6039=($logical6038=($logical6037=(shared_bx_947 < f64(0.0)),$logical6037?true:(shared_by_949 < f64(0.0))),$logical6038?true:(shared_bx_947 >= f64(shared_w_934))),$logical6039?true:(shared_by_949 >= f64(shared_h_932))))return "";
if(shared_flip_930)(shared_bx_947 = (f64((f64(shared_w_934) - f64(1.0))) - f64(shared_bx_947)));
let shared_c_951:string=$get6040(shared_rows_928,shared_by_949)[i32(shared_bx_947)];
return ((shared_c_951 == ".")?"":shared_c_951);
return "";}
function shared_icon_837(shared_p_962:Writer=changetype<Writer>(0),shared_x_963:f64=NaN,shared_y_964:f64=NaN,shared_ext_965:f64=NaN,$arg4:((a0:f64,a1:f64)=>string)|null=null,shared_R_967:Array<f64>=changetype<Array<f64>>(0),shared_a_968:f64=1.0,shared_paint_969:Record958|null=null):void{shared_inside_966=$arg4;let shared_X_971:f64=round(shared_x_963);let shared_Y_973:f64=round(shared_y_964);let shared_at_975:((a0:f64,a1:f64)=>bool)=shared_fn980;
{let shared_dy_984:f64=(f64(-(shared_ext_965)) - f64(1.0));for(;(shared_dy_984 <= f64((f64(shared_ext_965) + f64(1.0))));shared_dy_984++){let shared_dx_986:f64=(f64(-(shared_ext_965)) - f64(1.0));for(;(shared_dx_986 <= f64((f64(shared_ext_965) + f64(1.0))));shared_dx_986++){let shared_ch_988:string=shared_inside_966!(shared_dx_986,shared_dy_984);
let shared_c_990:f64=NaN;
if((shared_ch_988!="")){if(($logical6043=shared_paint_969,(changetype<usize>($logical6043)!=0)?!isNaN($key6042(shared_paint_969,shared_ch_988)):false))(shared_c_990 = $key6044(shared_paint_969,shared_ch_988));else {let shared_top_992:bool=!(shared_at_975(shared_dx_986,(f64(shared_dy_984) - f64(1.0))));let shared_left_994:bool=!(shared_at_975((f64(shared_dx_986) - f64(1.0)),shared_dy_984));let shared_bottom_996:bool=!(shared_at_975(shared_dx_986,(f64(shared_dy_984) + f64(1.0))));let shared_right_998:bool=!(shared_at_975((f64(shared_dx_986) + f64(1.0)),shared_dy_984));
(shared_c_990 = (($logical6045=shared_top_992,$logical6045?true:shared_left_994)?$get6046(shared_R_967,3.0):(($logical6047=shared_bottom_996,$logical6047?true:shared_right_998)?$get6048(shared_R_967,1.0):$get6049(shared_R_967,2.0))));}}else if(($logical6054=$get6050(shared_R_967,0.0),truth($logical6054)?(($logical6053=($logical6052=($logical6051=shared_at_975((f64(shared_dx_986) - f64(1.0)),shared_dy_984),$logical6051?true:shared_at_975((f64(shared_dx_986) + f64(1.0)),shared_dy_984)),$logical6052?true:shared_at_975(shared_dx_986,(f64(shared_dy_984) - f64(1.0)))),$logical6053?true:shared_at_975(shared_dx_986,(f64(shared_dy_984) + f64(1.0))))):false))(shared_c_990 = $get6055(shared_R_967,0.0));else continue;
shared_p_962.dot((f64(shared_X_971) + f64(shared_dx_986)),(f64(shared_Y_973) + f64(shared_dy_984)),shared_c_990,shared_a_968);}}}}
function shared_fn980(shared_dx_981:f64=NaN,shared_dy_982:f64=NaN):bool{return !(!((shared_inside_966!(shared_dx_981,shared_dy_982)!="")));
return false;}
function shared_eyes_839($arg0:MaskActor=changetype<MaskActor>(0)):Array<Record3934>|null{shared_a_1005=$arg0;let shared_list_1007:Array<Record3934>|null=(shared_EYES_1000.has(shared_a_1005.mask)?shared_EYES_1000.get(shared_a_1005.mask):null);
if((shared_list_1007!=null))return shared_list_1007;
if((shared_a_1005.eyes!=null)){(shared_list_1007 = $array6056((shared_a_1005.eyes)!,shared_fn1011));
shared_EYES_1000.set(shared_a_1005.mask,shared_list_1007);
return shared_list_1007;}
shared_S_1017=shared_shape_833(shared_a_1005);let shared_W_1019:f64=shared_S_1017!.v_w;shared_col_1021=shared_fn1026;
let shared_dark_1030:((a0:f64,a1:f64)=>bool)=shared_fn1035;
let shared_seen_1039:Set<f64>=new Set<f64>();
(shared_list_1007 = []);
{const $items6058=shared_S_1017!.v_body;for(let $i6059:i32=0;$i6059<$items6058.length;$i6059++){const $bind6060:Array<f64>=$items6058[$i6059];let shared_x0_1042:f64=$bind6060[0];let shared_y0_1044:f64=$bind6060[1];{if(($logical6062=shared_seen_1039.has((f64((f64(shared_y0_1044) * f64(shared_W_1019))) + f64(shared_x0_1042))),$logical6062?true:!(shared_dark_1030(shared_x0_1042,shared_y0_1044))))continue;
let shared_px_1046:Array<Array<f64>>=[];let shared_q_1048:Array<Array<f64>>=[[shared_x0_1042,shared_y0_1044]];
shared_seen_1039.add((f64((f64(shared_y0_1044) * f64(shared_W_1019))) + f64(shared_x0_1042)));
while(truth(shared_q_1048.length)){const $bind6065:Array<f64>=shared_q_1048.pop();let shared_x_1051:f64=$bind6065[0];let shared_y_1053:f64=$bind6065[1];
shared_px_1046.push([shared_x_1051,shared_y_1053]);
{const $items6067=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i6068:i32=0;$i6068<$items6067.length;$i6068++){const $bind6069:Array<f64>=$items6067[$i6068];let shared_dx_1056:f64=$bind6069[0];let shared_dy_1058:f64=$bind6069[1];{let shared_nx_1060:f64=(f64(shared_x_1051) + f64(shared_dx_1056));let shared_ny_1062:f64=(f64(shared_y_1053) + f64(shared_dy_1058));let shared_k_1064:f64=(f64((f64(shared_ny_1062) * f64(shared_W_1019))) + f64(shared_nx_1060));
if(($logical6073=shared_seen_1039.has(shared_k_1064),$logical6073?true:!((($logical6072=shared_dark_1030(shared_nx_1060,shared_ny_1062),$logical6072?true:(($logical6071=shared_S_1017!.v_on(shared_nx_1060,shared_ny_1062),$logical6071?(luma(shared_col_1021(shared_nx_1060,shared_ny_1062)) > f64(0.95)):false)))))))continue;
shared_seen_1039.add(shared_k_1064);
shared_q_1048.push([shared_nx_1060,shared_ny_1062]);}}}}
if(($logical6076=(shared_px_1046.length < f64(2.0)),$logical6076?true:(shared_px_1046.length > f64(14.0))))continue;
let shared_xs_1066:Array<f64>=$array6077((shared_px_1046)!,shared_fn1070);let shared_ys_1073:Array<f64>=$array6078((shared_px_1046)!,shared_fn1077);let shared_counts_1080:Map<f64,f64>=new Map<f64,f64>();
let shared_e_1082:Record3934=$object6079($variadic6080(shared_xs_1066),$variadic6081(shared_xs_1066),$variadic6082(shared_ys_1073),$variadic6083(shared_ys_1073),shared_px_1046);
{const $items6084=shared_px_1046;for(let $i6085:i32=0;$i6085<$items6084.length;$i6085++){const $bind6086:Array<f64>=$items6084[$i6085];shared_x_1085=$bind6086[0];shared_y_1087=$bind6086[1];{const $items6087=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)],[2.0,0.0],[-(2.0),0.0]];for(let $i6088:i32=0;$i6088<$items6087.length;$i6088++){const $bind6089:Array<f64>=$items6087[$i6088];shared_dx_1090=$bind6089[0];shared_dy_1092=$bind6089[1];{let shared_c_1094:f64=shared_col_1021((f64(shared_x_1085) + f64(shared_dx_1090)),(f64(shared_y_1087) + f64(shared_dy_1092)));let shared_l_1096:f64=luma(shared_c_1094);
if(($logical6093=($logical6091=($logical6090=shared_c_1094,truth($logical6090)?(shared_l_1096 > f64(0.5)):false),$logical6091?(shared_l_1096 < f64(0.95)):false),$logical6093?!($array6092((shared_px_1046)!,shared_fn1100)):false))shared_counts_1080.set(shared_c_1094,(f64((($nullish6094=(shared_counts_1080.has(shared_c_1094)?shared_counts_1080.get(shared_c_1094):NaN),(isNaN($nullish6094)?0.0:$nullish6094)))) + f64(1.0)));}}}}}
(shared_e_1082.v_skin = $get6096($get6097(stableSort<Array<f64>|null>((($spread6099(shared_counts_1080))!),shared_fn1106),0.0),0.0));
if(($logical6101=($logical6100=shared_e_1082.v_skin,truth($logical6100)?((f64(shared_e_1082.v_x1) - f64(shared_e_1082.v_x0)) <= f64(4.0)):false),$logical6101?((f64(shared_e_1082.v_y1) - f64(shared_e_1082.v_y0)) <= f64(5.0)):false))shared_list_1007!.push(shared_e_1082);}}}
stableSort<Record3934>(((shared_list_1007)!),shared_fn1113);
if((shared_list_1007!.length > f64(2.0)))(shared_list_1007 = []);
shared_EYES_1000.set(shared_a_1005.mask,shared_list_1007);
return shared_list_1007;
return null;}
function shared_fn1011($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Record3934{const $bind6104:Array<f64>=$arg0;let shared_x_1013:f64=$bind6104[0];let shared_y_1015:f64=$bind6104[1];return ($object6105(shared_x_1013,shared_x_1013,shared_y_1015,(f64(shared_y_1015) + f64(1.0)),[[shared_x_1013,shared_y_1015],[shared_x_1013,(f64(shared_y_1015) + f64(1.0))]],shared_colorAt_912(shared_a_1005,shared_x_1013,shared_y_1015)));
return changetype<Record3934>(0);}
function shared_fn1026(shared_x_1027:f64=NaN,shared_y_1028:f64=NaN):f64{return ((shared_S_1017!.v_on(shared_x_1027,shared_y_1028)?shared_colorAt_912(shared_a_1005,shared_x_1027,shared_y_1028):0.0));
return NaN;}
function shared_fn1035(shared_x_1036:f64=NaN,shared_y_1037:f64=NaN):bool{return ($logical6111=($logical6110=($logical6109=($logical6108=($logical6107=($logical6106=shared_S_1017!.v_on(shared_x_1036,shared_y_1037),$logical6106?(shared_y_1037 < f64((f64(shared_S_1017!.v_h) * f64(0.4)))):false),$logical6107?(luma(shared_col_1021(shared_x_1036,shared_y_1037)) < f64(0.15)):false),$logical6108?shared_S_1017!.v_on((f64(shared_x_1036) - f64(1.0)),shared_y_1037):false),$logical6109?shared_S_1017!.v_on((f64(shared_x_1036) + f64(1.0)),shared_y_1037):false),$logical6110?shared_S_1017!.v_on(shared_x_1036,(f64(shared_y_1037) - f64(1.0))):false),$logical6111?shared_S_1017!.v_on(shared_x_1036,(f64(shared_y_1037) + f64(1.0))):false);
return false;}
function shared_fn1070(shared_p_1071:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return $get6112(shared_p_1071,0.0);
return NaN;}
function shared_fn1077(shared_p_1078:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return $get6113(shared_p_1078,1.0);
return NaN;}
function shared_fn1100(shared_p_1101:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{return ($logical6116=($get6114(shared_p_1101,0.0) == (f64(shared_x_1085) + f64(shared_dx_1090))),$logical6116?($get6115(shared_p_1101,1.0) == (f64(shared_y_1087) + f64(shared_dy_1092))):false);
return false;}
function shared_fn1106(shared_p_1107:Array<f64>|null=null,shared_q_1108:Array<f64>|null=null):f64{return (f64($get6117(shared_q_1108,1.0)) - f64($get6118(shared_p_1107,1.0)));
return NaN;}
function shared_fn1113(shared_p_1114:Record3934=changetype<Record3934>(0),shared_q_1115:Record3934=changetype<Record3934>(0)):f64{return (f64(shared_p_1114.v_x0) - f64(shared_q_1115.v_x0));
return NaN;}
function shared_bitmap_site0_841($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string)|null{shared_rows_1122=$arg0;shared_k_1123=$arg1;shared_flip_1124=$arg2;shared_h_1126=shared_rows_1122.length;shared_w_1128=$get6119(shared_rows_1122,0.0).length;shared_ox_1130=Math.floor((f64(((f64(shared_w_1128) * f64(shared_k_1123)))) / f64(2.0)));shared_oy_1132=Math.floor((f64(((f64(shared_h_1126) * f64(shared_k_1123)))) / f64(2.0)));
return shared_fn1137;
return null;}
function shared_fn1137(shared_dx_1138:f64=NaN,shared_dy_1139:f64=NaN):string{let shared_bx_1141:f64=Math.floor((f64(((f64(shared_dx_1138) + f64(shared_ox_1130)))) / f64(shared_k_1123)));
let shared_by_1143:f64=Math.floor((f64(((f64(shared_dy_1139) + f64(shared_oy_1132)))) / f64(shared_k_1123)));
if(($logical6122=($logical6121=($logical6120=(shared_bx_1141 < f64(0.0)),$logical6120?true:(shared_by_1143 < f64(0.0))),$logical6121?true:(shared_bx_1141 >= f64(shared_w_1128))),$logical6122?true:(shared_by_1143 >= f64(shared_h_1126))))return "";
if(shared_flip_1124)(shared_bx_1141 = (f64((f64(shared_w_1128) - f64(1.0))) - f64(shared_bx_1141)));
let shared_c_1145:string=$get6123(shared_rows_1122,shared_by_1143)[i32(shared_bx_1141)];
return ((shared_c_1145 == ".")?"":shared_c_1145);
return "";}
function shared_bitmap_site1_843($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string)|null{shared_rows_1152=$arg0;shared_k_1153=$arg1;shared_flip_1154=$arg2;shared_h_1156=shared_rows_1152.length;shared_w_1158=$get6124(shared_rows_1152,0.0).length;shared_ox_1160=Math.floor((f64(((f64(shared_w_1158) * f64(shared_k_1153)))) / f64(2.0)));shared_oy_1162=Math.floor((f64(((f64(shared_h_1156) * f64(shared_k_1153)))) / f64(2.0)));
return shared_fn1167;
return null;}
function shared_fn1167(shared_dx_1168:f64=NaN,shared_dy_1169:f64=NaN):string{let shared_bx_1171:f64=Math.floor((f64(((f64(shared_dx_1168) + f64(shared_ox_1160)))) / f64(shared_k_1153)));
let shared_by_1173:f64=Math.floor((f64(((f64(shared_dy_1169) + f64(shared_oy_1162)))) / f64(shared_k_1153)));
if(($logical6127=($logical6126=($logical6125=(shared_bx_1171 < f64(0.0)),$logical6125?true:(shared_by_1173 < f64(0.0))),$logical6126?true:(shared_bx_1171 >= f64(shared_w_1158))),$logical6127?true:(shared_by_1173 >= f64(shared_h_1156))))return "";
if(shared_flip_1154)(shared_bx_1171 = (f64((f64(shared_w_1158) - f64(1.0))) - f64(shared_bx_1171)));
let shared_c_1175:string=$get6128(shared_rows_1152,shared_by_1173)[i32(shared_bx_1171)];
return ((shared_c_1175 == ".")?"":shared_c_1175);
return "";}
function shared_bitmap_site2_845($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string)|null{shared_rows_1182=$arg0;shared_k_1183=$arg1;shared_flip_1184=$arg2;shared_h_1186=shared_rows_1182.length;shared_w_1188=$get6129(shared_rows_1182,0.0).length;shared_ox_1190=Math.floor((f64(((f64(shared_w_1188) * f64(shared_k_1183)))) / f64(2.0)));shared_oy_1192=Math.floor((f64(((f64(shared_h_1186) * f64(shared_k_1183)))) / f64(2.0)));
return shared_fn1197;
return null;}
function shared_fn1197(shared_dx_1198:f64=NaN,shared_dy_1199:f64=NaN):string{let shared_bx_1201:f64=Math.floor((f64(((f64(shared_dx_1198) + f64(shared_ox_1190)))) / f64(shared_k_1183)));
let shared_by_1203:f64=Math.floor((f64(((f64(shared_dy_1199) + f64(shared_oy_1192)))) / f64(shared_k_1183)));
if(($logical6132=($logical6131=($logical6130=(shared_bx_1201 < f64(0.0)),$logical6130?true:(shared_by_1203 < f64(0.0))),$logical6131?true:(shared_bx_1201 >= f64(shared_w_1188))),$logical6132?true:(shared_by_1203 >= f64(shared_h_1186))))return "";
if(shared_flip_1184)(shared_bx_1201 = (f64((f64(shared_w_1188) - f64(1.0))) - f64(shared_bx_1201)));
let shared_c_1205:string=$get6133(shared_rows_1182,shared_by_1203)[i32(shared_bx_1201)];
return ((shared_c_1205 == ".")?"":shared_c_1205);
return "";}
function scene_spiral_1207(scene_p_1225:Writer=changetype<Writer>(0),scene_C_1226:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,scene_t_1229:f64=NaN):void{scene_cx_1227=$arg2;scene_cy_1228=$arg3;scene_rot_1231=(f64((f64(((f64(scene_t_1229) / f64(scene_D_1213)))) * f64(TAU))) * f64(2.0));scene_turns_1233=1.8;let scene_n_1235:f64=72.0;scene_breathe_1237=(f64(1.0) + f64((f64(0.08) * f64(sin((f64((f64(((f64(scene_t_1229) / f64(scene_D_1213)))) * f64(TAU))) * f64(4.0)))))));
let scene_at_1239:((a0:f64)=>Array<f64>)=scene_fn1243;
{let scene_i_1250:f64=1.0;for(;(scene_i_1250 <= f64(scene_n_1235));scene_i_1250++){let scene_u_1252:f64=(f64(scene_i_1250) / f64(scene_n_1235));const $bind6134:Array<f64>=scene_at_1239((f64(((f64(scene_i_1250) - f64(1.0)))) / f64(scene_n_1235)));let scene_x0_1255:f64=$bind6134[0];let scene_y0_1257:f64=$bind6134[1];const $bind6135:Array<f64>=scene_at_1239(scene_u_1252);let scene_x1_1260:f64=$bind6135[0];let scene_y1_1262:f64=$bind6135[1];
if((scene_u_1252 > f64(0.45)))scene_p_1225.line((f64(scene_x0_1255) + f64(0.5)),(f64(scene_y0_1257) + f64(0.7)),(f64(scene_x1_1260) + f64(0.5)),(f64(scene_y1_1262) + f64(0.7)),$get6136(scene_C_1226,1.0));}}
{let scene_i_1264:f64=1.0;for(;(scene_i_1264 <= f64(scene_n_1235));scene_i_1264++){let scene_u_1266:f64=(f64(scene_i_1264) / f64(scene_n_1235));const $bind6137:Array<f64>=scene_at_1239((f64(((f64(scene_i_1264) - f64(1.0)))) / f64(scene_n_1235)));let scene_x0_1269:f64=$bind6137[0];let scene_y0_1271:f64=$bind6137[1];const $bind6138:Array<f64>=scene_at_1239(scene_u_1266);let scene_x1_1274:f64=$bind6138[0];let scene_y1_1276:f64=$bind6138[1];
scene_p_1225.line(scene_x0_1269,scene_y0_1271,scene_x1_1274,scene_y1_1276,((scene_u_1266 > f64(0.88))?$get6139(scene_C_1226,5.0):((scene_u_1266 > f64(0.62))?$get6140(scene_C_1226,4.0):((scene_u_1266 > f64(0.3))?$get6141(scene_C_1226,3.0):$get6142(scene_C_1226,2.0)))));
if(((f64(scene_i_1264) % f64(6.0)) == 0.0))scene_p_1225.light(scene_x1_1274,scene_y1_1276,$get6143(scene_C_1226,3.0),(f64(0.4) * f64(scene_u_1266)));}}
const $bind6144:Array<f64>=scene_at_1239(1.0);let scene_hx_1279:f64=$bind6144[0];let scene_hy_1281:f64=$bind6144[1];
sparkle(scene_p_1225,scene_hx_1279,scene_hy_1281,2.0,$get6145(scene_C_1226,4.0),$get6146(scene_C_1226,3.0),0.5);
scene_p_1225.glow(scene_cx_1227,scene_cy_1228,13.0,$get6147(scene_C_1226,3.0),0.28);}
function scene_fn1243(scene_u_1244:f64=NaN):Array<f64>{let scene_th_1246:f64=(f64((f64((f64(scene_u_1244) * f64(scene_turns_1233))) * f64(TAU))) - f64(scene_rot_1231));let scene_r_1248:f64=(f64(((f64(0.8) + f64((f64(6.6) * f64(scene_u_1244)))))) * f64(scene_breathe_1237));
return [(f64(scene_cx_1227) + f64((f64(cos(scene_th_1246)) * f64(scene_r_1248)))),(f64(scene_cy_1228) + f64((f64((f64(sin(scene_th_1246)) * f64(scene_r_1248))) * f64(0.9))))];
return changetype<Array<f64>>(0);}
function scene_drawBack_1209(scene_p_1287:Writer=changetype<Writer>(0),scene_t_1288:f64=NaN,scene_o_1289:Record1373=changetype<Record1373>(0)):void{let scene_C_1291:Array<f64>=fit(scene_o_1289.v_palette,6.0);let scene_a_1293:MaskActor=scene_o_1289.v_actor;
scene_p_1287.glow(0.0,(f64(scene_a_1293.y) - f64(7.0)),16.0,$get6148(scene_C_1291,3.0),0.22);}
function scene_draw_1211($arg0:Writer=changetype<Writer>(0),scene_t_1300:f64=NaN,scene_o_1301:Record1373=changetype<Record1373>(0)):void{scene_p_1299=$arg0;scene_C_1303=fit(scene_o_1301.v_palette,6.0);let scene_M_1305:Array<f64>=fit(scene_o_1301.v_marks,4.0);scene_a_1307=scene_o_1301.v_actor;
let scene_look_1309:f64=(truth((f64(Math.floor((f64(((f64(scene_t_1300) / f64(scene_D_1213)))) * f64(6.0)))) % f64(2.0)))?1.0:-(1.0));
{const $items6149=shared_eyes_839(scene_a_1307)!;for(let $i6150:i32=0;$i6150<$items6149.length;$i6150++){let scene_e_1311:Record3934=$items6149[$i6150];{{const $items6151=scene_e_1311.v_px;for(let $i6152:i32=0;$i6152<$items6151.length;$i6152++){const $bind6153:Array<f64>=$items6151[$i6152];let scene_x_1314:f64=$bind6153[0];let scene_y_1316:f64=$bind6153[1];scene_p_1299.px((f64(scene_a_1307.x) + f64(scene_x_1314)),(f64(scene_a_1307.y) + f64(scene_y_1316)),4279702047.0);}}
scene_p_1299.px((f64(scene_a_1307.x) + f64((((scene_look_1309 < f64(0.0))?scene_e_1311.v_x0:scene_e_1311.v_x1)))),(f64(scene_a_1307.y) + f64(scene_e_1311.v_y0)),4294967295.0);}}}
scene_spiral_1207(scene_p_1299,scene_C_1303,0.0,(f64(scene_a_1307.y) - f64(7.0)),scene_t_1300);
{const $items6154=scene_MARKS_1217;for(let $i6155:i32=0;$i6155<$items6154.length;$i6155++){let scene_m_1318:Record4803=$items6154[$i6155];{let scene_age_1320:f64=(f64(((f64(((f64(((f64(scene_t_1300) - f64(scene_m_1318.v_t0)))) % f64(scene_D_1213)))) + f64(scene_D_1213)))) % f64(scene_D_1213));let scene_life_1322:f64=1.9;
if((scene_age_1320 > f64(scene_life_1322)))continue;
let scene_u_1324:f64=(f64(scene_age_1320) / f64(scene_life_1322));let scene_pop_1326:f64=ease_outBack(clamp((f64(scene_age_1320) / f64(0.16))),3.0);let scene_out_1328:f64=clamp((f64(((f64(scene_u_1324) - f64(0.82)))) / f64(0.18)));
let scene_size_1330:f64=Math.max(0.0,round((f64((f64((f64(scene_m_1318.v_big) * f64(scene_pop_1326))) * f64(((f64(1.0) - f64(scene_out_1328)))))) + f64((((scene_pop_1326 > f64(1.1))?1.0:0.0))))));
let scene_bob_1332:f64=(f64(sin((f64((f64(scene_age_1320) * f64(5.0))) + f64((f64(scene_m_1318.v_t0) * f64(3.0)))))) * f64(1.6));let scene_tilt_1334:f64=(f64(sin((f64((f64(scene_age_1320) * f64(3.3))) + f64(scene_m_1318.v_t0)))) * f64(0.8));
if(($logical6158=(scene_pop_1326 < f64(0.3)),$logical6158?true:(($logical6157=($logical6156=(scene_out_1328 > f64(0.0)),$logical6156?(scene_size_1330 == 0.0):false),$logical6157?(scene_out_1328 > f64(0.6)):false))))continue;
let scene_x_1336:f64=(f64(scene_m_1318.v_x) + f64(scene_tilt_1334));let scene_y_1338:f64=(f64((f64((f64(scene_a_1307.y) + f64(scene_m_1318.v_y))) + f64(scene_bob_1332))) - f64((f64(scene_age_1320) * f64(2.0))));
if((scene_age_1320 < f64(0.2))){let scene_k_1340:f64=(f64(scene_age_1320) / f64(0.2));
{let scene_j_1342:f64=0.0;for(;(scene_j_1342 < f64(8.0));scene_j_1342++){let scene_an_1344:f64=(f64((f64(((f64(scene_j_1342) / f64(8.0)))) * f64(TAU))) + f64(0.2));let scene_d0_1346:f64=(f64(4.0) + f64((f64(7.0) * f64(scene_k_1340))));let scene_d1_1348:f64=(f64(scene_d0_1346) + f64((f64(3.0) * f64(((f64(1.0) - f64(scene_k_1340)))))));
scene_p_1299.line((f64(scene_x_1336) + f64((f64(cos(scene_an_1344)) * f64(scene_d0_1346)))),(f64(scene_y_1338) + f64((f64(sin(scene_an_1344)) * f64(scene_d0_1346)))),(f64(scene_x_1336) + f64((f64(cos(scene_an_1344)) * f64(scene_d1_1348)))),(f64(scene_y_1338) + f64((f64(sin(scene_an_1344)) * f64(scene_d1_1348)))),(truth((f64(scene_j_1342) % f64(2.0)))?$get6159(scene_M_1305,2.0):$get6160(scene_M_1305,3.0)),(f64(1.0) - f64(scene_k_1340)));}}
scene_p_1299.glow(scene_x_1336,scene_y_1338,16.0,$get6161(scene_M_1305,2.0),(f64(0.45) * f64(((f64(1.0) - f64(scene_k_1340))))));}
shared_icon_837(scene_p_1299,scene_x_1336,scene_y_1338,7.0,$get6162(scene_QS_1215,Math.min(2.0,scene_size_1330)),[$get6163(scene_M_1305,0.0),$get6164(scene_M_1305,1.0),$get6165(scene_M_1305,2.0),$get6166(scene_M_1305,3.0)]);
scene_p_1299.glow(scene_x_1336,scene_y_1338,(f64(10.0) + f64((f64(scene_size_1330) * f64(2.0)))),$get6167(scene_M_1305,2.0),(f64(0.28) * f64(((f64(1.0) - f64(scene_out_1328))))));}}}
$cycle6168(scene_t_1300,scene_D_1213,10.0,(f64(scene_o_1301.v_seed) + f64(2.0)),scene_fn1352,scene_fn1359);}
function scene_fn1352(scene_r_1353:Rng=changetype<Rng>(0)):f64{return scene_r_1353.range(0.35,0.6);
return NaN;}
function scene_fn1359(scene_age_1360:f64=NaN,scene_life_1361:f64=NaN,scene_r_1362:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_th_1364:f64=scene_r_1362.range(0.0,TAU);let scene_u_1366:f64=(f64(scene_age_1360) / f64(scene_life_1361));let scene_d_1368:f64=(f64(6.0) + f64((f64(scene_age_1360) * f64(scene_r_1362.range(12.0,22.0)))));
let scene_x_1370:f64=(f64(cos(scene_th_1364)) * f64(scene_d_1368));let scene_y_1372:f64=(f64((f64(scene_a_1307.y) - f64(7.0))) + f64((f64((f64(sin(scene_th_1364)) * f64(scene_d_1368))) * f64(0.8))));
if(($logical6169=(sin((f64(Math.PI) * f64(scene_u_1366))) > f64(0.6)),$logical6169?(scene_r_1362.next() < f64(0.5)):false))sparkle(scene_p_1299,scene_x_1370,scene_y_1372,1.0,$get6170(scene_C_1303,4.0),$get6171(scene_C_1303,3.0),0.3);else scene_p_1299.dot(scene_x_1370,scene_y_1372,((scene_u_1366 < f64(0.5))?$get6172(scene_C_1303,5.0):$get6173(scene_C_1303,4.0)),(f64(1.2) - f64(scene_u_1366)));}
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
let support_PF_612:Record1941=$object6174(1.0,2.0,4.0);
let support_B_614:Record1953=$object6175(0.0,1.0,2.0);
let shared_SHAPES_847:Map<MaskBits,Record3546|null>=new Map<MaskBits,Record3546|null>();
let shared_colorAt_912:((a0:MaskActor,a1:f64,a2:f64)=>f64)=shared_fn918;
let shared_EYES_1000:Map<MaskBits,Array<Record3934>|null>=new Map<MaskBits,Array<Record3934>|null>();
let scene_D_1213:f64=2.4;
let scene_QS_1215:Array<((a0:f64,a1:f64)=>string)|null>=[shared_bitmap_site0_841(([".###.","#...#","....#","...#.","..#..",".....","..#.."])),shared_bitmap_site1_843(([".####.","##..##","....##","...##.","..##..","..##..","......","..##..","..##.."])),shared_bitmap_site2_845(([".#####.","##...##","##...##",".....##","....##.","...##..","...##..",".......","...##..","...##.."]))];
let scene_MARKS_1217:Array<Record4803>=[$object6176(-(12.0),-(5.0),0.0,2.0),$object6177(12.0,-(8.0),0.8,1.0),$object6178(1.0,-(17.0),1.6,2.0)];
function $array5967(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5968():Record470{const r=new Record470();return r;}
function $get5970(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5971(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5973(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5977(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5978(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5979():Record511{const r=new Record511();return r;}
function $get5981(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5983(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5985(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5988(a0:f64):Record1864{const r=new Record1864();r.v_length=a0;return r;}
function $from5990(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5992(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5993(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5994(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5996(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5997(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5998(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5999(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6000(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6001():Record2784{const r=new Record2784();return r;}
function $array6002(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6009(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6011(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6027(a0:f64,a1:f64,a2:((a0:f64,a1:f64)=>bool),a3:Array<Array<f64>>,a4:Array<Array<f64>>,a5:Array<Array<f64>>,a6:Array<Array<f64>>,a7:Array<f64>,a8:Array<Array<f64>>):Record3546|null{const r=new Record3546();r.v_w=a0;r.v_h=a1;r.v_on=a2;r.v_body=a3;r.v_up=a4;r.v_side=a5;r.v_outline=a6;r.v_top=a7;r.v_rows=a8;return r;}
function $get6032(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6034(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6035(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6036(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6040(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $key6041(a:Record958|null,k:string):f64{return NaN;}
function $key6042(a:Record958|null,k:string):f64{return NaN;}
function $key6044(a:Record958|null,k:string):f64{return NaN;}
function $get6046(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6048(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6049(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6050(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6055(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6056(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Record3934)):Array<Record3934>|null{const out=new Array<Record3934>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6077(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6078(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $variadic6080(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic6081(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $variadic6082(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic6083(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $object6079(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>>):Record3934{const r=new Record3934();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;return r;}
function $array6092(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $get6096(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6097(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $spread6098(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $spread6099(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $object6105(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>>,a5:f64):Record3934{const r=new Record3934();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;r.v_skin=a5;return r;}
function $get6112(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6113(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6114(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6115(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6117(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6118(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6119(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6123(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6124(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6128(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6129(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6133(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6136(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6139(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6140(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6141(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6142(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6143(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6145(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6146(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6147(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6148(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6159(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6160(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6161(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6162(a:Array<((a0:f64,a1:f64)=>string)|null>,i:f64):((a0:f64,a1:f64)=>string)|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6163(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6164(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6165(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6166(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6167(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle6168(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get6170(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6171(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6172(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6173(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6174(a0:f64,a1:f64,a2:f64):Record1941{const r=new Record1941();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6175(a0:f64,a1:f64,a2:f64):Record1953{const r=new Record1953();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6176(a0:f64,a1:f64,a2:f64,a3:f64):Record4803{const r=new Record4803();r.v_x=a0;r.v_y=a1;r.v_t0=a2;r.v_big=a3;return r;}
function $object6177(a0:f64,a1:f64,a2:f64,a3:f64):Record4803{const r=new Record4803();r.v_x=a0;r.v_y=a1;r.v_t0=a2;r.v_big=a3;return r;}
function $object6178(a0:f64,a1:f64,a2:f64,a3:f64):Record4803{const r=new Record4803();r.v_x=a0;r.v_y=a1;r.v_t0=a2;r.v_big=a3;return r;}
function $object6180(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1998|null,a12:f64,a13:f64):Record1998|null{const r=new Record1998();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6182(a:Array<Record1998|null>,i:f64):Record1998|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array6189(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6191(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6192(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6193(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6194(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6195(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6196():Record1963{const r=new Record1963();return r;}

export function drawNative(time:f64):void{const o=new Record1373();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21])))];o.v_marks=[f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25])))];o.v_seed=PARAM[1];scene_drawBack_1209(canvas,time%2.4,o);scene_draw_1211(canvas,time%2.4,o);}
