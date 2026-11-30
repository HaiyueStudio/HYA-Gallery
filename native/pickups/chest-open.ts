// Native port of pickups/chest-open; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2252{v_length:f64=NaN;}
class Record3172{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record4688{v_f:ScratchFrame=changetype<ScratchFrame>(0);v_q:f64=NaN;v_tmp:Uint32Array=changetype<Uint32Array>(0);constructor(shared_w_850:f64=64.0,shared_h_851:f64=64.0){(this.v_f = createFrame(shared_w_850,shared_h_851));
(this.v_q = 0.0);
(this.v_tmp = new Uint32Array(i32((f64(shared_w_850) * f64(shared_h_851)))));}
begin(shared_x0_859:f64=NaN,shared_y0_860:f64=NaN):f64{let shared_f_862:ScratchFrame=this.v_f;
(shared_f_862.ox = Math.floor(shared_x0_859));
(shared_f_862.oy = Math.floor(shared_y0_860));
shared_f_862.color.fill(colorBits(0.0));
shared_f_862.light.fill(colorBits(0.0));
return this.v_q;
return NaN;}
idx(shared_x_870:f64=NaN,shared_y_871:f64=NaN):f64{let shared_f_873:ScratchFrame=this.v_f;let shared_i_875:f64=(f64(Math.floor(shared_x_870)) - f64(shared_f_873.ox));let shared_j_877:f64=(f64(Math.floor(shared_y_871)) - f64(shared_f_873.oy));
return (($logical10041=($logical10040=($logical10039=(shared_i_875 < f64(0.0)),$logical10039?true:(shared_j_877 < f64(0.0))),$logical10040?true:(shared_i_875 >= f64(shared_f_873.w))),$logical10041?true:(shared_j_877 >= f64(shared_f_873.h)))?-(1.0):(f64((f64(shared_j_877) * f64(shared_f_873.w))) + f64(shared_i_875)));
return NaN;}
get(shared_x_885:f64=NaN,shared_y_886:f64=NaN):f64{let shared_i_888:f64=this.idx(shared_x_885,shared_y_886);
return ((shared_i_888 < f64(0.0))?0.0:$get10042(this.v_f.color,shared_i_888));
return NaN;}
set(shared_x_897:f64=NaN,shared_y_898:f64=NaN,shared_c_899:f64=NaN):void{let shared_i_901:f64=this.idx(shared_x_897,shared_y_898);
if((shared_i_901 >= f64(0.0)))this.v_f.color[i32(shared_i_901)]=colorBits(shared_c_899);}
fill(shared_x0_912:f64=NaN,shared_y0_913:f64=NaN,shared_x1_914:f64=NaN,shared_y1_915:f64=NaN,shared_fn_916:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0)):void{{let shared_y_918:f64=Math.floor(shared_y0_913);for(;(shared_y_918 <= f64(shared_y1_915));shared_y_918++){let shared_x_920:f64=Math.floor(shared_x0_912);for(;(shared_x_920 <= f64(shared_x1_914));shared_x_920++){let shared_c_922:f64=shared_fn_916((f64(shared_x_920) + f64(0.5)),(f64(shared_y_918) + f64(0.5)));
if(truth(shared_c_922))this.set(shared_x_920,shared_y_918,shared_c_922);}}}}
outline(shared_c_930:f64=NaN,shared_corners_931:bool=false):Record4688{let shared_f_933:ScratchFrame=this.v_f;let shared_C_935:Uint32Array=shared_f_933.color;let shared_T_937:Uint32Array=this.v_tmp;let shared_w_939:f64=shared_f_933.w;let shared_h_941:f64=shared_f_933.h;
shared_T_937.fill(colorBits(0.0));
{let shared_j_943:f64=0.0;for(;(shared_j_943 < f64(shared_h_941));shared_j_943++){let shared_i_945:f64=0.0;for(;(shared_i_945 < f64(shared_w_939));shared_i_945++){let shared_k_947:f64=(f64((f64(shared_j_943) * f64(shared_w_939))) + f64(shared_i_945));
if(truth($get10043(shared_C_935,shared_k_947)))continue;
let shared_n_949:f64=($logical10054=($logical10051=($logical10048=(($logical10045=(shared_i_945 > f64(0.0)),$logical10045?$get10044(shared_C_935,(f64(shared_k_947) - f64(1.0))):0.0)),truth($logical10048)?$logical10048:(($logical10047=(shared_i_945 < f64((f64(shared_w_939) - f64(1.0)))),$logical10047?$get10046(shared_C_935,(f64(shared_k_947) + f64(1.0))):0.0))),truth($logical10051)?$logical10051:(($logical10050=(shared_j_943 > f64(0.0)),$logical10050?$get10049(shared_C_935,(f64(shared_k_947) - f64(shared_w_939))):0.0))),truth($logical10054)?$logical10054:(($logical10053=(shared_j_943 < f64((f64(shared_h_941) - f64(1.0)))),$logical10053?$get10052(shared_C_935,(f64(shared_k_947) + f64(shared_w_939))):0.0)));
if(($logical10055=!(truth(shared_n_949)),$logical10055?shared_corners_931:false))(shared_n_949 = ($logical10070=($logical10066=($logical10062=(($logical10058=($logical10056=(shared_i_945 > f64(0.0)),$logical10056?(shared_j_943 > f64(0.0)):false),$logical10058?$get10057(shared_C_935,(f64((f64(shared_k_947) - f64(shared_w_939))) - f64(1.0))):0.0)),truth($logical10062)?$logical10062:(($logical10061=($logical10059=(shared_i_945 < f64((f64(shared_w_939) - f64(1.0)))),$logical10059?(shared_j_943 > f64(0.0)):false),$logical10061?$get10060(shared_C_935,(f64((f64(shared_k_947) - f64(shared_w_939))) + f64(1.0))):0.0))),truth($logical10066)?$logical10066:(($logical10065=($logical10063=(shared_i_945 > f64(0.0)),$logical10063?(shared_j_943 < f64((f64(shared_h_941) - f64(1.0)))):false),$logical10065?$get10064(shared_C_935,(f64((f64(shared_k_947) + f64(shared_w_939))) - f64(1.0))):0.0))),truth($logical10070)?$logical10070:(($logical10069=($logical10067=(shared_i_945 < f64((f64(shared_w_939) - f64(1.0)))),$logical10067?(shared_j_943 < f64((f64(shared_h_941) - f64(1.0)))):false),$logical10069?$get10068(shared_C_935,(f64((f64(shared_k_947) + f64(shared_w_939))) + f64(1.0))):0.0))));
if(truth(shared_n_949))shared_T_937[i32(shared_k_947)]=colorBits(shared_c_930);}}}
{let shared_k_951:f64=0.0;for(;(shared_k_951 < f64((f64(shared_w_939) * f64(shared_h_941))));shared_k_951++)if(truth($get10071(shared_T_937,shared_k_951)))shared_C_935[i32(shared_k_951)]=colorBits($get10072(shared_T_937,shared_k_951));}
return this;
return changetype<Record4688>(0);}
map(shared_fn_958:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0)):Record4688{let shared_f_960:ScratchFrame=this.v_f;let shared_C_962:Uint32Array=shared_f_960.color;
{let shared_k_964:f64=0.0;for(;(shared_k_964 < f64(shared_C_962.length));shared_k_964++)if(truth($get10073(shared_C_962,shared_k_964)))shared_C_962[i32(shared_k_964)]=colorBits(($logical10076=shared_fn_958((f64(((f64(shared_k_964) % f64(shared_f_960.w)))) + f64(shared_f_960.ox)),(f64(Math.floor((f64(shared_k_964) / f64(shared_f_960.w)))) + f64(shared_f_960.oy)),$get10074(shared_C_962,shared_k_964)),truth($logical10076)?$logical10076:$get10075(shared_C_962,shared_k_964)));}
return this;
return changetype<Record4688>(0);}
draw(shared_p_974:Writer=changetype<Writer>(0),shared_dx_975:f64=0.0,shared_dy_976:f64=0.0,shared_a_977:f64=1.0,shared_clip_978:Array<f64>|null=null):Record4688{let shared_f_980:ScratchFrame=this.v_f;let shared_C_982:Uint32Array=shared_f_980.color;
{let shared_k_984:f64=0.0;for(;(shared_k_984 < f64(shared_C_982.length));shared_k_984++){if(!(truth($get10077(shared_C_982,shared_k_984))))continue;
let shared_x_986:f64=(f64((f64(((f64(shared_k_984) % f64(shared_f_980.w)))) + f64(shared_f_980.ox))) + f64(shared_dx_975));
if(($logical10081=shared_clip_978,(changetype<usize>($logical10081)!=0)?(($logical10080=(shared_x_986 < f64($get10078(shared_clip_978,0.0))),$logical10080?true:(shared_x_986 >= f64($get10079(shared_clip_978,1.0))))):false))continue;
shared_p_974.dot(shared_x_986,(f64((f64(Math.floor((f64(shared_k_984) / f64(shared_f_980.w)))) + f64(shared_f_980.oy))) + f64(shared_dy_976)),$get10082(shared_C_982,shared_k_984),shared_a_977);}}
return this;
return changetype<Record4688>(0);}}
class Record5446{v_al:f64=NaN;v_lit:f64=NaN;v_dep:f64=NaN;v_row:f64=NaN;v_out:bool=false;has_v_out:bool=false;v_crest:bool=false;has_v_crest:bool=false;v_seam:bool=false;has_v_seam:bool=false;}
class Record1760{v_palette:Array<f64>=changetype<Array<f64>>(0);v_wood:Array<f64>=changetype<Array<f64>>(0);v_coins:f64=NaN;v_seed:f64=NaN;}
class Record6558{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record6589{v_length:f64=NaN;}
class Record1564{v_d:f64=NaN;v_f:f64=NaN;v_ph:f64=NaN;v_a:f64=NaN;v_len:f64=NaN;v_w:f64=NaN;}
class Record6707{v_gem:bool=false;has_v_gem:bool=false;v_G:Array<f64>|null=null;v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_t0:f64=NaN;v_up:bool=false;has_v_up:bool=false;v_rest:bool=false;has_v_rest:bool=false;v_r:f64=NaN;v_ax:f64=NaN;v_spin:f64=NaN;v_vs:f64=NaN;v_settle:f64=NaN;v_ph:f64=NaN;v_pop:f64=NaN;v_gone:bool=false;has_v_gone:bool=false;}
class Record7192{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record6980{v_dx:f64=NaN;v_hop:f64=NaN;v_lid:f64=NaN;}
class Record7653{v_x:f64=NaN;v_y:f64=NaN;v_t0:f64=NaN;}
class Record8138{v_x:f64=NaN;v_y:f64=NaN;v_c:f64=NaN;v_td:f64=NaN;v_mote:bool=false;has_v_mote:bool=false;v_done:bool=false;has_v_done:bool=false;}
class support_Class616{v_list:Array<Record2386|null>=changetype<Array<Record2386|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record2351=$object10100()){(this.v_list = []);
(this.v_ground = ($nullish10101=support_opts_622.v_ground,($nullish10101==null?(support_fn625):$nullish10101)));}
add(support_b_632:Record2386|null=null):void{let support_life_634:f64=($nullish10083=support_b_632!.v_life,(isNaN($nullish10083)?1.0:$nullish10083));
this.v_list.push($object10084(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record2386|null=$get10086(this.v_list,support_i_646);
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
if(($logical10088=($logical10087=(support_b_648!.v_g <= f64(0.0)),$logical10087?true:(support_b_648!.v_y < f64(support_floor_650))),$logical10088?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical10089=(support_b_648!.v_bounce > f64(0.0)),$logical10089?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items10090=this.v_list;for(let $i10091:i32=0;$i10091<$items10090.length;$i10091++){let support_b_660:Record2386|null=$items10090[$i10091];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array10093(((($nullish10094=support_b_660!.v_ramp,($nullish10094==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish10094))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get10095(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get10096(support_R_670,(f64(support_n_672) - f64(1.0))):$get10097(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get10098(support_R_670,(f64(support_n_672) - f64(3.0))):$get10099(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record2329{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2341{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2386{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2351{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical9754:bool=false;
let $logical9763:f64=NaN;
let $logical9764:f64=NaN;
let $logical9783:bool=false;
let $nullish9791:f64=NaN;
let $nullish9792:f64=NaN;
let $logical9793:bool=false;
let $logical9794:bool=false;
let $logical9795:bool=false;
let $logical9796:bool=false;
let $logical9798:bool=false;
let $logical9800:bool=false;
let $logical9801:bool=false;
let $logical9802:bool=false;
let $logical9803:bool=false;
let $logical9804:bool=false;
let $logical9805:f64=NaN;
let $logical9808:bool=false;
let $logical9809:bool=false;
let $logical9813:bool=false;
let $logical9815:bool=false;
let $logical9822:bool=false;
let $logical9823:bool=false;
let $logical9824:bool=false;
let $logical9830:bool=false;
let $logical9831:bool=false;
let $logical9838:bool=false;
let $logical9846:bool=false;
let $logical9847:bool=false;
let $logical9848:Record5446|null=null;
let $logical9853:bool=false;
let $logical9854:Record5446|null=null;
let $logical9857:bool=false;
let $logical9865:bool=false;
let $logical9866:bool=false;
let $logical9867:bool=false;
let $logical9868:bool=false;
let $logical9869:bool=false;
let $logical9870:bool=false;
let $logical9871:bool=false;
let $logical9875:bool=false;
let $logical9887:bool=false;
let $logical9893:bool=false;
let $logical9894:bool=false;
let $logical9896:bool=false;
let $logical9904:bool=false;
let $logical9905:bool=false;
let $logical9908:bool=false;
let $logical9910:bool=false;
let $logical9912:bool=false;
let $logical9954:bool=false;
let $logical9955:bool=false;
let $logical9956:bool=false;
let $logical9964:bool=false;
let $logical9965:bool=false;
let $logical9966:bool=false;
let $logical9969:bool=false;
let $logical9971:bool=false;
let $logical9976:bool=false;
let $logical9983:bool=false;
let $logical9986:bool=false;
let $logical9993:bool=false;
let $logical9995:f64=NaN;
let $logical9998:bool=false;
let $logical10009:bool=false;
let $logical10014:bool=false;
let $logical10017:bool=false;
let $logical10018:bool=false;
let $logical10021:bool=false;
let $logical10032:bool=false;
let $logical10039:bool=false;
let $logical10040:bool=false;
let $logical10041:bool=false;
let $logical10045:bool=false;
let $logical10047:bool=false;
let $logical10048:f64=NaN;
let $logical10050:bool=false;
let $logical10051:f64=NaN;
let $logical10053:bool=false;
let $logical10054:f64=NaN;
let $logical10055:bool=false;
let $logical10056:bool=false;
let $logical10058:bool=false;
let $logical10059:bool=false;
let $logical10061:bool=false;
let $logical10062:f64=NaN;
let $logical10063:bool=false;
let $logical10065:bool=false;
let $logical10066:f64=NaN;
let $logical10067:bool=false;
let $logical10069:bool=false;
let $logical10070:f64=NaN;
let $logical10076:f64=NaN;
let $logical10080:bool=false;
let $logical10081:Array<f64>|null=null;
let $nullish10083:f64=NaN;
let $logical10087:bool=false;
let $logical10088:bool=false;
let $logical10089:bool=false;
let $nullish10092:Array<f64>=changetype<Array<f64>>(0);
let $nullish10094:Array<f64>=changetype<Array<f64>>(0);
let $nullish10101:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_tw_1706:f64=NaN;
let scene_len_1704:f64=NaN;
let scene_dy_1702:f64=NaN;
let scene_dx_1700:f64=NaN;
let scene_oy_1698:f64=NaN;
let scene_ox_1696:f64=NaN;
let scene_k_1694:f64=NaN;
let scene_g_1652:f64=NaN;
let scene_top_1622:f64=NaN;
let scene_f_1620:ScratchFrame=changetype<ScratchFrame>(0);
let scene_rayK_1563:((a0:Record1564)=>f64)=changetype<((a0:Record1564)=>f64)>(0);
let scene_inner_1551:(()=>f64)=changetype<(()=>f64)>(0);
let scene_lidAngle_1536:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_shake_1514:(()=>Record6980)=changetype<(()=>Record6980)>(0);
let scene_poofed_1512:bool=false;
let scene_opened_1510:bool=false;
let scene_t_1508:f64=NaN;
let scene_rays_1471:Array<Record1564>=changetype<Array<Record1564>>(0);
let scene_DUST_1469:f64=NaN;
let scene_dust_1467:Particles=changetype<Particles>(0);
let scene_bits_1465:Array<Record8138>=changetype<Array<Record8138>>(0);
let scene_rings_1463:Array<Record7653|null>=changetype<Array<Record7653|null>>(0);
let scene_loot_1461:Array<Record6707>=changetype<Array<Record6707>>(0);
let scene_lights_1459:Lights=changetype<Lights>(0);
let scene_ps_1457:Particles=changetype<Particles>(0);
let scene_R_1450:Rng=changetype<Rng>(0);
let scene_W_1448:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1446:Array<f64>=changetype<Array<f64>>(0);
let scene_x_1375:f64=NaN;
let scene_g_1358:f64=NaN;
let scene_C_1355:Array<f64>=changetype<Array<f64>>(0);
let scene_g_1326:f64=NaN;
let scene_C_1324:Array<f64>=changetype<Array<f64>>(0);
let shared_pv_1172:f64=NaN;
let shared_tw_1170:f64=NaN;
let shared_ct_1168:f64=NaN;
let shared_n_1164:f64=NaN;
let shared_sa_1162:f64=NaN;
let shared_ca_1160:f64=NaN;
let shared_Y_1158:f64=NaN;
let shared_X_1156:f64=NaN;
let shared_white_1153:bool=false;
let shared_G_1152:Array<f64>|null=null;
let shared_r_1150:f64=NaN;
let shared_face_1108:f64=NaN;
let shared_sa_1106:f64=NaN;
let shared_ca_1104:f64=NaN;
let shared_th_1102:f64=NaN;
let shared_b_1100:f64=NaN;
let shared_Y_1094:f64=NaN;
let shared_X_1092:f64=NaN;
let shared_white_1088:bool=false;
let shared_C_1087:Array<f64>=changetype<Array<f64>>(0);
let shared_r_1084:f64=NaN;
let shared_k_1048:f64=NaN;
let shared_c_1047:f64=NaN;
let shared_ry_1046:f64=NaN;
let shared_rx_1045:f64=NaN;
let shared_y_1044:f64=NaN;
let shared_x_1043:f64=NaN;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical9754=(numbers_t_412 <= f64(numbers_t0_413)),$logical9754?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array9755((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object9756()):Array<Array<f64>|null>{const $bind9757:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind9757.v_jag)?0.22:$bind9757.v_jag);let shape_depth_482:f64=(isNaN($bind9757.v_depth)?5.0:$bind9757.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get9758(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind9760:Array<f64>|null=$get9759(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind9760![0];let shape_ay_495:f64=$bind9760![1];const $bind9762:Array<f64>|null=$get9761(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind9762![0];let shape_by_500:f64=$bind9762![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push9766(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical9763=shape_L_506,truth($logical9763)?$logical9763:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical9764=shape_L_506,truth($logical9764)?$logical9764:1.0)))))) * f64(shape_off_508))))],$get9765(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object9767()):Array<Array<Array<f64>|null>>{const $bind9768:Record511=$arg2;let shape_count_518:f64=(isNaN($bind9768.v_count)?3.0:$bind9768.v_count);let shape_len_520:f64=(isNaN($bind9768.v_len)?20.0:$bind9768.v_len);let shape_jag_522:f64=(isNaN($bind9768.v_jag)?0.3:$bind9768.v_jag);let shape_spread_524:f64=(isNaN($bind9768.v_spread)?0.9:$bind9768.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind9770:Array<f64>|null=$get9769(shape_path_516,shape_i_530);let shape_x_533:f64=$bind9770![0];let shape_y_535:f64=$bind9770![1];const $bind9772:Array<f64>|null=$get9771(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind9772![0];let shape_py_540:f64=$bind9772![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object9773(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from9778(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array9780((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get9781(support_R_704,(f64(support_n_706) - f64(2.0))):$get9782(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical9783=(support_r_736 <= f64(0.0)),$logical9783?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array9784((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get9785(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get9786(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get9787(support_R_747,(f64(support_n_749) - f64(3.0))):$get9788(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record3172=$object9789()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array9790((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish9791=support_opts_783.v_a,(isNaN($nullish9791)?1.0:$nullish9791));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish9792=support_opts_783.v_glint,(isNaN($nullish9792)?-(1.0):$nullish9792));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical9796=($logical9794=($logical9793=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical9793?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical9794?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical9796?true:(($logical9795=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical9795?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get9797(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical9798=(support_glint_802 >= f64(0.0)),$logical9798?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get9799(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical9801=($logical9800=(support_u_813 >= f64(0.0)),$logical9800?(support_u_813 <= f64(1.0)):false),$logical9801?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_blobShadow_833(shared_p_996:Writer=changetype<Writer>(0),shared_x_997:f64=NaN,shared_rx_998:f64=NaN,shared_k_999:f64=1.0,shared_y_1000:f64=0.0):void{if(($logical9802=(shared_rx_998 < f64(0.8)),$logical9802?true:(shared_k_999 <= f64(0.0))))return;
{let shared_i_1002:f64=Math.floor((f64(shared_x_997) - f64(shared_rx_998)));for(;(shared_i_1002 <= f64(Math.ceil((f64(shared_x_997) + f64(shared_rx_998)))));shared_i_1002++){let shared_u_1004:f64=(f64(Math.abs((f64((f64(shared_i_1002) + f64(0.5))) - f64(shared_x_997)))) / f64(shared_rx_998));
if((shared_u_1004 > f64(1.0)))continue;
let shared_a_1006:f64=(f64(shared_k_999) * f64(((f64(1.0) - f64((f64(shared_u_1004) * f64(shared_u_1004)))))));
shared_p_996.dot(shared_i_1002,shared_y_1000,shared_INK_988,(f64(shared_a_1006) * f64(1.1)));
if((shared_u_1004 < f64(0.6)))shared_p_996.dot(shared_i_1002,(f64(shared_y_1000) + f64(1.0)),shared_INK_988,(f64(shared_a_1006) * f64(0.6)));}}}
function shared_glint_835(shared_p_1016:Writer=changetype<Writer>(0),shared_x_1017:f64=NaN,shared_y_1018:f64=NaN,shared_arm_1019:f64=NaN,shared_c_1020:f64=NaN,shared_k_1021:f64=0.4,shared_tip_1022:f64=scale(shared_c_1020,0.8)):void{let shared_n_1024:f64=round(shared_arm_1019);let shared_X_1026:f64=Math.floor(shared_x_1017);let shared_Y_1028:f64=Math.floor(shared_y_1018);
if((shared_n_1024 < f64(0.0)))return;
{let shared_d_1030:f64=1.0;for(;(shared_d_1030 <= f64(shared_n_1024));shared_d_1030++){let shared_cc_1032:f64=(($logical9803=(shared_d_1030 == shared_n_1024),$logical9803?(shared_n_1024 > f64(1.0)):false)?shared_tip_1022:shared_c_1020);
(((shared_p_1016.px((f64(shared_X_1026) + f64(shared_d_1030)),shared_Y_1028,shared_cc_1032) , shared_p_1016.px((f64(shared_X_1026) - f64(shared_d_1030)),shared_Y_1028,shared_cc_1032)) , shared_p_1016.px(shared_X_1026,(f64(shared_Y_1028) + f64(shared_d_1030)),shared_cc_1032)) , shared_p_1016.px(shared_X_1026,(f64(shared_Y_1028) - f64(shared_d_1030)),shared_cc_1032));}}
shared_p_1016.px(shared_X_1026,shared_Y_1028,((shared_n_1024 > f64(0.0))?WHITE:shared_c_1020));
shared_p_1016.glow((f64(shared_X_1026) + f64(0.5)),(f64(shared_Y_1028) + f64(0.5)),(f64(3.0) + f64((f64(shared_n_1024) * f64(2.5)))),shared_c_1020,shared_k_1021);}
function shared_pool_837(shared_p_1042:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,$arg6:f64=NaN):void{shared_x_1043=$arg1;shared_y_1044=$arg2;shared_rx_1045=$arg3;shared_ry_1046=$arg4;shared_c_1047=$arg5;shared_k_1048=$arg6;if(($logical9804=(shared_k_1048 <= f64(0.004)),$logical9804?true:(shared_rx_1045 < f64(1.0))))return;
shared_p_1042.shade((f64(shared_x_1043) - f64(shared_rx_1045)),(f64(shared_y_1044) - f64(shared_ry_1046)),(f64(shared_x_1043) + f64(shared_rx_1045)),(f64(shared_y_1044) + f64(shared_ry_1046)),shared_fn1054);}
function shared_fn1054(shared_px_1055:f64=NaN,shared_py_1056:f64=NaN,shared_out_1057:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_1059:f64=(f64(((f64(shared_px_1055) - f64(shared_x_1043)))) / f64(shared_rx_1045));let shared_dy_1061:f64=(f64(((f64(shared_py_1056) - f64(shared_y_1044)))) / f64(shared_ry_1046));let shared_d_1063:f64=(f64((f64(shared_dx_1059) * f64(shared_dx_1059))) + f64((f64(shared_dy_1061) * f64(shared_dy_1061))));
if((shared_d_1063 >= f64(1.0)))return NaN;
let shared_f_1065:f64=(f64(1.0) - f64(Math.sqrt(shared_d_1063)));
(shared_out_1057.l = shared_c_1047);
(shared_out_1057.k = (f64((f64(shared_f_1065) * f64(shared_f_1065))) * f64(shared_k_1048)));
return NaN;}
function shared_coin_839(shared_L_1080:Record4688=changetype<Record4688>(0),shared_p_1081:Writer=changetype<Writer>(0),shared_x_1082:f64=NaN,shared_y_1083:f64=NaN,$arg4:f64=NaN,shared_ax_1085:f64=NaN,shared_spin_1086:f64=NaN,$arg7:Array<f64>=changetype<Array<f64>>(0),$arg8:bool=false,shared_a_1089:f64=1.0,shared_snap_1090:bool=true):void{shared_r_1084=$arg4;shared_C_1087=$arg7;shared_white_1088=$arg8;shared_X_1092=(shared_snap_1090?round(shared_x_1082):shared_x_1082);shared_Y_1094=(shared_snap_1090?round(shared_y_1083):shared_y_1083);let shared_cs_1096:f64=cos(shared_spin_1086);let shared_sn_1098:f64=sin(shared_spin_1086);
shared_b_1100=Math.max(0.5,(f64(shared_r_1084) * f64(Math.abs(shared_cs_1096))));shared_th_1102=(f64((f64(1.2) * f64(shared_sn_1098))) * f64(Math.sign(($logical9805=shared_cs_1096,truth($logical9805)?$logical9805:1.0))));shared_ca_1104=cos(shared_ax_1085);shared_sa_1106=sin(shared_ax_1085);
shared_face_1108=Math.abs(shared_cs_1096);let shared_R_1110:f64=(f64(Math.ceil(shared_r_1084)) + f64(2.0));
shared_L_1080.begin((f64(Math.floor(shared_X_1092)) - f64(shared_R_1110)),(f64(Math.floor(shared_Y_1094)) - f64(shared_R_1110)));
shared_L_1080.fill((f64(Math.floor(shared_X_1092)) - f64(shared_R_1110)),(f64(Math.floor(shared_Y_1094)) - f64(shared_R_1110)),(f64(Math.floor(shared_X_1092)) + f64(shared_R_1110)),(f64(Math.floor(shared_Y_1094)) + f64(shared_R_1110)),shared_fn1115);
shared_L_1080.outline($get9807(shared_C_1087,1.0)).draw(shared_p_1081,0.0,0.0,shared_a_1089);}
function shared_fn1115(shared_px_1116:f64=NaN,shared_py_1117:f64=NaN):f64{let shared_dx_1119:f64=(f64(shared_px_1116) - f64(shared_X_1092));let shared_dy_1121:f64=(f64(shared_py_1117) - f64(shared_Y_1094));let shared_u_1123:f64=(f64((f64(shared_dx_1119) * f64(shared_ca_1104))) + f64((f64(shared_dy_1121) * f64(shared_sa_1106))));let shared_w_1125:f64=(f64((f64(-(shared_dx_1119)) * f64(shared_sa_1106))) + f64((f64(shared_dy_1121) * f64(shared_ca_1104))));
let shared_ef_1127:f64=hypot((f64(shared_u_1123) / f64(shared_r_1084)),(f64(shared_w_1125) / f64(shared_b_1100)));let shared_er_1129:f64=hypot((f64(shared_u_1123) / f64(shared_r_1084)),(f64(((f64(shared_w_1125) - f64(shared_th_1102)))) / f64(shared_b_1100)));
if(($logical9809=shared_white_1088,$logical9809?(($logical9808=(shared_ef_1127 <= f64(1.0)),$logical9808?true:(shared_er_1129 <= f64(1.0)))):false))return WHITE;
if((shared_ef_1127 <= f64(1.0))){let shared_lit_1131:f64=(f64(-(((f64((f64(shared_dx_1119) * f64(0.62))) + f64((f64(shared_dy_1121) * f64(0.78))))))) / f64(Math.max(1.0,hypot(shared_dx_1119,shared_dy_1121))));let shared_dim_1133:f64=((shared_face_1108 < f64(0.45))?1.0:0.0);
if((shared_b_1100 < f64(1.1)))return ((shared_lit_1131 > f64(0.0))?$get9810(shared_C_1087,6.0):$get9811(shared_C_1087,4.0));
if((shared_ef_1127 > f64(0.72)))return $get9812(shared_C_1087,(f64((((shared_lit_1131 > f64(0.3))?6.0:((shared_lit_1131 > f64(-(0.35)))?5.0:3.0)))) - f64(shared_dim_1133)));
if(($logical9813=(shared_b_1100 > f64(2.2)),$logical9813?(shared_ef_1127 > f64(0.42)):false))return $get9814(shared_C_1087,(f64((((shared_lit_1131 > f64(0.2))?4.0:5.0))) - f64(shared_dim_1133)));
if(($logical9815=(shared_face_1108 > f64(0.6)),$logical9815?(shared_lit_1131 > f64(0.5)):false))return $get9816(shared_C_1087,7.0);
return $get9817(shared_C_1087,(f64(5.0) - f64(shared_dim_1133)));}
if((shared_er_1129 <= f64(1.0)))return ((Math.abs((f64(shared_w_1125) - f64(shared_th_1102))) < f64(Math.abs(shared_w_1125)))?$get9818(shared_C_1087,2.0):$get9819(shared_C_1087,3.0));
return 0.0;
return NaN;}
function shared_gemlet_841(shared_L_1146:Record4688=changetype<Record4688>(0),shared_p_1147:Writer=changetype<Writer>(0),shared_x_1148:f64=NaN,shared_y_1149:f64=NaN,$arg4:f64=NaN,shared_ang_1151:f64=NaN,$arg6:Array<f64>|null=null,$arg7:bool=false,shared_a_1154:f64=1.0):void{shared_r_1150=$arg4;shared_G_1152=$arg6;shared_white_1153=$arg7;shared_X_1156=round(shared_x_1148);shared_Y_1158=round(shared_y_1149);shared_ca_1160=cos(shared_ang_1151);shared_sa_1162=sin(shared_ang_1151);shared_n_1164=shared_G_1152!.length;let shared_R_1166:f64=(f64(Math.ceil((f64(shared_r_1150) * f64(1.4)))) + f64(2.0));
shared_ct_1168=(f64(shared_r_1150) * f64(0.75));shared_tw_1170=(f64(shared_r_1150) * f64(0.5));shared_pv_1172=(f64(shared_r_1150) * f64(1.3));
shared_L_1146.begin((f64(shared_X_1156) - f64(shared_R_1166)),(f64(shared_Y_1158) - f64(shared_R_1166)));
shared_L_1146.fill((f64(shared_X_1156) - f64(shared_R_1166)),(f64(shared_Y_1158) - f64(shared_R_1166)),(f64((f64(shared_X_1156) + f64(shared_R_1166))) - f64(1.0)),(f64((f64(shared_Y_1158) + f64(shared_R_1166))) - f64(1.0)),shared_fn1177);
shared_L_1146.outline($get9821(shared_G_1152,0.0)).draw(shared_p_1147,0.0,0.0,shared_a_1154);}
function shared_fn1177(shared_px_1178:f64=NaN,shared_py_1179:f64=NaN):f64{let shared_dx_1181:f64=(f64(shared_px_1178) - f64(shared_X_1156));let shared_dy_1183:f64=(f64(shared_py_1179) - f64(shared_Y_1158));let shared_u_1185:f64=(f64((f64(shared_dx_1181) * f64(shared_ca_1160))) + f64((f64(shared_dy_1183) * f64(shared_sa_1162))));let shared_w_1187:f64=(f64((f64(-(shared_dx_1181)) * f64(shared_sa_1162))) + f64((f64(shared_dy_1183) * f64(shared_ca_1160))));
let shared_facet_1189:f64=NaN;
if((shared_w_1187 < f64(0.0))){if(($logical9822=(shared_w_1187 < f64(-(shared_ct_1168))),$logical9822?true:(Math.abs(shared_u_1185) > f64((f64(shared_r_1150) - f64((f64(((f64((-(shared_w_1187))) / f64(shared_ct_1168)))) * f64(((f64(shared_r_1150) - f64(shared_tw_1170)))))))))))return 0.0;
(shared_facet_1189 = (($logical9823=(shared_w_1187 < f64((f64(-(shared_ct_1168)) * f64(0.45)))),$logical9823?(Math.abs(shared_u_1185) < f64((f64(shared_tw_1170) * f64(0.95)))):false)?0.0:((shared_u_1185 < f64(0.0))?1.0:2.0)));}else {if(($logical9824=(shared_w_1187 > f64(shared_pv_1172)),$logical9824?true:(Math.abs(shared_u_1185) > f64((f64(shared_r_1150) * f64(((f64(1.0) - f64((f64(shared_w_1187) / f64(shared_pv_1172)))))))))))return 0.0;
(shared_facet_1189 = ((Math.abs(shared_u_1185) < f64(0.5))?4.0:((shared_u_1185 < f64(0.0))?3.0:5.0)));}
if(shared_white_1153)return WHITE;
let shared_N_1191:Array<f64>|null=$get9825([[0.0,-(1.0)],[-(0.7),-(0.7)],[0.7,-(0.7)],[-(0.6),0.8],[0.0,1.0],[0.6,0.8]],shared_facet_1189);
let shared_nx_1193:f64=(f64((f64($get9826(shared_N_1191,0.0)) * f64(shared_ca_1160))) - f64((f64($get9827(shared_N_1191,1.0)) * f64(shared_sa_1162))));let shared_ny_1195:f64=(f64((f64($get9828(shared_N_1191,0.0)) * f64(shared_sa_1162))) + f64((f64($get9829(shared_N_1191,1.0)) * f64(shared_ca_1160))));let shared_l_1197:f64=-(((f64((f64(shared_nx_1193) * f64(0.62))) + f64((f64(shared_ny_1195) * f64(0.78))))));
if(($logical9831=($logical9830=(shared_facet_1189 == 0.0),$logical9830?(shared_l_1197 > f64(0.3)):false),$logical9831?(shared_u_1185 < f64(0.0)):false))return WHITE;
return ((shared_l_1197 > f64(0.6))?$get9832(shared_G_1152,(f64(shared_n_1164) - f64(1.0))):((shared_l_1197 > f64(0.2))?$get9833(shared_G_1152,(f64(shared_n_1164) - f64(2.0))):((shared_l_1197 > f64(-(0.2)))?$get9834(shared_G_1152,(f64(shared_n_1164) - f64(3.0))):((shared_l_1197 > f64(-(0.6)))?$get9835(shared_G_1152,(f64(shared_n_1164) - f64(4.0))):$get9836(shared_G_1152,(f64(shared_n_1164) - f64(5.0)))))));
return NaN;}
function scene_fn1215(scene_g_1216:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{return $array9837((scene_g_1216)!,hex);
return null;}
function scene_lidRows_1199(scene_th_1249:f64=NaN):Array<Record5446|null>{let scene_best_1251:Map<f64,Record5446|null>=new Map<f64,Record5446|null>();let scene_ct_1253:f64=cos(scene_th_1249);let scene_st_1255:f64=sin(scene_th_1249);
{let scene_i_1257:f64=0.0;for(;(scene_i_1257 <= f64(260.0));scene_i_1257++){let scene_al_1259:f64=(f64(((f64(scene_i_1257) / f64(260.0)))) * f64(Math.PI));let scene_dz_1261:f64=(f64(scene_LA_1236) + f64((f64(scene_LA_1236) * f64(cos(scene_al_1259)))));let scene_dy_1263:f64=(f64(scene_LB_1238) * f64(sin(scene_al_1259)));
let scene_z_1265:f64=(f64((f64(-(scene_LA_1236)) + f64((f64(scene_dz_1261) * f64(scene_ct_1253))))) - f64((f64(scene_dy_1263) * f64(scene_st_1255))));let scene_y_1267:f64=(f64((f64(scene_HB_1234) + f64((f64(scene_dz_1261) * f64(scene_st_1255))))) + f64((f64(scene_dy_1263) * f64(scene_ct_1253))));
if((scene_y_1267 < f64((f64(scene_HB_1234) - f64(0.05)))))continue;
let scene_nz_1269:f64=(f64(cos(scene_al_1259)) / f64(scene_LA_1236));let scene_ny_1271:f64=(f64(sin(scene_al_1259)) / f64(scene_LB_1238));
let scene_nl_1273:f64=hypot(scene_nz_1269,scene_ny_1271);
(((scene_nz_1269 /= scene_nl_1273)) , ((scene_ny_1271 /= scene_nl_1273)));
let scene_Nz_1275:f64=(f64((f64(scene_nz_1269) * f64(scene_ct_1253))) - f64((f64(scene_ny_1271) * f64(scene_st_1255))));let scene_Ny_1277:f64=(f64((f64(scene_nz_1269) * f64(scene_st_1255))) + f64((f64(scene_ny_1271) * f64(scene_ct_1253))));
let scene_v_1279:f64=(f64((f64(scene_y_1267) * f64(scene_CS_1230))) + f64((f64(((f64(scene_LA_1236) - f64(scene_z_1265)))) * f64(scene_SN_1232))));let scene_dep_1281:f64=(f64((f64(scene_z_1265) * f64(scene_CS_1230))) + f64((f64(scene_y_1267) * f64(scene_SN_1232))));let scene_row_1283:f64=Math.floor(-(scene_v_1279));
let scene_cur_1285:Record5446|null=(scene_best_1251.has(scene_row_1283)?scene_best_1251.get(scene_row_1283):null);
if(($logical9838=!((scene_cur_1285!=null)),$logical9838?true:(scene_dep_1281 > f64(scene_cur_1285!.v_dep))))scene_best_1251.set(scene_row_1283,$object9839(scene_row_1283,scene_al_1259,scene_dep_1281,((f64((f64(scene_Nz_1275) * f64(scene_CS_1230))) + f64((f64(scene_Ny_1277) * f64(scene_SN_1232)))) > f64(0.0)),(f64((f64((f64(scene_Ny_1277) * f64(0.95))) + f64((f64(scene_Nz_1275) * f64(0.3))))) - f64(0.2))));}}
let scene_rows_1287:Array<Record5446|null>=stableSort<Record5446|null>((($spread9843(scene_best_1251.values()))!),scene_fn1292);
let scene_hi_1296:Record5446|null=null;
{const $items9844=scene_rows_1287;for(let $i9845:i32=0;$i9845<$items9844.length;$i9845++){let scene_r_1298:Record5446|null=$items9844[$i9845];if(($logical9847=scene_r_1298!.v_out,$logical9847?(($logical9846=!((scene_hi_1296!=null)),$logical9846?true:(scene_r_1298!.v_lit > f64(scene_hi_1296!.v_lit)))):false))(scene_hi_1296 = scene_r_1298);}}
if(($logical9848=scene_hi_1296,(changetype<usize>($logical9848)!=0)?(scene_hi_1296!.v_lit > f64(0.5)):false))(scene_hi_1296!.v_crest = true);
{const $items9849=[(f64(Math.PI) / f64(3.0)),(f64(((f64(2.0) * f64(Math.PI)))) / f64(3.0))];for(let $i9850:i32=0;$i9850<$items9849.length;$i9850++){let scene_s_1300:f64=$items9849[$i9850];{let scene_k_1302:Record5446|null=null;
{const $items9851=scene_rows_1287;for(let $i9852:i32=0;$i9852<$items9851.length;$i9852++){let scene_r_1304:Record5446|null=$items9851[$i9852];if(($logical9853=!((scene_k_1302!=null)),$logical9853?true:(Math.abs((f64(scene_r_1304!.v_al) - f64(scene_s_1300))) < f64(Math.abs((f64(scene_k_1302!.v_al) - f64(scene_s_1300)))))))(scene_k_1302 = scene_r_1304);}}
if(($logical9854=scene_k_1302,(changetype<usize>($logical9854)!=0)?(Math.abs((f64(scene_k_1302!.v_al) - f64(scene_s_1300))) < f64(0.4)):false))(scene_k_1302!.v_seam = true);}}}
return scene_rows_1287;
return changetype<Array<Record5446|null>>(0);}
function scene_fn1292(scene_a_1293:Record5446|null=null,scene_b_1294:Record5446|null=null):f64{return (f64(scene_a_1293!.v_row) - f64(scene_b_1294!.v_row));
return NaN;}
function scene_fn1312(scene_R_1313:Array<f64>=changetype<Array<f64>>(0),scene_l_1314:f64=NaN,scene_steps_1315:Array<f64>=changetype<Array<f64>>(0)):f64{return $get9855(scene_R_1313,$get9856(scene_steps_1315,((scene_l_1314 > f64(0.6))?0.0:((scene_l_1314 > f64(0.25))?1.0:((scene_l_1314 > f64(-(0.1)))?2.0:((scene_l_1314 > f64(-(0.45)))?3.0:4.0))))));
return NaN;}
function scene_paintHoard_1201($arg0:Array<f64>=changetype<Array<f64>>(0),scene_W_1325:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN):void{scene_C_1324=$arg0;scene_g_1326=$arg2;let scene_heat_1328:((a0:f64)=>f64)=scene_fn1332;
{let scene_y_1335:f64=-(13.0);for(;(scene_y_1335 <= f64(-(10.0)));scene_y_1335++){let scene_x_1337:f64=-(scene_HW_1226);for(;(scene_x_1337 < f64(scene_HW_1226));scene_x_1337++){let scene_h_1339:f64=rand(scene_x_1337,scene_y_1335,7.0);let scene_k_1341:f64=((scene_h_1339 < f64(0.18))?5.0:((scene_h_1339 < f64(0.55))?4.0:3.0));
scene_L_1242.set(scene_x_1337,scene_y_1335,(($logical9857=(scene_y_1335 == -(13.0)),$logical9857?(Math.abs((f64(scene_x_1337) + f64(0.5))) > f64(9.0)):false)?$get9858(scene_W_1325,2.0):scene_heat_1328((f64(scene_k_1341) - f64((((scene_y_1335 == -(13.0))?1.0:0.0)))))));}}}
{let scene_x_1343:f64=-(9.0);for(;(scene_x_1343 < f64(9.0));scene_x_1343++){let scene_top_1345:f64=(f64(-(13.0)) - f64(round((f64(2.2) * f64(pow(cos((f64(((f64(((f64(scene_x_1343) + f64(0.5)))) / f64(10.0)))) * f64(((f64(Math.PI) / f64(2.0)))))),1.4))))));
{let scene_y_1347:f64=scene_top_1345;for(;(scene_y_1347 < f64(-(13.0)));scene_y_1347++)scene_L_1242.set(scene_x_1343,scene_y_1347,scene_heat_1328(((scene_y_1347 == scene_top_1345)?5.0:(f64(4.0) + f64((((rand(scene_x_1343,scene_y_1347,3.0) < f64(0.3))?1.0:0.0)))))));}}}}
function scene_fn1332(scene_k_1333:f64=NaN):f64{return $get9859(scene_C_1324,clamp(round((f64(scene_k_1333) + f64((f64(scene_g_1326) * f64(2.2))))),0.0,7.0));
return NaN;}
function scene_paintLid_1203($arg0:Array<f64>=changetype<Array<f64>>(0),scene_W_1356:Array<f64>=changetype<Array<f64>>(0),scene_th_1357:f64=NaN,$arg3:f64=NaN):void{scene_C_1355=$arg0;scene_g_1358=$arg3;let scene_rows_1360:Array<Record5446|null>=scene_lidRows_1199(scene_th_1357);let scene_heat_1362:((a0:f64)=>f64)=scene_fn1366;let scene_top_1369:f64=(truth(scene_rows_1360.length)?$get9860(scene_rows_1360,0.0)!.v_row:0.0);
{const $items9861=scene_rows_1360;for(let $i9862:i32=0;$i9862<$items9861.length;$i9862++){let scene_r_1371:Record5446|null=$items9861[$i9862];{let scene_u_1373:f64=scene_r_1371!.v_al;
{scene_x_1375=-(scene_HW_1226);for(;(scene_x_1375 < f64(scene_HW_1226));scene_x_1375++){let scene_strap_1377:bool=$array9863((scene_STRAPS_1240)!,scene_fn1381);let scene_left_1384:bool=$array9864((scene_STRAPS_1240)!,scene_fn1388);let scene_side_1391:f64=(f64(((f64((f64(scene_x_1375) + f64(scene_HW_1226))) + f64(0.5)))) / f64(((f64(2.0) * f64(scene_HW_1226)))));
let scene_corner_1393:bool=($logical9865=(scene_x_1375 == -(scene_HW_1226)),$logical9865?true:(scene_x_1375 == (f64(scene_HW_1226) - f64(1.0))));
let scene_c_1395:f64=NaN;
if(scene_r_1371!.v_out){if(($logical9867=($logical9866=(scene_r_1371!.v_row == scene_top_1369),$logical9866?scene_corner_1393:false),$logical9867?(scene_th_1357 < f64(0.6)):false))continue;
let scene_l_1397:f64=(f64((f64((f64(scene_r_1371!.v_lit) + f64(0.2))) - f64((f64(scene_side_1391) * f64(0.35))))) - f64((((scene_r_1371!.v_row == scene_top_1369)?0.45:0.0))));
if(($logical9870=(scene_u_1373 < f64(0.3)),$logical9870?true:(($logical9869=($logical9868=(scene_u_1373 < f64(0.55)),$logical9868?(scene_x_1375 >= f64(-(2.0))):false),$logical9869?(scene_x_1375 <= f64(1.0)):false))))(scene_c_1395 = scene_tone_1306(scene_C_1355,(f64(scene_l_1397) + f64(((($logical9871=(scene_x_1375 >= f64(-(2.0))),$logical9871?(scene_x_1375 <= f64(1.0)):false)?0.15:0.1)))),[6.0,5.0,5.0,4.0,3.0]));else if(scene_corner_1393)(scene_c_1395 = ((scene_x_1375 < f64(0.0))?$get9872(scene_IRON_1317,4.0):$get9873(scene_IRON_1317,2.0)));else if(scene_strap_1377)(scene_c_1395 = scene_tone_1306(scene_IRON_1317,(f64(scene_l_1397) + f64(((scene_left_1384?0.3:-(0.3))))),[5.0,4.0,3.0,2.0,1.0]));else if(scene_r_1371!.v_seam)(scene_c_1395 = $get9874(scene_W_1356,0.0));else {(scene_c_1395 = (($logical9875=scene_r_1371!.v_crest,$logical9875?(scene_side_1391 < f64(0.62)):false)?$get9876(scene_W_1356,6.0):scene_tone_1306(scene_W_1356,scene_l_1397,[5.0,4.0,3.0,2.0,1.0])));
if((rand(f64(i32(i64(scene_x_1375))>>i32(i64(1.0))),round((f64(scene_u_1373) * f64(6.0))),11.0) < f64(0.2)))(scene_c_1395 = $get9877(scene_W_1356,Math.max(0.0,(f64(scene_W_1356.indexOf(scene_c_1395)) - f64(1.0)))));}}else {let scene_k_1399:f64=(f64(scene_g_1358) * f64(pow((f64(scene_u_1373) / f64(Math.PI)),1.3)));
if((scene_u_1373 < f64(0.3)))(scene_c_1395 = scene_heat_1362(1.0));else if(scene_r_1371!.v_seam)(scene_c_1395 = $get9879(scene_W_1356,0.0));else (scene_c_1395 = ((scene_k_1399 > f64(0.6))?mix($get9880(scene_W_1356,4.0),$get9881(scene_C_1355,5.0),0.3):((scene_k_1399 > f64(0.35))?$get9882(scene_W_1356,3.0):((scene_k_1399 > f64(0.15))?$get9883(scene_W_1356,2.0):$get9884(scene_W_1356,1.0)))));
if(scene_corner_1393)(scene_c_1395 = $get9885(scene_W_1356,0.0));}
scene_L_1242.set(scene_x_1375,scene_r_1371!.v_row,scene_c_1395);}}}}}}
function scene_fn1366(scene_k_1367:f64=NaN):f64{return $get9886(scene_C_1355,clamp(round((f64(scene_k_1367) + f64((f64(scene_g_1358) * f64(2.2))))),0.0,7.0));
return NaN;}
function scene_fn1381(scene_s_1382:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):bool{return ($logical9887=(scene_x_1375 == scene_s_1382),$logical9887?true:(scene_x_1375 == (f64(scene_s_1382) + f64(1.0))));
return false;}
function scene_fn1388(scene_s_1389:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):bool{return (scene_x_1375 == scene_s_1389);
return false;}
function scene_paintFront_1205(scene_C_1406:Array<f64>=changetype<Array<f64>>(0),scene_W_1407:Array<f64>=changetype<Array<f64>>(0),scene_g_1408:f64=NaN):void{{let scene_y_1410:f64=-(scene_FH_1228);for(;(scene_y_1410 <= f64(-(1.0)));scene_y_1410++){let scene_x_1412:f64=-(scene_HW_1226);for(;(scene_x_1412 < f64(scene_HW_1226));scene_x_1412++){let scene_side_1414:f64=(f64(((f64((f64(scene_x_1412) + f64(scene_HW_1226))) + f64(0.5)))) / f64(((f64(2.0) * f64(scene_HW_1226)))));
let scene_c_1416:f64=NaN;
if((scene_y_1410 == -(scene_FH_1228)))(scene_c_1416 = ((scene_side_1414 < f64(0.3))?$get9888(scene_C_1406,6.0):((scene_side_1414 < f64(0.7))?$get9889(scene_C_1406,5.0):$get9890(scene_C_1406,4.0))));else if((scene_y_1410 == -(1.0)))(scene_c_1416 = $get9891(scene_W_1407,1.0));else if((scene_y_1410 == -(5.0)))(scene_c_1416 = $get9892(scene_W_1407,0.0));else {let scene_top_1418:bool=($logical9893=(scene_y_1410 == -(8.0)),$logical9893?true:(scene_y_1410 == -(4.0)));let scene_bot_1420:bool=($logical9894=(scene_y_1410 == -(6.0)),$logical9894?true:(scene_y_1410 == -(2.0)));
(scene_c_1416 = $get9895(scene_W_1407,(scene_top_1418?(((scene_side_1414 < f64(0.45))?4.0:3.0)):(scene_bot_1420?2.0:3.0))));
if(($logical9896=!(scene_top_1418),$logical9896?(rand(f64(i32(i64(scene_x_1412))>>i32(i64(1.0))),scene_y_1410,5.0) < f64(0.2)):false))(scene_c_1416 = $get9897(scene_W_1407,(scene_bot_1420?1.0:2.0)));}
if((scene_x_1412 == -(scene_HW_1226)))(scene_c_1416 = ((scene_y_1410 == -(scene_FH_1228))?$get9898(scene_C_1406,5.0):$get9899(scene_IRON_1317,4.0)));
if((scene_x_1412 == (f64(scene_HW_1226) - f64(1.0))))(scene_c_1416 = ((scene_y_1410 == -(scene_FH_1228))?$get9900(scene_C_1406,3.0):$get9901(scene_IRON_1317,2.0)));
{const $items9902=scene_STRAPS_1240;for(let $i9903:i32=0;$i9903<$items9902.length;$i9903++){let scene_s_1422:f64=$items9902[$i9903];{if(($logical9904=(scene_x_1412 == scene_s_1422),$logical9904?(scene_y_1410 > f64(-(scene_FH_1228))):false))(scene_c_1416 = (($logical9905=(scene_y_1410 == -(7.0)),$logical9905?true:(scene_y_1410 == -(3.0)))?$get9906(scene_IRON_1317,5.0):$get9907(scene_IRON_1317,4.0)));
if(($logical9908=(scene_x_1412 == (f64(scene_s_1422) + f64(1.0))),$logical9908?(scene_y_1410 > f64(-(scene_FH_1228))):false))(scene_c_1416 = $get9909(scene_IRON_1317,2.0));}}}
scene_L_1242.set(scene_x_1412,scene_y_1410,scene_c_1416);}}}
{let scene_y_1424:f64=-(scene_FH_1228);for(;(scene_y_1424 <= f64(-(4.0)));scene_y_1424++){let scene_x_1426:f64=-(2.0);for(;(scene_x_1426 <= f64(1.0));scene_x_1426++)scene_L_1242.set(scene_x_1426,scene_y_1424,(($logical9910=(scene_x_1426 == 1.0),$logical9910?true:(scene_y_1424 == -(4.0)))?$get9911(scene_C_1406,3.0):(($logical9912=(scene_x_1426 == -(2.0)),$logical9912?(scene_y_1424 == -(scene_FH_1228)):false)?$get9913(scene_C_1406,7.0):$get9914(scene_C_1406,5.0))));}}
let scene_kh_1428:f64=((scene_g_1408 < f64(0.15))?$get9915(scene_W_1407,0.0):((scene_g_1408 < f64(0.4))?$get9916(scene_C_1406,4.0):((scene_g_1408 < f64(0.7))?$get9917(scene_C_1406,6.0):WHITE)));
(((scene_L_1242.set(-(1.0),-(7.0),scene_kh_1428) , scene_L_1242.set(0.0,-(7.0),scene_kh_1428)) , scene_L_1242.set(-(1.0),-(6.0),scene_kh_1428)) , scene_L_1242.set(0.0,-(6.0),scale(scene_kh_1428,0.85)));}
function scene_paintChest_1207(scene_C_1436:Array<f64>=changetype<Array<f64>>(0),scene_W_1437:Array<f64>=changetype<Array<f64>>(0),scene_th_1438:f64=NaN,scene_g_1439:f64=NaN):void{if((scene_th_1438 > f64(1.2)))(scene_paintLid_1203(scene_C_1436,scene_W_1437,scene_th_1438,scene_g_1439) , scene_paintHoard_1201(scene_C_1436,scene_W_1437,scene_g_1439));else (scene_paintHoard_1201(scene_C_1436,scene_W_1437,scene_g_1439) , scene_paintLid_1203(scene_C_1436,scene_W_1437,scene_th_1438,scene_g_1439));
scene_paintFront_1205(scene_C_1436,scene_W_1437,scene_g_1439);}
function scene_create_1209(scene_o_1444:Record1760=changetype<Record1760>(0)):Record7192{scene_C_1446=fit(scene_o_1444.v_palette,8.0);scene_W_1448=fit(scene_o_1444.v_wood,7.0);scene_R_1450=new Rng(scene_o_1444.v_seed);let scene_floor_1452:((a0:f64)=>f64)=scene_fn1455;
scene_ps_1457=new Particles(scene_R_1450,scene_floor_1452,[$get9924(scene_C_1446,7.0),$get9925(scene_C_1446,6.0),$get9926(scene_C_1446,5.0),$get9927(scene_C_1446,4.0)],$get9928(scene_C_1446,4.0));
scene_lights_1459=new Lights();scene_loot_1461=[];scene_rings_1463=[];scene_bits_1465=[];
scene_dust_1467=new Particles(scene_R_1450,null,[$get9934(scene_C_1446,5.0),$get9935(scene_C_1446,5.0),$get9936(scene_C_1446,4.0),$get9937(scene_C_1446,3.0)],0);
scene_DUST_1469=hex(-9940898.0);
scene_rays_1471=$from9940(9.0,scene_fn1476);
let scene_n_1482:f64=scene_o_1444.v_coins;
{let scene_i_1484:f64=0.0;for(;(scene_i_1484 < f64((f64(scene_n_1482) + f64(4.0))));scene_i_1484++){let scene_gem_1486:bool=(scene_i_1484 >= f64(scene_n_1482));let scene_s_1488:f64=(truth((f64(scene_i_1484) % f64(2.0)))?1.0:-(1.0));let scene_a_1490:f64=(f64(scene_s_1488) * f64(scene_R_1450.range(0.1,0.5)));let scene_sp_1492:f64=scene_R_1450.range(190.0,270.0);
scene_loot_1461.push($object9941(scene_gem_1486,(scene_gem_1486?$get9942(scene_GEMS_1211,(f64(((f64(scene_i_1484) - f64(scene_n_1482)))) % f64(scene_GEMS_1211.length))):null),scene_R_1450.range(-(7.0),7.0),-(12.0),(f64(sin(scene_a_1490)) * f64(scene_sp_1492)),(f64(-(cos(scene_a_1490))) * f64(scene_sp_1492)),(f64((f64(scene_T_OPEN_1218) + f64(0.03))) + f64(scene_R_1450.range(0.0,0.2))),false,false,(scene_gem_1486?2.6:3.0),scene_R_1450.range(-(0.6),0.6),scene_R_1450.range(0.0,TAU),(f64(scene_R_1450.sign()) * f64(scene_R_1450.range(14.0,24.0))),0.0,scene_R_1450.next(),0.0,false));}}
$array9946((stableSort<Record6707>((($spread9948(scene_loot_1461))!),scene_fn1497))!,scene_fn1504);
scene_t_1508=0.0;scene_opened_1510=false;scene_poofed_1512=false;
scene_shake_1514=scene_fn1517;
scene_lidAngle_1536=scene_fn1540;
scene_inner_1551=scene_fn1554;
scene_rayK_1563=scene_fn1567;
return $object9949(scene_fn1574,scene_fn1645,scene_fn1649);
return changetype<Record7192>(0);}
function scene_fn1455($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1476(scene___1477:f64=NaN,scene_i_1478:f64=NaN):Record1564{let scene_u_1480:f64=(f64((f64(((f64(scene_i_1478) / f64(8.0)))) * f64(2.0))) - f64(1.0));
return $object9950((f64((f64(scene_u_1480) * f64(1.05))) + f64(scene_R_1450.range(-(0.06),0.06))),(f64(scene_R_1450.range(46.0,64.0)) * f64(((f64(1.2) - f64((f64(0.4) * f64(Math.abs(scene_u_1480)))))))),scene_R_1450.range(0.035,0.08),scene_R_1450.range(0.0,0.06),scene_R_1450.range(5.0,10.0),scene_R_1450.range(0.0,TAU));
return changetype<Record1564>(0);}
function scene_fn1497(scene_a_1498:Record6707=changetype<Record6707>(0),scene_b_1499:Record6707=changetype<Record6707>(0)):f64{return (f64(Math.abs(scene_b_1499.v_vx)) - f64(Math.abs(scene_a_1498.v_vx)));
return NaN;}
function scene_fn1504(scene_it_1505:Record6707=changetype<Record6707>(0),scene_k_1506:f64=NaN,$arg2:Array<Record6707>=changetype<Array<Record6707>>(0)):f64{return ((scene_it_1505.v_pop = (f64((f64(scene_T_COLLECT_1220) + f64((f64(scene_k_1506) * f64(0.04))))) + f64(scene_R_1450.range(0.0,0.02)))));
return NaN;}
function scene_fn1517():Record6980{let scene_dx_1519:f64=0.0;let scene_hop_1521:f64=0.0;let scene_lid_1523:f64=0.0;
{const $items9951=scene_RATTLES_1224;for(let $i9952:i32=0;$i9952<$items9951.length;$i9952++){const $bind9953:Array<f64>=$items9951[$i9952];let scene_t0_1526:f64=$bind9953[0];let scene_s_1528:f64=$bind9953[1];{let scene_u_1530:f64=(f64(scene_t_1508) - f64(scene_t0_1526));
if(($logical9954=(scene_u_1530 < f64(0.0)),$logical9954?true:(scene_u_1530 > f64(0.18))))continue;
let scene_e_1532:f64=(f64(1.0) - f64((f64(scene_u_1530) / f64(0.18))));
(scene_dx_1519 += (f64((f64((f64(sin((f64(scene_u_1530) * f64(90.0)))) * f64(1.6))) * f64(scene_s_1528))) * f64(scene_e_1532)));
if(($logical9955=(scene_u_1530 < f64(0.06)),$logical9955?(scene_s_1528 > f64(0.5)):false))(scene_hop_1521 = 1.0);
(scene_lid_1523 = Math.max(scene_lid_1523,(f64((f64((f64(Math.max(0.0,sin((f64(scene_u_1530) * f64(38.0))))) * f64(0.13))) * f64(scene_s_1528))) * f64(scene_e_1532))));}}}
if(($logical9956=(scene_t_1508 >= f64(scene_T_OPEN_1218)),$logical9956?(scene_t_1508 < f64((f64(scene_T_OPEN_1218) + f64(0.08)))):false))(scene_hop_1521 = 1.0);
let scene_strain_1534:f64=smooth((f64(scene_T_OPEN_1218) - f64(0.14)),scene_T_OPEN_1218,scene_t_1508);
if((scene_t_1508 < f64(scene_T_OPEN_1218)))((scene_lid_1523 = Math.max(scene_lid_1523,(f64(0.07) * f64(scene_strain_1534)))) , ((scene_dx_1519 += ((scene_strain_1534 > f64(0.2))?(f64(((truth((f64(Math.floor((f64(scene_t_1508) * f64(60.0)))) % f64(2.0)))?1.0:-(1.0)))) * f64(0.6)):0.0))));
return $object9957(round(scene_dx_1519),scene_hop_1521,scene_lid_1523);
return changetype<Record6980>(0);}
function scene_fn1540(scene_lid_1541:f64=NaN):f64{if((scene_t_1508 < f64(scene_T_OPEN_1218)))return scene_lid_1541;
let scene_u_1543:f64=(f64(scene_t_1508) - f64(scene_T_OPEN_1218));let scene_w_1545:f64=30.0;let scene_z_1547:f64=0.55;let scene_wd_1549:f64=(f64(scene_w_1545) * f64(Math.sqrt((f64(1.0) - f64((f64(scene_z_1547) * f64(scene_z_1547)))))));
return (f64(1.98) * f64(((f64(1.0) - f64((f64(exp((f64((f64(-(scene_z_1547)) * f64(scene_w_1545))) * f64(scene_u_1543)))) * f64(((f64(cos((f64(scene_wd_1549) * f64(scene_u_1543)))) + f64((f64(((f64(((f64(scene_z_1547) * f64(scene_w_1545)))) / f64(scene_wd_1549)))) * f64(sin((f64(scene_wd_1549) * f64(scene_u_1543)))))))))))))));
return NaN;}
function scene_fn1554():f64{if((scene_t_1508 < f64(scene_T_OPEN_1218))){let scene_k_1556:f64=(f64((f64(0.1) + f64((f64(0.45) * f64(smooth(0.0,scene_T_OPEN_1218,scene_t_1508)))))) + f64((f64(0.5) * f64(smooth((f64(scene_T_OPEN_1218) - f64(0.14)),scene_T_OPEN_1218,scene_t_1508)))));
{const $items9958=scene_RATTLES_1224;for(let $i9959:i32=0;$i9959<$items9958.length;$i9959++){const $bind9960:Array<f64>=$items9958[$i9959];let scene_t0_1559:f64=$bind9960[0];let scene_s_1561:f64=$bind9960[1];if((scene_t_1508 > f64(scene_t0_1559)))(scene_k_1556 += (f64((f64(0.45) * f64(scene_s_1561))) * f64(exp((f64(-(((f64(scene_t_1508) - f64(scene_t0_1559))))) * f64(9.0))))));}}
return scene_k_1556;}
return (f64((f64(((f64(0.62) + f64((f64(0.3) * f64(exp((f64(-(((f64(scene_t_1508) - f64(scene_T_OPEN_1218))))) * f64(5.0))))))))) * f64(((f64(1.0) - f64(smooth((f64(scene_T_COLLECT_1220) - f64(0.3)),scene_T_POOF_1222,scene_t_1508))))))) + f64((f64(0.05) * f64(sin((f64(scene_t_1508) * f64(9.0)))))));
return NaN;}
function scene_fn1567(scene_r_1568:Record1564=changetype<Record1564>(0)):f64{let scene_u_1570:f64=(f64((f64(scene_t_1508) - f64(scene_T_OPEN_1218))) - f64(scene_r_1568.v_d));
if((scene_u_1570 < f64(0.0)))return 0.0;
return (f64((f64(ease_outCubic(clamp((f64(scene_u_1570) / f64(0.1))))) * f64(((f64(1.0) - f64(smooth(1.0,2.1,scene_u_1570))))))) * f64(((f64(0.72) + f64((f64(0.28) * f64(sin((f64((f64(scene_t_1508) * f64(scene_r_1568.v_f))) + f64(scene_r_1568.v_ph))))))))));
return NaN;}
function scene_fn1574(scene_dt_1575:f64=NaN):void{(scene_t_1508 += scene_dt_1575);
let scene_g_1577:f64=scene_inner_1551();
{const $items9961=scene_RATTLES_1224;for(let $i9962:i32=0;$i9962<$items9961.length;$i9962++){const $bind9963:Array<f64>=$items9961[$i9962];let scene_t0_1580:f64=$bind9963[0];let scene_s_1582:f64=$bind9963[1];if(($logical9965=($logical9964=(scene_s_1582 > f64(0.5)),$logical9964?((f64(scene_t_1508) - f64(scene_dt_1575)) < f64((f64(scene_t0_1580) + f64(0.05)))):false),$logical9965?(scene_t_1508 >= f64((f64(scene_t0_1580) + f64(0.05)))):false)){let scene_i_1584:f64=0.0;for(;(scene_i_1584 < f64(4.0));scene_i_1584++){let scene_sd_1586:f64=(truth((f64(scene_i_1584) % f64(2.0)))?1.0:-(1.0));
scene_ps_1457.spawn(5.0,(f64(scene_sd_1586) * f64(scene_R_1450.range(9.0,13.0))),-(1.0),(f64(scene_sd_1586) * f64(scene_R_1450.range(20.0,50.0))),-(scene_R_1450.range(2.0,8.0)),scene_R_1450.range(0.3,0.5),scene_DUST_1469,(f64(scene_R_1450.range(1.2,2.2)) * f64(scene_s_1582)));}}}}
if(($logical9966=(scene_t_1508 < f64(scene_T_OPEN_1218)),$logical9966?scene_R_1450.chance((f64(scene_g_1577) * f64(0.08))):false)){let scene_x_1588:f64=scene_R_1450.range(-(11.0),11.0);
scene_ps_1457.spawn(6.0,scene_x_1588,-(10.0),(f64(scene_x_1588) * f64(1.5)),-(scene_R_1450.range(8.0,30.0)),scene_R_1450.range(0.3,0.6),(scene_R_1450.chance(0.5)?$get9967(scene_C_1446,6.0):$get9968(scene_C_1446,5.0)),scene_R_1450.range(0.4,1.2));}
if(($logical9969=!(scene_opened_1510),$logical9969?(scene_t_1508 >= f64(scene_T_OPEN_1218)):false)){(scene_opened_1510 = true);
scene_lights_1459.add(0.0,-(18.0),64.0,$get9970(scene_C_1446,5.0),0.45,0.7);
scene_lights_1459.add(0.0,-(16.0),22.0,WHITE,0.35,0.1);
{let scene_i_1590:f64=0.0;for(;(scene_i_1590 < f64(7.0));scene_i_1590++){let scene_a_1592:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1450.range(-(1.1),1.1)));let scene_sp_1594:f64=scene_R_1450.range(120.0,260.0);
scene_ps_1457.spawn(0.0,scene_R_1450.range(-(8.0),8.0),-(13.0),(f64(cos(scene_a_1592)) * f64(scene_sp_1594)),(f64(sin(scene_a_1592)) * f64(scene_sp_1594)),scene_R_1450.range(0.12,0.26));}}
{let scene_i_1596:f64=0.0;for(;(scene_i_1596 < f64(8.0));scene_i_1596++){let scene_s_1598:f64=scene_R_1450.sign();
scene_ps_1457.spawn(5.0,(f64(scene_s_1598) * f64(scene_R_1450.range(10.0,14.0))),-(1.0),(f64(scene_s_1598) * f64(scene_R_1450.range(30.0,80.0))),-(scene_R_1450.range(2.0,10.0)),scene_R_1450.range(0.4,0.7),scene_DUST_1469,scene_R_1450.range(1.6,3.0));}}}
if(($logical9971=(scene_t_1508 > f64(scene_T_OPEN_1218)),$logical9971?(scene_t_1508 < f64(scene_T_COLLECT_1220)):false)){if(scene_R_1450.chance(0.22))scene_ps_1457.spawn(7.0,scene_R_1450.range(-(9.0),9.0),-(13.0),scene_R_1450.range(-(12.0),12.0),-(scene_R_1450.range(25.0,60.0)),scene_R_1450.range(0.8,1.5),$get9972(scene_C_1446,5.0),scene_R_1450.range(0.8,1.6));
if(scene_R_1450.chance(0.12)){let scene_a_1600:f64=scene_R_1450.range(-(1.0),1.0);let scene_d_1602:f64=scene_R_1450.range(10.0,40.0);
scene_ps_1457.spawn(6.0,(f64(sin(scene_a_1600)) * f64(scene_d_1602)),(f64(-(12.0)) - f64((f64(cos(scene_a_1600)) * f64(scene_d_1602)))),0.0,-(scene_R_1450.range(4.0,12.0)),scene_R_1450.range(0.3,0.7),(scene_R_1450.chance(0.5)?WHITE:$get9973(scene_C_1446,6.0)),scene_R_1450.range(0.5,2.0));}}
{const $items9974=scene_loot_1461;for(let $i9975:i32=0;$i9975<$items9974.length;$i9975++){let scene_it_1604:Record6707=$items9974[$i9975];{if(($logical9976=scene_it_1604.v_gone,$logical9976?true:(scene_t_1508 < f64(scene_it_1604.v_t0))))continue;
(scene_it_1604.v_up = true);
if((scene_t_1508 >= f64((f64(scene_it_1604.v_pop) + f64(0.13))))){(scene_it_1604.v_gone = true);
let scene_y_1606:f64=(f64(scene_it_1604.v_y) - f64(6.0));
if(scene_it_1604.v_gem)scene_rings_1463.push($object9977(scene_it_1604.v_x,scene_y_1606,scene_t_1508));
scene_lights_1459.add(scene_it_1604.v_x,scene_y_1606,18.0,(scene_it_1604.v_gem?$get9979(scene_it_1604.v_G,4.0):$get9980(scene_C_1446,5.0)),0.65,0.25);
{let scene_i_1608:f64=0.0;for(;(scene_i_1608 < f64(4.0));scene_i_1608++){let scene_a_1610:f64=scene_R_1450.range(0.0,TAU);let scene_sp_1612:f64=scene_R_1450.range(25.0,55.0);
scene_ps_1457.spawn(6.0,scene_it_1604.v_x,scene_y_1606,(f64((f64(cos(scene_a_1610)) * f64(scene_sp_1612))) - f64((f64(scene_it_1604.v_x) * f64(0.25)))),(f64((f64(sin(scene_a_1610)) * f64(scene_sp_1612))) - f64(20.0)),scene_R_1450.range(0.3,0.55),(truth(scene_i_1608)?((scene_it_1604.v_gem?$get9981(scene_it_1604.v_G,5.0):$get9982(scene_C_1446,6.0))):WHITE),scene_R_1450.range(0.6,1.5));}}
continue;}
if(scene_it_1604.v_rest){(scene_it_1604.v_settle += scene_dt_1575);
(scene_it_1604.v_vx -= (f64((f64(scene_it_1604.v_vx) * f64(9.0))) * f64(scene_dt_1575)));
(scene_it_1604.v_x = clamp((f64(scene_it_1604.v_x) + f64((f64(scene_it_1604.v_vx) * f64(scene_dt_1575)))),-(74.0),74.0));
continue;}
(scene_it_1604.v_vy += (f64(950.0) * f64(scene_dt_1575)));
(scene_it_1604.v_x += (f64(scene_it_1604.v_vx) * f64(scene_dt_1575)));
if((Math.abs(scene_it_1604.v_x) > f64(74.0)))(((scene_it_1604.v_x = (f64(Math.sign(scene_it_1604.v_x)) * f64(74.0)))) , ((scene_it_1604.v_vx *= -(0.3))));
(scene_it_1604.v_y += (f64(scene_it_1604.v_vy) * f64(scene_dt_1575)));
(scene_it_1604.v_spin += (f64(scene_it_1604.v_vs) * f64(scene_dt_1575)));
let scene_bottom_1614:f64=(f64(scene_it_1604.v_y) + f64(scene_it_1604.v_r));
if(($logical9983=(scene_bottom_1614 >= f64(-(0.5))),$logical9983?(scene_it_1604.v_vy > f64(0.0)):false)){(scene_it_1604.v_y = (f64(-(0.5)) - f64(scene_it_1604.v_r)));
if((scene_it_1604.v_vy > f64(110.0))){scene_ps_1457.spawn(5.0,scene_it_1604.v_x,-(1.0),scene_R_1450.range(-(20.0),20.0),-(scene_R_1450.range(4.0,12.0)),scene_R_1450.range(0.25,0.45),scene_DUST_1469,scene_R_1450.range(1.0,1.8));
if((scene_it_1604.v_vy > f64(220.0))){{let scene_i_1616:f64=0.0;for(;(scene_i_1616 < f64(2.0));scene_i_1616++)scene_ps_1457.spawn(0.0,scene_it_1604.v_x,-(1.0),scene_R_1450.range(-(90.0),90.0),-(scene_R_1450.range(60.0,140.0)),scene_R_1450.range(0.1,0.22));}
scene_lights_1459.add(scene_it_1604.v_x,-(2.0),9.0,$get9984(scene_C_1446,5.0),0.5,0.12);}
(scene_it_1604.v_vy = (f64(-(scene_it_1604.v_vy)) * f64(0.42)));
(scene_it_1604.v_vx *= 0.5);
(scene_it_1604.v_vs *= 0.55);}else {(scene_it_1604.v_rest = true);
(scene_it_1604.v_vy = 0.0);}}}}}
{let scene_i_1618:f64=(f64(scene_rings_1463.length) - f64(1.0));for(;(scene_i_1618 >= f64(0.0));scene_i_1618--)if(((f64(scene_t_1508) - f64($get9985(scene_rings_1463,scene_i_1618)!.v_t0)) > f64(0.3)))scene_rings_1463.splice(i32(scene_i_1618),i32(1.0));}
if(($logical9986=!(scene_poofed_1512),$logical9986?(scene_t_1508 >= f64(scene_T_POOF_1222)):false)){(scene_poofed_1512 = true);
scene_lights_1459.add(0.0,-(12.0),40.0,$get9987(scene_C_1446,5.0),0.5,0.6);
scene_L_1242.begin(-(20.0),-(32.0));
scene_paintChest_1207(scene_C_1446,scene_W_1448,scene_lidAngle_1536(0.0),0.3);
scene_L_1242.outline($get9988(scene_W_1448,0.0));
scene_f_1620=scene_L_1242.v_f;
scene_top_1622=0.0;
$array9989((scene_f_1620.color)!,scene_fn1627);
$array9990((scene_f_1620.color)!,scene_fn1634);}
{const $items9991=scene_bits_1465;for(let $i9992:i32=0;$i9992<$items9991.length;$i9992++){let scene_b_1642:Record8138=$items9991[$i9992];if(($logical9993=!(scene_b_1642.v_done),$logical9993?(scene_t_1508 >= f64(scene_b_1642.v_td)):false)){(scene_b_1642.v_done = true);
if(scene_b_1642.v_mote)scene_dust_1467.spawn(7.0,(f64(scene_b_1642.v_x) + f64(0.5)),(f64(scene_b_1642.v_y) + f64(0.5)),scene_R_1450.range(-(28.0),28.0),-(scene_R_1450.range(14.0,50.0)),scene_R_1450.range(0.4,0.8),$get9994(scene_C_1446,5.0),scene_R_1450.range(0.5,1.1));}}}
scene_ps_1457.update(scene_dt_1575);
scene_dust_1467.update(scene_dt_1575);
scene_lights_1459.update(scene_dt_1575);}
function scene_fn1627(scene_c_1628:f64=NaN,scene_i_1629:f64=NaN,$arg2:Uint32Array=changetype<Uint32Array>(0)):f64{return ($logical9995=scene_c_1628,truth($logical9995)?((scene_top_1622 = Math.min(scene_top_1622,(f64(Math.floor((f64(scene_i_1629) / f64(scene_f_1620.w)))) + f64(scene_f_1620.oy))))):$logical9995);
return NaN;}
function scene_fn1634(scene_c_1635:f64=NaN,scene_i_1636:f64=NaN,$arg2:Uint32Array=changetype<Uint32Array>(0)):void{if(!(truth(scene_c_1635)))return;
let scene_x_1638:f64=(f64(((f64(scene_i_1636) % f64(scene_f_1620.w)))) + f64(scene_f_1620.ox));let scene_y_1640:f64=(f64(Math.floor((f64(scene_i_1636) / f64(scene_f_1620.w)))) + f64(scene_f_1620.oy));
scene_bits_1465.push($object9996(scene_x_1638,scene_y_1640,scene_c_1635,(f64((f64(scene_T_POOF_1222) + f64((f64(((f64(((f64(scene_y_1640) - f64(scene_top_1622)))) / f64(-(scene_top_1622))))) * f64(0.32))))) + f64((f64(rand(scene_x_1638,scene_y_1640,21.0)) * f64(0.05)))),($logical9998=(scene_c_1635 != $get9997(scene_W_1448,0.0)),$logical9998?(rand(scene_x_1638,scene_y_1640,23.0) < f64(0.14)):false)));}
function scene_fn1645(scene_p_1646:Writer=changetype<Writer>(0)):void{if((scene_t_1508 < f64((f64(scene_T_POOF_1222) + f64(0.2)))))shared_blobShadow_833(scene_p_1646,0.0,15.0,(f64(1.0) - f64(smooth(scene_T_POOF_1222,(f64(scene_T_POOF_1222) + f64(0.2)),scene_t_1508))));
scene_ps_1457.draw(1);}
function scene_fn1649(scene_p_1650:Writer=changetype<Writer>(0)):void{scene_g_1652=scene_inner_1551();let scene_sh_1654:Record6980=scene_shake_1514();let scene_th_1656:f64=scene_lidAngle_1536(scene_sh_1654.v_lid);
let scene_open_1658:f64=((scene_t_1508 >= f64(scene_T_OPEN_1218))?1.0:0.0);
shared_pool_837(scene_p_1650,0.0,0.0,(f64(30.0) + f64((f64(10.0) * f64(scene_g_1652)))),4.0,$get10000(scene_C_1446,4.0),(f64(((f64(0.1) + f64((f64(0.18) * f64(scene_open_1658)))))) * f64(scene_g_1652)));
scene_p_1650.glow(0.0,-(16.0),(f64(24.0) + f64((f64(8.0) * f64(scene_g_1652)))),$get10001(scene_C_1446,4.0),(f64(((f64(0.1) + f64((f64(0.2) * f64(scene_open_1658)))))) * f64(scene_g_1652)));
if((scene_t_1508 < f64(scene_T_POOF_1222))){scene_L_1242.begin(-(20.0),-(32.0));
scene_paintChest_1207(scene_C_1446,scene_W_1448,scene_th_1656,Math.min(1.2,scene_g_1652));
scene_L_1242.outline($get10002(scene_W_1448,0.0));
scene_L_1242.draw(scene_p_1650,scene_sh_1654.v_dx,-(scene_sh_1654.v_hop));}else {const $items10003=scene_bits_1465;for(let $i10004:i32=0;$i10004<$items10003.length;$i10004++){let scene_b_1660:Record8138=$items10003[$i10004];if(!(scene_b_1660.v_done))scene_p_1650.px(scene_b_1660.v_x,scene_b_1660.v_y,(((f64(scene_b_1660.v_td) - f64(scene_t_1508)) < f64(0.04))?(((scene_b_1660.v_c == $get10005(scene_W_1448,0.0))?$get10006(scene_C_1446,3.0):$get10007(scene_C_1446,6.0))):scene_b_1660.v_c));}}
if((scene_t_1508 < f64(scene_T_OPEN_1218))){scene_p_1650.glowLine(-(11.0),(f64(-(9.5)) - f64(scene_sh_1654.v_hop)),11.0,(f64(-(9.5)) - f64(scene_sh_1654.v_hop)),5.0,$get10008(scene_C_1446,5.0),(f64(0.22) * f64(scene_g_1652)));
if(($logical10009=(scene_g_1652 > f64(0.35)),$logical10009?(scene_sh_1654.v_lid < f64(0.015)):false))scene_p_1650.lineBoth((f64(-(10.0)) + f64(scene_sh_1654.v_dx)),(f64(-(10.0)) - f64(scene_sh_1654.v_hop)),(f64(9.0) + f64(scene_sh_1654.v_dx)),(f64(-(10.0)) - f64(scene_sh_1654.v_hop)),scene_fn1664,scene_fn1669);
scene_p_1650.glow(scene_sh_1654.v_dx,(f64(-(7.0)) - f64(scene_sh_1654.v_hop)),6.0,$get10010(scene_C_1446,6.0),(f64(0.35) * f64(scene_g_1652)));
if((scene_sh_1654.v_lid > f64(0.015))){let scene_i_1672:f64=0.0;for(;(scene_i_1672 < f64(8.0));scene_i_1672++){let scene_x_1674:f64=(f64((f64((f64(-(10.5)) + f64((f64(scene_i_1672) * f64(3.0))))) + f64(scene_sh_1654.v_dx))) + f64((f64(((f64(rand(scene_i_1672,3.0)) - f64(0.5)))) * f64(1.5))));let scene_a_1676:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(((f64(scene_x_1674) / f64(11.0)))) * f64(1.25))));let scene_l_1678:f64=(f64(((f64(7.0) + f64((f64(rand(scene_i_1672,Math.floor((f64(scene_t_1508) * f64(30.0))),1.0)) * f64(12.0)))))) * f64(Math.min(1.0,(f64(scene_sh_1654.v_lid) / f64(0.05)))));
let scene_y0_1680:f64=(f64(-(10.0)) - f64(scene_sh_1654.v_hop));
scene_p_1650.lineBoth(scene_x_1674,scene_y0_1680,(f64(scene_x_1674) + f64((f64(cos(scene_a_1676)) * f64(scene_l_1678)))),(f64(scene_y0_1680) + f64((f64(sin(scene_a_1676)) * f64(scene_l_1678)))),scene_fn1684,scene_fn1689);
scene_p_1650.glowLine(scene_x_1674,scene_y0_1680,(f64(scene_x_1674) + f64((f64((f64(cos(scene_a_1676)) * f64(scene_l_1678))) * f64(0.7)))),(f64(scene_y0_1680) + f64((f64((f64(sin(scene_a_1676)) * f64(scene_l_1678))) * f64(0.7)))),3.0,$get10011(scene_C_1446,5.0),0.25);}}}
{const $items10012=scene_rays_1471;for(let $i10013:i32=0;$i10013<$items10012.length;$i10013++){let scene_r_1692:Record1564=$items10012[$i10013];{scene_k_1694=scene_rayK_1563(scene_r_1692);
if((scene_k_1694 <= f64(0.01)))continue;
scene_ox_1696=(f64(sin(scene_r_1692.v_a)) * f64(7.0));scene_oy_1698=-(12.0);scene_dx_1700=sin(scene_r_1692.v_a);scene_dy_1702=-(cos(scene_r_1692.v_a));scene_len_1704=(f64(scene_r_1692.v_len) * f64(((f64(0.88) + f64((f64(0.12) * f64(sin((f64((f64((f64(scene_t_1508) * f64(scene_r_1692.v_f))) * f64(0.7))) + f64(scene_r_1692.v_ph))))))))));scene_tw_1706=Math.tan(scene_r_1692.v_w);
let scene_x1_1708:f64=(f64(scene_ox_1696) + f64((f64(scene_dx_1700) * f64(scene_len_1704))));let scene_y1_1710:f64=(f64(scene_oy_1698) + f64((f64(scene_dy_1702) * f64(scene_len_1704))));
scene_p_1650.shade((f64(Math.min(scene_ox_1696,scene_x1_1708)) - f64(8.0)),(f64(Math.min(scene_oy_1698,scene_y1_1710)) - f64(8.0)),(f64(Math.max(scene_ox_1696,scene_x1_1708)) + f64(8.0)),(f64(Math.max(scene_oy_1698,scene_y1_1710)) + f64(8.0)),scene_fn1716);}}}
if(($logical10014=(scene_t_1508 >= f64(scene_T_OPEN_1218)),$logical10014?(scene_t_1508 < f64((f64(scene_T_OPEN_1218) + f64(0.2)))):false)){let scene_a_1733:f64=(f64(((f64(scene_t_1508) - f64(scene_T_OPEN_1218)))) / f64(0.2));
support_flare_604(scene_p_1650,0.0,-(14.0),(f64(22.0) * f64(pow((f64(1.0) - f64(scene_a_1733)),1.4))),(f64(1.0) - f64(scene_a_1733)),scene_C_1446);}
{const $items10015=scene_loot_1461;for(let $i10016:i32=0;$i10016<$items10015.length;$i10016++){let scene_it_1735:Record6707=$items10015[$i10016];{if(($logical10017=!(scene_it_1735.v_up),$logical10017?true:scene_it_1735.v_gone))continue;
let scene_pu_1737:f64=(f64(scene_t_1508) - f64(scene_it_1735.v_pop));let scene_lift_1739:f64=((scene_pu_1737 > f64(0.0))?(f64(6.0) * f64(ease_outCubic(clamp((f64(scene_pu_1737) / f64(0.1)))))):0.0);let scene_wh_1741:bool=(scene_pu_1737 > f64(0.095));
let scene_y_1743:f64=(f64(scene_it_1735.v_y) - f64(scene_lift_1739));let scene_ax_1745:f64=scene_it_1735.v_ax;let scene_spin_1747:f64=scene_it_1735.v_spin;
let scene_flat_1749:bool=false;
if(($logical10018=scene_it_1735.v_rest,$logical10018?!(scene_it_1735.v_gem):false)){let scene_w_1751:f64=(f64(exp((f64(-(scene_it_1735.v_settle)) * f64(8.0)))) * f64(Math.abs(cos((f64(scene_it_1735.v_settle) * f64(22.0))))));
(scene_ax_1745 = 0.0);
(scene_spin_1747 = Math.acos(clamp((f64(0.5) + f64((f64(0.5) * f64(scene_w_1751)))),0.0,1.0)));
(scene_flat_1749 = (scene_w_1751 < f64(0.12)));
(scene_y_1743 = (scene_flat_1749?(f64(-(1.5)) - f64(scene_lift_1739)):(f64((f64(-(scene_it_1735.v_r)) * f64(cos(scene_spin_1747)))) - f64(scene_lift_1739))));}
if((scene_it_1735.v_y > f64(-(10.0))))shared_blobShadow_833(scene_p_1650,scene_it_1735.v_x,3.0,(f64(0.7) * f64(((f64(1.0) - f64(clamp((f64(-(scene_it_1735.v_y)) / f64(30.0)))))))));
if(scene_it_1735.v_gem)shared_gemlet_841(scene_IL_1244,scene_p_1650,scene_it_1735.v_x,scene_y_1743,scene_it_1735.v_r,(scene_it_1735.v_rest?(f64(0.4) * f64(Math.sign(scene_it_1735.v_vs))):scene_it_1735.v_spin),scene_it_1735.v_G,scene_wh_1741);else shared_coin_839(scene_IL_1244,scene_p_1650,(scene_flat_1749?(f64(round(scene_it_1735.v_x)) + f64(0.5)):scene_it_1735.v_x),scene_y_1743,scene_it_1735.v_r,scene_ax_1745,(scene_flat_1749?Math.acos(0.5):scene_spin_1747),scene_C_1446,scene_wh_1741,1.0,!(scene_flat_1749));
scene_p_1650.glow(scene_it_1735.v_x,scene_y_1743,9.0,(scene_it_1735.v_gem?$get10019(scene_it_1735.v_G,4.0):$get10020(scene_C_1446,5.0)),(scene_it_1735.v_rest?0.26:0.18));
scene_p_1650.glow(scene_it_1735.v_x,scene_y_1743,3.0,WHITE,0.12);
if(($logical10021=scene_it_1735.v_rest,$logical10021?(scene_t_1508 < f64(scene_it_1735.v_pop)):false)){let scene_u_1753:f64=(f64(((f64((f64(scene_t_1508) * f64(0.9))) + f64(scene_it_1735.v_ph)))) % f64(1.0));
if((scene_u_1753 < f64(0.16)))shared_glint_835(scene_p_1650,(f64(scene_it_1735.v_x) - f64(1.0)),(f64(scene_y_1743) - f64(1.5)),(f64(2.6) * f64(sin((f64(((f64(scene_u_1753) / f64(0.16)))) * f64(Math.PI))))),(scene_it_1735.v_gem?$get10022(scene_it_1735.v_G,5.0):$get10023(scene_C_1446,6.0)),0.5);}}}}
{const $items10024=scene_rings_1463;for(let $i10025:i32=0;$i10025<$items10024.length;$i10025++){let scene_r_1755:Record7653|null=$items10024[$i10025];{let scene_k_1757:f64=(f64(((f64(scene_t_1508) - f64(scene_r_1755!.v_t0)))) / f64(0.3));let scene_e_1759:f64=ease_outCubic(scene_k_1757);
scene_p_1650.ring(scene_r_1755!.v_x,scene_r_1755!.v_y,(f64(2.0) + f64((f64(5.0) * f64(scene_e_1759)))),1.0,((scene_k_1757 < f64(0.3))?WHITE:$get10026(scene_C_1446,6.0)),(f64(1.15) - f64(scene_k_1757)));
scene_p_1650.glow(scene_r_1755!.v_x,scene_r_1755!.v_y,12.0,$get10027(scene_C_1446,5.0),(f64(0.45) * f64(((f64(1.0) - f64(scene_k_1757))))));
if((scene_k_1757 < f64(0.5)))shared_glint_835(scene_p_1650,scene_r_1755!.v_x,scene_r_1755!.v_y,(f64(3.4) * f64(((f64(1.0) - f64((f64(scene_k_1757) / f64(0.5))))))),$get10028(scene_C_1446,6.0),0.55);}}}
scene_ps_1457.draw(0);
scene_dust_1467.draw();
scene_lights_1459.draw();}
function scene_fn1664(scene_u_1665:f64=NaN):f64{return (((Math.abs((f64(scene_u_1665) - f64(0.5))) < f64(0.2))?WHITE:$get10029(scene_C_1446,6.0)));
return NaN;}
function scene_fn1669(scene_u_1670:f64=NaN):f64{return (f64((f64(((f64(scene_g_1652) - f64(0.35)))) * f64(2.2))) * f64(((f64(1.0) - f64((f64(Math.abs((f64(scene_u_1670) - f64(0.5)))) * f64(0.9)))))));
return NaN;}
function scene_fn1684(scene_u_1685:f64=NaN):f64{return (((scene_u_1685 < f64(0.25))?WHITE:((scene_u_1685 < f64(0.6))?$get10030(scene_C_1446,6.0):$get10031(scene_C_1446,5.0))));
return NaN;}
function scene_fn1689(scene_u_1690:f64=NaN):f64{return (f64(1.15) - f64(scene_u_1690));
return NaN;}
function scene_fn1716(scene_x_1717:f64=NaN,scene_y_1718:f64=NaN,scene_out_1719:PaintValue=changetype<PaintValue>(0)):f64{let scene_rx_1721:f64=(f64(scene_x_1717) - f64(scene_ox_1696));let scene_ry_1723:f64=(f64(scene_y_1718) - f64(scene_oy_1698));let scene_d_1725:f64=(f64((f64(scene_rx_1721) * f64(scene_dx_1700))) + f64((f64(scene_ry_1723) * f64(scene_dy_1702))));
if(($logical10032=(scene_d_1725 < f64(0.0)),$logical10032?true:(scene_d_1725 > f64(scene_len_1704))))return NaN;
let scene_q_1727:f64=Math.abs((f64((f64(scene_rx_1721) * f64(scene_dy_1702))) - f64((f64(scene_ry_1723) * f64(scene_dx_1700)))));let scene_hw_1729:f64=(f64(0.6) + f64((f64(scene_d_1725) * f64(scene_tw_1706))));let scene_f_1731:f64=((scene_q_1727 < f64(scene_hw_1729))?(f64(1.0) - f64((f64(0.35) * f64(((f64(scene_q_1727) / f64(scene_hw_1729))))))):(f64(0.65) * f64(((f64(1.0) - f64((f64(((f64(scene_q_1727) - f64(scene_hw_1729)))) / f64(1.6))))))));
if((scene_f_1731 <= f64(0.0)))return NaN;
(scene_out_1719.l = ((scene_q_1727 < f64((f64(scene_hw_1729) * f64(0.45))))?$get10033(scene_C_1446,6.0):$get10034(scene_C_1446,5.0)));
(scene_out_1719.k = (f64((f64((f64((f64(scene_k_1694) * f64(0.55))) * f64(scene_f_1731))) * f64(pow((f64(1.0) - f64((f64(scene_d_1725) / f64(scene_len_1704)))),1.4)))) * f64(smooth(5.0,14.0,scene_d_1725))));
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
let support_PF_612:Record2329=$object10035(1.0,2.0,4.0);
let support_B_614:Record2341=$object10036(0.0,1.0,2.0);
let shared_INK_988:f64=hex(-15464437.0);
let scene_GEMS_1211:Array<Array<f64>|null>=$array10037(([[-15595990.0,-14020754.0,-12837704.0,-10862352.0,-6911233.0,-2698497.0],[-15785978.0,-14267889.0,-12550118.0,-10436556.0,-6229878.0,-2031656.0],[-13627382.0,-9426412.0,-4173792.0,-1012678.0,-13684.0,-3876.0],[-14022118.0,-10087362.0,-5756822.0,-2076512.0,-25392.0,-7952.0]])!,scene_fn1215);
let scene_T_OPEN_1218:f64=0.8;let scene_T_COLLECT_1220:f64=2.55;let scene_T_POOF_1222:f64=3.3;
let scene_RATTLES_1224:Array<Array<f64>>=[[0.1,0.4],[0.32,0.62],[0.5,0.8],[0.64,1.0]];
let scene_HW_1226:f64=12.0;let scene_FH_1228:f64=9.0;let scene_CS_1230:f64=0.94;let scene_SN_1232:f64=0.34;let scene_HB_1234:f64=(f64(scene_FH_1228) / f64(scene_CS_1230));let scene_LA_1236:f64=6.0;let scene_LB_1238:f64=5.5;let scene_STRAPS_1240:Array<f64>=[-(9.0),7.0];
let scene_L_1242:Record4688=new Record4688(40.0,44.0);let scene_IL_1244:Record4688=new Record4688(16.0,16.0);
let scene_tone_1306:((a0:Array<f64>,a1:f64,a2:Array<f64>)=>f64)=scene_fn1312;
let scene_IRON_1317:Array<f64>=$array10038(([-15332082.0,-14148579.0,-12702161.0,-10992057.0,-8492438.0,-5465960.0])!,hex);
function $array9755(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object9756():Record470{const r=new Record470();return r;}
function $get9758(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9759(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9761(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9765(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push9766(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object9767():Record511{const r=new Record511();return r;}
function $get9769(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9771(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object9773(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object9776(a0:f64):Record2252{const r=new Record2252();r.v_length=a0;return r;}
function $from9778(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array9780(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9781(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9782(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array9784(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9785(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9786(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9787(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9788(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9789():Record3172{const r=new Record3172();return r;}
function $array9790(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9797(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9799(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9806(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9807(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9810(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9811(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9812(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9814(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9816(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9817(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9818(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9819(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9820(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9821(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9825(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9826(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9827(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9828(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9829(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9832(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9833(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9834(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9835(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9836(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array9837(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>|null{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object9839(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64):Record5446|null{const r=new Record5446();r.v_row=a0;r.v_al=a1;r.v_dep=a2;r.v_out=a3;r.has_v_out=true;r.v_lit=a4;return r;}
function $spread9841(a0:Array<Record5446|null>):Array<Record5446|null>{const r=new Array<Record5446|null>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $spread9843(a0:Array<Record5446|null>):Array<Record5446|null>{const r=new Array<Record5446|null>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $get9855(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9856(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9858(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9859(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9860(a:Array<Record5446|null>,i:f64):Record5446|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array9863(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $array9864(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $get9872(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9873(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9874(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9876(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9877(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9879(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9880(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9881(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9882(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9883(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9884(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9885(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9886(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9888(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9889(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9890(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9891(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9892(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9895(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9897(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9898(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9899(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9900(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9901(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9906(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9907(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9909(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9911(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9913(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9914(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9915(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9916(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9917(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9919(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9920(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9921(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9922(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9923(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9918(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>,a3:f64):Record6558{const r=new Record6558();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;r.v_haze=a3;return r;}
function $get9924(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9925(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9926(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9927(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9928(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9930(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9931(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9932(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9933(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9929(a0:Rng,a1:Array<f64>):Record6558{const r=new Record6558();r.v_rng=a0;r.v_sparks=a1;return r;}
function $get9934(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9935(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9936(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9937(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9938(a0:f64):Record6589{const r=new Record6589();r.v_length=a0;return r;}
function $from9940(n:f64,cb:((a0:f64,a1:f64)=>Record1564)):Array<Record1564>{const out=new Array<Record1564>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $get9942(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object9941(a0:bool,a1:Array<f64>|null,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:bool,a8:bool,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64,a14:f64,a15:f64,a16:bool):Record6707{const r=new Record6707();r.v_gem=a0;r.has_v_gem=true;r.v_G=a1;r.v_x=a2;r.v_y=a3;r.v_vx=a4;r.v_vy=a5;r.v_t0=a6;r.v_up=a7;r.has_v_up=true;r.v_rest=a8;r.has_v_rest=true;r.v_r=a9;r.v_ax=a10;r.v_spin=a11;r.v_vs=a12;r.v_settle=a13;r.v_ph=a14;r.v_pop=a15;r.v_gone=a16;r.has_v_gone=true;return r;}
function $spread9944(a0:Array<Record6707>):Array<Record6707>{const r=new Array<Record6707>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $spread9945(a0:Array<Record6707>):Array<Record6707>{const r=new Array<Record6707>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $array9946(a:Array<Record6707>,cb:((a0:Record6707,a1:f64,a2:Array<Record6707>)=>f64)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $spread9947(a0:Array<Record6707>):Array<Record6707>{const r=new Array<Record6707>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $spread9948(a0:Array<Record6707>):Array<Record6707>{const r=new Array<Record6707>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $object9949(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record7192{const r=new Record7192();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object9950(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record1564{const r=new Record1564();r.v_a=a0;r.v_len=a1;r.v_w=a2;r.v_d=a3;r.v_f=a4;r.v_ph=a5;return r;}
function $object9957(a0:f64,a1:f64,a2:f64):Record6980{const r=new Record6980();r.v_dx=a0;r.v_hop=a1;r.v_lid=a2;return r;}
function $get9967(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9968(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9970(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9972(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9973(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9977(a0:f64,a1:f64,a2:f64):Record7653|null{const r=new Record7653();r.v_x=a0;r.v_y=a1;r.v_t0=a2;return r;}
function $get9979(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9980(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9981(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9982(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9984(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9985(a:Array<Record7653|null>,i:f64):Record7653|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get9987(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9988(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array9989(a:Uint32Array,cb:((a0:f64,a1:f64,a2:Uint32Array)=>f64)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $array9990(a:Uint32Array,cb:((a0:f64,a1:f64,a2:Uint32Array)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get9994(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9997(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9996(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool):Record8138{const r=new Record8138();r.v_x=a0;r.v_y=a1;r.v_c=a2;r.v_td=a3;r.v_mote=a4;r.has_v_mote=true;return r;}
function $get10000(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10001(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10002(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10005(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10006(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10007(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10008(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10010(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10011(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10019(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10020(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10022(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10023(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10026(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10027(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10028(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10029(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10030(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10031(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10033(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10034(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10035(a0:f64,a1:f64,a2:f64):Record2329{const r=new Record2329();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object10036(a0:f64,a1:f64,a2:f64):Record2341{const r=new Record2341();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $array10037(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array10038(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10042(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10043(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10044(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10046(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10049(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10052(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10057(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10060(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10064(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10068(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10071(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10072(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10073(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10074(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10075(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10077(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10078(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10079(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10082(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10084(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2386|null,a12:f64,a13:f64):Record2386|null{const r=new Record2386();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get10086(a:Array<Record2386|null>,i:f64):Record2386|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array10093(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10095(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10096(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10097(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10098(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10099(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10100():Record2351{const r=new Record2351();return r;}
let savedFx:Record7192=changetype<Record7192>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1760();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_wood=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30])))];o.v_coins=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1209(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
