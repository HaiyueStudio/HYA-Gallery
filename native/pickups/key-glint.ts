// Native port of pickups/key-glint; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1714{v_length:f64=NaN;}
class Record2634{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3803{v_y:f64=NaN;v_a:f64=NaN;}
class Record1227{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1848|null>=changetype<Array<Record1848|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1813=$object5028()){(this.v_list = []);
(this.v_ground = ($nullish5029=support_opts_622.v_ground,($nullish5029==null?(support_fn625):$nullish5029)));}
add(support_b_632:Record1848|null=null):void{let support_life_634:f64=($nullish5011=support_b_632!.v_life,(isNaN($nullish5011)?1.0:$nullish5011));
this.v_list.push($object5012(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1848|null=$get5014(this.v_list,support_i_646);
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
if(($logical5016=($logical5015=(support_b_648!.v_g <= f64(0.0)),$logical5015?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5016?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5017=(support_b_648!.v_bounce > f64(0.0)),$logical5017?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5018=this.v_list;for(let $i5019:i32=0;$i5019<$items5018.length;$i5019++){let support_b_660:Record1848|null=$items5018[$i5019];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5021(((($nullish5022=support_b_660!.v_ramp,($nullish5022==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5022))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5023(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5024(support_R_670,(f64(support_n_672) - f64(1.0))):$get5025(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5026(support_R_670,(f64(support_n_672) - f64(3.0))):$get5027(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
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
return (($logical5032=($logical5031=($logical5030=(shared_i_869 < f64(0.0)),$logical5030?true:(shared_j_871 < f64(0.0))),$logical5031?true:(shared_i_869 >= f64(shared_f_867.w))),$logical5032?true:(shared_j_871 >= f64(shared_f_867.h)))?-(1.0):(f64((f64(shared_j_871) * f64(shared_f_867.w))) + f64(shared_i_869)));
return NaN;}
get(shared_x_879:f64=NaN,shared_y_880:f64=NaN):f64{let shared_i_882:f64=this.idx(shared_x_879,shared_y_880);
return ((shared_i_882 < f64(0.0))?0.0:$get5033(this.v_f.color,shared_i_882));
return NaN;}
set(shared_x_891:f64=NaN,shared_y_892:f64=NaN,shared_c_893:f64=NaN):void{let shared_i_895:f64=this.idx(shared_x_891,shared_y_892);
if((shared_i_895 >= f64(0.0)))this.v_f.color[i32(shared_i_895)]=colorBits(shared_c_893);}
fill(shared_x0_906:f64=NaN,shared_y0_907:f64=NaN,shared_x1_908:f64=NaN,shared_y1_909:f64=NaN,shared_fn_910:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0)):void{{let shared_y_912:f64=Math.floor(shared_y0_907);for(;(shared_y_912 <= f64(shared_y1_909));shared_y_912++){let shared_x_914:f64=Math.floor(shared_x0_906);for(;(shared_x_914 <= f64(shared_x1_908));shared_x_914++){let shared_c_916:f64=shared_fn_910((f64(shared_x_914) + f64(0.5)),(f64(shared_y_912) + f64(0.5)));
if(truth(shared_c_916))this.set(shared_x_914,shared_y_912,shared_c_916);}}}}
outline(shared_c_924:f64=NaN,shared_corners_925:bool=false):shared_Class837{let shared_f_927:ScratchFrame=this.v_f;let shared_C_929:Uint32Array=shared_f_927.color;let shared_T_931:Uint32Array=this.v_tmp;let shared_w_933:f64=shared_f_927.w;let shared_h_935:f64=shared_f_927.h;
shared_T_931.fill(colorBits(0.0));
{let shared_j_937:f64=0.0;for(;(shared_j_937 < f64(shared_h_935));shared_j_937++){let shared_i_939:f64=0.0;for(;(shared_i_939 < f64(shared_w_933));shared_i_939++){let shared_k_941:f64=(f64((f64(shared_j_937) * f64(shared_w_933))) + f64(shared_i_939));
if(truth($get5034(shared_C_929,shared_k_941)))continue;
let shared_n_943:f64=($logical5045=($logical5042=($logical5039=(($logical5036=(shared_i_939 > f64(0.0)),$logical5036?$get5035(shared_C_929,(f64(shared_k_941) - f64(1.0))):0.0)),truth($logical5039)?$logical5039:(($logical5038=(shared_i_939 < f64((f64(shared_w_933) - f64(1.0)))),$logical5038?$get5037(shared_C_929,(f64(shared_k_941) + f64(1.0))):0.0))),truth($logical5042)?$logical5042:(($logical5041=(shared_j_937 > f64(0.0)),$logical5041?$get5040(shared_C_929,(f64(shared_k_941) - f64(shared_w_933))):0.0))),truth($logical5045)?$logical5045:(($logical5044=(shared_j_937 < f64((f64(shared_h_935) - f64(1.0)))),$logical5044?$get5043(shared_C_929,(f64(shared_k_941) + f64(shared_w_933))):0.0)));
if(($logical5046=!(truth(shared_n_943)),$logical5046?shared_corners_925:false))(shared_n_943 = ($logical5061=($logical5057=($logical5053=(($logical5049=($logical5047=(shared_i_939 > f64(0.0)),$logical5047?(shared_j_937 > f64(0.0)):false),$logical5049?$get5048(shared_C_929,(f64((f64(shared_k_941) - f64(shared_w_933))) - f64(1.0))):0.0)),truth($logical5053)?$logical5053:(($logical5052=($logical5050=(shared_i_939 < f64((f64(shared_w_933) - f64(1.0)))),$logical5050?(shared_j_937 > f64(0.0)):false),$logical5052?$get5051(shared_C_929,(f64((f64(shared_k_941) - f64(shared_w_933))) + f64(1.0))):0.0))),truth($logical5057)?$logical5057:(($logical5056=($logical5054=(shared_i_939 > f64(0.0)),$logical5054?(shared_j_937 < f64((f64(shared_h_935) - f64(1.0)))):false),$logical5056?$get5055(shared_C_929,(f64((f64(shared_k_941) + f64(shared_w_933))) - f64(1.0))):0.0))),truth($logical5061)?$logical5061:(($logical5060=($logical5058=(shared_i_939 < f64((f64(shared_w_933) - f64(1.0)))),$logical5058?(shared_j_937 < f64((f64(shared_h_935) - f64(1.0)))):false),$logical5060?$get5059(shared_C_929,(f64((f64(shared_k_941) + f64(shared_w_933))) + f64(1.0))):0.0))));
if(truth(shared_n_943))shared_T_931[i32(shared_k_941)]=colorBits(shared_c_924);}}}
{let shared_k_945:f64=0.0;for(;(shared_k_945 < f64((f64(shared_w_933) * f64(shared_h_935))));shared_k_945++)if(truth($get5062(shared_T_931,shared_k_945)))shared_C_929[i32(shared_k_945)]=colorBits($get5063(shared_T_931,shared_k_945));}
return this;
return changetype<shared_Class837>(0);}
map(shared_fn_952:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0)):shared_Class837{let shared_f_954:ScratchFrame=this.v_f;let shared_C_956:Uint32Array=shared_f_954.color;
{let shared_k_958:f64=0.0;for(;(shared_k_958 < f64(shared_C_956.length));shared_k_958++)if(truth($get5064(shared_C_956,shared_k_958)))shared_C_956[i32(shared_k_958)]=colorBits(($logical5067=shared_fn_952((f64(((f64(shared_k_958) % f64(shared_f_954.w)))) + f64(shared_f_954.ox)),(f64(Math.floor((f64(shared_k_958) / f64(shared_f_954.w)))) + f64(shared_f_954.oy)),$get5065(shared_C_956,shared_k_958)),truth($logical5067)?$logical5067:$get5066(shared_C_956,shared_k_958)));}
return this;
return changetype<shared_Class837>(0);}
draw(shared_p_968:Writer=changetype<Writer>(0),shared_dx_969:f64=0.0,shared_dy_970:f64=0.0,shared_a_971:f64=1.0,shared_clip_972:Array<f64>|null=null):shared_Class837{let shared_f_974:ScratchFrame=this.v_f;let shared_C_976:Uint32Array=shared_f_974.color;
{let shared_k_978:f64=0.0;for(;(shared_k_978 < f64(shared_C_976.length));shared_k_978++){if(!(truth($get5068(shared_C_976,shared_k_978))))continue;
let shared_x_980:f64=(f64((f64(((f64(shared_k_978) % f64(shared_f_974.w)))) + f64(shared_f_974.ox))) + f64(shared_dx_969));
if(($logical5072=shared_clip_972,(changetype<usize>($logical5072)!=0)?(($logical5071=(shared_x_980 < f64($get5069(shared_clip_972,0.0))),$logical5071?true:(shared_x_980 >= f64($get5070(shared_clip_972,1.0))))):false))continue;
shared_p_968.dot(shared_x_980,(f64((f64(Math.floor((f64(shared_k_978) / f64(shared_f_974.w)))) + f64(shared_f_974.oy))) + f64(shared_dy_970)),$get5073(shared_C_976,shared_k_978),shared_a_971);}}
return this;
return changetype<shared_Class837>(0);}}
class Record1791{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1803{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1848{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1813{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4924:bool=false;
let $logical4933:f64=NaN;
let $logical4934:f64=NaN;
let $logical4953:bool=false;
let $nullish4961:f64=NaN;
let $nullish4962:f64=NaN;
let $logical4963:bool=false;
let $logical4964:bool=false;
let $logical4965:bool=false;
let $logical4966:bool=false;
let $logical4968:bool=false;
let $logical4970:bool=false;
let $logical4971:bool=false;
let $logical4972:bool=false;
let $logical4973:bool=false;
let $logical4975:bool=false;
let $logical4976:bool=false;
let $logical4977:bool=false;
let $logical4978:bool=false;
let $logical4979:bool=false;
let $logical4980:bool=false;
let $logical4981:bool=false;
let $logical4982:bool=false;
let $logical4983:bool=false;
let $logical4984:bool=false;
let $logical4985:bool=false;
let $logical4988:bool=false;
let $logical4992:bool=false;
let $logical5001:bool=false;
let $logical5003:bool=false;
let $logical5006:f64=NaN;
let $nullish5011:f64=NaN;
let $logical5015:bool=false;
let $logical5016:bool=false;
let $logical5017:bool=false;
let $nullish5020:Array<f64>=changetype<Array<f64>>(0);
let $nullish5022:Array<f64>=changetype<Array<f64>>(0);
let $nullish5029:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical5030:bool=false;
let $logical5031:bool=false;
let $logical5032:bool=false;
let $logical5036:bool=false;
let $logical5038:bool=false;
let $logical5039:f64=NaN;
let $logical5041:bool=false;
let $logical5042:f64=NaN;
let $logical5044:bool=false;
let $logical5045:f64=NaN;
let $logical5046:bool=false;
let $logical5047:bool=false;
let $logical5049:bool=false;
let $logical5050:bool=false;
let $logical5052:bool=false;
let $logical5053:f64=NaN;
let $logical5054:bool=false;
let $logical5056:bool=false;
let $logical5057:f64=NaN;
let $logical5058:bool=false;
let $logical5060:bool=false;
let $logical5061:f64=NaN;
let $logical5067:f64=NaN;
let $logical5071:bool=false;
let $logical5072:Array<f64>|null=null;
let scene_C_1148:Array<f64>=changetype<Array<f64>>(0);
let scene_sa_1096:f64=NaN;
let scene_ca_1094:f64=NaN;
let scene_gu_1092:f64=NaN;
let scene_cy_1090:f64=NaN;
let scene_cx_1089:f64=NaN;
let scene_C_1088:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4924=(numbers_t_412 <= f64(numbers_t0_413)),$logical4924?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4925((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4926()):Array<Array<f64>|null>{const $bind4927:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4927.v_jag)?0.22:$bind4927.v_jag);let shape_depth_482:f64=(isNaN($bind4927.v_depth)?5.0:$bind4927.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4928(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4930:Array<f64>|null=$get4929(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4930![0];let shape_ay_495:f64=$bind4930![1];const $bind4932:Array<f64>|null=$get4931(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4932![0];let shape_by_500:f64=$bind4932![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4936(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4933=shape_L_506,truth($logical4933)?$logical4933:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4934=shape_L_506,truth($logical4934)?$logical4934:1.0)))))) * f64(shape_off_508))))],$get4935(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4937()):Array<Array<Array<f64>|null>>{const $bind4938:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4938.v_count)?3.0:$bind4938.v_count);let shape_len_520:f64=(isNaN($bind4938.v_len)?20.0:$bind4938.v_len);let shape_jag_522:f64=(isNaN($bind4938.v_jag)?0.3:$bind4938.v_jag);let shape_spread_524:f64=(isNaN($bind4938.v_spread)?0.9:$bind4938.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4940:Array<f64>|null=$get4939(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4940![0];let shape_y_535:f64=$bind4940![1];const $bind4942:Array<f64>|null=$get4941(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4942![0];let shape_py_540:f64=$bind4942![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4943(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4948(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4950((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4951(support_R_704,(f64(support_n_706) - f64(2.0))):$get4952(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4953=(support_r_736 <= f64(0.0)),$logical4953?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4954((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4955(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4956(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4957(support_R_747,(f64(support_n_749) - f64(3.0))):$get4958(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2634=$object4959()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4960((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4961=support_opts_783.v_a,(isNaN($nullish4961)?1.0:$nullish4961));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4962=support_opts_783.v_glint,(isNaN($nullish4962)?-(1.0):$nullish4962));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4966=($logical4964=($logical4963=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4963?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4964?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4966?true:(($logical4965=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4965?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4967(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4968=(support_glint_802 >= f64(0.0)),$logical4968?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4969(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4971=($logical4970=(support_u_813 >= f64(0.0)),$logical4970?(support_u_813 <= f64(1.0)):false),$logical4971?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_blobShadow_833(shared_p_990:Writer=changetype<Writer>(0),shared_x_991:f64=NaN,shared_rx_992:f64=NaN,shared_k_993:f64=1.0,shared_y_994:f64=0.0):void{if(($logical4972=(shared_rx_992 < f64(0.8)),$logical4972?true:(shared_k_993 <= f64(0.0))))return;
{let shared_i_996:f64=Math.floor((f64(shared_x_991) - f64(shared_rx_992)));for(;(shared_i_996 <= f64(Math.ceil((f64(shared_x_991) + f64(shared_rx_992)))));shared_i_996++){let shared_u_998:f64=(f64(Math.abs((f64((f64(shared_i_996) + f64(0.5))) - f64(shared_x_991)))) / f64(shared_rx_992));
if((shared_u_998 > f64(1.0)))continue;
let shared_a_1000:f64=(f64(shared_k_993) * f64(((f64(1.0) - f64((f64(shared_u_998) * f64(shared_u_998)))))));
shared_p_990.dot(shared_i_996,shared_y_994,shared_INK_982,(f64(shared_a_1000) * f64(1.1)));
if((shared_u_998 < f64(0.6)))shared_p_990.dot(shared_i_996,(f64(shared_y_994) + f64(1.0)),shared_INK_982,(f64(shared_a_1000) * f64(0.6)));}}}
function shared_glint_835(shared_p_1010:Writer=changetype<Writer>(0),shared_x_1011:f64=NaN,shared_y_1012:f64=NaN,shared_arm_1013:f64=NaN,shared_c_1014:f64=NaN,shared_k_1015:f64=0.4,shared_tip_1016:f64=scale(shared_c_1014,0.8)):void{let shared_n_1018:f64=round(shared_arm_1013);let shared_X_1020:f64=Math.floor(shared_x_1011);let shared_Y_1022:f64=Math.floor(shared_y_1012);
if((shared_n_1018 < f64(0.0)))return;
{let shared_d_1024:f64=1.0;for(;(shared_d_1024 <= f64(shared_n_1018));shared_d_1024++){let shared_cc_1026:f64=(($logical4973=(shared_d_1024 == shared_n_1018),$logical4973?(shared_n_1018 > f64(1.0)):false)?shared_tip_1016:shared_c_1014);
(((shared_p_1010.px((f64(shared_X_1020) + f64(shared_d_1024)),shared_Y_1022,shared_cc_1026) , shared_p_1010.px((f64(shared_X_1020) - f64(shared_d_1024)),shared_Y_1022,shared_cc_1026)) , shared_p_1010.px(shared_X_1020,(f64(shared_Y_1022) + f64(shared_d_1024)),shared_cc_1026)) , shared_p_1010.px(shared_X_1020,(f64(shared_Y_1022) - f64(shared_d_1024)),shared_cc_1026));}}
shared_p_1010.px(shared_X_1020,shared_Y_1022,((shared_n_1018 > f64(0.0))?WHITE:shared_c_1014));
shared_p_1010.glow((f64(shared_X_1020) + f64(0.5)),(f64(shared_Y_1022) + f64(0.5)),(f64(3.0) + f64((f64(shared_n_1018) * f64(2.5)))),shared_c_1014,shared_k_1015);}
function scene_fn1052(scene_ph_1053:f64=NaN):Record3803{return ($object4974((f64(-(scene_HOVER_1038)) - f64((f64(1.6) * f64(sin((f64(scene_ph_1053) * f64(TAU))))))),(f64(0.42) + f64((f64(0.11) * f64(sin((f64((f64(scene_ph_1053) * f64(TAU))) + f64(0.9)))))))));
return changetype<Record3803>(0);}
function scene_fn1063(scene_u_1064:f64=NaN,scene_v_1065:f64=NaN,scene_cx_1066:f64=NaN,scene_cy_1067:f64=NaN,scene_a_1068:f64=NaN):Array<f64>{return [(f64((f64(scene_cx_1066) + f64((f64(((f64(scene_u_1064) - f64(scene_MID_1040)))) * f64(cos(scene_a_1068)))))) - f64((f64(scene_v_1065) * f64(sin(scene_a_1068))))),(f64((f64(scene_cy_1067) + f64((f64(((f64(scene_u_1064) - f64(scene_MID_1040)))) * f64(sin(scene_a_1068)))))) + f64((f64(scene_v_1065) * f64(cos(scene_a_1068)))))];
return changetype<Array<f64>>(0);}
function scene_part_1028(scene_u_1074:f64=NaN,scene_v_1075:f64=NaN):f64{let scene_rb_1077:f64=hypot(scene_u_1074,scene_v_1075);
if(($logical4975=(scene_rb_1077 <= f64(4.6)),$logical4975?(scene_rb_1077 >= f64(2.1)):false))return 1.0;
if(($logical4977=($logical4976=(scene_u_1074 >= f64(4.3)),$logical4976?(scene_u_1074 <= f64(6.0)):false),$logical4977?(Math.abs(scene_v_1075) <= f64(1.9)):false))return 2.0;
if(($logical4979=($logical4978=(scene_u_1074 >= f64(6.0)),$logical4978?(scene_u_1074 <= f64(scene_TIP_1042)):false),$logical4979?(Math.abs(scene_v_1075) <= f64(1.0)):false))return 3.0;
if(($logical4985=($logical4982=($logical4981=($logical4980=(scene_u_1074 >= f64(12.6)),$logical4980?(scene_u_1074 <= f64((f64(scene_TIP_1042) - f64(0.3)))):false),$logical4981?(scene_v_1075 > f64(1.0)):false),$logical4982?(scene_v_1075 <= f64(4.6)):false),$logical4985?!((($logical4984=($logical4983=(scene_u_1074 > f64(14.3)),$logical4983?(scene_u_1074 < f64(15.4)):false),$logical4984?(scene_v_1075 > f64(2.7)):false))):false))return 4.0;
return 0.0;
return NaN;}
function scene_key_1030(scene_p_1087:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,scene_a_1091:f64=NaN,$arg5:f64=NaN):void{scene_C_1088=$arg1;scene_cx_1089=$arg2;scene_cy_1090=$arg3;scene_gu_1092=$arg5;scene_ca_1094=cos(scene_a_1091);scene_sa_1096=sin(scene_a_1091);
scene_L_1036.begin((f64(Math.floor(scene_cx_1089)) - f64(24.0)),(f64(Math.floor(scene_cy_1090)) - f64(20.0)));
scene_L_1036.fill((f64(Math.floor(scene_cx_1089)) - f64(24.0)),(f64(Math.floor(scene_cy_1090)) - f64(20.0)),(f64(Math.floor(scene_cx_1089)) + f64(23.0)),(f64(Math.floor(scene_cy_1090)) + f64(19.0)),scene_fn1101);
scene_L_1036.outline($get4987(scene_C_1088,0.0)).draw(scene_p_1087);}
function scene_fn1101(scene_px_1102:f64=NaN,scene_py_1103:f64=NaN):f64{let scene_dx_1105:f64=(f64(scene_px_1102) - f64(scene_cx_1089));let scene_dy_1107:f64=(f64(scene_py_1103) - f64(scene_cy_1090));let scene_u_1109:f64=(f64((f64((f64(scene_dx_1105) * f64(scene_ca_1094))) + f64((f64(scene_dy_1107) * f64(scene_sa_1096))))) + f64(scene_MID_1040));let scene_v_1111:f64=(f64((f64(-(scene_dx_1105)) * f64(scene_sa_1096))) + f64((f64(scene_dy_1107) * f64(scene_ca_1094))));let scene_k_1113:f64=scene_part_1028(scene_u_1109,scene_v_1111);
if(!(truth(scene_k_1113)))return 0.0;
let scene_ny_1115:f64=NaN;
if((scene_k_1113 == 1.0)){let scene_rb_1117:f64=hypot(scene_u_1109,scene_v_1111);let scene_out_1119:f64=((scene_rb_1117 > f64(3.4))?1.0:-(1.0));let scene_wx_1121:f64=(f64(((f64(scene_u_1109) / f64(scene_rb_1117)))) * f64(scene_out_1119));let scene_wy_1123:f64=(f64(((f64(scene_v_1111) / f64(scene_rb_1117)))) * f64(scene_out_1119));
(scene_ny_1115 = -(((f64(((f64(((f64((f64(scene_wx_1121) * f64(scene_ca_1094))) - f64((f64(scene_wy_1123) * f64(scene_sa_1096)))))) * f64(-(0.6))))) + f64((f64(((f64((f64(scene_wx_1121) * f64(scene_sa_1096))) + f64((f64(scene_wy_1123) * f64(scene_ca_1094)))))) * f64(-(0.8))))))));}else (scene_ny_1115 = ((scene_v_1111 < f64(-(0.35)))?0.8:(($logical4988=(scene_v_1111 > f64(0.35)),$logical4988?(scene_k_1113 != 4.0):false)?-(0.6):((scene_k_1113 == 4.0)?(((scene_v_1111 > f64(3.6))?-(0.5):0.1)):0.2))));
let scene_c_1125:f64=((scene_ny_1115 > f64(0.55))?6.0:((scene_ny_1115 > f64(0.15))?4.0:((scene_ny_1115 > f64(-(0.3)))?3.0:2.0)));
if((scene_k_1113 == 2.0))(scene_c_1125 = Math.min(7.0,(f64(scene_c_1125) + f64(1.0))));
let scene_g_1127:f64=Math.abs((f64((f64(scene_u_1109) + f64((f64(scene_v_1111) * f64(0.45))))) - f64(scene_gu_1092)));
if((scene_g_1127 < f64(0.8)))return WHITE;
if((scene_g_1127 < f64(2.0)))(scene_c_1125 = Math.min(7.0,(f64(scene_c_1125) + f64(2.0))));
return $get4989(scene_C_1088,scene_c_1125);
return NaN;}
function scene_drawBack_1032(scene_p_1133:Writer=changetype<Writer>(0),scene_t_1134:f64=NaN,scene_o_1135:Record1227=changetype<Record1227>(0)):void{const $bind4990:Record3803=scene_pose_1048((f64(scene_t_1134) / f64(2.0)));let scene_y_1138:f64=$bind4990.v_y;
shared_blobShadow_833(scene_p_1133,0.0,10.0,(f64(0.8) - f64((f64(((f64((f64(-(scene_y_1138)) - f64(scene_HOVER_1038))) + f64(1.6)))) * f64(0.06)))));}
function scene_draw_1034(scene_p_1144:Writer=changetype<Writer>(0),scene_t_1145:f64=NaN,scene_o_1146:Record1227=changetype<Record1227>(0)):void{scene_C_1148=fit(scene_o_1146.v_palette,8.0);let scene_T_1150:f64=2.0;let scene_ph_1152:f64=(f64(scene_t_1145) / f64(scene_T_1150));const $bind4991:Record3803=scene_pose_1048(scene_ph_1152);let scene_y_1155:f64=$bind4991.v_y;let scene_a_1157:f64=$bind4991.v_a;
let scene_q_1159:f64=(f64(((f64(scene_ph_1152) - f64(scene_G0_1044)))) / f64(((f64(scene_G1_1046) - f64(scene_G0_1044)))));let scene_gu_1161:f64=(($logical4992=(scene_q_1159 > f64(0.0)),$logical4992?(scene_q_1159 < f64(1.0)):false)?(f64(-(5.0)) + f64((f64(((f64(scene_TIP_1042) + f64(7.0)))) * f64(ease_inOutSine(scene_q_1159))))):-(100.0));
const $bind4993:Array<f64>=scene_toWorld_1055(0.0,0.0,0.0,scene_y_1155,scene_a_1157);let scene_bx_1164:f64=$bind4993[0];let scene_by_1166:f64=$bind4993[1];const $bind4994:Array<f64>=scene_toWorld_1055(scene_TIP_1042,0.0,0.0,scene_y_1155,scene_a_1157);let scene_ex_1169:f64=$bind4994[0];let scene_ey_1171:f64=$bind4994[1];
scene_p_1144.glow(0.0,scene_y_1155,24.0,$get4995(scene_C_1148,4.0),0.3);
scene_p_1144.glowLine(scene_bx_1164,scene_by_1166,scene_ex_1169,scene_ey_1171,7.0,$get4996(scene_C_1148,5.0),0.16);
scene_key_1030(scene_p_1144,scene_C_1148,0.0,scene_y_1155,scene_a_1157,scene_gu_1161);
{let scene_i_1173:f64=0.0;for(;(scene_i_1173 < f64(4.0));scene_i_1173++){let scene_life_1175:f64=0.4;let scene_age_1177:f64=(f64(((f64(((f64(((f64(scene_t_1145) - f64((f64(((f64(((f64(scene_i_1173) + f64(0.6)))) / f64(4.0)))) * f64(scene_T_1150)))))) % f64(scene_T_1150)))) + f64(scene_T_1150)))) % f64(scene_T_1150));
if((scene_age_1177 > f64(scene_life_1175)))continue;
let scene_an_1179:f64=(f64(rand(scene_i_1173,scene_o_1146.v_seed,8.0)) * f64(TAU));let scene_d_1181:f64=(f64(9.0) + f64((f64(rand(scene_i_1173,scene_o_1146.v_seed,9.0)) * f64(6.0))));let scene_k_1183:f64=sin((f64(((f64(scene_age_1177) / f64(scene_life_1175)))) * f64(Math.PI)));
shared_glint_835(scene_p_1144,(f64(cos(scene_an_1179)) * f64(scene_d_1181)),(f64((f64(scene_y_1155) + f64((f64((f64(sin(scene_an_1179)) * f64(scene_d_1181))) * f64(0.8))))) - f64((f64(scene_age_1177) * f64(6.0)))),round((f64(1.8) * f64(scene_k_1183))),(truth((f64(scene_i_1173) % f64(2.0)))?$get4997(scene_C_1148,6.0):WHITE),(f64(0.35) * f64(scene_k_1183)));}}
if((scene_gu_1161 > f64(-(6.0)))){const $bind4998:Array<f64>=scene_toWorld_1055(clamp(scene_gu_1161,0.0,scene_TIP_1042),0.0,0.0,scene_y_1155,scene_a_1157);let scene_gx_1186:f64=$bind4998[0];let scene_gy_1188:f64=$bind4998[1];
scene_p_1144.glow(scene_gx_1186,scene_gy_1188,10.0,$get4999(scene_C_1148,6.0),(f64(0.45) * f64(sin((f64(scene_q_1159) * f64(Math.PI))))));}
const $bind5000:Array<f64>=scene_toWorld_1055(scene_TIP_1042,0.0,0.0,scene_y_1155,scene_a_1157);let scene_tx_1191:f64=$bind5000[0];let scene_ty_1193:f64=$bind5000[1];let scene_at_1195:f64=(f64(((f64((f64(scene_ph_1152) - f64(scene_G1_1046))) + f64(0.02)))) * f64(scene_T_1150));
if(($logical5001=(scene_at_1195 > f64(0.0)),$logical5001?(scene_at_1195 < f64(0.3)):false))shared_glint_835(scene_p_1144,scene_tx_1191,scene_ty_1193,(f64(4.5) * f64(((f64(1.0) - f64((f64(scene_at_1195) / f64(0.3))))))),$get5002(scene_C_1148,6.0),(f64(0.6) * f64(((f64(1.0) - f64((f64(scene_at_1195) / f64(0.3))))))));
{let scene_i_1197:f64=0.0;for(;(scene_i_1197 < f64(9.0));scene_i_1197++){let scene_life_1199:f64=(f64(0.32) + f64((f64(rand(scene_i_1197,scene_o_1146.v_seed,4.0)) * f64(0.3))));let scene_age_1201:f64=(f64(scene_at_1195) - f64((f64(rand(scene_i_1197,scene_o_1146.v_seed,5.0)) * f64(0.05))));
if(($logical5003=(scene_age_1201 < f64(0.0)),$logical5003?true:(scene_age_1201 > f64(scene_life_1199))))continue;
let scene_sp_1203:f64=(f64(25.0) + f64((f64(rand(scene_i_1197,scene_o_1146.v_seed,1.0)) * f64(45.0))));let scene_an_1205:f64=(f64(scene_a_1157) + f64((f64(((f64(rand(scene_i_1197,scene_o_1146.v_seed,2.0)) - f64(0.5)))) * f64(2.2))));
const $bind5004:Array<f64>=fly(scene_tx_1191,scene_ty_1193,(f64(cos(scene_an_1205)) * f64(scene_sp_1203)),(f64((f64(sin(scene_an_1205)) * f64(scene_sp_1203))) - f64(25.0)),scene_age_1201,380.0,2.5);let scene_x_1208:f64=$bind5004[0];let scene_yy_1210:f64=$bind5004[1];const $bind5005:Array<f64>=flyV((f64(cos(scene_an_1205)) * f64(scene_sp_1203)),(f64((f64(sin(scene_an_1205)) * f64(scene_sp_1203))) - f64(25.0)),scene_age_1201,380.0,2.5);let scene_vx_1213:f64=$bind5005[0];let scene_vy_1215:f64=$bind5005[1];
if((scene_yy_1210 > f64(-(0.5))))continue;
let scene_s_1217:f64=($logical5006=hypot(scene_vx_1213,scene_vy_1215),truth($logical5006)?$logical5006:1.0);let scene_L2_1219:f64=Math.min(4.0,(f64(1.0) + f64((f64(scene_s_1217) * f64(0.03)))));let scene_k_1221:f64=(f64(1.0) - f64((f64(scene_age_1201) / f64(scene_life_1199))));
scene_p_1144.lineFn((f64(scene_x_1208) - f64((f64(((f64(scene_vx_1213) / f64(scene_s_1217)))) * f64(scene_L2_1219)))),(f64(scene_yy_1210) - f64((f64(((f64(scene_vy_1215) / f64(scene_s_1217)))) * f64(scene_L2_1219)))),scene_x_1208,scene_yy_1210,scene_fn1225,(f64(scene_k_1221) * f64(1.6)));
scene_p_1144.glow(scene_x_1208,scene_yy_1210,3.0,$get5007(scene_C_1148,5.0),(f64(0.4) * f64(scene_k_1221)));}}}
function scene_fn1225(scene_u_1226:f64=NaN):f64{return (((scene_u_1226 > f64(0.6))?WHITE:$get5008(scene_C_1148,5.0)));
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
let support_PF_612:Record1791=$object5009(1.0,2.0,4.0);
let support_B_614:Record1803=$object5010(0.0,1.0,2.0);
let shared_INK_982:f64=hex(-15464437.0);
let scene_L_1036:shared_Class837=new shared_Class837(48.0,40.0);let scene_HOVER_1038:f64=19.0;let scene_MID_1040:f64=8.0;let scene_TIP_1042:f64=17.5;
let scene_G0_1044:f64=0.18;let scene_G1_1046:f64=0.5;
let scene_pose_1048:((a0:f64)=>Record3803)=scene_fn1052;
let scene_toWorld_1055:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>Array<f64>)=scene_fn1063;
function $array4925(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4926():Record470{const r=new Record470();return r;}
function $get4928(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4929(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4931(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4935(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4936(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4937():Record511{const r=new Record511();return r;}
function $get4939(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4941(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4943(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4946(a0:f64):Record1714{const r=new Record1714();r.v_length=a0;return r;}
function $from4948(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4950(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4951(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4952(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4954(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4955(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4956(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4957(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4958(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4959():Record2634{const r=new Record2634();return r;}
function $array4960(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4967(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4969(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4974(a0:f64,a1:f64):Record3803{const r=new Record3803();r.v_y=a0;r.v_a=a1;return r;}
function $get4986(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4987(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4989(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4995(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4996(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4997(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4999(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5002(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5007(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5008(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5009(a0:f64,a1:f64,a2:f64):Record1791{const r=new Record1791();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5010(a0:f64,a1:f64,a2:f64):Record1803{const r=new Record1803();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5012(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1848|null,a12:f64,a13:f64):Record1848|null{const r=new Record1848();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5014(a:Array<Record1848|null>,i:f64):Record1848|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5021(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5023(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5024(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5025(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5026(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5027(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5028():Record1813{const r=new Record1813();return r;}
function $get5033(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5034(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5035(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5037(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5040(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5043(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5048(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5051(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5055(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5059(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5062(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5063(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5064(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5065(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5066(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5068(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5069(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5070(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5073(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}

export function drawNative(time:f64):void{const o=new Record1227();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_1032(canvas,time%2,o);scene_draw_1034(canvas,time%2,o);}
