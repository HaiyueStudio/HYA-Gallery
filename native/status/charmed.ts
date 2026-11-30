// Native port of status/charmed; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1934{v_length:f64=NaN;}
class Record2854{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3616{v_w:f64=NaN;v_h:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_body:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_up:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_side:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:Array<f64>=changetype<Array<f64>>(0);v_rows:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);}
class Record956{}
class Record4126{v_x0:f64=NaN;v_x1:f64=NaN;v_y0:f64=NaN;v_y1:f64=NaN;v_px:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_skin:f64=NaN;}
class Record1446{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record2068|null>=changetype<Array<Record2068|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record2033=$object6470()){(this.v_list = []);
(this.v_ground = ($nullish6471=support_opts_622.v_ground,($nullish6471==null?(support_fn625):$nullish6471)));}
add(support_b_632:Record2068|null=null):void{let support_life_634:f64=($nullish6453=support_b_632!.v_life,(isNaN($nullish6453)?1.0:$nullish6453));
this.v_list.push($object6454(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record2068|null=$get6456(this.v_list,support_i_646);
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
if(($logical6458=($logical6457=(support_b_648!.v_g <= f64(0.0)),$logical6457?true:(support_b_648!.v_y < f64(support_floor_650))),$logical6458?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical6459=(support_b_648!.v_bounce > f64(0.0)),$logical6459?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items6460=this.v_list;for(let $i6461:i32=0;$i6461<$items6460.length;$i6461++){let support_b_660:Record2068|null=$items6460[$i6461];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array6463(((($nullish6464=support_b_660!.v_ramp,($nullish6464==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6464))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get6465(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get6466(support_R_670,(f64(support_n_672) - f64(1.0))):$get6467(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get6468(support_R_670,(f64(support_n_672) - f64(3.0))):$get6469(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record2011{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2023{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2068{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2033{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6241:bool=false;
let $logical6250:f64=NaN;
let $logical6251:f64=NaN;
let $logical6270:bool=false;
let $nullish6278:f64=NaN;
let $nullish6279:f64=NaN;
let $logical6280:bool=false;
let $logical6281:bool=false;
let $logical6282:bool=false;
let $logical6283:bool=false;
let $logical6285:bool=false;
let $logical6287:bool=false;
let $logical6288:bool=false;
let $logical6290:bool=false;
let $logical6297:bool=false;
let $logical6298:bool=false;
let $logical6299:bool=false;
let $logical6300:f64=NaN;
let $logical6304:bool=false;
let $logical6305:bool=false;
let $logical6306:bool=false;
let $logical6308:bool=false;
let $logical6312:bool=false;
let $logical6313:bool=false;
let $logical6314:bool=false;
let $logical6318:Record956|null=null;
let $logical6320:bool=false;
let $logical6322:bool=false;
let $logical6326:bool=false;
let $logical6327:bool=false;
let $logical6328:bool=false;
let $logical6329:f64=NaN;
let $logical6331:bool=false;
let $logical6332:bool=false;
let $logical6333:bool=false;
let $logical6334:bool=false;
let $logical6341:bool=false;
let $logical6350:bool=false;
let $logical6351:bool=false;
let $logical6352:bool=false;
let $logical6355:bool=false;
let $logical6369:f64=NaN;
let $logical6370:bool=false;
let $logical6372:bool=false;
let $nullish6373:f64=NaN;
let $logical6379:f64=NaN;
let $logical6380:bool=false;
let $logical6385:bool=false;
let $logical6386:bool=false;
let $logical6387:bool=false;
let $logical6388:bool=false;
let $logical6389:bool=false;
let $logical6390:bool=false;
let $logical6395:bool=false;
let $logical6399:bool=false;
let $logical6400:bool=false;
let $logical6401:bool=false;
let $logical6404:bool=false;
let $logical6405:bool=false;
let $logical6406:bool=false;
let $logical6434:bool=false;
let $logical6435:string="";
let $nullish6453:f64=NaN;
let $logical6457:bool=false;
let $logical6458:bool=false;
let $logical6459:bool=false;
let $nullish6462:Array<f64>=changetype<Array<f64>>(0);
let $nullish6464:Array<f64>=changetype<Array<f64>>(0);
let $nullish6471:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_hy_1404:f64=NaN;
let scene_hx_1402:f64=NaN;
let scene_C_1381:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1377:Writer=changetype<Writer>(0);
let scene_back_1321:bool=false;
let scene_a_1318:MaskActor=changetype<MaskActor>(0);
let scene_C_1317:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1316:Writer=changetype<Writer>(0);
let shared_n_1275:f64=NaN;
let shared_c_1273:f64=NaN;
let shared_s_1270:f64=NaN;
let shared_f_1269:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let shared_n_1249:f64=NaN;
let shared_c_1247:f64=NaN;
let shared_s_1244:f64=NaN;
let shared_f_1243:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let shared_n_1223:f64=NaN;
let shared_c_1221:f64=NaN;
let shared_s_1218:f64=NaN;
let shared_f_1217:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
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
let shared_S_1050:Record3616|null=null;
let shared_a_1038:MaskActor=changetype<MaskActor>(0);
let shared_n_1011:f64=NaN;
let shared_c_1009:f64=NaN;
let shared_s_1006:f64=NaN;
let shared_f_1005:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_inside_964:((a0:f64,a1:f64)=>string)=changetype<((a0:f64,a1:f64)=>string)>(0);
let shared_oy_936:f64=NaN;
let shared_ox_934:f64=NaN;
let shared_w_932:f64=NaN;
let shared_h_930:f64=NaN;
let shared_flip_928:bool=false;
let shared_k_927:f64=NaN;
let shared_rows_926:Array<string>=changetype<Array<string>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical6241=(numbers_t_412 <= f64(numbers_t0_413)),$logical6241?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6242((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object6243()):Array<Array<f64>|null>{const $bind6244:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind6244.v_jag)?0.22:$bind6244.v_jag);let shape_depth_482:f64=(isNaN($bind6244.v_depth)?5.0:$bind6244.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get6245(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind6247:Array<f64>|null=$get6246(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind6247![0];let shape_ay_495:f64=$bind6247![1];const $bind6249:Array<f64>|null=$get6248(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind6249![0];let shape_by_500:f64=$bind6249![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push6253(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical6250=shape_L_506,truth($logical6250)?$logical6250:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical6251=shape_L_506,truth($logical6251)?$logical6251:1.0)))))) * f64(shape_off_508))))],$get6252(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object6254()):Array<Array<Array<f64>|null>>{const $bind6255:Record511=$arg2;let shape_count_518:f64=(isNaN($bind6255.v_count)?3.0:$bind6255.v_count);let shape_len_520:f64=(isNaN($bind6255.v_len)?20.0:$bind6255.v_len);let shape_jag_522:f64=(isNaN($bind6255.v_jag)?0.3:$bind6255.v_jag);let shape_spread_524:f64=(isNaN($bind6255.v_spread)?0.9:$bind6255.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind6257:Array<f64>|null=$get6256(shape_path_516,shape_i_530);let shape_x_533:f64=$bind6257![0];let shape_y_535:f64=$bind6257![1];const $bind6259:Array<f64>|null=$get6258(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind6259![0];let shape_py_540:f64=$bind6259![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object6260(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from6265(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array6267((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get6268(support_R_704,(f64(support_n_706) - f64(2.0))):$get6269(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical6270=(support_r_736 <= f64(0.0)),$logical6270?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array6271((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get6272(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get6273(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get6274(support_R_747,(f64(support_n_749) - f64(3.0))):$get6275(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2854=$object6276()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array6277((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish6278=support_opts_783.v_a,(isNaN($nullish6278)?1.0:$nullish6278));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish6279=support_opts_783.v_glint,(isNaN($nullish6279)?-(1.0):$nullish6279));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical6283=($logical6281=($logical6280=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical6280?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical6281?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical6283?true:(($logical6282=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical6282?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get6284(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical6285=(support_glint_802 >= f64(0.0)),$logical6285?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get6286(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical6288=($logical6287=(support_u_813 >= f64(0.0)),$logical6287?(support_u_813 <= f64(1.0)):false),$logical6288?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shape_833(shared_a_850:MaskActor=changetype<MaskActor>(0)):Record3616|null{let shared_m_852:MaskBits=shared_a_850.mask;
let shared_s_854:Record3616|null=(shared_SHAPES_845.has(shared_m_852)?shared_SHAPES_845.get(shared_m_852):null);
if((shared_s_854!=null))return shared_s_854;
const $bind6289:MaskBits=shared_m_852;shared_w_857=$bind6289.w;shared_h_859=$bind6289.h;shared_data_861=$bind6289.data;let shared_on_863:((a0:f64,a1:f64)=>bool)=shared_fn868;
let shared_body_872:Array<Array<f64>>=[];let shared_up_874:Array<Array<f64>>=[];let shared_side_876:Array<Array<f64>>=[];let shared_outline_878:Array<Array<f64>>=[];let shared_top_880:Array<f64>=[];let shared_rows_882:Array<Array<f64>>=[];
{let shared_x_884:f64=0.0;for(;(shared_x_884 < f64(shared_w_857));shared_x_884++){let shared_y_886:f64=0.0;
while(($logical6290=(shared_y_886 < f64(shared_h_859)),$logical6290?!(shared_on_863(shared_x_884,shared_y_886)):false))shared_y_886++;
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
if(($logical6299=($logical6298=($logical6297=shared_on_863((f64(shared_x_898) - f64(1.0)),shared_y_896),$logical6297?true:shared_on_863((f64(shared_x_898) + f64(1.0)),shared_y_896)),$logical6298?true:shared_on_863(shared_x_898,(f64(shared_y_896) - f64(1.0)))),$logical6299?true:shared_on_863(shared_x_898,(f64(shared_y_896) + f64(1.0))))){let shared_l_908:f64=($logical6300=hypot(shared_nx_900,shared_ny_902),truth($logical6300)?$logical6300:1.0);
shared_outline_878.push([shared_x_898,shared_y_896,(f64(shared_nx_900) / f64(shared_l_908)),(f64(shared_ny_902) / f64(shared_l_908))]);}}}}
(shared_s_854 = $object6302(shared_w_857,shared_h_859,shared_on_863,shared_body_872,shared_up_874,shared_side_876,shared_outline_878,shared_top_880,shared_rows_882));
shared_SHAPES_845.set(shared_m_852,shared_s_854);
return shared_s_854;
return null;}
function shared_fn868(shared_x_869:f64=NaN,shared_y_870:f64=NaN):bool{return ($logical6308=($logical6306=($logical6305=($logical6304=(shared_x_869 >= f64(0.0)),$logical6304?(shared_y_870 >= f64(0.0)):false),$logical6305?(shared_x_869 < f64(shared_w_857)):false),$logical6306?(shared_y_870 < f64(shared_h_859)):false),$logical6308?($get6307(shared_data_861,(f64((f64(shared_y_870) * f64(shared_w_857))) + f64(shared_x_869))) > f64(0.0)):false);
return false;}
function shared_fn916(shared_a_917:MaskActor=changetype<MaskActor>(0),shared_x_918:f64=NaN,shared_y_919:f64=NaN):f64{return (((shared_a_917.pixels!=null)?$get6309(shared_a_917.pixels,(f64((f64(shared_y_919) * f64(shared_a_917.mask.w))) + f64(shared_x_918))):(truth($get6310(shared_a_917.mask.data,(f64((f64(shared_y_919) * f64(shared_a_917.mask.w))) + f64(shared_x_918))))?4285229931.0:0.0)));
return NaN;}
function shared_bitmap_835($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string){shared_rows_926=$arg0;shared_k_927=$arg1;shared_flip_928=$arg2;shared_h_930=shared_rows_926.length;shared_w_932=$get6311(shared_rows_926,0.0).length;shared_ox_934=Math.floor((f64(((f64(shared_w_932) * f64(shared_k_927)))) / f64(2.0)));shared_oy_936=Math.floor((f64(((f64(shared_h_930) * f64(shared_k_927)))) / f64(2.0)));
return shared_fn941;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn941(shared_dx_942:f64=NaN,shared_dy_943:f64=NaN):string{let shared_bx_945:f64=Math.floor((f64(((f64(shared_dx_942) + f64(shared_ox_934)))) / f64(shared_k_927)));
let shared_by_947:f64=Math.floor((f64(((f64(shared_dy_943) + f64(shared_oy_936)))) / f64(shared_k_927)));
if(($logical6314=($logical6313=($logical6312=(shared_bx_945 < f64(0.0)),$logical6312?true:(shared_by_947 < f64(0.0))),$logical6313?true:(shared_bx_945 >= f64(shared_w_932))),$logical6314?true:(shared_by_947 >= f64(shared_h_930))))return "";
if(shared_flip_928)(shared_bx_945 = (f64((f64(shared_w_932) - f64(1.0))) - f64(shared_bx_945)));
let shared_c_949:string=$get6315(shared_rows_926,shared_by_947)[i32(shared_bx_945)];
return ((shared_c_949 == ".")?"":shared_c_949);
return "";}
function shared_icon_837(shared_p_960:Writer=changetype<Writer>(0),shared_x_961:f64=NaN,shared_y_962:f64=NaN,shared_ext_963:f64=NaN,$arg4:((a0:f64,a1:f64)=>string)=changetype<((a0:f64,a1:f64)=>string)>(0),shared_R_965:Array<f64>=changetype<Array<f64>>(0),shared_a_966:f64=1.0,shared_paint_967:Record956|null=null):void{shared_inside_964=$arg4;let shared_X_969:f64=round(shared_x_961);let shared_Y_971:f64=round(shared_y_962);let shared_at_973:((a0:f64,a1:f64)=>bool)=shared_fn978;
{let shared_dy_982:f64=(f64(-(shared_ext_963)) - f64(1.0));for(;(shared_dy_982 <= f64((f64(shared_ext_963) + f64(1.0))));shared_dy_982++){let shared_dx_984:f64=(f64(-(shared_ext_963)) - f64(1.0));for(;(shared_dx_984 <= f64((f64(shared_ext_963) + f64(1.0))));shared_dx_984++){let shared_ch_986:string=shared_inside_964(shared_dx_984,shared_dy_982);
let shared_c_988:f64=NaN;
if((shared_ch_986!="")){if(($logical6318=shared_paint_967,(changetype<usize>($logical6318)!=0)?!isNaN($key6317(shared_paint_967,shared_ch_986)):false))(shared_c_988 = $key6319(shared_paint_967,shared_ch_986));else {let shared_top_990:bool=!(shared_at_973(shared_dx_984,(f64(shared_dy_982) - f64(1.0))));let shared_left_992:bool=!(shared_at_973((f64(shared_dx_984) - f64(1.0)),shared_dy_982));let shared_bottom_994:bool=!(shared_at_973(shared_dx_984,(f64(shared_dy_982) + f64(1.0))));let shared_right_996:bool=!(shared_at_973((f64(shared_dx_984) + f64(1.0)),shared_dy_982));
(shared_c_988 = (($logical6320=shared_top_990,$logical6320?true:shared_left_992)?$get6321(shared_R_965,3.0):(($logical6322=shared_bottom_994,$logical6322?true:shared_right_996)?$get6323(shared_R_965,1.0):$get6324(shared_R_965,2.0))));}}else if(($logical6329=$get6325(shared_R_965,0.0),truth($logical6329)?(($logical6328=($logical6327=($logical6326=shared_at_973((f64(shared_dx_984) - f64(1.0)),shared_dy_982),$logical6326?true:shared_at_973((f64(shared_dx_984) + f64(1.0)),shared_dy_982)),$logical6327?true:shared_at_973(shared_dx_984,(f64(shared_dy_982) - f64(1.0)))),$logical6328?true:shared_at_973(shared_dx_984,(f64(shared_dy_982) + f64(1.0))))):false))(shared_c_988 = $get6330(shared_R_965,0.0));else continue;
shared_p_960.dot((f64(shared_X_969) + f64(shared_dx_984)),(f64(shared_Y_971) + f64(shared_dy_982)),shared_c_988,shared_a_966);}}}}
function shared_fn978(shared_dx_979:f64=NaN,shared_dy_980:f64=NaN):bool{return !(!((shared_inside_964(shared_dx_979,shared_dy_980)!="")));
return false;}
function shared_fn1004($arg0:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg1:f64=NaN,shared_ang_1007:f64=0.0):((a0:f64,a1:f64)=>string){shared_f_1005=$arg0;shared_s_1006=$arg1;shared_c_1009=cos(shared_ang_1007);shared_n_1011=sin(shared_ang_1007);
return shared_fn1016;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn1016(shared_dx_1017:f64=NaN,shared_dy_1018:f64=NaN):string{let shared_x_1020:f64=(f64(shared_dx_1017) + f64(0.5));let shared_y_1022:f64=(f64(shared_dy_1018) + f64(0.5));
return (truth(shared_f_1005((f64(((f64((f64(shared_x_1020) * f64(shared_c_1009))) + f64((f64(shared_y_1022) * f64(shared_n_1011)))))) / f64(shared_s_1006)),(f64(((f64((f64(-(shared_x_1020)) * f64(shared_n_1011))) + f64((f64(shared_y_1022) * f64(shared_c_1009)))))) / f64(shared_s_1006))))?"#":"");
return "";}
function shared_fn1029(shared_u_1030:f64=NaN,shared_v_1031:f64=NaN):bool{return ($logical6334=($logical6331=((f64(pow(((f64(shared_u_1030) + f64(0.5))),2.0)) + f64(pow(((f64(shared_v_1031) + f64(0.32))),2.0))) <= f64(pow(0.55,2.0))),$logical6331?true:((f64(pow(((f64(shared_u_1030) - f64(0.5))),2.0)) + f64(pow(((f64(shared_v_1031) + f64(0.32))),2.0))) <= f64(pow(0.55,2.0)))),$logical6334?true:(($logical6333=($logical6332=(shared_v_1031 >= f64(-(0.32))),$logical6332?(shared_v_1031 <= f64(1.0)):false),$logical6333?(Math.abs(shared_u_1030) <= f64((f64(1.04) * f64(pow((f64(1.0) - f64((f64(((f64(shared_v_1031) + f64(0.32)))) / f64(1.32)))),0.75))))):false)));
return false;}
function shared_eyes_839($arg0:MaskActor=changetype<MaskActor>(0)):Array<Record4126>|null{shared_a_1038=$arg0;let shared_list_1040:Array<Record4126>|null=(shared_EYES_1033.has(shared_a_1038.mask)?shared_EYES_1033.get(shared_a_1038.mask):null);
if((shared_list_1040!=null))return shared_list_1040;
if((shared_a_1038.eyes!=null)){(shared_list_1040 = $array6335((shared_a_1038.eyes)!,shared_fn1044));
shared_EYES_1033.set(shared_a_1038.mask,shared_list_1040);
return shared_list_1040;}
shared_S_1050=shared_shape_833(shared_a_1038);let shared_W_1052:f64=shared_S_1050!.v_w;shared_col_1054=shared_fn1059;
let shared_dark_1063:((a0:f64,a1:f64)=>bool)=shared_fn1068;
let shared_seen_1072:Set<f64>=new Set<f64>();
(shared_list_1040 = []);
{const $items6337=shared_S_1050!.v_body;for(let $i6338:i32=0;$i6338<$items6337.length;$i6338++){const $bind6339:Array<f64>=$items6337[$i6338];let shared_x0_1075:f64=$bind6339[0];let shared_y0_1077:f64=$bind6339[1];{if(($logical6341=shared_seen_1072.has((f64((f64(shared_y0_1077) * f64(shared_W_1052))) + f64(shared_x0_1075))),$logical6341?true:!(shared_dark_1063(shared_x0_1075,shared_y0_1077))))continue;
let shared_px_1079:Array<Array<f64>>=[];let shared_q_1081:Array<Array<f64>>=[[shared_x0_1075,shared_y0_1077]];
shared_seen_1072.add((f64((f64(shared_y0_1077) * f64(shared_W_1052))) + f64(shared_x0_1075)));
while(truth(shared_q_1081.length)){const $bind6344:Array<f64>=shared_q_1081.pop();let shared_x_1084:f64=$bind6344[0];let shared_y_1086:f64=$bind6344[1];
shared_px_1079.push([shared_x_1084,shared_y_1086]);
{const $items6346=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i6347:i32=0;$i6347<$items6346.length;$i6347++){const $bind6348:Array<f64>=$items6346[$i6347];let shared_dx_1089:f64=$bind6348[0];let shared_dy_1091:f64=$bind6348[1];{let shared_nx_1093:f64=(f64(shared_x_1084) + f64(shared_dx_1089));let shared_ny_1095:f64=(f64(shared_y_1086) + f64(shared_dy_1091));let shared_k_1097:f64=(f64((f64(shared_ny_1095) * f64(shared_W_1052))) + f64(shared_nx_1093));
if(($logical6352=shared_seen_1072.has(shared_k_1097),$logical6352?true:!((($logical6351=shared_dark_1063(shared_nx_1093,shared_ny_1095),$logical6351?true:(($logical6350=shared_S_1050!.v_on(shared_nx_1093,shared_ny_1095),$logical6350?(luma(shared_col_1054(shared_nx_1093,shared_ny_1095)) > f64(0.95)):false)))))))continue;
shared_seen_1072.add(shared_k_1097);
shared_q_1081.push([shared_nx_1093,shared_ny_1095]);}}}}
if(($logical6355=(shared_px_1079.length < f64(2.0)),$logical6355?true:(shared_px_1079.length > f64(14.0))))continue;
let shared_xs_1099:Array<f64>=$array6356((shared_px_1079)!,shared_fn1103);let shared_ys_1106:Array<f64>=$array6357((shared_px_1079)!,shared_fn1110);let shared_counts_1113:Map<f64,f64>=new Map<f64,f64>();
let shared_e_1115:Record4126=$object6358($variadic6359(shared_xs_1099),$variadic6360(shared_xs_1099),$variadic6361(shared_ys_1106),$variadic6362(shared_ys_1106),shared_px_1079);
{const $items6363=shared_px_1079;for(let $i6364:i32=0;$i6364<$items6363.length;$i6364++){const $bind6365:Array<f64>=$items6363[$i6364];shared_x_1118=$bind6365[0];shared_y_1120=$bind6365[1];{const $items6366=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)],[2.0,0.0],[-(2.0),0.0]];for(let $i6367:i32=0;$i6367<$items6366.length;$i6367++){const $bind6368:Array<f64>=$items6366[$i6367];shared_dx_1123=$bind6368[0];shared_dy_1125=$bind6368[1];{let shared_c_1127:f64=shared_col_1054((f64(shared_x_1118) + f64(shared_dx_1123)),(f64(shared_y_1120) + f64(shared_dy_1125)));let shared_l_1129:f64=luma(shared_c_1127);
if(($logical6372=($logical6370=($logical6369=shared_c_1127,truth($logical6369)?(shared_l_1129 > f64(0.5)):false),$logical6370?(shared_l_1129 < f64(0.95)):false),$logical6372?!($array6371((shared_px_1079)!,shared_fn1133)):false))shared_counts_1113.set(shared_c_1127,(f64((($nullish6373=(shared_counts_1113.has(shared_c_1127)?shared_counts_1113.get(shared_c_1127):NaN),(isNaN($nullish6373)?0.0:$nullish6373)))) + f64(1.0)));}}}}}
(shared_e_1115.v_skin = $get6375($get6376(stableSort<Array<f64>|null>((($spread6378(shared_counts_1113))!),shared_fn1139),0.0),0.0));
if(($logical6380=($logical6379=shared_e_1115.v_skin,truth($logical6379)?((f64(shared_e_1115.v_x1) - f64(shared_e_1115.v_x0)) <= f64(4.0)):false),$logical6380?((f64(shared_e_1115.v_y1) - f64(shared_e_1115.v_y0)) <= f64(5.0)):false))shared_list_1040!.push(shared_e_1115);}}}
stableSort<Record4126>(((shared_list_1040)!),shared_fn1146);
if((shared_list_1040!.length > f64(2.0)))(shared_list_1040 = []);
shared_EYES_1033.set(shared_a_1038.mask,shared_list_1040);
return shared_list_1040;
return null;}
function shared_fn1044($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Record4126{const $bind6383:Array<f64>=$arg0;let shared_x_1046:f64=$bind6383[0];let shared_y_1048:f64=$bind6383[1];return ($object6384(shared_x_1046,shared_x_1046,shared_y_1048,(f64(shared_y_1048) + f64(1.0)),[[shared_x_1046,shared_y_1048],[shared_x_1046,(f64(shared_y_1048) + f64(1.0))]],shared_colorAt_910(shared_a_1038,shared_x_1046,shared_y_1048)));
return changetype<Record4126>(0);}
function shared_fn1059(shared_x_1060:f64=NaN,shared_y_1061:f64=NaN):f64{return ((shared_S_1050!.v_on(shared_x_1060,shared_y_1061)?shared_colorAt_910(shared_a_1038,shared_x_1060,shared_y_1061):0.0));
return NaN;}
function shared_fn1068(shared_x_1069:f64=NaN,shared_y_1070:f64=NaN):bool{return ($logical6390=($logical6389=($logical6388=($logical6387=($logical6386=($logical6385=shared_S_1050!.v_on(shared_x_1069,shared_y_1070),$logical6385?(shared_y_1070 < f64((f64(shared_S_1050!.v_h) * f64(0.4)))):false),$logical6386?(luma(shared_col_1054(shared_x_1069,shared_y_1070)) < f64(0.15)):false),$logical6387?shared_S_1050!.v_on((f64(shared_x_1069) - f64(1.0)),shared_y_1070):false),$logical6388?shared_S_1050!.v_on((f64(shared_x_1069) + f64(1.0)),shared_y_1070):false),$logical6389?shared_S_1050!.v_on(shared_x_1069,(f64(shared_y_1070) - f64(1.0))):false),$logical6390?shared_S_1050!.v_on(shared_x_1069,(f64(shared_y_1070) + f64(1.0))):false);
return false;}
function shared_fn1103(shared_p_1104:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return $get6391(shared_p_1104,0.0);
return NaN;}
function shared_fn1110(shared_p_1111:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return $get6392(shared_p_1111,1.0);
return NaN;}
function shared_fn1133(shared_p_1134:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{return ($logical6395=($get6393(shared_p_1134,0.0) == (f64(shared_x_1118) + f64(shared_dx_1123))),$logical6395?($get6394(shared_p_1134,1.0) == (f64(shared_y_1120) + f64(shared_dy_1125))):false);
return false;}
function shared_fn1139(shared_p_1140:Array<f64>|null=null,shared_q_1141:Array<f64>|null=null):f64{return (f64($get6396(shared_q_1141,1.0)) - f64($get6397(shared_p_1140,1.0)));
return NaN;}
function shared_fn1146(shared_p_1147:Record4126=changetype<Record4126>(0),shared_q_1148:Record4126=changetype<Record4126>(0)):f64{return (f64(shared_p_1147.v_x0) - f64(shared_q_1148.v_x0));
return NaN;}
function shared_bitmap_site0_841($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string){shared_rows_1155=$arg0;shared_k_1156=$arg1;shared_flip_1157=$arg2;shared_h_1159=shared_rows_1155.length;shared_w_1161=$get6398(shared_rows_1155,0.0).length;shared_ox_1163=Math.floor((f64(((f64(shared_w_1161) * f64(shared_k_1156)))) / f64(2.0)));shared_oy_1165=Math.floor((f64(((f64(shared_h_1159) * f64(shared_k_1156)))) / f64(2.0)));
return shared_fn1170;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn1170(shared_dx_1171:f64=NaN,shared_dy_1172:f64=NaN):string{let shared_bx_1174:f64=Math.floor((f64(((f64(shared_dx_1171) + f64(shared_ox_1163)))) / f64(shared_k_1156)));
let shared_by_1176:f64=Math.floor((f64(((f64(shared_dy_1172) + f64(shared_oy_1165)))) / f64(shared_k_1156)));
if(($logical6401=($logical6400=($logical6399=(shared_bx_1174 < f64(0.0)),$logical6399?true:(shared_by_1176 < f64(0.0))),$logical6400?true:(shared_bx_1174 >= f64(shared_w_1161))),$logical6401?true:(shared_by_1176 >= f64(shared_h_1159))))return "";
if(shared_flip_1157)(shared_bx_1174 = (f64((f64(shared_w_1161) - f64(1.0))) - f64(shared_bx_1174)));
let shared_c_1178:string=$get6402(shared_rows_1155,shared_by_1176)[i32(shared_bx_1174)];
return ((shared_c_1178 == ".")?"":shared_c_1178);
return "";}
function shared_bitmap_site1_843($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string){shared_rows_1185=$arg0;shared_k_1186=$arg1;shared_flip_1187=$arg2;shared_h_1189=shared_rows_1185.length;shared_w_1191=$get6403(shared_rows_1185,0.0).length;shared_ox_1193=Math.floor((f64(((f64(shared_w_1191) * f64(shared_k_1186)))) / f64(2.0)));shared_oy_1195=Math.floor((f64(((f64(shared_h_1189) * f64(shared_k_1186)))) / f64(2.0)));
return shared_fn1200;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn1200(shared_dx_1201:f64=NaN,shared_dy_1202:f64=NaN):string{let shared_bx_1204:f64=Math.floor((f64(((f64(shared_dx_1201) + f64(shared_ox_1193)))) / f64(shared_k_1186)));
let shared_by_1206:f64=Math.floor((f64(((f64(shared_dy_1202) + f64(shared_oy_1195)))) / f64(shared_k_1186)));
if(($logical6406=($logical6405=($logical6404=(shared_bx_1204 < f64(0.0)),$logical6404?true:(shared_by_1206 < f64(0.0))),$logical6405?true:(shared_bx_1204 >= f64(shared_w_1191))),$logical6406?true:(shared_by_1206 >= f64(shared_h_1189))))return "";
if(shared_flip_1187)(shared_bx_1204 = (f64((f64(shared_w_1191) - f64(1.0))) - f64(shared_bx_1204)));
let shared_c_1208:string=$get6407(shared_rows_1185,shared_by_1206)[i32(shared_bx_1204)];
return ((shared_c_1208 == ".")?"":shared_c_1208);
return "";}
function shared_fn1216($arg0:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0),$arg1:f64=NaN,shared_ang_1219:f64=0.0):((a0:f64,a1:f64)=>string){shared_f_1217=$arg0;shared_s_1218=$arg1;shared_c_1221=cos(shared_ang_1219);shared_n_1223=sin(shared_ang_1219);
return shared_fn1228;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn1228(shared_dx_1229:f64=NaN,shared_dy_1230:f64=NaN):string{let shared_x_1232:f64=(f64(shared_dx_1229) + f64(0.5));let shared_y_1234:f64=(f64(shared_dy_1230) + f64(0.5));
return (shared_f_1217((f64(((f64((f64(shared_x_1232) * f64(shared_c_1221))) + f64((f64(shared_y_1234) * f64(shared_n_1223)))))) / f64(shared_s_1218)),(f64(((f64((f64(-(shared_x_1232)) * f64(shared_n_1223))) + f64((f64(shared_y_1234) * f64(shared_c_1221)))))) / f64(shared_s_1218)))?"#":"");
return "";}
function shared_fn1242($arg0:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0),$arg1:f64=NaN,shared_ang_1245:f64=0.0):((a0:f64,a1:f64)=>string){shared_f_1243=$arg0;shared_s_1244=$arg1;shared_c_1247=cos(shared_ang_1245);shared_n_1249=sin(shared_ang_1245);
return shared_fn1254;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn1254(shared_dx_1255:f64=NaN,shared_dy_1256:f64=NaN):string{let shared_x_1258:f64=(f64(shared_dx_1255) + f64(0.5));let shared_y_1260:f64=(f64(shared_dy_1256) + f64(0.5));
return (shared_f_1243((f64(((f64((f64(shared_x_1258) * f64(shared_c_1247))) + f64((f64(shared_y_1260) * f64(shared_n_1249)))))) / f64(shared_s_1244)),(f64(((f64((f64(-(shared_x_1258)) * f64(shared_n_1249))) + f64((f64(shared_y_1260) * f64(shared_c_1247)))))) / f64(shared_s_1244)))?"#":"");
return "";}
function shared_fn1268($arg0:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0),$arg1:f64=NaN,shared_ang_1271:f64=0.0):((a0:f64,a1:f64)=>string){shared_f_1269=$arg0;shared_s_1270=$arg1;shared_c_1273=cos(shared_ang_1271);shared_n_1275=sin(shared_ang_1271);
return shared_fn1280;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn1280(shared_dx_1281:f64=NaN,shared_dy_1282:f64=NaN):string{let shared_x_1284:f64=(f64(shared_dx_1281) + f64(0.5));let shared_y_1286:f64=(f64(shared_dy_1282) + f64(0.5));
return (shared_f_1269((f64(((f64((f64(shared_x_1284) * f64(shared_c_1273))) + f64((f64(shared_y_1286) * f64(shared_n_1275)))))) / f64(shared_s_1270)),(f64(((f64((f64(-(shared_x_1284)) * f64(shared_n_1275))) + f64((f64(shared_y_1286) * f64(shared_c_1273)))))) / f64(shared_s_1270)))?"#":"");
return "";}
function scene_fn1306(scene_ph_1307:f64=NaN):f64{return (f64(exp(-((pow(((f64(((f64(scene_ph_1307) - f64(0.04)))) / f64(0.07))),2.0))))) + f64((f64(0.6) * f64(exp(-((pow(((f64(((f64(scene_ph_1307) - f64(0.26)))) / f64(0.07))),2.0))))))));
return NaN;}
function scene_hearts_1288($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:MaskActor=changetype<MaskActor>(0),scene_t_1319:f64=NaN,scene_seed_1320:f64=NaN,$arg5:bool=false):void{scene_p_1316=$arg0;scene_C_1317=$arg1;scene_a_1318=$arg2;scene_back_1321=$arg5;$cycle6408(scene_t_1319,scene_D_1294,12.0,(f64(scene_seed_1320) + f64(4.0)),scene_fn1325,scene_fn1333);}
function scene_fn1325(scene_r_1326:Rng=changetype<Rng>(0)):f64{return scene_r_1326.range(1.3,1.9);
return NaN;}
function scene_fn1333(scene_age_1334:f64=NaN,scene_life_1335:f64=NaN,scene_r_1336:Rng=changetype<Rng>(0),scene_i_1337:f64=NaN):void{if(((((f64(scene_i_1337) % f64(3.0)) == 0.0)) != scene_back_1321))return;
let scene_u_1339:f64=(f64(scene_age_1334) / f64(scene_life_1335));let scene_side_1341:f64=((scene_r_1336.next() < f64(0.5))?-(1.0):1.0);let scene_ph_1343:f64=scene_r_1336.range(0.0,TAU);let scene_big_1345:bool=(scene_r_1336.next() < f64(0.3));
let scene_x_1347:f64=(f64((f64(scene_side_1341) * f64(scene_r_1336.range(4.0,15.0)))) + f64((f64(sin((f64((f64(scene_age_1334) * f64(4.0))) + f64(scene_ph_1343)))) * f64(2.2))));let scene_y_1349:f64=(f64((f64(scene_a_1318.y) + f64(scene_r_1336.range(8.0,30.0)))) - f64((f64(scene_age_1334) * f64(scene_r_1336.range(14.0,22.0)))));
let scene_k_1351:f64=Math.min(1.0,(f64(scene_u_1339) * f64(6.0)));
if((scene_u_1339 > f64(0.88))){let scene_q_1353:f64=(f64(((f64(scene_u_1339) - f64(0.88)))) / f64(0.12));
sparkle(scene_p_1316,scene_x_1347,scene_y_1349,round((f64(2.0) * f64(((f64(1.0) - f64(scene_q_1353)))))),$get6409(scene_C_1317,5.0),$get6410(scene_C_1317,4.0),(f64(0.4) * f64(((f64(1.0) - f64(scene_q_1353))))));
return;}
let scene_R_1355:Array<f64>=(scene_back_1321?[$get6411(scene_C_1317,0.0),$get6412(scene_C_1317,1.0),$get6413(scene_C_1317,2.0),$get6414(scene_C_1317,3.0)]:[$get6415(scene_C_1317,0.0),$get6416(scene_C_1317,2.0),$get6417(scene_C_1317,3.0),$get6418(scene_C_1317,4.0)]);
shared_icon_837(scene_p_1316,scene_x_1347,scene_y_1349,4.0,(scene_big_1345?scene_HEART7_1300:scene_HEART5_1298),scene_R_1355,scene_k_1351);
if(!(scene_back_1321))scene_p_1316.px((f64(scene_x_1347) - f64(((scene_big_1345?2.0:1.0)))),(f64(scene_y_1349) - f64(1.0)),$get6419(scene_C_1317,6.0));
scene_p_1316.glow(scene_x_1347,scene_y_1349,6.0,$get6420(scene_C_1317,3.0),(f64(((scene_back_1321?0.12:0.22))) * f64(scene_k_1351)));}
function scene_drawBack_1290(scene_p_1361:Writer=changetype<Writer>(0),scene_t_1362:f64=NaN,scene_o_1363:Record1446=changetype<Record1446>(0)):void{let scene_C_1365:Array<f64>=fit(scene_o_1363.v_palette,7.0);let scene_a_1367:MaskActor=scene_o_1363.v_actor;let scene_ph_1369:f64=(f64(((f64(((f64(scene_t_1362) % f64(scene_BEAT_1296)))) + f64(scene_BEAT_1296)))) % f64(scene_BEAT_1296));let scene_th_1371:f64=scene_thump_1302(scene_ph_1369);
scene_p_1361.glow(0.0,(f64(scene_a_1367.y) - f64(8.0)),(f64(26.0) + f64((f64(8.0) * f64(scene_th_1371)))),$get6421(scene_C_1365,3.0),(f64(0.16) + f64((f64(0.22) * f64(scene_th_1371)))));
scene_hearts_1288(scene_p_1361,scene_C_1365,scene_a_1367,scene_t_1362,scene_o_1363.v_seed,true);}
function scene_draw_1292($arg0:Writer=changetype<Writer>(0),scene_t_1378:f64=NaN,scene_o_1379:Record1446=changetype<Record1446>(0)):void{scene_p_1377=$arg0;scene_C_1381=fit(scene_o_1379.v_palette,7.0);let scene_a_1383:MaskActor=scene_o_1379.v_actor;let scene_ph_1385:f64=(f64(((f64(((f64(scene_t_1378) % f64(scene_BEAT_1296)))) + f64(scene_BEAT_1296)))) % f64(scene_BEAT_1296));let scene_th_1387:f64=scene_thump_1302(scene_ph_1385);
{const $items6422=shared_eyes_839(scene_a_1383)!;for(let $i6423:i32=0;$i6423<$items6422.length;$i6423++){let scene_e_1389:Record4126=$items6422[$i6423];{{const $items6424=scene_e_1389.v_px;for(let $i6425:i32=0;$i6425<$items6424.length;$i6425++){const $bind6426:Array<f64>=$items6424[$i6425];let scene_x_1392:f64=$bind6426[0];let scene_y_1394:f64=$bind6426[1];scene_p_1377.px((f64(scene_a_1383.x) + f64(scene_x_1392)),(f64(scene_a_1383.y) + f64(scene_y_1394)),((scene_y_1394 == scene_e_1389.v_y0)?$get6427(scene_C_1381,3.0):$get6428(scene_C_1381,2.0)));}}
scene_p_1377.px((f64(scene_a_1383.x) + f64(scene_e_1389.v_x0)),(f64((f64(scene_a_1383.y) + f64(scene_e_1389.v_y0))) + f64(1.0)),$get6429(scene_C_1381,6.0));
let scene_blush_1396:f64=mix(scene_e_1389.v_skin,$get6430(scene_C_1381,3.0),0.55);let scene_out_1398:f64=((scene_e_1389.v_x0 < f64((f64(scene_a_1383.w) / f64(2.0))))?-(1.0):1.0);let scene_bx_1400:f64=((scene_out_1398 < f64(0.0))?(f64(scene_e_1389.v_x0) - f64(1.0)):scene_e_1389.v_x1);
scene_p_1377.px((f64(scene_a_1383.x) + f64(scene_bx_1400)),(f64((f64(scene_a_1383.y) + f64(scene_e_1389.v_y1))) + f64(1.0)),scene_blush_1396);
scene_p_1377.px((f64((f64(scene_a_1383.x) + f64(scene_bx_1400))) + f64(1.0)),(f64((f64(scene_a_1383.y) + f64(scene_e_1389.v_y1))) + f64(1.0)),scene_blush_1396);}}}
scene_hearts_1288(scene_p_1377,scene_C_1381,scene_a_1383,scene_t_1378,scene_o_1379.v_seed,false);
scene_hx_1402=0.0;scene_hy_1404=(f64(scene_a_1383.y) - f64(10.0));let scene_s_1406:f64=(f64(5.6) * f64(((f64(1.0) + f64((f64(0.24) * f64(scene_th_1387)))))));
{const $items6431=[[0.04,1.0],[0.26,0.6]];for(let $i6432:i32=0;$i6432<$items6431.length;$i6432++){const $bind6433:Array<f64>=$items6431[$i6432];let scene_t0_1409:f64=$bind6433[0];let scene_kk_1411:f64=$bind6433[1];{let scene_u_1413:f64=(f64(((f64(scene_ph_1385) - f64(scene_t0_1409)))) / f64(0.5));
if(($logical6434=(scene_u_1413 < f64(0.0)),$logical6434?true:(scene_u_1413 > f64(1.0))))continue;
let scene_S1_1415:f64=(f64(5.6) * f64(((f64(1.25) + f64((f64(1.3) * f64(scene_u_1413)))))));let scene_outer_1417:((a0:f64,a1:f64)=>string)=shared_shaped_site2_1210(shared_heartShape_1024,scene_S1_1415,0.0);let scene_inner_1419:((a0:f64,a1:f64)=>string)=shared_shaped_site3_1236(shared_heartShape_1024,(f64(scene_S1_1415) - f64(1.3)),0.0);let scene_E_1421:f64=(f64(Math.ceil((f64(scene_S1_1415) * f64(1.2)))) + f64(1.0));
{let scene_dy_1423:f64=-(scene_E_1421);for(;(scene_dy_1423 <= f64(scene_E_1421));scene_dy_1423++){let scene_dx_1425:f64=-(scene_E_1421);for(;(scene_dx_1425 <= f64(scene_E_1421));scene_dx_1425++)if(($logical6435=scene_outer_1417(scene_dx_1425,scene_dy_1423),($logical6435!="")?!((scene_inner_1419(scene_dx_1425,scene_dy_1423)!="")):false))scene_p_1377.dot((f64(scene_hx_1402) + f64(scene_dx_1425)),(f64(scene_hy_1404) + f64(scene_dy_1423)),((scene_u_1413 < f64(0.3))?$get6436(scene_C_1381,5.0):$get6437(scene_C_1381,4.0)),(f64((f64(((f64(1.0) - f64(scene_u_1413)))) * f64(scene_kk_1411))) * f64(1.3)));}}}}}
shared_icon_837(scene_p_1377,scene_hx_1402,scene_hy_1404,9.0,shared_shaped_site4_1262(shared_heartShape_1024,scene_s_1406,0.0),[$get6438(scene_C_1381,0.0),$get6439(scene_C_1381,2.0),$get6440(scene_C_1381,3.0),$get6441(scene_C_1381,4.0)]);
scene_p_1377.px((f64(scene_hx_1402) - f64(round((f64(scene_s_1406) * f64(0.55))))),(f64(scene_hy_1404) - f64(round((f64(scene_s_1406) * f64(0.45))))),$get6442(scene_C_1381,6.0));
scene_p_1377.px((f64((f64(scene_hx_1402) - f64(round((f64(scene_s_1406) * f64(0.55)))))) + f64(1.0)),(f64(scene_hy_1404) - f64(round((f64(scene_s_1406) * f64(0.45))))),$get6443(scene_C_1381,5.0));
scene_p_1377.px((f64(scene_hx_1402) - f64(round((f64(scene_s_1406) * f64(0.55))))),(f64((f64(scene_hy_1404) - f64(round((f64(scene_s_1406) * f64(0.45)))))) + f64(1.0)),$get6444(scene_C_1381,5.0));
scene_p_1377.glow(scene_hx_1402,scene_hy_1404,(f64(12.0) + f64((f64(6.0) * f64(scene_th_1387)))),$get6445(scene_C_1381,4.0),(f64(0.3) + f64((f64(0.4) * f64(scene_th_1387)))));
if((scene_th_1387 > f64(0.5)))sparkle(scene_p_1377,(f64(scene_hx_1402) + f64((f64(scene_s_1406) * f64(0.9)))),(f64(scene_hy_1404) - f64((f64(scene_s_1406) * f64(0.8)))),round((f64(3.0) * f64(scene_th_1387))),$get6446(scene_C_1381,5.0),$get6447(scene_C_1381,4.0),(f64(0.4) * f64(scene_th_1387)));
$cycle6448(scene_t_1378,scene_D_1294,8.0,(f64(scene_o_1379.v_seed) + f64(2.0)),scene_fn1429,scene_fn1436);}
function scene_fn1429(scene_r_1430:Rng=changetype<Rng>(0)):f64{return scene_r_1430.range(0.3,0.5);
return NaN;}
function scene_fn1436(scene_age_1437:f64=NaN,scene_life_1438:f64=NaN,scene_r_1439:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_an_1441:f64=scene_r_1439.range(0.0,TAU);let scene_d_1443:f64=scene_r_1439.range(8.0,15.0);let scene_u_1445:f64=(f64(scene_age_1437) / f64(scene_life_1438));
sparkle(scene_p_1377,(f64(scene_hx_1402) + f64((f64(cos(scene_an_1441)) * f64(scene_d_1443)))),(f64(scene_hy_1404) + f64((f64((f64(sin(scene_an_1441)) * f64(scene_d_1443))) * f64(0.8)))),round((f64(1.6) * f64(sin((f64(Math.PI) * f64(scene_u_1445)))))),$get6449(scene_C_1381,5.0),$get6450(scene_C_1381,4.0),(f64(0.3) * f64(sin((f64(Math.PI) * f64(scene_u_1445))))));}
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
let support_PF_612:Record2011=$object6451(1.0,2.0,4.0);
let support_B_614:Record2023=$object6452(0.0,1.0,2.0);
let shared_SHAPES_845:Map<MaskBits,Record3616|null>=new Map<MaskBits,Record3616|null>();
let shared_colorAt_910:((a0:MaskActor,a1:f64,a2:f64)=>f64)=shared_fn916;
let shared_shaped_998:((a0:((a0:f64,a1:f64)=>f64),a1:f64,a2:f64)=>((a0:f64,a1:f64)=>string))=shared_fn1004;
let shared_heartShape_1024:((a0:f64,a1:f64)=>bool)=shared_fn1029;
let shared_EYES_1033:Map<MaskBits,Array<Record4126>|null>=new Map<MaskBits,Array<Record4126>|null>();
let shared_shaped_site2_1210:((a0:((a0:f64,a1:f64)=>bool),a1:f64,a2:f64)=>((a0:f64,a1:f64)=>string))=shared_fn1216;
let shared_shaped_site3_1236:((a0:((a0:f64,a1:f64)=>bool),a1:f64,a2:f64)=>((a0:f64,a1:f64)=>string))=shared_fn1242;
let shared_shaped_site4_1262:((a0:((a0:f64,a1:f64)=>bool),a1:f64,a2:f64)=>((a0:f64,a1:f64)=>string))=shared_fn1268;
let scene_D_1294:f64=2.4;let scene_BEAT_1296:f64=(f64(scene_D_1294) / f64(2.0));
let scene_HEART5_1298:((a0:f64,a1:f64)=>string)=shared_bitmap_site0_841([".#.#.","#####","#####",".###.","..#.."]);
let scene_HEART7_1300:((a0:f64,a1:f64)=>string)=shared_bitmap_site1_843([".##.##.","#######","#######",".#####.","..###..","...#..."]);
let scene_thump_1302:((a0:f64)=>f64)=scene_fn1306;
function $array6242(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6243():Record470{const r=new Record470();return r;}
function $get6245(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6246(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6248(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6252(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push6253(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6254():Record511{const r=new Record511();return r;}
function $get6256(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6258(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object6260(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6263(a0:f64):Record1934{const r=new Record1934();r.v_length=a0;return r;}
function $from6265(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6267(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6268(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6269(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6271(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6272(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6273(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6274(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6275(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6276():Record2854{const r=new Record2854();return r;}
function $array6277(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6284(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6286(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6302(a0:f64,a1:f64,a2:((a0:f64,a1:f64)=>bool),a3:Array<Array<f64>>,a4:Array<Array<f64>>,a5:Array<Array<f64>>,a6:Array<Array<f64>>,a7:Array<f64>,a8:Array<Array<f64>>):Record3616|null{const r=new Record3616();r.v_w=a0;r.v_h=a1;r.v_on=a2;r.v_body=a3;r.v_up=a4;r.v_side=a5;r.v_outline=a6;r.v_top=a7;r.v_rows=a8;return r;}
function $get6307(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6309(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6310(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6311(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6315(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $key6316(a:Record956|null,k:string):f64{return NaN;}
function $key6317(a:Record956|null,k:string):f64{return NaN;}
function $key6319(a:Record956|null,k:string):f64{return NaN;}
function $get6321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6324(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6325(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6330(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6335(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Record4126)):Array<Record4126>|null{const out=new Array<Record4126>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6356(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6357(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $variadic6359(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic6360(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $variadic6361(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic6362(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $object6358(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>>):Record4126{const r=new Record4126();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;return r;}
function $array6371(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $get6375(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6376(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $spread6377(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $spread6378(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $object6384(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>>,a5:f64):Record4126{const r=new Record4126();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;r.v_skin=a5;return r;}
function $get6391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6392(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6396(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6397(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6398(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6402(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6403(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6407(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $cycle6408(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get6409(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6410(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6411(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6412(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6414(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6415(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6416(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6417(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6418(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6420(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6427(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6428(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6429(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6430(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6436(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6437(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6438(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6439(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6441(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6442(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6443(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6444(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6445(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6446(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6447(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle6448(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get6449(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6450(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6451(a0:f64,a1:f64,a2:f64):Record2011{const r=new Record2011();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6452(a0:f64,a1:f64,a2:f64):Record2023{const r=new Record2023();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6454(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2068|null,a12:f64,a13:f64):Record2068|null{const r=new Record2068();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6456(a:Array<Record2068|null>,i:f64):Record2068|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array6463(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6465(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6466(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6467(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6468(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6469(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6470():Record2033{const r=new Record2033();return r;}

export function drawNative(time:f64):void{const o=new Record1446();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_seed=PARAM[1];scene_drawBack_1290(canvas,time%2.4,o);scene_draw_1292(canvas,time%2.4,o);}
