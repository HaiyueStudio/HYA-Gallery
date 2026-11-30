// Native port of pickups/power-star; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1743{v_length:f64=NaN;}
class Record2663{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1256{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1877|null>=changetype<Array<Record1877|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1842=$object5260()){(this.v_list = []);
(this.v_ground = ($nullish5261=support_opts_622.v_ground,($nullish5261==null?(support_fn625):$nullish5261)));}
add(support_b_632:Record1877|null=null):void{let support_life_634:f64=($nullish5243=support_b_632!.v_life,(isNaN($nullish5243)?1.0:$nullish5243));
this.v_list.push($object5244(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1877|null=$get5246(this.v_list,support_i_646);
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
if(($logical5248=($logical5247=(support_b_648!.v_g <= f64(0.0)),$logical5247?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5248?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5249=(support_b_648!.v_bounce > f64(0.0)),$logical5249?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5250=this.v_list;for(let $i5251:i32=0;$i5251<$items5250.length;$i5251++){let support_b_660:Record1877|null=$items5250[$i5251];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5253(((($nullish5254=support_b_660!.v_ramp,($nullish5254==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5254))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5255(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5256(support_R_670,(f64(support_n_672) - f64(1.0))):$get5257(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5258(support_R_670,(f64(support_n_672) - f64(3.0))):$get5259(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class shared_Class837{v_f:ScratchFrame=changetype<ScratchFrame>(0);v_q:f64=NaN;v_tmp:Uint32Array=changetype<Uint32Array>(0);constructor(shared_w_844:f64=64.0,shared_h_845:f64=64.0){(this.v_f = createFrame(shared_w_844,shared_h_845));
(this.v_q = 0.0);
(this.v_tmp = new Uint32Array(i32((f64(shared_w_844) * f64(shared_h_845)))));}
begin(shared_x0_853:f64=NaN,shared_y0_854:f64=NaN):f64{let shared_f_856:ScratchFrame=this.v_f;
(shared_f_856.ox = Math.floor(shared_x0_853));
(shared_f_856.oy = Math.floor(shared_y0_854));
shared_f_856.color.fill(colorBits(0.0));
shared_f_856.light.fill(colorBits(0.0));
return this.v_q;
return NaN;}
idx(shared_x_864:f64=NaN,shared_y_865:f64=NaN):f64{let shared_f_867:ScratchFrame=this.v_f;let shared_i_869:f64=(f64(Math.floor(shared_x_864)) - f64(shared_f_867.ox));let shared_j_871:f64=(f64(Math.floor(shared_y_865)) - f64(shared_f_867.oy));
return (($logical5264=($logical5263=($logical5262=(shared_i_869 < f64(0.0)),$logical5262?true:(shared_j_871 < f64(0.0))),$logical5263?true:(shared_i_869 >= f64(shared_f_867.w))),$logical5264?true:(shared_j_871 >= f64(shared_f_867.h)))?-(1.0):(f64((f64(shared_j_871) * f64(shared_f_867.w))) + f64(shared_i_869)));
return NaN;}
get(shared_x_879:f64=NaN,shared_y_880:f64=NaN):f64{let shared_i_882:f64=this.idx(shared_x_879,shared_y_880);
return ((shared_i_882 < f64(0.0))?0.0:$get5265(this.v_f.color,shared_i_882));
return NaN;}
set(shared_x_891:f64=NaN,shared_y_892:f64=NaN,shared_c_893:f64=NaN):void{let shared_i_895:f64=this.idx(shared_x_891,shared_y_892);
if((shared_i_895 >= f64(0.0)))this.v_f.color[i32(shared_i_895)]=colorBits(shared_c_893);}
fill(shared_x0_906:f64=NaN,shared_y0_907:f64=NaN,shared_x1_908:f64=NaN,shared_y1_909:f64=NaN,shared_fn_910:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0)):void{{let shared_y_912:f64=Math.floor(shared_y0_907);for(;(shared_y_912 <= f64(shared_y1_909));shared_y_912++){let shared_x_914:f64=Math.floor(shared_x0_906);for(;(shared_x_914 <= f64(shared_x1_908));shared_x_914++){let shared_c_916:f64=shared_fn_910((f64(shared_x_914) + f64(0.5)),(f64(shared_y_912) + f64(0.5)));
if(truth(shared_c_916))this.set(shared_x_914,shared_y_912,shared_c_916);}}}}
outline(shared_c_924:f64=NaN,shared_corners_925:bool=false):shared_Class837{let shared_f_927:ScratchFrame=this.v_f;let shared_C_929:Uint32Array=shared_f_927.color;let shared_T_931:Uint32Array=this.v_tmp;let shared_w_933:f64=shared_f_927.w;let shared_h_935:f64=shared_f_927.h;
shared_T_931.fill(colorBits(0.0));
{let shared_j_937:f64=0.0;for(;(shared_j_937 < f64(shared_h_935));shared_j_937++){let shared_i_939:f64=0.0;for(;(shared_i_939 < f64(shared_w_933));shared_i_939++){let shared_k_941:f64=(f64((f64(shared_j_937) * f64(shared_w_933))) + f64(shared_i_939));
if(truth($get5266(shared_C_929,shared_k_941)))continue;
let shared_n_943:f64=($logical5277=($logical5274=($logical5271=(($logical5268=(shared_i_939 > f64(0.0)),$logical5268?$get5267(shared_C_929,(f64(shared_k_941) - f64(1.0))):0.0)),truth($logical5271)?$logical5271:(($logical5270=(shared_i_939 < f64((f64(shared_w_933) - f64(1.0)))),$logical5270?$get5269(shared_C_929,(f64(shared_k_941) + f64(1.0))):0.0))),truth($logical5274)?$logical5274:(($logical5273=(shared_j_937 > f64(0.0)),$logical5273?$get5272(shared_C_929,(f64(shared_k_941) - f64(shared_w_933))):0.0))),truth($logical5277)?$logical5277:(($logical5276=(shared_j_937 < f64((f64(shared_h_935) - f64(1.0)))),$logical5276?$get5275(shared_C_929,(f64(shared_k_941) + f64(shared_w_933))):0.0)));
if(($logical5278=!(truth(shared_n_943)),$logical5278?shared_corners_925:false))(shared_n_943 = ($logical5293=($logical5289=($logical5285=(($logical5281=($logical5279=(shared_i_939 > f64(0.0)),$logical5279?(shared_j_937 > f64(0.0)):false),$logical5281?$get5280(shared_C_929,(f64((f64(shared_k_941) - f64(shared_w_933))) - f64(1.0))):0.0)),truth($logical5285)?$logical5285:(($logical5284=($logical5282=(shared_i_939 < f64((f64(shared_w_933) - f64(1.0)))),$logical5282?(shared_j_937 > f64(0.0)):false),$logical5284?$get5283(shared_C_929,(f64((f64(shared_k_941) - f64(shared_w_933))) + f64(1.0))):0.0))),truth($logical5289)?$logical5289:(($logical5288=($logical5286=(shared_i_939 > f64(0.0)),$logical5286?(shared_j_937 < f64((f64(shared_h_935) - f64(1.0)))):false),$logical5288?$get5287(shared_C_929,(f64((f64(shared_k_941) + f64(shared_w_933))) - f64(1.0))):0.0))),truth($logical5293)?$logical5293:(($logical5292=($logical5290=(shared_i_939 < f64((f64(shared_w_933) - f64(1.0)))),$logical5290?(shared_j_937 < f64((f64(shared_h_935) - f64(1.0)))):false),$logical5292?$get5291(shared_C_929,(f64((f64(shared_k_941) + f64(shared_w_933))) + f64(1.0))):0.0))));
if(truth(shared_n_943))shared_T_931[i32(shared_k_941)]=colorBits(shared_c_924);}}}
{let shared_k_945:f64=0.0;for(;(shared_k_945 < f64((f64(shared_w_933) * f64(shared_h_935))));shared_k_945++)if(truth($get5294(shared_T_931,shared_k_945)))shared_C_929[i32(shared_k_945)]=colorBits($get5295(shared_T_931,shared_k_945));}
return this;
return changetype<shared_Class837>(0);}
map(shared_fn_952:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0)):shared_Class837{let shared_f_954:ScratchFrame=this.v_f;let shared_C_956:Uint32Array=shared_f_954.color;
{let shared_k_958:f64=0.0;for(;(shared_k_958 < f64(shared_C_956.length));shared_k_958++)if(truth($get5296(shared_C_956,shared_k_958)))shared_C_956[i32(shared_k_958)]=colorBits(($logical5299=shared_fn_952((f64(((f64(shared_k_958) % f64(shared_f_954.w)))) + f64(shared_f_954.ox)),(f64(Math.floor((f64(shared_k_958) / f64(shared_f_954.w)))) + f64(shared_f_954.oy)),$get5297(shared_C_956,shared_k_958)),truth($logical5299)?$logical5299:$get5298(shared_C_956,shared_k_958)));}
return this;
return changetype<shared_Class837>(0);}
draw(shared_p_968:Writer=changetype<Writer>(0),shared_dx_969:f64=0.0,shared_dy_970:f64=0.0,shared_a_971:f64=1.0,shared_clip_972:Array<f64>|null=null):shared_Class837{let shared_f_974:ScratchFrame=this.v_f;let shared_C_976:Uint32Array=shared_f_974.color;
{let shared_k_978:f64=0.0;for(;(shared_k_978 < f64(shared_C_976.length));shared_k_978++){if(!(truth($get5300(shared_C_976,shared_k_978))))continue;
let shared_x_980:f64=(f64((f64(((f64(shared_k_978) % f64(shared_f_974.w)))) + f64(shared_f_974.ox))) + f64(shared_dx_969));
if(($logical5304=shared_clip_972,(changetype<usize>($logical5304)!=0)?(($logical5303=(shared_x_980 < f64($get5301(shared_clip_972,0.0))),$logical5303?true:(shared_x_980 >= f64($get5302(shared_clip_972,1.0))))):false))continue;
shared_p_968.dot(shared_x_980,(f64((f64(Math.floor((f64(shared_k_978) / f64(shared_f_974.w)))) + f64(shared_f_974.oy))) + f64(shared_dy_970)),$get5305(shared_C_976,shared_k_978),shared_a_971);}}
return this;
return changetype<shared_Class837>(0);}}
class Record1820{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1832{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1877{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1842{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5173:bool=false;
let $logical5182:f64=NaN;
let $logical5183:f64=NaN;
let $logical5202:bool=false;
let $nullish5210:f64=NaN;
let $nullish5211:f64=NaN;
let $logical5212:bool=false;
let $logical5213:bool=false;
let $logical5214:bool=false;
let $logical5215:bool=false;
let $logical5217:bool=false;
let $logical5219:bool=false;
let $logical5220:bool=false;
let $logical5221:bool=false;
let $logical5222:bool=false;
let $logical5228:bool=false;
let $nullish5243:f64=NaN;
let $logical5247:bool=false;
let $logical5248:bool=false;
let $logical5249:bool=false;
let $nullish5252:Array<f64>=changetype<Array<f64>>(0);
let $nullish5254:Array<f64>=changetype<Array<f64>>(0);
let $nullish5261:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical5262:bool=false;
let $logical5263:bool=false;
let $logical5264:bool=false;
let $logical5268:bool=false;
let $logical5270:bool=false;
let $logical5271:f64=NaN;
let $logical5273:bool=false;
let $logical5274:f64=NaN;
let $logical5276:bool=false;
let $logical5277:f64=NaN;
let $logical5278:bool=false;
let $logical5279:bool=false;
let $logical5281:bool=false;
let $logical5282:bool=false;
let $logical5284:bool=false;
let $logical5285:f64=NaN;
let $logical5286:bool=false;
let $logical5288:bool=false;
let $logical5289:f64=NaN;
let $logical5290:bool=false;
let $logical5292:bool=false;
let $logical5293:f64=NaN;
let $logical5299:f64=NaN;
let $logical5303:bool=false;
let $logical5304:Array<f64>|null=null;
let scene_w_1155:f64=NaN;
let scene_sa_1153:f64=NaN;
let scene_ca_1151:f64=NaN;
let scene_len_1149:f64=NaN;
let scene_sw_1141:f64=NaN;
let scene_y_1139:f64=NaN;
let scene_C_1135:Array<f64>=changetype<Array<f64>>(0);
let scene_sc_1076:f64=NaN;
let scene_rot_1075:f64=NaN;
let scene_cy_1074:f64=NaN;
let scene_cx_1073:f64=NaN;
let scene_C_1072:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5173=(numbers_t_412 <= f64(numbers_t0_413)),$logical5173?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5174((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5175()):Array<Array<f64>|null>{const $bind5176:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5176.v_jag)?0.22:$bind5176.v_jag);let shape_depth_482:f64=(isNaN($bind5176.v_depth)?5.0:$bind5176.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5177(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5179:Array<f64>|null=$get5178(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5179![0];let shape_ay_495:f64=$bind5179![1];const $bind5181:Array<f64>|null=$get5180(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5181![0];let shape_by_500:f64=$bind5181![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5185(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5182=shape_L_506,truth($logical5182)?$logical5182:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5183=shape_L_506,truth($logical5183)?$logical5183:1.0)))))) * f64(shape_off_508))))],$get5184(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5186()):Array<Array<Array<f64>|null>>{const $bind5187:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5187.v_count)?3.0:$bind5187.v_count);let shape_len_520:f64=(isNaN($bind5187.v_len)?20.0:$bind5187.v_len);let shape_jag_522:f64=(isNaN($bind5187.v_jag)?0.3:$bind5187.v_jag);let shape_spread_524:f64=(isNaN($bind5187.v_spread)?0.9:$bind5187.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5189:Array<f64>|null=$get5188(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5189![0];let shape_y_535:f64=$bind5189![1];const $bind5191:Array<f64>|null=$get5190(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5191![0];let shape_py_540:f64=$bind5191![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5192(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5197(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5199((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5200(support_R_704,(f64(support_n_706) - f64(2.0))):$get5201(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5202=(support_r_736 <= f64(0.0)),$logical5202?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5203((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5204(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5205(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5206(support_R_747,(f64(support_n_749) - f64(3.0))):$get5207(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2663=$object5208()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5209((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5210=support_opts_783.v_a,(isNaN($nullish5210)?1.0:$nullish5210));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5211=support_opts_783.v_glint,(isNaN($nullish5211)?-(1.0):$nullish5211));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5215=($logical5213=($logical5212=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5212?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5213?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5215?true:(($logical5214=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5214?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5216(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5217=(support_glint_802 >= f64(0.0)),$logical5217?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5218(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5220=($logical5219=(support_u_813 >= f64(0.0)),$logical5219?(support_u_813 <= f64(1.0)):false),$logical5220?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_blobShadow_833(shared_p_990:Writer=changetype<Writer>(0),shared_x_991:f64=NaN,shared_rx_992:f64=NaN,shared_k_993:f64=1.0,shared_y_994:f64=0.0):void{if(($logical5221=(shared_rx_992 < f64(0.8)),$logical5221?true:(shared_k_993 <= f64(0.0))))return;
{let shared_i_996:f64=Math.floor((f64(shared_x_991) - f64(shared_rx_992)));for(;(shared_i_996 <= f64(Math.ceil((f64(shared_x_991) + f64(shared_rx_992)))));shared_i_996++){let shared_u_998:f64=(f64(Math.abs((f64((f64(shared_i_996) + f64(0.5))) - f64(shared_x_991)))) / f64(shared_rx_992));
if((shared_u_998 > f64(1.0)))continue;
let shared_a_1000:f64=(f64(shared_k_993) * f64(((f64(1.0) - f64((f64(shared_u_998) * f64(shared_u_998)))))));
shared_p_990.dot(shared_i_996,shared_y_994,shared_INK_982,(f64(shared_a_1000) * f64(1.1)));
if((shared_u_998 < f64(0.6)))shared_p_990.dot(shared_i_996,(f64(shared_y_994) + f64(1.0)),shared_INK_982,(f64(shared_a_1000) * f64(0.6)));}}}
function shared_glint_835(shared_p_1010:Writer=changetype<Writer>(0),shared_x_1011:f64=NaN,shared_y_1012:f64=NaN,shared_arm_1013:f64=NaN,shared_c_1014:f64=NaN,shared_k_1015:f64=0.4,shared_tip_1016:f64=scale(shared_c_1014,0.8)):void{let shared_n_1018:f64=round(shared_arm_1013);let shared_X_1020:f64=Math.floor(shared_x_1011);let shared_Y_1022:f64=Math.floor(shared_y_1012);
if((shared_n_1018 < f64(0.0)))return;
{let shared_d_1024:f64=1.0;for(;(shared_d_1024 <= f64(shared_n_1018));shared_d_1024++){let shared_cc_1026:f64=(($logical5222=(shared_d_1024 == shared_n_1018),$logical5222?(shared_n_1018 > f64(1.0)):false)?shared_tip_1016:shared_c_1014);
(((shared_p_1010.px((f64(shared_X_1020) + f64(shared_d_1024)),shared_Y_1022,shared_cc_1026) , shared_p_1010.px((f64(shared_X_1020) - f64(shared_d_1024)),shared_Y_1022,shared_cc_1026)) , shared_p_1010.px(shared_X_1020,(f64(shared_Y_1022) + f64(shared_d_1024)),shared_cc_1026)) , shared_p_1010.px(shared_X_1020,(f64(shared_Y_1022) - f64(shared_d_1024)),shared_cc_1026));}}
shared_p_1010.px(shared_X_1020,shared_Y_1022,((shared_n_1018 > f64(0.0))?WHITE:shared_c_1014));
shared_p_1010.glow((f64(shared_X_1020) + f64(0.5)),(f64(shared_Y_1022) + f64(0.5)),(f64(3.0) + f64((f64(shared_n_1018) * f64(2.5)))),shared_c_1014,shared_k_1015);}
function scene_fn1054(scene_ph_1055:f64=NaN):f64{let scene_s_1057:f64=0.0;
{const $items5223=scene_BEATS_1044;for(let $i5224:i32=0;$i5224<$items5223.length;$i5224++){let scene_b_1059:f64=$items5223[$i5224];{let scene_u_1061:f64=(f64(((f64(((f64(((f64(scene_ph_1055) - f64(scene_b_1059)))) % f64(1.0)))) + f64(1.0)))) % f64(1.0));
(scene_s_1057 += (f64(exp((f64(-(scene_u_1061)) * f64(14.0)))) * f64(((((f64(1.0) - f64((f64(scene_u_1061) * f64(2.5)))) > f64(0.0))?1.0:0.0)))));}}}
return scene_s_1057;
return NaN;}
function scene_star_1028(scene_p_1071:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN):void{scene_C_1072=$arg1;scene_cx_1073=$arg2;scene_cy_1074=$arg3;scene_rot_1075=$arg4;scene_sc_1076=$arg5;scene_L_1034.begin((f64(Math.floor(scene_cx_1073)) - f64(21.0)),(f64(Math.floor(scene_cy_1074)) - f64(21.0)));
scene_L_1034.fill((f64(Math.floor(scene_cx_1073)) - f64(21.0)),(f64(Math.floor(scene_cy_1074)) - f64(21.0)),(f64(Math.floor(scene_cx_1073)) + f64(20.0)),(f64(Math.floor(scene_cy_1074)) + f64(20.0)),scene_fn1081);
scene_L_1034.outline(scene_INK_1042).draw(scene_p_1071);}
function scene_fn1081(scene_px_1082:f64=NaN,scene_py_1083:f64=NaN):f64{let scene_dx_1085:f64=(f64(((f64(scene_px_1082) - f64(scene_cx_1073)))) / f64(scene_sc_1076));let scene_dy_1087:f64=(f64(((f64(scene_py_1083) - f64(scene_cy_1074)))) / f64(scene_sc_1076));let scene_r_1089:f64=hypot(scene_dx_1085,scene_dy_1087);
if((scene_r_1089 > f64((f64(scene_RO_1038) + f64(0.5)))))return 0.0;
let scene_a_1091:f64=(f64((f64(atan2(scene_dy_1087,scene_dx_1085)) - f64(scene_rot_1075))) + f64((f64(Math.PI) / f64(2.0))));
(scene_a_1091 = (f64(((f64(((f64(scene_a_1091) % f64(TAU)))) + f64(TAU)))) % f64(TAU)));
let scene_k_1093:f64=Math.floor((f64(scene_a_1091) / f64(((f64(Math.PI) / f64(5.0))))));let scene_half_1095:f64=(f64(scene_k_1093) % f64(2.0));let scene_tip_1097:f64=(f64(((f64(Math.floor((f64(scene_k_1093) / f64(2.0)))) + f64(scene_half_1095)))) * f64(((f64(((f64(2.0) * f64(Math.PI)))) / f64(5.0)))));
let scene_tA_1099:f64=(f64((f64(scene_tip_1097) - f64((f64(Math.PI) / f64(2.0))))) + f64(scene_rot_1075));let scene_iA_1101:f64=(f64(scene_tA_1099) + f64((f64(((truth(scene_half_1095)?-(1.0):1.0))) * f64(((f64(Math.PI) / f64(5.0)))))));
let scene_tx_1103:f64=(f64(cos(scene_tA_1099)) * f64(scene_RO_1038));let scene_ty_1105:f64=(f64(sin(scene_tA_1099)) * f64(scene_RO_1038));let scene_ix_1107:f64=(f64(cos(scene_iA_1101)) * f64(scene_RI_1040));let scene_iy_1109:f64=(f64(sin(scene_iA_1101)) * f64(scene_RI_1040));
let scene_ex_1111:f64=(f64(scene_ix_1107) - f64(scene_tx_1103));let scene_ey_1113:f64=(f64(scene_iy_1109) - f64(scene_ty_1105));let scene_side_1115:f64=(f64((f64(((f64(scene_dx_1085) - f64(scene_tx_1103)))) * f64(scene_ey_1113))) - f64((f64(((f64(scene_dy_1087) - f64(scene_ty_1105)))) * f64(scene_ex_1111))));let scene_cside_1117:f64=(f64((f64(-(scene_tx_1103)) * f64(scene_ey_1113))) + f64((f64(scene_ty_1105) * f64(scene_ex_1111))));
if(((f64(scene_side_1115) * f64(scene_cside_1117)) < f64(0.0)))return 0.0;
let scene_n_1119:f64=(f64(scene_tA_1099) + f64((f64(((truth(scene_half_1095)?-(1.0):1.0))) * f64(((f64(Math.PI) / f64(2.0)))))));let scene_l_1121:f64=cos((f64(scene_n_1119) - f64(scene_LA_1048)));let scene_ridge_1123:bool=((f64(Math.abs(sin((f64(atan2(scene_dy_1087,scene_dx_1085)) - f64(scene_tA_1099))))) * f64(scene_r_1089)) < f64(0.6));
if((scene_r_1089 < f64(1.2)))return WHITE;
let scene_toLight_1125:f64=cos((f64(scene_tA_1099) - f64(scene_LA_1048)));
if(scene_ridge_1123)return ((scene_toLight_1125 > f64(0.3))?WHITE:((scene_toLight_1125 > f64(-(0.4)))?$get5225(scene_C_1072,6.0):$get5226(scene_C_1072,5.0)));
return $get5227(scene_C_1072,((scene_l_1121 > f64(0.6))?6.0:((scene_l_1121 > f64(0.15))?5.0:((scene_l_1121 > f64(-(0.35)))?4.0:((scene_l_1121 > f64(-(0.75)))?3.0:2.0)))));
return NaN;}
function scene_drawBack_1030(scene_p_1131:Writer=changetype<Writer>(0),scene_t_1132:f64=NaN,scene_o_1133:Record1256=changetype<Record1256>(0)):void{scene_C_1135=fit(scene_o_1133.v_palette,8.0);let scene_ph_1137:f64=(f64(scene_t_1132) / f64(1.6));scene_y_1139=(f64(-(scene_HOVER_1036)) - f64((f64(1.5) * f64(sin((f64((f64(scene_ph_1137) * f64(TAU))) * f64(2.0)))))));scene_sw_1141=scene_swell_1050(scene_ph_1137);
shared_blobShadow_833(scene_p_1131,0.0,(f64(9.0) + f64((f64(2.0) * f64(scene_sw_1141)))),0.7);
let scene_spin_1143:f64=(f64(scene_ph_1137) * f64(((f64(((f64(TAU) / f64(scene_RAYS_1046)))) * f64(2.0)))));
{let scene_i_1145:f64=0.0;for(;(scene_i_1145 < f64(scene_RAYS_1046));scene_i_1145++){let scene_a_1147:f64=(f64(scene_spin_1143) + f64((f64(((f64(scene_i_1145) * f64(TAU)))) / f64(scene_RAYS_1046))));scene_len_1149=(f64(((truth((f64(scene_i_1145) % f64(2.0)))?22.0:34.0))) * f64(((f64(1.0) + f64((f64(0.18) * f64(scene_sw_1141)))))));scene_ca_1151=cos(scene_a_1147);scene_sa_1153=sin(scene_a_1147);scene_w_1155=(truth((f64(scene_i_1145) % f64(2.0)))?0.06:0.09);
scene_p_1131.shade((f64(-(scene_len_1149)) - f64(2.0)),(f64((f64(scene_y_1139) - f64(scene_len_1149))) - f64(2.0)),(f64(scene_len_1149) + f64(2.0)),(f64((f64(scene_y_1139) + f64(scene_len_1149))) + f64(2.0)),scene_fn1161);
if(((f64(scene_i_1145) % f64(2.0)) == 0.0)){let scene_d0_1176:f64=(f64(scene_RO_1038) + f64(3.0));let scene_d1_1178:f64=Math.min((f64(scene_len_1149) * f64(0.88)),((scene_sa_1153 > f64(0.05))?(f64(((f64(-(2.0)) - f64(scene_y_1139)))) / f64(scene_sa_1153)):Infinity));
if((scene_d1_1178 > f64(scene_d0_1176)))scene_p_1131.lineBoth((f64(scene_ca_1151) * f64(scene_d0_1176)),(f64(scene_y_1139) + f64((f64(scene_sa_1153) * f64(scene_d0_1176)))),(f64(scene_ca_1151) * f64(scene_d1_1178)),(f64(scene_y_1139) + f64((f64(scene_sa_1153) * f64(scene_d1_1178)))),scene_fn1182,scene_fn1187);}}}}
function scene_fn1161(scene_x_1162:f64=NaN,scene_yy_1163:f64=NaN,scene_out_1164:PaintValue=changetype<PaintValue>(0)):f64{let scene_rx_1166:f64=scene_x_1162;let scene_ry_1168:f64=(f64(scene_yy_1163) - f64(scene_y_1139));let scene_d_1170:f64=(f64((f64(scene_rx_1166) * f64(scene_ca_1151))) + f64((f64(scene_ry_1168) * f64(scene_sa_1153))));
if(($logical5228=(scene_d_1170 < f64(8.0)),$logical5228?true:(scene_d_1170 > f64(scene_len_1149))))return NaN;
let scene_q_1172:f64=Math.abs((f64((f64(scene_rx_1166) * f64(scene_sa_1153))) - f64((f64(scene_ry_1168) * f64(scene_ca_1151)))));let scene_hw_1174:f64=(f64(0.5) + f64((f64(scene_d_1170) * f64(scene_w_1155))));
if((scene_q_1172 > f64((f64(scene_hw_1174) + f64(1.5)))))return NaN;
(scene_out_1164.l = ((scene_q_1172 < f64((f64(scene_hw_1174) * f64(0.5))))?$get5229(scene_C_1135,6.0):$get5230(scene_C_1135,5.0)));
(scene_out_1164.k = (f64((f64((f64(((f64(0.32) + f64((f64(0.22) * f64(scene_sw_1141)))))) * f64((((scene_q_1172 < f64(scene_hw_1174))?1.0:(f64(1.0) - f64((f64(((f64(scene_q_1172) - f64(scene_hw_1174)))) / f64(1.5))))))))) * f64(pow((f64(1.0) - f64((f64(scene_d_1170) / f64(scene_len_1149)))),1.2)))) * f64(Math.min(1.0,(f64(((f64(scene_d_1170) - f64(8.0)))) / f64(4.0))))));
return NaN;}
function scene_fn1182(scene_u_1183:f64=NaN):f64{return (((scene_u_1183 < f64(0.35))?$get5231(scene_C_1135,6.0):$get5232(scene_C_1135,5.0)));
return NaN;}
function scene_fn1187(scene_u_1188:f64=NaN):f64{return (f64((((scene_u_1188 < f64(0.5))?1.0:(f64(1.6) - f64((f64(scene_u_1188) * f64(1.4))))))) * f64(((f64(0.75) + f64((f64(0.35) * f64(scene_sw_1141)))))));
return NaN;}
function scene_draw_1032(scene_p_1194:Writer=changetype<Writer>(0),scene_t_1195:f64=NaN,scene_o_1196:Record1256=changetype<Record1256>(0)):void{let scene_C_1198:Array<f64>=fit(scene_o_1196.v_palette,8.0);let scene_ph_1200:f64=(f64(scene_t_1195) / f64(1.6));let scene_y_1202:f64=(f64(-(scene_HOVER_1036)) - f64((f64(1.5) * f64(sin((f64((f64(scene_ph_1200) * f64(TAU))) * f64(2.0)))))));let scene_sw_1204:f64=scene_swell_1050(scene_ph_1200);
let scene_rot_1206:f64=(f64(0.22) * f64(sin((f64(scene_ph_1200) * f64(TAU)))));let scene_sc_1208:f64=(f64(1.0) + f64((f64(0.13) * f64(scene_sw_1204))));
scene_p_1194.glowRing(0.0,scene_y_1202,(f64((f64(scene_RO_1038) * f64(scene_sc_1208))) + f64(3.0)),13.0,$get5233(scene_C_1198,4.0),(f64(0.32) + f64((f64(0.25) * f64(scene_sw_1204)))));
scene_p_1194.glow(0.0,scene_y_1202,6.0,$get5234(scene_C_1198,6.0),(f64(0.12) + f64((f64(0.2) * f64(scene_sw_1204)))));
scene_star_1028(scene_p_1194,scene_C_1198,0.0,scene_y_1202,scene_rot_1206,scene_sc_1208);
{const $items5235=scene_BEATS_1044;for(let $i5236:i32=0;$i5236<$items5235.length;$i5236++){let scene_b_1210:f64=$items5235[$i5236];{let scene_age_1212:f64=(f64(((f64(((f64(((f64(((f64(scene_ph_1200) - f64(scene_b_1210)))) % f64(1.0)))) + f64(1.0)))) % f64(1.0)))) * f64(1.6));
if((scene_age_1212 > f64(0.45)))continue;
{let scene_i_1214:f64=0.0;for(;(scene_i_1214 < f64(5.0));scene_i_1214++){let scene_a_1216:f64=(f64((f64(scene_rot_1206) + f64((f64(((f64(scene_i_1214) * f64(TAU)))) / f64(5.0))))) - f64((f64(Math.PI) / f64(2.0))));let scene_sp_1218:f64=(f64(70.0) + f64((f64(rand(scene_i_1214,(f64(scene_b_1210) * f64(10.0)),3.0)) * f64(30.0))));let scene_tan_1220:f64=35.0;
let scene_vx_1222:f64=(f64((f64(cos(scene_a_1216)) * f64(scene_sp_1218))) - f64((f64(sin(scene_a_1216)) * f64(scene_tan_1220))));let scene_vy_1224:f64=(f64((f64(sin(scene_a_1216)) * f64(scene_sp_1218))) + f64((f64(cos(scene_a_1216)) * f64(scene_tan_1220))));
const $bind5237:Array<f64>=fly((f64((f64(cos(scene_a_1216)) * f64(scene_RO_1038))) * f64(scene_sc_1208)),(f64(scene_y_1202) + f64((f64((f64(sin(scene_a_1216)) * f64(scene_RO_1038))) * f64(scene_sc_1208)))),scene_vx_1222,scene_vy_1224,scene_age_1212,60.0,4.0);let scene_x_1227:f64=$bind5237[0];let scene_yy_1229:f64=$bind5237[1];let scene_k_1231:f64=(f64(1.0) - f64((f64(scene_age_1212) / f64(0.45))));
shared_glint_835(scene_p_1194,scene_x_1227,scene_yy_1229,round((f64(2.0) * f64(scene_k_1231))),((scene_k_1231 > f64(0.5))?WHITE:$get5238(scene_C_1198,6.0)),(f64(0.45) * f64(scene_k_1231)));}}}}}
let scene_f_1233:f64=Math.floor((f64(scene_ph_1200) * f64(24.0)));
{let scene_i_1235:f64=0.0;for(;(scene_i_1235 < f64(18.0));scene_i_1235++){if((rand((f64(scene_f_1233) + f64((f64(scene_i_1235) * f64(3.0)))),scene_i_1235,scene_o_1196.v_seed) > f64(0.32)))continue;
let scene_a_1237:f64=(f64(rand(scene_i_1235,1.0,scene_o_1196.v_seed)) * f64(TAU));let scene_d_1239:f64=(f64(13.0) + f64((f64(rand(scene_i_1235,2.0,scene_o_1196.v_seed)) * f64(20.0))));let scene_sy_1241:f64=(f64(scene_y_1202) + f64((f64((f64(sin(scene_a_1237)) * f64(scene_d_1239))) * f64(0.85))));
if((scene_sy_1241 < f64(-(2.0))))scene_p_1194.px((f64(cos(scene_a_1237)) * f64(scene_d_1239)),scene_sy_1241,((rand(scene_f_1233,scene_i_1235,5.0) < f64(0.5))?WHITE:$get5239(scene_C_1198,6.0)));}}
{let scene_i_1243:f64=0.0;for(;(scene_i_1243 < f64(4.0));scene_i_1243++){let scene_life_1245:f64=0.3;let scene_age_1247:f64=(f64(((f64(((f64(((f64(scene_t_1195) - f64((f64(((f64(((f64(scene_i_1243) + f64(0.3)))) / f64(4.0)))) * f64(1.6)))))) % f64(1.6)))) + f64(1.6)))) % f64(1.6));
if((scene_age_1247 > f64(scene_life_1245)))continue;
let scene_a_1249:f64=(f64(rand(scene_i_1243,7.0,scene_o_1196.v_seed)) * f64(TAU));let scene_d_1251:f64=(f64(15.0) + f64((f64(rand(scene_i_1243,8.0,scene_o_1196.v_seed)) * f64(12.0))));let scene_k_1253:f64=sin((f64(((f64(scene_age_1247) / f64(scene_life_1245)))) * f64(Math.PI)));
shared_glint_835(scene_p_1194,(f64(cos(scene_a_1249)) * f64(scene_d_1251)),(f64(scene_y_1202) + f64((f64((f64(sin(scene_a_1249)) * f64(scene_d_1251))) * f64(0.85)))),round((f64(2.5) * f64(scene_k_1253))),(truth((f64(scene_i_1243) % f64(2.0)))?$get5240(scene_C_1198,6.0):WHITE),(f64(0.4) * f64(scene_k_1253)));}}
let scene_g_1255:f64=(f64(((f64(((f64(scene_ph_1200) + f64(0.1)))) % f64(0.5)))) / f64(0.5));
if((scene_g_1255 < f64(0.14)))shared_glint_835(scene_p_1194,(f64(-(2.0)) + f64((f64(scene_rot_1206) * f64(4.0)))),(f64(scene_y_1202) - f64(6.0)),(f64(3.0) * f64(sin((f64(((f64(scene_g_1255) / f64(0.14)))) * f64(Math.PI))))),WHITE,0.5);}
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
let support_PF_612:Record1820=$object5241(1.0,2.0,4.0);
let support_B_614:Record1832=$object5242(0.0,1.0,2.0);
let shared_INK_982:f64=hex(-15464437.0);
let scene_L_1034:shared_Class837=new shared_Class837(44.0,44.0);let scene_HOVER_1036:f64=25.0;let scene_RO_1038:f64=11.5;let scene_RI_1040:f64=5.2;let scene_INK_1042:f64=hex(-16511462.0);
let scene_BEATS_1044:Array<f64>=[0.25,0.75];let scene_RAYS_1046:f64=10.0;let scene_LA_1048:f64=atan2(-(0.8),-(0.6));
let scene_swell_1050:((a0:f64)=>f64)=scene_fn1054;
function $array5174(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5175():Record470{const r=new Record470();return r;}
function $get5177(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5178(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5180(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5184(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5185(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5186():Record511{const r=new Record511();return r;}
function $get5188(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5190(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5192(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5195(a0:f64):Record1743{const r=new Record1743();r.v_length=a0;return r;}
function $from5197(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5199(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5200(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5201(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5203(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5204(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5205(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5206(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5207(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5208():Record2663{const r=new Record2663();return r;}
function $array5209(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5216(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5218(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5225(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5226(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5227(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5229(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5230(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5231(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5232(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5233(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5234(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5238(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5239(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5240(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5241(a0:f64,a1:f64,a2:f64):Record1820{const r=new Record1820();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5242(a0:f64,a1:f64,a2:f64):Record1832{const r=new Record1832();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5244(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1877|null,a12:f64,a13:f64):Record1877|null{const r=new Record1877();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5246(a:Array<Record1877|null>,i:f64):Record1877|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5253(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5255(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5256(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5257(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5258(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5259(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5260():Record1842{const r=new Record1842();return r;}
function $get5265(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5266(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5267(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5269(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5272(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5275(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5280(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5283(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5287(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5291(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5294(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5295(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5296(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5297(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5298(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5300(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5301(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5302(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5305(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}

export function drawNative(time:f64):void{const o=new Record1256();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_1030(canvas,time%1.6,o);scene_draw_1032(canvas,time%1.6,o);}
