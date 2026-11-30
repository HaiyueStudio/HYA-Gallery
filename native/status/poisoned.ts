// Native port of status/poisoned; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1830{v_length:f64=NaN;}
class Record2750{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3512{v_w:f64=NaN;v_h:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_body:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_up:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_side:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:Array<f64>=changetype<Array<f64>>(0);v_rows:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);}
class Record3617{v_x0:f64=NaN;v_x1:f64=NaN;v_y0:f64=NaN;v_y1:f64=NaN;v_px:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_skin:f64=NaN;}
class Record4632{v_veins:Array<Array<Array<f64>>>=changetype<Array<Array<Array<f64>>>>(0);v_wound:Array<f64>=changetype<Array<f64>>(0);v_blisters:Array<Array<Record4500>|null>=changetype<Array<Array<Record4500>|null>>(0);v_sweat:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);}
class Record4500{v_x:f64=NaN;v_y:f64=NaN;v_r:f64=NaN;}
class Record1340{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_veins:f64=NaN;v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1964|null>=changetype<Array<Record1964|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1929=$object6367()){(this.v_list = []);
(this.v_ground = ($nullish6368=support_opts_622.v_ground,($nullish6368==null?(support_fn625):$nullish6368)));}
add(support_b_632:Record1964|null=null):void{let support_life_634:f64=($nullish6350=support_b_632!.v_life,(isNaN($nullish6350)?1.0:$nullish6350));
this.v_list.push($object6351(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1964|null=$get6353(this.v_list,support_i_646);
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
if(($logical6355=($logical6354=(support_b_648!.v_g <= f64(0.0)),$logical6354?true:(support_b_648!.v_y < f64(support_floor_650))),$logical6355?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical6356=(support_b_648!.v_bounce > f64(0.0)),$logical6356?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items6357=this.v_list;for(let $i6358:i32=0;$i6358<$items6357.length;$i6358++){let support_b_660:Record1964|null=$items6357[$i6358];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array6360(((($nullish6361=support_b_660!.v_ramp,($nullish6361==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6361))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get6362(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get6363(support_R_670,(f64(support_n_672) - f64(1.0))):$get6364(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get6365(support_R_670,(f64(support_n_672) - f64(3.0))):$get6366(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1907{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1919{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1964{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1929{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6132:bool=false;
let $logical6141:f64=NaN;
let $logical6142:f64=NaN;
let $logical6161:bool=false;
let $nullish6169:f64=NaN;
let $nullish6170:f64=NaN;
let $logical6171:bool=false;
let $logical6172:bool=false;
let $logical6173:bool=false;
let $logical6174:bool=false;
let $logical6176:bool=false;
let $logical6178:bool=false;
let $logical6179:bool=false;
let $logical6181:bool=false;
let $logical6188:bool=false;
let $logical6189:bool=false;
let $logical6190:bool=false;
let $logical6191:f64=NaN;
let $logical6195:bool=false;
let $logical6196:bool=false;
let $logical6197:bool=false;
let $logical6199:bool=false;
let $logical6208:bool=false;
let $logical6217:bool=false;
let $logical6218:bool=false;
let $logical6219:bool=false;
let $logical6222:bool=false;
let $logical6236:f64=NaN;
let $logical6237:bool=false;
let $logical6239:bool=false;
let $nullish6240:f64=NaN;
let $logical6246:f64=NaN;
let $logical6247:bool=false;
let $logical6252:bool=false;
let $logical6253:bool=false;
let $logical6254:bool=false;
let $logical6255:bool=false;
let $logical6256:bool=false;
let $logical6257:bool=false;
let $logical6262:bool=false;
let $logical6283:bool=false;
let $logical6284:bool=false;
let $logical6287:bool=false;
let $logical6288:bool=false;
let $logical6295:bool=false;
let $logical6296:bool=false;
let $logical6297:bool=false;
let $logical6299:bool=false;
let $logical6300:bool=false;
let $logical6301:bool=false;
let $logical6311:bool=false;
let $nullish6350:f64=NaN;
let $logical6354:bool=false;
let $logical6355:bool=false;
let $logical6356:bool=false;
let $nullish6359:Array<f64>=changetype<Array<f64>>(0);
let $nullish6361:Array<f64>=changetype<Array<f64>>(0);
let $nullish6368:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_off_1237:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_a_1229:MaskActor=changetype<MaskActor>(0);
let scene_P_1227:Array<f64>=changetype<Array<f64>>(0);
let scene_t_1224:f64=NaN;
let scene_p_1223:Writer=changetype<Writer>(0);
let scene_ph_1199:f64=NaN;
let scene_P_1197:Array<f64>=changetype<Array<f64>>(0);
let scene_w_1182:f64=NaN;
let scene_ph_1178:f64=NaN;
let scene_lean_1176:f64=NaN;
let scene_H_1174:f64=NaN;
let scene_side_1155:f64=NaN;
let scene_pick_1121:((a0:Array<Array<f64>|null>)=>Array<f64>|null)=changetype<((a0:Array<Array<f64>|null>)=>Array<f64>|null)>(0);
let scene_lum_1102:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_walk_1081:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>void)>(0);
let scene_veins_1079:Array<Array<Array<f64>>>=changetype<Array<Array<Array<f64>>>>(0);
let scene_r_1073:f64=NaN;
let scene_l_1071:f64=NaN;
let scene_R_1068:Rng=changetype<Rng>(0);
let scene_H_1064:f64=NaN;
let scene_S_1062:Record3512|null=null;
let scene_a_1057:MaskActor=changetype<MaskActor>(0);
let shared_dy_1005:f64=NaN;
let shared_dx_1003:f64=NaN;
let shared_y_1000:f64=NaN;
let shared_x_998:f64=NaN;
let shared_col_934:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_S_930:Record3512|null=null;
let shared_a_918:MaskActor=changetype<MaskActor>(0);
let shared_data_853:Uint8Array=changetype<Uint8Array>(0);
let shared_h_851:f64=NaN;
let shared_w_849:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical6132=(numbers_t_412 <= f64(numbers_t0_413)),$logical6132?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6133((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object6134()):Array<Array<f64>|null>{const $bind6135:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind6135.v_jag)?0.22:$bind6135.v_jag);let shape_depth_482:f64=(isNaN($bind6135.v_depth)?5.0:$bind6135.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get6136(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind6138:Array<f64>|null=$get6137(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind6138![0];let shape_ay_495:f64=$bind6138![1];const $bind6140:Array<f64>|null=$get6139(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind6140![0];let shape_by_500:f64=$bind6140![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push6144(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical6141=shape_L_506,truth($logical6141)?$logical6141:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical6142=shape_L_506,truth($logical6142)?$logical6142:1.0)))))) * f64(shape_off_508))))],$get6143(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object6145()):Array<Array<Array<f64>|null>>{const $bind6146:Record511=$arg2;let shape_count_518:f64=(isNaN($bind6146.v_count)?3.0:$bind6146.v_count);let shape_len_520:f64=(isNaN($bind6146.v_len)?20.0:$bind6146.v_len);let shape_jag_522:f64=(isNaN($bind6146.v_jag)?0.3:$bind6146.v_jag);let shape_spread_524:f64=(isNaN($bind6146.v_spread)?0.9:$bind6146.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind6148:Array<f64>|null=$get6147(shape_path_516,shape_i_530);let shape_x_533:f64=$bind6148![0];let shape_y_535:f64=$bind6148![1];const $bind6150:Array<f64>|null=$get6149(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind6150![0];let shape_py_540:f64=$bind6150![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object6151(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from6156(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array6158((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get6159(support_R_704,(f64(support_n_706) - f64(2.0))):$get6160(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical6161=(support_r_736 <= f64(0.0)),$logical6161?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array6162((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get6163(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get6164(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get6165(support_R_747,(f64(support_n_749) - f64(3.0))):$get6166(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2750=$object6167()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array6168((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish6169=support_opts_783.v_a,(isNaN($nullish6169)?1.0:$nullish6169));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish6170=support_opts_783.v_glint,(isNaN($nullish6170)?-(1.0):$nullish6170));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical6174=($logical6172=($logical6171=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical6171?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical6172?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical6174?true:(($logical6173=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical6173?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get6175(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical6176=(support_glint_802 >= f64(0.0)),$logical6176?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get6177(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical6179=($logical6178=(support_u_813 >= f64(0.0)),$logical6178?(support_u_813 <= f64(1.0)):false),$logical6179?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shape_833(shared_a_842:MaskActor=changetype<MaskActor>(0)):Record3512|null{let shared_m_844:MaskBits=shared_a_842.mask;
let shared_s_846:Record3512|null=(shared_SHAPES_837.has(shared_m_844)?shared_SHAPES_837.get(shared_m_844):null);
if((shared_s_846!=null))return shared_s_846;
const $bind6180:MaskBits=shared_m_844;shared_w_849=$bind6180.w;shared_h_851=$bind6180.h;shared_data_853=$bind6180.data;let shared_on_855:((a0:f64,a1:f64)=>bool)=shared_fn860;
let shared_body_864:Array<Array<f64>|null>=[];let shared_up_866:Array<Array<f64>>=[];let shared_side_868:Array<Array<f64>>=[];let shared_outline_870:Array<Array<f64>>=[];let shared_top_872:Array<f64>=[];let shared_rows_874:Array<Array<f64>|null>=[];
{let shared_x_876:f64=0.0;for(;(shared_x_876 < f64(shared_w_849));shared_x_876++){let shared_y_878:f64=0.0;
while(($logical6181=(shared_y_878 < f64(shared_h_851)),$logical6181?!(shared_on_855(shared_x_876,shared_y_878)):false))shared_y_878++;
shared_top_872.push(((shared_y_878 < f64(shared_h_851))?shared_y_878:-(1.0)));}}
{let shared_y_880:f64=0.0;for(;(shared_y_880 < f64(shared_h_851));shared_y_880++){let shared_l_882:f64=-(1.0);let shared_r_884:f64=-(1.0);
{let shared_x_886:f64=0.0;for(;(shared_x_886 < f64(shared_w_849));shared_x_886++){if(!(shared_on_855(shared_x_886,shared_y_880)))continue;
if((shared_l_882 < f64(0.0)))(shared_l_882 = shared_x_886);
(shared_r_884 = shared_x_886);
shared_body_864.push([shared_x_886,shared_y_880]);
if(!(shared_on_855(shared_x_886,(f64(shared_y_880) - f64(1.0)))))shared_up_866.push([shared_x_886,shared_y_880]);
if(!(shared_on_855((f64(shared_x_886) - f64(1.0)),shared_y_880)))shared_side_868.push([shared_x_886,shared_y_880,-(1.0)]);
if(!(shared_on_855((f64(shared_x_886) + f64(1.0)),shared_y_880)))shared_side_868.push([shared_x_886,shared_y_880,1.0]);}}
shared_rows_874.push([shared_l_882,shared_r_884]);}}
{let shared_y_888:f64=-(1.0);for(;(shared_y_888 <= f64(shared_h_851));shared_y_888++){let shared_x_890:f64=-(1.0);for(;(shared_x_890 <= f64(shared_w_849));shared_x_890++){if(shared_on_855(shared_x_890,shared_y_888))continue;
let shared_nx_892:f64=0.0;let shared_ny_894:f64=0.0;
{let shared_dy_896:f64=-(1.0);for(;(shared_dy_896 <= f64(1.0));shared_dy_896++){let shared_dx_898:f64=-(1.0);for(;(shared_dx_898 <= f64(1.0));shared_dx_898++)if(shared_on_855((f64(shared_x_890) + f64(shared_dx_898)),(f64(shared_y_888) + f64(shared_dy_896))))(((shared_nx_892 -= shared_dx_898)) , ((shared_ny_894 -= shared_dy_896)));}}
if(($logical6190=($logical6189=($logical6188=shared_on_855((f64(shared_x_890) - f64(1.0)),shared_y_888),$logical6188?true:shared_on_855((f64(shared_x_890) + f64(1.0)),shared_y_888)),$logical6189?true:shared_on_855(shared_x_890,(f64(shared_y_888) - f64(1.0)))),$logical6190?true:shared_on_855(shared_x_890,(f64(shared_y_888) + f64(1.0))))){let shared_l_900:f64=($logical6191=hypot(shared_nx_892,shared_ny_894),truth($logical6191)?$logical6191:1.0);
shared_outline_870.push([shared_x_890,shared_y_888,(f64(shared_nx_892) / f64(shared_l_900)),(f64(shared_ny_894) / f64(shared_l_900))]);}}}}
(shared_s_846 = $object6193(shared_w_849,shared_h_851,shared_on_855,shared_body_864,shared_up_866,shared_side_868,shared_outline_870,shared_top_872,shared_rows_874));
shared_SHAPES_837.set(shared_m_844,shared_s_846);
return shared_s_846;
return null;}
function shared_fn860(shared_x_861:f64=NaN,shared_y_862:f64=NaN):bool{return ($logical6199=($logical6197=($logical6196=($logical6195=(shared_x_861 >= f64(0.0)),$logical6195?(shared_y_862 >= f64(0.0)):false),$logical6196?(shared_x_861 < f64(shared_w_849)):false),$logical6197?(shared_y_862 < f64(shared_h_851)):false),$logical6199?($get6198(shared_data_853,(f64((f64(shared_y_862) * f64(shared_w_849))) + f64(shared_x_861))) > f64(0.0)):false);
return false;}
function shared_fn908(shared_a_909:MaskActor=changetype<MaskActor>(0),shared_x_910:f64=NaN,shared_y_911:f64=NaN):f64{return (((shared_a_909.pixels!=null)?$get6200(shared_a_909.pixels,(f64((f64(shared_y_911) * f64(shared_a_909.mask.w))) + f64(shared_x_910))):(truth($get6201(shared_a_909.mask.data,(f64((f64(shared_y_911) * f64(shared_a_909.mask.w))) + f64(shared_x_910))))?4285229931.0:0.0)));
return NaN;}
function shared_eyes_835($arg0:MaskActor=changetype<MaskActor>(0)):Array<Record3617>|null{shared_a_918=$arg0;let shared_list_920:Array<Record3617>|null=(shared_EYES_913.has(shared_a_918.mask)?shared_EYES_913.get(shared_a_918.mask):null);
if((shared_list_920!=null))return shared_list_920;
if((shared_a_918.eyes!=null)){(shared_list_920 = $array6202((shared_a_918.eyes)!,shared_fn924));
shared_EYES_913.set(shared_a_918.mask,shared_list_920);
return shared_list_920;}
shared_S_930=shared_shape_833(shared_a_918);let shared_W_932:f64=shared_S_930!.v_w;shared_col_934=shared_fn939;
let shared_dark_943:((a0:f64,a1:f64)=>bool)=shared_fn948;
let shared_seen_952:Set<f64>=new Set<f64>();
(shared_list_920 = []);
{const $items6204=shared_S_930!.v_body;for(let $i6205:i32=0;$i6205<$items6204.length;$i6205++){const $bind6206:Array<f64>|null=$items6204[$i6205];let shared_x0_955:f64=$bind6206![0];let shared_y0_957:f64=$bind6206![1];{if(($logical6208=shared_seen_952.has((f64((f64(shared_y0_957) * f64(shared_W_932))) + f64(shared_x0_955))),$logical6208?true:!(shared_dark_943(shared_x0_955,shared_y0_957))))continue;
let shared_px_959:Array<Array<f64>>=[];let shared_q_961:Array<Array<f64>>=[[shared_x0_955,shared_y0_957]];
shared_seen_952.add((f64((f64(shared_y0_957) * f64(shared_W_932))) + f64(shared_x0_955)));
while(truth(shared_q_961.length)){const $bind6211:Array<f64>=shared_q_961.pop();let shared_x_964:f64=$bind6211[0];let shared_y_966:f64=$bind6211[1];
shared_px_959.push([shared_x_964,shared_y_966]);
{const $items6213=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i6214:i32=0;$i6214<$items6213.length;$i6214++){const $bind6215:Array<f64>=$items6213[$i6214];let shared_dx_969:f64=$bind6215[0];let shared_dy_971:f64=$bind6215[1];{let shared_nx_973:f64=(f64(shared_x_964) + f64(shared_dx_969));let shared_ny_975:f64=(f64(shared_y_966) + f64(shared_dy_971));let shared_k_977:f64=(f64((f64(shared_ny_975) * f64(shared_W_932))) + f64(shared_nx_973));
if(($logical6219=shared_seen_952.has(shared_k_977),$logical6219?true:!((($logical6218=shared_dark_943(shared_nx_973,shared_ny_975),$logical6218?true:(($logical6217=shared_S_930!.v_on(shared_nx_973,shared_ny_975),$logical6217?(luma(shared_col_934(shared_nx_973,shared_ny_975)) > f64(0.95)):false)))))))continue;
shared_seen_952.add(shared_k_977);
shared_q_961.push([shared_nx_973,shared_ny_975]);}}}}
if(($logical6222=(shared_px_959.length < f64(2.0)),$logical6222?true:(shared_px_959.length > f64(14.0))))continue;
let shared_xs_979:Array<f64>=$array6223((shared_px_959)!,shared_fn983);let shared_ys_986:Array<f64>=$array6224((shared_px_959)!,shared_fn990);let shared_counts_993:Map<f64,f64>=new Map<f64,f64>();
let shared_e_995:Record3617=$object6225($variadic6226(shared_xs_979),$variadic6227(shared_xs_979),$variadic6228(shared_ys_986),$variadic6229(shared_ys_986),shared_px_959);
{const $items6230=shared_px_959;for(let $i6231:i32=0;$i6231<$items6230.length;$i6231++){const $bind6232:Array<f64>=$items6230[$i6231];shared_x_998=$bind6232[0];shared_y_1000=$bind6232[1];{const $items6233=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)],[2.0,0.0],[-(2.0),0.0]];for(let $i6234:i32=0;$i6234<$items6233.length;$i6234++){const $bind6235:Array<f64>=$items6233[$i6234];shared_dx_1003=$bind6235[0];shared_dy_1005=$bind6235[1];{let shared_c_1007:f64=shared_col_934((f64(shared_x_998) + f64(shared_dx_1003)),(f64(shared_y_1000) + f64(shared_dy_1005)));let shared_l_1009:f64=luma(shared_c_1007);
if(($logical6239=($logical6237=($logical6236=shared_c_1007,truth($logical6236)?(shared_l_1009 > f64(0.5)):false),$logical6237?(shared_l_1009 < f64(0.95)):false),$logical6239?!($array6238((shared_px_959)!,shared_fn1013)):false))shared_counts_993.set(shared_c_1007,(f64((($nullish6240=(shared_counts_993.has(shared_c_1007)?shared_counts_993.get(shared_c_1007):NaN),(isNaN($nullish6240)?0.0:$nullish6240)))) + f64(1.0)));}}}}}
(shared_e_995.v_skin = $get6242($get6243(stableSort<Array<f64>|null>((($spread6245(shared_counts_993))!),shared_fn1019),0.0),0.0));
if(($logical6247=($logical6246=shared_e_995.v_skin,truth($logical6246)?((f64(shared_e_995.v_x1) - f64(shared_e_995.v_x0)) <= f64(4.0)):false),$logical6247?((f64(shared_e_995.v_y1) - f64(shared_e_995.v_y0)) <= f64(5.0)):false))shared_list_920!.push(shared_e_995);}}}
stableSort<Record3617>(((shared_list_920)!),shared_fn1026);
if((shared_list_920!.length > f64(2.0)))(shared_list_920 = []);
shared_EYES_913.set(shared_a_918.mask,shared_list_920);
return shared_list_920;
return null;}
function shared_fn924($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Record3617{const $bind6250:Array<f64>=$arg0;let shared_x_926:f64=$bind6250[0];let shared_y_928:f64=$bind6250[1];return ($object6251(shared_x_926,shared_x_926,shared_y_928,(f64(shared_y_928) + f64(1.0)),[[shared_x_926,shared_y_928],[shared_x_926,(f64(shared_y_928) + f64(1.0))]],shared_colorAt_902(shared_a_918,shared_x_926,shared_y_928)));
return changetype<Record3617>(0);}
function shared_fn939(shared_x_940:f64=NaN,shared_y_941:f64=NaN):f64{return ((shared_S_930!.v_on(shared_x_940,shared_y_941)?shared_colorAt_902(shared_a_918,shared_x_940,shared_y_941):0.0));
return NaN;}
function shared_fn948(shared_x_949:f64=NaN,shared_y_950:f64=NaN):bool{return ($logical6257=($logical6256=($logical6255=($logical6254=($logical6253=($logical6252=shared_S_930!.v_on(shared_x_949,shared_y_950),$logical6252?(shared_y_950 < f64((f64(shared_S_930!.v_h) * f64(0.4)))):false),$logical6253?(luma(shared_col_934(shared_x_949,shared_y_950)) < f64(0.15)):false),$logical6254?shared_S_930!.v_on((f64(shared_x_949) - f64(1.0)),shared_y_950):false),$logical6255?shared_S_930!.v_on((f64(shared_x_949) + f64(1.0)),shared_y_950):false),$logical6256?shared_S_930!.v_on(shared_x_949,(f64(shared_y_950) - f64(1.0))):false),$logical6257?shared_S_930!.v_on(shared_x_949,(f64(shared_y_950) + f64(1.0))):false);
return false;}
function shared_fn983(shared_p_984:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return $get6258(shared_p_984,0.0);
return NaN;}
function shared_fn990(shared_p_991:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return $get6259(shared_p_991,1.0);
return NaN;}
function shared_fn1013(shared_p_1014:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{return ($logical6262=($get6260(shared_p_1014,0.0) == (f64(shared_x_998) + f64(shared_dx_1003))),$logical6262?($get6261(shared_p_1014,1.0) == (f64(shared_y_1000) + f64(shared_dy_1005))):false);
return false;}
function shared_fn1019(shared_p_1020:Array<f64>|null=null,shared_q_1021:Array<f64>|null=null):f64{return (f64($get6263(shared_q_1021,1.0)) - f64($get6264(shared_p_1020,1.0)));
return NaN;}
function shared_fn1026(shared_p_1027:Record3617=changetype<Record3617>(0),shared_q_1028:Record3617=changetype<Record3617>(0)):f64{return (f64(shared_p_1027.v_x0) - f64(shared_q_1028.v_x0));
return NaN;}
function scene_fn1048(scene_t_1049:f64=NaN):f64{return ((f64(((f64(((f64(scene_t_1049) % f64(scene_TICK_1040)))) + f64(scene_TICK_1040)))) % f64(scene_TICK_1040)));
return NaN;}
function scene_body_1030($arg0:MaskActor=changetype<MaskActor>(0),scene_seed_1058:f64=NaN):Record4632|null{scene_a_1057=$arg0;let scene_m_1060:Map<f64,Record4632|null>|null=(scene_BODIES_1051.has(scene_a_1057.mask)?scene_BODIES_1051.get(scene_a_1057.mask):null);
if(!((scene_m_1060!=null)))scene_BODIES_1051.set(scene_a_1057.mask,((scene_m_1060 = new Map<f64,Record4632|null>())));
if(scene_m_1060!.has(scene_seed_1058))return (scene_m_1060!.has(scene_seed_1058)?scene_m_1060!.get(scene_seed_1058):null);
scene_S_1062=shared_shape_833(scene_a_1057);scene_H_1064=scene_S_1062!.v_h;let scene_W_1066:f64=scene_S_1062!.v_w;scene_R_1068=new Rng((f64((f64(scene_seed_1058) * f64(7.0))) + f64(3.0)));
const $bind6268:Array<f64>|null=$get6267(scene_S_1062!.v_rows,round((f64(scene_H_1064) * f64(0.6))));scene_l_1071=$bind6268![0];scene_r_1073=$bind6268![1];let scene_wx_1075:f64=(f64(scene_r_1073) - f64(1.0));let scene_wy_1077:f64=round((f64(scene_H_1064) * f64(0.6)));
scene_veins_1079=[];
scene_walk_1081=scene_fn1089;
{let scene_i_1100:f64=0.0;for(;(scene_i_1100 < f64(4.0));scene_i_1100++)scene_walk_1081(scene_wx_1075,scene_wy_1077,(f64(Math.PI) + f64((f64(((f64((f64(scene_i_1100) / f64(4.0))) - f64(0.45)))) * f64(2.2)))),11.0,0.0);}
scene_lum_1102=scene_fn1107;
let scene_skin_1111:Array<Array<f64>|null>=$array6269((scene_S_1062!.v_body)!,scene_fn1115);
scene_pick_1121=scene_fn1125;
let scene_blisters_1128:Array<Array<Record4500>|null>=$array6270(([0.0,1.0])!,scene_fn1131);
let scene_E_1149:Array<Record3617>|null=shared_eyes_835(scene_a_1057);let scene_sweat_1151:Array<Array<f64>|null>=[];
{const $items6271=scene_E_1149!;for(let $i6272:i32=0;$i6272<$items6271.length;$i6272++){let scene_e_1153:Record3617=$items6271[$i6272];scene_sweat_1151.push([((scene_e_1153.v_x0 < f64((f64(scene_W_1066) / f64(2.0))))?(f64(scene_e_1153.v_x0) - f64(1.0)):(f64(scene_e_1153.v_x1) + f64(1.0))),(f64(scene_e_1153.v_y0) - f64(1.0))]);}}
{const $items6274=[-(1.0),1.0];for(let $i6275:i32=0;$i6275<$items6274.length;$i6275++){scene_side_1155=$items6274[$i6275];{let scene_hand_1157:Array<Array<f64>|null>=$array6276((scene_S_1062!.v_body)!,scene_fn1161);
if(truth(scene_hand_1157.length))scene_sweat_1151.push($get6277(scene_hand_1157,0.0));}}}
if(!(truth(scene_sweat_1151.length)))scene_sweat_1151.push(scene_pick_1121((truth(scene_skin_1111.length)?scene_skin_1111:scene_S_1062!.v_body)));
let scene_out_1167:Record4632|null=$object6280(scene_veins_1079,[scene_wx_1075,scene_wy_1077],scene_blisters_1128,scene_sweat_1151);
scene_m_1060!.set(scene_seed_1058,scene_out_1167);
return scene_out_1167;
return null;}
function scene_fn1089(scene_x_1090:f64=NaN,scene_y_1091:f64=NaN,scene_ang_1092:f64=NaN,scene_len_1093:f64=NaN,scene_depth_1094:f64=NaN):void{let scene_pts_1096:Array<Array<f64>>=[];
{let scene_s_1098:f64=0.0;for(;(scene_s_1098 < f64(scene_len_1093));scene_s_1098++){(scene_ang_1092 += scene_R_1068.range(-(0.5),0.5));
(scene_x_1090 += cos(scene_ang_1092));
(scene_y_1091 += sin(scene_ang_1092));
if(!(scene_S_1062!.v_on(round(scene_x_1090),round(scene_y_1091))))break;
scene_pts_1096.push([round(scene_x_1090),round(scene_y_1091),(f64(scene_s_1098) / f64(scene_len_1093))]);
if(($logical6284=($logical6283=(scene_depth_1094 < f64(2.0)),$logical6283?(scene_s_1098 > f64(2.0)):false),$logical6284?scene_R_1068.chance(0.16):false))scene_walk_1081(scene_x_1090,scene_y_1091,(f64(scene_ang_1092) + f64((f64(scene_R_1068.sign()) * f64(scene_R_1068.range(0.6,1.1))))),(f64(scene_len_1093) * f64(0.55)),(f64(scene_depth_1094) + f64(1.0)));}}
scene_veins_1079.push(scene_pts_1096);}
function scene_fn1107(scene_x_1108:f64=NaN,scene_y_1109:f64=NaN):f64{return luma(shared_colorAt_902(scene_a_1057,scene_x_1108,scene_y_1109));
return NaN;}
function scene_fn1115($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind6286:Array<f64>|null=$arg0;let scene_x_1117:f64=$bind6286![0];let scene_y_1119:f64=$bind6286![1];return ($logical6288=($logical6287=(scene_lum_1102(scene_x_1117,scene_y_1119) > f64(0.55)),$logical6287?scene_S_1062!.v_on((f64(scene_x_1117) - f64(1.0)),scene_y_1119):false),$logical6288?scene_S_1062!.v_on((f64(scene_x_1117) + f64(1.0)),scene_y_1119):false);
return false;}
function scene_fn1125(scene_list_1126:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):Array<f64>|null{return $get6289(scene_list_1126,Math.floor((f64(scene_R_1068.next()) * f64(scene_list_1126.length))));
return null;}
function scene_fn1131($arg0:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Array<Record4500>|null{return $array6290(([0.0,1.0,2.0])!,scene_fn1134);
return null;}
function scene_fn1134($arg0:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record4500{const $bind6292:Array<f64>|null=scene_pick_1121($array6291((scene_S_1062!.v_body)!,scene_fn1143));let scene_x_1137:f64=$bind6292![0];let scene_y_1139:f64=$bind6292![1];
return $object6293(scene_x_1137,scene_y_1139,scene_R_1068.range(1.1,1.8));
return changetype<Record4500>(0);}
function scene_fn1143($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind6294:Array<f64>|null=$arg0;let scene_x_1145:f64=$bind6294![0];let scene_y_1147:f64=$bind6294![1];return ($logical6297=($logical6296=($logical6295=(scene_y_1147 > f64(4.0)),$logical6295?scene_S_1062!.v_on((f64(scene_x_1145) - f64(1.0)),scene_y_1147):false),$logical6296?scene_S_1062!.v_on((f64(scene_x_1145) + f64(1.0)),scene_y_1147):false),$logical6297?scene_S_1062!.v_on(scene_x_1145,(f64(scene_y_1147) - f64(1.0))):false);
return false;}
function scene_fn1161($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind6298:Array<f64>|null=$arg0;let scene_x_1163:f64=$bind6298![0];let scene_y_1165:f64=$bind6298![1];return ($logical6301=($logical6300=($logical6299=(scene_y_1165 > f64((f64(scene_H_1064) * f64(0.5)))),$logical6299?(scene_y_1165 < f64((f64(scene_H_1064) * f64(0.7)))):false),$logical6300?(((scene_side_1155 < f64(0.0))?(scene_x_1163 <= f64((f64(scene_l_1071) + f64(1.0)))):(scene_x_1163 >= f64((f64(scene_r_1073) - f64(1.0)))))):false),$logical6301?!(scene_S_1062!.v_on(scene_x_1163,(f64(scene_y_1165) + f64(1.0)))):false);
return false;}
function scene_offsets_1032(scene_t_1173:f64=NaN,$arg1:f64=NaN):((a0:f64)=>f64){scene_H_1174=$arg1;scene_lean_1176=(f64(1.3) * f64(sin((f64(((f64(scene_t_1173) / f64(scene_D_1038)))) * f64(TAU)))));scene_ph_1178=scene_since_1044(scene_t_1173);let scene_wob_1180:bool=(scene_ph_1178 < f64(0.12));
scene_w_1182=(scene_wob_1180?sin((f64(((f64(scene_ph_1178) / f64(0.12)))) * f64(Math.PI))):0.0);
return scene_fn1186;
return changetype<((a0:f64)=>f64)>(0);}
function scene_fn1186(scene_my_1187:f64=NaN):f64{return round((f64((f64(scene_lean_1176) * f64(((f64(1.0) - f64((f64(scene_my_1187) / f64(scene_H_1174)))))))) + f64((f64(scene_w_1182) * f64(sin((f64((f64(scene_my_1187) * f64(0.42))) + f64((f64(scene_ph_1178) * f64(40.0))))))))));
return NaN;}
function scene_drawBack_1034(scene_p_1193:Writer=changetype<Writer>(0),scene_t_1194:f64=NaN,scene_o_1195:Record1340=changetype<Record1340>(0)):void{scene_P_1197=fit(scene_o_1195.v_palette,8.0);scene_ph_1199=scene_since_1044(scene_t_1194);
let scene_k_1201:f64=(f64(scene_ph_1199) / f64(0.55));
if((scene_k_1201 < f64(1.0)))support_band_606(scene_p_1193,0.0,0.0,(f64(5.0) + f64((f64(22.0) * f64(Math.sqrt(scene_k_1201))))),0.18,Math.max(1.0,(f64(2.5) * f64(((f64(1.0) - f64(scene_k_1201)))))),(f64(1.0) - f64(scene_k_1201)),[$get6302(scene_P_1197,3.0),$get6303(scene_P_1197,4.0),$get6304(scene_P_1197,5.0),$get6305(scene_P_1197,6.0)],scene_fn1205);
scene_p_1193.shade(-(28.0),-(3.0),28.0,6.0,scene_fn1212);}
function scene_fn1205(scene_g_1206:f64=NaN):bool{return (sin(scene_g_1206) < f64(0.0));
return false;}
function scene_fn1212(scene_x_1213:f64=NaN,scene_y_1214:f64=NaN,scene_out_1215:PaintValue=changetype<PaintValue>(0)):f64{let scene_d_1217:f64=hypot((f64(scene_x_1213) / f64(24.0)),(f64(((f64(scene_y_1214) - f64(0.5)))) / f64(4.0)));
if((scene_d_1217 < f64(1.0)))(((scene_out_1215.l = $get6306(scene_P_1197,4.0))) , ((scene_out_1215.k = (f64((f64(((f64(0.14) + f64((f64(0.2) * f64(exp((f64(-(scene_ph_1199)) / f64(0.2))))))))) * f64(((f64(1.0) - f64(scene_d_1217)))))) * f64(((f64(1.0) - f64(scene_d_1217))))))));
return NaN;}
function scene_draw_1036($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,scene_o_1225:Record1340=changetype<Record1340>(0)):void{scene_p_1223=$arg0;scene_t_1224=$arg1;scene_P_1227=fit(scene_o_1225.v_palette,8.0);scene_a_1229=scene_o_1225.v_actor;let scene_S_1231:Record3512|null=shared_shape_833(scene_a_1229);let scene_H_1233:f64=scene_S_1231!.v_h;let scene_B_1235:Record4632|null=scene_body_1030(scene_a_1229,scene_o_1225.v_seed);scene_off_1237=scene_offsets_1032(scene_t_1224,scene_H_1233);let scene_ph_1239:f64=scene_since_1044(scene_t_1224);let scene_tick_1241:f64=(f64(Math.floor((f64(scene_t_1224) / f64(scene_TICK_1040)))) % f64(2.0));
let scene_vein_1243:f64=hex(scene_o_1225.v_veins);
{const $items6307=scene_S_1231!.v_body;for(let $i6308:i32=0;$i6308<$items6307.length;$i6308++){const $bind6309:Array<f64>|null=$items6307[$i6308];let scene_mx_1246:f64=$bind6309![0];let scene_my_1248:f64=$bind6309![1];{let scene_c_1250:f64=shared_colorAt_902(scene_a_1229,scene_mx_1246,scene_my_1248);let scene_l_1252:f64=luma(scene_c_1250);let scene_wave_1254:f64=(f64(0.5) + f64((f64(0.5) * f64(sin((f64(TAU) * f64(((f64((f64(((f64(scene_my_1248) / f64(scene_H_1233)))) * f64(1.6))) + f64((f64(((f64(scene_t_1224) / f64(scene_D_1038)))) * f64(2.0))))))))))));
let scene_sick_1256:f64=$get6310(scene_P_1227,clamp((f64(1.0) + f64(round((f64(scene_l_1252) * f64(6.2))))),1.0,7.0));let scene_k_1258:f64=(f64(0.22) + f64((f64((f64(0.4) * f64(scene_wave_1254))) * f64(scene_wave_1254))));
scene_p_1223.px((f64((f64(scene_a_1229.x) + f64(scene_mx_1246))) + f64(scene_off_1237(scene_my_1248))),(f64(scene_a_1229.y) + f64(scene_my_1248)),mix(scene_c_1250,(($logical6311=(scene_wave_1254 > f64(0.85)),$logical6311?(scene_l_1252 > f64(0.4)):false)?mix(scene_sick_1256,$get6312(scene_P_1227,6.0),0.3):scene_sick_1256),scene_k_1258));}}}
let scene_grow_1260:f64=(f64((f64(smooth(0.0,(f64(scene_D_1038) * f64(0.55)),scene_t_1224)) * f64(((f64(1.0) - f64(smooth((f64(scene_D_1038) * f64(0.62)),scene_D_1038,scene_t_1224))))))) * f64(1.15));
{const $items6313=scene_B_1235!.v_veins;for(let $i6314:i32=0;$i6314<$items6313.length;$i6314++){let scene_pts_1262:Array<Array<f64>>=$items6313[$i6314];{const $items6315=scene_pts_1262;for(let $i6316:i32=0;$i6316<$items6315.length;$i6316++){const $bind6317:Array<f64>=$items6315[$i6316];let scene_x_1265:f64=$bind6317[0];let scene_y_1267:f64=$bind6317[1];let scene_u_1269:f64=$bind6317[2];if((scene_u_1269 < f64(scene_grow_1260)))scene_p_1223.px((f64((f64(scene_a_1229.x) + f64(scene_x_1265))) + f64(scene_off_1237(scene_y_1267))),(f64(scene_a_1229.y) + f64(scene_y_1267)),((scene_u_1269 > f64((f64(scene_grow_1260) - f64(0.12))))?$get6318(scene_P_1227,2.0):scene_vein_1243));}}}}
const $bind6319:Array<f64>=scene_B_1235!.v_wound;let scene_wx_1272:f64=$bind6319[0];let scene_wy_1274:f64=$bind6319[1];
scene_p_1223.px((f64((f64(scene_a_1229.x) + f64(scene_wx_1272))) + f64(scene_off_1237(scene_wy_1274))),(f64(scene_a_1229.y) + f64(scene_wy_1274)),$get6320(scene_P_1227,6.0));
scene_p_1223.px((f64((f64((f64(scene_a_1229.x) + f64(scene_wx_1272))) + f64(scene_off_1237(scene_wy_1274)))) - f64(1.0)),(f64(scene_a_1229.y) + f64(scene_wy_1274)),$get6321(scene_P_1227,3.0));
scene_p_1223.glow((f64(scene_a_1229.x) + f64(scene_wx_1272)),(f64(scene_a_1229.y) + f64(scene_wy_1274)),6.0,$get6322(scene_P_1227,5.0),0.3);
{const $items6323=$get6325(scene_B_1235!.v_blisters,scene_tick_1241)!;for(let $i6324:i32=0;$i6324<$items6323.length;$i6324++){let scene_bl_1276:Record4500=$items6323[$i6324];{let scene_x_1278:f64=(f64((f64(scene_a_1229.x) + f64(scene_bl_1276.v_x))) + f64(scene_off_1237(scene_bl_1276.v_y)));let scene_y_1280:f64=(f64(scene_a_1229.y) + f64(scene_bl_1276.v_y));let scene_grow2_1282:f64=clamp((f64(scene_ph_1239) / f64(0.16)));let scene_pop_1284:bool=(scene_ph_1239 > f64(0.38));
if(!(scene_pop_1284)){let scene_r_1286:f64=(f64(scene_bl_1276.v_r) * f64(scene_grow2_1282));
scene_p_1223.circle(scene_x_1278,scene_y_1280,(f64(scene_r_1286) + f64(0.6)),$get6326(scene_P_1227,3.0));
scene_p_1223.circle((f64(scene_x_1278) - f64(0.2)),(f64(scene_y_1280) - f64(0.2)),scene_r_1286,$get6327(scene_P_1227,5.0));
if((scene_r_1286 > f64(0.8)))scene_p_1223.px((f64(scene_x_1278) - f64(0.5)),(f64(scene_y_1280) - f64(0.8)),WHITE);
scene_p_1223.glow(scene_x_1278,scene_y_1280,4.0,$get6328(scene_P_1227,5.0),(f64(0.3) * f64(scene_grow2_1282)));}else if((scene_ph_1239 < f64(0.56))){let scene_k_1288:f64=(f64(((f64(scene_ph_1239) - f64(0.38)))) / f64(0.18));
{let scene_j_1290:f64=0.0;for(;(scene_j_1290 < f64(6.0));scene_j_1290++){let scene_an_1292:f64=(f64((f64(((f64(scene_j_1290) / f64(6.0)))) * f64(TAU))) + f64(scene_bl_1276.v_x));let scene_d_1294:f64=(f64((f64(scene_bl_1276.v_r) + f64(0.5))) + f64((f64(scene_k_1288) * f64(3.5))));
scene_p_1223.dot((f64(scene_x_1278) + f64((f64(cos(scene_an_1292)) * f64(scene_d_1294)))),(f64((f64(scene_y_1280) + f64((f64(sin(scene_an_1292)) * f64(scene_d_1294))))) - f64((f64(scene_k_1288) * f64(2.0)))),(truth((f64(scene_j_1290) % f64(2.0)))?$get6329(scene_P_1227,6.0):$get6330(scene_P_1227,5.0)),(f64(1.2) - f64(scene_k_1288)));}}
scene_p_1223.glow(scene_x_1278,scene_y_1280,6.0,$get6331(scene_P_1227,6.0),(f64(0.4) * f64(((f64(1.0) - f64(scene_k_1288))))));}}}}
$array6332((scene_B_1235!.v_sweat)!,scene_fn1299);
let scene_k_1334:f64=(f64(scene_ph_1239) / f64(0.55));
if((scene_k_1334 < f64(1.0)))support_band_606(scene_p_1223,0.0,0.0,(f64(5.0) + f64((f64(22.0) * f64(Math.sqrt(scene_k_1334))))),0.18,Math.max(1.0,(f64(2.5) * f64(((f64(1.0) - f64(scene_k_1334)))))),(f64(1.0) - f64(scene_k_1334)),[$get6333(scene_P_1227,3.0),$get6334(scene_P_1227,4.0),$get6335(scene_P_1227,5.0),$get6336(scene_P_1227,6.0)],scene_fn1338);
scene_p_1223.glow(0.0,(f64(scene_a_1229.y) + f64((f64(scene_H_1233) * f64(0.45)))),26.0,$get6337(scene_P_1227,4.0),(f64(0.14) + f64((f64(0.2) * f64(exp((f64(-(scene_ph_1239)) / f64(0.18))))))));}
function scene_fn1299($arg0:Array<f64>|null=null,scene_i_1304:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):void{const $bind6338:Array<f64>|null=$arg0;let scene_sx_1301:f64=$bind6338![0];let scene_sy_1303:f64=$bind6338![1];let scene_per_1306:f64=(f64(scene_D_1038) / f64(2.0));let scene_age_1308:f64=(f64(((f64(((f64(((f64(scene_t_1224) - f64((f64(scene_i_1304) * f64(0.37)))))) % f64(scene_per_1306)))) + f64(scene_per_1306)))) % f64(scene_per_1306));let scene_gather_1310:f64=0.35;
let scene_x_1312:f64=(f64((f64((f64(scene_a_1229.x) + f64(scene_sx_1301))) + f64(0.5))) + f64(scene_off_1237(scene_sy_1303)));let scene_y0_1314:f64=(f64(scene_a_1229.y) + f64(scene_sy_1303));
if((scene_age_1308 < f64(scene_gather_1310))){let scene_k_1316:f64=(f64(scene_age_1308) / f64(scene_gather_1310));let scene_run_1318:f64=round((f64(scene_k_1316) * f64(2.0)));
scene_p_1223.px(scene_x_1312,(f64(scene_y0_1314) + f64(scene_run_1318)),((scene_k_1316 > f64(0.5))?$get6339(scene_P_1227,6.0):$get6340(scene_P_1227,5.0)));
if((scene_k_1316 > f64(0.5)))scene_p_1223.px(scene_x_1312,(f64((f64(scene_y0_1314) + f64(scene_run_1318))) - f64(1.0)),$get6341(scene_P_1227,4.0));
return;}
let scene_f_1320:f64=(f64(scene_age_1308) - f64(scene_gather_1310));let scene_fallH_1322:f64=(f64(-(1.0)) - f64(((f64(scene_y0_1314) + f64(2.0)))));let scene_tf_1324:f64=Math.sqrt((f64(((f64(2.0) * f64(Math.max(1.0,scene_fallH_1322))))) / f64(scene_G_1042)));
if((scene_f_1320 < f64(scene_tf_1324))){let scene_y_1326:f64=(f64((f64(scene_y0_1314) + f64(2.0))) + f64((f64((f64((f64(0.5) * f64(scene_G_1042))) * f64(scene_f_1320))) * f64(scene_f_1320))));
scene_p_1223.line(scene_x_1312,(f64(scene_y_1326) - f64(Math.min(3.0,(f64((f64(scene_G_1042) * f64(scene_f_1320))) * f64(0.012))))),scene_x_1312,scene_y_1326,$get6342(scene_P_1227,4.0));
scene_p_1223.px(scene_x_1312,scene_y_1326,$get6343(scene_P_1227,6.0));
return;}
let scene_h_1328:f64=(f64(scene_f_1320) - f64(scene_tf_1324));
if((scene_h_1328 > f64(0.4)))return;
let scene_k_1330:f64=(f64(scene_h_1328) / f64(0.4));
scene_p_1223.line((f64((f64(scene_x_1312) - f64(1.0))) - f64((f64(scene_k_1330) * f64(2.0)))),-(1.0),(f64((f64(scene_x_1312) + f64(1.0))) + f64((f64(scene_k_1330) * f64(2.0)))),-(1.0),$get6344(scene_P_1227,((scene_k_1330 < f64(0.4))?6.0:4.0)),(f64(1.2) - f64(scene_k_1330)));
{let scene_j_1332:f64=0.0;for(;(scene_j_1332 < f64(3.0));scene_j_1332++)scene_p_1223.dot((f64(scene_x_1312) + f64((f64(((f64(scene_j_1332) - f64(1.0)))) * f64(((f64(2.0) + f64((f64(3.0) * f64(scene_k_1330))))))))),(f64((f64(-(2.0)) - f64((f64(scene_j_1332) % f64(2.0))))) - f64((f64((f64(5.0) * f64(scene_k_1330))) * f64(((f64(1.0) - f64(scene_k_1330))))))),$get6345(scene_P_1227,6.0),(f64(1.0) - f64(scene_k_1330)));}
scene_p_1223.disc((f64(scene_x_1312) + f64((f64(sin((f64(scene_k_1330) * f64(6.0)))) * f64(1.5)))),(f64(-(3.0)) - f64((f64(scene_k_1330) * f64(6.0)))),(f64(1.0) + f64((f64(1.5) * f64(scene_k_1330)))),$get6346(scene_P_1227,5.0),(f64(0.35) * f64(((f64(1.0) - f64(scene_k_1330))))));
scene_p_1223.glow(scene_x_1312,-(1.5),5.0,$get6347(scene_P_1227,5.0),(f64(0.35) * f64(((f64(1.0) - f64(scene_k_1330))))));}
function scene_fn1338(scene_g_1339:f64=NaN):bool{return (sin(scene_g_1339) >= f64(0.0));
return false;}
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
let support_PF_612:Record1907=$object6348(1.0,2.0,4.0);
let support_B_614:Record1919=$object6349(0.0,1.0,2.0);
let shared_SHAPES_837:Map<MaskBits,Record3512|null>=new Map<MaskBits,Record3512|null>();
let shared_colorAt_902:((a0:MaskActor,a1:f64,a2:f64)=>f64)=shared_fn908;
let shared_EYES_913:Map<MaskBits,Array<Record3617>|null>=new Map<MaskBits,Array<Record3617>|null>();
let scene_D_1038:f64=1.6;let scene_TICK_1040:f64=0.8;let scene_G_1042:f64=760.0;
let scene_since_1044:((a0:f64)=>f64)=scene_fn1048;
let scene_BODIES_1051:Map<MaskBits,Map<f64,Record4632|null>|null>=new Map<MaskBits,Map<f64,Record4632|null>|null>();
function $array6133(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6134():Record470{const r=new Record470();return r;}
function $get6136(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6137(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6139(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6143(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push6144(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6145():Record511{const r=new Record511();return r;}
function $get6147(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6149(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object6151(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6154(a0:f64):Record1830{const r=new Record1830();r.v_length=a0;return r;}
function $from6156(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6158(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6159(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6160(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6162(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6163(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6164(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6165(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6166(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6167():Record2750{const r=new Record2750();return r;}
function $array6168(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6175(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6177(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6193(a0:f64,a1:f64,a2:((a0:f64,a1:f64)=>bool),a3:Array<Array<f64>|null>,a4:Array<Array<f64>>,a5:Array<Array<f64>>,a6:Array<Array<f64>>,a7:Array<f64>,a8:Array<Array<f64>|null>):Record3512|null{const r=new Record3512();r.v_w=a0;r.v_h=a1;r.v_on=a2;r.v_body=a3;r.v_up=a4;r.v_side=a5;r.v_outline=a6;r.v_top=a7;r.v_rows=a8;return r;}
function $get6198(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6200(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6201(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6202(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Record3617)):Array<Record3617>|null{const out=new Array<Record3617>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6223(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6224(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $variadic6226(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic6227(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $variadic6228(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic6229(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $object6225(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>>):Record3617{const r=new Record3617();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;return r;}
function $array6238(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $get6242(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6243(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $spread6244(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $spread6245(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $object6251(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>>,a5:f64):Record3617{const r=new Record3617();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;r.v_skin=a5;return r;}
function $get6258(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6259(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6260(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6261(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6263(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6264(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6267(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array6269(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array6270(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Array<Record4500>|null)):Array<Array<Record4500>|null>{const out=new Array<Array<Record4500>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6276(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get6277(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object6280(a0:Array<Array<Array<f64>>>,a1:Array<f64>,a2:Array<Array<Record4500>|null>,a3:Array<Array<f64>|null>):Record4632|null{const r=new Record4632();r.v_veins=a0;r.v_wound=a1;r.v_blisters=a2;r.v_sweat=a3;return r;}
function $get6289(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array6290(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record4500)):Array<Record4500>|null{const out=new Array<Record4500>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6291(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $object6293(a0:f64,a1:f64,a2:f64):Record4500{const r=new Record4500();r.v_x=a0;r.v_y=a1;r.v_r=a2;return r;}
function $get6302(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6303(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6304(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6305(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6306(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6310(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6312(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6318(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6320(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6322(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6325(a:Array<Array<Record4500>|null>,i:f64):Array<Record4500>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6326(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6327(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6328(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6329(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6330(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6331(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6332(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get6333(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6334(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6335(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6336(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6337(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6339(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6340(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6341(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6342(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6343(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6344(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6345(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6346(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6347(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6348(a0:f64,a1:f64,a2:f64):Record1907{const r=new Record1907();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6349(a0:f64,a1:f64,a2:f64):Record1919{const r=new Record1919();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6351(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1964|null,a12:f64,a13:f64):Record1964|null{const r=new Record1964();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6353(a:Array<Record1964|null>,i:f64):Record1964|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array6360(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6364(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6365(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6367():Record1929{const r=new Record1929();return r;}

export function drawNative(time:f64):void{const o=new Record1340();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_veins=PARAM[24];o.v_seed=PARAM[1];scene_drawBack_1034(canvas,time%1.6,o);scene_draw_1036(canvas,time%1.6,o);}
