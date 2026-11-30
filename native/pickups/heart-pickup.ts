// Native port of pickups/heart-pickup; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1711{v_length:f64=NaN;}
class Record2631{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record985{v_f:ScratchFrame=changetype<ScratchFrame>(0);v_q:f64=NaN;v_tmp:Uint32Array=changetype<Uint32Array>(0);constructor(shared_w_848:f64=64.0,shared_h_849:f64=64.0){(this.v_f = createFrame(shared_w_848,shared_h_849));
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
return (($logical4879=($logical4878=($logical4877=(shared_i_873 < f64(0.0)),$logical4877?true:(shared_j_875 < f64(0.0))),$logical4878?true:(shared_i_873 >= f64(shared_f_871.w))),$logical4879?true:(shared_j_875 >= f64(shared_f_871.h)))?-(1.0):(f64((f64(shared_j_875) * f64(shared_f_871.w))) + f64(shared_i_873)));
return NaN;}
get(shared_x_883:f64=NaN,shared_y_884:f64=NaN):f64{let shared_i_886:f64=this.idx(shared_x_883,shared_y_884);
return ((shared_i_886 < f64(0.0))?0.0:$get4880(this.v_f.color,shared_i_886));
return NaN;}
set(shared_x_895:f64=NaN,shared_y_896:f64=NaN,shared_c_897:f64=NaN):void{let shared_i_899:f64=this.idx(shared_x_895,shared_y_896);
if((shared_i_899 >= f64(0.0)))this.v_f.color[i32(shared_i_899)]=colorBits(shared_c_897);}
fill(shared_x0_910:f64=NaN,shared_y0_911:f64=NaN,shared_x1_912:f64=NaN,shared_y1_913:f64=NaN,shared_fn_914:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0)):void{{let shared_y_916:f64=Math.floor(shared_y0_911);for(;(shared_y_916 <= f64(shared_y1_913));shared_y_916++){let shared_x_918:f64=Math.floor(shared_x0_910);for(;(shared_x_918 <= f64(shared_x1_912));shared_x_918++){let shared_c_920:f64=shared_fn_914((f64(shared_x_918) + f64(0.5)),(f64(shared_y_916) + f64(0.5)));
if(truth(shared_c_920))this.set(shared_x_918,shared_y_916,shared_c_920);}}}}
outline(shared_c_928:f64=NaN,shared_corners_929:bool=false):Record985{let shared_f_931:ScratchFrame=this.v_f;let shared_C_933:Uint32Array=shared_f_931.color;let shared_T_935:Uint32Array=this.v_tmp;let shared_w_937:f64=shared_f_931.w;let shared_h_939:f64=shared_f_931.h;
shared_T_935.fill(colorBits(0.0));
{let shared_j_941:f64=0.0;for(;(shared_j_941 < f64(shared_h_939));shared_j_941++){let shared_i_943:f64=0.0;for(;(shared_i_943 < f64(shared_w_937));shared_i_943++){let shared_k_945:f64=(f64((f64(shared_j_941) * f64(shared_w_937))) + f64(shared_i_943));
if(truth($get4881(shared_C_933,shared_k_945)))continue;
let shared_n_947:f64=($logical4892=($logical4889=($logical4886=(($logical4883=(shared_i_943 > f64(0.0)),$logical4883?$get4882(shared_C_933,(f64(shared_k_945) - f64(1.0))):0.0)),truth($logical4886)?$logical4886:(($logical4885=(shared_i_943 < f64((f64(shared_w_937) - f64(1.0)))),$logical4885?$get4884(shared_C_933,(f64(shared_k_945) + f64(1.0))):0.0))),truth($logical4889)?$logical4889:(($logical4888=(shared_j_941 > f64(0.0)),$logical4888?$get4887(shared_C_933,(f64(shared_k_945) - f64(shared_w_937))):0.0))),truth($logical4892)?$logical4892:(($logical4891=(shared_j_941 < f64((f64(shared_h_939) - f64(1.0)))),$logical4891?$get4890(shared_C_933,(f64(shared_k_945) + f64(shared_w_937))):0.0)));
if(($logical4893=!(truth(shared_n_947)),$logical4893?shared_corners_929:false))(shared_n_947 = ($logical4908=($logical4904=($logical4900=(($logical4896=($logical4894=(shared_i_943 > f64(0.0)),$logical4894?(shared_j_941 > f64(0.0)):false),$logical4896?$get4895(shared_C_933,(f64((f64(shared_k_945) - f64(shared_w_937))) - f64(1.0))):0.0)),truth($logical4900)?$logical4900:(($logical4899=($logical4897=(shared_i_943 < f64((f64(shared_w_937) - f64(1.0)))),$logical4897?(shared_j_941 > f64(0.0)):false),$logical4899?$get4898(shared_C_933,(f64((f64(shared_k_945) - f64(shared_w_937))) + f64(1.0))):0.0))),truth($logical4904)?$logical4904:(($logical4903=($logical4901=(shared_i_943 > f64(0.0)),$logical4901?(shared_j_941 < f64((f64(shared_h_939) - f64(1.0)))):false),$logical4903?$get4902(shared_C_933,(f64((f64(shared_k_945) + f64(shared_w_937))) - f64(1.0))):0.0))),truth($logical4908)?$logical4908:(($logical4907=($logical4905=(shared_i_943 < f64((f64(shared_w_937) - f64(1.0)))),$logical4905?(shared_j_941 < f64((f64(shared_h_939) - f64(1.0)))):false),$logical4907?$get4906(shared_C_933,(f64((f64(shared_k_945) + f64(shared_w_937))) + f64(1.0))):0.0))));
if(truth(shared_n_947))shared_T_935[i32(shared_k_945)]=colorBits(shared_c_928);}}}
{let shared_k_949:f64=0.0;for(;(shared_k_949 < f64((f64(shared_w_937) * f64(shared_h_939))));shared_k_949++)if(truth($get4909(shared_T_935,shared_k_949)))shared_C_933[i32(shared_k_949)]=colorBits($get4910(shared_T_935,shared_k_949));}
return this;
return changetype<Record985>(0);}
map(shared_fn_956:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0)):Record985{let shared_f_958:ScratchFrame=this.v_f;let shared_C_960:Uint32Array=shared_f_958.color;
{let shared_k_962:f64=0.0;for(;(shared_k_962 < f64(shared_C_960.length));shared_k_962++)if(truth($get4911(shared_C_960,shared_k_962)))shared_C_960[i32(shared_k_962)]=colorBits(($logical4914=shared_fn_956((f64(((f64(shared_k_962) % f64(shared_f_958.w)))) + f64(shared_f_958.ox)),(f64(Math.floor((f64(shared_k_962) / f64(shared_f_958.w)))) + f64(shared_f_958.oy)),$get4912(shared_C_960,shared_k_962)),truth($logical4914)?$logical4914:$get4913(shared_C_960,shared_k_962)));}
return this;
return changetype<Record985>(0);}
draw(shared_p_972:Writer=changetype<Writer>(0),shared_dx_973:f64=0.0,shared_dy_974:f64=0.0,shared_a_975:f64=1.0,shared_clip_976:Array<f64>|null=null):Record985{let shared_f_978:ScratchFrame=this.v_f;let shared_C_980:Uint32Array=shared_f_978.color;
{let shared_k_982:f64=0.0;for(;(shared_k_982 < f64(shared_C_980.length));shared_k_982++){if(!(truth($get4915(shared_C_980,shared_k_982))))continue;
let shared_x_984:f64=(f64((f64(((f64(shared_k_982) % f64(shared_f_978.w)))) + f64(shared_f_978.ox))) + f64(shared_dx_973));
if(($logical4919=shared_clip_976,(changetype<usize>($logical4919)!=0)?(($logical4918=(shared_x_984 < f64($get4916(shared_clip_976,0.0))),$logical4918?true:(shared_x_984 >= f64($get4917(shared_clip_976,1.0))))):false))continue;
shared_p_972.dot(shared_x_984,(f64((f64(Math.floor((f64(shared_k_982) / f64(shared_f_978.w)))) + f64(shared_f_978.oy))) + f64(shared_dy_974)),$get4920(shared_C_980,shared_k_982),shared_a_975);}}
return this;
return changetype<Record985>(0);}}
class Record992{v_bevel:f64=NaN;v_light:Array<f64>=changetype<Array<f64>>(0);v_clip:((a0:f64,a1:f64)=>f64)|null=null;}
class Record1224{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record4245{v_a:f64=NaN;v_b:f64=NaN;}
class Record4275{v_a:f64=NaN;}
class support_Class616{v_list:Array<Record1845|null>=changetype<Array<Record1845|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1810=$object4938()){(this.v_list = []);
(this.v_ground = ($nullish4939=support_opts_622.v_ground,($nullish4939==null?(support_fn625):$nullish4939)));}
add(support_b_632:Record1845|null=null):void{let support_life_634:f64=($nullish4921=support_b_632!.v_life,(isNaN($nullish4921)?1.0:$nullish4921));
this.v_list.push($object4922(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1845|null=$get4924(this.v_list,support_i_646);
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
if(($logical4926=($logical4925=(support_b_648!.v_g <= f64(0.0)),$logical4925?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4926?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4927=(support_b_648!.v_bounce > f64(0.0)),$logical4927?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4928=this.v_list;for(let $i4929:i32=0;$i4929<$items4928.length;$i4929++){let support_b_660:Record1845|null=$items4928[$i4929];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4931(((($nullish4932=support_b_660!.v_ramp,($nullish4932==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4932))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4933(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4934(support_R_670,(f64(support_n_672) - f64(1.0))):$get4935(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4936(support_R_670,(f64(support_n_672) - f64(3.0))):$get4937(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1788{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1800{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1845{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1810{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4792:bool=false;
let $logical4801:f64=NaN;
let $logical4802:f64=NaN;
let $logical4821:bool=false;
let $nullish4829:f64=NaN;
let $nullish4830:f64=NaN;
let $logical4831:bool=false;
let $logical4832:bool=false;
let $logical4833:bool=false;
let $logical4834:bool=false;
let $logical4836:bool=false;
let $logical4838:bool=false;
let $logical4839:bool=false;
let $logical4842:((a0:f64,a1:f64)=>f64)|null=null;
let $logical4843:bool=false;
let $logical4844:f64=NaN;
let $logical4848:bool=false;
let $logical4849:bool=false;
let $logical4850:bool=false;
let $logical4869:bool=false;
let $logical4877:bool=false;
let $logical4878:bool=false;
let $logical4879:bool=false;
let $logical4883:bool=false;
let $logical4885:bool=false;
let $logical4886:f64=NaN;
let $logical4888:bool=false;
let $logical4889:f64=NaN;
let $logical4891:bool=false;
let $logical4892:f64=NaN;
let $logical4893:bool=false;
let $logical4894:bool=false;
let $logical4896:bool=false;
let $logical4897:bool=false;
let $logical4899:bool=false;
let $logical4900:f64=NaN;
let $logical4901:bool=false;
let $logical4903:bool=false;
let $logical4904:f64=NaN;
let $logical4905:bool=false;
let $logical4907:bool=false;
let $logical4908:f64=NaN;
let $logical4914:f64=NaN;
let $logical4918:bool=false;
let $logical4919:Array<f64>|null=null;
let $nullish4921:f64=NaN;
let $logical4925:bool=false;
let $logical4926:bool=false;
let $logical4927:bool=false;
let $nullish4930:Array<f64>=changetype<Array<f64>>(0);
let $nullish4932:Array<f64>=changetype<Array<f64>>(0);
let $nullish4939:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_cy_1201:f64=NaN;
let scene_sy_1199:f64=NaN;
let scene_sx_1197:f64=NaN;
let scene_C_1189:Array<f64>=changetype<Array<f64>>(0);
let scene_y_1158:f64=NaN;
let scene_C_1154:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1150:Writer=changetype<Writer>(0);
let shared_clip_1008:((a0:f64,a1:f64)=>f64)|null=null;
let shared_light_1006:Array<f64>=changetype<Array<f64>>(0);
let shared_bevel_1004:f64=NaN;
let shared_color_1002:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0);
let shared_sdf_1001:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4792=(numbers_t_412 <= f64(numbers_t0_413)),$logical4792?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4793((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4794()):Array<Array<f64>|null>{const $bind4795:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4795.v_jag)?0.22:$bind4795.v_jag);let shape_depth_482:f64=(isNaN($bind4795.v_depth)?5.0:$bind4795.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4796(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4798:Array<f64>|null=$get4797(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4798![0];let shape_ay_495:f64=$bind4798![1];const $bind4800:Array<f64>|null=$get4799(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4800![0];let shape_by_500:f64=$bind4800![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4804(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4801=shape_L_506,truth($logical4801)?$logical4801:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4802=shape_L_506,truth($logical4802)?$logical4802:1.0)))))) * f64(shape_off_508))))],$get4803(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4805()):Array<Array<Array<f64>|null>>{const $bind4806:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4806.v_count)?3.0:$bind4806.v_count);let shape_len_520:f64=(isNaN($bind4806.v_len)?20.0:$bind4806.v_len);let shape_jag_522:f64=(isNaN($bind4806.v_jag)?0.3:$bind4806.v_jag);let shape_spread_524:f64=(isNaN($bind4806.v_spread)?0.9:$bind4806.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4808:Array<f64>|null=$get4807(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4808![0];let shape_y_535:f64=$bind4808![1];const $bind4810:Array<f64>|null=$get4809(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4810![0];let shape_py_540:f64=$bind4810![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4811(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4816(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4818((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4819(support_R_704,(f64(support_n_706) - f64(2.0))):$get4820(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4821=(support_r_736 <= f64(0.0)),$logical4821?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4822((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4823(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4824(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4825(support_R_747,(f64(support_n_749) - f64(3.0))):$get4826(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2631=$object4827()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4828((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4829=support_opts_783.v_a,(isNaN($nullish4829)?1.0:$nullish4829));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4830=support_opts_783.v_glint,(isNaN($nullish4830)?-(1.0):$nullish4830));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4834=($logical4832=($logical4831=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4831?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4832?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4834?true:(($logical4833=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4833?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4835(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4836=(support_glint_802 >= f64(0.0)),$logical4836?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4837(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4839=($logical4838=(support_u_813 >= f64(0.0)),$logical4838?(support_u_813 <= f64(1.0)):false),$logical4839?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_pillow_833(shared_L_996:Record985=changetype<Record985>(0),shared_x0_997:f64=NaN,shared_y0_998:f64=NaN,shared_x1_999:f64=NaN,shared_y1_1000:f64=NaN,$arg5:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg6:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0),$arg7:Record992=$object4840()):void{shared_sdf_1001=$arg5;shared_color_1002=$arg6;const $bind4841:Record992=$arg7;shared_bevel_1004=(isNaN($bind4841.v_bevel)?3.0:$bind4841.v_bevel);shared_light_1006=($bind4841.v_light==null?[-(0.5),-(0.6),0.62]:$bind4841.v_light);shared_clip_1008=($bind4841.v_clip==null?null:$bind4841.v_clip);shared_L_996.fill(shared_x0_997,shared_y0_998,shared_x1_999,shared_y1_1000,shared_fn1013);}
function shared_fn1013(shared_x_1014:f64=NaN,shared_y_1015:f64=NaN):f64{let shared_d_1017:f64=shared_sdf_1001(shared_x_1014,shared_y_1015);
if(truth(($logical4843=(shared_d_1017 > f64(0.0)),$logical4843?1.0:(($logical4842=shared_clip_1008,(changetype<usize>($logical4842)!=0)?shared_clip_1008!(shared_x_1014,shared_y_1015):0.0)))))return 0.0;
let shared_e_1019:f64=-(shared_d_1017);
let shared_gx_1021:f64=(f64(shared_sdf_1001((f64(shared_x_1014) + f64(0.5)),shared_y_1015)) - f64(shared_sdf_1001((f64(shared_x_1014) - f64(0.5)),shared_y_1015)));let shared_gy_1023:f64=(f64(shared_sdf_1001(shared_x_1014,(f64(shared_y_1015) + f64(0.5)))) - f64(shared_sdf_1001(shared_x_1014,(f64(shared_y_1015) - f64(0.5)))));
let shared_gl_1025:f64=($logical4844=hypot(shared_gx_1021,shared_gy_1023),truth($logical4844)?$logical4844:1.0);
(shared_gx_1021 /= shared_gl_1025);
(shared_gy_1023 /= shared_gl_1025);
let shared_k_1027:f64=(f64(Math.max(0.0,(f64(1.0) - f64((f64(shared_e_1019) / f64(shared_bevel_1004)))))) * f64(1.25));let shared_sn_1029:f64=sin(shared_k_1027);let shared_cs_1031:f64=cos(shared_k_1027);
return shared_color_1002((f64((f64((f64((f64(shared_gx_1021) * f64(shared_sn_1029))) * f64($get4845(shared_light_1006,0.0)))) + f64((f64((f64(shared_gy_1023) * f64(shared_sn_1029))) * f64($get4846(shared_light_1006,1.0)))))) + f64((f64(shared_cs_1031) * f64($get4847(shared_light_1006,2.0))))),shared_e_1019,shared_x_1014,shared_y_1015);
return NaN;}
function shared_heartSdf_835(shared_x_1041:f64=NaN,shared_y_1042:f64=NaN,shared_cx_1043:f64=NaN,shared_cy_1044:f64=NaN,shared_w_1045:f64=NaN,shared_h_1046:f64=shared_w_1045):f64{let shared_S_1048:f64=(f64(shared_w_1045) / f64(1.14));let shared_X_1050:f64=(f64(((f64(shared_x_1041) - f64(shared_cx_1043)))) / f64(shared_S_1048));let shared_Y_1052:f64=(f64((f64(-(((f64(shared_y_1042) - f64(shared_cy_1044))))) / f64(((f64(shared_h_1046) / f64(1.14)))))) + f64(0.12));
let shared_q_1054:f64=(f64((f64((f64(shared_X_1050) * f64(shared_X_1050))) + f64((f64(shared_Y_1052) * f64(shared_Y_1052))))) - f64(1.0));let shared_f_1056:f64=(f64((f64((f64(shared_q_1054) * f64(shared_q_1054))) * f64(shared_q_1054))) - f64((f64((f64((f64((f64(shared_X_1050) * f64(shared_X_1050))) * f64(shared_Y_1052))) * f64(shared_Y_1052))) * f64(shared_Y_1052))));
let shared_gx_1058:f64=(f64((f64((f64((f64(6.0) * f64(shared_X_1050))) * f64(shared_q_1054))) * f64(shared_q_1054))) - f64((f64((f64((f64((f64(2.0) * f64(shared_X_1050))) * f64(shared_Y_1052))) * f64(shared_Y_1052))) * f64(shared_Y_1052))));let shared_gy_1060:f64=(f64((f64((f64((f64(6.0) * f64(shared_Y_1052))) * f64(shared_q_1054))) * f64(shared_q_1054))) - f64((f64((f64((f64((f64(3.0) * f64(shared_X_1050))) * f64(shared_X_1050))) * f64(shared_Y_1052))) * f64(shared_Y_1052))));
return (f64(((f64(shared_f_1056) / f64(Math.max(hypot(shared_gx_1058,shared_gy_1060),0.6))))) * f64(shared_S_1048));
return NaN;}
function shared_blobShadow_837(shared_p_1070:Writer=changetype<Writer>(0),shared_x_1071:f64=NaN,shared_rx_1072:f64=NaN,shared_k_1073:f64=1.0,shared_y_1074:f64=0.0):void{if(($logical4848=(shared_rx_1072 < f64(0.8)),$logical4848?true:(shared_k_1073 <= f64(0.0))))return;
{let shared_i_1076:f64=Math.floor((f64(shared_x_1071) - f64(shared_rx_1072)));for(;(shared_i_1076 <= f64(Math.ceil((f64(shared_x_1071) + f64(shared_rx_1072)))));shared_i_1076++){let shared_u_1078:f64=(f64(Math.abs((f64((f64(shared_i_1076) + f64(0.5))) - f64(shared_x_1071)))) / f64(shared_rx_1072));
if((shared_u_1078 > f64(1.0)))continue;
let shared_a_1080:f64=(f64(shared_k_1073) * f64(((f64(1.0) - f64((f64(shared_u_1078) * f64(shared_u_1078)))))));
shared_p_1070.dot(shared_i_1076,shared_y_1074,shared_INK_1062,(f64(shared_a_1080) * f64(1.1)));
if((shared_u_1078 < f64(0.6)))shared_p_1070.dot(shared_i_1076,(f64(shared_y_1074) + f64(1.0)),shared_INK_1062,(f64(shared_a_1080) * f64(0.6)));}}}
function shared_glint_839(shared_p_1090:Writer=changetype<Writer>(0),shared_x_1091:f64=NaN,shared_y_1092:f64=NaN,shared_arm_1093:f64=NaN,shared_c_1094:f64=NaN,shared_k_1095:f64=0.4,shared_tip_1096:f64=scale(shared_c_1094,0.8)):void{let shared_n_1098:f64=round(shared_arm_1093);let shared_X_1100:f64=Math.floor(shared_x_1091);let shared_Y_1102:f64=Math.floor(shared_y_1092);
if((shared_n_1098 < f64(0.0)))return;
{let shared_d_1104:f64=1.0;for(;(shared_d_1104 <= f64(shared_n_1098));shared_d_1104++){let shared_cc_1106:f64=(($logical4849=(shared_d_1104 == shared_n_1098),$logical4849?(shared_n_1098 > f64(1.0)):false)?shared_tip_1096:shared_c_1094);
(((shared_p_1090.px((f64(shared_X_1100) + f64(shared_d_1104)),shared_Y_1102,shared_cc_1106) , shared_p_1090.px((f64(shared_X_1100) - f64(shared_d_1104)),shared_Y_1102,shared_cc_1106)) , shared_p_1090.px(shared_X_1100,(f64(shared_Y_1102) + f64(shared_d_1104)),shared_cc_1106)) , shared_p_1090.px(shared_X_1100,(f64(shared_Y_1102) - f64(shared_d_1104)),shared_cc_1106));}}
shared_p_1090.px(shared_X_1100,shared_Y_1102,((shared_n_1098 > f64(0.0))?WHITE:shared_c_1094));
shared_p_1090.glow((f64(shared_X_1100) + f64(0.5)),(f64(shared_Y_1102) + f64(0.5)),(f64(3.0) + f64((f64(shared_n_1098) * f64(2.5)))),shared_c_1094,shared_k_1095);}
function scene_fn1132(scene_ph_1133:f64=NaN,scene_at_1134:f64=NaN,scene_s_1135:f64=NaN):f64{let scene_u_1137:f64=(f64(scene_ph_1133) - f64(scene_at_1134));
if(($logical4850=(scene_u_1137 < f64(0.0)),$logical4850?true:(scene_u_1137 > f64(0.3))))return 0.0;
return (f64((f64(scene_s_1135) * f64(exp((f64(-(scene_u_1137)) * f64(16.0)))))) * f64(cos((f64(scene_u_1137) * f64(34.0)))));
return NaN;}
function scene_fn1143(scene_ph_1144:f64=NaN):f64{return (f64((f64(scene_beat_1126(scene_ph_1144,scene_LUB_1122,1.0)) + f64(scene_beat_1126(scene_ph_1144,scene_DUB_1124,0.55)))) + f64(scene_beat_1126((f64(scene_ph_1144) + f64(1.0)),scene_LUB_1122,1.0)));
return NaN;}
function scene_drawBack_1108($arg0:Writer=changetype<Writer>(0),scene_t_1151:f64=NaN,scene_o_1152:Record1224=changetype<Record1224>(0)):void{scene_p_1150=$arg0;scene_C_1154=fit(scene_o_1152.v_palette,8.0);let scene_ph_1156:f64=(f64(scene_t_1151) / f64(1.2));scene_y_1158=(f64(-(scene_HOVER_1114)) - f64((f64(1.2) * f64(sin((f64(scene_ph_1156) * f64(TAU)))))));
shared_blobShadow_837(scene_p_1150,0.0,(f64(8.0) + f64((f64(1.5) * f64(scene_pulse_1139(scene_ph_1156))))),0.8);
$cycle4851(scene_t_1151,1.2,4.0,scene_o_1152.v_seed,0.95,scene_fn1165);}
function scene_fn1165(scene_age_1166:f64=NaN,scene_life_1167:f64=NaN,scene_r_1168:Rng=changetype<Rng>(0),scene_i_1169:f64=NaN):void{let scene_side_1171:f64=(truth((f64(scene_i_1169) % f64(2.0)))?1.0:-(1.0));let scene_k_1173:f64=(f64(scene_age_1166) / f64(scene_life_1167));
let scene_x_1175:f64=(f64((f64(scene_side_1171) * f64(((f64(scene_r_1168.range(2.0,5.0)) + f64((f64(scene_age_1166) * f64(scene_r_1168.range(9.0,15.0))))))))) + f64((f64(sin((f64((f64(scene_age_1166) * f64(7.0))) + f64(scene_r_1168.range(0.0,TAU))))) * f64(1.5))));let scene_yy_1177:f64=(f64((f64(scene_y_1158) - f64(5.0))) - f64((f64(scene_age_1166) * f64(scene_r_1168.range(14.0,19.0)))));
let scene_a_1179:f64=(f64(Math.min(1.0,(f64(scene_age_1166) / f64(0.12)))) * f64(((f64(1.0) - f64((f64(scene_k_1173) * f64(scene_k_1173)))))));
$sprite4857(scene_p_1150,scene_MINI_1120,$object4858(((scene_k_1173 < f64(0.5))?$get4859(scene_C_1154,5.0):$get4860(scene_C_1154,4.0)),((scene_k_1173 < f64(0.3))?WHITE:$get4861(scene_C_1154,6.0))),round((f64(scene_x_1175) - f64(2.5))),round((f64(scene_yy_1177) - f64(2.0))),$object4862((f64(scene_a_1179) * f64(1.3))));
scene_p_1150.glow(scene_x_1175,scene_yy_1177,5.0,$get4863(scene_C_1154,4.0),(f64(0.3) * f64(scene_a_1179)));}
function scene_draw_1110(scene_p_1185:Writer=changetype<Writer>(0),scene_t_1186:f64=NaN,scene_o_1187:Record1224=changetype<Record1224>(0)):void{scene_C_1189=fit(scene_o_1187.v_palette,8.0);let scene_ph_1191:f64=(f64(scene_t_1186) / f64(1.2));let scene_y_1193:f64=(f64(-(scene_HOVER_1114)) - f64((f64(1.2) * f64(sin((f64(scene_ph_1191) * f64(TAU)))))));let scene_b_1195:f64=scene_pulse_1139(scene_ph_1191);
scene_sx_1197=(f64(1.0) + f64((f64(0.16) * f64(scene_b_1195))));scene_sy_1199=(f64(1.0) - f64((f64(0.13) * f64(scene_b_1195))));scene_cy_1201=round(scene_y_1193);
scene_p_1185.glow(0.0,scene_cy_1201,(f64(22.0) + f64((f64(6.0) * f64(Math.max(0.0,scene_b_1195))))),$get4864(scene_C_1189,4.0),(f64(0.26) + f64((f64(0.3) * f64(Math.max(0.0,scene_b_1195))))));
scene_L_1112.begin(-(20.0),(f64(scene_cy_1201) - f64(20.0)));
shared_pillow_833(scene_L_1112,-(12.0),(f64(scene_cy_1201) - f64(11.0)),12.0,(f64(scene_cy_1201) + f64(11.0)),scene_fn1206,scene_fn1213,$object4865(3.6));
scene_L_1112.outline(scene_INK_1118).draw(scene_p_1185);
let scene_u_1217:f64=(f64(((f64(((f64(((f64(scene_ph_1191) - f64(scene_LUB_1122)))) % f64(1.0)))) + f64(1.0)))) % f64(1.0));
if((scene_u_1217 < f64(0.28))){let scene_k_1219:f64=(f64(scene_u_1217) / f64(0.28));let scene_r_1221:f64=(f64(9.0) + f64((f64(8.0) * f64(((f64(1.0) - f64(pow(((f64(1.0) - f64(scene_k_1219))),3.0))))))));
scene_p_1185.ring(0.0,scene_cy_1201,scene_r_1221,1.0,((scene_k_1219 < f64(0.2))?$get4866(scene_C_1189,6.0):$get4867(scene_C_1189,5.0)),(f64(0.85) * f64(((f64(1.0) - f64(scene_k_1219))))));
scene_p_1185.glowRing(0.0,scene_cy_1201,scene_r_1221,4.0,$get4868(scene_C_1189,4.0),(f64(0.25) * f64(((f64(1.0) - f64(scene_k_1219))))));}
let scene_g_1223:f64=(f64(((f64(((f64(((f64((f64(scene_ph_1191) - f64(scene_LUB_1122))) - f64(0.08)))) % f64(0.5)))) + f64(0.5)))) % f64(0.5));
if((scene_g_1223 < f64(0.12)))shared_glint_839(scene_p_1185,-(3.5),(f64(scene_cy_1201) - f64(4.0)),(f64(2.6) * f64(sin((f64(((f64(scene_g_1223) / f64(0.12)))) * f64(Math.PI))))),WHITE,0.45);}
function scene_fn1206(scene_x_1207:f64=NaN,scene_yy_1208:f64=NaN):f64{return shared_heartSdf_835(scene_x_1207,scene_yy_1208,0.0,scene_cy_1201,(f64(scene_W_1116) * f64(scene_sx_1197)),(f64(scene_W_1116) * f64(scene_sy_1199)));
return NaN;}
function scene_fn1213(scene_lt_1214:f64=NaN,scene_e_1215:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN):f64{if(($logical4869=(scene_lt_1214 > f64(0.92)),$logical4869?(scene_e_1215 > f64(1.2)):false))return WHITE;
return ((scene_lt_1214 > f64(0.8))?$get4870(scene_C_1189,6.0):((scene_lt_1214 > f64(0.6))?$get4871(scene_C_1189,5.0):((scene_lt_1214 > f64(0.38))?$get4872(scene_C_1189,4.0):((scene_lt_1214 > f64(0.12))?$get4873(scene_C_1189,3.0):$get4874(scene_C_1189,2.0)))));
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
let support_PF_612:Record1788=$object4875(1.0,2.0,4.0);
let support_B_614:Record1800=$object4876(0.0,1.0,2.0);
let shared_INK_1062:f64=hex(-15464437.0);
let scene_L_1112:Record985=new Record985(40.0,40.0);let scene_HOVER_1114:f64=18.0;let scene_W_1116:f64=7.2;let scene_INK_1118:f64=hex(-15989230.0);
let scene_MINI_1120:Array<string>=[".a.a.","abbba",".aba.","..a.."];
let scene_LUB_1122:f64=0.04;let scene_DUB_1124:f64=0.24;
let scene_beat_1126:((a0:f64,a1:f64,a2:f64)=>f64)=scene_fn1132;
let scene_pulse_1139:((a0:f64)=>f64)=scene_fn1143;
function $array4793(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4794():Record470{const r=new Record470();return r;}
function $get4796(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4797(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4799(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4803(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4804(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4805():Record511{const r=new Record511();return r;}
function $get4807(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4809(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4811(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4814(a0:f64):Record1711{const r=new Record1711();r.v_length=a0;return r;}
function $from4816(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4818(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4819(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4820(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4822(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4823(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4824(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4825(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4827():Record2631{const r=new Record2631();return r;}
function $array4828(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4835(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4837(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4840():Record992{const r=new Record992();return r;}
function $get4845(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4846(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4847(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4851(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4853(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4854(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4855(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4852(a0:f64,a1:f64):Record4245{const r=new Record4245();r.v_a=a0;r.v_b=a1;return r;}
function $object4856(a0:f64):Record4275{const r=new Record4275();r.v_a=a0;return r;}
function $sprite4857(p:Writer,rows:Array<string>,pal:Record4245,x:f64,y:f64,opts:Record4275):void{p.sprite(rows!,[97.0,pal.v_a,98.0,pal.v_b],x,y,NaN,(isNaN(opts.v_a)?1.0:opts.v_a),1.0,false,false);}
function $get4859(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4860(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4861(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4858(a0:f64,a1:f64):Record4245{const r=new Record4245();r.v_a=a0;r.v_b=a1;return r;}
function $object4862(a0:f64):Record4275{const r=new Record4275();r.v_a=a0;return r;}
function $get4863(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4864(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4865(a0:f64):Record992{const r=new Record992();r.v_bevel=a0;return r;}
function $get4866(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4867(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4868(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4870(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4871(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4872(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4873(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4874(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4875(a0:f64,a1:f64,a2:f64):Record1788{const r=new Record1788();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4876(a0:f64,a1:f64,a2:f64):Record1800{const r=new Record1800();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $get4880(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4881(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4882(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4884(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4887(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4890(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4895(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4898(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4902(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4906(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4909(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4910(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4911(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4912(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4913(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4915(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4916(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4917(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4920(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4922(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1845|null,a12:f64,a13:f64):Record1845|null{const r=new Record1845();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4924(a:Array<Record1845|null>,i:f64):Record1845|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4931(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4933(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4934(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4935(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4936(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4937(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4938():Record1810{const r=new Record1810();return r;}

export function drawNative(time:f64):void{const o=new Record1224();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_1108(canvas,time%1.2,o);scene_draw_1110(canvas,time%1.2,o);}
