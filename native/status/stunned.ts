// Native port of status/stunned; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1729{v_length:f64=NaN;}
class Record2649{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record878{v_e:f64=NaN;v_b:f64=NaN;v_w:f64=NaN;}
class Record4150{v_length:f64=NaN;}
class Record4176{v_i:f64=NaN;v_th:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_near:bool=false;has_v_near:bool=false;v_depth:f64=NaN;v_bird:bool=false;has_v_bird:bool=false;v_rx:f64=NaN;v_ry:f64=NaN;v_cy:f64=NaN;}
class Record1135{v_palette:Array<f64>=changetype<Array<f64>>(0);v_birds:Array<f64>=changetype<Array<f64>>(0);v_actor:MaskActor=changetype<MaskActor>(0);v_beak:f64=NaN;v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1863|null>=changetype<Array<Record1863|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1828=$object5197()){(this.v_list = []);
(this.v_ground = ($nullish5198=support_opts_622.v_ground,($nullish5198==null?(support_fn625):$nullish5198)));}
add(support_b_632:Record1863|null=null):void{let support_life_634:f64=($nullish5180=support_b_632!.v_life,(isNaN($nullish5180)?1.0:$nullish5180));
this.v_list.push($object5181(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1863|null=$get5183(this.v_list,support_i_646);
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
if(($logical5185=($logical5184=(support_b_648!.v_g <= f64(0.0)),$logical5184?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5185?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5186=(support_b_648!.v_bounce > f64(0.0)),$logical5186?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5187=this.v_list;for(let $i5188:i32=0;$i5188<$items5187.length;$i5188++){let support_b_660:Record1863|null=$items5187[$i5188];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5190(((($nullish5191=support_b_660!.v_ramp,($nullish5191==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5191))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5192(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5193(support_R_670,(f64(support_n_672) - f64(1.0))):$get5194(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5195(support_R_670,(f64(support_n_672) - f64(3.0))):$get5196(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1806{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1818{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1863{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1828{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5045:bool=false;
let $logical5054:f64=NaN;
let $logical5055:f64=NaN;
let $logical5074:bool=false;
let $nullish5082:f64=NaN;
let $nullish5083:f64=NaN;
let $logical5084:bool=false;
let $logical5085:bool=false;
let $logical5086:bool=false;
let $logical5087:bool=false;
let $logical5089:bool=false;
let $logical5091:bool=false;
let $logical5092:bool=false;
let $logical5094:bool=false;
let $logical5095:bool=false;
let $logical5096:bool=false;
let $logical5100:Record878|null=null;
let $logical5102:bool=false;
let $logical5104:bool=false;
let $logical5108:bool=false;
let $logical5109:bool=false;
let $logical5110:bool=false;
let $logical5111:f64=NaN;
let $logical5114:bool=false;
let $logical5115:bool=false;
let $logical5116:bool=false;
let $logical5118:bool=false;
let $logical5119:bool=false;
let $logical5120:bool=false;
let $logical5122:bool=false;
let $logical5123:bool=false;
let $logical5124:bool=false;
let $logical5125:bool=false;
let $logical5126:bool=false;
let $logical5128:bool=false;
let $logical5129:bool=false;
let $logical5130:bool=false;
let $logical5131:bool=false;
let $logical5133:bool=false;
let $logical5134:bool=false;
let $logical5135:bool=false;
let $logical5136:bool=false;
let $logical5137:bool=false;
let $logical5139:bool=false;
let $logical5146:bool=false;
let $logical5167:bool=false;
let $nullish5180:f64=NaN;
let $logical5184:bool=false;
let $logical5185:bool=false;
let $logical5186:bool=false;
let $nullish5189:Array<f64>=changetype<Array<f64>>(0);
let $nullish5191:Array<f64>=changetype<Array<f64>>(0);
let $nullish5198:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_a_1211:MaskActor=changetype<MaskActor>(0);
let scene_C_1209:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1205:Writer=changetype<Writer>(0);
let scene_f_1176:((a0:f64,a1:f64)=>string)|null=null;
let scene_far_1151:bool=false;
let scene_Bd_1147:Array<f64>=changetype<Array<f64>>(0);
let scene_ry_1122:f64=NaN;
let scene_rx_1120:f64=NaN;
let scene_cy_1118:f64=NaN;
let scene_t_1115:f64=NaN;
let scene_dy_1086:f64=NaN;
let scene_dx_1085:f64=NaN;
let scene_dy_1065:f64=NaN;
let scene_dx_1064:f64=NaN;
let shared_oy_1027:f64=NaN;
let shared_ox_1025:f64=NaN;
let shared_w_1023:f64=NaN;
let shared_h_1021:f64=NaN;
let shared_flip_1019:bool=false;
let shared_k_1018:f64=NaN;
let shared_rows_1017:Array<string>=changetype<Array<string>>(0);
let shared_r0_995:f64=NaN;
let shared_n_979:f64=NaN;
let shared_c_977:f64=NaN;
let shared_s_974:f64=NaN;
let shared_f_973:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let shared_r0_949:f64=NaN;
let shared_n_933:f64=NaN;
let shared_c_931:f64=NaN;
let shared_s_928:f64=NaN;
let shared_f_927:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_inside_886:((a0:f64,a1:f64)=>string)|null=null;
let shared_oy_858:f64=NaN;
let shared_ox_856:f64=NaN;
let shared_w_854:f64=NaN;
let shared_h_852:f64=NaN;
let shared_flip_850:bool=false;
let shared_k_849:f64=NaN;
let shared_rows_848:Array<string>=changetype<Array<string>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5045=(numbers_t_412 <= f64(numbers_t0_413)),$logical5045?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5046((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5047()):Array<Array<f64>|null>{const $bind5048:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5048.v_jag)?0.22:$bind5048.v_jag);let shape_depth_482:f64=(isNaN($bind5048.v_depth)?5.0:$bind5048.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5049(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5051:Array<f64>|null=$get5050(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5051![0];let shape_ay_495:f64=$bind5051![1];const $bind5053:Array<f64>|null=$get5052(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5053![0];let shape_by_500:f64=$bind5053![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5057(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5054=shape_L_506,truth($logical5054)?$logical5054:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5055=shape_L_506,truth($logical5055)?$logical5055:1.0)))))) * f64(shape_off_508))))],$get5056(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5058()):Array<Array<Array<f64>|null>>{const $bind5059:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5059.v_count)?3.0:$bind5059.v_count);let shape_len_520:f64=(isNaN($bind5059.v_len)?20.0:$bind5059.v_len);let shape_jag_522:f64=(isNaN($bind5059.v_jag)?0.3:$bind5059.v_jag);let shape_spread_524:f64=(isNaN($bind5059.v_spread)?0.9:$bind5059.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5061:Array<f64>|null=$get5060(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5061![0];let shape_y_535:f64=$bind5061![1];const $bind5063:Array<f64>|null=$get5062(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5063![0];let shape_py_540:f64=$bind5063![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5064(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5069(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5071((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5072(support_R_704,(f64(support_n_706) - f64(2.0))):$get5073(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5074=(support_r_736 <= f64(0.0)),$logical5074?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5075((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5076(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5077(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5078(support_R_747,(f64(support_n_749) - f64(3.0))):$get5079(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2649=$object5080()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5081((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5082=support_opts_783.v_a,(isNaN($nullish5082)?1.0:$nullish5082));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5083=support_opts_783.v_glint,(isNaN($nullish5083)?-(1.0):$nullish5083));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5087=($logical5085=($logical5084=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5084?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5085?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5087?true:(($logical5086=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5086?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5088(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5089=(support_glint_802 >= f64(0.0)),$logical5089?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5090(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5092=($logical5091=(support_u_813 >= f64(0.0)),$logical5091?(support_u_813 <= f64(1.0)):false),$logical5092?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_bitmap_833($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string){shared_rows_848=$arg0;shared_k_849=$arg1;shared_flip_850=$arg2;shared_h_852=shared_rows_848.length;shared_w_854=$get5093(shared_rows_848,0.0).length;shared_ox_856=Math.floor((f64(((f64(shared_w_854) * f64(shared_k_849)))) / f64(2.0)));shared_oy_858=Math.floor((f64(((f64(shared_h_852) * f64(shared_k_849)))) / f64(2.0)));
return shared_fn863;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn863(shared_dx_864:f64=NaN,shared_dy_865:f64=NaN):string{let shared_bx_867:f64=Math.floor((f64(((f64(shared_dx_864) + f64(shared_ox_856)))) / f64(shared_k_849)));
let shared_by_869:f64=Math.floor((f64(((f64(shared_dy_865) + f64(shared_oy_858)))) / f64(shared_k_849)));
if(($logical5096=($logical5095=($logical5094=(shared_bx_867 < f64(0.0)),$logical5094?true:(shared_by_869 < f64(0.0))),$logical5095?true:(shared_bx_867 >= f64(shared_w_854))),$logical5096?true:(shared_by_869 >= f64(shared_h_852))))return "";
if(shared_flip_850)(shared_bx_867 = (f64((f64(shared_w_854) - f64(1.0))) - f64(shared_bx_867)));
let shared_c_871:string=$get5097(shared_rows_848,shared_by_869)[i32(shared_bx_867)];
return ((shared_c_871 == ".")?"":shared_c_871);
return "";}
function shared_icon_835(shared_p_882:Writer=changetype<Writer>(0),shared_x_883:f64=NaN,shared_y_884:f64=NaN,shared_ext_885:f64=NaN,$arg4:((a0:f64,a1:f64)=>string)|null=null,shared_R_887:Array<f64>=changetype<Array<f64>>(0),shared_a_888:f64=1.0,shared_paint_889:Record878|null=null):void{shared_inside_886=$arg4;let shared_X_891:f64=round(shared_x_883);let shared_Y_893:f64=round(shared_y_884);let shared_at_895:((a0:f64,a1:f64)=>bool)=shared_fn900;
{let shared_dy_904:f64=(f64(-(shared_ext_885)) - f64(1.0));for(;(shared_dy_904 <= f64((f64(shared_ext_885) + f64(1.0))));shared_dy_904++){let shared_dx_906:f64=(f64(-(shared_ext_885)) - f64(1.0));for(;(shared_dx_906 <= f64((f64(shared_ext_885) + f64(1.0))));shared_dx_906++){let shared_ch_908:string=shared_inside_886!(shared_dx_906,shared_dy_904);
let shared_c_910:f64=NaN;
if((shared_ch_908!="")){if(($logical5100=shared_paint_889,(changetype<usize>($logical5100)!=0)?!isNaN($key5099(shared_paint_889,shared_ch_908)):false))(shared_c_910 = $key5101(shared_paint_889,shared_ch_908));else {let shared_top_912:bool=!(shared_at_895(shared_dx_906,(f64(shared_dy_904) - f64(1.0))));let shared_left_914:bool=!(shared_at_895((f64(shared_dx_906) - f64(1.0)),shared_dy_904));let shared_bottom_916:bool=!(shared_at_895(shared_dx_906,(f64(shared_dy_904) + f64(1.0))));let shared_right_918:bool=!(shared_at_895((f64(shared_dx_906) + f64(1.0)),shared_dy_904));
(shared_c_910 = (($logical5102=shared_top_912,$logical5102?true:shared_left_914)?$get5103(shared_R_887,3.0):(($logical5104=shared_bottom_916,$logical5104?true:shared_right_918)?$get5105(shared_R_887,1.0):$get5106(shared_R_887,2.0))));}}else if(($logical5111=$get5107(shared_R_887,0.0),truth($logical5111)?(($logical5110=($logical5109=($logical5108=shared_at_895((f64(shared_dx_906) - f64(1.0)),shared_dy_904),$logical5108?true:shared_at_895((f64(shared_dx_906) + f64(1.0)),shared_dy_904)),$logical5109?true:shared_at_895(shared_dx_906,(f64(shared_dy_904) - f64(1.0)))),$logical5110?true:shared_at_895(shared_dx_906,(f64(shared_dy_904) + f64(1.0))))):false))(shared_c_910 = $get5112(shared_R_887,0.0));else continue;
shared_p_882.dot((f64(shared_X_891) + f64(shared_dx_906)),(f64(shared_Y_893) + f64(shared_dy_904)),shared_c_910,shared_a_888);}}}}
function shared_fn900(shared_dx_901:f64=NaN,shared_dy_902:f64=NaN):bool{return !(!((shared_inside_886!(shared_dx_901,shared_dy_902)!="")));
return false;}
function shared_fn926($arg0:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg1:f64=NaN,shared_ang_929:f64=0.0):((a0:f64,a1:f64)=>string){shared_f_927=$arg0;shared_s_928=$arg1;shared_c_931=cos(shared_ang_929);shared_n_933=sin(shared_ang_929);
return shared_fn938;
return changetype<((a0:f64,a1:f64)=>string)>(0);}
function shared_fn938(shared_dx_939:f64=NaN,shared_dy_940:f64=NaN):string{let shared_x_942:f64=(f64(shared_dx_939) + f64(0.5));let shared_y_944:f64=(f64(shared_dy_940) + f64(0.5));
return (truth(shared_f_927((f64(((f64((f64(shared_x_942) * f64(shared_c_931))) + f64((f64(shared_y_944) * f64(shared_n_933)))))) / f64(shared_s_928)),(f64(((f64((f64(-(shared_x_942)) * f64(shared_n_933))) + f64((f64(shared_y_944) * f64(shared_c_931)))))) / f64(shared_s_928))))?"#":"");
return "";}
function shared_starShape_837($arg0:f64=0.45):((a0:f64,a1:f64)=>bool){shared_r0_949=$arg0;return shared_fn954;
return changetype<((a0:f64,a1:f64)=>bool)>(0);}
function shared_fn954(shared_u_955:f64=NaN,shared_v_956:f64=NaN):bool{let shared_a_958:f64=(f64(atan2(shared_v_956,shared_u_955)) + f64((f64(Math.PI) / f64(2.0))));let shared_d_960:f64=hypot(shared_u_955,shared_v_956);let shared_seg_962:f64=(f64(((f64(2.0) * f64(Math.PI)))) / f64(5.0));
let shared_k_964:f64=(f64(1.0) - f64((f64(Math.abs((f64(((f64(((f64(((f64(shared_a_958) % f64(shared_seg_962)))) + f64(shared_seg_962)))) % f64(shared_seg_962)))) - f64((f64(shared_seg_962) / f64(2.0)))))) / f64(((f64(shared_seg_962) / f64(2.0)))))));
return (shared_d_960 <= f64((f64(1.0) - f64((f64(((f64(1.0) - f64(shared_r0_949)))) * f64(pow(shared_k_964,0.8)))))));
return false;}
function shared_fn972($arg0:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0),$arg1:f64=NaN,shared_ang_975:f64=0.0):((a0:f64,a1:f64)=>string)|null{shared_f_973=$arg0;shared_s_974=$arg1;shared_c_977=cos(shared_ang_975);shared_n_979=sin(shared_ang_975);
return shared_fn984;
return null;}
function shared_fn984(shared_dx_985:f64=NaN,shared_dy_986:f64=NaN):string{let shared_x_988:f64=(f64(shared_dx_985) + f64(0.5));let shared_y_990:f64=(f64(shared_dy_986) + f64(0.5));
return (shared_f_973((f64(((f64((f64(shared_x_988) * f64(shared_c_977))) + f64((f64(shared_y_990) * f64(shared_n_979)))))) / f64(shared_s_974)),(f64(((f64((f64(-(shared_x_988)) * f64(shared_n_979))) + f64((f64(shared_y_990) * f64(shared_c_977)))))) / f64(shared_s_974)))?"#":"");
return "";}
function shared_starShape_site1_839($arg0:f64=0.45):((a0:f64,a1:f64)=>bool){shared_r0_995=$arg0;return shared_fn1000;
return changetype<((a0:f64,a1:f64)=>bool)>(0);}
function shared_fn1000(shared_u_1001:f64=NaN,shared_v_1002:f64=NaN):bool{let shared_a_1004:f64=(f64(atan2(shared_v_1002,shared_u_1001)) + f64((f64(Math.PI) / f64(2.0))));let shared_d_1006:f64=hypot(shared_u_1001,shared_v_1002);let shared_seg_1008:f64=(f64(((f64(2.0) * f64(Math.PI)))) / f64(5.0));
let shared_k_1010:f64=(f64(1.0) - f64((f64(Math.abs((f64(((f64(((f64(((f64(shared_a_1004) % f64(shared_seg_1008)))) + f64(shared_seg_1008)))) % f64(shared_seg_1008)))) - f64((f64(shared_seg_1008) / f64(2.0)))))) / f64(((f64(shared_seg_1008) / f64(2.0)))))));
return (shared_d_1006 <= f64((f64(1.0) - f64((f64(((f64(1.0) - f64(shared_r0_995)))) * f64(pow(shared_k_1010,0.8)))))));
return false;}
function shared_bitmap_site2_841($arg0:Array<string>=changetype<Array<string>>(0),$arg1:f64=1.0,$arg2:bool=false):((a0:f64,a1:f64)=>string)|null{shared_rows_1017=$arg0;shared_k_1018=$arg1;shared_flip_1019=$arg2;shared_h_1021=shared_rows_1017.length;shared_w_1023=$get5113(shared_rows_1017,0.0).length;shared_ox_1025=Math.floor((f64(((f64(shared_w_1023) * f64(shared_k_1018)))) / f64(2.0)));shared_oy_1027=Math.floor((f64(((f64(shared_h_1021) * f64(shared_k_1018)))) / f64(2.0)));
return shared_fn1032;
return null;}
function shared_fn1032(shared_dx_1033:f64=NaN,shared_dy_1034:f64=NaN):string{let shared_bx_1036:f64=Math.floor((f64(((f64(shared_dx_1033) + f64(shared_ox_1025)))) / f64(shared_k_1018)));
let shared_by_1038:f64=Math.floor((f64(((f64(shared_dy_1034) + f64(shared_oy_1027)))) / f64(shared_k_1018)));
if(($logical5116=($logical5115=($logical5114=(shared_bx_1036 < f64(0.0)),$logical5114?true:(shared_by_1038 < f64(0.0))),$logical5115?true:(shared_bx_1036 >= f64(shared_w_1023))),$logical5116?true:(shared_by_1038 >= f64(shared_h_1021))))return "";
if(shared_flip_1019)(shared_bx_1036 = (f64((f64(shared_w_1023) - f64(1.0))) - f64(shared_bx_1036)));
let shared_c_1040:string=$get5117(shared_rows_1017,shared_by_1038)[i32(shared_bx_1036)];
return ((shared_c_1040 == ".")?"":shared_c_1040);
return "";}
function scene_fn1063($arg0:f64=NaN,$arg1:f64=NaN):string{scene_dx_1064=$arg0;scene_dy_1065=$arg1;let scene_x_1067:f64=(f64(scene_dx_1064) + f64(0.5));let scene_y_1069:f64=(f64(scene_dy_1065) + f64(0.5));
if(($logical5118=(scene_dx_1064 == 3.0),$logical5118?(scene_dy_1065 == -(2.0)):false))return "e";
if(($logical5120=(($logical5119=(scene_dx_1064 == 5.0),$logical5119?true:(scene_dx_1064 == 4.0))),$logical5120?(scene_dy_1065 == -(1.0)):false))return ((scene_dx_1064 == 5.0)?"b":"#");
let scene_wing_1071:Array<Array<f64>>=((true)?[[-(1.0),-(1.0)],[-(1.0),-(2.0)],[-(2.0),-(2.0)],[-(2.0),-(3.0)],[-(3.0),-(3.0)],[-(3.0),-(4.0)]]:[[-(1.0),1.0],[-(1.0),2.0],[-(2.0),2.0],[-(2.0),3.0],[0.0,1.0]]);
if($array5121((scene_wing_1071)!,scene_fn1075))return "w";
if(($logical5122=((f64(pow(((f64(scene_x_1067) / f64(3.3))),2.0)) + f64(pow(((f64(((f64(scene_y_1069) - f64(0.6)))) / f64(1.9))),2.0))) <= f64(1.0)),$logical5122?true:((f64(pow(((f64(scene_x_1067) - f64(2.8))),2.0)) + f64(pow(((f64(scene_y_1069) + f64(1.2))),2.0))) <= f64(pow(1.7,2.0)))))return "#";
if(($logical5126=(($logical5124=(scene_dx_1064 == -(4.0)),$logical5124?(($logical5123=(scene_dy_1065 == -(1.0)),$logical5123?true:(scene_dy_1065 == 0.0))):false)),$logical5126?true:(($logical5125=(scene_dx_1064 == -(5.0)),$logical5125?(scene_dy_1065 == -(1.0)):false))))return "#";
return "";
return "";}
function scene_fn1075($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{const $bind5127:Array<f64>=$arg0;let scene_a_1077:f64=$bind5127[0];let scene_b_1079:f64=$bind5127[1];return ($logical5128=(scene_a_1077 == scene_dx_1064),$logical5128?(scene_b_1079 == scene_dy_1065):false);
return false;}
function scene_fn1084($arg0:f64=NaN,$arg1:f64=NaN):string{scene_dx_1085=$arg0;scene_dy_1086=$arg1;let scene_x_1088:f64=(f64(scene_dx_1085) + f64(0.5));let scene_y_1090:f64=(f64(scene_dy_1086) + f64(0.5));
if(($logical5129=(scene_dx_1085 == 3.0),$logical5129?(scene_dy_1086 == -(2.0)):false))return "e";
if(($logical5131=(($logical5130=(scene_dx_1085 == 5.0),$logical5130?true:(scene_dx_1085 == 4.0))),$logical5131?(scene_dy_1086 == -(1.0)):false))return ((scene_dx_1085 == 5.0)?"b":"#");
let scene_wing_1092:Array<Array<f64>>=((false)?[[-(1.0),-(1.0)],[-(1.0),-(2.0)],[-(2.0),-(2.0)],[-(2.0),-(3.0)],[-(3.0),-(3.0)],[-(3.0),-(4.0)]]:[[-(1.0),1.0],[-(1.0),2.0],[-(2.0),2.0],[-(2.0),3.0],[0.0,1.0]]);
if($array5132((scene_wing_1092)!,scene_fn1096))return "w";
if(($logical5133=((f64(pow(((f64(scene_x_1088) / f64(3.3))),2.0)) + f64(pow(((f64(((f64(scene_y_1090) - f64(0.6)))) / f64(1.9))),2.0))) <= f64(1.0)),$logical5133?true:((f64(pow(((f64(scene_x_1088) - f64(2.8))),2.0)) + f64(pow(((f64(scene_y_1090) + f64(1.2))),2.0))) <= f64(pow(1.7,2.0)))))return "#";
if(($logical5137=(($logical5135=(scene_dx_1085 == -(4.0)),$logical5135?(($logical5134=(scene_dy_1086 == -(1.0)),$logical5134?true:(scene_dy_1086 == 0.0))):false)),$logical5137?true:(($logical5136=(scene_dx_1085 == -(5.0)),$logical5136?(scene_dy_1086 == -(1.0)):false))))return "#";
return "";
return "";}
function scene_fn1096($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{const $bind5138:Array<f64>=$arg0;let scene_a_1098:f64=$bind5138[0];let scene_b_1100:f64=$bind5138[1];return ($logical5139=(scene_a_1098 == scene_dx_1085),$logical5139?(scene_b_1100 == scene_dy_1086):false);
return false;}
function scene_fn1107(scene_s_1108:f64=NaN,scene_ang_1109:f64=0.0):((a0:f64,a1:f64)=>string)|null{return shared_shaped_site0_966(shared_starShape_site1_839(0.44),scene_s_1108,scene_ang_1109);
return null;}
function scene_ring_1042($arg0:f64=NaN,scene_a_1116:MaskActor=changetype<MaskActor>(0)):Array<Record4176>{scene_t_1115=$arg0;scene_cy_1118=(f64(scene_a_1116.y) + f64(2.0));scene_rx_1120=(f64(scene_a_1116.w) * f64(0.62));scene_ry_1122=4.5;
return $from5142(scene_N_1054,scene_fn1127);
return changetype<Array<Record4176>>(0);}
function scene_fn1127(scene___1128:f64=NaN,scene_i_1129:f64=NaN):Record4176{let scene_th_1131:f64=(f64(TAU) * f64(((f64((f64(((f64(scene_TURNS_1052) * f64(scene_t_1115)))) / f64(scene_D_1050))) + f64((f64(scene_i_1129) / f64(scene_N_1054)))))));let scene_s_1133:f64=sin(scene_th_1131);
return $object5143(scene_i_1129,scene_th_1131,(f64(cos(scene_th_1131)) * f64(scene_rx_1120)),(f64(scene_cy_1118) + f64((f64(scene_s_1133) * f64(scene_ry_1122)))),(scene_s_1133 >= f64(0.0)),(f64(0.5) + f64((f64(0.5) * f64(scene_s_1133)))),((f64(scene_i_1129) % f64(2.0)) == 1.0),scene_rx_1120,scene_ry_1122,scene_cy_1118);
return changetype<Record4176>(0);}
function scene_draw1_1044(scene_p_1140:Writer=changetype<Writer>(0),scene_t_1141:f64=NaN,scene_o_1142:Record1135=changetype<Record1135>(0),scene_layer_1143:string=""):void{let scene_C_1145:Array<f64>=fit(scene_o_1142.v_palette,7.0);scene_Bd_1147=fit(scene_o_1142.v_birds,4.0);let scene_a_1149:MaskActor=scene_o_1142.v_actor;scene_far_1151=(scene_layer_1143 == "back");
let scene_dim_1153:((a0:f64)=>f64)=scene_fn1157;
{const $items5144=scene_ring_1042(scene_t_1141,scene_a_1149);for(let $i5145:i32=0;$i5145<$items5144.length;$i5145++){let scene_it_1160:Record4176=$items5144[$i5145];{if((scene_it_1160.v_near == scene_far_1151))continue;
if(!(scene_it_1160.v_bird)){let scene_k_1162:f64=1.0;for(;(scene_k_1162 <= f64(12.0));scene_k_1162++){let scene_th_1164:f64=(f64(scene_it_1160.v_th) - f64((f64(scene_k_1162) * f64(0.085))));let scene_x_1166:f64=(f64(cos(scene_th_1164)) * f64(scene_it_1160.v_rx));let scene_y_1168:f64=(f64((f64(scene_it_1160.v_cy) - f64(1.0))) + f64((f64(sin(scene_th_1164)) * f64(scene_it_1160.v_ry))));
if(($logical5146=((sin(scene_th_1164) >= f64(0.0)) == scene_far_1151),$logical5146?true:(rand(scene_it_1160.v_i,scene_k_1162,Math.floor((f64(((f64((f64(((f64(scene_t_1141) / f64(scene_D_1050)))) * f64(scene_TURNS_1052))) + f64((f64(scene_k_1162) * f64(0.37)))))) * f64(9.0)))) < f64(0.25))))continue;
scene_p_1140.dot(scene_x_1166,scene_y_1168,scene_dim_1153(((scene_k_1162 < f64(4.0))?$get5147(scene_C_1145,6.0):((scene_k_1162 < f64(8.0))?$get5148(scene_C_1145,5.0):$get5149(scene_C_1145,4.0)))),(f64(1.1) - f64((f64(scene_k_1162) / f64(13.0)))));
if((scene_k_1162 < f64(6.0)))scene_p_1140.light(scene_x_1166,scene_y_1168,$get5150(scene_C_1145,4.0),(f64(0.3) * f64(((f64(1.0) - f64((f64(scene_k_1162) / f64(6.0))))))));}}
if(scene_it_1160.v_bird){let scene_up_1170:bool=((f64(Math.floor((f64((f64(scene_t_1141) * f64(8.0))) + f64((f64(scene_it_1160.v_i) * f64(0.5)))))) % f64(2.0)) == 0.0);let scene_bob_1172:f64=(f64(sin((f64((f64((f64(((f64(scene_t_1141) / f64(scene_D_1050)))) * f64(TAU))) * f64(4.0))) + f64(scene_it_1160.v_i)))) * f64(0.7));let scene_flip_1174:bool=scene_it_1160.v_near;
scene_f_1176=$get5151(scene_BIRD_1058,(scene_up_1170?0.0:1.0));let scene_ins_1178:((a0:f64,a1:f64)=>string)|null=(scene_flip_1174?scene_fn1183:scene_f_1176);
shared_icon_835(scene_p_1140,scene_it_1160.v_x,(f64((f64(scene_it_1160.v_y) - f64(3.0))) + f64(scene_bob_1172)),7.0,scene_ins_1178,[$get5152(scene_Bd_1147,0.0),scene_dim_1153($get5153(scene_Bd_1147,1.0)),scene_dim_1153($get5154(scene_Bd_1147,2.0)),scene_dim_1153($get5155(scene_Bd_1147,3.0))],1.0,$object5156($get5157(scene_Bd_1147,0.0),scene_dim_1153(hex(scene_o_1142.v_beak)),scene_dim_1153($get5158(scene_Bd_1147,1.0))));}else {let scene_spin_1187:f64=(f64((f64((f64(((f64(scene_t_1141) / f64(scene_D_1050)))) * f64(TAU))) * f64(3.0))) + f64(scene_it_1160.v_i));let scene_R_1189:Array<f64>=[$get5159(scene_C_1145,0.0),scene_dim_1153($get5160(scene_C_1145,3.0)),scene_dim_1153($get5161(scene_C_1145,4.0)),scene_dim_1153($get5162(scene_C_1145,5.0))];
if((scene_it_1160.v_depth > f64(0.55)))shared_icon_835(scene_p_1140,scene_it_1160.v_x,(f64(scene_it_1160.v_y) - f64(1.0)),7.0,scene_STAR_1102((f64(4.0) + f64((f64(0.8) * f64(scene_it_1160.v_depth)))),scene_spin_1187),scene_R_1189);else shared_icon_835(scene_p_1140,scene_it_1160.v_x,(f64(scene_it_1160.v_y) - f64(1.0)),5.0,shared_bitmap_site2_841(scene_STAR7_1056),scene_R_1189);
scene_p_1140.px(scene_it_1160.v_x,(f64(scene_it_1160.v_y) - f64(1.0)),(scene_far_1151?$get5163(scene_C_1145,5.0):$get5164(scene_C_1145,6.0)));
scene_p_1140.glow(scene_it_1160.v_x,(f64(scene_it_1160.v_y) - f64(1.0)),11.0,$get5165(scene_C_1145,4.0),(f64(0.24) + f64((f64(0.3) * f64(scene_it_1160.v_depth)))));
scene_p_1140.glow(scene_it_1160.v_x,(f64(scene_it_1160.v_y) - f64(1.0)),4.0,$get5166(scene_C_1145,6.0),(f64(0.3) * f64(scene_it_1160.v_depth)));
let scene_fr_1191:f64=exp(-((pow(((f64(atan2(sin((f64(scene_it_1160.v_th) - f64((f64(Math.PI) / f64(2.0))))),cos((f64(scene_it_1160.v_th) - f64((f64(Math.PI) / f64(2.0))))))) / f64(0.32))),2.0))));
if(($logical5167=!(scene_far_1151),$logical5167?(scene_fr_1191 > f64(0.08)):false))support_flare_604(scene_p_1140,scene_it_1160.v_x,(f64(scene_it_1160.v_y) - f64(1.0)),(f64(9.0) * f64(scene_fr_1191)),scene_fr_1191,[$get5168(scene_C_1145,3.0),$get5169(scene_C_1145,4.0),$get5170(scene_C_1145,5.0),$get5171(scene_C_1145,6.0)]);}}}}}
function scene_fn1157(scene_c_1158:f64=NaN):f64{return ((scene_far_1151?mix(scene_c_1158,$get5172(scene_Bd_1147,0.0),0.3):scene_c_1158));
return NaN;}
function scene_fn1183(scene_dx_1184:f64=NaN,scene_dy_1185:f64=NaN):string{return scene_f_1176!(-(scene_dx_1184),scene_dy_1185);
return "";}
function scene_drawBack_1046(scene_p_1197:Writer=changetype<Writer>(0),scene_t_1198:f64=NaN,scene_o_1199:Record1135=changetype<Record1135>(0)):void{scene_draw1_1044(scene_p_1197,scene_t_1198,scene_o_1199,"back");}
function scene_draw_1048($arg0:Writer=changetype<Writer>(0),scene_t_1206:f64=NaN,scene_o_1207:Record1135=changetype<Record1135>(0)):void{scene_p_1205=$arg0;scene_C_1209=fit(scene_o_1207.v_palette,7.0);scene_a_1211=scene_o_1207.v_actor;
scene_draw1_1044(scene_p_1205,scene_t_1206,scene_o_1207,"front");
$cycle5173(scene_t_1206,scene_D_1050,14.0,(f64(scene_o_1207.v_seed) + f64(3.0)),scene_fn1215,scene_fn1222);
scene_p_1205.glow(0.0,(f64(scene_a_1211.y) + f64(1.0)),26.0,$get5174(scene_C_1209,4.0),0.13);}
function scene_fn1215(scene_r_1216:Rng=changetype<Rng>(0)):f64{return scene_r_1216.range(0.25,0.5);
return NaN;}
function scene_fn1222(scene_age_1223:f64=NaN,scene_life_1224:f64=NaN,scene_r_1225:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_th_1227:f64=scene_r_1225.range(0.0,TAU);let scene_u_1229:f64=(f64(scene_age_1223) / f64(scene_life_1224));let scene_x_1231:f64=(f64((f64(cos(scene_th_1227)) * f64(scene_a_1211.w))) * f64(scene_r_1225.range(0.45,0.95)));let scene_y_1233:f64=(f64((f64((f64(scene_a_1211.y) + f64(1.0))) + f64((f64(sin(scene_th_1227)) * f64(7.0))))) - f64(scene_r_1225.range(0.0,9.0)));
let scene_arm_1235:f64=round((f64(scene_r_1225.range(1.0,2.6)) * f64(sin((f64(Math.PI) * f64(scene_u_1229))))));
if((scene_arm_1235 < f64(1.0)))scene_p_1205.dot(scene_x_1231,scene_y_1233,$get5175(scene_C_1209,6.0),(f64(sin((f64(Math.PI) * f64(scene_u_1229)))) * f64(1.4)));
sparkle(scene_p_1205,scene_x_1231,scene_y_1233,scene_arm_1235,$get5176(scene_C_1209,5.0),$get5177(scene_C_1209,4.0),(f64(0.35) * f64(sin((f64(Math.PI) * f64(scene_u_1229))))));}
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
let support_PF_612:Record1806=$object5178(1.0,2.0,4.0);
let support_B_614:Record1818=$object5179(0.0,1.0,2.0);
let shared_shaped_920:((a0:((a0:f64,a1:f64)=>f64),a1:f64,a2:f64)=>((a0:f64,a1:f64)=>string))=shared_fn926;
let shared_shaped_site0_966:((a0:((a0:f64,a1:f64)=>bool),a1:f64,a2:f64)=>((a0:f64,a1:f64)=>string)|null)=shared_fn972;
let scene_D_1050:f64=2.0;let scene_TURNS_1052:f64=2.0;let scene_N_1054:f64=5.0;
let scene_STAR7_1056:Array<string>=["...#...","..###..","#######",".#####.","..###..",".##.##.",".#...#."];
let scene_BIRD_1058:Array<((a0:f64,a1:f64)=>string)|null>=[scene_fn1063,scene_fn1084];
let scene_STAR_1102:((a0:f64,a1:f64)=>((a0:f64,a1:f64)=>string)|null)=scene_fn1107;
function $array5046(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5047():Record470{const r=new Record470();return r;}
function $get5049(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5050(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5052(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5056(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5057(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5058():Record511{const r=new Record511();return r;}
function $get5060(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5062(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5064(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5067(a0:f64):Record1729{const r=new Record1729();r.v_length=a0;return r;}
function $from5069(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5071(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5072(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5073(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5075(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5076(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5077(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5078(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5079(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5080():Record2649{const r=new Record2649();return r;}
function $array5081(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5088(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5090(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5093(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get5097(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $key5098(a:Record878|null,k:string):f64{if(k=="e")return a!.v_e;if(k=="b")return a!.v_b;if(k=="w")return a!.v_w;return NaN;}
function $key5099(a:Record878|null,k:string):f64{if(k=="e")return a!.v_e;if(k=="b")return a!.v_b;if(k=="w")return a!.v_w;return NaN;}
function $key5101(a:Record878|null,k:string):f64{if(k=="e")return a!.v_e;if(k=="b")return a!.v_b;if(k=="w")return a!.v_w;return NaN;}
function $get5103(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5105(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5106(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5107(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5112(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5113(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get5117(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $array5121(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $array5132(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $object5140(a0:f64):Record4150{const r=new Record4150();r.v_length=a0;return r;}
function $from5142(n:f64,cb:((a0:f64,a1:f64)=>Record4176)):Array<Record4176>{const out=new Array<Record4176>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object5143(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool,a5:f64,a6:bool,a7:f64,a8:f64,a9:f64):Record4176{const r=new Record4176();r.v_i=a0;r.v_th=a1;r.v_x=a2;r.v_y=a3;r.v_near=a4;r.has_v_near=true;r.v_depth=a5;r.v_bird=a6;r.has_v_bird=true;r.v_rx=a7;r.v_ry=a8;r.v_cy=a9;return r;}
function $get5147(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5148(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5149(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5150(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5151(a:Array<((a0:f64,a1:f64)=>string)|null>,i:f64):((a0:f64,a1:f64)=>string)|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5152(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5153(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5154(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5155(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5157(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5158(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5156(a0:f64,a1:f64,a2:f64):Record878|null{const r=new Record878();r.v_e=a0;r.v_b=a1;r.v_w=a2;return r;}
function $get5159(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5160(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5161(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5162(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5163(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5164(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5165(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5166(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5168(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5169(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5170(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5171(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5172(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle5173(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get5174(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5175(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5176(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5177(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5178(a0:f64,a1:f64,a2:f64):Record1806{const r=new Record1806();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5179(a0:f64,a1:f64,a2:f64):Record1818{const r=new Record1818();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5181(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1863|null,a12:f64,a13:f64):Record1863|null{const r=new Record1863();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5183(a:Array<Record1863|null>,i:f64):Record1863|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5190(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5192(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5193(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5194(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5195(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5196(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5197():Record1828{const r=new Record1828();return r;}

export function drawNative(time:f64):void{const o=new Record1135();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_birds=[f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26])))];o.v_beak=PARAM[27];o.v_seed=PARAM[1];scene_drawBack_1046(canvas,time%2,o);scene_draw_1048(canvas,time%2,o);}
