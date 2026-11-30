// Native port of status/rage; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2013{v_length:f64=NaN;}
class Record2933{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3695{v_w:f64=NaN;v_h:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_body:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_up:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_side:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:Array<f64>=changetype<Array<f64>>(0);v_rows:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);}
class Record991{}
class Record4202{v_x0:f64=NaN;v_x1:f64=NaN;v_y0:f64=NaN;v_y1:f64=NaN;v_px:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_skin:f64=NaN;}
class Record1520{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_heat:Array<f64>=changetype<Array<f64>>(0);v_steam:f64=NaN;v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record2147|null>=changetype<Array<Record2147|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record2112=$object7422()){(this.v_list = []);
(this.v_ground = ($nullish7423=support_opts_622.v_ground,($nullish7423==null?(support_fn625):$nullish7423)));}
add(support_b_632:Record2147|null=null):void{let support_life_634:f64=($nullish7405=support_b_632!.v_life,(isNaN($nullish7405)?1.0:$nullish7405));
this.v_list.push($object7406(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record2147|null=$get7408(this.v_list,support_i_646);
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
if(($logical7410=($logical7409=(support_b_648!.v_g <= f64(0.0)),$logical7409?true:(support_b_648!.v_y < f64(support_floor_650))),$logical7410?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical7411=(support_b_648!.v_bounce > f64(0.0)),$logical7411?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items7412=this.v_list;for(let $i7413:i32=0;$i7413<$items7412.length;$i7413++){let support_b_660:Record2147|null=$items7412[$i7413];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array7415(((($nullish7416=support_b_660!.v_ramp,($nullish7416==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish7416))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get7417(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get7418(support_R_670,(f64(support_n_672) - f64(1.0))):$get7419(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get7420(support_R_670,(f64(support_n_672) - f64(3.0))):$get7421(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record2090{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2102{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2147{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2112{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical7157:bool=false;
let $logical7166:f64=NaN;
let $logical7167:f64=NaN;
let $logical7186:bool=false;
let $nullish7194:f64=NaN;
let $nullish7195:f64=NaN;
let $logical7196:bool=false;
let $logical7197:bool=false;
let $logical7198:bool=false;
let $logical7199:bool=false;
let $logical7201:bool=false;
let $logical7203:bool=false;
let $logical7204:bool=false;
let $logical7206:bool=false;
let $logical7213:bool=false;
let $logical7214:bool=false;
let $logical7215:bool=false;
let $logical7216:f64=NaN;
let $logical7220:bool=false;
let $logical7221:bool=false;
let $logical7222:bool=false;
let $logical7224:bool=false;
let $logical7227:bool=false;
let $logical7233:bool=false;
let $logical7234:bool=false;
let $logical7235:bool=false;
let $logical7239:Record991|null=null;
let $logical7241:bool=false;
let $logical7243:bool=false;
let $logical7247:bool=false;
let $logical7248:bool=false;
let $logical7249:bool=false;
let $logical7250:f64=NaN;
let $logical7258:bool=false;
let $logical7267:bool=false;
let $logical7268:bool=false;
let $logical7269:bool=false;
let $logical7272:bool=false;
let $logical7286:f64=NaN;
let $logical7287:bool=false;
let $logical7289:bool=false;
let $nullish7290:f64=NaN;
let $logical7296:f64=NaN;
let $logical7297:bool=false;
let $logical7302:bool=false;
let $logical7303:bool=false;
let $logical7304:bool=false;
let $logical7305:bool=false;
let $logical7306:bool=false;
let $logical7307:bool=false;
let $logical7312:bool=false;
let $logical7316:bool=false;
let $logical7317:bool=false;
let $logical7318:bool=false;
let $logical7321:bool=false;
let $logical7322:bool=false;
let $logical7323:bool=false;
let $logical7325:bool=false;
let $logical7333:bool=false;
let $logical7351:bool=false;
let $logical7355:bool=false;
let $logical7366:bool=false;
let $logical7392:bool=false;
let $logical7396:bool=false;
let $nullish7405:f64=NaN;
let $logical7409:bool=false;
let $logical7410:bool=false;
let $logical7411:bool=false;
let $nullish7414:Array<f64>=changetype<Array<f64>>(0);
let $nullish7416:Array<f64>=changetype<Array<f64>>(0);
let $nullish7423:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_C_1378:Array<f64>=changetype<Array<f64>>(0);
let scene_b_1309:f64=NaN;
let scene_a_1307:MaskActor=changetype<MaskActor>(0);
let scene_C_1303:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1299:Writer=changetype<Writer>(0);
let shared_oy_1195:f64=NaN;
let shared_ox_1193:f64=NaN;
let shared_w_1191:f64=NaN;
let shared_h_1189:f64=NaN;
let shared_flip_1187:bool=false;
let shared_k_1186:f64=NaN;
let shared_rows_1185:Array<string>=changetype<Array<string>>(0);
let shared_oy_1165:f64=NaN;
let shared_ox_1163:f64=NaN;
let shared_w_1161:f64=NaN;
let shared_h_1159:f64=NaN;
let shared_flip_1157:bool=false;
let shared_k_1156:f64=NaN;
let shared_rows_1155:Array<string>=changetype<Array<string>>(0);
let shared_dy_1125:f64=NaN;
let shared_dx_1123:f64=NaN;
let shared_y_1120:f64=NaN;
let shared_x_1118:f64=NaN;
let shared_col_1054:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_S_1050:Record3695|null=null;
let shared_a_1038:MaskActor=changetype<MaskActor>(0);
let shared_inside_999:((a0:f64,a1:f64)=>string)|null=null;
let shared_oy_971:f64=NaN;
let shared_ox_969:f64=NaN;
let shared_w_967:f64=NaN;
let shared_h_965:f64=NaN;
let shared_flip_963:bool=false;
let shared_k_962:f64=NaN;
let shared_rows_961:Array<string>=changetype<Array<string>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical7157=(numbers_t_412 <= f64(numbers_t0_413)),$logical7157?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array7158((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object7159()):Array<Array<f64>|null>{const $bind7160:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind7160.v_jag)?0.22:$bind7160.v_jag);let shape_depth_482:f64=(isNaN($bind7160.v_depth)?5.0:$bind7160.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get7161(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind7163:Array<f64>|null=$get7162(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind7163![0];let shape_ay_495:f64=$bind7163![1];const $bind7165:Array<f64>|null=$get7164(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind7165![0];let shape_by_500:f64=$bind7165![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push7169(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical7166=shape_L_506,truth($logical7166)?$logical7166:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical7167=shape_L_506,truth($logical7167)?$logical7167:1.0)))))) * f64(shape_off_508))))],$get7168(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object7170()):Array<Array<Array<f64>|null>>{const $bind7171:Record511=$arg2;let shape_count_518:f64=(isNaN($bind7171.v_count)?3.0:$bind7171.v_count);let shape_len_520:f64=(isNaN($bind7171.v_len)?20.0:$bind7171.v_len);let shape_jag_522:f64=(isNaN($bind7171.v_jag)?0.3:$bind7171.v_jag);let shape_spread_524:f64=(isNaN($bind7171.v_spread)?0.9:$bind7171.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind7173:Array<f64>|null=$get7172(shape_path_516,shape_i_530);let shape_x_533:f64=$bind7173![0];let shape_y_535:f64=$bind7173![1];const $bind7175:Array<f64>|null=$get7174(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind7175![0];let shape_py_540:f64=$bind7175![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object7176(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from7181(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array7183((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get7184(support_R_704,(f64(support_n_706) - f64(2.0))):$get7185(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical7186=(support_r_736 <= f64(0.0)),$logical7186?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array7187((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get7188(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get7189(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get7190(support_R_747,(f64(support_n_749) - f64(3.0))):$get7191(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2933=$object7192()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array7193((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish7194=support_opts_783.v_a,(isNaN($nullish7194)?1.0:$nullish7194));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish7195=support_opts_783.v_glint,(isNaN($nullish7195)?-(1.0):$nullish7195));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical7199=($logical7197=($logical7196=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical7196?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical7197?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical7199?true:(($logical7198=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical7198?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get7200(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical7201=(support_glint_802 >= f64(0.0)),$logical7201?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get7202(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical7204=($logical7203=(support_u_813 >= f64(0.0)),$logical7203?(support_u_813 <= f64(1.0)):false),$logical7204?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shape_833(shared_a_852:MaskActor=changetype<MaskActor>(0)):Record3695|null{let shared_m_854:MaskBits=shared_a_852.mask;
let shared_s_856:Record3695|null=(shared_SHAPES_847.has(shared_m_854)?shared_SHAPES_847.get(shared_m_854):null);
if((shared_s_856!=null))return shared_s_856;
const $bind7205:MaskBits=shared_m_854;shared_w_859=$bind7205.w;shared_h_861=$bind7205.h;shared_data_863=$bind7205.data;let shared_on_865:((a0:f64,a1:f64)=>bool)=shared_fn870;
let shared_body_874:Array<Array<f64>>=[];let shared_up_876:Array<Array<f64>>=[];let shared_side_878:Array<Array<f64>>=[];let shared_outline_880:Array<Array<f64>>=[];let shared_top_882:Array<f64>=[];let shared_rows_884:Array<Array<f64>|null>=[];
{let shared_x_886:f64=0.0;for(;(shared_x_886 < f64(shared_w_859));shared_x_886++){let shared_y_888:f64=0.0;
while(($logical7206=(shared_y_888 < f64(shared_h_861)),$logical7206?!(shared_on_865(shared_x_886,shared_y_888)):false))shared_y_888++;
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
if(($logical7215=($logical7214=($logical7213=shared_on_865((f64(shared_x_900) - f64(1.0)),shared_y_898),$logical7213?true:shared_on_865((f64(shared_x_900) + f64(1.0)),shared_y_898)),$logical7214?true:shared_on_865(shared_x_900,(f64(shared_y_898) - f64(1.0)))),$logical7215?true:shared_on_865(shared_x_900,(f64(shared_y_898) + f64(1.0))))){let shared_l_910:f64=($logical7216=hypot(shared_nx_902,shared_ny_904),truth($logical7216)?$logical7216:1.0);
shared_outline_880.push([shared_x_900,shared_y_898,(f64(shared_nx_902) / f64(shared_l_910)),(f64(shared_ny_904) / f64(shared_l_910))]);}}}}
(shared_s_856 = $object7218(shared_w_859,shared_h_861,shared_on_865,shared_body_874,shared_up_876,shared_side_878,shared_outline_880,shared_top_882,shared_rows_884));
shared_SHAPES_847.set(shared_m_854,shared_s_856);
return shared_s_856;
return null;}
function shared_fn870(shared_x_871:f64=NaN,shared_y_872:f64=NaN):bool{return ($logical7224=($logical7222=($logical7221=($logical7220=(shared_x_871 >= f64(0.0)),$logical7220?(shared_y_872 >= f64(0.0)):false),$logical7221?(shared_x_871 < f64(shared_w_859)):false),$logical7222?(shared_y_872 < f64(shared_h_861)):false),$logical7224?($get7223(shared_data_863,(f64((f64(shared_y_872) * f64(shared_w_859))) + f64(shared_x_871))) > f64(0.0)):false);
return false;}
function shared_fn918(shared_a_919:MaskActor=changetype<MaskActor>(0),shared_x_920:f64=NaN,shared_y_921:f64=NaN):f64{return (((shared_a_919.pixels!=null)?$get7225(shared_a_919.pixels,(f64((f64(shared_y_921) * f64(shared_a_919.mask.w))) + f64(shared_x_920))):(truth($get7226(shared_a_919.mask.data,(f64((f64(shared_y_921) * f64(shared_a_919.mask.w))) + f64(shared_x_920))))?4285229931.0:0.0)));
return NaN;}
function shared_fn930(shared_v_931:f64=NaN,shared_g_932:f64=NaN,shared_d_933:f64=NaN,shared_a_934:f64=NaN):f64{return (((shared_d_933 > f64(0.0))?(f64((f64(((f64(shared_g_932) / f64(shared_d_933)))) * f64(shared_a_934))) + f64((f64(((f64(((f64(shared_v_931) - f64((f64(shared_g_932) / f64(shared_d_933)))))) * f64(((f64(1.0) - f64(exp((f64(-(shared_d_933)) * f64(shared_a_934)))))))))) / f64(shared_d_933)))):(f64((f64(shared_v_931) * f64(shared_a_934))) + f64((f64((f64((f64(0.5) * f64(shared_g_932))) * f64(shared_a_934))) * f64(shared_a_934))))));
return NaN;}
function shared_ember_835(shared_p_944:Writer=changetype<Writer>(0),shared_x_945:f64=NaN,shared_y_946:f64=NaN,shared_u_947:f64=NaN,shared_E_948:Array<f64>=changetype<Array<f64>>(0),shared_ph_949:f64=NaN,shared_k_950:f64=1.0):void{let shared_left_952:f64=(f64(1.0) - f64(shared_u_947));
if(($logical7227=(shared_left_952 < f64(0.22)),$logical7227?(sin((f64(shared_ph_949) * f64(40.0))) < f64(0.0)):false))return;
let shared_c_954:f64=((shared_left_952 > f64(0.5))?(((sin((f64(shared_ph_949) * f64(22.0))) > f64(-(0.2)))?$get7228(shared_E_948,0.0):$get7229(shared_E_948,1.0))):((shared_left_952 > f64(0.22))?$get7230(shared_E_948,1.0):$get7231(shared_E_948,2.0)));
shared_p_944.px(shared_x_945,shared_y_946,shared_c_954);
shared_p_944.glow(shared_x_945,shared_y_946,3.0,shared_c_954,(f64((f64(0.32) * f64(shared_left_952))) * f64(shared_k_950)));}
function shared_bitmap_837($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string){shared_rows_961=$arg0;shared_k_962=$arg1;shared_flip_963=$arg2;shared_h_965=shared_rows_961.length;shared_w_967=$get7232(shared_rows_961,0.0).length;shared_ox_969=Math.floor((f64(((f64(shared_w_967) * f64(shared_k_962)))) / f64(2.0)));shared_oy_971=Math.floor((f64(((f64(shared_h_965) * f64(shared_k_962)))) / f64(2.0)));
return shared_fn976;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn976(shared_dx_977:f64=NaN,shared_dy_978:f64=NaN):string{let shared_bx_980:f64=Math.floor((f64(((f64(shared_dx_977) + f64(shared_ox_969)))) / f64(shared_k_962)));
let shared_by_982:f64=Math.floor((f64(((f64(shared_dy_978) + f64(shared_oy_971)))) / f64(shared_k_962)));
if(($logical7235=($logical7234=($logical7233=(shared_bx_980 < f64(0.0)),$logical7233?true:(shared_by_982 < f64(0.0))),$logical7234?true:(shared_bx_980 >= f64(shared_w_967))),$logical7235?true:(shared_by_982 >= f64(shared_h_965))))return "";
if(shared_flip_963)(shared_bx_980 = (f64((f64(shared_w_967) - f64(1.0))) - f64(shared_bx_980)));
let shared_c_984:string=$get7236(shared_rows_961,shared_by_982)[i32(shared_bx_980)];
return ((shared_c_984 == ".")?"":shared_c_984);
return "";}
function shared_icon_839(shared_p_995:Writer=changetype<Writer>(0),shared_x_996:f64=NaN,shared_y_997:f64=NaN,shared_ext_998:f64=NaN,$arg4:((a0:f64,a1:f64)=>string)|null=null,shared_R_1000:Array<f64>=changetype<Array<f64>>(0),shared_a_1001:f64=1.0,shared_paint_1002:Record991|null=null):void{shared_inside_999=$arg4;let shared_X_1004:f64=round(shared_x_996);let shared_Y_1006:f64=round(shared_y_997);let shared_at_1008:((a0:f64,a1:f64)=>bool)=shared_fn1013;
{let shared_dy_1017:f64=(f64(-(shared_ext_998)) - f64(1.0));for(;(shared_dy_1017 <= f64((f64(shared_ext_998) + f64(1.0))));shared_dy_1017++){let shared_dx_1019:f64=(f64(-(shared_ext_998)) - f64(1.0));for(;(shared_dx_1019 <= f64((f64(shared_ext_998) + f64(1.0))));shared_dx_1019++){let shared_ch_1021:string=shared_inside_999!(shared_dx_1019,shared_dy_1017);
let shared_c_1023:f64=NaN;
if((shared_ch_1021!="")){if(($logical7239=shared_paint_1002,(changetype<usize>($logical7239)!=0)?!isNaN($key7238(shared_paint_1002,shared_ch_1021)):false))(shared_c_1023 = $key7240(shared_paint_1002,shared_ch_1021));else {let shared_top_1025:bool=!(shared_at_1008(shared_dx_1019,(f64(shared_dy_1017) - f64(1.0))));let shared_left_1027:bool=!(shared_at_1008((f64(shared_dx_1019) - f64(1.0)),shared_dy_1017));let shared_bottom_1029:bool=!(shared_at_1008(shared_dx_1019,(f64(shared_dy_1017) + f64(1.0))));let shared_right_1031:bool=!(shared_at_1008((f64(shared_dx_1019) + f64(1.0)),shared_dy_1017));
(shared_c_1023 = (($logical7241=shared_top_1025,$logical7241?true:shared_left_1027)?$get7242(shared_R_1000,3.0):(($logical7243=shared_bottom_1029,$logical7243?true:shared_right_1031)?$get7244(shared_R_1000,1.0):$get7245(shared_R_1000,2.0))));}}else if(($logical7250=$get7246(shared_R_1000,0.0),truth($logical7250)?(($logical7249=($logical7248=($logical7247=shared_at_1008((f64(shared_dx_1019) - f64(1.0)),shared_dy_1017),$logical7247?true:shared_at_1008((f64(shared_dx_1019) + f64(1.0)),shared_dy_1017)),$logical7248?true:shared_at_1008(shared_dx_1019,(f64(shared_dy_1017) - f64(1.0)))),$logical7249?true:shared_at_1008(shared_dx_1019,(f64(shared_dy_1017) + f64(1.0))))):false))(shared_c_1023 = $get7251(shared_R_1000,0.0));else continue;
shared_p_995.dot((f64(shared_X_1004) + f64(shared_dx_1019)),(f64(shared_Y_1006) + f64(shared_dy_1017)),shared_c_1023,shared_a_1001);}}}}
function shared_fn1013(shared_dx_1014:f64=NaN,shared_dy_1015:f64=NaN):bool{return !(!((shared_inside_999!(shared_dx_1014,shared_dy_1015)!="")));
return false;}
function shared_eyes_841($arg0:MaskActor=changetype<MaskActor>(0)):Array<Record4202>|null{shared_a_1038=$arg0;let shared_list_1040:Array<Record4202>|null=(shared_EYES_1033.has(shared_a_1038.mask)?shared_EYES_1033.get(shared_a_1038.mask):null);
if((shared_list_1040!=null))return shared_list_1040;
if((shared_a_1038.eyes!=null)){(shared_list_1040 = $array7252((shared_a_1038.eyes)!,shared_fn1044));
shared_EYES_1033.set(shared_a_1038.mask,shared_list_1040);
return shared_list_1040;}
shared_S_1050=shared_shape_833(shared_a_1038);let shared_W_1052:f64=shared_S_1050!.v_w;shared_col_1054=shared_fn1059;
let shared_dark_1063:((a0:f64,a1:f64)=>bool)=shared_fn1068;
let shared_seen_1072:Set<f64>=new Set<f64>();
(shared_list_1040 = []);
{const $items7254=shared_S_1050!.v_body;for(let $i7255:i32=0;$i7255<$items7254.length;$i7255++){const $bind7256:Array<f64>=$items7254[$i7255];let shared_x0_1075:f64=$bind7256[0];let shared_y0_1077:f64=$bind7256[1];{if(($logical7258=shared_seen_1072.has((f64((f64(shared_y0_1077) * f64(shared_W_1052))) + f64(shared_x0_1075))),$logical7258?true:!(shared_dark_1063(shared_x0_1075,shared_y0_1077))))continue;
let shared_px_1079:Array<Array<f64>>=[];let shared_q_1081:Array<Array<f64>>=[[shared_x0_1075,shared_y0_1077]];
shared_seen_1072.add((f64((f64(shared_y0_1077) * f64(shared_W_1052))) + f64(shared_x0_1075)));
while(truth(shared_q_1081.length)){const $bind7261:Array<f64>=shared_q_1081.pop();let shared_x_1084:f64=$bind7261[0];let shared_y_1086:f64=$bind7261[1];
shared_px_1079.push([shared_x_1084,shared_y_1086]);
{const $items7263=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i7264:i32=0;$i7264<$items7263.length;$i7264++){const $bind7265:Array<f64>=$items7263[$i7264];let shared_dx_1089:f64=$bind7265[0];let shared_dy_1091:f64=$bind7265[1];{let shared_nx_1093:f64=(f64(shared_x_1084) + f64(shared_dx_1089));let shared_ny_1095:f64=(f64(shared_y_1086) + f64(shared_dy_1091));let shared_k_1097:f64=(f64((f64(shared_ny_1095) * f64(shared_W_1052))) + f64(shared_nx_1093));
if(($logical7269=shared_seen_1072.has(shared_k_1097),$logical7269?true:!((($logical7268=shared_dark_1063(shared_nx_1093,shared_ny_1095),$logical7268?true:(($logical7267=shared_S_1050!.v_on(shared_nx_1093,shared_ny_1095),$logical7267?(luma(shared_col_1054(shared_nx_1093,shared_ny_1095)) > f64(0.95)):false)))))))continue;
shared_seen_1072.add(shared_k_1097);
shared_q_1081.push([shared_nx_1093,shared_ny_1095]);}}}}
if(($logical7272=(shared_px_1079.length < f64(2.0)),$logical7272?true:(shared_px_1079.length > f64(14.0))))continue;
let shared_xs_1099:Array<f64>=$array7273((shared_px_1079)!,shared_fn1103);let shared_ys_1106:Array<f64>=$array7274((shared_px_1079)!,shared_fn1110);let shared_counts_1113:Map<f64,f64>=new Map<f64,f64>();
let shared_e_1115:Record4202=$object7275($variadic7276(shared_xs_1099),$variadic7277(shared_xs_1099),$variadic7278(shared_ys_1106),$variadic7279(shared_ys_1106),shared_px_1079);
{const $items7280=shared_px_1079;for(let $i7281:i32=0;$i7281<$items7280.length;$i7281++){const $bind7282:Array<f64>=$items7280[$i7281];shared_x_1118=$bind7282[0];shared_y_1120=$bind7282[1];{const $items7283=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)],[2.0,0.0],[-(2.0),0.0]];for(let $i7284:i32=0;$i7284<$items7283.length;$i7284++){const $bind7285:Array<f64>=$items7283[$i7284];shared_dx_1123=$bind7285[0];shared_dy_1125=$bind7285[1];{let shared_c_1127:f64=shared_col_1054((f64(shared_x_1118) + f64(shared_dx_1123)),(f64(shared_y_1120) + f64(shared_dy_1125)));let shared_l_1129:f64=luma(shared_c_1127);
if(($logical7289=($logical7287=($logical7286=shared_c_1127,truth($logical7286)?(shared_l_1129 > f64(0.5)):false),$logical7287?(shared_l_1129 < f64(0.95)):false),$logical7289?!($array7288((shared_px_1079)!,shared_fn1133)):false))shared_counts_1113.set(shared_c_1127,(f64((($nullish7290=(shared_counts_1113.has(shared_c_1127)?shared_counts_1113.get(shared_c_1127):NaN),(isNaN($nullish7290)?0.0:$nullish7290)))) + f64(1.0)));}}}}}
(shared_e_1115.v_skin = $get7292($get7293(stableSort<Array<f64>|null>((($spread7295(shared_counts_1113))!),shared_fn1139),0.0),0.0));
if(($logical7297=($logical7296=shared_e_1115.v_skin,truth($logical7296)?((f64(shared_e_1115.v_x1) - f64(shared_e_1115.v_x0)) <= f64(4.0)):false),$logical7297?((f64(shared_e_1115.v_y1) - f64(shared_e_1115.v_y0)) <= f64(5.0)):false))shared_list_1040!.push(shared_e_1115);}}}
stableSort<Record4202>(((shared_list_1040)!),shared_fn1146);
if((shared_list_1040!.length > f64(2.0)))(shared_list_1040 = []);
shared_EYES_1033.set(shared_a_1038.mask,shared_list_1040);
return shared_list_1040;
return null;}
function shared_fn1044($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Record4202{const $bind7300:Array<f64>=$arg0;let shared_x_1046:f64=$bind7300[0];let shared_y_1048:f64=$bind7300[1];return ($object7301(shared_x_1046,shared_x_1046,shared_y_1048,(f64(shared_y_1048) + f64(1.0)),[[shared_x_1046,shared_y_1048],[shared_x_1046,(f64(shared_y_1048) + f64(1.0))]],shared_colorAt_912(shared_a_1038,shared_x_1046,shared_y_1048)));
return changetype<Record4202>(0);}
function shared_fn1059(shared_x_1060:f64=NaN,shared_y_1061:f64=NaN):f64{return ((shared_S_1050!.v_on(shared_x_1060,shared_y_1061)?shared_colorAt_912(shared_a_1038,shared_x_1060,shared_y_1061):0.0));
return NaN;}
function shared_fn1068(shared_x_1069:f64=NaN,shared_y_1070:f64=NaN):bool{return ($logical7307=($logical7306=($logical7305=($logical7304=($logical7303=($logical7302=shared_S_1050!.v_on(shared_x_1069,shared_y_1070),$logical7302?(shared_y_1070 < f64((f64(shared_S_1050!.v_h) * f64(0.4)))):false),$logical7303?(luma(shared_col_1054(shared_x_1069,shared_y_1070)) < f64(0.15)):false),$logical7304?shared_S_1050!.v_on((f64(shared_x_1069) - f64(1.0)),shared_y_1070):false),$logical7305?shared_S_1050!.v_on((f64(shared_x_1069) + f64(1.0)),shared_y_1070):false),$logical7306?shared_S_1050!.v_on(shared_x_1069,(f64(shared_y_1070) - f64(1.0))):false),$logical7307?shared_S_1050!.v_on(shared_x_1069,(f64(shared_y_1070) + f64(1.0))):false);
return false;}
function shared_fn1103(shared_p_1104:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return $get7308(shared_p_1104,0.0);
return NaN;}
function shared_fn1110(shared_p_1111:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return $get7309(shared_p_1111,1.0);
return NaN;}
function shared_fn1133(shared_p_1134:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{return ($logical7312=($get7310(shared_p_1134,0.0) == (f64(shared_x_1118) + f64(shared_dx_1123))),$logical7312?($get7311(shared_p_1134,1.0) == (f64(shared_y_1120) + f64(shared_dy_1125))):false);
return false;}
function shared_fn1139(shared_p_1140:Array<f64>|null=null,shared_q_1141:Array<f64>|null=null):f64{return (f64($get7313(shared_q_1141,1.0)) - f64($get7314(shared_p_1140,1.0)));
return NaN;}
function shared_fn1146(shared_p_1147:Record4202=changetype<Record4202>(0),shared_q_1148:Record4202=changetype<Record4202>(0)):f64{return (f64(shared_p_1147.v_x0) - f64(shared_q_1148.v_x0));
return NaN;}
function shared_bitmap_site0_843($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string)|null{shared_rows_1155=$arg0;shared_k_1156=$arg1;shared_flip_1157=$arg2;shared_h_1159=shared_rows_1155.length;shared_w_1161=$get7315(shared_rows_1155,0.0).length;shared_ox_1163=Math.floor((f64(((f64(shared_w_1161) * f64(shared_k_1156)))) / f64(2.0)));shared_oy_1165=Math.floor((f64(((f64(shared_h_1159) * f64(shared_k_1156)))) / f64(2.0)));
return shared_fn1170;
return null;}
function shared_fn1170(shared_dx_1171:f64=NaN,shared_dy_1172:f64=NaN):string{let shared_bx_1174:f64=Math.floor((f64(((f64(shared_dx_1171) + f64(shared_ox_1163)))) / f64(shared_k_1156)));
let shared_by_1176:f64=Math.floor((f64(((f64(shared_dy_1172) + f64(shared_oy_1165)))) / f64(shared_k_1156)));
if(($logical7318=($logical7317=($logical7316=(shared_bx_1174 < f64(0.0)),$logical7316?true:(shared_by_1176 < f64(0.0))),$logical7317?true:(shared_bx_1174 >= f64(shared_w_1161))),$logical7318?true:(shared_by_1176 >= f64(shared_h_1159))))return "";
if(shared_flip_1157)(shared_bx_1174 = (f64((f64(shared_w_1161) - f64(1.0))) - f64(shared_bx_1174)));
let shared_c_1178:string=$get7319(shared_rows_1155,shared_by_1176)[i32(shared_bx_1174)];
return ((shared_c_1178 == ".")?"":shared_c_1178);
return "";}
function shared_bitmap_site1_845($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string)|null{shared_rows_1185=$arg0;shared_k_1186=$arg1;shared_flip_1187=$arg2;shared_h_1189=shared_rows_1185.length;shared_w_1191=$get7320(shared_rows_1185,0.0).length;shared_ox_1193=Math.floor((f64(((f64(shared_w_1191) * f64(shared_k_1186)))) / f64(2.0)));shared_oy_1195=Math.floor((f64(((f64(shared_h_1189) * f64(shared_k_1186)))) / f64(2.0)));
return shared_fn1200;
return null;}
function shared_fn1200(shared_dx_1201:f64=NaN,shared_dy_1202:f64=NaN):string{let shared_bx_1204:f64=Math.floor((f64(((f64(shared_dx_1201) + f64(shared_ox_1193)))) / f64(shared_k_1186)));
let shared_by_1206:f64=Math.floor((f64(((f64(shared_dy_1202) + f64(shared_oy_1195)))) / f64(shared_k_1186)));
if(($logical7323=($logical7322=($logical7321=(shared_bx_1204 < f64(0.0)),$logical7321?true:(shared_by_1206 < f64(0.0))),$logical7322?true:(shared_bx_1204 >= f64(shared_w_1191))),$logical7323?true:(shared_by_1206 >= f64(shared_h_1189))))return "";
if(shared_flip_1187)(shared_bx_1204 = (f64((f64(shared_w_1191) - f64(1.0))) - f64(shared_bx_1204)));
let shared_c_1208:string=$get7324(shared_rows_1185,shared_by_1206)[i32(shared_bx_1204)];
return ((shared_c_1208 == ".")?"":shared_c_1208);
return "";}
function scene_fn1230(scene_t_1231:f64=NaN,scene_at_1232:f64=NaN,scene_w_1233:f64=0.06):f64{return exp(-((pow(((f64(((f64((f64(((f64((f64(((f64(((f64(scene_t_1231) - f64(scene_at_1232)))) % f64(scene_D_1216)))) + f64(scene_D_1216))) + f64((f64(scene_D_1216) / f64(2.0)))))) % f64(scene_D_1216))) - f64((f64(scene_D_1216) / f64(2.0)))))) / f64(scene_w_1233))),2.0))));
return NaN;}
function scene_fn1239(scene_t_1240:f64=NaN):f64{return (f64(scene_pulse_1224(scene_t_1240,scene_LUB_1218,0.06)) + f64((f64(0.65) * f64(scene_pulse_1224(scene_t_1240,scene_DUB_1220,0.06)))));
return NaN;}
function scene_fn1247(scene_t_1248:f64=NaN,scene_at_1249:f64=NaN):f64{return (f64(((f64(((f64(((f64(scene_t_1248) - f64(scene_at_1249)))) % f64(scene_D_1216)))) + f64(scene_D_1216)))) % f64(scene_D_1216));
return NaN;}
function scene_fn1255(scene_t_1256:f64=NaN):bool{return ($logical7325=(scene_since_1242(scene_t_1256,(f64(scene_LUB_1218) - f64(0.02))) < f64(0.13)),$logical7325?true:(scene_since_1242(scene_t_1256,(f64(scene_DUB_1220) - f64(0.02))) < f64(0.09)));
return false;}
function scene_cracks_1210(scene_a_1266:MaskActor=changetype<MaskActor>(0),scene_seed_1267:f64=NaN):Array<Array<Array<f64>|null>>|null{if(scene_CRACKS_1260.has(scene_seed_1267))return (scene_CRACKS_1260.has(scene_seed_1267)?scene_CRACKS_1260.get(scene_seed_1267):null);
let scene_S_1269:Record3695|null=shared_shape_833(scene_a_1266);const $bind7328:Array<f64>|null=$get7327(scene_S_1269!.v_rows,(f64(scene_S_1269!.v_h) - f64(1.0)));let scene_fl_1272:f64=$bind7328![0];let scene_fr_1274:f64=$bind7328![1];let scene_R_1276:Rng=new Rng((f64((f64(scene_seed_1267) * f64(31.0))) + f64(7.0)));let scene_out_1278:Array<Array<Array<f64>|null>>|null=[];
{const $items7329=[[(f64((f64(scene_a_1266.x) + f64(scene_fl_1272))) + f64(2.0)),-(1.0)],[(f64((f64(scene_a_1266.x) + f64(scene_fr_1274))) - f64(1.0)),1.0],[(f64(scene_a_1266.x) + f64((f64(((f64(scene_fl_1272) + f64(scene_fr_1274)))) / f64(2.0)))),-(1.0)],[(f64((f64(scene_a_1266.x) + f64((f64(((f64(scene_fl_1272) + f64(scene_fr_1274)))) / f64(2.0))))) + f64(1.0)),1.0]];for(let $i7330:i32=0;$i7330<$items7329.length;$i7330++){const $bind7331:Array<f64>=$items7329[$i7330];let scene_x0_1281:f64=$bind7331[0];let scene_dir_1283:f64=$bind7331[1];{let scene_x_1285:f64=scene_x0_1281;let scene_y_1287:f64=0.5;
let scene_pts_1289:Array<Array<f64>|null>=[[scene_x_1285,scene_y_1287]];let scene_n_1291:f64=scene_R_1276.int(5.0,9.0);
{let scene_i_1293:f64=0.0;for(;(scene_i_1293 < f64(scene_n_1291));scene_i_1293++){(scene_x_1285 += (f64(scene_dir_1283) * f64(scene_R_1276.range(1.2,2.4))));
(scene_y_1287 = clamp((f64(scene_y_1287) + f64(scene_R_1276.range(-(0.9),0.9))),0.0,2.5));
scene_pts_1289.push([scene_x_1285,scene_y_1287]);
if(($logical7333=(scene_i_1293 > f64(1.0)),$logical7333?scene_R_1276.chance(0.3):false))scene_out_1278!.push([[scene_x_1285,scene_y_1287],[(f64(scene_x_1285) + f64((f64(scene_dir_1283) * f64(scene_R_1276.range(1.0,2.0))))),clamp((f64(scene_y_1287) + f64((f64(scene_R_1276.sign()) * f64(scene_R_1276.range(0.6,1.4))))),0.0,3.0)]]);}}
scene_out_1278!.push(scene_pts_1289);}}}
scene_CRACKS_1260.set(scene_seed_1267,scene_out_1278);
return scene_out_1278;
return null;}
function scene_drawBack_1212($arg0:Writer=changetype<Writer>(0),scene_t_1300:f64=NaN,scene_o_1301:Record1520=changetype<Record1520>(0)):void{scene_p_1299=$arg0;scene_C_1303=fit(scene_o_1301.v_palette,8.0);let scene_Hh_1305:Array<f64>=fit(scene_o_1301.v_heat,4.0);scene_a_1307=scene_o_1301.v_actor;scene_b_1309=scene_beat_1235(scene_t_1300);let scene_stamp_1311:f64=exp((f64(-(scene_since_1242(scene_t_1300,scene_LUB_1218))) / f64(0.18)));
$cycle7337(scene_t_1300,scene_D_1216,9.0,(f64(scene_o_1301.v_seed) + f64(2.0)),scene_fn1315,scene_fn1322);
scene_p_1299.shade(-(30.0),-(4.0),30.0,8.0,scene_fn1345);
let scene_heat_1352:f64=(f64(0.25) + f64((f64(0.75) * f64(scene_stamp_1311))));
{const $items7338=scene_cracks_1210(scene_a_1307,scene_o_1301.v_seed)!;for(let $i7339:i32=0;$i7339<$items7338.length;$i7339++){let scene_pts_1354:Array<Array<f64>|null>=$items7338[$i7339];{let scene_i_1356:f64=1.0;for(;(scene_i_1356 < f64(scene_pts_1354.length));scene_i_1356++){const $bind7341:Array<f64>|null=$get7340(scene_pts_1354,(f64(scene_i_1356) - f64(1.0)));let scene_x0_1359:f64=$bind7341![0];let scene_y0_1361:f64=$bind7341![1];const $bind7343:Array<f64>|null=$get7342(scene_pts_1354,scene_i_1356);let scene_x1_1364:f64=$bind7343![0];let scene_y1_1366:f64=$bind7343![1];let scene_far_1368:f64=(f64(scene_i_1356) / f64(scene_pts_1354.length));
scene_p_1299.line(scene_x0_1359,scene_y0_1361,scene_x1_1364,scene_y1_1366,(((f64(scene_heat_1352) * f64(((f64(1.0) - f64((f64(scene_far_1368) * f64(0.6))))))) > f64(0.6))?$get7344(scene_Hh_1305,3.0):(((f64(scene_heat_1352) * f64(((f64(1.0) - f64((f64(scene_far_1368) * f64(0.5))))))) > f64(0.35))?$get7345(scene_Hh_1305,2.0):$get7346(scene_Hh_1305,1.0))));
if(truth((f64(scene_i_1356) % f64(2.0))))scene_p_1299.glow(scene_x1_1364,scene_y1_1366,4.0,$get7347(scene_Hh_1305,2.0),(f64((f64(0.25) * f64(scene_heat_1352))) * f64(((f64(1.0) - f64((f64(scene_far_1368) * f64(0.5))))))));}}}}}
function scene_fn1315(scene_r_1316:Rng=changetype<Rng>(0)):f64{return scene_r_1316.range(0.7,1.1);
return NaN;}
function scene_fn1322(scene_age_1323:f64=NaN,scene_life_1324:f64=NaN,scene_r_1325:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_u_1327:f64=(f64(scene_age_1323) / f64(scene_life_1324));let scene_x0_1329:f64=scene_r_1325.range(-(16.0),16.0);let scene_y_1331:f64=(f64((f64(scene_a_1307.y) + f64(scene_r_1325.range(10.0,40.0)))) - f64((f64(scene_age_1323) * f64(scene_r_1325.range(14.0,22.0)))));let scene_len_1333:f64=scene_r_1325.range(6.0,11.0);let scene_ph_1335:f64=scene_r_1325.range(0.0,TAU);
let scene_k_1337:f64=(f64(sin((f64(Math.PI) * f64(scene_u_1327)))) * f64(0.55));
{let scene_d_1339:f64=0.0;for(;(scene_d_1339 < f64(scene_len_1333));scene_d_1339++)scene_p_1299.dot((f64((f64(scene_x0_1329) - f64((f64(scene_len_1333) / f64(2.0))))) + f64(scene_d_1339)),(f64(scene_y_1331) + f64(round((f64(sin((f64((f64((f64(scene_d_1339) * f64(0.9))) + f64(scene_ph_1335))) + f64((f64(scene_age_1323) * f64(12.0)))))) * f64(0.8))))),(truth((f64(scene_d_1339) % f64(3.0)))?$get7348(scene_C_1303,2.0):$get7349(scene_C_1303,1.0)),(f64(scene_k_1337) * f64(((f64(1.0) - f64((f64(Math.abs((f64((f64(scene_d_1339) / f64(scene_len_1333))) - f64(0.5)))) * f64(1.4))))))));}}
function scene_fn1345(scene_x_1346:f64=NaN,scene_y_1347:f64=NaN,scene_out_1348:PaintValue=changetype<PaintValue>(0)):f64{let scene_d_1350:f64=hypot((f64(scene_x_1346) / f64(28.0)),(f64(((f64(scene_y_1347) - f64(0.5)))) / f64(4.5)));
if((scene_d_1350 < f64(1.0)))(((scene_out_1348.l = $get7350(scene_C_1303,3.0))) , ((scene_out_1348.k = (f64((f64(((f64(0.2) + f64((f64(0.3) * f64(scene_b_1309)))))) * f64(((f64(1.0) - f64(scene_d_1350)))))) * f64(((f64(1.0) - f64(scene_d_1350))))))));
return NaN;}
function scene_draw_1214(scene_p_1374:Writer=changetype<Writer>(0),scene_t_1375:f64=NaN,scene_o_1376:Record1520=changetype<Record1520>(0)):void{scene_C_1378=fit(scene_o_1376.v_palette,8.0);let scene_Hh_1380:Array<f64>=fit(scene_o_1376.v_heat,4.0);let scene_a_1382:MaskActor=scene_o_1376.v_actor;let scene_S_1384:Record3695|null=shared_shape_833(scene_a_1382);let scene_b_1386:f64=scene_beat_1235(scene_t_1375);let scene_steam_1388:f64=hex(scene_o_1376.v_steam);
let scene_shake_1390:bool=scene_shaking_1251(scene_t_1375);let scene_dx_1392:f64=(scene_shake_1390?((truth((f64(Math.floor((f64(scene_t_1375) * f64(60.0)))) % f64(2.0)))?1.0:-(1.0))):0.0);let scene_dy_1394:f64=(($logical7351=scene_shake_1390,$logical7351?(scene_since_1242(scene_t_1375,(f64(scene_LUB_1218) - f64(0.02))) < f64(0.06)):false)?-(1.0):0.0);
{const $items7352=scene_S_1384!.v_body;for(let $i7353:i32=0;$i7353<$items7352.length;$i7353++){const $bind7354:Array<f64>=$items7352[$i7353];let scene_mx_1397:f64=$bind7354[0];let scene_my_1399:f64=$bind7354[1];{let scene_c_1401:f64=shared_colorAt_912(scene_a_1382,scene_mx_1397,scene_my_1399);let scene_l_1403:f64=luma(scene_c_1401);let scene_skin_1405:bool=($logical7355=(scene_l_1403 > f64(0.55)),$logical7355?((f64(i32(i64(scene_c_1401))&i32(i64(255.0)))) > f64((f64((f64(i32(i64((f64(colorBits(scene_c_1401)>>colorBits(16.0)))))&i32(i64(255.0))))) + f64(30.0)))):false);
if(scene_skin_1405)scene_p_1374.px((f64((f64(scene_a_1382.x) + f64(scene_mx_1397))) + f64(scene_dx_1392)),(f64((f64(scene_a_1382.y) + f64(scene_my_1399))) + f64(scene_dy_1394)),mix(scene_c_1401,$get7356(scene_C_1378,4.0),(f64(0.22) + f64((f64(0.3) * f64(scene_b_1386))))));else if(scene_shake_1390)scene_p_1374.px((f64((f64(scene_a_1382.x) + f64(scene_mx_1397))) + f64(scene_dx_1392)),(f64((f64(scene_a_1382.y) + f64(scene_my_1399))) + f64(scene_dy_1394)),scene_c_1401);}}}
{const $items7357=shared_eyes_841(scene_a_1382)!;for(let $i7358:i32=0;$i7358<$items7357.length;$i7358++){let scene_e_1407:Record4202=$items7357[$i7358];{let scene_ex_1409:f64=(f64(scene_a_1382.x) + f64(scene_dx_1392));let scene_ey_1411:f64=(f64(scene_a_1382.y) + f64(scene_dy_1394));let scene_inner_1413:f64=(((f64(((f64(scene_e_1407.v_x0) + f64(scene_e_1407.v_x1)))) / f64(2.0)) < f64((f64(scene_a_1382.w) / f64(2.0))))?1.0:-(1.0));
{const $items7359=scene_e_1407.v_px;for(let $i7360:i32=0;$i7360<$items7359.length;$i7360++){const $bind7361:Array<f64>=$items7359[$i7360];let scene_x_1416:f64=$bind7361[0];let scene_y_1418:f64=$bind7361[1];scene_p_1374.px((f64(scene_ex_1409) + f64(scene_x_1416)),(f64(scene_ey_1411) + f64(scene_y_1418)),((scene_y_1418 == scene_e_1407.v_y0)?$get7362(scene_C_1378,7.0):((scene_y_1418 == (f64(scene_e_1407.v_y0) + f64(1.0)))?$get7363(scene_C_1378,6.0):$get7364(scene_C_1378,4.0))));}}
let scene_xi_1420:f64=((scene_inner_1413 > f64(0.0))?scene_e_1407.v_x1:scene_e_1407.v_x0);let scene_xo_1422:f64=((scene_inner_1413 > f64(0.0))?scene_e_1407.v_x0:scene_e_1407.v_x1);
scene_p_1374.px((f64((f64(scene_ex_1409) + f64(scene_xo_1422))) - f64(scene_inner_1413)),(f64((f64(scene_ey_1411) + f64(scene_e_1407.v_y0))) - f64(2.0)),4280227622.0);
scene_p_1374.px((f64(scene_ex_1409) + f64(scene_xo_1422)),(f64((f64(scene_ey_1411) + f64(scene_e_1407.v_y0))) - f64(2.0)),4280227622.0);
scene_p_1374.px((f64(scene_ex_1409) + f64(scene_xi_1420)),(f64((f64(scene_ey_1411) + f64(scene_e_1407.v_y0))) - f64(1.0)),4280227622.0);
scene_p_1374.glow((f64(scene_ex_1409) + f64((f64(((f64((f64(scene_e_1407.v_x0) + f64(scene_e_1407.v_x1))) + f64(1.0)))) / f64(2.0)))),(f64((f64(scene_ey_1411) + f64(scene_e_1407.v_y0))) + f64(1.0)),5.0,$get7365(scene_C_1378,5.0),(f64(0.35) + f64((f64(0.35) * f64(scene_b_1386)))));}}}
let scene_big_1424:bool=($logical7366=(scene_pulse_1224(scene_t_1375,(f64(scene_LUB_1218) + f64(0.02)),0.05) > f64(0.35)),$logical7366?true:(scene_pulse_1224(scene_t_1375,(f64(scene_DUB_1220) + f64(0.02)),0.04) > f64(0.6)));
let scene_mx_1426:f64=(f64((f64(scene_a_1382.x) + f64((f64(scene_a_1382.w) * f64(0.86))))) + f64(scene_dx_1392));let scene_my_1428:f64=(f64((f64(scene_a_1382.y) + f64(3.0))) + f64(scene_dy_1394));
shared_icon_839(scene_p_1374,scene_mx_1426,scene_my_1428,5.0,$get7367(scene_MARK_1258,(scene_big_1424?1.0:0.0)),[$get7368(scene_C_1378,0.0),$get7369(scene_C_1378,3.0),$get7370(scene_C_1378,4.0),$get7371(scene_C_1378,5.0)]);
scene_p_1374.px((f64(scene_mx_1426) - f64(((scene_big_1424?3.0:2.0)))),(f64(scene_my_1428) - f64(((scene_big_1424?3.0:2.0)))),$get7372(scene_C_1378,6.0));
scene_p_1374.glow(scene_mx_1426,scene_my_1428,8.0,$get7373(scene_C_1378,4.0),(f64(0.25) + f64((f64(0.4) * f64(scene_b_1386)))));
{const $items7374=[[(f64(scene_LUB_1218) + f64(0.04)),7.0,1.0],[(f64(scene_DUB_1220) + f64(0.04)),4.0,0.75]];for(let $i7375:i32=0;$i7375<$items7374.length;$i7375++){const $bind7376:Array<f64>=$items7374[$i7375];let scene_at_1431:f64=$bind7376[0];let scene_n_1433:f64=$bind7376[1];let scene_power_1435:f64=$bind7376[2];{const $items7377=[-(1.0),1.0];for(let $i7378:i32=0;$i7378<$items7377.length;$i7378++){let scene_side_1437:f64=$items7377[$i7378];{let scene_i_1439:f64=0.0;for(;(scene_i_1439 < f64(scene_n_1433));scene_i_1439++){let scene_age_1441:f64=scene_since_1242(scene_t_1375,(f64(scene_at_1431) + f64((f64(scene_i_1439) * f64(0.016)))));let scene_life_1443:f64=(f64(0.22) + f64((f64(0.12) * f64(rand(scene_i_1439,scene_side_1437,3.0)))));
if((scene_age_1441 >= f64(scene_life_1443)))continue;
let scene_u_1445:f64=(f64(scene_age_1441) / f64(scene_life_1443));let scene_ang_1447:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_side_1437) * f64(((f64(0.5) + f64((f64(0.2) * f64(rand(scene_i_1439,scene_side_1437,5.0))))))))));let scene_sp_1449:f64=(f64(((f64(90.0) + f64((f64(40.0) * f64(rand(scene_i_1439,scene_side_1437,7.0))))))) * f64(scene_power_1435));
let scene_x_1451:f64=(f64((f64((f64(scene_side_1437) * f64(scene_a_1382.w))) * f64(0.36))) + f64((f64(cos(scene_ang_1447)) * f64(shared_travel_923(scene_sp_1449,0.0,7.0,scene_age_1441)))));let scene_y_1453:f64=(f64((f64((f64(scene_a_1382.y) + f64(3.0))) + f64((f64(sin(scene_ang_1447)) * f64(shared_travel_923(scene_sp_1449,0.0,7.0,scene_age_1441)))))) - f64((f64(8.0) * f64(scene_age_1441))));
let scene_rad_1455:f64=(f64(((f64(1.0) + f64((f64(3.2) * f64(Math.sqrt(scene_u_1445))))))) * f64(((f64(0.8) + f64((f64(0.4) * f64(rand(scene_i_1439,scene_side_1437,9.0))))))));let scene_k_1457:f64=(f64(Math.min(1.0,(f64(scene_u_1445) * f64(12.0)))) * f64(pow((f64(1.0) - f64(scene_u_1445)),2.0)));
scene_p_1374.disc(scene_x_1451,scene_y_1453,scene_rad_1455,scene_steam_1388,(f64(0.7) * f64(scene_k_1457)));
scene_p_1374.disc((f64(scene_x_1451) - f64((f64(scene_rad_1455) * f64(0.2)))),(f64(scene_y_1453) - f64((f64(scene_rad_1455) * f64(0.25)))),(f64(scene_rad_1455) * f64(0.6)),4294967295.0,(f64(0.6) * f64(scene_k_1457)));
if((scene_u_1445 < f64(0.3)))scene_p_1374.dot(scene_x_1451,scene_y_1453,4294967295.0,(f64(1.0) - f64((f64(scene_u_1445) / f64(0.3)))));}}}}}}
{const $items7379=[[scene_LUB_1218,8.0,7.0],[scene_DUB_1220,6.0,5.0]];for(let $i7380:i32=0;$i7380<$items7379.length;$i7380++){const $bind7381:Array<f64>=$items7379[$i7380];let scene_at_1460:f64=$bind7381[0];let scene_n_1462:f64=$bind7381[1];let scene_len_1464:f64=$bind7381[2];{let scene_age_1466:f64=scene_since_1242(scene_t_1375,scene_at_1460);
if((scene_age_1466 > f64(0.2)))continue;
let scene_k_1468:f64=(f64(scene_age_1466) / f64(0.2));
{let scene_i_1470:f64=0.0;for(;(scene_i_1470 < f64(scene_n_1462));scene_i_1470++){let scene_ang_1472:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(((f64((f64(((f64(scene_i_1470) + f64(0.5)))) / f64(scene_n_1462))) - f64(0.5)))) * f64(4.4))));let scene_r0_1474:f64=(f64(15.0) + f64((f64(6.0) * f64(scene_k_1468))));let scene_ca_1476:f64=cos(scene_ang_1472);let scene_sa_1478:f64=sin(scene_ang_1472);let scene_cx_1480:f64=0.0;let scene_cy_1482:f64=(f64(scene_a_1382.y) + f64(12.0));
let scene_pts_1484:Array<Array<f64>|null>=[];
{let scene_j_1486:f64=0.0;for(;(scene_j_1486 <= f64(3.0));scene_j_1486++){let scene_r_1488:f64=(f64(scene_r0_1474) + f64((f64(((f64(scene_j_1486) / f64(3.0)))) * f64(scene_len_1464))));let scene_off_1490:f64=(truth((f64(scene_j_1486) % f64(2.0)))?1.3:-(0.4));
scene_pts_1484.push([(f64((f64(scene_cx_1480) + f64((f64(scene_ca_1476) * f64(scene_r_1488))))) - f64((f64(scene_sa_1478) * f64(scene_off_1490)))),(f64((f64(scene_cy_1482) + f64((f64(scene_sa_1478) * f64(scene_r_1488))))) + f64((f64(scene_ca_1476) * f64(scene_off_1490))))]);}}
scene_p_1374.polylineColor(changetype<Array<Array<f64>>>(scene_pts_1484),scene_fn1494,(f64(1.2) - f64(scene_k_1468)));
scene_p_1374.glowLine($get7383($get7384(scene_pts_1484,0.0),0.0),$get7385($get7386(scene_pts_1484,0.0),1.0),$get7387($get7388(scene_pts_1484,3.0),0.0),$get7389($get7390(scene_pts_1484,3.0),1.0),3.0,$get7391(scene_C_1378,4.0),(f64(0.3) * f64(((f64(1.0) - f64(scene_k_1468))))));}}}}}
let scene_st_1497:f64=scene_since_1242(scene_t_1375,scene_LUB_1218);
{let scene_i_1499:f64=0.0;for(;(scene_i_1499 < f64(10.0));scene_i_1499++){let scene_life_1501:f64=(f64(0.5) + f64((f64(0.5) * f64(rand(scene_i_1499,11.0)))));let scene_age_1503:f64=(f64(scene_st_1497) - f64((f64(0.02) * f64(rand(scene_i_1499,12.0)))));
if(($logical7392=(scene_age_1503 < f64(0.0)),$logical7392?true:(scene_age_1503 > f64(scene_life_1501))))continue;
let scene_x_1505:f64=(f64((f64(((f64(rand(scene_i_1499,13.0)) - f64(0.5)))) * f64(30.0))) + f64((f64((f64(sin((f64((f64(scene_age_1503) * f64(9.0))) + f64(scene_i_1499)))) * f64(1.5))) * f64(scene_age_1503))));let scene_y_1507:f64=(f64(-(1.0)) + f64(shared_travel_923(-(((f64(40.0) + f64((f64(50.0) * f64(rand(scene_i_1499,14.0))))))),-(20.0),1.6,scene_age_1503)));
shared_ember_835(scene_p_1374,scene_x_1505,scene_y_1507,(f64(scene_age_1503) / f64(scene_life_1501)),[$get7393(scene_Hh_1380,3.0),$get7394(scene_Hh_1380,2.0),$get7395(scene_Hh_1380,1.0)],(f64(scene_age_1503) + f64(scene_i_1499)));}}
{let scene_i_1509:f64=0.0;for(;(scene_i_1509 < f64(12.0));scene_i_1509++){let scene_vx_1511:f64=(f64(((f64(rand(scene_i_1509,21.0)) - f64(0.5)))) * f64(90.0));let scene_vy_1513:f64=-(((f64(40.0) + f64((f64(70.0) * f64(rand(scene_i_1509,22.0)))))));let scene_tt_1515:f64=scene_st_1497;
let scene_x_1517:f64=(f64((f64(((f64(rand(scene_i_1509,23.0)) - f64(0.5)))) * f64(18.0))) + f64((f64(scene_vx_1511) * f64(scene_tt_1515))));let scene_y_1519:f64=(f64((f64(-(1.0)) + f64((f64(scene_vy_1513) * f64(scene_tt_1515))))) + f64((f64((f64((f64(0.5) * f64(scene_G_1222))) * f64(scene_tt_1515))) * f64(scene_tt_1515))));
if(($logical7396=(scene_tt_1515 > f64(0.6)),$logical7396?true:(scene_y_1519 > f64(0.0))))continue;
scene_p_1374.px(scene_x_1517,scene_y_1519,(truth((f64(scene_i_1509) % f64(3.0)))?$get7397(scene_C_1378,2.0):4285161074.0));}}
scene_p_1374.glow(0.0,(f64(scene_a_1382.y) + f64(10.0)),26.0,$get7398(scene_C_1378,4.0),(f64(0.12) + f64((f64(0.4) * f64(scene_b_1386)))));
scene_p_1374.glow(0.0,(f64(scene_a_1382.y) + f64(22.0)),34.0,$get7399(scene_C_1378,3.0),(f64(0.08) + f64((f64(0.18) * f64(scene_b_1386)))));}
function scene_fn1494(scene_u_1495:f64=NaN):f64{return (((scene_u_1495 > f64(0.66))?$get7400(scene_C_1378,7.0):((scene_u_1495 > f64(0.33))?$get7401(scene_C_1378,5.0):$get7402(scene_C_1378,4.0))));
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
let support_PF_612:Record2090=$object7403(1.0,2.0,4.0);
let support_B_614:Record2102=$object7404(0.0,1.0,2.0);
let shared_SHAPES_847:Map<MaskBits,Record3695|null>=new Map<MaskBits,Record3695|null>();
let shared_colorAt_912:((a0:MaskActor,a1:f64,a2:f64)=>f64)=shared_fn918;
let shared_travel_923:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=shared_fn930;
let shared_EYES_1033:Map<MaskBits,Array<Record4202>|null>=new Map<MaskBits,Array<Record4202>|null>();
let scene_D_1216:f64=1.2;let scene_LUB_1218:f64=0.05;let scene_DUB_1220:f64=0.29;let scene_G_1222:f64=760.0;
let scene_pulse_1224:((a0:f64,a1:f64,a2:f64)=>f64)=scene_fn1230;
let scene_beat_1235:((a0:f64)=>f64)=scene_fn1239;
let scene_since_1242:((a0:f64,a1:f64)=>f64)=scene_fn1247;
let scene_shaking_1251:((a0:f64)=>bool)=scene_fn1255;
let scene_MARK_1258:Array<((a0:f64,a1:f64)=>string)|null>=[shared_bitmap_site0_843(["..#.#..","..#.#..","##...##",".......","##...##","..#.#..","..#.#.."]),shared_bitmap_site1_845(["...#.#...","...#.#...","..##.##..","###...###",".........","###...###","..##.##..","...#.#...","...#.#..."])];
let scene_CRACKS_1260:Map<f64,Array<Array<Array<f64>|null>>|null>=new Map<f64,Array<Array<Array<f64>|null>>|null>();
function $array7158(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object7159():Record470{const r=new Record470();return r;}
function $get7161(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7162(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7164(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7168(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push7169(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object7170():Record511{const r=new Record511();return r;}
function $get7172(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7174(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object7176(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object7179(a0:f64):Record2013{const r=new Record2013();r.v_length=a0;return r;}
function $from7181(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array7183(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7184(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7185(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7187(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7188(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7189(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7190(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7191(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7192():Record2933{const r=new Record2933();return r;}
function $array7193(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7200(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7202(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7218(a0:f64,a1:f64,a2:((a0:f64,a1:f64)=>bool),a3:Array<Array<f64>>,a4:Array<Array<f64>>,a5:Array<Array<f64>>,a6:Array<Array<f64>>,a7:Array<f64>,a8:Array<Array<f64>|null>):Record3695|null{const r=new Record3695();r.v_w=a0;r.v_h=a1;r.v_on=a2;r.v_body=a3;r.v_up=a4;r.v_side=a5;r.v_outline=a6;r.v_top=a7;r.v_rows=a8;return r;}
function $get7223(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7225(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7226(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7228(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7229(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7230(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7231(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7232(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get7236(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $key7237(a:Record991|null,k:string):f64{return NaN;}
function $key7238(a:Record991|null,k:string):f64{return NaN;}
function $key7240(a:Record991|null,k:string):f64{return NaN;}
function $get7242(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7244(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7245(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7246(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7251(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7252(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Record4202)):Array<Record4202>|null{const out=new Array<Record4202>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array7273(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array7274(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $variadic7276(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic7277(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $variadic7278(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic7279(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $object7275(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>>):Record4202{const r=new Record4202();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;return r;}
function $array7288(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $get7292(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7293(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $spread7294(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $spread7295(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $object7301(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>>,a5:f64):Record4202{const r=new Record4202();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;r.v_skin=a5;return r;}
function $get7308(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7309(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7310(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7311(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7313(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7314(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7315(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get7319(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get7320(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get7324(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get7327(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $cycle7337(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get7340(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7342(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7344(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7345(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7346(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7347(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7348(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7349(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7350(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7356(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7364(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7365(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7367(a:Array<((a0:f64,a1:f64)=>string)|null>,i:f64):((a0:f64,a1:f64)=>string)|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7372(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7383(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7384(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7385(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7386(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7387(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7388(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7389(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7390(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get7391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7395(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7397(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7398(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7399(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7400(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7401(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7402(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7403(a0:f64,a1:f64,a2:f64):Record2090{const r=new Record2090();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object7404(a0:f64,a1:f64,a2:f64):Record2102{const r=new Record2102();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object7406(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2147|null,a12:f64,a13:f64):Record2147|null{const r=new Record2147();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get7408(a:Array<Record2147|null>,i:f64):Record2147|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array7415(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7417(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7418(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7420(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7422():Record2112{const r=new Record2112();return r;}

export function drawNative(time:f64):void{const o=new Record1520();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_heat=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_steam=PARAM[28];o.v_seed=PARAM[1];scene_drawBack_1212(canvas,time%1.2,o);scene_draw_1214(canvas,time%1.2,o);}
