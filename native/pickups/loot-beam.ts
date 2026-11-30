// Native port of pickups/loot-beam; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1807{v_length:f64=NaN;}
class Record2727{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1320{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1941|null>=changetype<Array<Record1941|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1906=$object6008()){(this.v_list = []);
(this.v_ground = ($nullish6009=support_opts_622.v_ground,($nullish6009==null?(support_fn625):$nullish6009)));}
add(support_b_632:Record1941|null=null):void{let support_life_634:f64=($nullish5991=support_b_632!.v_life,(isNaN($nullish5991)?1.0:$nullish5991));
this.v_list.push($object5992(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1941|null=$get5994(this.v_list,support_i_646);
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
if(($logical5996=($logical5995=(support_b_648!.v_g <= f64(0.0)),$logical5995?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5996?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5997=(support_b_648!.v_bounce > f64(0.0)),$logical5997?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5998=this.v_list;for(let $i5999:i32=0;$i5999<$items5998.length;$i5999++){let support_b_660:Record1941|null=$items5998[$i5999];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array6001(((($nullish6002=support_b_660!.v_ramp,($nullish6002==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6002))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get6003(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get6004(support_R_670,(f64(support_n_672) - f64(1.0))):$get6005(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get6006(support_R_670,(f64(support_n_672) - f64(3.0))):$get6007(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class shared_Class839{v_f:ScratchFrame=changetype<ScratchFrame>(0);v_q:f64=NaN;v_tmp:Uint32Array=changetype<Uint32Array>(0);constructor(shared_w_846:f64=64.0,shared_h_847:f64=64.0){(this.v_f = createFrame(shared_w_846,shared_h_847));
(this.v_q = 0.0);
(this.v_tmp = new Uint32Array(i32((f64(shared_w_846) * f64(shared_h_847)))));}
begin(shared_x0_855:f64=NaN,shared_y0_856:f64=NaN):f64{let shared_f_858:ScratchFrame=this.v_f;
(shared_f_858.ox = Math.floor(shared_x0_855));
(shared_f_858.oy = Math.floor(shared_y0_856));
shared_f_858.color.fill(colorBits(0.0));
shared_f_858.light.fill(colorBits(0.0));
return this.v_q;
return NaN;}
idx(shared_x_866:f64=NaN,shared_y_867:f64=NaN):f64{let shared_f_869:ScratchFrame=this.v_f;let shared_i_871:f64=(f64(Math.floor(shared_x_866)) - f64(shared_f_869.ox));let shared_j_873:f64=(f64(Math.floor(shared_y_867)) - f64(shared_f_869.oy));
return (($logical6012=($logical6011=($logical6010=(shared_i_871 < f64(0.0)),$logical6010?true:(shared_j_873 < f64(0.0))),$logical6011?true:(shared_i_871 >= f64(shared_f_869.w))),$logical6012?true:(shared_j_873 >= f64(shared_f_869.h)))?-(1.0):(f64((f64(shared_j_873) * f64(shared_f_869.w))) + f64(shared_i_871)));
return NaN;}
get(shared_x_881:f64=NaN,shared_y_882:f64=NaN):f64{let shared_i_884:f64=this.idx(shared_x_881,shared_y_882);
return ((shared_i_884 < f64(0.0))?0.0:$get6013(this.v_f.color,shared_i_884));
return NaN;}
set(shared_x_893:f64=NaN,shared_y_894:f64=NaN,shared_c_895:f64=NaN):void{let shared_i_897:f64=this.idx(shared_x_893,shared_y_894);
if((shared_i_897 >= f64(0.0)))this.v_f.color[i32(shared_i_897)]=colorBits(shared_c_895);}
fill(shared_x0_908:f64=NaN,shared_y0_909:f64=NaN,shared_x1_910:f64=NaN,shared_y1_911:f64=NaN,shared_fn_912:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0)):void{{let shared_y_914:f64=Math.floor(shared_y0_909);for(;(shared_y_914 <= f64(shared_y1_911));shared_y_914++){let shared_x_916:f64=Math.floor(shared_x0_908);for(;(shared_x_916 <= f64(shared_x1_910));shared_x_916++){let shared_c_918:f64=shared_fn_912((f64(shared_x_916) + f64(0.5)),(f64(shared_y_914) + f64(0.5)));
if(truth(shared_c_918))this.set(shared_x_916,shared_y_914,shared_c_918);}}}}
outline(shared_c_926:f64=NaN,shared_corners_927:bool=false):shared_Class839{let shared_f_929:ScratchFrame=this.v_f;let shared_C_931:Uint32Array=shared_f_929.color;let shared_T_933:Uint32Array=this.v_tmp;let shared_w_935:f64=shared_f_929.w;let shared_h_937:f64=shared_f_929.h;
shared_T_933.fill(colorBits(0.0));
{let shared_j_939:f64=0.0;for(;(shared_j_939 < f64(shared_h_937));shared_j_939++){let shared_i_941:f64=0.0;for(;(shared_i_941 < f64(shared_w_935));shared_i_941++){let shared_k_943:f64=(f64((f64(shared_j_939) * f64(shared_w_935))) + f64(shared_i_941));
if(truth($get6014(shared_C_931,shared_k_943)))continue;
let shared_n_945:f64=($logical6025=($logical6022=($logical6019=(($logical6016=(shared_i_941 > f64(0.0)),$logical6016?$get6015(shared_C_931,(f64(shared_k_943) - f64(1.0))):0.0)),truth($logical6019)?$logical6019:(($logical6018=(shared_i_941 < f64((f64(shared_w_935) - f64(1.0)))),$logical6018?$get6017(shared_C_931,(f64(shared_k_943) + f64(1.0))):0.0))),truth($logical6022)?$logical6022:(($logical6021=(shared_j_939 > f64(0.0)),$logical6021?$get6020(shared_C_931,(f64(shared_k_943) - f64(shared_w_935))):0.0))),truth($logical6025)?$logical6025:(($logical6024=(shared_j_939 < f64((f64(shared_h_937) - f64(1.0)))),$logical6024?$get6023(shared_C_931,(f64(shared_k_943) + f64(shared_w_935))):0.0)));
if(($logical6026=!(truth(shared_n_945)),$logical6026?shared_corners_927:false))(shared_n_945 = ($logical6041=($logical6037=($logical6033=(($logical6029=($logical6027=(shared_i_941 > f64(0.0)),$logical6027?(shared_j_939 > f64(0.0)):false),$logical6029?$get6028(shared_C_931,(f64((f64(shared_k_943) - f64(shared_w_935))) - f64(1.0))):0.0)),truth($logical6033)?$logical6033:(($logical6032=($logical6030=(shared_i_941 < f64((f64(shared_w_935) - f64(1.0)))),$logical6030?(shared_j_939 > f64(0.0)):false),$logical6032?$get6031(shared_C_931,(f64((f64(shared_k_943) - f64(shared_w_935))) + f64(1.0))):0.0))),truth($logical6037)?$logical6037:(($logical6036=($logical6034=(shared_i_941 > f64(0.0)),$logical6034?(shared_j_939 < f64((f64(shared_h_937) - f64(1.0)))):false),$logical6036?$get6035(shared_C_931,(f64((f64(shared_k_943) + f64(shared_w_935))) - f64(1.0))):0.0))),truth($logical6041)?$logical6041:(($logical6040=($logical6038=(shared_i_941 < f64((f64(shared_w_935) - f64(1.0)))),$logical6038?(shared_j_939 < f64((f64(shared_h_937) - f64(1.0)))):false),$logical6040?$get6039(shared_C_931,(f64((f64(shared_k_943) + f64(shared_w_935))) + f64(1.0))):0.0))));
if(truth(shared_n_945))shared_T_933[i32(shared_k_943)]=colorBits(shared_c_926);}}}
{let shared_k_947:f64=0.0;for(;(shared_k_947 < f64((f64(shared_w_935) * f64(shared_h_937))));shared_k_947++)if(truth($get6042(shared_T_933,shared_k_947)))shared_C_931[i32(shared_k_947)]=colorBits($get6043(shared_T_933,shared_k_947));}
return this;
return changetype<shared_Class839>(0);}
map(shared_fn_954:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0)):shared_Class839{let shared_f_956:ScratchFrame=this.v_f;let shared_C_958:Uint32Array=shared_f_956.color;
{let shared_k_960:f64=0.0;for(;(shared_k_960 < f64(shared_C_958.length));shared_k_960++)if(truth($get6044(shared_C_958,shared_k_960)))shared_C_958[i32(shared_k_960)]=colorBits(($logical6047=shared_fn_954((f64(((f64(shared_k_960) % f64(shared_f_956.w)))) + f64(shared_f_956.ox)),(f64(Math.floor((f64(shared_k_960) / f64(shared_f_956.w)))) + f64(shared_f_956.oy)),$get6045(shared_C_958,shared_k_960)),truth($logical6047)?$logical6047:$get6046(shared_C_958,shared_k_960)));}
return this;
return changetype<shared_Class839>(0);}
draw(shared_p_970:Writer=changetype<Writer>(0),shared_dx_971:f64=0.0,shared_dy_972:f64=0.0,shared_a_973:f64=1.0,shared_clip_974:Array<f64>|null=null):shared_Class839{let shared_f_976:ScratchFrame=this.v_f;let shared_C_978:Uint32Array=shared_f_976.color;
{let shared_k_980:f64=0.0;for(;(shared_k_980 < f64(shared_C_978.length));shared_k_980++){if(!(truth($get6048(shared_C_978,shared_k_980))))continue;
let shared_x_982:f64=(f64((f64(((f64(shared_k_980) % f64(shared_f_976.w)))) + f64(shared_f_976.ox))) + f64(shared_dx_971));
if(($logical6052=shared_clip_974,(changetype<usize>($logical6052)!=0)?(($logical6051=(shared_x_982 < f64($get6049(shared_clip_974,0.0))),$logical6051?true:(shared_x_982 >= f64($get6050(shared_clip_974,1.0))))):false))continue;
shared_p_970.dot(shared_x_982,(f64((f64(Math.floor((f64(shared_k_980) / f64(shared_f_976.w)))) + f64(shared_f_976.oy))) + f64(shared_dy_972)),$get6053(shared_C_978,shared_k_980),shared_a_973);}}
return this;
return changetype<shared_Class839>(0);}}
class Record1884{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1896{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1941{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1906{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5876:bool=false;
let $logical5885:f64=NaN;
let $logical5886:f64=NaN;
let $logical5905:bool=false;
let $nullish5913:f64=NaN;
let $nullish5914:f64=NaN;
let $logical5915:bool=false;
let $logical5916:bool=false;
let $logical5917:bool=false;
let $logical5918:bool=false;
let $logical5920:bool=false;
let $logical5922:bool=false;
let $logical5923:bool=false;
let $logical5924:bool=false;
let $logical5925:bool=false;
let $logical5926:bool=false;
let $logical5934:bool=false;
let $logical5946:bool=false;
let $logical5965:bool=false;
let $logical5966:bool=false;
let $logical5967:bool=false;
let $logical5968:bool=false;
let $logical5969:bool=false;
let $logical5979:bool=false;
let $nullish5991:f64=NaN;
let $logical5995:bool=false;
let $logical5996:bool=false;
let $logical5997:bool=false;
let $nullish6000:Array<f64>=changetype<Array<f64>>(0);
let $nullish6002:Array<f64>=changetype<Array<f64>>(0);
let $nullish6009:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical6010:bool=false;
let $logical6011:bool=false;
let $logical6012:bool=false;
let $logical6016:bool=false;
let $logical6018:bool=false;
let $logical6019:f64=NaN;
let $logical6021:bool=false;
let $logical6022:f64=NaN;
let $logical6024:bool=false;
let $logical6025:f64=NaN;
let $logical6026:bool=false;
let $logical6027:bool=false;
let $logical6029:bool=false;
let $logical6030:bool=false;
let $logical6032:bool=false;
let $logical6033:f64=NaN;
let $logical6034:bool=false;
let $logical6036:bool=false;
let $logical6037:f64=NaN;
let $logical6038:bool=false;
let $logical6040:bool=false;
let $logical6041:f64=NaN;
let $logical6047:f64=NaN;
let $logical6051:bool=false;
let $logical6052:Array<f64>|null=null;
let scene_C_1286:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1285:Writer=changetype<Writer>(0);
let scene_back_1200:bool=false;
let scene_C_1147:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1113:Array<f64>=changetype<Array<f64>>(0);
let shared_k_1044:f64=NaN;
let shared_c_1043:f64=NaN;
let shared_ry_1042:f64=NaN;
let shared_rx_1041:f64=NaN;
let shared_y_1040:f64=NaN;
let shared_x_1039:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5876=(numbers_t_412 <= f64(numbers_t0_413)),$logical5876?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5877((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5878()):Array<Array<f64>|null>{const $bind5879:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5879.v_jag)?0.22:$bind5879.v_jag);let shape_depth_482:f64=(isNaN($bind5879.v_depth)?5.0:$bind5879.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5880(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5882:Array<f64>|null=$get5881(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5882![0];let shape_ay_495:f64=$bind5882![1];const $bind5884:Array<f64>|null=$get5883(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5884![0];let shape_by_500:f64=$bind5884![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5888(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5885=shape_L_506,truth($logical5885)?$logical5885:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5886=shape_L_506,truth($logical5886)?$logical5886:1.0)))))) * f64(shape_off_508))))],$get5887(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5889()):Array<Array<Array<f64>|null>>{const $bind5890:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5890.v_count)?3.0:$bind5890.v_count);let shape_len_520:f64=(isNaN($bind5890.v_len)?20.0:$bind5890.v_len);let shape_jag_522:f64=(isNaN($bind5890.v_jag)?0.3:$bind5890.v_jag);let shape_spread_524:f64=(isNaN($bind5890.v_spread)?0.9:$bind5890.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5892:Array<f64>|null=$get5891(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5892![0];let shape_y_535:f64=$bind5892![1];const $bind5894:Array<f64>|null=$get5893(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5894![0];let shape_py_540:f64=$bind5894![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5895(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5900(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5902((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5903(support_R_704,(f64(support_n_706) - f64(2.0))):$get5904(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5905=(support_r_736 <= f64(0.0)),$logical5905?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5906((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5907(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5908(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5909(support_R_747,(f64(support_n_749) - f64(3.0))):$get5910(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2727=$object5911()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5912((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5913=support_opts_783.v_a,(isNaN($nullish5913)?1.0:$nullish5913));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5914=support_opts_783.v_glint,(isNaN($nullish5914)?-(1.0):$nullish5914));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5918=($logical5916=($logical5915=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5915?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5916?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5918?true:(($logical5917=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5917?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5919(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5920=(support_glint_802 >= f64(0.0)),$logical5920?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5921(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5923=($logical5922=(support_u_813 >= f64(0.0)),$logical5922?(support_u_813 <= f64(1.0)):false),$logical5923?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_blobShadow_833(shared_p_992:Writer=changetype<Writer>(0),shared_x_993:f64=NaN,shared_rx_994:f64=NaN,shared_k_995:f64=1.0,shared_y_996:f64=0.0):void{if(($logical5924=(shared_rx_994 < f64(0.8)),$logical5924?true:(shared_k_995 <= f64(0.0))))return;
{let shared_i_998:f64=Math.floor((f64(shared_x_993) - f64(shared_rx_994)));for(;(shared_i_998 <= f64(Math.ceil((f64(shared_x_993) + f64(shared_rx_994)))));shared_i_998++){let shared_u_1000:f64=(f64(Math.abs((f64((f64(shared_i_998) + f64(0.5))) - f64(shared_x_993)))) / f64(shared_rx_994));
if((shared_u_1000 > f64(1.0)))continue;
let shared_a_1002:f64=(f64(shared_k_995) * f64(((f64(1.0) - f64((f64(shared_u_1000) * f64(shared_u_1000)))))));
shared_p_992.dot(shared_i_998,shared_y_996,shared_INK_984,(f64(shared_a_1002) * f64(1.1)));
if((shared_u_1000 < f64(0.6)))shared_p_992.dot(shared_i_998,(f64(shared_y_996) + f64(1.0)),shared_INK_984,(f64(shared_a_1002) * f64(0.6)));}}}
function shared_glint_835(shared_p_1012:Writer=changetype<Writer>(0),shared_x_1013:f64=NaN,shared_y_1014:f64=NaN,shared_arm_1015:f64=NaN,shared_c_1016:f64=NaN,shared_k_1017:f64=0.4,shared_tip_1018:f64=scale(shared_c_1016,0.8)):void{let shared_n_1020:f64=round(shared_arm_1015);let shared_X_1022:f64=Math.floor(shared_x_1013);let shared_Y_1024:f64=Math.floor(shared_y_1014);
if((shared_n_1020 < f64(0.0)))return;
{let shared_d_1026:f64=1.0;for(;(shared_d_1026 <= f64(shared_n_1020));shared_d_1026++){let shared_cc_1028:f64=(($logical5925=(shared_d_1026 == shared_n_1020),$logical5925?(shared_n_1020 > f64(1.0)):false)?shared_tip_1018:shared_c_1016);
(((shared_p_1012.px((f64(shared_X_1022) + f64(shared_d_1026)),shared_Y_1024,shared_cc_1028) , shared_p_1012.px((f64(shared_X_1022) - f64(shared_d_1026)),shared_Y_1024,shared_cc_1028)) , shared_p_1012.px(shared_X_1022,(f64(shared_Y_1024) + f64(shared_d_1026)),shared_cc_1028)) , shared_p_1012.px(shared_X_1022,(f64(shared_Y_1024) - f64(shared_d_1026)),shared_cc_1028));}}
shared_p_1012.px(shared_X_1022,shared_Y_1024,((shared_n_1020 > f64(0.0))?WHITE:shared_c_1016));
shared_p_1012.glow((f64(shared_X_1022) + f64(0.5)),(f64(shared_Y_1024) + f64(0.5)),(f64(3.0) + f64((f64(shared_n_1020) * f64(2.5)))),shared_c_1016,shared_k_1017);}
function shared_pool_837(shared_p_1038:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,$arg6:f64=NaN):void{shared_x_1039=$arg1;shared_y_1040=$arg2;shared_rx_1041=$arg3;shared_ry_1042=$arg4;shared_c_1043=$arg5;shared_k_1044=$arg6;if(($logical5926=(shared_k_1044 <= f64(0.004)),$logical5926?true:(shared_rx_1041 < f64(1.0))))return;
shared_p_1038.shade((f64(shared_x_1039) - f64(shared_rx_1041)),(f64(shared_y_1040) - f64(shared_ry_1042)),(f64(shared_x_1039) + f64(shared_rx_1041)),(f64(shared_y_1040) + f64(shared_ry_1042)),shared_fn1050);}
function shared_fn1050(shared_px_1051:f64=NaN,shared_py_1052:f64=NaN,shared_out_1053:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_1055:f64=(f64(((f64(shared_px_1051) - f64(shared_x_1039)))) / f64(shared_rx_1041));let shared_dy_1057:f64=(f64(((f64(shared_py_1052) - f64(shared_y_1040)))) / f64(shared_ry_1042));let shared_d_1059:f64=(f64((f64(shared_dx_1055) * f64(shared_dx_1055))) + f64((f64(shared_dy_1057) * f64(shared_dy_1057))));
if((shared_d_1059 >= f64(1.0)))return NaN;
let shared_f_1061:f64=(f64(1.0) - f64(Math.sqrt(shared_d_1059)));
(shared_out_1053.l = shared_c_1043);
(shared_out_1053.k = (f64((f64(shared_f_1061) * f64(shared_f_1061))) * f64(shared_k_1044)));
return NaN;}
function scene_fn1094(scene_ph_1095:f64=NaN,scene_k_1096:f64=NaN):f64{return (f64(((f64(((f64(((f64(scene_ph_1095) - f64($get5927(scene_RINGS_1077,scene_k_1096))))) % f64(1.0)))) + f64(1.0)))) % f64(1.0));
return NaN;}
function scene_fn1104(scene_x_1105:f64=NaN):f64{return Math.floor((f64((f64(-(4.0)) + f64((f64(((f64(scene_x_1105) + f64(4.0)))) / f64(7.0))))) + f64(0.5)));
return NaN;}
function scene_sword_1063(scene_p_1112:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_ph_1114:f64=NaN):void{scene_C_1113=$arg1;let scene_edgeLit_1116:((a0:f64)=>f64)=scene_fn1120;
scene_L_1087.begin(-(16.0),-(12.0));
{let scene_x_1123:f64=-(11.0);for(;(scene_x_1123 <= f64(10.0));scene_x_1123++){let scene_a_1125:f64=scene_axis_1100(scene_x_1123);
if((scene_x_1123 <= f64(-(9.0)))){let scene_m_1127:f64=(f64(scene_x_1123) + f64(10.0));
if((scene_m_1127 == 0.0))((scene_L_1087.set((f64(scene_x_1123) + f64(scene_OX_1098)),(f64(scene_a_1125) - f64(1.0)),$get5928(scene_C_1113,6.0)) , scene_L_1087.set((f64(scene_x_1123) + f64(scene_OX_1098)),scene_a_1125,WHITE)) , scene_L_1087.set((f64(scene_x_1123) + f64(scene_OX_1098)),(f64(scene_a_1125) + f64(1.0)),$get5929(scene_C_1113,4.0)));else scene_L_1087.set((f64(scene_x_1123) + f64(scene_OX_1098)),scene_a_1125,((scene_m_1127 < f64(0.0))?$get5930(scene_C_1113,5.0):$get5931(scene_C_1113,3.0)));}else if((scene_x_1123 <= f64(-(5.0)))){scene_L_1087.set((f64(scene_x_1123) + f64(scene_OX_1098)),scene_a_1125,$get5932(scene_LEATHER_1083,(truth((f64(scene_x_1123) % f64(2.0)))?2.0:1.0)));
scene_L_1087.set((f64(scene_x_1123) + f64(scene_OX_1098)),(f64(scene_a_1125) + f64(1.0)),$get5933(scene_LEATHER_1083,(truth((f64(scene_x_1123) % f64(2.0)))?1.0:0.0)));}else if((scene_x_1123 <= f64(-(3.0)))){{let scene_y_1129:f64=(f64(scene_a_1125) - f64(3.0));for(;(scene_y_1129 <= f64((f64(scene_a_1125) + f64(3.0))));scene_y_1129++){let scene_end_1131:bool=($logical5934=(scene_y_1129 == (f64(scene_a_1125) - f64(3.0))),$logical5934?true:(scene_y_1129 == (f64(scene_a_1125) + f64(3.0))));
scene_L_1087.set((f64(scene_x_1123) + f64(scene_OX_1098)),scene_y_1129,((scene_y_1129 == scene_a_1125)?(((scene_x_1123 == -(4.0))?$get5935(scene_C_1113,6.0):$get5936(scene_C_1113,4.0))):((scene_x_1123 == -(4.0))?((scene_end_1131?$get5937(scene_GOLD_1081,3.0):mix($get5938(scene_GOLD_1081,4.0),$get5939(scene_C_1113,6.0),0.3))):(scene_end_1131?$get5940(scene_GOLD_1081,0.0):$get5941(scene_GOLD_1081,1.0)))));}}}else {let scene_tip_1133:f64=(f64(scene_x_1123) - f64(8.0));
if((scene_tip_1133 < f64(1.0)))scene_L_1087.set((f64(scene_x_1123) + f64(scene_OX_1098)),(f64(scene_a_1125) - f64(1.0)),scene_edgeLit_1116(scene_x_1123));
if((scene_tip_1133 < f64(2.0)))scene_L_1087.set((f64(scene_x_1123) + f64(scene_OX_1098)),scene_a_1125,((scene_tip_1133 == 1.0)?scene_edgeLit_1116(scene_x_1123):mix($get5942(scene_STEEL_1079,3.0),$get5943(scene_C_1113,4.0),0.2)));
scene_L_1087.set((f64(scene_x_1123) + f64(scene_OX_1098)),(f64(scene_a_1125) + f64(1.0)),((scene_tip_1133 == 2.0)?$get5944(scene_STEEL_1079,2.0):$get5945(scene_STEEL_1079,0.0)));}}}
scene_L_1087.outline(scene_INK_1085).draw(scene_p_1112);
let scene_g_1135:f64=(f64(((f64(scene_ph_1114) - f64(0.72)))) / f64(0.16));
if(($logical5946=(scene_g_1135 > f64(0.0)),$logical5946?(scene_g_1135 < f64(1.0)):false)){let scene_x_1137:f64=(f64(-(1.0)) + f64((f64(9.0) * f64(ease_inOutSine(scene_g_1135)))));
shared_glint_835(scene_p_1112,(f64(scene_x_1137) + f64(scene_OX_1098)),(f64(scene_axis_1100(round(scene_x_1137))) - f64(1.0)),(f64(2.6) * f64(sin((f64(scene_g_1135) * f64(Math.PI))))),WHITE,0.5);}}
function scene_fn1120(scene_x_1121:f64=NaN):f64{return (((Math.abs((f64((f64(scene_x_1121) + f64(scene_OX_1098))) - f64(0.5))) < f64(6.0))?$get5947(scene_C_1113,6.0):mix($get5948(scene_STEEL_1079,4.0),$get5949(scene_C_1113,6.0),0.45)));
return NaN;}
function scene_drawBack_1065(scene_p_1143:Writer=changetype<Writer>(0),scene_t_1144:f64=NaN,scene_o_1145:Record1320=changetype<Record1320>(0)):void{scene_C_1147=fit(scene_o_1145.v_palette,8.0);let scene_T_1149:f64=2.4;let scene_ph_1151:f64=(f64(scene_t_1144) / f64(scene_T_1149));
shared_pool_837(scene_p_1143,0.5,0.0,34.0,5.0,$get5950(scene_C_1147,4.0),0.14);
scene_p_1143.shade(-(30.0),-(0.5),31.0,6.0,scene_fn1157);
{let scene_x_1168:f64=-(16.0);for(;(scene_x_1168 <= f64(16.0));scene_x_1168++){let scene_q_1170:f64=(f64(Math.abs(scene_x_1168)) / f64(16.5));let scene_a_1172:f64=(f64(1.35) - f64((f64(scene_q_1170) * f64(1.25))));
scene_p_1143.dot(scene_x_1168,0.0,((scene_q_1170 < f64(0.3))?WHITE:((scene_q_1170 < f64(0.6))?$get5951(scene_C_1147,6.0):$get5952(scene_C_1147,5.0))),scene_a_1172);
if((scene_q_1170 < f64(0.75)))scene_p_1143.dot(scene_x_1168,1.0,((scene_q_1170 < f64(0.3))?$get5953(scene_C_1147,6.0):((scene_q_1170 < f64(0.55))?$get5954(scene_C_1147,5.0):$get5955(scene_C_1147,4.0))),(f64(scene_a_1172) * f64(0.8)));
if((scene_q_1170 < f64(0.4)))scene_p_1143.dot(scene_x_1168,2.0,$get5956(scene_C_1147,4.0),(f64(scene_a_1172) * f64(0.5)));}}
{let scene_k_1174:f64=0.0;for(;(scene_k_1174 < f64(scene_RINGS_1077.length));scene_k_1174++)scene_ring_1069(scene_p_1143,scene_C_1147,(f64(scene_since_1089(scene_ph_1151,scene_k_1174)) * f64(scene_T_1149)),true);}
scene_column_1071(scene_p_1143,scene_C_1147,scene_t_1144,scene_T_1149);}
function scene_fn1157(scene_x_1158:f64=NaN,scene_y_1159:f64=NaN,scene_out_1160:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1162:f64=(f64(((f64(scene_x_1158) - f64(0.5)))) / f64(30.0));let scene_dy_1164:f64=(f64(scene_y_1159) / f64(6.0));let scene_d_1166:f64=(f64((f64(scene_dx_1162) * f64(scene_dx_1162))) + f64((f64(scene_dy_1164) * f64(scene_dy_1164))));
if((scene_d_1166 >= f64(1.0)))return NaN;
(scene_out_1160.l = $get5957(scene_C_1147,5.0));
(scene_out_1160.k = (f64(0.4) * f64(pow(((f64(1.0) - f64(Math.sqrt(scene_d_1166)))),2.0))));
return NaN;}
function scene_draw_1067(scene_p_1180:Writer=changetype<Writer>(0),scene_t_1181:f64=NaN,scene_o_1182:Record1320=changetype<Record1320>(0)):void{let scene_C_1184:Array<f64>=fit(scene_o_1182.v_palette,8.0);let scene_T_1186:f64=2.4;let scene_ph_1188:f64=(f64(scene_t_1181) / f64(scene_T_1186));
shared_blobShadow_833(scene_p_1180,(f64(scene_OX_1098) - f64(0.5)),12.5,0.95);
scene_sword_1063(scene_p_1180,scene_C_1184,scene_ph_1188);
{let scene_k_1190:f64=0.0;for(;(scene_k_1190 < f64(scene_RINGS_1077.length));scene_k_1190++)scene_ring_1069(scene_p_1180,scene_C_1184,(f64(scene_since_1089(scene_ph_1188,scene_k_1190)) * f64(scene_T_1186)),false);}
scene_motes_1073(scene_p_1180,scene_C_1184,scene_t_1181,scene_T_1186,scene_o_1182.v_seed);}
function scene_ring_1069(scene_p_1197:Writer=changetype<Writer>(0),scene_C_1198:Array<f64>=changetype<Array<f64>>(0),scene_a_1199:f64=NaN,$arg3:bool=false):void{scene_back_1200=$arg3;let scene_L1_1202:f64=1.1;let scene_k_1204:f64=(f64(scene_a_1199) / f64(scene_L1_1202));
if((scene_k_1204 >= f64(1.0)))return;
let scene_r_1206:f64=(f64(3.0) + f64((f64(24.0) * f64(ease_outCubic(scene_k_1204)))));let scene_th_1208:f64=Math.max(1.0,(f64(3.2) * f64(((f64(1.0) - f64(scene_k_1204))))));
support_band_606(scene_p_1197,0.5,0.0,scene_r_1206,0.2,scene_th_1208,Math.min(1.0,(f64(1.25) * f64(((f64(1.0) - f64(scene_k_1204)))))),[$get5958(scene_C_1198,2.0),$get5959(scene_C_1198,4.0),$get5960(scene_C_1198,5.0),$get5961(scene_C_1198,6.0)],scene_fn1212,(scene_k_1204 < f64(0.12)));
if(!(scene_back_1200)){const $items5962=[-(1.0),1.0];for(let $i5963:i32=0;$i5963<$items5962.length;$i5963++){let scene_s_1215:f64=$items5962[$i5963];scene_p_1197.glow((f64(0.5) + f64((f64(scene_s_1215) * f64(scene_r_1206)))),-(1.0),8.0,$get5964(scene_C_1198,5.0),(f64(0.35) * f64(((f64(1.0) - f64(scene_k_1204))))));}}}
function scene_fn1212(scene_g_1213:f64=NaN):bool{return ((sin(scene_g_1213) < f64(0.0)) == scene_back_1200);
return false;}
function scene_column_1071(scene_p_1222:Writer=changetype<Writer>(0),scene_C_1223:Array<f64>=changetype<Array<f64>>(0),scene_t_1224:f64=NaN,scene_T_1225:f64=NaN):void{let scene_ph_1227:f64=(f64(scene_t_1224) / f64(scene_T_1225));
let scene_beat_1229:f64=0.0;
{let scene_k_1231:f64=0.0;for(;(scene_k_1231 < f64(scene_RINGS_1077.length));scene_k_1231++){let scene_s_1233:f64=(f64(scene_since_1089(scene_ph_1227,scene_k_1231)) * f64(scene_T_1225));
(scene_beat_1229 = Math.max(Math.max(scene_beat_1229,(f64(exp((f64(-(scene_s_1233)) * f64(7.0)))) * f64((((scene_s_1233 < f64(0.5))?1.0:0.0))))),exp(-(((f64(((f64(scene_T_1225) - f64(scene_s_1233)))) * f64(30.0)))))));}}
let scene_gq_1235:f64=(f64(((f64(scene_ph_1227) - f64(0.22)))) / f64(0.42));let scene_gh_1237:f64=(($logical5965=(scene_gq_1235 > f64(0.0)),$logical5965?(scene_gq_1235 < f64(1.0)):false)?(f64(4.0) + f64((f64(((f64(scene_H_1075) - f64(4.0)))) * f64(ease_inQuad(scene_gq_1235))))):-(100.0));
let scene_shimmer_1239:f64=Math.floor((f64(scene_ph_1227) * f64(24.0)));
{let scene_y_1241:f64=-(1.0);for(;(scene_y_1241 >= f64(-(scene_H_1075)));scene_y_1241--){let scene_h_1243:f64=(f64(-(scene_y_1241)) - f64(0.5));let scene_u_1245:f64=(f64(scene_h_1243) / f64(scene_H_1075));let scene_fade_1247:f64=(f64(1.0) - f64(smooth(0.25,1.0,scene_u_1245)));
let scene_w_1249:f64=(f64(((f64((f64(4.2) * f64(((f64(1.0) - f64((f64(0.45) * f64(scene_u_1245)))))))) + f64((f64(3.2) * f64(exp((f64(-(scene_h_1243)) / f64(7.0))))))))) * f64(((f64(1.0) + f64((f64(0.2) * f64(scene_beat_1229)))))));
let scene_seg_1251:f64=Math.floor((f64((f64(scene_h_1243) / f64(3.0))) + f64((f64(rand(Math.floor((f64(scene_h_1243) / f64(9.0))),5.0)) * f64(2.0)))));let scene_flick_1253:f64=Math.floor((f64(scene_ph_1227) * f64(12.0)));
if(($logical5966=(scene_u_1245 > f64(0.66)),$logical5966?(rand(scene_seg_1251,scene_flick_1253,7.0) > f64((f64(1.75) - f64((f64(scene_u_1245) * f64(1.65)))))):false))continue;
let scene_thread_1255:bool=($logical5967=(scene_u_1245 > f64(0.58)),$logical5967?(rand(scene_seg_1251,scene_flick_1253,9.0) < f64((f64(((f64(scene_u_1245) - f64(0.58)))) * f64(3.0)))):false);
let scene_climb_1257:f64=(((f64(((f64((f64(((f64((f64(scene_h_1243) / f64(30.0))) - f64((f64(scene_ph_1227) * f64(3.0)))))) % f64(1.0))) + f64(1.0)))) % f64(1.0)) < f64(0.1))?1.0:0.0);let scene_trail_1259:f64=(($logical5968=((f64(scene_gh_1237) - f64(scene_h_1243)) > f64(0.0)),$logical5968?((f64(scene_gh_1237) - f64(scene_h_1243)) < f64(18.0)):false)?(f64(1.0) - f64((f64(((f64(scene_gh_1237) - f64(scene_h_1243)))) / f64(18.0)))):0.0);
let scene_X_1261:f64=(scene_thread_1255?0.0:Math.ceil((f64(scene_w_1249) * f64(1.6))));
{let scene_x_1263:f64=-(scene_X_1261);for(;(scene_x_1263 <= f64(scene_X_1261));scene_x_1263++){let scene_q_1265:f64=(f64(Math.abs(scene_x_1263)) / f64(scene_w_1249));
let scene_cw_1267:f64=(f64(0.2) + f64((f64(0.18) * f64(((f64(1.0) - f64(smooth(0.0,0.5,scene_u_1245))))))));
let scene_lvl_1269:f64=((scene_q_1265 < f64(scene_cw_1267))?0.0:((scene_q_1265 < f64(0.47))?1.0:((scene_q_1265 < f64(0.72))?2.0:((scene_q_1265 < f64(1.0))?3.0:4.0))));
{let scene_s_1271:f64=0.0;for(;(scene_s_1271 < f64(3.0));scene_s_1271++){let scene_sx_1273:f64=(f64((f64((f64(((f64(scene_s_1271) - f64(1.0)))) * f64(scene_w_1249))) * f64(0.55))) + f64((f64(sin((f64((f64((f64(scene_h_1243) * f64(0.09))) + f64((f64((f64(scene_ph_1227) * f64(TAU))) * f64(((f64(scene_s_1271) + f64(1.0)))))))) + f64((f64(scene_s_1271) * f64(2.0)))))) * f64(0.9))));
if((Math.abs((f64(scene_x_1263) - f64(scene_sx_1273))) < f64(0.5)))(scene_lvl_1269 = Math.max(0.0,(f64(scene_lvl_1269) - f64(1.0))));}}
if(($logical5969=(rand(scene_y_1241,scene_shimmer_1239,3.0) < f64(0.05)),$logical5969?(scene_lvl_1269 > f64(0.0)):false))scene_lvl_1269--;
if((scene_q_1265 < f64(0.72)))(scene_lvl_1269 = Math.max(0.0,(f64((f64(scene_lvl_1269) - f64(scene_climb_1257))) - f64((((scene_trail_1259 > f64(0.3))?1.0:0.0))))));
let scene_a_1275:f64=((scene_lvl_1269 <= f64(2.0))?1.0:(f64((f64(((f64(((f64(1.55) - f64(scene_q_1265)))) / f64(0.75)))) * f64(scene_fade_1247))) * f64(1.2)));
if((scene_a_1275 <= f64(0.0)))continue;
scene_p_1222.dot(scene_x_1263,scene_y_1241,(scene_thread_1255?(((scene_u_1245 > f64(0.85))?$get5970(scene_C_1223,6.0):WHITE)):((scene_lvl_1269 == 0.0)?(((scene_u_1245 > f64(0.8))?$get5971(scene_C_1223,6.0):WHITE)):$get5972(scene_C_1223,(f64(7.0) - f64(scene_lvl_1269))))),scene_a_1275);}}
let scene_near_1277:f64=smooth(8.0,20.0,scene_h_1243);
if(((f64(i32(i64(scene_y_1241))&i32(i64(3.0)))) == 0.0))scene_p_1222.glow(0.5,scene_y_1241,(f64((f64(scene_w_1249) * f64(2.6))) + f64(6.0)),$get5973(scene_C_1223,5.0),(f64((f64((f64(0.36) * f64(scene_near_1277))) * f64(((f64(0.3) + f64((f64(0.7) * f64(scene_fade_1247)))))))) * f64(((f64(1.0) + f64((f64(0.4) * f64(scene_beat_1229))))))));
if(((f64(i32(i64(scene_y_1241))&i32(i64(15.0)))) == 0.0))scene_p_1222.glow(0.5,scene_y_1241,34.0,$get5974(scene_C_1223,4.0),(f64((f64(0.2) * f64(scene_near_1277))) * f64(((f64(0.25) + f64((f64(0.75) * f64(scene_fade_1247))))))));}}
if((scene_gh_1237 > f64(0.0))){shared_glint_835(scene_p_1222,0.0,-(scene_gh_1237),(f64(3.5) * f64(((f64(1.0) - f64((f64(scene_gq_1235) * f64(0.5))))))),$get5975(scene_C_1223,6.0),0.6);
scene_p_1222.glow(0.5,-(scene_gh_1237),14.0,$get5976(scene_C_1223,5.0),0.45);}
support_flare_604(scene_p_1222,0.5,-(5.0),(f64((f64(8.0) + f64((f64(3.0) * f64(scene_beat_1229))))) + f64((f64(sin((f64((f64(scene_ph_1227) * f64(TAU))) * f64(4.0)))) * f64(0.8)))),(f64(0.6) + f64((f64(0.4) * f64(scene_beat_1229)))),scene_C_1223);
scene_p_1222.glow(0.5,-(16.0),16.0,$get5977(scene_C_1223,4.0),(f64(0.12) + f64((f64(0.25) * f64(scene_beat_1229)))));}
function scene_motes_1073($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_t_1287:f64=NaN,scene_T_1288:f64=NaN,scene_seed_1289:f64=NaN):void{scene_p_1285=$arg0;scene_C_1286=$arg1;$cycle5978(scene_t_1287,scene_T_1288,30.0,scene_seed_1289,scene_fn1293,scene_fn1300);}
function scene_fn1293(scene_g_1294:Rng=changetype<Rng>(0)):f64{return scene_g_1294.range(1.0,2.2);
return NaN;}
function scene_fn1300(scene_age_1301:f64=NaN,scene_life_1302:f64=NaN,scene_r_1303:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_inner_1305:bool=scene_r_1303.chance(0.3);let scene_side_1307:f64=scene_r_1303.sign();let scene_x0_1309:f64=(scene_inner_1305?scene_r_1303.range(-(3.0),3.0):(f64(scene_side_1307) * f64(scene_r_1303.range(4.0,15.0))));let scene_vy_1311:f64=(f64(scene_r_1303.range(22.0,52.0)) * f64(((scene_inner_1305?1.5:1.0))));
let scene_x_1313:f64=(f64(scene_x0_1309) + f64((f64(sin((f64((f64(scene_age_1301) * f64(scene_r_1303.range(1.5,3.5)))) + f64(scene_r_1303.range(0.0,TAU))))) * f64(1.6))));let scene_y_1315:f64=(f64(-(scene_r_1303.range(1.0,10.0))) - f64((f64(scene_vy_1311) * f64(scene_age_1301))));
let scene_k_1317:f64=Math.min(Math.min(1.0,(f64(scene_age_1301) / f64(0.25))),(f64(((f64(scene_life_1302) - f64(scene_age_1301)))) / f64(0.5)));
if(($logical5979=(scene_k_1317 <= f64(0.0)),$logical5979?true:(scene_y_1315 < f64(-(scene_H_1075)))))return;
if(scene_r_1303.chance(0.22)){let scene_tw_1319:f64=(f64(0.5) + f64((f64(0.5) * f64(sin((f64((f64(scene_age_1301) * f64(scene_r_1303.range(9.0,14.0)))) + f64(scene_r_1303.range(0.0,TAU))))))));
if(((f64(scene_tw_1319) * f64(scene_k_1317)) > f64(0.3)))shared_glint_835(scene_p_1285,scene_x_1313,scene_y_1315,((scene_tw_1319 > f64(0.75))?2.0:1.0),$get5980(scene_C_1286,6.0),(f64(0.4) * f64(scene_k_1317)));
return;}
scene_p_1285.dot(scene_x_1313,scene_y_1315,(scene_inner_1305?WHITE:$get5981(scene_C_1286,6.0)),(f64(scene_k_1317) * f64(1.5)));
scene_p_1285.dot(scene_x_1313,(f64(scene_y_1315) + f64(1.0)),(scene_inner_1305?$get5982(scene_C_1286,6.0):$get5983(scene_C_1286,4.0)),scene_k_1317);
scene_p_1285.dot(scene_x_1313,(f64(scene_y_1315) + f64(2.0)),$get5984(scene_C_1286,3.0),(f64(scene_k_1317) * f64(0.6)));
scene_p_1285.glow((f64(scene_x_1313) + f64(0.5)),(f64(scene_y_1315) + f64(0.5)),3.5,$get5985(scene_C_1286,5.0),(f64(0.35) * f64(scene_k_1317)));}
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
let support_PF_612:Record1884=$object5986(1.0,2.0,4.0);
let support_B_614:Record1896=$object5987(0.0,1.0,2.0);
let shared_INK_984:f64=hex(-15464437.0);
let scene_H_1075:f64=150.0;let scene_RINGS_1077:Array<f64>=[0.08,0.58];
let scene_STEEL_1079:Array<f64>=$array5988(([-14280939.0,-11980500.0,-9087153.0,-5008502.0,-1057578.0,-1.0])!,hex);
let scene_GOLD_1081:Array<f64>=$array5989(([-16244678.0,-15709574.0,-14909256.0,-13454104.0,-8723713.0,-3344641.0])!,hex);
let scene_LEATHER_1083:Array<f64>=$array5990(([-15855842.0,-15327170.0,-14666141.0])!,hex);
let scene_INK_1085:f64=hex(-15463667.0);
let scene_L_1087:shared_Class839=new shared_Class839(40.0,24.0);
let scene_since_1089:((a0:f64,a1:f64)=>f64)=scene_fn1094;
let scene_OX_1098:f64=4.0;let scene_axis_1100:((a0:f64)=>f64)=scene_fn1104;
function $array5877(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5878():Record470{const r=new Record470();return r;}
function $get5880(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5881(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5883(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5887(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5888(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5889():Record511{const r=new Record511();return r;}
function $get5891(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5893(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5895(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5898(a0:f64):Record1807{const r=new Record1807();r.v_length=a0;return r;}
function $from5900(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5902(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5903(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5904(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5906(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5907(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5908(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5909(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5910(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5911():Record2727{const r=new Record2727();return r;}
function $array5912(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5919(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5921(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5927(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5928(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5929(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5930(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5931(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5932(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5933(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5935(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5936(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5937(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5938(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5939(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5940(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5941(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5942(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5943(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5944(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5945(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5947(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5948(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5949(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5950(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5951(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5952(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5953(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5954(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5955(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5956(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5957(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5958(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5959(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5960(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5961(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5964(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5970(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5971(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5972(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5973(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5974(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5975(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5976(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5977(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle5978(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get5980(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5981(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5982(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5983(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5984(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5985(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5986(a0:f64,a1:f64,a2:f64):Record1884{const r=new Record1884();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5987(a0:f64,a1:f64,a2:f64):Record1896{const r=new Record1896();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $array5988(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array5989(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $array5990(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5992(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1941|null,a12:f64,a13:f64):Record1941|null{const r=new Record1941();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5994(a:Array<Record1941|null>,i:f64):Record1941|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array6001(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6003(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6004(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6005(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6006(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6007(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6008():Record1906{const r=new Record1906();return r;}
function $get6013(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6014(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6015(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6017(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6020(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6023(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6028(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6031(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6035(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6039(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6042(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6043(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6044(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6045(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6046(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6048(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6049(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6050(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6053(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}

export function drawNative(time:f64):void{const o=new Record1320();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_1065(canvas,time%2.4,o);scene_draw_1067(canvas,time%2.4,o);}
