// Native port of status/cursed; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1844{v_length:f64=NaN;}
class Record2764{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1180{v_h:f64=NaN;v_rows:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_w:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_body:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_up:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_side:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:Array<f64>=changetype<Array<f64>>(0);}
class Record954{v_e:f64=NaN;v_E:f64=NaN;}
class Record3914{v_x0:f64=NaN;v_x1:f64=NaN;v_y0:f64=NaN;v_y1:f64=NaN;v_px:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_skin:f64=NaN;}
class Record1356{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1978|null>=changetype<Array<Record1978|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1943=$object6463()){(this.v_list = []);
(this.v_ground = ($nullish6464=support_opts_622.v_ground,($nullish6464==null?(support_fn625):$nullish6464)));}
add(support_b_632:Record1978|null=null):void{let support_life_634:f64=($nullish6446=support_b_632!.v_life,(isNaN($nullish6446)?1.0:$nullish6446));
this.v_list.push($object6447(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1978|null=$get6449(this.v_list,support_i_646);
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
if(($logical6451=($logical6450=(support_b_648!.v_g <= f64(0.0)),$logical6450?true:(support_b_648!.v_y < f64(support_floor_650))),$logical6451?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical6452=(support_b_648!.v_bounce > f64(0.0)),$logical6452?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items6453=this.v_list;for(let $i6454:i32=0;$i6454<$items6453.length;$i6454++){let support_b_660:Record1978|null=$items6453[$i6454];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array6456(((($nullish6457=support_b_660!.v_ramp,($nullish6457==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6457))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get6458(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get6459(support_R_670,(f64(support_n_672) - f64(1.0))):$get6460(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get6461(support_R_670,(f64(support_n_672) - f64(3.0))):$get6462(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1921{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1933{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1978{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1943{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6227:bool=false;
let $logical6236:f64=NaN;
let $logical6237:f64=NaN;
let $logical6256:bool=false;
let $nullish6264:f64=NaN;
let $nullish6265:f64=NaN;
let $logical6266:bool=false;
let $logical6267:bool=false;
let $logical6268:bool=false;
let $logical6269:bool=false;
let $logical6271:bool=false;
let $logical6273:bool=false;
let $logical6274:bool=false;
let $logical6276:bool=false;
let $logical6283:bool=false;
let $logical6284:bool=false;
let $logical6285:bool=false;
let $logical6286:f64=NaN;
let $logical6290:bool=false;
let $logical6291:bool=false;
let $logical6292:bool=false;
let $logical6294:bool=false;
let $logical6298:bool=false;
let $logical6299:bool=false;
let $logical6300:bool=false;
let $logical6304:Record954|null=null;
let $logical6306:bool=false;
let $logical6308:bool=false;
let $logical6312:bool=false;
let $logical6313:bool=false;
let $logical6314:bool=false;
let $logical6315:f64=NaN;
let $logical6323:bool=false;
let $logical6332:bool=false;
let $logical6333:bool=false;
let $logical6334:bool=false;
let $logical6337:bool=false;
let $logical6351:f64=NaN;
let $logical6352:bool=false;
let $logical6354:bool=false;
let $nullish6355:f64=NaN;
let $logical6361:f64=NaN;
let $logical6362:bool=false;
let $logical6367:bool=false;
let $logical6368:bool=false;
let $logical6369:bool=false;
let $logical6370:bool=false;
let $logical6371:bool=false;
let $logical6372:bool=false;
let $logical6377:bool=false;
let $logical6381:bool=false;
let $logical6382:bool=false;
let $logical6383:bool=false;
let $nullish6388:Array<f64>|null=null;
let $logical6402:bool=false;
let $logical6421:bool=false;
let $logical6422:bool=false;
let $logical6443:bool=false;
let $nullish6446:f64=NaN;
let $logical6450:bool=false;
let $logical6451:bool=false;
let $logical6452:bool=false;
let $nullish6455:Array<f64>=changetype<Array<f64>>(0);
let $nullish6457:Array<f64>=changetype<Array<f64>>(0);
let $nullish6464:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_f_1328:f64=NaN;
let scene_glitch_1326:f64=NaN;
let scene_rx_1263:f64=NaN;
let scene_cx_1261:f64=NaN;
let scene_C_1250:Array<f64>=changetype<Array<f64>>(0);
let scene_front_1193:bool=false;
let scene_t_1191:f64=NaN;
let scene_S_1190:Record1180|null=null;
let scene_a_1189:MaskActor=changetype<MaskActor>(0);
let scene_C_1188:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1187:Writer=changetype<Writer>(0);
let shared_oy_1128:f64=NaN;
let shared_ox_1126:f64=NaN;
let shared_w_1124:f64=NaN;
let shared_h_1122:f64=NaN;
let shared_flip_1120:bool=false;
let shared_k_1119:f64=NaN;
let shared_rows_1118:Array<string>=changetype<Array<string>>(0);
let shared_dy_1088:f64=NaN;
let shared_dx_1086:f64=NaN;
let shared_y_1083:f64=NaN;
let shared_x_1081:f64=NaN;
let shared_col_1017:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_S_1013:Record1180|null=null;
let shared_a_1001:MaskActor=changetype<MaskActor>(0);
let shared_inside_962:((a0:f64,a1:f64)=>string)=changetype<((a0:f64,a1:f64)=>string)>(0);
let shared_oy_934:f64=NaN;
let shared_ox_932:f64=NaN;
let shared_w_930:f64=NaN;
let shared_h_928:f64=NaN;
let shared_flip_926:bool=false;
let shared_k_925:f64=NaN;
let shared_rows_924:Array<string>=changetype<Array<string>>(0);
let shared_data_859:Uint8Array=changetype<Uint8Array>(0);
let shared_h_857:f64=NaN;
let shared_w_855:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical6227=(numbers_t_412 <= f64(numbers_t0_413)),$logical6227?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6228((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object6229()):Array<Array<f64>|null>{const $bind6230:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind6230.v_jag)?0.22:$bind6230.v_jag);let shape_depth_482:f64=(isNaN($bind6230.v_depth)?5.0:$bind6230.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get6231(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind6233:Array<f64>|null=$get6232(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind6233![0];let shape_ay_495:f64=$bind6233![1];const $bind6235:Array<f64>|null=$get6234(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind6235![0];let shape_by_500:f64=$bind6235![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push6239(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical6236=shape_L_506,truth($logical6236)?$logical6236:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical6237=shape_L_506,truth($logical6237)?$logical6237:1.0)))))) * f64(shape_off_508))))],$get6238(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object6240()):Array<Array<Array<f64>|null>>{const $bind6241:Record511=$arg2;let shape_count_518:f64=(isNaN($bind6241.v_count)?3.0:$bind6241.v_count);let shape_len_520:f64=(isNaN($bind6241.v_len)?20.0:$bind6241.v_len);let shape_jag_522:f64=(isNaN($bind6241.v_jag)?0.3:$bind6241.v_jag);let shape_spread_524:f64=(isNaN($bind6241.v_spread)?0.9:$bind6241.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind6243:Array<f64>|null=$get6242(shape_path_516,shape_i_530);let shape_x_533:f64=$bind6243![0];let shape_y_535:f64=$bind6243![1];const $bind6245:Array<f64>|null=$get6244(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind6245![0];let shape_py_540:f64=$bind6245![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object6246(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from6251(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array6253((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get6254(support_R_704,(f64(support_n_706) - f64(2.0))):$get6255(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical6256=(support_r_736 <= f64(0.0)),$logical6256?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array6257((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get6258(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get6259(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get6260(support_R_747,(f64(support_n_749) - f64(3.0))):$get6261(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2764=$object6262()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array6263((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish6264=support_opts_783.v_a,(isNaN($nullish6264)?1.0:$nullish6264));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish6265=support_opts_783.v_glint,(isNaN($nullish6265)?-(1.0):$nullish6265));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical6269=($logical6267=($logical6266=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical6266?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical6267?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical6269?true:(($logical6268=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical6268?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get6270(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical6271=(support_glint_802 >= f64(0.0)),$logical6271?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get6272(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical6274=($logical6273=(support_u_813 >= f64(0.0)),$logical6273?(support_u_813 <= f64(1.0)):false),$logical6274?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shape_833(shared_a_848:MaskActor=changetype<MaskActor>(0)):Record1180|null{let shared_m_850:MaskBits=shared_a_848.mask;
let shared_s_852:Record1180|null=(shared_SHAPES_843.has(shared_m_850)?shared_SHAPES_843.get(shared_m_850):null);
if((shared_s_852!=null))return shared_s_852;
const $bind6275:MaskBits=shared_m_850;shared_w_855=$bind6275.w;shared_h_857=$bind6275.h;shared_data_859=$bind6275.data;let shared_on_861:((a0:f64,a1:f64)=>bool)=shared_fn866;
let shared_body_870:Array<Array<f64>>=[];let shared_up_872:Array<Array<f64>>=[];let shared_side_874:Array<Array<f64>>=[];let shared_outline_876:Array<Array<f64>>=[];let shared_top_878:Array<f64>=[];let shared_rows_880:Array<Array<f64>|null>=[];
{let shared_x_882:f64=0.0;for(;(shared_x_882 < f64(shared_w_855));shared_x_882++){let shared_y_884:f64=0.0;
while(($logical6276=(shared_y_884 < f64(shared_h_857)),$logical6276?!(shared_on_861(shared_x_882,shared_y_884)):false))shared_y_884++;
shared_top_878.push(((shared_y_884 < f64(shared_h_857))?shared_y_884:-(1.0)));}}
{let shared_y_886:f64=0.0;for(;(shared_y_886 < f64(shared_h_857));shared_y_886++){let shared_l_888:f64=-(1.0);let shared_r_890:f64=-(1.0);
{let shared_x_892:f64=0.0;for(;(shared_x_892 < f64(shared_w_855));shared_x_892++){if(!(shared_on_861(shared_x_892,shared_y_886)))continue;
if((shared_l_888 < f64(0.0)))(shared_l_888 = shared_x_892);
(shared_r_890 = shared_x_892);
shared_body_870.push([shared_x_892,shared_y_886]);
if(!(shared_on_861(shared_x_892,(f64(shared_y_886) - f64(1.0)))))shared_up_872.push([shared_x_892,shared_y_886]);
if(!(shared_on_861((f64(shared_x_892) - f64(1.0)),shared_y_886)))shared_side_874.push([shared_x_892,shared_y_886,-(1.0)]);
if(!(shared_on_861((f64(shared_x_892) + f64(1.0)),shared_y_886)))shared_side_874.push([shared_x_892,shared_y_886,1.0]);}}
shared_rows_880.push([shared_l_888,shared_r_890]);}}
{let shared_y_894:f64=-(1.0);for(;(shared_y_894 <= f64(shared_h_857));shared_y_894++){let shared_x_896:f64=-(1.0);for(;(shared_x_896 <= f64(shared_w_855));shared_x_896++){if(shared_on_861(shared_x_896,shared_y_894))continue;
let shared_nx_898:f64=0.0;let shared_ny_900:f64=0.0;
{let shared_dy_902:f64=-(1.0);for(;(shared_dy_902 <= f64(1.0));shared_dy_902++){let shared_dx_904:f64=-(1.0);for(;(shared_dx_904 <= f64(1.0));shared_dx_904++)if(shared_on_861((f64(shared_x_896) + f64(shared_dx_904)),(f64(shared_y_894) + f64(shared_dy_902))))(((shared_nx_898 -= shared_dx_904)) , ((shared_ny_900 -= shared_dy_902)));}}
if(($logical6285=($logical6284=($logical6283=shared_on_861((f64(shared_x_896) - f64(1.0)),shared_y_894),$logical6283?true:shared_on_861((f64(shared_x_896) + f64(1.0)),shared_y_894)),$logical6284?true:shared_on_861(shared_x_896,(f64(shared_y_894) - f64(1.0)))),$logical6285?true:shared_on_861(shared_x_896,(f64(shared_y_894) + f64(1.0))))){let shared_l_906:f64=($logical6286=hypot(shared_nx_898,shared_ny_900),truth($logical6286)?$logical6286:1.0);
shared_outline_876.push([shared_x_896,shared_y_894,(f64(shared_nx_898) / f64(shared_l_906)),(f64(shared_ny_900) / f64(shared_l_906))]);}}}}
(shared_s_852 = $object6288(shared_w_855,shared_h_857,shared_on_861,shared_body_870,shared_up_872,shared_side_874,shared_outline_876,shared_top_878,shared_rows_880));
shared_SHAPES_843.set(shared_m_850,shared_s_852);
return shared_s_852;
return null;}
function shared_fn866(shared_x_867:f64=NaN,shared_y_868:f64=NaN):bool{return ($logical6294=($logical6292=($logical6291=($logical6290=(shared_x_867 >= f64(0.0)),$logical6290?(shared_y_868 >= f64(0.0)):false),$logical6291?(shared_x_867 < f64(shared_w_855)):false),$logical6292?(shared_y_868 < f64(shared_h_857)):false),$logical6294?($get6293(shared_data_859,(f64((f64(shared_y_868) * f64(shared_w_855))) + f64(shared_x_867))) > f64(0.0)):false);
return false;}
function shared_fn914(shared_a_915:MaskActor=changetype<MaskActor>(0),shared_x_916:f64=NaN,shared_y_917:f64=NaN):f64{return (((shared_a_915.pixels!=null)?$get6295(shared_a_915.pixels,(f64((f64(shared_y_917) * f64(shared_a_915.mask.w))) + f64(shared_x_916))):(truth($get6296(shared_a_915.mask.data,(f64((f64(shared_y_917) * f64(shared_a_915.mask.w))) + f64(shared_x_916))))?4285229931.0:0.0)));
return NaN;}
function shared_bitmap_835($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string){shared_rows_924=$arg0;shared_k_925=$arg1;shared_flip_926=$arg2;shared_h_928=shared_rows_924.length;shared_w_930=$get6297(shared_rows_924,0.0).length;shared_ox_932=Math.floor((f64(((f64(shared_w_930) * f64(shared_k_925)))) / f64(2.0)));shared_oy_934=Math.floor((f64(((f64(shared_h_928) * f64(shared_k_925)))) / f64(2.0)));
return shared_fn939;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn939(shared_dx_940:f64=NaN,shared_dy_941:f64=NaN):string{let shared_bx_943:f64=Math.floor((f64(((f64(shared_dx_940) + f64(shared_ox_932)))) / f64(shared_k_925)));
let shared_by_945:f64=Math.floor((f64(((f64(shared_dy_941) + f64(shared_oy_934)))) / f64(shared_k_925)));
if(($logical6300=($logical6299=($logical6298=(shared_bx_943 < f64(0.0)),$logical6298?true:(shared_by_945 < f64(0.0))),$logical6299?true:(shared_bx_943 >= f64(shared_w_930))),$logical6300?true:(shared_by_945 >= f64(shared_h_928))))return "";
if(shared_flip_926)(shared_bx_943 = (f64((f64(shared_w_930) - f64(1.0))) - f64(shared_bx_943)));
let shared_c_947:string=$get6301(shared_rows_924,shared_by_945)[i32(shared_bx_943)];
return ((shared_c_947 == ".")?"":shared_c_947);
return "";}
function shared_icon_837(shared_p_958:Writer=changetype<Writer>(0),shared_x_959:f64=NaN,shared_y_960:f64=NaN,shared_ext_961:f64=NaN,$arg4:((a0:f64,a1:f64)=>string)=changetype<((a0:f64,a1:f64)=>string)>(0),shared_R_963:Array<f64>=changetype<Array<f64>>(0),shared_a_964:f64=1.0,shared_paint_965:Record954|null=null):void{shared_inside_962=$arg4;let shared_X_967:f64=round(shared_x_959);let shared_Y_969:f64=round(shared_y_960);let shared_at_971:((a0:f64,a1:f64)=>bool)=shared_fn976;
{let shared_dy_980:f64=(f64(-(shared_ext_961)) - f64(1.0));for(;(shared_dy_980 <= f64((f64(shared_ext_961) + f64(1.0))));shared_dy_980++){let shared_dx_982:f64=(f64(-(shared_ext_961)) - f64(1.0));for(;(shared_dx_982 <= f64((f64(shared_ext_961) + f64(1.0))));shared_dx_982++){let shared_ch_984:string=shared_inside_962(shared_dx_982,shared_dy_980);
let shared_c_986:f64=NaN;
if((shared_ch_984!="")){if(($logical6304=shared_paint_965,(changetype<usize>($logical6304)!=0)?!isNaN($key6303(shared_paint_965,shared_ch_984)):false))(shared_c_986 = $key6305(shared_paint_965,shared_ch_984));else {let shared_top_988:bool=!(shared_at_971(shared_dx_982,(f64(shared_dy_980) - f64(1.0))));let shared_left_990:bool=!(shared_at_971((f64(shared_dx_982) - f64(1.0)),shared_dy_980));let shared_bottom_992:bool=!(shared_at_971(shared_dx_982,(f64(shared_dy_980) + f64(1.0))));let shared_right_994:bool=!(shared_at_971((f64(shared_dx_982) + f64(1.0)),shared_dy_980));
(shared_c_986 = (($logical6306=shared_top_988,$logical6306?true:shared_left_990)?$get6307(shared_R_963,3.0):(($logical6308=shared_bottom_992,$logical6308?true:shared_right_994)?$get6309(shared_R_963,1.0):$get6310(shared_R_963,2.0))));}}else if(($logical6315=$get6311(shared_R_963,0.0),truth($logical6315)?(($logical6314=($logical6313=($logical6312=shared_at_971((f64(shared_dx_982) - f64(1.0)),shared_dy_980),$logical6312?true:shared_at_971((f64(shared_dx_982) + f64(1.0)),shared_dy_980)),$logical6313?true:shared_at_971(shared_dx_982,(f64(shared_dy_980) - f64(1.0)))),$logical6314?true:shared_at_971(shared_dx_982,(f64(shared_dy_980) + f64(1.0))))):false))(shared_c_986 = $get6316(shared_R_963,0.0));else continue;
shared_p_958.dot((f64(shared_X_967) + f64(shared_dx_982)),(f64(shared_Y_969) + f64(shared_dy_980)),shared_c_986,shared_a_964);}}}}
function shared_fn976(shared_dx_977:f64=NaN,shared_dy_978:f64=NaN):bool{return !(!((shared_inside_962(shared_dx_977,shared_dy_978)!="")));
return false;}
function shared_eyes_839($arg0:MaskActor=changetype<MaskActor>(0)):Array<Record3914>|null{shared_a_1001=$arg0;let shared_list_1003:Array<Record3914>|null=(shared_EYES_996.has(shared_a_1001.mask)?shared_EYES_996.get(shared_a_1001.mask):null);
if((shared_list_1003!=null))return shared_list_1003;
if((shared_a_1001.eyes!=null)){(shared_list_1003 = $array6317((shared_a_1001.eyes)!,shared_fn1007));
shared_EYES_996.set(shared_a_1001.mask,shared_list_1003);
return shared_list_1003;}
shared_S_1013=shared_shape_833(shared_a_1001);let shared_W_1015:f64=shared_S_1013!.v_w;shared_col_1017=shared_fn1022;
let shared_dark_1026:((a0:f64,a1:f64)=>bool)=shared_fn1031;
let shared_seen_1035:Set<f64>=new Set<f64>();
(shared_list_1003 = []);
{const $items6319=shared_S_1013!.v_body;for(let $i6320:i32=0;$i6320<$items6319.length;$i6320++){const $bind6321:Array<f64>=$items6319[$i6320];let shared_x0_1038:f64=$bind6321[0];let shared_y0_1040:f64=$bind6321[1];{if(($logical6323=shared_seen_1035.has((f64((f64(shared_y0_1040) * f64(shared_W_1015))) + f64(shared_x0_1038))),$logical6323?true:!(shared_dark_1026(shared_x0_1038,shared_y0_1040))))continue;
let shared_px_1042:Array<Array<f64>>=[];let shared_q_1044:Array<Array<f64>>=[[shared_x0_1038,shared_y0_1040]];
shared_seen_1035.add((f64((f64(shared_y0_1040) * f64(shared_W_1015))) + f64(shared_x0_1038)));
while(truth(shared_q_1044.length)){const $bind6326:Array<f64>=shared_q_1044.pop();let shared_x_1047:f64=$bind6326[0];let shared_y_1049:f64=$bind6326[1];
shared_px_1042.push([shared_x_1047,shared_y_1049]);
{const $items6328=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i6329:i32=0;$i6329<$items6328.length;$i6329++){const $bind6330:Array<f64>=$items6328[$i6329];let shared_dx_1052:f64=$bind6330[0];let shared_dy_1054:f64=$bind6330[1];{let shared_nx_1056:f64=(f64(shared_x_1047) + f64(shared_dx_1052));let shared_ny_1058:f64=(f64(shared_y_1049) + f64(shared_dy_1054));let shared_k_1060:f64=(f64((f64(shared_ny_1058) * f64(shared_W_1015))) + f64(shared_nx_1056));
if(($logical6334=shared_seen_1035.has(shared_k_1060),$logical6334?true:!((($logical6333=shared_dark_1026(shared_nx_1056,shared_ny_1058),$logical6333?true:(($logical6332=shared_S_1013!.v_on(shared_nx_1056,shared_ny_1058),$logical6332?(luma(shared_col_1017(shared_nx_1056,shared_ny_1058)) > f64(0.95)):false)))))))continue;
shared_seen_1035.add(shared_k_1060);
shared_q_1044.push([shared_nx_1056,shared_ny_1058]);}}}}
if(($logical6337=(shared_px_1042.length < f64(2.0)),$logical6337?true:(shared_px_1042.length > f64(14.0))))continue;
let shared_xs_1062:Array<f64>=$array6338((shared_px_1042)!,shared_fn1066);let shared_ys_1069:Array<f64>=$array6339((shared_px_1042)!,shared_fn1073);let shared_counts_1076:Map<f64,f64>=new Map<f64,f64>();
let shared_e_1078:Record3914=$object6340($variadic6341(shared_xs_1062),$variadic6342(shared_xs_1062),$variadic6343(shared_ys_1069),$variadic6344(shared_ys_1069),shared_px_1042);
{const $items6345=shared_px_1042;for(let $i6346:i32=0;$i6346<$items6345.length;$i6346++){const $bind6347:Array<f64>=$items6345[$i6346];shared_x_1081=$bind6347[0];shared_y_1083=$bind6347[1];{const $items6348=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)],[2.0,0.0],[-(2.0),0.0]];for(let $i6349:i32=0;$i6349<$items6348.length;$i6349++){const $bind6350:Array<f64>=$items6348[$i6349];shared_dx_1086=$bind6350[0];shared_dy_1088=$bind6350[1];{let shared_c_1090:f64=shared_col_1017((f64(shared_x_1081) + f64(shared_dx_1086)),(f64(shared_y_1083) + f64(shared_dy_1088)));let shared_l_1092:f64=luma(shared_c_1090);
if(($logical6354=($logical6352=($logical6351=shared_c_1090,truth($logical6351)?(shared_l_1092 > f64(0.5)):false),$logical6352?(shared_l_1092 < f64(0.95)):false),$logical6354?!($array6353((shared_px_1042)!,shared_fn1096)):false))shared_counts_1076.set(shared_c_1090,(f64((($nullish6355=(shared_counts_1076.has(shared_c_1090)?shared_counts_1076.get(shared_c_1090):NaN),(isNaN($nullish6355)?0.0:$nullish6355)))) + f64(1.0)));}}}}}
(shared_e_1078.v_skin = $get6357($get6358(stableSort<Array<f64>|null>((($spread6360(shared_counts_1076))!),shared_fn1102),0.0),0.0));
if(($logical6362=($logical6361=shared_e_1078.v_skin,truth($logical6361)?((f64(shared_e_1078.v_x1) - f64(shared_e_1078.v_x0)) <= f64(4.0)):false),$logical6362?((f64(shared_e_1078.v_y1) - f64(shared_e_1078.v_y0)) <= f64(5.0)):false))shared_list_1003!.push(shared_e_1078);}}}
stableSort<Record3914>(((shared_list_1003)!),shared_fn1109);
if((shared_list_1003!.length > f64(2.0)))(shared_list_1003 = []);
shared_EYES_996.set(shared_a_1001.mask,shared_list_1003);
return shared_list_1003;
return null;}
function shared_fn1007($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Record3914{const $bind6365:Array<f64>=$arg0;let shared_x_1009:f64=$bind6365[0];let shared_y_1011:f64=$bind6365[1];return ($object6366(shared_x_1009,shared_x_1009,shared_y_1011,(f64(shared_y_1011) + f64(1.0)),[[shared_x_1009,shared_y_1011],[shared_x_1009,(f64(shared_y_1011) + f64(1.0))]],shared_colorAt_908(shared_a_1001,shared_x_1009,shared_y_1011)));
return changetype<Record3914>(0);}
function shared_fn1022(shared_x_1023:f64=NaN,shared_y_1024:f64=NaN):f64{return ((shared_S_1013!.v_on(shared_x_1023,shared_y_1024)?shared_colorAt_908(shared_a_1001,shared_x_1023,shared_y_1024):0.0));
return NaN;}
function shared_fn1031(shared_x_1032:f64=NaN,shared_y_1033:f64=NaN):bool{return ($logical6372=($logical6371=($logical6370=($logical6369=($logical6368=($logical6367=shared_S_1013!.v_on(shared_x_1032,shared_y_1033),$logical6367?(shared_y_1033 < f64((f64(shared_S_1013!.v_h) * f64(0.4)))):false),$logical6368?(luma(shared_col_1017(shared_x_1032,shared_y_1033)) < f64(0.15)):false),$logical6369?shared_S_1013!.v_on((f64(shared_x_1032) - f64(1.0)),shared_y_1033):false),$logical6370?shared_S_1013!.v_on((f64(shared_x_1032) + f64(1.0)),shared_y_1033):false),$logical6371?shared_S_1013!.v_on(shared_x_1032,(f64(shared_y_1033) - f64(1.0))):false),$logical6372?shared_S_1013!.v_on(shared_x_1032,(f64(shared_y_1033) + f64(1.0))):false);
return false;}
function shared_fn1066(shared_p_1067:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return $get6373(shared_p_1067,0.0);
return NaN;}
function shared_fn1073(shared_p_1074:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return $get6374(shared_p_1074,1.0);
return NaN;}
function shared_fn1096(shared_p_1097:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{return ($logical6377=($get6375(shared_p_1097,0.0) == (f64(shared_x_1081) + f64(shared_dx_1086))),$logical6377?($get6376(shared_p_1097,1.0) == (f64(shared_y_1083) + f64(shared_dy_1088))):false);
return false;}
function shared_fn1102(shared_p_1103:Array<f64>|null=null,shared_q_1104:Array<f64>|null=null):f64{return (f64($get6378(shared_q_1104,1.0)) - f64($get6379(shared_p_1103,1.0)));
return NaN;}
function shared_fn1109(shared_p_1110:Record3914=changetype<Record3914>(0),shared_q_1111:Record3914=changetype<Record3914>(0)):f64{return (f64(shared_p_1110.v_x0) - f64(shared_q_1111.v_x0));
return NaN;}
function shared_bitmap_site0_841($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string){shared_rows_1118=$arg0;shared_k_1119=$arg1;shared_flip_1120=$arg2;shared_h_1122=shared_rows_1118.length;shared_w_1124=$get6380(shared_rows_1118,0.0).length;shared_ox_1126=Math.floor((f64(((f64(shared_w_1124) * f64(shared_k_1119)))) / f64(2.0)));shared_oy_1128=Math.floor((f64(((f64(shared_h_1122) * f64(shared_k_1119)))) / f64(2.0)));
return shared_fn1133;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn1133(shared_dx_1134:f64=NaN,shared_dy_1135:f64=NaN):string{let shared_bx_1137:f64=Math.floor((f64(((f64(shared_dx_1134) + f64(shared_ox_1126)))) / f64(shared_k_1119)));
let shared_by_1139:f64=Math.floor((f64(((f64(shared_dy_1135) + f64(shared_oy_1128)))) / f64(shared_k_1119)));
if(($logical6383=($logical6382=($logical6381=(shared_bx_1137 < f64(0.0)),$logical6381?true:(shared_by_1139 < f64(0.0))),$logical6382?true:(shared_bx_1137 >= f64(shared_w_1124))),$logical6383?true:(shared_by_1139 >= f64(shared_h_1122))))return "";
if(shared_flip_1120)(shared_bx_1137 = (f64((f64(shared_w_1124) - f64(1.0))) - f64(shared_bx_1137)));
let shared_c_1141:string=$get6384(shared_rows_1118,shared_by_1139)[i32(shared_bx_1137)];
return ((shared_c_1141 == ".")?"":shared_c_1141);
return "";}
function scene_fn1165(scene_t_1166:f64=NaN):f64{return (f64(0.3) + f64((f64(0.12) * f64(sin((f64(((f64(scene_t_1166) / f64(scene_D_1149)))) * f64(TAU)))))));
return NaN;}
function scene_fn1174(scene_x_1175:f64=NaN,scene_t_1176:f64=NaN,scene_seed_1177:f64=NaN):f64{return (f64(scene_tide_1161(scene_t_1176)) + f64((f64(0.13) * f64(tileFbm((f64(scene_x_1175) * f64(0.35)),(f64(((f64(scene_t_1176) / f64(scene_D_1149)))) * f64(4.0)),0.0,4.0,scene_seed_1177,2.0)))));
return NaN;}
function scene_trails_1143($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:MaskActor=changetype<MaskActor>(0),$arg3:Record1180|null=null,$arg4:f64=NaN,scene_seed_1192:f64=NaN,$arg6:bool=false):void{scene_p_1187=$arg0;scene_C_1188=$arg1;scene_a_1189=$arg2;scene_S_1190=$arg3;scene_t_1191=$arg4;scene_front_1193=$arg6;let scene_spots_1195:Array<Array<f64>>=[[0.12,-(1.0)],[0.1,1.0],[0.5,-(1.0)],[0.48,1.0]];
$array6385((scene_spots_1195)!,scene_fn1200);}
function scene_fn1200($arg0:Array<f64>=changetype<Array<f64>>(0),scene_j_1205:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):void{const $bind6386:Array<f64>=$arg0;let scene_q_1202:f64=$bind6386[0];let scene_side_1204:f64=$bind6386[1];if(((((f64(scene_j_1205) % f64(2.0)) == 0.0)) != scene_front_1193))return;
let scene_my_1207:f64=round((f64(scene_S_1190!.v_h) * f64(scene_q_1202)));const $bind6389:Array<f64>|null=($nullish6388=$get6387(scene_S_1190!.v_rows,scene_my_1207),($nullish6388==null?[0.0,0.0]:$nullish6388));let scene_l_1210:f64=$bind6389![0];let scene_r_1212:f64=$bind6389![1];
let scene_x0_1214:f64=(f64(scene_a_1189.x) + f64((((scene_side_1204 < f64(0.0))?scene_l_1210:(f64(scene_r_1212) + f64(1.0))))));let scene_y0_1216:f64=(f64(scene_a_1189.y) + f64(scene_my_1207));let scene_life_1218:f64=1.6;let scene_n_1220:f64=18.0;
{let scene_i_1222:f64=(f64(scene_n_1220) - f64(1.0));for(;(scene_i_1222 >= f64(0.0));scene_i_1222--){let scene_age_1224:f64=(f64(((f64(((f64(((f64((f64(scene_t_1191) - f64((f64(((f64(scene_i_1222) / f64(scene_n_1220)))) * f64(scene_D_1149))))) - f64((f64(scene_j_1205) * f64(0.37)))))) % f64(scene_D_1149)))) + f64(scene_D_1149)))) % f64(scene_D_1149));let scene_tb_1226:f64=(f64(scene_t_1191) - f64(scene_age_1224));let scene_u_1228:f64=(f64(scene_age_1224) / f64(scene_life_1218));
if((scene_u_1228 >= f64(1.0)))continue;
let scene_sway_1230:f64=(f64((f64(sin((f64((f64((f64(((f64(scene_tb_1226) / f64(scene_D_1149)))) * f64(TAU))) * f64(2.0))) + f64((f64(scene_j_1205) * f64(1.7)))))) * f64(4.0))) * f64(Math.min(1.0,(f64(scene_u_1228) * f64(1.6)))));
let scene_x_1232:f64=(f64((f64((f64(scene_x0_1214) + f64((f64((f64(scene_side_1204) * f64(scene_u_1228))) * f64(7.0))))) + f64(scene_sway_1230))) + f64((f64((f64(((f64(rand(scene_i_1222,scene_j_1205,71.0)) - f64(0.5)))) * f64(2.5))) * f64(scene_u_1228))));let scene_y_1234:f64=(f64((f64(scene_y0_1216) - f64((f64(scene_age_1224) * f64(19.0))))) - f64((f64((f64(5.0) * f64(scene_u_1228))) * f64(scene_u_1228))));
let scene_rad_1236:f64=(f64(((f64(1.3) + f64((f64(3.6) * f64(((f64(1.0) - f64(pow((f64(1.0) - f64(scene_u_1228)),3.0)))))))))) * f64(((f64(0.7) + f64((f64(0.6) * f64(rand(scene_i_1222,scene_j_1205,72.0))))))));let scene_k_1238:f64=(f64((f64(smooth(0.0,0.12,scene_u_1228)) * f64(((f64(1.0) - f64(smooth(0.45,1.0,scene_u_1228))))))) * f64(((scene_front_1193?0.5:0.62))));
let scene_c_1240:f64=mix(((rand(scene_i_1222,scene_j_1205,70.0) < f64(0.5))?$get6390(scene_C_1188,4.0):mix($get6391(scene_C_1188,4.0),$get6392(scene_C_1188,3.0),0.4)),$get6393(scene_C_1188,1.0),(f64(scene_u_1228) * f64(0.85)));
scene_p_1187.disc(scene_x_1232,scene_y_1234,(f64(scene_rad_1236) * f64(1.08)),scene_c_1240,(f64(scene_k_1238) * f64(0.4)));
scene_p_1187.disc((f64(scene_x_1232) + f64((f64(scene_rad_1236) * f64(0.05)))),(f64(scene_y_1234) + f64((f64(scene_rad_1236) * f64(0.08)))),(f64(scene_rad_1236) * f64(0.76)),scene_c_1240,(f64(scene_k_1238) * f64(0.55)));
scene_p_1187.disc((f64(scene_x_1232) - f64((f64(scene_rad_1236) * f64(0.22)))),(f64(scene_y_1234) - f64((f64(scene_rad_1236) * f64(0.3)))),(f64(scene_rad_1236) * f64(0.48)),mix(scene_c_1240,$get6394(scene_C_1188,6.0),0.25),(f64((f64(scene_k_1238) * f64(0.38))) * f64(((f64(1.0) - f64((f64(scene_u_1228) * f64(0.6))))))));
if(((f64(scene_i_1222) % f64(3.0)) == 0.0))scene_p_1187.glow(scene_x_1232,scene_y_1234,(f64(scene_rad_1236) * f64(1.6)),$get6395(scene_C_1188,4.0),(f64(0.08) * f64(scene_k_1238)));}}}
function scene_drawBack_1145(scene_p_1246:Writer=changetype<Writer>(0),scene_t_1247:f64=NaN,scene_o_1248:Record1356=changetype<Record1356>(0)):void{scene_C_1250=fit(scene_o_1248.v_palette,8.0);let scene_a_1252:MaskActor=scene_o_1248.v_actor;let scene_S_1254:Record1180|null=shared_shape_833(scene_a_1252);
const $bind6397:Array<f64>|null=$get6396(scene_S_1254!.v_rows,(f64(scene_S_1254!.v_h) - f64(1.0)));let scene_fl_1257:f64=$bind6397![0];let scene_fr_1259:f64=$bind6397![1];scene_cx_1261=(f64(scene_a_1252.x) + f64((f64(((f64((f64(scene_fl_1257) + f64(scene_fr_1259))) + f64(1.0)))) / f64(2.0))));scene_rx_1263=(f64((f64((f64(((f64(scene_fr_1259) - f64(scene_fl_1257)))) / f64(2.0))) + f64(7.0))) + f64((f64(2.0) * f64(sin((f64(((f64(scene_t_1247) / f64(scene_D_1149)))) * f64(TAU)))))));
{let scene_x_1265:f64=Math.floor((f64((f64(scene_cx_1261) - f64(scene_rx_1263))) - f64(1.0)));for(;(scene_x_1265 <= f64((f64((f64(scene_cx_1261) + f64(scene_rx_1263))) + f64(1.0))));scene_x_1265++){let scene_q_1267:f64=(f64(Math.abs((f64((f64(scene_x_1265) + f64(0.5))) - f64(scene_cx_1261)))) / f64(scene_rx_1263));let scene_n_1269:f64=rand(scene_x_1265,31.0);
if((scene_q_1267 > f64((f64(1.0) + f64((f64(scene_n_1269) * f64(0.12)))))))continue;
scene_p_1246.px(scene_x_1265,0.0,((scene_q_1267 > f64(0.8))?$get6398(scene_C_1250,4.0):((scene_n_1269 < f64(0.2))?$get6399(scene_C_1250,3.0):$get6400(scene_C_1250,2.0))));
if((scene_q_1267 < f64(0.85)))scene_p_1246.px(scene_x_1265,1.0,$get6401(scene_C_1250,1.0));
if(($logical6402=(scene_q_1267 < f64(0.55)),$logical6402?(scene_n_1269 < f64(0.7)):false))scene_p_1246.px(scene_x_1265,2.0,$get6403(scene_C_1250,1.0));}}
scene_p_1246.shade((f64((f64(scene_cx_1261) - f64(scene_rx_1263))) - f64(6.0)),-(4.0),(f64((f64(scene_cx_1261) + f64(scene_rx_1263))) + f64(6.0)),5.0,scene_fn1275);
scene_trails_1143(scene_p_1246,scene_C_1250,scene_a_1252,scene_S_1254,scene_t_1247,scene_o_1248.v_seed,false);}
function scene_fn1275(scene_x_1276:f64=NaN,scene_y_1277:f64=NaN,scene_out_1278:PaintValue=changetype<PaintValue>(0)):f64{let scene_d_1280:f64=hypot((f64(((f64(scene_x_1276) - f64(scene_cx_1261)))) / f64(((f64(scene_rx_1263) + f64(6.0))))),(f64(scene_y_1277) / f64(4.0)));
if((scene_d_1280 < f64(1.0)))(((scene_out_1278.l = $get6404(scene_C_1250,4.0))) , ((scene_out_1278.k = (f64((f64(0.2) * f64(((f64(1.0) - f64(scene_d_1280)))))) * f64(((f64(1.0) - f64(scene_d_1280))))))));
return NaN;}
function scene_draw_1147(scene_p_1286:Writer=changetype<Writer>(0),scene_t_1287:f64=NaN,scene_o_1288:Record1356=changetype<Record1356>(0)):void{let scene_C_1290:Array<f64>=fit(scene_o_1288.v_palette,8.0);let scene_a_1292:MaskActor=scene_o_1288.v_actor;let scene_S_1294:Record1180|null=shared_shape_833(scene_a_1292);let scene_H_1296:f64=scene_S_1294!.v_h;
{const $items6405=scene_S_1294!.v_body;for(let $i6406:i32=0;$i6406<$items6405.length;$i6406++){const $bind6407:Array<f64>=$items6405[$i6406];let scene_mx_1299:f64=$bind6407[0];let scene_my_1301:f64=$bind6407[1];{let scene_c_1303:f64=shared_colorAt_908(scene_a_1292,scene_mx_1299,scene_my_1301);let scene_up_1305:f64=(f64(1.0) - f64((f64(((f64(scene_my_1301) + f64(0.5)))) / f64(scene_H_1296))));let scene_lv_1307:f64=scene_reach_1168(scene_mx_1299,scene_t_1287,scene_o_1288.v_seed);
if((scene_up_1305 > f64((f64(scene_lv_1307) + f64(0.035)))))continue;
let scene_x_1309:f64=(f64(scene_a_1292.x) + f64(scene_mx_1299));let scene_y_1311:f64=(f64(scene_a_1292.y) + f64(scene_my_1301));
if((scene_up_1305 > f64((f64(scene_lv_1307) - f64(0.02)))))scene_p_1286.px(scene_x_1309,scene_y_1311,$get6408(scene_C_1290,6.0));else if((scene_up_1305 > f64((f64(scene_lv_1307) - f64(0.06)))))scene_p_1286.px(scene_x_1309,scene_y_1311,$get6409(scene_C_1290,4.0));else scene_p_1286.px(scene_x_1309,scene_y_1311,mix($get6410(scene_C_1290,1.0),$get6411(scene_C_1290,3.0),clamp((f64(luma(scene_c_1303)) * f64(1.6)))));}}}
{let scene_mx_1313:f64=0.0;for(;(scene_mx_1313 < f64(scene_S_1294!.v_w));scene_mx_1313++){let scene_lv_1315:f64=scene_reach_1168(scene_mx_1313,scene_t_1287,scene_o_1288.v_seed);let scene_my_1317:f64=Math.floor((f64(((f64(1.0) - f64(scene_lv_1315)))) * f64(scene_H_1296)));
if(scene_S_1294!.v_on(scene_mx_1313,scene_my_1317))scene_p_1286.glow((f64(scene_a_1292.x) + f64(scene_mx_1313)),(f64(scene_a_1292.y) + f64(scene_my_1317)),4.0,$get6412(scene_C_1290,5.0),0.14);}}
{const $items6413=shared_eyes_839(scene_a_1292)!;for(let $i6414:i32=0;$i6414<$items6413.length;$i6414++){let scene_e_1319:Record3914=$items6413[$i6414];{{const $items6415=scene_e_1319.v_px;for(let $i6416:i32=0;$i6416<$items6415.length;$i6416++){const $bind6417:Array<f64>=$items6415[$i6416];let scene_x_1322:f64=$bind6417[0];let scene_y_1324:f64=$bind6417[1];scene_p_1286.px((f64(scene_a_1292.x) + f64(scene_x_1322)),(f64(scene_a_1292.y) + f64(scene_y_1324)),((scene_y_1324 == scene_e_1319.v_y0)?$get6418(scene_C_1290,7.0):$get6419(scene_C_1290,5.0)));}}
scene_p_1286.glow((f64(scene_a_1292.x) + f64((f64(((f64((f64(scene_e_1319.v_x0) + f64(scene_e_1319.v_x1))) + f64(1.0)))) / f64(2.0)))),(f64(scene_a_1292.y) + f64((f64(((f64((f64(scene_e_1319.v_y0) + f64(scene_e_1319.v_y1))) + f64(1.0)))) / f64(2.0)))),5.0,$get6420(scene_C_1290,5.0),0.4);}}}
scene_trails_1143(scene_p_1286,scene_C_1290,scene_a_1292,scene_S_1294,scene_t_1287,scene_o_1288.v_seed,true);
if(($logical6421=(scene_t_1287 >= f64(scene_IN_1153)),$logical6421?(scene_t_1287 < f64(scene_GONE_1159)):false)){scene_glitch_1326=((scene_t_1287 < f64(scene_HOLD_1155))?(f64(1.0) - f64((f64(((f64(scene_t_1287) - f64(scene_IN_1153)))) / f64(((f64(scene_HOLD_1155) - f64(scene_IN_1153))))))):((scene_t_1287 > f64(scene_OUT_1157))?(f64(((f64(scene_t_1287) - f64(scene_OUT_1157)))) / f64(((f64(scene_GONE_1159) - f64(scene_OUT_1157))))):0.0));
scene_f_1328=Math.floor((f64(scene_t_1287) * f64(30.0)));let scene_on_1330:bool=($logical6422=(scene_glitch_1326 < f64(0.15)),$logical6422?true:(rand(scene_f_1328,3.0) > f64((f64(scene_glitch_1326) * f64(0.6)))));
let scene_x_1332:f64=0.0;let scene_y_1334:f64=(f64((f64(scene_a_1292.y) - f64(12.0))) + f64((f64(sin((f64((f64(((f64(scene_t_1287) / f64(scene_D_1149)))) * f64(TAU))) * f64(2.0)))) * f64(1.2))));
if(scene_on_1330){let scene_tear_1336:((a0:f64,a1:f64)=>string)=scene_fn1341;
if((scene_glitch_1326 > f64(0.0))){shared_icon_837(scene_p_1286,(f64(scene_x_1332) - f64(2.0)),scene_y_1334,7.0,scene_tear_1336,[0.0,$get6423(scene_C_1290,2.0),$get6424(scene_C_1290,2.0),$get6425(scene_C_1290,3.0)],(f64(0.7) * f64(scene_glitch_1326)));
shared_icon_837(scene_p_1286,(f64(scene_x_1332) + f64(2.0)),scene_y_1334,7.0,scene_tear_1336,[0.0,$get6426(scene_C_1290,6.0),$get6427(scene_C_1290,6.0),$get6428(scene_C_1290,6.0)],(f64(0.5) * f64(scene_glitch_1326)));}
shared_icon_837(scene_p_1286,scene_x_1332,scene_y_1334,8.0,scene_tear_1336,[$get6429(scene_C_1290,0.0),$get6430(scene_C_1290,4.0),$get6431(scene_C_1290,6.0),$get6432(scene_C_1290,7.0)],1.0,$object6433($get6434(scene_C_1290,0.0),$get6435(scene_C_1290,7.0)));
scene_p_1286.glow((f64(scene_x_1332) - f64(3.0)),(f64(scene_y_1334) - f64(1.0)),5.0,$get6436(scene_C_1290,5.0),0.6);
scene_p_1286.glow((f64(scene_x_1332) + f64(3.0)),(f64(scene_y_1334) - f64(1.0)),5.0,$get6437(scene_C_1290,5.0),0.6);
scene_p_1286.glow(scene_x_1332,scene_y_1334,16.0,$get6438(scene_C_1290,4.0),(f64(0.24) + f64((f64(0.3) * f64(scene_glitch_1326)))));}
if((scene_glitch_1326 > f64(0.1))){let scene_k_1349:f64=0.0;for(;(scene_k_1349 < f64(3.0));scene_k_1349++){let scene_ly_1351:f64=(f64((f64(scene_y_1334) - f64(5.0))) + f64(Math.floor((f64(rand(scene_f_1328,scene_k_1349,11.0)) * f64(11.0)))));let scene_lx_1353:f64=round((f64(((f64(rand(scene_f_1328,scene_k_1349,12.0)) - f64(0.5)))) * f64(10.0)));let scene_len_1355:f64=(f64(3.0) + f64(Math.floor((f64(rand(scene_f_1328,scene_k_1349,13.0)) * f64(8.0)))));
scene_p_1286.line((f64(scene_lx_1353) - f64((f64(scene_len_1355) / f64(2.0)))),scene_ly_1351,(f64(scene_lx_1353) + f64((f64(scene_len_1355) / f64(2.0)))),scene_ly_1351,(truth((f64(scene_k_1349) % f64(2.0)))?$get6439(scene_C_1290,6.0):$get6440(scene_C_1290,4.0)),scene_glitch_1326);}}}
scene_p_1286.glow(0.0,(f64(scene_a_1292.y) + f64((f64(scene_H_1296) * f64(((f64(1.0) - f64(scene_tide_1161(scene_t_1287)))))))),24.0,$get6441(scene_C_1290,4.0),0.2);
scene_p_1286.glow(0.0,(f64(scene_a_1292.y) + f64((f64(scene_H_1296) * f64(0.45)))),30.0,$get6442(scene_C_1290,3.0),0.12);}
function scene_fn1341(scene_dx_1342:f64=NaN,scene_dy_1343:f64=NaN):string{let scene_row_1345:f64=(f64(scene_dy_1343) + f64(6.0));let scene_shift_1347:f64=(($logical6443=(scene_glitch_1326 > f64(0.0)),$logical6443?(rand(scene_f_1328,f64(i32(i64(scene_row_1345))>>i32(i64(1.0))),7.0) < f64((f64(scene_glitch_1326) * f64(0.8)))):false)?round((f64((f64(((f64(rand(scene_f_1328,scene_row_1345,9.0)) - f64(0.5)))) * f64(6.0))) * f64(scene_glitch_1326))):0.0);
return scene_SKULL_1151((f64(scene_dx_1342) - f64(scene_shift_1347)),scene_dy_1343);
return "";}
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
let support_PF_612:Record1921=$object6444(1.0,2.0,4.0);
let support_B_614:Record1933=$object6445(0.0,1.0,2.0);
let shared_SHAPES_843:Map<MaskBits,Record1180|null>=new Map<MaskBits,Record1180|null>();
let shared_colorAt_908:((a0:MaskActor,a1:f64,a2:f64)=>f64)=shared_fn914;
let shared_EYES_996:Map<MaskBits,Array<Record3914>|null>=new Map<MaskBits,Array<Record3914>|null>();
let scene_D_1149:f64=2.4;
let scene_SKULL_1151:((a0:f64,a1:f64)=>string)=shared_bitmap_site0_841(["...#####...",".#########.","###########","##eee#eee##","##eEe#eEe##","##eee#eee##","#####.#####",".####.####.","..#######..","..#.#.#.#..","...#####..."]);
let scene_IN_1153:f64=0.5;let scene_HOLD_1155:f64=0.75;let scene_OUT_1157:f64=1.85;let scene_GONE_1159:f64=2.1;
let scene_tide_1161:((a0:f64)=>f64)=scene_fn1165;
let scene_reach_1168:((a0:f64,a1:f64,a2:f64)=>f64)=scene_fn1174;
function $array6228(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6229():Record470{const r=new Record470();return r;}
function $get6231(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6232(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6234(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6238(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push6239(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6240():Record511{const r=new Record511();return r;}
function $get6242(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6244(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object6246(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6249(a0:f64):Record1844{const r=new Record1844();r.v_length=a0;return r;}
function $from6251(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6253(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6254(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6255(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6257(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6258(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6259(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6260(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6261(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6262():Record2764{const r=new Record2764();return r;}
function $array6263(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6270(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6272(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6288(a0:f64,a1:f64,a2:((a0:f64,a1:f64)=>bool),a3:Array<Array<f64>>,a4:Array<Array<f64>>,a5:Array<Array<f64>>,a6:Array<Array<f64>>,a7:Array<f64>,a8:Array<Array<f64>|null>):Record1180|null{const r=new Record1180();r.v_w=a0;r.v_h=a1;r.v_on=a2;r.v_body=a3;r.v_up=a4;r.v_side=a5;r.v_outline=a6;r.v_top=a7;r.v_rows=a8;return r;}
function $get6293(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6295(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6296(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6297(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6301(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $key6302(a:Record954|null,k:string):f64{if(k=="e")return a!.v_e;if(k=="E")return a!.v_E;return NaN;}
function $key6303(a:Record954|null,k:string):f64{if(k=="e")return a!.v_e;if(k=="E")return a!.v_E;return NaN;}
function $key6305(a:Record954|null,k:string):f64{if(k=="e")return a!.v_e;if(k=="E")return a!.v_E;return NaN;}
function $get6307(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6309(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6310(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6311(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6316(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6317(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Record3914)):Array<Record3914>|null{const out=new Array<Record3914>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6338(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6339(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $variadic6341(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic6342(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $variadic6343(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic6344(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $object6340(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>>):Record3914{const r=new Record3914();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;return r;}
function $array6353(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $get6357(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6358(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $spread6359(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $spread6360(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $object6366(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>>,a5:f64):Record3914{const r=new Record3914();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;r.v_skin=a5;return r;}
function $get6373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6375(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6376(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6378(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6379(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6380(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6384(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $array6385(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get6387(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6390(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6392(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6395(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6396(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6398(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6399(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6400(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6401(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6404(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6408(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6409(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6410(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6411(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6412(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6418(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6420(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6423(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6424(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6425(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6426(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6427(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6428(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6429(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6430(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6431(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6432(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6435(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6433(a0:f64,a1:f64):Record954|null{const r=new Record954();r.v_e=a0;r.v_E=a1;return r;}
function $get6436(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6437(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6438(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6439(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6441(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6442(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6444(a0:f64,a1:f64,a2:f64):Record1921{const r=new Record1921();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6445(a0:f64,a1:f64,a2:f64):Record1933{const r=new Record1933();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6447(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1978|null,a12:f64,a13:f64):Record1978|null{const r=new Record1978();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6449(a:Array<Record1978|null>,i:f64):Record1978|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array6456(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6458(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6459(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6460(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6461(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6462(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6463():Record1943{const r=new Record1943();return r;}

export function drawNative(time:f64):void{const o=new Record1356();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_1145(canvas,time%2.4,o);scene_draw_1147(canvas,time%2.4,o);}
