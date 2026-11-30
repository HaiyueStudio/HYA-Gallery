// Native port of pickups/gem-spin; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1788{v_length:f64=NaN;}
class Record2708{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1031{v_r:f64=NaN;v_crown:f64=NaN;v_table:f64=NaN;v_pavilion:f64=NaN;v_girdle:f64=NaN;v_n:f64=NaN;}
class Record1101{v_n:Array<f64>=changetype<Array<f64>>(0);v_d:f64=NaN;v_kind:f64=NaN;}
class Record1065{v_planes:Array<Record1101>=changetype<Array<Record1101>>(0);v_r:f64=NaN;v_top:f64=NaN;v_bottom:f64=NaN;}
class Record4947{v_f:ScratchFrame=changetype<ScratchFrame>(0);v_q:f64=NaN;v_tmp:Uint32Array=changetype<Uint32Array>(0);constructor(shared_w_848:f64=64.0,shared_h_849:f64=64.0){(this.v_f = createFrame(shared_w_848,shared_h_849));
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
return (($logical5833=($logical5832=($logical5831=(shared_i_873 < f64(0.0)),$logical5831?true:(shared_j_875 < f64(0.0))),$logical5832?true:(shared_i_873 >= f64(shared_f_871.w))),$logical5833?true:(shared_j_875 >= f64(shared_f_871.h)))?-(1.0):(f64((f64(shared_j_875) * f64(shared_f_871.w))) + f64(shared_i_873)));
return NaN;}
get(shared_x_883:f64=NaN,shared_y_884:f64=NaN):f64{let shared_i_886:f64=this.idx(shared_x_883,shared_y_884);
return ((shared_i_886 < f64(0.0))?0.0:$get5834(this.v_f.color,shared_i_886));
return NaN;}
set(shared_x_895:f64=NaN,shared_y_896:f64=NaN,shared_c_897:f64=NaN):void{let shared_i_899:f64=this.idx(shared_x_895,shared_y_896);
if((shared_i_899 >= f64(0.0)))this.v_f.color[i32(shared_i_899)]=colorBits(shared_c_897);}
fill(shared_x0_910:f64=NaN,shared_y0_911:f64=NaN,shared_x1_912:f64=NaN,shared_y1_913:f64=NaN,shared_fn_914:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0)):void{{let shared_y_916:f64=Math.floor(shared_y0_911);for(;(shared_y_916 <= f64(shared_y1_913));shared_y_916++){let shared_x_918:f64=Math.floor(shared_x0_910);for(;(shared_x_918 <= f64(shared_x1_912));shared_x_918++){let shared_c_920:f64=shared_fn_914((f64(shared_x_918) + f64(0.5)),(f64(shared_y_916) + f64(0.5)));
if(truth(shared_c_920))this.set(shared_x_918,shared_y_916,shared_c_920);}}}}
outline(shared_c_928:f64=NaN,shared_corners_929:bool=false):Record4947{let shared_f_931:ScratchFrame=this.v_f;let shared_C_933:Uint32Array=shared_f_931.color;let shared_T_935:Uint32Array=this.v_tmp;let shared_w_937:f64=shared_f_931.w;let shared_h_939:f64=shared_f_931.h;
shared_T_935.fill(colorBits(0.0));
{let shared_j_941:f64=0.0;for(;(shared_j_941 < f64(shared_h_939));shared_j_941++){let shared_i_943:f64=0.0;for(;(shared_i_943 < f64(shared_w_937));shared_i_943++){let shared_k_945:f64=(f64((f64(shared_j_941) * f64(shared_w_937))) + f64(shared_i_943));
if(truth($get5835(shared_C_933,shared_k_945)))continue;
let shared_n_947:f64=($logical5846=($logical5843=($logical5840=(($logical5837=(shared_i_943 > f64(0.0)),$logical5837?$get5836(shared_C_933,(f64(shared_k_945) - f64(1.0))):0.0)),truth($logical5840)?$logical5840:(($logical5839=(shared_i_943 < f64((f64(shared_w_937) - f64(1.0)))),$logical5839?$get5838(shared_C_933,(f64(shared_k_945) + f64(1.0))):0.0))),truth($logical5843)?$logical5843:(($logical5842=(shared_j_941 > f64(0.0)),$logical5842?$get5841(shared_C_933,(f64(shared_k_945) - f64(shared_w_937))):0.0))),truth($logical5846)?$logical5846:(($logical5845=(shared_j_941 < f64((f64(shared_h_939) - f64(1.0)))),$logical5845?$get5844(shared_C_933,(f64(shared_k_945) + f64(shared_w_937))):0.0)));
if(($logical5847=!(truth(shared_n_947)),$logical5847?shared_corners_929:false))(shared_n_947 = ($logical5862=($logical5858=($logical5854=(($logical5850=($logical5848=(shared_i_943 > f64(0.0)),$logical5848?(shared_j_941 > f64(0.0)):false),$logical5850?$get5849(shared_C_933,(f64((f64(shared_k_945) - f64(shared_w_937))) - f64(1.0))):0.0)),truth($logical5854)?$logical5854:(($logical5853=($logical5851=(shared_i_943 < f64((f64(shared_w_937) - f64(1.0)))),$logical5851?(shared_j_941 > f64(0.0)):false),$logical5853?$get5852(shared_C_933,(f64((f64(shared_k_945) - f64(shared_w_937))) + f64(1.0))):0.0))),truth($logical5858)?$logical5858:(($logical5857=($logical5855=(shared_i_943 > f64(0.0)),$logical5855?(shared_j_941 < f64((f64(shared_h_939) - f64(1.0)))):false),$logical5857?$get5856(shared_C_933,(f64((f64(shared_k_945) + f64(shared_w_937))) - f64(1.0))):0.0))),truth($logical5862)?$logical5862:(($logical5861=($logical5859=(shared_i_943 < f64((f64(shared_w_937) - f64(1.0)))),$logical5859?(shared_j_941 < f64((f64(shared_h_939) - f64(1.0)))):false),$logical5861?$get5860(shared_C_933,(f64((f64(shared_k_945) + f64(shared_w_937))) + f64(1.0))):0.0))));
if(truth(shared_n_947))shared_T_935[i32(shared_k_945)]=colorBits(shared_c_928);}}}
{let shared_k_949:f64=0.0;for(;(shared_k_949 < f64((f64(shared_w_937) * f64(shared_h_939))));shared_k_949++)if(truth($get5863(shared_T_935,shared_k_949)))shared_C_933[i32(shared_k_949)]=colorBits($get5864(shared_T_935,shared_k_949));}
return this;
return changetype<Record4947>(0);}
map(shared_fn_956:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0)):Record4947{let shared_f_958:ScratchFrame=this.v_f;let shared_C_960:Uint32Array=shared_f_958.color;
{let shared_k_962:f64=0.0;for(;(shared_k_962 < f64(shared_C_960.length));shared_k_962++)if(truth($get5865(shared_C_960,shared_k_962)))shared_C_960[i32(shared_k_962)]=colorBits(($logical5868=shared_fn_956((f64(((f64(shared_k_962) % f64(shared_f_958.w)))) + f64(shared_f_958.ox)),(f64(Math.floor((f64(shared_k_962) / f64(shared_f_958.w)))) + f64(shared_f_958.oy)),$get5866(shared_C_960,shared_k_962)),truth($logical5868)?$logical5868:$get5867(shared_C_960,shared_k_962)));}
return this;
return changetype<Record4947>(0);}
draw(shared_p_972:Writer=changetype<Writer>(0),shared_dx_973:f64=0.0,shared_dy_974:f64=0.0,shared_a_975:f64=1.0,shared_clip_976:Array<f64>|null=null):Record4947{let shared_f_978:ScratchFrame=this.v_f;let shared_C_980:Uint32Array=shared_f_978.color;
{let shared_k_982:f64=0.0;for(;(shared_k_982 < f64(shared_C_980.length));shared_k_982++){if(!(truth($get5869(shared_C_980,shared_k_982))))continue;
let shared_x_984:f64=(f64((f64(((f64(shared_k_982) % f64(shared_f_978.w)))) + f64(shared_f_978.ox))) + f64(shared_dx_973));
if(($logical5873=shared_clip_976,(changetype<usize>($logical5873)!=0)?(($logical5872=(shared_x_984 < f64($get5870(shared_clip_976,0.0))),$logical5872?true:(shared_x_984 >= f64($get5871(shared_clip_976,1.0))))):false))continue;
shared_p_972.dot(shared_x_984,(f64((f64(Math.floor((f64(shared_k_982) / f64(shared_f_978.w)))) + f64(shared_f_978.oy))) + f64(shared_dy_974)),$get5874(shared_C_980,shared_k_982),shared_a_975);}}
return this;
return changetype<Record4947>(0);}}
class Record1070{v_tilt:f64=NaN;v_white:bool=false;has_v_white:bool=false;v_a:f64=NaN;v_edges:bool=false;has_v_edges:bool=false;v_gain:f64=NaN;}
class Record4121{v_n:Array<f64>=changetype<Array<f64>>(0);v_d:f64=NaN;v_kind:f64=NaN;}
class Record4960{v_x:f64=NaN;v_y:f64=NaN;v_k:f64=NaN;}
class Record4999{v_y:f64=NaN;v_spin:f64=NaN;}
class Record1301{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1922|null>=changetype<Array<Record1922|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1887=$object5892()){(this.v_list = []);
(this.v_ground = ($nullish5893=support_opts_622.v_ground,($nullish5893==null?(support_fn625):$nullish5893)));}
add(support_b_632:Record1922|null=null):void{let support_life_634:f64=($nullish5875=support_b_632!.v_life,(isNaN($nullish5875)?1.0:$nullish5875));
this.v_list.push($object5876(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1922|null=$get5878(this.v_list,support_i_646);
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
if(($logical5880=($logical5879=(support_b_648!.v_g <= f64(0.0)),$logical5879?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5880?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5881=(support_b_648!.v_bounce > f64(0.0)),$logical5881?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5882=this.v_list;for(let $i5883:i32=0;$i5883<$items5882.length;$i5883++){let support_b_660:Record1922|null=$items5882[$i5883];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5885(((($nullish5886=support_b_660!.v_ramp,($nullish5886==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5886))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5887(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5888(support_R_670,(f64(support_n_672) - f64(1.0))):$get5889(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5890(support_R_670,(f64(support_n_672) - f64(3.0))):$get5891(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1865{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1877{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1922{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1887{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5681:bool=false;
let $logical5690:f64=NaN;
let $logical5691:f64=NaN;
let $logical5710:bool=false;
let $nullish5718:f64=NaN;
let $nullish5719:f64=NaN;
let $logical5720:bool=false;
let $logical5721:bool=false;
let $logical5722:bool=false;
let $logical5723:bool=false;
let $logical5725:bool=false;
let $logical5727:bool=false;
let $logical5728:bool=false;
let $logical5729:bool=false;
let $logical5730:bool=false;
let $logical5750:bool=false;
let $logical5756:bool=false;
let $logical5757:bool=false;
let $logical5758:bool=false;
let $logical5791:bool=false;
let $logical5794:bool=false;
let $logical5795:bool=false;
let $logical5831:bool=false;
let $logical5832:bool=false;
let $logical5833:bool=false;
let $logical5837:bool=false;
let $logical5839:bool=false;
let $logical5840:f64=NaN;
let $logical5842:bool=false;
let $logical5843:f64=NaN;
let $logical5845:bool=false;
let $logical5846:f64=NaN;
let $logical5847:bool=false;
let $logical5848:bool=false;
let $logical5850:bool=false;
let $logical5851:bool=false;
let $logical5853:bool=false;
let $logical5854:f64=NaN;
let $logical5855:bool=false;
let $logical5857:bool=false;
let $logical5858:f64=NaN;
let $logical5859:bool=false;
let $logical5861:bool=false;
let $logical5862:f64=NaN;
let $logical5868:f64=NaN;
let $logical5872:bool=false;
let $logical5873:Array<f64>|null=null;
let $nullish5875:f64=NaN;
let $logical5879:bool=false;
let $logical5880:bool=false;
let $logical5881:bool=false;
let $nullish5884:Array<f64>=changetype<Array<f64>>(0);
let $nullish5886:Array<f64>=changetype<Array<f64>>(0);
let $nullish5893:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let shared_c_1201:f64=NaN;
let shared_ids_1137:Map<f64,f64>=changetype<Map<f64,f64>>(0);
let shared_by_1135:f64=NaN;
let shared_bx_1133:f64=NaN;
let shared_best_1131:f64=NaN;
let shared_Y_1123:f64=NaN;
let shared_X_1121:f64=NaN;
let shared_H_1119:Array<f64>=changetype<Array<f64>>(0);
let shared_D_1113:Array<f64>=changetype<Array<f64>>(0);
let shared_Lz_1111:f64=NaN;
let shared_Ly_1109:f64=NaN;
let shared_Lx_1107:f64=NaN;
let shared_P_1100:Array<Record4121|null>=changetype<Array<Record4121|null>>(0);
let shared_st_1098:f64=NaN;
let shared_ct_1096:f64=NaN;
let shared_sn_1094:f64=NaN;
let shared_cs_1092:f64=NaN;
let shared_gain_1090:f64=NaN;
let shared_white_1084:bool=false;
let shared_C_1080:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5681=(numbers_t_412 <= f64(numbers_t0_413)),$logical5681?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5682((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5683()):Array<Array<f64>|null>{const $bind5684:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5684.v_jag)?0.22:$bind5684.v_jag);let shape_depth_482:f64=(isNaN($bind5684.v_depth)?5.0:$bind5684.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5685(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5687:Array<f64>|null=$get5686(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5687![0];let shape_ay_495:f64=$bind5687![1];const $bind5689:Array<f64>|null=$get5688(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5689![0];let shape_by_500:f64=$bind5689![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5693(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5690=shape_L_506,truth($logical5690)?$logical5690:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5691=shape_L_506,truth($logical5691)?$logical5691:1.0)))))) * f64(shape_off_508))))],$get5692(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5694()):Array<Array<Array<f64>|null>>{const $bind5695:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5695.v_count)?3.0:$bind5695.v_count);let shape_len_520:f64=(isNaN($bind5695.v_len)?20.0:$bind5695.v_len);let shape_jag_522:f64=(isNaN($bind5695.v_jag)?0.3:$bind5695.v_jag);let shape_spread_524:f64=(isNaN($bind5695.v_spread)?0.9:$bind5695.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5697:Array<f64>|null=$get5696(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5697![0];let shape_y_535:f64=$bind5697![1];const $bind5699:Array<f64>|null=$get5698(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5699![0];let shape_py_540:f64=$bind5699![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5700(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5705(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5707((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5708(support_R_704,(f64(support_n_706) - f64(2.0))):$get5709(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5710=(support_r_736 <= f64(0.0)),$logical5710?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5711((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5712(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5713(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5714(support_R_747,(f64(support_n_749) - f64(3.0))):$get5715(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2708=$object5716()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5717((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5718=support_opts_783.v_a,(isNaN($nullish5718)?1.0:$nullish5718));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5719=support_opts_783.v_glint,(isNaN($nullish5719)?-(1.0):$nullish5719));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5723=($logical5721=($logical5720=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5720?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5721?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5723?true:(($logical5722=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5722?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5724(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5725=(support_glint_802 >= f64(0.0)),$logical5725?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5726(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5728=($logical5727=(support_u_813 >= f64(0.0)),$logical5727?(support_u_813 <= f64(1.0)):false),$logical5728?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_blobShadow_833(shared_p_994:Writer=changetype<Writer>(0),shared_x_995:f64=NaN,shared_rx_996:f64=NaN,shared_k_997:f64=1.0,shared_y_998:f64=0.0):void{if(($logical5729=(shared_rx_996 < f64(0.8)),$logical5729?true:(shared_k_997 <= f64(0.0))))return;
{let shared_i_1000:f64=Math.floor((f64(shared_x_995) - f64(shared_rx_996)));for(;(shared_i_1000 <= f64(Math.ceil((f64(shared_x_995) + f64(shared_rx_996)))));shared_i_1000++){let shared_u_1002:f64=(f64(Math.abs((f64((f64(shared_i_1000) + f64(0.5))) - f64(shared_x_995)))) / f64(shared_rx_996));
if((shared_u_1002 > f64(1.0)))continue;
let shared_a_1004:f64=(f64(shared_k_997) * f64(((f64(1.0) - f64((f64(shared_u_1002) * f64(shared_u_1002)))))));
shared_p_994.dot(shared_i_1000,shared_y_998,shared_INK_986,(f64(shared_a_1004) * f64(1.1)));
if((shared_u_1002 < f64(0.6)))shared_p_994.dot(shared_i_1000,(f64(shared_y_998) + f64(1.0)),shared_INK_986,(f64(shared_a_1004) * f64(0.6)));}}}
function shared_glint_835(shared_p_1014:Writer=changetype<Writer>(0),shared_x_1015:f64=NaN,shared_y_1016:f64=NaN,shared_arm_1017:f64=NaN,shared_c_1018:f64=NaN,shared_k_1019:f64=0.4,shared_tip_1020:f64=scale(shared_c_1018,0.8)):void{let shared_n_1022:f64=round(shared_arm_1017);let shared_X_1024:f64=Math.floor(shared_x_1015);let shared_Y_1026:f64=Math.floor(shared_y_1016);
if((shared_n_1022 < f64(0.0)))return;
{let shared_d_1028:f64=1.0;for(;(shared_d_1028 <= f64(shared_n_1022));shared_d_1028++){let shared_cc_1030:f64=(($logical5730=(shared_d_1028 == shared_n_1022),$logical5730?(shared_n_1022 > f64(1.0)):false)?shared_tip_1020:shared_c_1018);
(((shared_p_1014.px((f64(shared_X_1024) + f64(shared_d_1028)),shared_Y_1026,shared_cc_1030) , shared_p_1014.px((f64(shared_X_1024) - f64(shared_d_1028)),shared_Y_1026,shared_cc_1030)) , shared_p_1014.px(shared_X_1024,(f64(shared_Y_1026) + f64(shared_d_1028)),shared_cc_1030)) , shared_p_1014.px(shared_X_1024,(f64(shared_Y_1026) - f64(shared_d_1028)),shared_cc_1030));}}
shared_p_1014.px(shared_X_1024,shared_Y_1026,((shared_n_1022 > f64(0.0))?WHITE:shared_c_1018));
shared_p_1014.glow((f64(shared_X_1024) + f64(0.5)),(f64(shared_Y_1026) + f64(0.5)),(f64(3.0) + f64((f64(shared_n_1022) * f64(2.5)))),shared_c_1018,shared_k_1019);}
function shared_brilliant_837($arg0:Record1031=$object5731()):Record1065{const $bind5732:Record1031=$arg0;let shared_r_1036:f64=(isNaN($bind5732.v_r)?7.5:$bind5732.v_r);let shared_crown_1038:f64=(isNaN($bind5732.v_crown)?3.6:$bind5732.v_crown);let shared_table_1040:f64=(isNaN($bind5732.v_table)?0.52:$bind5732.v_table);let shared_pavilion_1042:f64=(isNaN($bind5732.v_pavilion)?8.0:$bind5732.v_pavilion);let shared_girdle_1044:f64=(isNaN($bind5732.v_girdle)?0.8:$bind5732.v_girdle);let shared_n_1046:f64=(isNaN($bind5732.v_n)?8.0:$bind5732.v_n);let shared_planes_1048:Array<Record1101>=[$object5733([0.0,1.0,0.0],(f64(shared_crown_1038) + f64((f64(shared_girdle_1044) / f64(2.0)))),0.0)];
let shared_cs_1050:f64=atan2(shared_crown_1038,(f64(shared_r_1036) * f64(((f64(1.0) - f64(shared_table_1040))))));let shared_ps_1052:f64=atan2(shared_pavilion_1042,shared_r_1036);
{let shared_i_1054:f64=0.0;for(;(shared_i_1054 < f64((f64(shared_n_1046) * f64(2.0))));shared_i_1054++){let shared_a_1056:f64=(f64(((f64(shared_i_1054) * f64(Math.PI)))) / f64(shared_n_1046));let shared_half_1058:f64=(f64(shared_i_1054) % f64(2.0));
let shared_c_1060:f64=(truth(shared_half_1058)?Math.min(1.45,(f64(shared_cs_1050) + f64(0.22))):shared_cs_1050);let shared_pv_1062:f64=(truth(shared_half_1058)?(f64(shared_ps_1052) - f64(0.1)):shared_ps_1052);
shared_planes_1048.push($object5734([(f64(sin(shared_c_1060)) * f64(cos(shared_a_1056))),cos(shared_c_1060),(f64(sin(shared_c_1060)) * f64(sin(shared_a_1056)))],(f64((f64((f64(shared_r_1036) * f64(sin(shared_c_1060)))) * f64(((truth(shared_half_1058)?1.012:1.0))))) + f64((f64(((f64(shared_girdle_1044) / f64(2.0)))) * f64(cos(shared_c_1060))))),(truth(shared_half_1058)?2.0:1.0)));
shared_planes_1048.push($object5736([cos(shared_a_1056),0.0,sin(shared_a_1056)],(f64(shared_r_1036) * f64(((truth(shared_half_1058)?1.0:1.0)))),3.0));
shared_planes_1048.push($object5738([(f64(sin(shared_pv_1062)) * f64(cos(shared_a_1056))),-(cos(shared_pv_1062)),(f64(sin(shared_pv_1062)) * f64(sin(shared_a_1056)))],(f64((f64((f64(shared_r_1036) * f64(sin(shared_pv_1062)))) * f64(((truth(shared_half_1058)?1.03:1.0))))) + f64((f64(((f64(shared_girdle_1044) / f64(2.0)))) * f64(cos(shared_pv_1062))))),(truth(shared_half_1058)?5.0:4.0)));}}
return $object5740(shared_planes_1048,shared_r_1036,(f64(shared_crown_1038) + f64((f64(shared_girdle_1044) / f64(2.0)))),(f64(shared_pavilion_1042) + f64((f64(shared_girdle_1044) / f64(2.0)))));
return changetype<Record1065>(0);}
function shared_drawGem_839(shared_L_1074:Record4947=changetype<Record4947>(0),shared_p_1075:Writer=changetype<Writer>(0),shared_g_1076:Record1065=changetype<Record1065>(0),shared_x_1077:f64=NaN,shared_y_1078:f64=NaN,shared_spin_1079:f64=NaN,$arg6:Array<f64>=changetype<Array<f64>>(0),$arg7:Record1070=$object5741()):Record4960{shared_C_1080=$arg6;const $bind5742:Record1070=$arg7;let shared_tilt_1082:f64=(isNaN($bind5742.v_tilt)?0.32:$bind5742.v_tilt);shared_white_1084=($bind5742.has_v_white?$bind5742.v_white:false);let shared_a_1086:f64=(isNaN($bind5742.v_a)?1.0:$bind5742.v_a);let shared_edges_1088:bool=($bind5742.has_v_edges?$bind5742.v_edges:true);shared_gain_1090=(isNaN($bind5742.v_gain)?1.0:$bind5742.v_gain);shared_cs_1092=cos(shared_spin_1079);shared_sn_1094=sin(shared_spin_1079);shared_ct_1096=cos(shared_tilt_1082);shared_st_1098=sin(shared_tilt_1082);
shared_P_1100=$array5743((shared_g_1076.v_planes)!,shared_fn1104);
shared_Lx_1107=-(0.55);shared_Ly_1109=0.72;shared_Lz_1111=0.42;shared_D_1113=[0.0,-(shared_st_1098),-(shared_ct_1096)];let shared_V_1115:Array<f64>=[0.0,shared_st_1098,shared_ct_1096];
let shared_Hl_1117:f64=hypot3((f64(shared_Lx_1107) + f64($get5744(shared_V_1115,0.0))),(f64(shared_Ly_1109) + f64($get5745(shared_V_1115,1.0))),(f64(shared_Lz_1111) + f64($get5746(shared_V_1115,2.0))));shared_H_1119=[(f64(((f64(shared_Lx_1107) + f64($get5747(shared_V_1115,0.0))))) / f64(shared_Hl_1117)),(f64(((f64(shared_Ly_1109) + f64($get5748(shared_V_1115,1.0))))) / f64(shared_Hl_1117)),(f64(((f64(shared_Lz_1111) + f64($get5749(shared_V_1115,2.0))))) / f64(shared_Hl_1117))];
shared_X_1121=round(shared_x_1077);shared_Y_1123=round(shared_y_1078);let shared_R_1125:f64=(f64(Math.ceil(shared_g_1076.v_r)) + f64(2.0));let shared_top_1127:f64=Math.ceil((f64(shared_g_1076.v_top) + f64(2.0)));let shared_bot_1129:f64=Math.ceil((f64(shared_g_1076.v_bottom) + f64(2.0)));
shared_best_1131=-(1.0);shared_bx_1133=shared_X_1121;shared_by_1135=shared_Y_1123;
shared_ids_1137=new Map<f64,f64>();
shared_L_1074.begin((f64(shared_X_1121) - f64(shared_R_1125)),(f64(shared_Y_1123) - f64(shared_top_1127)));
shared_L_1074.fill((f64(shared_X_1121) - f64(shared_R_1125)),(f64(shared_Y_1123) - f64(shared_top_1127)),(f64(shared_X_1121) + f64(shared_R_1125)),(f64(shared_Y_1123) + f64(shared_bot_1129)),shared_fn1142);
if(($logical5750=!(shared_white_1084),$logical5750?shared_edges_1088:false)){let shared_out_1182:Array<Array<f64>>=[];
{const $map5751=shared_ids_1137, $keys5752=$map5751.keys();for(let $i5753:i32=0;$i5753<$keys5752.length;$i5753++){const $bind5755:Array<f64>=[$keys5752[$i5753],$map5751.get($keys5752[$i5753])];let shared_key_1185:f64=$bind5755[0];let shared_id_1187:f64=$bind5755[1];{let shared_kx_1189:f64=Math.floor((f64(shared_key_1185) / f64(1000.0)));let shared_ky_1191:f64=(f64(shared_key_1185) - f64((f64(shared_kx_1189) * f64(1000.0))));let shared_x_1193:f64=(f64(shared_kx_1189) - f64(500.0));let shared_y_1195:f64=(f64(shared_ky_1191) - f64(500.0));let shared_r_1197:f64=(shared_ids_1137.has((f64(shared_key_1185) + f64(1000.0)))?shared_ids_1137.get((f64(shared_key_1185) + f64(1000.0))):NaN);let shared_d_1199:f64=(shared_ids_1137.has((f64(shared_key_1185) + f64(1.0)))?shared_ids_1137.get((f64(shared_key_1185) + f64(1.0))):NaN);
if(($logical5758=(($logical5756=!isNaN(shared_r_1197),$logical5756?(shared_r_1197 != shared_id_1187):false)),$logical5758?true:(($logical5757=!isNaN(shared_d_1199),$logical5757?(shared_d_1199 != shared_id_1187):false)))){shared_c_1201=f64(colorBits(shared_L_1074.get(shared_x_1193,shared_y_1195))>>colorBits(0.0));let shared_i_1203:f64=$array5759((shared_C_1080)!,shared_fn1207);let shared_pav_1210:bool=[4.0,5.0,8.0].includes($get5760(shared_P_1100,shared_id_1187)!.v_kind);
if((shared_i_1203 > f64(0.0)))shared_out_1182.push([shared_x_1193,shared_y_1195,(shared_pav_1210?$get5762(shared_C_1080,Math.max(1.0,(f64(shared_i_1203) - f64(1.0)))):$get5763(shared_C_1080,Math.min(7.0,(f64(shared_i_1203) + f64(1.0)))))]);}}}}
{const $items5765=shared_out_1182;for(let $i5766:i32=0;$i5766<$items5765.length;$i5766++){const $bind5767:Array<f64>=$items5765[$i5766];let shared_x_1213:f64=$bind5767[0];let shared_y_1215:f64=$bind5767[1];let shared_c_1217:f64=$bind5767[2];shared_L_1074.set(shared_x_1213,shared_y_1215,shared_c_1217);}}}
shared_L_1074.outline($get5769(shared_C_1080,0.0)).draw(shared_p_1075,0.0,0.0,shared_a_1086);
return $object5770(shared_bx_1133,shared_by_1135,shared_best_1131);
return changetype<Record4960>(0);}
function shared_fn1104(shared_q_1105:Record1101=changetype<Record1101>(0),$arg1:f64=NaN,$arg2:Array<Record1101>=changetype<Array<Record1101>>(0)):Record4121|null{return ($object5771([(f64((f64($get5772(shared_q_1105.v_n,0.0)) * f64(shared_cs_1092))) - f64((f64($get5773(shared_q_1105.v_n,2.0)) * f64(shared_sn_1094)))),$get5774(shared_q_1105.v_n,1.0),(f64((f64($get5775(shared_q_1105.v_n,0.0)) * f64(shared_sn_1094))) + f64((f64($get5776(shared_q_1105.v_n,2.0)) * f64(shared_cs_1092))))],shared_q_1105.v_d,shared_q_1105.v_kind));
return null;}
function shared_fn1142(shared_px_1143:f64=NaN,shared_py_1144:f64=NaN):f64{let shared_sx_1146:f64=(f64(shared_px_1143) - f64(shared_X_1121));let shared_sy_1148:f64=-(((f64(shared_py_1144) - f64(shared_Y_1123))));
let shared_o_1150:Array<f64>=[shared_sx_1146,(f64(shared_sy_1148) * f64(shared_ct_1096)),(f64(-(shared_sy_1148)) * f64(shared_st_1098))];
let shared_t0_1152:f64=-(1000000000.0);let shared_t1_1154:f64=1000000000.0;let shared_hit_1156:Record4121|null=null;
{const $items5777=shared_P_1100;for(let $i5778:i32=0;$i5778<$items5777.length;$i5778++){let shared_q_1158:Record4121|null=$items5777[$i5778];{let shared_nd_1160:f64=(f64((f64((f64($get5779(shared_q_1158!.v_n,0.0)) * f64($get5780(shared_D_1113,0.0)))) + f64((f64($get5781(shared_q_1158!.v_n,1.0)) * f64($get5782(shared_D_1113,1.0)))))) + f64((f64($get5783(shared_q_1158!.v_n,2.0)) * f64($get5784(shared_D_1113,2.0)))));let shared_no_1162:f64=(f64((f64((f64($get5785(shared_q_1158!.v_n,0.0)) * f64($get5786(shared_o_1150,0.0)))) + f64((f64($get5787(shared_q_1158!.v_n,1.0)) * f64($get5788(shared_o_1150,1.0)))))) + f64((f64($get5789(shared_q_1158!.v_n,2.0)) * f64($get5790(shared_o_1150,2.0)))));
if((Math.abs(shared_nd_1160) < f64(0.000001))){if((shared_no_1162 > f64(shared_q_1158!.v_d)))return 0.0;
continue;}
let shared_tt_1164:f64=(f64(((f64(shared_q_1158!.v_d) - f64(shared_no_1162)))) / f64(shared_nd_1160));
if((shared_nd_1160 < f64(0.0))){if((shared_tt_1164 > f64(shared_t0_1152)))(((shared_t0_1152 = shared_tt_1164)) , ((shared_hit_1156 = shared_q_1158)));}else if((shared_tt_1164 < f64(shared_t1_1154)))(shared_t1_1154 = shared_tt_1164);}}}
if(($logical5791=!((shared_hit_1156!=null)),$logical5791?true:(shared_t0_1152 > f64(shared_t1_1154))))return 0.0;
if(shared_white_1084)return WHITE;
shared_ids_1137.set((f64((f64((f64(((f64(Math.floor(shared_px_1143)) + f64(500.0)))) * f64(1000.0))) + f64(Math.floor(shared_py_1144)))) + f64(500.0)),shared_P_1100.indexOf(shared_hit_1156));
let shared_n_1166:Array<f64>=shared_hit_1156!.v_n;let shared_pav_1168:bool=($logical5795=($logical5794=(shared_hit_1156!.v_kind == 4.0),$logical5794?true:(shared_hit_1156!.v_kind == 5.0)),$logical5795?true:(shared_hit_1156!.v_kind == 8.0));
let shared_m_1170:Array<f64>=(shared_pav_1168?[$get5796(shared_n_1166,0.0),(f64(-($get5797(shared_n_1166,1.0))) * f64(0.6)),$get5798(shared_n_1166,2.0)]:shared_n_1166);let shared_ml_1172:f64=hypot3($get5799(shared_m_1170,0.0),$get5800(shared_m_1170,1.0),$get5801(shared_m_1170,2.0));
let shared_lam_1174:f64=Math.max(0.0,(f64(((f64((f64((f64($get5802(shared_m_1170,0.0)) * f64(shared_Lx_1107))) + f64((f64($get5803(shared_m_1170,1.0)) * f64(shared_Ly_1109))))) + f64((f64($get5804(shared_m_1170,2.0)) * f64(shared_Lz_1111)))))) / f64(shared_ml_1172)));let shared_spec_1176:f64=pow(Math.max(0.0,(f64(((f64((f64((f64($get5805(shared_m_1170,0.0)) * f64($get5806(shared_H_1119,0.0)))) + f64((f64($get5807(shared_m_1170,1.0)) * f64($get5808(shared_H_1119,1.0)))))) + f64((f64($get5809(shared_m_1170,2.0)) * f64($get5810(shared_H_1119,2.0))))))) / f64(shared_ml_1172))),18.0);
let shared_b_1178:f64=(shared_pav_1168?(f64(0.02) + f64((f64(0.72) * f64(pow(shared_lam_1174,2.4))))):((shared_hit_1156!.v_kind == 3.0)?(f64(0.12) + f64((f64(0.4) * f64(shared_lam_1174)))):(f64(0.04) + f64((f64(0.66) * f64(pow(shared_lam_1174,1.8)))))));
if((shared_hit_1156!.v_kind == 6.0))(shared_b_1178 = (f64(0.16) + f64((f64(0.66) * f64(pow(Math.max(0.0,(f64(((f64((f64($get5811(shared_n_1166,0.0)) * f64(shared_Lx_1107))) + f64((f64($get5812(shared_n_1166,2.0)) * f64(shared_Lz_1111)))))) / f64(hypot(shared_Lx_1107,shared_Lz_1111)))),1.3))))));else if((shared_hit_1156!.v_kind == 7.0))(shared_b_1178 = (f64(0.22) + f64((f64(0.62) * f64(pow(shared_lam_1174,1.2))))));else if((shared_hit_1156!.v_kind == 9.0))(shared_b_1178 = (f64(0.62) + f64((f64(0.25) * f64(shared_lam_1174)))));else if((shared_hit_1156!.v_kind == 10.0))(shared_b_1178 = (f64((f64(0.3) + f64((f64(0.5) * f64(shared_lam_1174))))) + f64((f64(((f64(rand(Math.floor((f64(shared_px_1143) - f64(shared_X_1121))),Math.floor((f64(shared_py_1144) - f64(shared_Y_1123))),43.0)) - f64(0.5)))) * f64(0.08)))));
if((shared_hit_1156!.v_kind != 9.0))(shared_b_1178 *= shared_gain_1090);
if((shared_hit_1156!.v_kind == 0.0))(shared_b_1178 -= 0.04);
let shared_s_1180:f64=(f64(shared_b_1178) + f64((f64(shared_spec_1176) * f64(0.6))));
if((shared_s_1180 > f64(shared_best_1131)))((((shared_best_1131 = shared_s_1180)) , ((shared_bx_1133 = shared_px_1143))) , ((shared_by_1135 = shared_py_1144)));
if((shared_spec_1176 > f64(0.8)))return (shared_pav_1168?$get5813(shared_C_1080,6.0):WHITE);
return $get5814(shared_C_1080,Math.max(1.0,Math.min(6.0,round((f64(1.0) + f64((f64(shared_s_1180) * f64(5.6))))))));
return NaN;}
function shared_fn1207(shared_k_1208:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):bool{return (f64(colorBits(shared_k_1208)>>colorBits(0.0)) == shared_c_1201);
return false;}
function scene_fn1234(scene_t_1235:f64=NaN,scene_T_1236:f64=NaN):Record4999{return ($object5815((f64(-(scene_HOVER_1227)) - f64((f64(1.8) * f64(sin((f64(((f64(scene_t_1235) / f64(scene_T_1236)))) * f64(TAU))))))),(f64(((f64(scene_t_1235) / f64(scene_T_1236)))) * f64(Math.PI))));
return changetype<Record4999>(0);}
function scene_drawBack_1219(scene_p_1242:Writer=changetype<Writer>(0),scene_t_1243:f64=NaN,scene_o_1244:Record1301=changetype<Record1301>(0)):void{let scene_C_1246:Array<f64>=fit(scene_o_1244.v_palette,8.0);let scene_T_1248:f64=2.4;const $bind5816:Record4999=scene_pose_1229(scene_t_1243,scene_T_1248);let scene_y_1251:f64=$bind5816.v_y;let scene_spin_1253:f64=$bind5816.v_spin;let scene_lift_1255:f64=(f64(((f64((f64(-(scene_y_1251)) - f64(scene_HOVER_1227))) + f64(2.0)))) / f64(4.0));
shared_blobShadow_833(scene_p_1242,0.0,(f64(8.0) - f64((f64(scene_lift_1255) * f64(1.5)))),(f64(0.75) - f64((f64(scene_lift_1255) * f64(0.2)))));
{let scene_k_1257:f64=0.0;for(;(scene_k_1257 < f64(3.0));scene_k_1257++){let scene_a_1259:f64=(f64((f64(scene_spin_1253) * f64(4.0))) + f64((f64(((f64(scene_k_1257) * f64(TAU)))) / f64(3.0))));let scene_x_1261:f64=(f64(sin(scene_a_1259)) * f64(9.0));let scene_k2_1263:f64=(f64(0.5) + f64((f64(0.5) * f64(cos(scene_a_1259)))));
if((scene_k2_1263 < f64(0.15)))continue;
scene_p_1242.dot(scene_x_1261,0.0,((scene_k2_1263 > f64(0.7))?$get5817(scene_C_1246,6.0):$get5818(scene_C_1246,5.0)),(f64(scene_k2_1263) * f64(1.2)));
scene_p_1242.dot((f64(scene_x_1261) + f64(1.0)),0.0,$get5819(scene_C_1246,4.0),(f64(scene_k2_1263) * f64(0.8)));
scene_p_1242.dot((f64(scene_x_1261) - f64(1.0)),0.0,$get5820(scene_C_1246,4.0),(f64(scene_k2_1263) * f64(0.6)));
scene_p_1242.glow((f64(scene_x_1261) + f64(0.5)),0.0,6.0,$get5821(scene_C_1246,5.0),(f64(0.3) * f64(scene_k2_1263)));}}}
function scene_draw_1221(scene_p_1269:Writer=changetype<Writer>(0),scene_t_1270:f64=NaN,scene_o_1271:Record1301=changetype<Record1301>(0)):void{let scene_C_1273:Array<f64>=fit(scene_o_1271.v_palette,8.0);let scene_T_1275:f64=2.4;let scene_ph_1277:f64=(f64(scene_t_1270) / f64(scene_T_1275));const $bind5822:Record4999=scene_pose_1229(scene_t_1270,scene_T_1275);let scene_y_1280:f64=$bind5822.v_y;let scene_spin_1282:f64=$bind5822.v_spin;
scene_p_1269.glowRing(0.0,(f64(scene_y_1280) - f64(1.0)),5.0,15.0,$get5823(scene_C_1273,4.0),0.34);
scene_p_1269.glow(0.0,scene_y_1280,26.0,$get5824(scene_C_1273,3.0),0.14);
let scene_hi_1284:Record4960=shared_drawGem_839(scene_L_1225,scene_p_1269,scene_GEM_1223,0.0,scene_y_1280,scene_spin_1282,scene_C_1273,$object5825(0.22));
let scene_f_1286:f64=(f64(((f64(((f64(scene_spin_1282) * f64(4.0)))) / f64(TAU)))) % f64(1.0));let scene_fk_1288:f64=Math.max(0.0,(f64(1.0) - f64((f64(Math.abs((f64(scene_f_1286) - f64(0.5)))) / f64(0.08)))));
if((scene_fk_1288 > f64(0.0)))shared_glint_835(scene_p_1269,-(3.0),(f64(scene_y_1280) - f64(3.0)),(f64(3.4) * f64(ease_outQuad(scene_fk_1288))),$get5826(scene_C_1273,6.0),(f64(0.45) * f64(scene_fk_1288)));
{let scene_i_1290:f64=0.0;for(;(scene_i_1290 < f64(8.0));scene_i_1290++){let scene_life_1292:f64=0.4;let scene_age_1294:f64=(f64(((f64(((f64(((f64((f64(scene_t_1270) - f64((f64(((f64(scene_i_1290) / f64(8.0)))) * f64(scene_T_1275))))) - f64((f64(rand(scene_i_1290,scene_o_1271.v_seed,3.0)) * f64(0.1)))))) % f64(scene_T_1275)))) + f64(scene_T_1275)))) % f64(scene_T_1275));
if((scene_age_1294 > f64(scene_life_1292)))continue;
let scene_a_1296:f64=(f64((f64(rand(scene_i_1290,scene_o_1271.v_seed,1.0)) * f64(TAU))) + f64((f64(scene_i_1290) * f64(2.4))));let scene_d_1298:f64=(f64(10.0) + f64((f64(rand(scene_i_1290,scene_o_1271.v_seed,2.0)) * f64(7.0))));let scene_k_1300:f64=sin((f64(((f64(scene_age_1294) / f64(scene_life_1292)))) * f64(Math.PI)));
shared_glint_835(scene_p_1269,(f64(cos(scene_a_1296)) * f64(scene_d_1298)),(f64((f64(scene_y_1280) + f64((f64((f64(sin(scene_a_1296)) * f64(scene_d_1298))) * f64(0.8))))) - f64((f64(scene_age_1294) * f64(6.0)))),round((f64((f64(2.4) * f64(scene_k_1300))) * f64(((f64(0.6) + f64((f64(0.4) * f64(rand(scene_i_1290,9.0))))))))),(truth((f64(scene_i_1290) % f64(3.0)))?$get5827(scene_C_1273,6.0):WHITE),(f64(0.4) * f64(scene_k_1300)));}}}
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
let support_PF_612:Record1865=$object5828(1.0,2.0,4.0);
let support_B_614:Record1877=$object5829(0.0,1.0,2.0);
let shared_INK_986:f64=hex(-15464437.0);
let scene_GEM_1223:Record1065=shared_brilliant_837($object5830(7.5,3.2,0.5,9.5,0.9));
let scene_L_1225:Record4947=new Record4947(32.0,32.0);let scene_HOVER_1227:f64=19.0;
let scene_pose_1229:((a0:f64,a1:f64)=>Record4999)=scene_fn1234;
function $array5682(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5683():Record470{const r=new Record470();return r;}
function $get5685(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5686(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5688(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5692(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5693(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5694():Record511{const r=new Record511();return r;}
function $get5696(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5698(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5700(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5703(a0:f64):Record1788{const r=new Record1788();r.v_length=a0;return r;}
function $from5705(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5707(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5708(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5709(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5711(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5712(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5713(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5714(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5715(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5716():Record2708{const r=new Record2708();return r;}
function $array5717(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5724(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5726(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5731():Record1031{const r=new Record1031();return r;}
function $object5733(a0:Array<f64>,a1:f64,a2:f64):Record1101{const r=new Record1101();r.v_n=a0;r.v_d=a1;r.v_kind=a2;return r;}
function $object5734(a0:Array<f64>,a1:f64,a2:f64):Record1101{const r=new Record1101();r.v_n=a0;r.v_d=a1;r.v_kind=a2;return r;}
function $object5736(a0:Array<f64>,a1:f64,a2:f64):Record1101{const r=new Record1101();r.v_n=a0;r.v_d=a1;r.v_kind=a2;return r;}
function $object5738(a0:Array<f64>,a1:f64,a2:f64):Record1101{const r=new Record1101();r.v_n=a0;r.v_d=a1;r.v_kind=a2;return r;}
function $object5740(a0:Array<Record1101>,a1:f64,a2:f64,a3:f64):Record1065{const r=new Record1065();r.v_planes=a0;r.v_r=a1;r.v_top=a2;r.v_bottom=a3;return r;}
function $object5741():Record1070{const r=new Record1070();return r;}
function $array5743(a:Array<Record1101>,cb:((a0:Record1101,a1:f64,a2:Array<Record1101>)=>Record4121|null)):Array<Record4121|null>{const out=new Array<Record4121|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get5744(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5745(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5746(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5747(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5748(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5749(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5759(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>bool)):f64{for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))return f64(i);return -1.0;}
function $get5760(a:Array<Record4121|null>,i:f64):Record4121|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5762(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5763(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5768(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5769(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5770(a0:f64,a1:f64,a2:f64):Record4960{const r=new Record4960();r.v_x=a0;r.v_y=a1;r.v_k=a2;return r;}
function $get5772(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5773(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5774(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5775(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5776(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5771(a0:Array<f64>,a1:f64,a2:f64):Record4121|null{const r=new Record4121();r.v_n=a0;r.v_d=a1;r.v_kind=a2;return r;}
function $get5779(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5780(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5781(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5782(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5783(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5784(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5785(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5786(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5787(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5788(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5789(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5790(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5796(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5797(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5798(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5799(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5800(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5801(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5802(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5803(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5804(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5805(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5806(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5807(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5808(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5809(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5810(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5811(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5812(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5813(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5814(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5815(a0:f64,a1:f64):Record4999{const r=new Record4999();r.v_y=a0;r.v_spin=a1;return r;}
function $get5817(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5818(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5819(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5820(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5821(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5823(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5824(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5825(a0:f64):Record1070{const r=new Record1070();r.v_tilt=a0;return r;}
function $get5826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5828(a0:f64,a1:f64,a2:f64):Record1865{const r=new Record1865();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5829(a0:f64,a1:f64,a2:f64):Record1877{const r=new Record1877();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5830(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1031{const r=new Record1031();r.v_r=a0;r.v_crown=a1;r.v_table=a2;r.v_pavilion=a3;r.v_girdle=a4;return r;}
function $get5834(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5835(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5836(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5838(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5841(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5844(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5849(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5852(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5856(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5860(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5863(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5864(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5865(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5866(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5867(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5869(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5870(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5871(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5874(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5876(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1922|null,a12:f64,a13:f64):Record1922|null{const r=new Record1922();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5878(a:Array<Record1922|null>,i:f64):Record1922|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5885(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5887(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5888(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5889(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5890(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5891(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5892():Record1887{const r=new Record1887();return r;}

export function drawNative(time:f64):void{const o=new Record1301();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_1219(canvas,time%2.4,o);scene_draw_1221(canvas,time%2.4,o);}
