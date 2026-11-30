// Native port of status/sleep; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1869{v_length:f64=NaN;}
class Record2789{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3551{v_w:f64=NaN;v_h:f64=NaN;v_on:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_body:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_up:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_side:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_outline:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:Array<f64>=changetype<Array<f64>>(0);v_rows:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);}
class Record960{}
class Record3939{v_x0:f64=NaN;v_x1:f64=NaN;v_y0:f64=NaN;v_y1:f64=NaN;v_px:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_skin:f64=NaN;}
class Record5003{v_x:f64=NaN;v_y:f64=NaN;v_size:f64=NaN;v_k:f64=NaN;}
class Record1381{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record5438{v_i:f64=NaN;v_u:f64=NaN;}
class support_Class616{v_list:Array<Record2003|null>=changetype<Array<Record2003|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1968=$object6395()){(this.v_list = []);
(this.v_ground = ($nullish6396=support_opts_622.v_ground,($nullish6396==null?(support_fn625):$nullish6396)));}
add(support_b_632:Record2003|null=null):void{let support_life_634:f64=($nullish6378=support_b_632!.v_life,(isNaN($nullish6378)?1.0:$nullish6378));
this.v_list.push($object6379(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record2003|null=$get6381(this.v_list,support_i_646);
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
if(($logical6383=($logical6382=(support_b_648!.v_g <= f64(0.0)),$logical6382?true:(support_b_648!.v_y < f64(support_floor_650))),$logical6383?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical6384=(support_b_648!.v_bounce > f64(0.0)),$logical6384?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items6385=this.v_list;for(let $i6386:i32=0;$i6386<$items6385.length;$i6386++){let support_b_660:Record2003|null=$items6385[$i6386];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array6388(((($nullish6389=support_b_660!.v_ramp,($nullish6389==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6389))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get6390(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get6391(support_R_670,(f64(support_n_672) - f64(1.0))):$get6392(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get6393(support_R_670,(f64(support_n_672) - f64(3.0))):$get6394(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1946{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1958{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2003{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1968{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6162:bool=false;
let $logical6171:f64=NaN;
let $logical6172:f64=NaN;
let $logical6191:bool=false;
let $nullish6199:f64=NaN;
let $nullish6200:f64=NaN;
let $logical6201:bool=false;
let $logical6202:bool=false;
let $logical6203:bool=false;
let $logical6204:bool=false;
let $logical6206:bool=false;
let $logical6208:bool=false;
let $logical6209:bool=false;
let $logical6211:bool=false;
let $logical6218:bool=false;
let $logical6219:bool=false;
let $logical6220:bool=false;
let $logical6221:f64=NaN;
let $logical6225:bool=false;
let $logical6226:bool=false;
let $logical6227:bool=false;
let $logical6229:bool=false;
let $logical6233:bool=false;
let $logical6234:bool=false;
let $logical6235:bool=false;
let $logical6239:Record960|null=null;
let $logical6241:bool=false;
let $logical6243:bool=false;
let $logical6247:bool=false;
let $logical6248:bool=false;
let $logical6249:bool=false;
let $logical6250:f64=NaN;
let $logical6258:bool=false;
let $logical6267:bool=false;
let $logical6268:bool=false;
let $logical6269:bool=false;
let $logical6272:bool=false;
let $logical6286:f64=NaN;
let $logical6287:bool=false;
let $logical6289:bool=false;
let $nullish6290:f64=NaN;
let $logical6296:f64=NaN;
let $logical6297:bool=false;
let $logical6302:bool=false;
let $logical6303:bool=false;
let $logical6304:bool=false;
let $logical6305:bool=false;
let $logical6306:bool=false;
let $logical6307:bool=false;
let $logical6312:bool=false;
let $logical6316:bool=false;
let $logical6317:bool=false;
let $logical6318:bool=false;
let $logical6321:bool=false;
let $logical6322:bool=false;
let $logical6323:bool=false;
let $logical6326:bool=false;
let $logical6327:bool=false;
let $logical6328:bool=false;
let $logical6331:bool=false;
let $logical6332:bool=false;
let $logical6333:bool=false;
let $logical6345:f64=NaN;
let $logical6357:bool=false;
let $logical6371:bool=false;
let $nullish6378:f64=NaN;
let $logical6382:bool=false;
let $logical6383:bool=false;
let $logical6384:bool=false;
let $nullish6387:Array<f64>=changetype<Array<f64>>(0);
let $nullish6389:Array<f64>=changetype<Array<f64>>(0);
let $nullish6396:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_a_1303:MaskActor=changetype<MaskActor>(0);
let scene_C_1301:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1297:Writer=changetype<Writer>(0);
let shared_oy_1224:f64=NaN;
let shared_ox_1222:f64=NaN;
let shared_w_1220:f64=NaN;
let shared_h_1218:f64=NaN;
let shared_flip_1216:bool=false;
let shared_k_1215:f64=NaN;
let shared_rows_1214:Array<string>=changetype<Array<string>>(0);
let shared_oy_1194:f64=NaN;
let shared_ox_1192:f64=NaN;
let shared_w_1190:f64=NaN;
let shared_h_1188:f64=NaN;
let shared_flip_1186:bool=false;
let shared_k_1185:f64=NaN;
let shared_rows_1184:Array<string>=changetype<Array<string>>(0);
let shared_oy_1164:f64=NaN;
let shared_ox_1162:f64=NaN;
let shared_w_1160:f64=NaN;
let shared_h_1158:f64=NaN;
let shared_flip_1156:bool=false;
let shared_k_1155:f64=NaN;
let shared_rows_1154:Array<string>=changetype<Array<string>>(0);
let shared_oy_1134:f64=NaN;
let shared_ox_1132:f64=NaN;
let shared_w_1130:f64=NaN;
let shared_h_1128:f64=NaN;
let shared_flip_1126:bool=false;
let shared_k_1125:f64=NaN;
let shared_rows_1124:Array<string>=changetype<Array<string>>(0);
let shared_dy_1094:f64=NaN;
let shared_dx_1092:f64=NaN;
let shared_y_1089:f64=NaN;
let shared_x_1087:f64=NaN;
let shared_col_1023:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_S_1019:Record3551|null=null;
let shared_a_1007:MaskActor=changetype<MaskActor>(0);
let shared_inside_968:((a0:f64,a1:f64)=>string)|null=null;
let shared_oy_940:f64=NaN;
let shared_ox_938:f64=NaN;
let shared_w_936:f64=NaN;
let shared_h_934:f64=NaN;
let shared_flip_932:bool=false;
let shared_k_931:f64=NaN;
let shared_rows_930:Array<string>=changetype<Array<string>>(0);
let shared_data_865:Uint8Array=changetype<Uint8Array>(0);
let shared_h_863:f64=NaN;
let shared_w_861:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical6162=(numbers_t_412 <= f64(numbers_t0_413)),$logical6162?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6163((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object6164()):Array<Array<f64>|null>{const $bind6165:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind6165.v_jag)?0.22:$bind6165.v_jag);let shape_depth_482:f64=(isNaN($bind6165.v_depth)?5.0:$bind6165.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get6166(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind6168:Array<f64>|null=$get6167(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind6168![0];let shape_ay_495:f64=$bind6168![1];const $bind6170:Array<f64>|null=$get6169(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind6170![0];let shape_by_500:f64=$bind6170![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push6174(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical6171=shape_L_506,truth($logical6171)?$logical6171:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical6172=shape_L_506,truth($logical6172)?$logical6172:1.0)))))) * f64(shape_off_508))))],$get6173(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object6175()):Array<Array<Array<f64>|null>>{const $bind6176:Record511=$arg2;let shape_count_518:f64=(isNaN($bind6176.v_count)?3.0:$bind6176.v_count);let shape_len_520:f64=(isNaN($bind6176.v_len)?20.0:$bind6176.v_len);let shape_jag_522:f64=(isNaN($bind6176.v_jag)?0.3:$bind6176.v_jag);let shape_spread_524:f64=(isNaN($bind6176.v_spread)?0.9:$bind6176.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind6178:Array<f64>|null=$get6177(shape_path_516,shape_i_530);let shape_x_533:f64=$bind6178![0];let shape_y_535:f64=$bind6178![1];const $bind6180:Array<f64>|null=$get6179(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind6180![0];let shape_py_540:f64=$bind6180![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object6181(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from6186(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array6188((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get6189(support_R_704,(f64(support_n_706) - f64(2.0))):$get6190(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical6191=(support_r_736 <= f64(0.0)),$logical6191?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array6192((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get6193(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get6194(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get6195(support_R_747,(f64(support_n_749) - f64(3.0))):$get6196(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2789=$object6197()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array6198((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish6199=support_opts_783.v_a,(isNaN($nullish6199)?1.0:$nullish6199));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish6200=support_opts_783.v_glint,(isNaN($nullish6200)?-(1.0):$nullish6200));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical6204=($logical6202=($logical6201=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical6201?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical6202?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical6204?true:(($logical6203=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical6203?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get6205(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical6206=(support_glint_802 >= f64(0.0)),$logical6206?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get6207(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical6209=($logical6208=(support_u_813 >= f64(0.0)),$logical6208?(support_u_813 <= f64(1.0)):false),$logical6209?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shape_833(shared_a_854:MaskActor=changetype<MaskActor>(0)):Record3551|null{let shared_m_856:MaskBits=shared_a_854.mask;
let shared_s_858:Record3551|null=(shared_SHAPES_849.has(shared_m_856)?shared_SHAPES_849.get(shared_m_856):null);
if((shared_s_858!=null))return shared_s_858;
const $bind6210:MaskBits=shared_m_856;shared_w_861=$bind6210.w;shared_h_863=$bind6210.h;shared_data_865=$bind6210.data;let shared_on_867:((a0:f64,a1:f64)=>bool)=shared_fn872;
let shared_body_876:Array<Array<f64>>=[];let shared_up_878:Array<Array<f64>>=[];let shared_side_880:Array<Array<f64>>=[];let shared_outline_882:Array<Array<f64>>=[];let shared_top_884:Array<f64>=[];let shared_rows_886:Array<Array<f64>>=[];
{let shared_x_888:f64=0.0;for(;(shared_x_888 < f64(shared_w_861));shared_x_888++){let shared_y_890:f64=0.0;
while(($logical6211=(shared_y_890 < f64(shared_h_863)),$logical6211?!(shared_on_867(shared_x_888,shared_y_890)):false))shared_y_890++;
shared_top_884.push(((shared_y_890 < f64(shared_h_863))?shared_y_890:-(1.0)));}}
{let shared_y_892:f64=0.0;for(;(shared_y_892 < f64(shared_h_863));shared_y_892++){let shared_l_894:f64=-(1.0);let shared_r_896:f64=-(1.0);
{let shared_x_898:f64=0.0;for(;(shared_x_898 < f64(shared_w_861));shared_x_898++){if(!(shared_on_867(shared_x_898,shared_y_892)))continue;
if((shared_l_894 < f64(0.0)))(shared_l_894 = shared_x_898);
(shared_r_896 = shared_x_898);
shared_body_876.push([shared_x_898,shared_y_892]);
if(!(shared_on_867(shared_x_898,(f64(shared_y_892) - f64(1.0)))))shared_up_878.push([shared_x_898,shared_y_892]);
if(!(shared_on_867((f64(shared_x_898) - f64(1.0)),shared_y_892)))shared_side_880.push([shared_x_898,shared_y_892,-(1.0)]);
if(!(shared_on_867((f64(shared_x_898) + f64(1.0)),shared_y_892)))shared_side_880.push([shared_x_898,shared_y_892,1.0]);}}
shared_rows_886.push([shared_l_894,shared_r_896]);}}
{let shared_y_900:f64=-(1.0);for(;(shared_y_900 <= f64(shared_h_863));shared_y_900++){let shared_x_902:f64=-(1.0);for(;(shared_x_902 <= f64(shared_w_861));shared_x_902++){if(shared_on_867(shared_x_902,shared_y_900))continue;
let shared_nx_904:f64=0.0;let shared_ny_906:f64=0.0;
{let shared_dy_908:f64=-(1.0);for(;(shared_dy_908 <= f64(1.0));shared_dy_908++){let shared_dx_910:f64=-(1.0);for(;(shared_dx_910 <= f64(1.0));shared_dx_910++)if(shared_on_867((f64(shared_x_902) + f64(shared_dx_910)),(f64(shared_y_900) + f64(shared_dy_908))))(((shared_nx_904 -= shared_dx_910)) , ((shared_ny_906 -= shared_dy_908)));}}
if(($logical6220=($logical6219=($logical6218=shared_on_867((f64(shared_x_902) - f64(1.0)),shared_y_900),$logical6218?true:shared_on_867((f64(shared_x_902) + f64(1.0)),shared_y_900)),$logical6219?true:shared_on_867(shared_x_902,(f64(shared_y_900) - f64(1.0)))),$logical6220?true:shared_on_867(shared_x_902,(f64(shared_y_900) + f64(1.0))))){let shared_l_912:f64=($logical6221=hypot(shared_nx_904,shared_ny_906),truth($logical6221)?$logical6221:1.0);
shared_outline_882.push([shared_x_902,shared_y_900,(f64(shared_nx_904) / f64(shared_l_912)),(f64(shared_ny_906) / f64(shared_l_912))]);}}}}
(shared_s_858 = $object6223(shared_w_861,shared_h_863,shared_on_867,shared_body_876,shared_up_878,shared_side_880,shared_outline_882,shared_top_884,shared_rows_886));
shared_SHAPES_849.set(shared_m_856,shared_s_858);
return shared_s_858;
return null;}
function shared_fn872(shared_x_873:f64=NaN,shared_y_874:f64=NaN):bool{return ($logical6229=($logical6227=($logical6226=($logical6225=(shared_x_873 >= f64(0.0)),$logical6225?(shared_y_874 >= f64(0.0)):false),$logical6226?(shared_x_873 < f64(shared_w_861)):false),$logical6227?(shared_y_874 < f64(shared_h_863)):false),$logical6229?($get6228(shared_data_865,(f64((f64(shared_y_874) * f64(shared_w_861))) + f64(shared_x_873))) > f64(0.0)):false);
return false;}
function shared_fn920(shared_a_921:MaskActor=changetype<MaskActor>(0),shared_x_922:f64=NaN,shared_y_923:f64=NaN):f64{return (((shared_a_921.pixels!=null)?$get6230(shared_a_921.pixels,(f64((f64(shared_y_923) * f64(shared_a_921.mask.w))) + f64(shared_x_922))):(truth($get6231(shared_a_921.mask.data,(f64((f64(shared_y_923) * f64(shared_a_921.mask.w))) + f64(shared_x_922))))?4285229931.0:0.0)));
return NaN;}
function shared_bitmap_835($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string){shared_rows_930=$arg0;shared_k_931=$arg1;shared_flip_932=$arg2;shared_h_934=shared_rows_930.length;shared_w_936=$get6232(shared_rows_930,0.0).length;shared_ox_938=Math.floor((f64(((f64(shared_w_936) * f64(shared_k_931)))) / f64(2.0)));shared_oy_940=Math.floor((f64(((f64(shared_h_934) * f64(shared_k_931)))) / f64(2.0)));
return shared_fn945;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn945(shared_dx_946:f64=NaN,shared_dy_947:f64=NaN):string{let shared_bx_949:f64=Math.floor((f64(((f64(shared_dx_946) + f64(shared_ox_938)))) / f64(shared_k_931)));
let shared_by_951:f64=Math.floor((f64(((f64(shared_dy_947) + f64(shared_oy_940)))) / f64(shared_k_931)));
if(($logical6235=($logical6234=($logical6233=(shared_bx_949 < f64(0.0)),$logical6233?true:(shared_by_951 < f64(0.0))),$logical6234?true:(shared_bx_949 >= f64(shared_w_936))),$logical6235?true:(shared_by_951 >= f64(shared_h_934))))return "";
if(shared_flip_932)(shared_bx_949 = (f64((f64(shared_w_936) - f64(1.0))) - f64(shared_bx_949)));
let shared_c_953:string=$get6236(shared_rows_930,shared_by_951)[i32(shared_bx_949)];
return ((shared_c_953 == ".")?"":shared_c_953);
return "";}
function shared_icon_837(shared_p_964:Writer=changetype<Writer>(0),shared_x_965:f64=NaN,shared_y_966:f64=NaN,shared_ext_967:f64=NaN,$arg4:((a0:f64,a1:f64)=>string)|null=null,shared_R_969:Array<f64>=changetype<Array<f64>>(0),shared_a_970:f64=1.0,shared_paint_971:Record960|null=null):void{shared_inside_968=$arg4;let shared_X_973:f64=round(shared_x_965);let shared_Y_975:f64=round(shared_y_966);let shared_at_977:((a0:f64,a1:f64)=>bool)=shared_fn982;
{let shared_dy_986:f64=(f64(-(shared_ext_967)) - f64(1.0));for(;(shared_dy_986 <= f64((f64(shared_ext_967) + f64(1.0))));shared_dy_986++){let shared_dx_988:f64=(f64(-(shared_ext_967)) - f64(1.0));for(;(shared_dx_988 <= f64((f64(shared_ext_967) + f64(1.0))));shared_dx_988++){let shared_ch_990:string=shared_inside_968!(shared_dx_988,shared_dy_986);
let shared_c_992:f64=NaN;
if((shared_ch_990!="")){if(($logical6239=shared_paint_971,(changetype<usize>($logical6239)!=0)?!isNaN($key6238(shared_paint_971,shared_ch_990)):false))(shared_c_992 = $key6240(shared_paint_971,shared_ch_990));else {let shared_top_994:bool=!(shared_at_977(shared_dx_988,(f64(shared_dy_986) - f64(1.0))));let shared_left_996:bool=!(shared_at_977((f64(shared_dx_988) - f64(1.0)),shared_dy_986));let shared_bottom_998:bool=!(shared_at_977(shared_dx_988,(f64(shared_dy_986) + f64(1.0))));let shared_right_1000:bool=!(shared_at_977((f64(shared_dx_988) + f64(1.0)),shared_dy_986));
(shared_c_992 = (($logical6241=shared_top_994,$logical6241?true:shared_left_996)?$get6242(shared_R_969,3.0):(($logical6243=shared_bottom_998,$logical6243?true:shared_right_1000)?$get6244(shared_R_969,1.0):$get6245(shared_R_969,2.0))));}}else if(($logical6250=$get6246(shared_R_969,0.0),truth($logical6250)?(($logical6249=($logical6248=($logical6247=shared_at_977((f64(shared_dx_988) - f64(1.0)),shared_dy_986),$logical6247?true:shared_at_977((f64(shared_dx_988) + f64(1.0)),shared_dy_986)),$logical6248?true:shared_at_977(shared_dx_988,(f64(shared_dy_986) - f64(1.0)))),$logical6249?true:shared_at_977(shared_dx_988,(f64(shared_dy_986) + f64(1.0))))):false))(shared_c_992 = $get6251(shared_R_969,0.0));else continue;
shared_p_964.dot((f64(shared_X_973) + f64(shared_dx_988)),(f64(shared_Y_975) + f64(shared_dy_986)),shared_c_992,shared_a_970);}}}}
function shared_fn982(shared_dx_983:f64=NaN,shared_dy_984:f64=NaN):bool{return !(!((shared_inside_968!(shared_dx_983,shared_dy_984)!="")));
return false;}
function shared_eyes_839($arg0:MaskActor=changetype<MaskActor>(0)):Array<Record3939>|null{shared_a_1007=$arg0;let shared_list_1009:Array<Record3939>|null=(shared_EYES_1002.has(shared_a_1007.mask)?shared_EYES_1002.get(shared_a_1007.mask):null);
if((shared_list_1009!=null))return shared_list_1009;
if((shared_a_1007.eyes!=null)){(shared_list_1009 = $array6252((shared_a_1007.eyes)!,shared_fn1013));
shared_EYES_1002.set(shared_a_1007.mask,shared_list_1009);
return shared_list_1009;}
shared_S_1019=shared_shape_833(shared_a_1007);let shared_W_1021:f64=shared_S_1019!.v_w;shared_col_1023=shared_fn1028;
let shared_dark_1032:((a0:f64,a1:f64)=>bool)=shared_fn1037;
let shared_seen_1041:Set<f64>=new Set<f64>();
(shared_list_1009 = []);
{const $items6254=shared_S_1019!.v_body;for(let $i6255:i32=0;$i6255<$items6254.length;$i6255++){const $bind6256:Array<f64>=$items6254[$i6255];let shared_x0_1044:f64=$bind6256[0];let shared_y0_1046:f64=$bind6256[1];{if(($logical6258=shared_seen_1041.has((f64((f64(shared_y0_1046) * f64(shared_W_1021))) + f64(shared_x0_1044))),$logical6258?true:!(shared_dark_1032(shared_x0_1044,shared_y0_1046))))continue;
let shared_px_1048:Array<Array<f64>|null>=[];let shared_q_1050:Array<Array<f64>>=[[shared_x0_1044,shared_y0_1046]];
shared_seen_1041.add((f64((f64(shared_y0_1046) * f64(shared_W_1021))) + f64(shared_x0_1044)));
while(truth(shared_q_1050.length)){const $bind6261:Array<f64>=shared_q_1050.pop();let shared_x_1053:f64=$bind6261[0];let shared_y_1055:f64=$bind6261[1];
shared_px_1048.push([shared_x_1053,shared_y_1055]);
{const $items6263=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i6264:i32=0;$i6264<$items6263.length;$i6264++){const $bind6265:Array<f64>=$items6263[$i6264];let shared_dx_1058:f64=$bind6265[0];let shared_dy_1060:f64=$bind6265[1];{let shared_nx_1062:f64=(f64(shared_x_1053) + f64(shared_dx_1058));let shared_ny_1064:f64=(f64(shared_y_1055) + f64(shared_dy_1060));let shared_k_1066:f64=(f64((f64(shared_ny_1064) * f64(shared_W_1021))) + f64(shared_nx_1062));
if(($logical6269=shared_seen_1041.has(shared_k_1066),$logical6269?true:!((($logical6268=shared_dark_1032(shared_nx_1062,shared_ny_1064),$logical6268?true:(($logical6267=shared_S_1019!.v_on(shared_nx_1062,shared_ny_1064),$logical6267?(luma(shared_col_1023(shared_nx_1062,shared_ny_1064)) > f64(0.95)):false)))))))continue;
shared_seen_1041.add(shared_k_1066);
shared_q_1050.push([shared_nx_1062,shared_ny_1064]);}}}}
if(($logical6272=(shared_px_1048.length < f64(2.0)),$logical6272?true:(shared_px_1048.length > f64(14.0))))continue;
let shared_xs_1068:Array<f64>=$array6273((shared_px_1048)!,shared_fn1072);let shared_ys_1075:Array<f64>=$array6274((shared_px_1048)!,shared_fn1079);let shared_counts_1082:Map<f64,f64>=new Map<f64,f64>();
let shared_e_1084:Record3939=$object6275($variadic6276(shared_xs_1068),$variadic6277(shared_xs_1068),$variadic6278(shared_ys_1075),$variadic6279(shared_ys_1075),shared_px_1048);
{const $items6280=shared_px_1048;for(let $i6281:i32=0;$i6281<$items6280.length;$i6281++){const $bind6282:Array<f64>|null=$items6280[$i6281];shared_x_1087=$bind6282![0];shared_y_1089=$bind6282![1];{const $items6283=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)],[2.0,0.0],[-(2.0),0.0]];for(let $i6284:i32=0;$i6284<$items6283.length;$i6284++){const $bind6285:Array<f64>=$items6283[$i6284];shared_dx_1092=$bind6285[0];shared_dy_1094=$bind6285[1];{let shared_c_1096:f64=shared_col_1023((f64(shared_x_1087) + f64(shared_dx_1092)),(f64(shared_y_1089) + f64(shared_dy_1094)));let shared_l_1098:f64=luma(shared_c_1096);
if(($logical6289=($logical6287=($logical6286=shared_c_1096,truth($logical6286)?(shared_l_1098 > f64(0.5)):false),$logical6287?(shared_l_1098 < f64(0.95)):false),$logical6289?!($array6288((shared_px_1048)!,shared_fn1102)):false))shared_counts_1082.set(shared_c_1096,(f64((($nullish6290=(shared_counts_1082.has(shared_c_1096)?shared_counts_1082.get(shared_c_1096):NaN),(isNaN($nullish6290)?0.0:$nullish6290)))) + f64(1.0)));}}}}}
(shared_e_1084.v_skin = $get6292($get6293(stableSort<Array<f64>|null>((($spread6295(shared_counts_1082))!),shared_fn1108),0.0),0.0));
if(($logical6297=($logical6296=shared_e_1084.v_skin,truth($logical6296)?((f64(shared_e_1084.v_x1) - f64(shared_e_1084.v_x0)) <= f64(4.0)):false),$logical6297?((f64(shared_e_1084.v_y1) - f64(shared_e_1084.v_y0)) <= f64(5.0)):false))shared_list_1009!.push(shared_e_1084);}}}
stableSort<Record3939>(((shared_list_1009)!),shared_fn1115);
if((shared_list_1009!.length > f64(2.0)))(shared_list_1009 = []);
shared_EYES_1002.set(shared_a_1007.mask,shared_list_1009);
return shared_list_1009;
return null;}
function shared_fn1013($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Record3939{const $bind6300:Array<f64>=$arg0;let shared_x_1015:f64=$bind6300[0];let shared_y_1017:f64=$bind6300[1];return ($object6301(shared_x_1015,shared_x_1015,shared_y_1017,(f64(shared_y_1017) + f64(1.0)),[[shared_x_1015,shared_y_1017],[shared_x_1015,(f64(shared_y_1017) + f64(1.0))]],shared_colorAt_914(shared_a_1007,shared_x_1015,shared_y_1017)));
return changetype<Record3939>(0);}
function shared_fn1028(shared_x_1029:f64=NaN,shared_y_1030:f64=NaN):f64{return ((shared_S_1019!.v_on(shared_x_1029,shared_y_1030)?shared_colorAt_914(shared_a_1007,shared_x_1029,shared_y_1030):0.0));
return NaN;}
function shared_fn1037(shared_x_1038:f64=NaN,shared_y_1039:f64=NaN):bool{return ($logical6307=($logical6306=($logical6305=($logical6304=($logical6303=($logical6302=shared_S_1019!.v_on(shared_x_1038,shared_y_1039),$logical6302?(shared_y_1039 < f64((f64(shared_S_1019!.v_h) * f64(0.4)))):false),$logical6303?(luma(shared_col_1023(shared_x_1038,shared_y_1039)) < f64(0.15)):false),$logical6304?shared_S_1019!.v_on((f64(shared_x_1038) - f64(1.0)),shared_y_1039):false),$logical6305?shared_S_1019!.v_on((f64(shared_x_1038) + f64(1.0)),shared_y_1039):false),$logical6306?shared_S_1019!.v_on(shared_x_1038,(f64(shared_y_1039) - f64(1.0))):false),$logical6307?shared_S_1019!.v_on(shared_x_1038,(f64(shared_y_1039) + f64(1.0))):false);
return false;}
function shared_fn1072(shared_p_1073:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{return $get6308(shared_p_1073,0.0);
return NaN;}
function shared_fn1079(shared_p_1080:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{return $get6309(shared_p_1080,1.0);
return NaN;}
function shared_fn1102(shared_p_1103:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{return ($logical6312=($get6310(shared_p_1103,0.0) == (f64(shared_x_1087) + f64(shared_dx_1092))),$logical6312?($get6311(shared_p_1103,1.0) == (f64(shared_y_1089) + f64(shared_dy_1094))):false);
return false;}
function shared_fn1108(shared_p_1109:Array<f64>|null=null,shared_q_1110:Array<f64>|null=null):f64{return (f64($get6313(shared_q_1110,1.0)) - f64($get6314(shared_p_1109,1.0)));
return NaN;}
function shared_fn1115(shared_p_1116:Record3939=changetype<Record3939>(0),shared_q_1117:Record3939=changetype<Record3939>(0)):f64{return (f64(shared_p_1116.v_x0) - f64(shared_q_1117.v_x0));
return NaN;}
function shared_bitmap_site0_841($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string)|null{shared_rows_1124=$arg0;shared_k_1125=$arg1;shared_flip_1126=$arg2;shared_h_1128=shared_rows_1124.length;shared_w_1130=$get6315(shared_rows_1124,0.0).length;shared_ox_1132=Math.floor((f64(((f64(shared_w_1130) * f64(shared_k_1125)))) / f64(2.0)));shared_oy_1134=Math.floor((f64(((f64(shared_h_1128) * f64(shared_k_1125)))) / f64(2.0)));
return shared_fn1139;
return null;}
function shared_fn1139(shared_dx_1140:f64=NaN,shared_dy_1141:f64=NaN):string{let shared_bx_1143:f64=Math.floor((f64(((f64(shared_dx_1140) + f64(shared_ox_1132)))) / f64(shared_k_1125)));
let shared_by_1145:f64=Math.floor((f64(((f64(shared_dy_1141) + f64(shared_oy_1134)))) / f64(shared_k_1125)));
if(($logical6318=($logical6317=($logical6316=(shared_bx_1143 < f64(0.0)),$logical6316?true:(shared_by_1145 < f64(0.0))),$logical6317?true:(shared_bx_1143 >= f64(shared_w_1130))),$logical6318?true:(shared_by_1145 >= f64(shared_h_1128))))return "";
if(shared_flip_1126)(shared_bx_1143 = (f64((f64(shared_w_1130) - f64(1.0))) - f64(shared_bx_1143)));
let shared_c_1147:string=$get6319(shared_rows_1124,shared_by_1145)[i32(shared_bx_1143)];
return ((shared_c_1147 == ".")?"":shared_c_1147);
return "";}
function shared_bitmap_site1_843($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string)|null{shared_rows_1154=$arg0;shared_k_1155=$arg1;shared_flip_1156=$arg2;shared_h_1158=shared_rows_1154.length;shared_w_1160=$get6320(shared_rows_1154,0.0).length;shared_ox_1162=Math.floor((f64(((f64(shared_w_1160) * f64(shared_k_1155)))) / f64(2.0)));shared_oy_1164=Math.floor((f64(((f64(shared_h_1158) * f64(shared_k_1155)))) / f64(2.0)));
return shared_fn1169;
return null;}
function shared_fn1169(shared_dx_1170:f64=NaN,shared_dy_1171:f64=NaN):string{let shared_bx_1173:f64=Math.floor((f64(((f64(shared_dx_1170) + f64(shared_ox_1162)))) / f64(shared_k_1155)));
let shared_by_1175:f64=Math.floor((f64(((f64(shared_dy_1171) + f64(shared_oy_1164)))) / f64(shared_k_1155)));
if(($logical6323=($logical6322=($logical6321=(shared_bx_1173 < f64(0.0)),$logical6321?true:(shared_by_1175 < f64(0.0))),$logical6322?true:(shared_bx_1173 >= f64(shared_w_1160))),$logical6323?true:(shared_by_1175 >= f64(shared_h_1158))))return "";
if(shared_flip_1156)(shared_bx_1173 = (f64((f64(shared_w_1160) - f64(1.0))) - f64(shared_bx_1173)));
let shared_c_1177:string=$get6324(shared_rows_1154,shared_by_1175)[i32(shared_bx_1173)];
return ((shared_c_1177 == ".")?"":shared_c_1177);
return "";}
function shared_bitmap_site2_845($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string)|null{shared_rows_1184=$arg0;shared_k_1185=$arg1;shared_flip_1186=$arg2;shared_h_1188=shared_rows_1184.length;shared_w_1190=$get6325(shared_rows_1184,0.0).length;shared_ox_1192=Math.floor((f64(((f64(shared_w_1190) * f64(shared_k_1185)))) / f64(2.0)));shared_oy_1194=Math.floor((f64(((f64(shared_h_1188) * f64(shared_k_1185)))) / f64(2.0)));
return shared_fn1199;
return null;}
function shared_fn1199(shared_dx_1200:f64=NaN,shared_dy_1201:f64=NaN):string{let shared_bx_1203:f64=Math.floor((f64(((f64(shared_dx_1200) + f64(shared_ox_1192)))) / f64(shared_k_1185)));
let shared_by_1205:f64=Math.floor((f64(((f64(shared_dy_1201) + f64(shared_oy_1194)))) / f64(shared_k_1185)));
if(($logical6328=($logical6327=($logical6326=(shared_bx_1203 < f64(0.0)),$logical6326?true:(shared_by_1205 < f64(0.0))),$logical6327?true:(shared_bx_1203 >= f64(shared_w_1190))),$logical6328?true:(shared_by_1205 >= f64(shared_h_1188))))return "";
if(shared_flip_1186)(shared_bx_1203 = (f64((f64(shared_w_1190) - f64(1.0))) - f64(shared_bx_1203)));
let shared_c_1207:string=$get6329(shared_rows_1184,shared_by_1205)[i32(shared_bx_1203)];
return ((shared_c_1207 == ".")?"":shared_c_1207);
return "";}
function shared_bitmap_site3_847($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string)|null{shared_rows_1214=$arg0;shared_k_1215=$arg1;shared_flip_1216=$arg2;shared_h_1218=shared_rows_1214.length;shared_w_1220=$get6330(shared_rows_1214,0.0).length;shared_ox_1222=Math.floor((f64(((f64(shared_w_1220) * f64(shared_k_1215)))) / f64(2.0)));shared_oy_1224=Math.floor((f64(((f64(shared_h_1218) * f64(shared_k_1215)))) / f64(2.0)));
return shared_fn1229;
return null;}
function shared_fn1229(shared_dx_1230:f64=NaN,shared_dy_1231:f64=NaN):string{let shared_bx_1233:f64=Math.floor((f64(((f64(shared_dx_1230) + f64(shared_ox_1222)))) / f64(shared_k_1215)));
let shared_by_1235:f64=Math.floor((f64(((f64(shared_dy_1231) + f64(shared_oy_1224)))) / f64(shared_k_1215)));
if(($logical6333=($logical6332=($logical6331=(shared_bx_1233 < f64(0.0)),$logical6331?true:(shared_by_1235 < f64(0.0))),$logical6332?true:(shared_bx_1233 >= f64(shared_w_1220))),$logical6333?true:(shared_by_1235 >= f64(shared_h_1218))))return "";
if(shared_flip_1216)(shared_bx_1233 = (f64((f64(shared_w_1220) - f64(1.0))) - f64(shared_bx_1233)));
let shared_c_1237:string=$get6334(shared_rows_1214,shared_by_1235)[i32(shared_bx_1233)];
return ((shared_c_1237 == ".")?"":shared_c_1237);
return "";}
function scene_zAt_1239(scene_a_1256:MaskActor=changetype<MaskActor>(0),scene_i_1257:f64=NaN,scene_u_1258:f64=NaN):Record5003{let scene_side_1260:f64=(truth((f64(scene_i_1257) % f64(2.0)))?1.0:0.6);let scene_x0_1262:f64=(f64(scene_a_1256.x) + f64((f64(scene_a_1256.w) * f64(0.78))));let scene_y0_1264:f64=(f64(scene_a_1256.y) + f64(7.0));
let scene_x_1266:f64=(f64((f64(scene_x0_1262) + f64((f64((f64(13.0) * f64(scene_side_1260))) * f64(scene_u_1258))))) + f64((f64(2.5) * f64(sin((f64((f64((f64(TAU) * f64(1.1))) * f64(scene_u_1258))) + f64((f64(scene_i_1257) * f64(2.1)))))))));let scene_y_1268:f64=(f64(scene_y0_1264) - f64((f64(32.0) * f64(((f64(1.0) - f64(pow((f64(1.0) - f64(scene_u_1258)),1.35))))))));
let scene_size_1270:f64=((scene_u_1258 < f64(0.18))?0.0:((scene_u_1258 < f64(0.42))?1.0:((scene_u_1258 < f64(0.68))?2.0:3.0)));let scene_k_1272:f64=Math.min(1.0,(f64(scene_u_1258) / f64(0.06)));
return $object6335(scene_x_1266,scene_y_1268,scene_size_1270,scene_k_1272);
return changetype<Record5003>(0);}
function scene_shut_1241(scene_p_1277:Writer=changetype<Writer>(0),scene_a_1278:MaskActor=changetype<MaskActor>(0)):void{{const $items6336=shared_eyes_839(scene_a_1278)!;for(let $i6337:i32=0;$i6337<$items6336.length;$i6337++){let scene_e_1280:Record3939=$items6336[$i6337];{{const $items6338=scene_e_1280.v_px;for(let $i6339:i32=0;$i6339<$items6338.length;$i6339++){const $bind6340:Array<f64>|null=$items6338[$i6339];let scene_x_1283:f64=$bind6340![0];let scene_y_1285:f64=$bind6340![1];scene_p_1277.px((f64(scene_a_1278.x) + f64(scene_x_1283)),(f64(scene_a_1278.y) + f64(scene_y_1285)),scene_e_1280.v_skin);}}
let scene_lid_1287:f64=($logical6345=shared_colorAt_914(scene_a_1278,(f64(scene_e_1280.v_x0) - f64(1.0)),(f64(scene_e_1280.v_y0) - f64(4.0))),truth($logical6345)?$logical6345:shared_colorAt_914(scene_a_1278,$get6341($get6342(scene_e_1280.v_px,0.0),0.0),$get6343($get6344(scene_e_1280.v_px,0.0),1.0)));
let scene_y_1289:f64=(f64((f64(scene_a_1278.y) + f64(scene_e_1280.v_y1))) - f64(1.0));
{let scene_x_1291:f64=scene_e_1280.v_x0;for(;(scene_x_1291 <= f64(scene_e_1280.v_x1));scene_x_1291++)scene_p_1277.px((f64(scene_a_1278.x) + f64(scene_x_1291)),scene_y_1289,4280227622.0);}
scene_p_1277.px((f64((f64(scene_a_1278.x) + f64(scene_e_1280.v_x0))) - f64(1.0)),(f64(scene_y_1289) - f64(1.0)),4280227622.0);
scene_p_1277.px((f64((f64(scene_a_1278.x) + f64(scene_e_1280.v_x1))) + f64(1.0)),(f64(scene_y_1289) - f64(1.0)),4280227622.0);
(scene_lid_1287,NaN);}}}}
function scene_draw_1243($arg0:Writer=changetype<Writer>(0),scene_t_1298:f64=NaN,scene_o_1299:Record1381=changetype<Record1381>(0)):void{scene_p_1297=$arg0;scene_C_1301=fit(scene_o_1299.v_palette,6.0);scene_a_1303=scene_o_1299.v_actor;let scene_breath_1305:f64=(f64(0.5) + f64((f64(0.5) * f64(sin((f64((f64(((f64(scene_t_1298) / f64(scene_D_1245)))) * f64(TAU))) * f64(2.0)))))));
scene_shut_1241(scene_p_1297,scene_a_1303);
scene_p_1297.glow(0.0,(f64(scene_a_1303.y) + f64(10.0)),24.0,$get6346(scene_C_1301,3.0),(f64(0.1) + f64((f64(0.1) * f64(scene_breath_1305)))));
$cycle6347(scene_t_1298,scene_D_1245,5.0,(f64(scene_o_1299.v_seed) + f64(6.0)),scene_D_1245,scene_fn1311);
$cycle6348(scene_t_1298,scene_D_1245,14.0,(f64(scene_o_1299.v_seed) + f64(4.0)),scene_fn1328,scene_fn1335);
let scene_zs_1348:Array<Record5438>=[];
{let scene_i_1350:f64=0.0;for(;(scene_i_1350 < f64(scene_NZ_1247));scene_i_1350++)scene_zs_1348.push($object6349(scene_i_1350,(f64((f64(((f64(((f64(((f64(scene_t_1298) - f64((f64(((f64(scene_i_1350) * f64(scene_D_1245)))) / f64(scene_NZ_1247)))))) % f64(scene_D_1245)))) + f64(scene_D_1245)))) % f64(scene_D_1245))) / f64(scene_D_1245))));}
stableSort<Record5438>(((scene_zs_1348)!),scene_fn1355);
{const $items6351=scene_zs_1348;for(let $i6352:i32=0;$i6352<$items6351.length;$i6352++){const $bind6353:Record5438=$items6351[$i6352];let scene_i_1360:f64=$bind6353.v_i;let scene_u_1362:f64=$bind6353.v_u;{let scene_z_1364:Record5003=scene_zAt_1239(scene_a_1303,scene_i_1360,scene_u_1362);
if((scene_u_1362 > f64(0.9))){let scene_k_1366:f64=(f64(((f64(scene_u_1362) - f64(0.9)))) / f64(0.1));
{let scene_j_1368:f64=0.0;for(;(scene_j_1368 < f64(7.0));scene_j_1368++){let scene_an_1370:f64=(f64((f64(((f64(scene_j_1368) / f64(7.0)))) * f64(TAU))) + f64(scene_i_1360));let scene_d_1372:f64=(f64(3.0) + f64((f64(6.0) * f64(Math.sqrt(scene_k_1366)))));
scene_p_1297.dot((f64(scene_z_1364.v_x) + f64((f64(cos(scene_an_1370)) * f64(scene_d_1372)))),(f64(scene_z_1364.v_y) + f64((f64((f64(sin(scene_an_1370)) * f64(scene_d_1372))) * f64(0.8)))),(truth((f64(scene_j_1368) % f64(2.0)))?$get6354(scene_C_1301,4.0):$get6355(scene_C_1301,5.0)),(f64(1.2) - f64(scene_k_1366)));}}
scene_p_1297.glow(scene_z_1364.v_x,scene_z_1364.v_y,10.0,$get6356(scene_C_1301,3.0),(f64(0.25) * f64(((f64(1.0) - f64(scene_k_1366))))));
continue;}
{let scene_j_1374:f64=1.0;for(;(scene_j_1374 <= f64(6.0));scene_j_1374++){let scene_q_1376:Record5003=scene_zAt_1239(scene_a_1303,scene_i_1360,Math.max(0.0,(f64(scene_u_1362) - f64((f64(scene_j_1374) * f64(0.025))))));
if(($logical6357=((f64(scene_j_1374) % f64(2.0)) == 0.0),$logical6357?true:((f64(scene_u_1362) - f64((f64(scene_j_1374) * f64(0.025)))) < f64(0.05))))continue;
scene_p_1297.dot((f64(scene_q_1376.v_x) - f64(1.0)),(f64((f64(scene_q_1376.v_y) + f64(4.0))) + f64(scene_q_1376.v_size)),$get6358(scene_C_1301,3.0),(f64(((f64(1.0) - f64((f64(scene_j_1374) / f64(7.0)))))) * f64(0.9)));}}
let scene_old_1378:f64=((scene_u_1362 > f64(0.78))?1.0:0.0);let scene_R_1380:Array<f64>=(truth(scene_old_1378)?[$get6359(scene_C_1301,0.0),$get6360(scene_C_1301,1.0),$get6361(scene_C_1301,2.0),$get6362(scene_C_1301,3.0)]:[$get6363(scene_C_1301,1.0),$get6364(scene_C_1301,2.0),$get6365(scene_C_1301,3.0),$get6366(scene_C_1301,4.0)]);
shared_icon_837(scene_p_1297,scene_z_1364.v_x,scene_z_1364.v_y,7.0,$get6367(scene_ZS_1249,scene_z_1364.v_size),scene_R_1380,scene_z_1364.v_k);
if(!(truth(scene_old_1378)))scene_p_1297.px((f64((f64(scene_z_1364.v_x) - f64(2.0))) - f64(scene_z_1364.v_size)),(f64((f64(scene_z_1364.v_y) - f64(2.0))) - f64((f64(scene_z_1364.v_size) * f64(0.8)))),$get6368(scene_C_1301,5.0));
scene_p_1297.glow(scene_z_1364.v_x,scene_z_1364.v_y,(f64(7.0) + f64((f64(scene_z_1364.v_size) * f64(3.0)))),$get6369(scene_C_1301,3.0),(f64(((truth(scene_old_1378)?0.12:0.26))) * f64(scene_z_1364.v_k)));}}}}
function scene_fn1311(scene_age_1312:f64=NaN,scene_life_1313:f64=NaN,scene_r_1314:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_u_1316:f64=(f64(scene_age_1312) / f64(scene_life_1313));let scene_x_1318:f64=(f64((f64(scene_a_1303.x) + f64((f64(scene_a_1303.w) * f64(scene_r_1314.range(0.3,1.1)))))) + f64((f64(sin((f64((f64(scene_u_1316) * f64(TAU))) + f64((f64(scene_r_1314.next()) * f64(TAU)))))) * f64(3.0))));let scene_y_1320:f64=(f64((f64(scene_a_1303.y) + f64(scene_r_1314.range(-(6.0),8.0)))) - f64((f64(scene_u_1316) * f64(10.0))));
let scene_rad_1322:f64=(f64(scene_r_1314.range(3.0,5.0)) * f64(((f64(0.8) + f64((f64(0.4) * f64(scene_u_1316)))))));let scene_k_1324:f64=sin((f64(Math.PI) * f64(scene_u_1316)));
scene_p_1297.glow(scene_x_1318,scene_y_1320,(f64(scene_rad_1322) * f64(2.4)),$get6370(scene_C_1301,3.0),(f64(0.1) * f64(scene_k_1324)));}
function scene_fn1328(scene_r_1329:Rng=changetype<Rng>(0)):f64{return scene_r_1329.range(1.2,2.0);
return NaN;}
function scene_fn1335(scene_age_1336:f64=NaN,scene_life_1337:f64=NaN,scene_r_1338:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_u_1340:f64=(f64(scene_age_1336) / f64(scene_life_1337));let scene_x_1342:f64=(f64((f64(scene_a_1303.x) + f64((f64(scene_a_1303.w) * f64(scene_r_1338.range(0.4,1.1)))))) + f64((f64(sin((f64((f64(scene_age_1336) * f64(2.0))) + f64((f64(scene_r_1338.next()) * f64(TAU)))))) * f64(2.0))));let scene_y_1344:f64=(f64((f64(scene_a_1303.y) + f64(scene_r_1338.range(0.0,10.0)))) - f64((f64(scene_age_1336) * f64(scene_r_1338.range(10.0,18.0)))));
let scene_tw_1346:f64=(f64(sin((f64(Math.PI) * f64(scene_u_1340)))) * f64(((f64(0.6) + f64((f64(0.4) * f64(sin((f64((f64(scene_age_1336) * f64(9.0))) + f64((f64(scene_r_1338.next()) * f64(TAU))))))))))));
if((scene_tw_1346 < f64(0.15)))return;
sparkle(scene_p_1297,scene_x_1342,scene_y_1344,(($logical6371=(scene_tw_1346 > f64(0.7)),$logical6371?(scene_r_1338.next() < f64(0.4)):false)?1.0:0.0),$get6372(scene_C_1301,4.0),$get6373(scene_C_1301,3.0),(f64(0.3) * f64(scene_tw_1346)));
scene_p_1297.dot(scene_x_1342,scene_y_1344,((scene_tw_1346 > f64(0.6))?$get6374(scene_C_1301,5.0):$get6375(scene_C_1301,4.0)),(f64(scene_tw_1346) * f64(1.3)));}
function scene_fn1355(scene_p1_1356:Record5438=changetype<Record5438>(0),scene_p2_1357:Record5438=changetype<Record5438>(0)):f64{return (f64(scene_p2_1357.v_u) - f64(scene_p1_1356.v_u));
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
let support_PF_612:Record1946=$object6376(1.0,2.0,4.0);
let support_B_614:Record1958=$object6377(0.0,1.0,2.0);
let shared_SHAPES_849:Map<MaskBits,Record3551|null>=new Map<MaskBits,Record3551|null>();
let shared_colorAt_914:((a0:MaskActor,a1:f64,a2:f64)=>f64)=shared_fn920;
let shared_EYES_1002:Map<MaskBits,Array<Record3939>|null>=new Map<MaskBits,Array<Record3939>|null>();
let scene_D_1245:f64=2.4;let scene_NZ_1247:f64=3.0;
let scene_ZS_1249:Array<((a0:f64,a1:f64)=>string)|null>=[shared_bitmap_site0_841((["#####","...#.","..#..",".#...","#####"])),shared_bitmap_site1_843((["#######",".....#.","....#..","...#...","..#....",".#.....","#######"])),shared_bitmap_site2_845(([".#######.","#########","......##.",".....##..","....##...","...##....","..##.....","#########",".#######."])),shared_bitmap_site3_847(([".#########.","###########",".......###.","......###..",".....###...","....###....","...###.....","..###......",".###.......","###########",".#########."]))];
function $array6163(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6164():Record470{const r=new Record470();return r;}
function $get6166(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6167(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6169(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6173(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push6174(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6175():Record511{const r=new Record511();return r;}
function $get6177(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6179(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object6181(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6184(a0:f64):Record1869{const r=new Record1869();r.v_length=a0;return r;}
function $from6186(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6188(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6189(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6190(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6192(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6193(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6194(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6195(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6196(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6197():Record2789{const r=new Record2789();return r;}
function $array6198(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6205(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6207(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6223(a0:f64,a1:f64,a2:((a0:f64,a1:f64)=>bool),a3:Array<Array<f64>>,a4:Array<Array<f64>>,a5:Array<Array<f64>>,a6:Array<Array<f64>>,a7:Array<f64>,a8:Array<Array<f64>>):Record3551|null{const r=new Record3551();r.v_w=a0;r.v_h=a1;r.v_on=a2;r.v_body=a3;r.v_up=a4;r.v_side=a5;r.v_outline=a6;r.v_top=a7;r.v_rows=a8;return r;}
function $get6228(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6230(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6231(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6232(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6236(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $key6237(a:Record960|null,k:string):f64{return NaN;}
function $key6238(a:Record960|null,k:string):f64{return NaN;}
function $key6240(a:Record960|null,k:string):f64{return NaN;}
function $get6242(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6244(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6245(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6246(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6251(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6252(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Record3939)):Array<Record3939>|null{const out=new Array<Record3939>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6273(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6274(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $variadic6276(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic6277(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $variadic6278(a:Array<f64>):f64{let r:f64=Infinity;for(let i:i32=0;i<a.length;i++)r=Math.min(r,a[i]);return r;}
function $variadic6279(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $object6275(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>|null>):Record3939{const r=new Record3939();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;return r;}
function $array6288(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $get6292(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6293(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $spread6294(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $spread6295(a0:Map<f64,f64>):Array<Array<f64>|null>{const r=new Array<Array<f64>|null>();const keys=a0.keys();for(let i:i32=0;i<keys.length;i++)r.push([keys[i],a0.get(keys[i])]);return r;}
function $object6301(a0:f64,a1:f64,a2:f64,a3:f64,a4:Array<Array<f64>|null>,a5:f64):Record3939{const r=new Record3939();r.v_x0=a0;r.v_x1=a1;r.v_y0=a2;r.v_y1=a3;r.v_px=a4;r.v_skin=a5;return r;}
function $get6308(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6309(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6310(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6311(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6313(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6314(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6315(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6319(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6320(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6324(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6325(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6329(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6330(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6334(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object6335(a0:f64,a1:f64,a2:f64,a3:f64):Record5003{const r=new Record5003();r.v_x=a0;r.v_y=a1;r.v_size=a2;r.v_k=a3;return r;}
function $get6341(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6342(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6343(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6344(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6346(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle6347(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle6348(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $object6349(a0:f64,a1:f64):Record5438{const r=new Record5438();r.v_i=a0;r.v_u=a1;return r;}
function $get6354(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6355(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6356(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6358(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6359(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6360(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6361(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6364(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6365(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6367(a:Array<((a0:f64,a1:f64)=>string)|null>,i:f64):((a0:f64,a1:f64)=>string)|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6372(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6375(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6376(a0:f64,a1:f64,a2:f64):Record1946{const r=new Record1946();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6377(a0:f64,a1:f64,a2:f64):Record1958{const r=new Record1958();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6379(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2003|null,a12:f64,a13:f64):Record2003|null{const r=new Record2003();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6381(a:Array<Record2003|null>,i:f64):Record2003|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array6388(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6390(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6392(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6395():Record1968{const r=new Record1968();return r;}

export function drawNative(time:f64):void{const o=new Record1381();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21])))];o.v_seed=PARAM[1];scene_draw_1243(canvas,time%2.4,o);}
