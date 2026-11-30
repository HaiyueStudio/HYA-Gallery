// Native port of pickups/crystal-shard; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2002{v_length:f64=NaN;}
class Record2922{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record5010{v_f:ScratchFrame=changetype<ScratchFrame>(0);v_q:f64=NaN;v_tmp:Uint32Array=changetype<Uint32Array>(0);constructor(shared_w_848:f64=64.0,shared_h_849:f64=64.0){(this.v_f = createFrame(shared_w_848,shared_h_849));
(this.v_q = 0.0);
(this.v_tmp = new Uint32Array(i32((f64(shared_w_848) * f64(shared_h_849)))));}
begin(shared_x0_857:f64=NaN,shared_y0_858:f64=NaN):f64{let shared_f_860:ScratchFrame=this.v_f;
(shared_f_860.ox = Math.floor(shared_x0_857));
(shared_f_860.oy = Math.floor(shared_y0_858));
shared_f_860.color.fill(colorBits(0.0));
shared_f_860.light.fill(colorBits(0.0));
return this.v_q;
return NaN;}
idx(shared_x_868:f64=NaN,shared_y_869:f64=NaN):f64{let shared_f_871:ScratchFrame=this.v_f;let shared_i_873:f64=(f64(Math.floor(shared_x_868)) - f64(shared_f_871.ox));let shared_j_875:f64=(f64(Math.floor(shared_y_869)) - f64(shared_f_871.oy));
return (($logical7009=($logical7008=($logical7007=(shared_i_873 < f64(0.0)),$logical7007?true:(shared_j_875 < f64(0.0))),$logical7008?true:(shared_i_873 >= f64(shared_f_871.w))),$logical7009?true:(shared_j_875 >= f64(shared_f_871.h)))?-(1.0):(f64((f64(shared_j_875) * f64(shared_f_871.w))) + f64(shared_i_873)));
return NaN;}
get(shared_x_883:f64=NaN,shared_y_884:f64=NaN):f64{let shared_i_886:f64=this.idx(shared_x_883,shared_y_884);
return ((shared_i_886 < f64(0.0))?0.0:$get7010(this.v_f.color,shared_i_886));
return NaN;}
set(shared_x_895:f64=NaN,shared_y_896:f64=NaN,shared_c_897:f64=NaN):void{let shared_i_899:f64=this.idx(shared_x_895,shared_y_896);
if((shared_i_899 >= f64(0.0)))this.v_f.color[i32(shared_i_899)]=colorBits(shared_c_897);}
fill(shared_x0_910:f64=NaN,shared_y0_911:f64=NaN,shared_x1_912:f64=NaN,shared_y1_913:f64=NaN,shared_fn_914:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0)):void{{let shared_y_916:f64=Math.floor(shared_y0_911);for(;(shared_y_916 <= f64(shared_y1_913));shared_y_916++){let shared_x_918:f64=Math.floor(shared_x0_910);for(;(shared_x_918 <= f64(shared_x1_912));shared_x_918++){let shared_c_920:f64=shared_fn_914((f64(shared_x_918) + f64(0.5)),(f64(shared_y_916) + f64(0.5)));
if(truth(shared_c_920))this.set(shared_x_918,shared_y_916,shared_c_920);}}}}
outline(shared_c_928:f64=NaN,shared_corners_929:bool=false):Record5010{let shared_f_931:ScratchFrame=this.v_f;let shared_C_933:Uint32Array=shared_f_931.color;let shared_T_935:Uint32Array=this.v_tmp;let shared_w_937:f64=shared_f_931.w;let shared_h_939:f64=shared_f_931.h;
shared_T_935.fill(colorBits(0.0));
{let shared_j_941:f64=0.0;for(;(shared_j_941 < f64(shared_h_939));shared_j_941++){let shared_i_943:f64=0.0;for(;(shared_i_943 < f64(shared_w_937));shared_i_943++){let shared_k_945:f64=(f64((f64(shared_j_941) * f64(shared_w_937))) + f64(shared_i_943));
if(truth($get7011(shared_C_933,shared_k_945)))continue;
let shared_n_947:f64=($logical7022=($logical7019=($logical7016=(($logical7013=(shared_i_943 > f64(0.0)),$logical7013?$get7012(shared_C_933,(f64(shared_k_945) - f64(1.0))):0.0)),truth($logical7016)?$logical7016:(($logical7015=(shared_i_943 < f64((f64(shared_w_937) - f64(1.0)))),$logical7015?$get7014(shared_C_933,(f64(shared_k_945) + f64(1.0))):0.0))),truth($logical7019)?$logical7019:(($logical7018=(shared_j_941 > f64(0.0)),$logical7018?$get7017(shared_C_933,(f64(shared_k_945) - f64(shared_w_937))):0.0))),truth($logical7022)?$logical7022:(($logical7021=(shared_j_941 < f64((f64(shared_h_939) - f64(1.0)))),$logical7021?$get7020(shared_C_933,(f64(shared_k_945) + f64(shared_w_937))):0.0)));
if(($logical7023=!(truth(shared_n_947)),$logical7023?shared_corners_929:false))(shared_n_947 = ($logical7038=($logical7034=($logical7030=(($logical7026=($logical7024=(shared_i_943 > f64(0.0)),$logical7024?(shared_j_941 > f64(0.0)):false),$logical7026?$get7025(shared_C_933,(f64((f64(shared_k_945) - f64(shared_w_937))) - f64(1.0))):0.0)),truth($logical7030)?$logical7030:(($logical7029=($logical7027=(shared_i_943 < f64((f64(shared_w_937) - f64(1.0)))),$logical7027?(shared_j_941 > f64(0.0)):false),$logical7029?$get7028(shared_C_933,(f64((f64(shared_k_945) - f64(shared_w_937))) + f64(1.0))):0.0))),truth($logical7034)?$logical7034:(($logical7033=($logical7031=(shared_i_943 > f64(0.0)),$logical7031?(shared_j_941 < f64((f64(shared_h_939) - f64(1.0)))):false),$logical7033?$get7032(shared_C_933,(f64((f64(shared_k_945) + f64(shared_w_937))) - f64(1.0))):0.0))),truth($logical7038)?$logical7038:(($logical7037=($logical7035=(shared_i_943 < f64((f64(shared_w_937) - f64(1.0)))),$logical7035?(shared_j_941 < f64((f64(shared_h_939) - f64(1.0)))):false),$logical7037?$get7036(shared_C_933,(f64((f64(shared_k_945) + f64(shared_w_937))) + f64(1.0))):0.0))));
if(truth(shared_n_947))shared_T_935[i32(shared_k_945)]=colorBits(shared_c_928);}}}
{let shared_k_949:f64=0.0;for(;(shared_k_949 < f64((f64(shared_w_937) * f64(shared_h_939))));shared_k_949++)if(truth($get7039(shared_T_935,shared_k_949)))shared_C_933[i32(shared_k_949)]=colorBits($get7040(shared_T_935,shared_k_949));}
return this;
return changetype<Record5010>(0);}
map(shared_fn_956:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0)):Record5010{let shared_f_958:ScratchFrame=this.v_f;let shared_C_960:Uint32Array=shared_f_958.color;
{let shared_k_962:f64=0.0;for(;(shared_k_962 < f64(shared_C_960.length));shared_k_962++)if(truth($get7041(shared_C_960,shared_k_962)))shared_C_960[i32(shared_k_962)]=colorBits(($logical7044=shared_fn_956((f64(((f64(shared_k_962) % f64(shared_f_958.w)))) + f64(shared_f_958.ox)),(f64(Math.floor((f64(shared_k_962) / f64(shared_f_958.w)))) + f64(shared_f_958.oy)),$get7042(shared_C_960,shared_k_962)),truth($logical7044)?$logical7044:$get7043(shared_C_960,shared_k_962)));}
return this;
return changetype<Record5010>(0);}
draw(shared_p_972:Writer=changetype<Writer>(0),shared_dx_973:f64=0.0,shared_dy_974:f64=0.0,shared_a_975:f64=1.0,shared_clip_976:Array<f64>|null=null):Record5010{let shared_f_978:ScratchFrame=this.v_f;let shared_C_980:Uint32Array=shared_f_978.color;
{let shared_k_982:f64=0.0;for(;(shared_k_982 < f64(shared_C_980.length));shared_k_982++){if(!(truth($get7045(shared_C_980,shared_k_982))))continue;
let shared_x_984:f64=(f64((f64(((f64(shared_k_982) % f64(shared_f_978.w)))) + f64(shared_f_978.ox))) + f64(shared_dx_973));
if(($logical7049=shared_clip_976,(changetype<usize>($logical7049)!=0)?(($logical7048=(shared_x_984 < f64($get7046(shared_clip_976,0.0))),$logical7048?true:(shared_x_984 >= f64($get7047(shared_clip_976,1.0))))):false))continue;
shared_p_972.dot(shared_x_984,(f64((f64(Math.floor((f64(shared_k_982) / f64(shared_f_978.w)))) + f64(shared_f_978.oy))) + f64(shared_dy_974)),$get7050(shared_C_980,shared_k_982),shared_a_975);}}
return this;
return changetype<Record5010>(0);}}
class Record1066{v_planes:Array<Record1102>=changetype<Array<Record1102>>(0);v_r:f64=NaN;v_top:f64=NaN;v_bottom:f64=NaN;}
class Record1071{v_tilt:f64=NaN;v_white:bool=false;has_v_white:bool=false;v_a:f64=NaN;v_edges:bool=false;has_v_edges:bool=false;v_gain:f64=NaN;}
class Record4184{v_n:Array<f64>=changetype<Array<f64>>(0);v_d:f64=NaN;v_kind:f64=NaN;}
class Record1102{v_n:Array<f64>|null=null;v_d:f64=NaN;v_kind:f64=NaN;}
class Record5023{v_x:f64=NaN;v_y:f64=NaN;v_k:f64=NaN;}
class Record5305{v0:Array<f64>|null=null;v1:f64=NaN;}
class Record5507{v_y:f64=NaN;v_spin:f64=NaN;}
class Record1515{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record2136|null>=changetype<Array<Record2136|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record2101=$object7068()){(this.v_list = []);
(this.v_ground = ($nullish7069=support_opts_622.v_ground,($nullish7069==null?(support_fn625):$nullish7069)));}
add(support_b_632:Record2136|null=null):void{let support_life_634:f64=($nullish7051=support_b_632!.v_life,(isNaN($nullish7051)?1.0:$nullish7051));
this.v_list.push($object7052(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record2136|null=$get7054(this.v_list,support_i_646);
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
if(($logical7056=($logical7055=(support_b_648!.v_g <= f64(0.0)),$logical7055?true:(support_b_648!.v_y < f64(support_floor_650))),$logical7056?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical7057=(support_b_648!.v_bounce > f64(0.0)),$logical7057?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items7058=this.v_list;for(let $i7059:i32=0;$i7059<$items7058.length;$i7059++){let support_b_660:Record2136|null=$items7058[$i7059];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array7061(((($nullish7062=support_b_660!.v_ramp,($nullish7062==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish7062))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get7063(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get7064(support_R_670,(f64(support_n_672) - f64(1.0))):$get7065(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get7066(support_R_670,(f64(support_n_672) - f64(3.0))):$get7067(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record2079{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2091{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2136{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2101{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6814:bool=false;
let $logical6823:f64=NaN;
let $logical6824:f64=NaN;
let $logical6843:bool=false;
let $nullish6851:f64=NaN;
let $nullish6852:f64=NaN;
let $logical6853:bool=false;
let $logical6854:bool=false;
let $logical6855:bool=false;
let $logical6856:bool=false;
let $logical6858:bool=false;
let $logical6860:bool=false;
let $logical6861:bool=false;
let $logical6862:bool=false;
let $logical6863:bool=false;
let $logical6864:bool=false;
let $logical6874:bool=false;
let $logical6880:bool=false;
let $logical6881:bool=false;
let $logical6882:bool=false;
let $logical6915:bool=false;
let $logical6918:bool=false;
let $logical6919:bool=false;
let $logical6979:bool=false;
let $logical6982:bool=false;
let $logical6986:f64=NaN;
let $logical6989:bool=false;
let $logical6993:bool=false;
let $logical7007:bool=false;
let $logical7008:bool=false;
let $logical7009:bool=false;
let $logical7013:bool=false;
let $logical7015:bool=false;
let $logical7016:f64=NaN;
let $logical7018:bool=false;
let $logical7019:f64=NaN;
let $logical7021:bool=false;
let $logical7022:f64=NaN;
let $logical7023:bool=false;
let $logical7024:bool=false;
let $logical7026:bool=false;
let $logical7027:bool=false;
let $logical7029:bool=false;
let $logical7030:f64=NaN;
let $logical7031:bool=false;
let $logical7033:bool=false;
let $logical7034:f64=NaN;
let $logical7035:bool=false;
let $logical7037:bool=false;
let $logical7038:f64=NaN;
let $logical7044:f64=NaN;
let $logical7048:bool=false;
let $logical7049:Array<f64>|null=null;
let $nullish7051:f64=NaN;
let $logical7055:bool=false;
let $logical7056:bool=false;
let $logical7057:bool=false;
let $nullish7060:Array<f64>=changetype<Array<f64>>(0);
let $nullish7062:Array<f64>=changetype<Array<f64>>(0);
let $nullish7069:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_Y_1412:f64=NaN;
let scene_X_1410:f64=NaN;
let scene_sa_1408:f64=NaN;
let scene_ca_1406:f64=NaN;
let scene_far_1404:bool=false;
let scene_len_1402:f64=NaN;
let scene_C_1399:Array<f64>=changetype<Array<f64>>(0);
let shared_c_1202:f64=NaN;
let shared_ids_1138:Map<f64,f64>=changetype<Map<f64,f64>>(0);
let shared_by_1136:f64=NaN;
let shared_bx_1134:f64=NaN;
let shared_best_1132:f64=NaN;
let shared_Y_1124:f64=NaN;
let shared_X_1122:f64=NaN;
let shared_H_1120:Array<f64>=changetype<Array<f64>>(0);
let shared_D_1114:Array<f64>=changetype<Array<f64>>(0);
let shared_Lz_1112:f64=NaN;
let shared_Ly_1110:f64=NaN;
let shared_Lx_1108:f64=NaN;
let shared_P_1101:Array<Record4184|null>=changetype<Array<Record4184|null>>(0);
let shared_st_1099:f64=NaN;
let shared_ct_1097:f64=NaN;
let shared_sn_1095:f64=NaN;
let shared_cs_1093:f64=NaN;
let shared_gain_1091:f64=NaN;
let shared_white_1085:bool=false;
let shared_C_1081:Array<f64>=changetype<Array<f64>>(0);
let shared_k_1046:f64=NaN;
let shared_c_1045:f64=NaN;
let shared_ry_1044:f64=NaN;
let shared_rx_1043:f64=NaN;
let shared_y_1042:f64=NaN;
let shared_x_1041:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical6814=(numbers_t_412 <= f64(numbers_t0_413)),$logical6814?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6815((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object6816()):Array<Array<f64>|null>{const $bind6817:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind6817.v_jag)?0.22:$bind6817.v_jag);let shape_depth_482:f64=(isNaN($bind6817.v_depth)?5.0:$bind6817.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get6818(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind6820:Array<f64>|null=$get6819(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind6820![0];let shape_ay_495:f64=$bind6820![1];const $bind6822:Array<f64>|null=$get6821(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind6822![0];let shape_by_500:f64=$bind6822![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push6826(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical6823=shape_L_506,truth($logical6823)?$logical6823:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical6824=shape_L_506,truth($logical6824)?$logical6824:1.0)))))) * f64(shape_off_508))))],$get6825(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object6827()):Array<Array<Array<f64>|null>>{const $bind6828:Record511=$arg2;let shape_count_518:f64=(isNaN($bind6828.v_count)?3.0:$bind6828.v_count);let shape_len_520:f64=(isNaN($bind6828.v_len)?20.0:$bind6828.v_len);let shape_jag_522:f64=(isNaN($bind6828.v_jag)?0.3:$bind6828.v_jag);let shape_spread_524:f64=(isNaN($bind6828.v_spread)?0.9:$bind6828.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind6830:Array<f64>|null=$get6829(shape_path_516,shape_i_530);let shape_x_533:f64=$bind6830![0];let shape_y_535:f64=$bind6830![1];const $bind6832:Array<f64>|null=$get6831(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind6832![0];let shape_py_540:f64=$bind6832![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object6833(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from6838(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array6840((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get6841(support_R_704,(f64(support_n_706) - f64(2.0))):$get6842(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical6843=(support_r_736 <= f64(0.0)),$logical6843?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array6844((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get6845(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get6846(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get6847(support_R_747,(f64(support_n_749) - f64(3.0))):$get6848(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2922=$object6849()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array6850((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish6851=support_opts_783.v_a,(isNaN($nullish6851)?1.0:$nullish6851));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish6852=support_opts_783.v_glint,(isNaN($nullish6852)?-(1.0):$nullish6852));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical6856=($logical6854=($logical6853=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical6853?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical6854?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical6856?true:(($logical6855=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical6855?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get6857(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical6858=(support_glint_802 >= f64(0.0)),$logical6858?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get6859(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical6861=($logical6860=(support_u_813 >= f64(0.0)),$logical6860?(support_u_813 <= f64(1.0)):false),$logical6861?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_blobShadow_833(shared_p_994:Writer=changetype<Writer>(0),shared_x_995:f64=NaN,shared_rx_996:f64=NaN,shared_k_997:f64=1.0,shared_y_998:f64=0.0):void{if(($logical6862=(shared_rx_996 < f64(0.8)),$logical6862?true:(shared_k_997 <= f64(0.0))))return;
{let shared_i_1000:f64=Math.floor((f64(shared_x_995) - f64(shared_rx_996)));for(;(shared_i_1000 <= f64(Math.ceil((f64(shared_x_995) + f64(shared_rx_996)))));shared_i_1000++){let shared_u_1002:f64=(f64(Math.abs((f64((f64(shared_i_1000) + f64(0.5))) - f64(shared_x_995)))) / f64(shared_rx_996));
if((shared_u_1002 > f64(1.0)))continue;
let shared_a_1004:f64=(f64(shared_k_997) * f64(((f64(1.0) - f64((f64(shared_u_1002) * f64(shared_u_1002)))))));
shared_p_994.dot(shared_i_1000,shared_y_998,shared_INK_986,(f64(shared_a_1004) * f64(1.1)));
if((shared_u_1002 < f64(0.6)))shared_p_994.dot(shared_i_1000,(f64(shared_y_998) + f64(1.0)),shared_INK_986,(f64(shared_a_1004) * f64(0.6)));}}}
function shared_glint_835(shared_p_1014:Writer=changetype<Writer>(0),shared_x_1015:f64=NaN,shared_y_1016:f64=NaN,shared_arm_1017:f64=NaN,shared_c_1018:f64=NaN,shared_k_1019:f64=0.4,shared_tip_1020:f64=scale(shared_c_1018,0.8)):void{let shared_n_1022:f64=round(shared_arm_1017);let shared_X_1024:f64=Math.floor(shared_x_1015);let shared_Y_1026:f64=Math.floor(shared_y_1016);
if((shared_n_1022 < f64(0.0)))return;
{let shared_d_1028:f64=1.0;for(;(shared_d_1028 <= f64(shared_n_1022));shared_d_1028++){let shared_cc_1030:f64=(($logical6863=(shared_d_1028 == shared_n_1022),$logical6863?(shared_n_1022 > f64(1.0)):false)?shared_tip_1020:shared_c_1018);
(((shared_p_1014.px((f64(shared_X_1024) + f64(shared_d_1028)),shared_Y_1026,shared_cc_1030) , shared_p_1014.px((f64(shared_X_1024) - f64(shared_d_1028)),shared_Y_1026,shared_cc_1030)) , shared_p_1014.px(shared_X_1024,(f64(shared_Y_1026) + f64(shared_d_1028)),shared_cc_1030)) , shared_p_1014.px(shared_X_1024,(f64(shared_Y_1026) - f64(shared_d_1028)),shared_cc_1030));}}
shared_p_1014.px(shared_X_1024,shared_Y_1026,((shared_n_1022 > f64(0.0))?WHITE:shared_c_1018));
shared_p_1014.glow((f64(shared_X_1024) + f64(0.5)),(f64(shared_Y_1026) + f64(0.5)),(f64(3.0) + f64((f64(shared_n_1022) * f64(2.5)))),shared_c_1018,shared_k_1019);}
function shared_pool_837(shared_p_1040:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,$arg6:f64=NaN):void{shared_x_1041=$arg1;shared_y_1042=$arg2;shared_rx_1043=$arg3;shared_ry_1044=$arg4;shared_c_1045=$arg5;shared_k_1046=$arg6;if(($logical6864=(shared_k_1046 <= f64(0.004)),$logical6864?true:(shared_rx_1043 < f64(1.0))))return;
shared_p_1040.shade((f64(shared_x_1041) - f64(shared_rx_1043)),(f64(shared_y_1042) - f64(shared_ry_1044)),(f64(shared_x_1041) + f64(shared_rx_1043)),(f64(shared_y_1042) + f64(shared_ry_1044)),shared_fn1052);}
function shared_fn1052(shared_px_1053:f64=NaN,shared_py_1054:f64=NaN,shared_out_1055:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_1057:f64=(f64(((f64(shared_px_1053) - f64(shared_x_1041)))) / f64(shared_rx_1043));let shared_dy_1059:f64=(f64(((f64(shared_py_1054) - f64(shared_y_1042)))) / f64(shared_ry_1044));let shared_d_1061:f64=(f64((f64(shared_dx_1057) * f64(shared_dx_1057))) + f64((f64(shared_dy_1059) * f64(shared_dy_1059))));
if((shared_d_1061 >= f64(1.0)))return NaN;
let shared_f_1063:f64=(f64(1.0) - f64(Math.sqrt(shared_d_1061)));
(shared_out_1055.l = shared_c_1045);
(shared_out_1055.k = (f64((f64(shared_f_1063) * f64(shared_f_1063))) * f64(shared_k_1046)));
return NaN;}
function shared_drawGem_839(shared_L_1075:Record5010=changetype<Record5010>(0),shared_p_1076:Writer=changetype<Writer>(0),shared_g_1077:Record1066=changetype<Record1066>(0),shared_x_1078:f64=NaN,shared_y_1079:f64=NaN,shared_spin_1080:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),$arg7:Record1071=$object6865()):Record5023{shared_C_1081=$arg6;const $bind6866:Record1071=$arg7;let shared_tilt_1083:f64=(isNaN($bind6866.v_tilt)?0.32:$bind6866.v_tilt);shared_white_1085=($bind6866.has_v_white?$bind6866.v_white:false);let shared_a_1087:f64=(isNaN($bind6866.v_a)?1.0:$bind6866.v_a);let shared_edges_1089:bool=($bind6866.has_v_edges?$bind6866.v_edges:true);shared_gain_1091=(isNaN($bind6866.v_gain)?1.0:$bind6866.v_gain);shared_cs_1093=cos(shared_spin_1080);shared_sn_1095=sin(shared_spin_1080);shared_ct_1097=cos(shared_tilt_1083);shared_st_1099=sin(shared_tilt_1083);
shared_P_1101=$array6867((shared_g_1077.v_planes)!,shared_fn1105);
shared_Lx_1108=-(0.55);shared_Ly_1110=0.72;shared_Lz_1112=0.42;shared_D_1114=[0.0,-(shared_st_1099),-(shared_ct_1097)];let shared_V_1116:Array<f64>=[0.0,shared_st_1099,shared_ct_1097];
let shared_Hl_1118:f64=hypot3((f64(shared_Lx_1108) + f64($get6868(shared_V_1116,0.0))),(f64(shared_Ly_1110) + f64($get6869(shared_V_1116,1.0))),(f64(shared_Lz_1112) + f64($get6870(shared_V_1116,2.0))));shared_H_1120=[(f64(((f64(shared_Lx_1108) + f64($get6871(shared_V_1116,0.0))))) / f64(shared_Hl_1118)),(f64(((f64(shared_Ly_1110) + f64($get6872(shared_V_1116,1.0))))) / f64(shared_Hl_1118)),(f64(((f64(shared_Lz_1112) + f64($get6873(shared_V_1116,2.0))))) / f64(shared_Hl_1118))];
shared_X_1122=round(shared_x_1078);shared_Y_1124=round(shared_y_1079);let shared_R_1126:f64=(f64(Math.ceil(shared_g_1077.v_r)) + f64(2.0));let shared_top_1128:f64=Math.ceil((f64(shared_g_1077.v_top) + f64(2.0)));let shared_bot_1130:f64=Math.ceil((f64(shared_g_1077.v_bottom) + f64(2.0)));
shared_best_1132=-(1.0);shared_bx_1134=shared_X_1122;shared_by_1136=shared_Y_1124;
shared_ids_1138=new Map<f64,f64>();
shared_L_1075.begin((f64(shared_X_1122) - f64(shared_R_1126)),(f64(shared_Y_1124) - f64(shared_top_1128)));
shared_L_1075.fill((f64(shared_X_1122) - f64(shared_R_1126)),(f64(shared_Y_1124) - f64(shared_top_1128)),(f64(shared_X_1122) + f64(shared_R_1126)),(f64(shared_Y_1124) + f64(shared_bot_1130)),shared_fn1143);
if(($logical6874=!(shared_white_1085),$logical6874?shared_edges_1089:false)){let shared_out_1183:Array<Array<f64>>=[];
{const $map6875=shared_ids_1138, $keys6876=$map6875.keys();for(let $i6877:i32=0;$i6877<$keys6876.length;$i6877++){const $bind6879:Array<f64>=[$keys6876[$i6877],$map6875.get($keys6876[$i6877])];let shared_key_1186:f64=$bind6879[0];let shared_id_1188:f64=$bind6879[1];{let shared_kx_1190:f64=Math.floor((f64(shared_key_1186) / f64(1000.0)));let shared_ky_1192:f64=(f64(shared_key_1186) - f64((f64(shared_kx_1190) * f64(1000.0))));let shared_x_1194:f64=(f64(shared_kx_1190) - f64(500.0));let shared_y_1196:f64=(f64(shared_ky_1192) - f64(500.0));let shared_r_1198:f64=(shared_ids_1138.has((f64(shared_key_1186) + f64(1000.0)))?shared_ids_1138.get((f64(shared_key_1186) + f64(1000.0))):NaN);let shared_d_1200:f64=(shared_ids_1138.has((f64(shared_key_1186) + f64(1.0)))?shared_ids_1138.get((f64(shared_key_1186) + f64(1.0))):NaN);
if(($logical6882=(($logical6880=!isNaN(shared_r_1198),$logical6880?(shared_r_1198 != shared_id_1188):false)),$logical6882?true:(($logical6881=!isNaN(shared_d_1200),$logical6881?(shared_d_1200 != shared_id_1188):false)))){shared_c_1202=f64(colorBits(shared_L_1075.get(shared_x_1194,shared_y_1196))>>colorBits(0.0));let shared_i_1204:f64=$array6883((shared_C_1081)!,shared_fn1208);let shared_pav_1211:bool=[4.0,5.0,8.0].includes($get6884(shared_P_1101,shared_id_1188)!.v_kind);
if((shared_i_1204 > f64(0.0)))shared_out_1183.push([shared_x_1194,shared_y_1196,(shared_pav_1211?$get6886(shared_C_1081,Math.max(1.0,(f64(shared_i_1204) - f64(1.0)))):$get6887(shared_C_1081,Math.min(7.0,(f64(shared_i_1204) + f64(1.0)))))]);}}}}
{const $items6889=shared_out_1183;for(let $i6890:i32=0;$i6890<$items6889.length;$i6890++){const $bind6891:Array<f64>=$items6889[$i6890];let shared_x_1214:f64=$bind6891[0];let shared_y_1216:f64=$bind6891[1];let shared_c_1218:f64=$bind6891[2];shared_L_1075.set(shared_x_1214,shared_y_1216,shared_c_1218);}}}
shared_L_1075.outline($get6893(shared_C_1081,0.0)).draw(shared_p_1076,0.0,0.0,shared_a_1087);
return $object6894(shared_bx_1134,shared_by_1136,shared_best_1132);
return changetype<Record5023>(0);}
function shared_fn1105(shared_q_1106:Record1102=changetype<Record1102>(0),$arg1:f64=NaN,$arg2:Array<Record1102>=changetype<Array<Record1102>>(0)):Record4184|null{return ($object6895([(f64((f64($get6896(shared_q_1106.v_n,0.0)) * f64(shared_cs_1093))) - f64((f64($get6897(shared_q_1106.v_n,2.0)) * f64(shared_sn_1095)))),$get6898(shared_q_1106.v_n,1.0),(f64((f64($get6899(shared_q_1106.v_n,0.0)) * f64(shared_sn_1095))) + f64((f64($get6900(shared_q_1106.v_n,2.0)) * f64(shared_cs_1093))))],shared_q_1106.v_d,shared_q_1106.v_kind));
return null;}
function shared_fn1143(shared_px_1144:f64=NaN,shared_py_1145:f64=NaN):f64{let shared_sx_1147:f64=(f64(shared_px_1144) - f64(shared_X_1122));let shared_sy_1149:f64=-(((f64(shared_py_1145) - f64(shared_Y_1124))));
let shared_o_1151:Array<f64>=[shared_sx_1147,(f64(shared_sy_1149) * f64(shared_ct_1097)),(f64(-(shared_sy_1149)) * f64(shared_st_1099))];
let shared_t0_1153:f64=-(1000000000.0);let shared_t1_1155:f64=1000000000.0;let shared_hit_1157:Record4184|null=null;
{const $items6901=shared_P_1101;for(let $i6902:i32=0;$i6902<$items6901.length;$i6902++){let shared_q_1159:Record4184|null=$items6901[$i6902];{let shared_nd_1161:f64=(f64((f64((f64($get6903(shared_q_1159!.v_n,0.0)) * f64($get6904(shared_D_1114,0.0)))) + f64((f64($get6905(shared_q_1159!.v_n,1.0)) * f64($get6906(shared_D_1114,1.0)))))) + f64((f64($get6907(shared_q_1159!.v_n,2.0)) * f64($get6908(shared_D_1114,2.0)))));let shared_no_1163:f64=(f64((f64((f64($get6909(shared_q_1159!.v_n,0.0)) * f64($get6910(shared_o_1151,0.0)))) + f64((f64($get6911(shared_q_1159!.v_n,1.0)) * f64($get6912(shared_o_1151,1.0)))))) + f64((f64($get6913(shared_q_1159!.v_n,2.0)) * f64($get6914(shared_o_1151,2.0)))));
if((Math.abs(shared_nd_1161) < f64(0.000001))){if((shared_no_1163 > f64(shared_q_1159!.v_d)))return 0.0;
continue;}
let shared_tt_1165:f64=(f64(((f64(shared_q_1159!.v_d) - f64(shared_no_1163)))) / f64(shared_nd_1161));
if((shared_nd_1161 < f64(0.0))){if((shared_tt_1165 > f64(shared_t0_1153)))(((shared_t0_1153 = shared_tt_1165)) , ((shared_hit_1157 = shared_q_1159)));}else if((shared_tt_1165 < f64(shared_t1_1155)))(shared_t1_1155 = shared_tt_1165);}}}
if(($logical6915=!((shared_hit_1157!=null)),$logical6915?true:(shared_t0_1153 > f64(shared_t1_1155))))return 0.0;
if(shared_white_1085)return WHITE;
shared_ids_1138.set((f64((f64((f64(((f64(Math.floor(shared_px_1144)) + f64(500.0)))) * f64(1000.0))) + f64(Math.floor(shared_py_1145)))) + f64(500.0)),shared_P_1101.indexOf(shared_hit_1157));
let shared_n_1167:Array<f64>=shared_hit_1157!.v_n;let shared_pav_1169:bool=($logical6919=($logical6918=(shared_hit_1157!.v_kind == 4.0),$logical6918?true:(shared_hit_1157!.v_kind == 5.0)),$logical6919?true:(shared_hit_1157!.v_kind == 8.0));
let shared_m_1171:Array<f64>=(shared_pav_1169?[$get6920(shared_n_1167,0.0),(f64(-($get6921(shared_n_1167,1.0))) * f64(0.6)),$get6922(shared_n_1167,2.0)]:shared_n_1167);let shared_ml_1173:f64=hypot3($get6923(shared_m_1171,0.0),$get6924(shared_m_1171,1.0),$get6925(shared_m_1171,2.0));
let shared_lam_1175:f64=Math.max(0.0,(f64(((f64((f64((f64($get6926(shared_m_1171,0.0)) * f64(shared_Lx_1108))) + f64((f64($get6927(shared_m_1171,1.0)) * f64(shared_Ly_1110))))) + f64((f64($get6928(shared_m_1171,2.0)) * f64(shared_Lz_1112)))))) / f64(shared_ml_1173)));let shared_spec_1177:f64=pow(Math.max(0.0,(f64(((f64((f64((f64($get6929(shared_m_1171,0.0)) * f64($get6930(shared_H_1120,0.0)))) + f64((f64($get6931(shared_m_1171,1.0)) * f64($get6932(shared_H_1120,1.0)))))) + f64((f64($get6933(shared_m_1171,2.0)) * f64($get6934(shared_H_1120,2.0))))))) / f64(shared_ml_1173))),18.0);
let shared_b_1179:f64=(shared_pav_1169?(f64(0.02) + f64((f64(0.72) * f64(pow(shared_lam_1175,2.4))))):((shared_hit_1157!.v_kind == 3.0)?(f64(0.12) + f64((f64(0.4) * f64(shared_lam_1175)))):(f64(0.04) + f64((f64(0.66) * f64(pow(shared_lam_1175,1.8)))))));
if((shared_hit_1157!.v_kind == 6.0))(shared_b_1179 = (f64(0.16) + f64((f64(0.66) * f64(pow(Math.max(0.0,(f64(((f64((f64($get6935(shared_n_1167,0.0)) * f64(shared_Lx_1108))) + f64((f64($get6936(shared_n_1167,2.0)) * f64(shared_Lz_1112)))))) / f64(hypot(shared_Lx_1108,shared_Lz_1112)))),1.3))))));else if((shared_hit_1157!.v_kind == 7.0))(shared_b_1179 = (f64(0.22) + f64((f64(0.62) * f64(pow(shared_lam_1175,1.2))))));else if((shared_hit_1157!.v_kind == 9.0))(shared_b_1179 = (f64(0.62) + f64((f64(0.25) * f64(shared_lam_1175)))));else if((shared_hit_1157!.v_kind == 10.0))(shared_b_1179 = (f64((f64(0.3) + f64((f64(0.5) * f64(shared_lam_1175))))) + f64((f64(((f64(rand(Math.floor((f64(shared_px_1144) - f64(shared_X_1122))),Math.floor((f64(shared_py_1145) - f64(shared_Y_1124))),43.0)) - f64(0.5)))) * f64(0.08)))));
if((shared_hit_1157!.v_kind != 9.0))(shared_b_1179 *= shared_gain_1091);
if((shared_hit_1157!.v_kind == 0.0))(shared_b_1179 -= 0.04);
let shared_s_1181:f64=(f64(shared_b_1179) + f64((f64(shared_spec_1177) * f64(0.6))));
if((shared_s_1181 > f64(shared_best_1132)))((((shared_best_1132 = shared_s_1181)) , ((shared_bx_1134 = shared_px_1144))) , ((shared_by_1136 = shared_py_1145)));
if((shared_spec_1177 > f64(0.8)))return (shared_pav_1169?$get6937(shared_C_1081,6.0):WHITE);
return $get6938(shared_C_1081,Math.max(1.0,Math.min(6.0,round((f64(1.0) + f64((f64(shared_s_1181) * f64(5.6))))))));
return NaN;}
function shared_fn1208(shared_k_1209:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):bool{return (f64(colorBits(shared_k_1209)>>colorBits(0.0)) == shared_c_1202);
return false;}
function scene_fn1240($arg0:Array<f64>|null=null):Array<f64>|null{const $bind6939:Array<f64>|null=$arg0;let scene_x_1242:f64=$bind6939![0];let scene_y_1244:f64=$bind6939![1];let scene_z_1246:f64=$bind6939![2];return [(f64((f64(scene_x_1242) * f64(cos(scene_LEAN_1234)))) - f64((f64(scene_y_1244) * f64(sin(scene_LEAN_1234))))),(f64((f64(scene_x_1242) * f64(sin(scene_LEAN_1234)))) + f64((f64(scene_y_1244) * f64(cos(scene_LEAN_1234))))),scene_z_1246];
return null;}
function scene_fn1254(scene_x_1255:f64=NaN,scene_y_1256:f64=NaN,scene_z_1257:f64=NaN):Array<f64>|null{let scene_l_1259:f64=hypot3(scene_x_1255,scene_y_1256,scene_z_1257);
return [(f64(scene_x_1255) / f64(scene_l_1259)),(f64(scene_y_1256) / f64(scene_l_1259)),(f64(scene_z_1257) / f64(scene_l_1259))];
return null;}
function scene_fn1264():Record1066{let scene_planes_1266:Array<Record1102>=[];let scene_deg_1268:f64=(f64(Math.PI) / f64(180.0));let scene_jit_1270:Array<f64>=[0.0,8.0,-(6.0),4.0,-(9.0),5.0];let scene_rr_1272:Array<f64>=[1.0,0.86,1.08,0.94,0.82,1.04];let scene_low_1274:Array<f64>=[6.5,5.5,7.0,6.0,5.0,6.8];
{let scene_k_1276:f64=0.0;for(;(scene_k_1276 < f64(6.0));scene_k_1276++){let scene_a_1278:f64=(f64(((f64((f64(scene_k_1276) * f64(60.0))) + f64($get6940(scene_jit_1270,scene_k_1276))))) * f64(scene_deg_1268));let scene_r_1280:f64=(f64(4.8) * f64($get6941(scene_rr_1272,scene_k_1276)));let scene_ct_1282:f64=atan2(13.0,scene_r_1280);let scene_cb_1284:f64=atan2($get6942(scene_low_1274,scene_k_1276),scene_r_1280);
scene_planes_1266.push($object6943([cos(scene_a_1278),0.0,sin(scene_a_1278)],scene_r_1280,6.0));
scene_planes_1266.push($object6945([(f64(sin(scene_ct_1282)) * f64(cos(scene_a_1278))),cos(scene_ct_1282),(f64(sin(scene_ct_1282)) * f64(sin(scene_a_1278)))],(f64((f64(sin(scene_ct_1282)) * f64(scene_r_1280))) + f64((f64(cos(scene_ct_1282)) * f64(scene_HALF_1230)))),7.0));
scene_planes_1266.push($object6947([(f64(sin(scene_cb_1284)) * f64(cos(scene_a_1278))),-(cos(scene_cb_1284)),(f64(sin(scene_cb_1284)) * f64(sin(scene_a_1278)))],(f64((f64(sin(scene_cb_1284)) * f64(scene_r_1280))) + f64((f64(cos(scene_cb_1284)) * f64(scene_HALF_1230)))),8.0));}}
let scene_shear_1286:Array<f64>|null=scene_unit_1248(0.7,0.62,0.34);
scene_planes_1266.push($object6949(scene_shear_1286,(f64((f64($get6950(scene_shear_1286,1.0)) * f64(7.2))) + f64((f64($get6951(scene_shear_1286,0.0)) * f64(-(0.6))))),9.0));
{const $items6953=[$tuple6956(scene_unit_1248(-(0.7),-(0.25),0.65),4.0),$tuple6957(scene_unit_1248(0.75,0.15,0.6),3.9),$tuple6958(scene_unit_1248(-(0.55),0.5,0.3),6.8)];for(let $i6954:i32=0;$i6954<$items6953.length;$i6954++){const $bind6955:Record5305=$items6953[$i6954];let scene_n_1289:Array<f64>|null=$bind6955.v0;let scene_d_1291:f64=$bind6955.v1;scene_planes_1266.push($object6959(scene_n_1289,scene_d_1291,10.0));}}
{const $items6961=scene_planes_1266;for(let $i6962:i32=0;$i6962<$items6961.length;$i6962++){let scene_q_1293:Record1102=$items6961[$i6962];(scene_q_1293.v_n = scene_roll_1236(scene_q_1293.v_n));}}
return $object6963(scene_planes_1266,8.0,(f64(scene_HALF_1230) + f64(13.0)),(f64(scene_HALF_1230) + f64(8.0)));
return changetype<Record1066>(0);}
function scene_fn1311(scene_ph_1312:f64=NaN):Record5507{return ($object6964((f64(-(scene_HOVER_1301)) - f64((f64(1.8) * f64(sin((f64(scene_ph_1312) * f64(TAU))))))),(f64(0.3) + f64((f64(0.62) * f64(sin((f64(scene_ph_1312) * f64(TAU)))))))));
return changetype<Record5507>(0);}
function scene_fn1318(scene_ph_1319:f64=NaN):f64{return (f64((f64(((f64(((f64(scene_ph_1319) * f64(2.0)))) % f64(1.0)))) * f64(1.7))) - f64(0.3));
return NaN;}
function scene_fn1327(scene_pt_1328:Array<f64>|null=null,scene_spin_1329:f64=NaN,scene_cy_1330:f64=NaN):Array<f64>{const $bind6965:Array<f64>|null=scene_roll_1236(scene_pt_1328);let scene_x_1333:f64=$bind6965![0];let scene_y_1335:f64=$bind6965![1];let scene_z_1337:f64=$bind6965![2];let scene_xr_1339:f64=(f64((f64(scene_x_1333) * f64(cos(scene_spin_1329)))) - f64((f64(scene_z_1337) * f64(sin(scene_spin_1329)))));let scene_zr_1341:f64=(f64((f64(scene_x_1333) * f64(sin(scene_spin_1329)))) + f64((f64(scene_z_1337) * f64(cos(scene_spin_1329)))));
return [scene_xr_1339,(f64(scene_cy_1330) - f64(((f64((f64(scene_y_1335) * f64(cos(scene_TILT_1232)))) - f64((f64(scene_zr_1341) * f64(sin(scene_TILT_1232))))))))];
return changetype<Array<f64>>(0);}
function scene_cracks_1220(scene_p_1349:Writer=changetype<Writer>(0),scene_C_1350:Array<f64>=changetype<Array<f64>>(0),scene_spin_1351:f64=NaN,scene_cy_1352:f64=NaN,scene_ph_1353:f64=NaN):void{let scene_s0_1355:f64=scene_climb_1314(scene_ph_1353);let scene_rim_1357:f64=f64(colorBits($get6966(scene_C_1350,0.0))>>colorBits(0.0));
{const $items6967=scene_CRACKS_1295;for(let $i6968:i32=0;$i6968<$items6967.length;$i6968++){let scene_crack_1359:Array<Array<f64>|null>=$items6967[$i6968];{let scene_i_1361:f64=1.0;for(;(scene_i_1361 < f64(scene_crack_1359.length));scene_i_1361++){const $bind6970:Array<f64>=scene_project_1321($get6969(scene_crack_1359,(f64(scene_i_1361) - f64(1.0))),scene_spin_1351,scene_cy_1352);let scene_x0_1364:f64=$bind6970[0];let scene_y0_1366:f64=$bind6970[1];const $bind6972:Array<f64>=scene_project_1321($get6971(scene_crack_1359,scene_i_1361),scene_spin_1351,scene_cy_1352);let scene_x1_1369:f64=$bind6972[0];let scene_y1_1371:f64=$bind6972[1];let scene_n_1373:f64=Math.ceil((f64(hypot((f64(scene_x1_1369) - f64(scene_x0_1364)),(f64(scene_y1_1371) - f64(scene_y0_1366)))) * f64(2.0)));
{let scene_j_1375:f64=0.0;for(;(scene_j_1375 <= f64(scene_n_1373));scene_j_1375++){let scene_u_1377:f64=(f64(scene_j_1375) / f64(scene_n_1373));let scene_x_1379:f64=(f64(scene_x0_1364) + f64((f64(((f64(scene_x1_1369) - f64(scene_x0_1364)))) * f64(scene_u_1377))));let scene_y_1381:f64=(f64(scene_y0_1366) + f64((f64(((f64(scene_y1_1371) - f64(scene_y0_1366)))) * f64(scene_u_1377))));let scene_h_1383:f64=(f64($get6973($get6974(scene_crack_1359,(f64(scene_i_1361) - f64(1.0))),1.0)) + f64((f64(((f64($get6975($get6976(scene_crack_1359,scene_i_1361),1.0)) - f64($get6977($get6978(scene_crack_1359,(f64(scene_i_1361) - f64(1.0))),1.0))))) * f64(scene_u_1377))));
let scene_c_1385:f64=f64(colorBits(scene_L_1297.get(scene_x_1379,scene_y_1381))>>colorBits(0.0));
if(($logical6979=!(truth(scene_c_1385)),$logical6979?true:(scene_c_1385 == scene_rim_1357)))continue;
let scene_b_1387:f64=(f64(0.3) + f64(exp(-((pow(((f64(((f64((f64(((f64(scene_h_1383) + f64(9.0)))) / f64(22.0))) - f64(scene_s0_1355)))) / f64(0.14))),2.0))))));
scene_p_1349.px(scene_x_1379,scene_y_1381,((scene_b_1387 > f64(0.9))?WHITE:((scene_b_1387 > f64(0.55))?$get6980(scene_C_1350,6.0):$get6981(scene_C_1350,5.0))));
if(($logical6982=((f64(scene_j_1375) % f64(4.0)) == 0.0),$logical6982?(scene_b_1387 > f64(0.5)):false))scene_p_1349.glow((f64(scene_x_1379) + f64(0.5)),(f64(scene_y_1381) + f64(0.5)),(f64(2.0) + f64((f64(3.0) * f64(scene_b_1387)))),$get6983(scene_C_1350,5.0),(f64(0.16) * f64(scene_b_1387)));}}}}}}}
function scene_splinter_1222(scene_p_1398:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_x_1400:f64=NaN,scene_y_1401:f64=NaN,$arg4:f64=NaN,scene_a_1403:f64=NaN,$arg6:bool=false):void{scene_C_1399=$arg1;scene_len_1402=$arg4;scene_far_1404=$arg6;scene_ca_1406=cos(scene_a_1403);scene_sa_1408=sin(scene_a_1403);scene_X_1410=round(scene_x_1400);scene_Y_1412=round(scene_y_1401);
scene_SL_1299.begin((f64(scene_X_1410) - f64(7.0)),(f64(scene_Y_1412) - f64(7.0)));
scene_SL_1299.fill((f64(scene_X_1410) - f64(7.0)),(f64(scene_Y_1412) - f64(7.0)),(f64(scene_X_1410) + f64(6.0)),(f64(scene_Y_1412) + f64(6.0)),scene_fn1417);
scene_SL_1299.outline($get6985(scene_C_1399,(scene_far_1404?1.0:0.0))).draw(scene_p_1398);}
function scene_fn1417(scene_px_1418:f64=NaN,scene_py_1419:f64=NaN):f64{let scene_dx_1421:f64=(f64(scene_px_1418) - f64(scene_X_1410));let scene_dy_1423:f64=(f64(scene_py_1419) - f64(scene_Y_1412));let scene_u_1425:f64=(f64((f64(scene_dx_1421) * f64(scene_ca_1406))) + f64((f64(scene_dy_1423) * f64(scene_sa_1408))));let scene_v_1427:f64=(f64((f64(-(scene_dx_1421)) * f64(scene_sa_1408))) + f64((f64(scene_dy_1423) * f64(scene_ca_1406))));
if(((f64((f64(Math.abs(scene_u_1425)) / f64(scene_len_1402))) + f64((f64(Math.abs(scene_v_1427)) / f64((((scene_u_1425 > f64(0.0))?1.7:1.1)))))) > f64(1.0)))return 0.0;
let scene_lit_1429:f64=(f64(-(((f64((f64(scene_ca_1406) * f64(0.6))) + f64((f64(scene_sa_1408) * f64(0.8))))))) * f64(Math.sign(($logical6986=scene_v_1427,truth($logical6986)?$logical6986:1.0))));
return (scene_far_1404?(((scene_v_1427 < f64(0.0))?$get6987(scene_C_1399,4.0):$get6988(scene_C_1399,3.0))):(($logical6989=(Math.abs(scene_v_1427) < f64(0.5)),$logical6989?(scene_u_1425 < f64(0.0)):false)?WHITE:(((scene_v_1427 < f64(0.0)) == (scene_lit_1429 > f64(0.0)))?$get6990(scene_C_1399,6.0):$get6991(scene_C_1399,4.0))));
return NaN;}
function scene_splinters_1224(scene_p_1437:Writer=changetype<Writer>(0),scene_C_1438:Array<f64>=changetype<Array<f64>>(0),scene_ph_1439:f64=NaN,scene_cy_1440:f64=NaN,scene_back_1441:bool=false):void{{let scene_i_1443:f64=0.0;for(;(scene_i_1443 < f64(3.0));scene_i_1443++){let scene_a_1445:f64=(f64((f64(scene_ph_1439) * f64(TAU))) + f64((f64(((f64(scene_i_1443) * f64(TAU)))) / f64(3.0))));let scene_s_1447:f64=sin(scene_a_1445);
if(((scene_s_1447 < f64(0.0)) != scene_back_1441))continue;
let scene_x_1449:f64=(f64(cos(scene_a_1445)) * f64(scene_RX_1303));let scene_y_1451:f64=(f64((f64((f64(scene_cy_1440) + f64(1.0))) + f64((f64(scene_s_1447) * f64(scene_RY_1305))))) - f64((f64(cos(scene_a_1445)) * f64(1.5))));let scene_near_1453:f64=(f64(((f64(scene_s_1447) + f64(1.0)))) / f64(2.0));
scene_splinter_1222(scene_p_1437,scene_C_1438,scene_x_1449,scene_y_1451,(f64(3.0) + f64((f64(1.6) * f64(scene_near_1453)))),(f64((f64(scene_a_1445) * f64(2.0))) + f64((f64(scene_i_1443) * f64(1.7)))),scene_back_1441);
scene_p_1437.glow(scene_x_1449,scene_y_1451,(f64(6.0) + f64((f64(3.0) * f64(scene_near_1453)))),$get6992(scene_C_1438,5.0),(f64(((scene_back_1441?0.18:0.32))) * f64(((f64(0.6) + f64((f64(0.4) * f64(scene_near_1453))))))));
if(($logical6993=!(scene_back_1441),$logical6993?(scene_s_1447 > f64(0.92)):false))shared_glint_835(scene_p_1437,(f64(scene_x_1449) - f64(1.0)),(f64(scene_y_1451) - f64(1.0)),(f64(((f64(2.5) * f64(((f64(scene_s_1447) - f64(0.92))))))) / f64(0.08)),WHITE,0.4);}}}
function scene_drawBack_1226(scene_p_1459:Writer=changetype<Writer>(0),scene_t_1460:f64=NaN,scene_o_1461:Record1515=changetype<Record1515>(0)):void{let scene_C_1463:Array<f64>=fit(scene_o_1461.v_palette,8.0);let scene_ph_1465:f64=(f64(scene_t_1460) / f64(3.2));const $bind6994:Record5507=scene_pose_1307(scene_ph_1465);let scene_y_1468:f64=$bind6994.v_y;
shared_blobShadow_833(scene_p_1459,0.0,6.0,0.75);
shared_pool_837(scene_p_1459,0.0,0.5,20.0,3.5,$get6995(scene_C_1463,4.0),0.3);
scene_p_1459.glowRing(0.0,scene_y_1468,7.0,20.0,$get6996(scene_C_1463,4.0),0.22);
scene_splinters_1224(scene_p_1459,scene_C_1463,scene_ph_1465,scene_y_1468,true);}
function scene_draw_1228(scene_p_1474:Writer=changetype<Writer>(0),scene_t_1475:f64=NaN,scene_o_1476:Record1515=changetype<Record1515>(0)):void{let scene_C_1478:Array<f64>=fit(scene_o_1476.v_palette,8.0);let scene_ph_1480:f64=(f64(scene_t_1475) / f64(3.2));const $bind6997:Record5507=scene_pose_1307(scene_ph_1480);let scene_y_1483:f64=$bind6997.v_y;let scene_spin_1485:f64=$bind6997.v_spin;let scene_s0_1487:f64=scene_climb_1314(scene_ph_1480);
shared_drawGem_839(scene_L_1297,scene_p_1474,scene_SOLID_1261,0.0,scene_y_1483,scene_spin_1485,scene_C_1478,$object6998(scene_TILT_1232,0.6));
scene_cracks_1220(scene_p_1474,scene_C_1478,scene_spin_1485,scene_y_1483,scene_ph_1480);
let scene_inside_1489:f64=exp(-((pow(((f64(((f64(scene_s0_1487) - f64(0.45)))) / f64(0.45))),2.0))));
scene_p_1474.glow(0.0,scene_y_1483,10.0,$get6999(scene_C_1478,5.0),(f64(0.2) * f64(scene_inside_1489)));
scene_splinters_1224(scene_p_1474,scene_C_1478,scene_ph_1480,scene_y_1483,false);
const $bind7000:Array<f64>=scene_project_1321([1.8,8.4,0.9],scene_spin_1485,scene_y_1483);let scene_fx_1492:f64=$bind7000[0];let scene_fy_1494:f64=$bind7000[1];let scene_out_1496:f64=clamp((f64(1.0) - f64((f64(Math.abs((f64(scene_s0_1487) - f64(1.05)))) / f64(0.18)))));
if((scene_out_1496 > f64(0.0)))(shared_glint_835(scene_p_1474,scene_fx_1492,scene_fy_1494,(f64(3.5) * f64(scene_out_1496)),WHITE,(f64(0.55) * f64(scene_out_1496))) , scene_p_1474.glow(scene_fx_1492,scene_fy_1494,12.0,$get7001(scene_C_1478,5.0),(f64(0.4) * f64(scene_out_1496))));
let scene_P2_1498:f64=(f64(3.2) / f64(2.0));let scene_burst_1500:f64=(f64(((f64(((f64(1.05) + f64(0.3)))) / f64(1.7)))) * f64(scene_P2_1498));
{let scene_i_1502:f64=0.0;for(;(scene_i_1502 < f64(7.0));scene_i_1502++){let scene_born_1504:f64=(f64(scene_burst_1500) + f64((f64(rand(scene_i_1502,scene_o_1476.v_seed,1.0)) * f64(0.12))));let scene_at_1506:f64=(f64(((f64(((f64(((f64(scene_t_1475) - f64(scene_born_1504)))) % f64(scene_P2_1498)))) + f64(scene_P2_1498)))) % f64(scene_P2_1498));let scene_life_1508:f64=(f64(0.6) + f64((f64(rand(scene_i_1502,scene_o_1476.v_seed,2.0)) * f64(0.45))));
if((scene_at_1506 > f64(scene_life_1508)))continue;
let scene_k_1510:f64=(f64(1.0) - f64((f64(scene_at_1506) / f64(scene_life_1508))));let scene_x_1512:f64=(f64((f64(scene_fx_1492) + f64((f64(((f64(rand(scene_i_1502,scene_o_1476.v_seed,3.0)) - f64(0.5)))) * f64(4.0))))) + f64((f64((f64(sin((f64((f64(scene_at_1506) * f64(5.0))) + f64(scene_i_1502)))) * f64(2.0))) * f64(((f64(scene_at_1506) / f64(scene_life_1508)))))));let scene_yy_1514:f64=(f64(scene_fy_1494) - f64((f64(scene_at_1506) * f64(((f64(14.0) + f64((f64(rand(scene_i_1502,scene_o_1476.v_seed,4.0)) * f64(14.0)))))))));
scene_p_1474.px(scene_x_1512,scene_yy_1514,((scene_k_1510 > f64(0.6))?WHITE:((scene_k_1510 > f64(0.3))?$get7002(scene_C_1478,6.0):$get7003(scene_C_1478,5.0))));
scene_p_1474.glow((f64(scene_x_1512) + f64(0.5)),(f64(scene_yy_1514) + f64(0.5)),3.0,$get7004(scene_C_1478,5.0),(f64(0.35) * f64(scene_k_1510)));}}}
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
let support_PF_612:Record2079=$object7005(1.0,2.0,4.0);
let support_B_614:Record2091=$object7006(0.0,1.0,2.0);
let shared_INK_986:f64=hex(-15464437.0);
let scene_HALF_1230:f64=6.0;let scene_TILT_1232:f64=0.18;let scene_LEAN_1234:f64=0.2;
let scene_roll_1236:((a0:Array<f64>|null)=>Array<f64>|null)=scene_fn1240;
let scene_unit_1248:((a0:f64,a1:f64,a2:f64)=>Array<f64>|null)=scene_fn1254;
let scene_SOLID_1261:Record1066=(scene_fn1264)();
let scene_CRACKS_1295:Array<Array<Array<f64>|null>>=[[[0.5,-(9.0),0.3],[-(0.8),-(5.0),0.5],[0.6,-(1.0),0.2],[-(0.4),3.0,0.6],[1.4,6.5,0.4],[2.2,8.5,0.6]],[[0.6,-(1.0),0.2],[2.4,1.5,1.0],[3.4,4.2,1.2]],[[-(0.4),3.0,0.6],[-(2.0),6.5,0.4],[-(2.6),10.5,0.2],[-(2.4),14.5,0.1]],[[-(0.8),-(5.0),0.5],[-(2.8),-(3.0),0.8]]];
let scene_L_1297:Record5010=new Record5010(32.0,52.0);let scene_SL_1299:Record5010=new Record5010(16.0,16.0);let scene_HOVER_1301:f64=27.0;let scene_RX_1303:f64=15.0;let scene_RY_1305:f64=3.8;
let scene_pose_1307:((a0:f64)=>Record5507)=scene_fn1311;
let scene_climb_1314:((a0:f64)=>f64)=scene_fn1318;
let scene_project_1321:((a0:Array<f64>|null,a1:f64,a2:f64)=>Array<f64>)=scene_fn1327;
function $array6815(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6816():Record470{const r=new Record470();return r;}
function $get6818(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6819(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6821(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6825(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push6826(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6827():Record511{const r=new Record511();return r;}
function $get6829(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6831(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object6833(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6836(a0:f64):Record2002{const r=new Record2002();r.v_length=a0;return r;}
function $from6838(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6840(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6841(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6842(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6844(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6845(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6846(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6847(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6848(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6849():Record2922{const r=new Record2922();return r;}
function $array6850(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6857(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6859(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6865():Record1071{const r=new Record1071();return r;}
function $array6867(a:Array<Record1102>,cb:((a0:Record1102,a1:f64,a2:Array<Record1102>)=>Record4184|null)):Array<Record4184|null>{const out=new Array<Record4184|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get6868(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6869(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6870(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6871(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6872(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6873(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6883(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>bool)):f64{for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))return f64(i);return -1.0;}
function $get6884(a:Array<Record4184|null>,i:f64):Record4184|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6886(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6887(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6892(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6893(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6894(a0:f64,a1:f64,a2:f64):Record5023{const r=new Record5023();r.v_x=a0;r.v_y=a1;r.v_k=a2;return r;}
function $get6896(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6897(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6898(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6899(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6900(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6895(a0:Array<f64>,a1:f64,a2:f64):Record4184|null{const r=new Record4184();r.v_n=a0;r.v_d=a1;r.v_kind=a2;return r;}
function $get6903(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6904(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6905(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6906(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6907(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6908(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6909(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6910(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6911(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6912(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6913(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6914(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6920(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6921(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6922(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6923(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6924(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6925(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6926(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6927(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6928(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6929(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6930(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6931(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6932(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6933(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6934(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6935(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6936(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6937(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6938(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6940(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6941(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6942(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6943(a0:Array<f64>|null,a1:f64,a2:f64):Record1102{const r=new Record1102();r.v_n=a0;r.v_d=a1;r.v_kind=a2;return r;}
function $object6945(a0:Array<f64>|null,a1:f64,a2:f64):Record1102{const r=new Record1102();r.v_n=a0;r.v_d=a1;r.v_kind=a2;return r;}
function $object6947(a0:Array<f64>|null,a1:f64,a2:f64):Record1102{const r=new Record1102();r.v_n=a0;r.v_d=a1;r.v_kind=a2;return r;}
function $get6950(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6951(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6949(a0:Array<f64>|null,a1:f64,a2:f64):Record1102{const r=new Record1102();r.v_n=a0;r.v_d=a1;r.v_kind=a2;return r;}
function $tuple6956(a0:Array<f64>|null,a1:f64):Record5305{const r=new Record5305();r.v0=a0;r.v1=a1;return r;}
function $tuple6957(a0:Array<f64>|null,a1:f64):Record5305{const r=new Record5305();r.v0=a0;r.v1=a1;return r;}
function $tuple6958(a0:Array<f64>|null,a1:f64):Record5305{const r=new Record5305();r.v0=a0;r.v1=a1;return r;}
function $object6959(a0:Array<f64>|null,a1:f64,a2:f64):Record1102{const r=new Record1102();r.v_n=a0;r.v_d=a1;r.v_kind=a2;return r;}
function $object6963(a0:Array<Record1102>,a1:f64,a2:f64,a3:f64):Record1066{const r=new Record1066();r.v_planes=a0;r.v_r=a1;r.v_top=a2;r.v_bottom=a3;return r;}
function $object6964(a0:f64,a1:f64):Record5507{const r=new Record5507();r.v_y=a0;r.v_spin=a1;return r;}
function $get6966(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6969(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6971(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6973(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6974(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6975(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6976(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6977(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6978(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6980(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6981(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6983(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6984(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6985(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6987(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6988(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6990(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6991(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6992(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6995(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6996(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6998(a0:f64,a1:f64):Record1071{const r=new Record1071();r.v_tilt=a0;r.v_gain=a1;return r;}
function $get6999(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7001(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7002(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7003(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7004(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7005(a0:f64,a1:f64,a2:f64):Record2079{const r=new Record2079();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object7006(a0:f64,a1:f64,a2:f64):Record2091{const r=new Record2091();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $get7010(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7011(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7012(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7014(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7017(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7020(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7025(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7028(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7032(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7036(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7039(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7040(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7041(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7042(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7043(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7045(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7046(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7047(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7050(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7052(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2136|null,a12:f64,a13:f64):Record2136|null{const r=new Record2136();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get7054(a:Array<Record2136|null>,i:f64):Record2136|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array7061(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7063(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7064(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7065(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7066(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7067(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7068():Record2101{const r=new Record2101();return r;}

export function drawNative(time:f64):void{const o=new Record1515();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_1226(canvas,time%3.2,o);scene_draw_1228(canvas,time%3.2,o);}
