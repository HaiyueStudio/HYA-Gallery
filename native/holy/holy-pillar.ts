// Native port of holy/holy-pillar; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1887{v_length:f64=NaN;}
class Record2807{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1398{v_palette:Array<f64>=changetype<Array<f64>>(0);v_shafts:f64=NaN;v_seed:f64=NaN;}
class Record4245{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record4282{v_length:f64=NaN;}
class Record1164{v_ph:f64=NaN;v_far:f64=NaN;v_spread:f64=NaN;v_th:f64=NaN;v_b:f64=NaN;}
class Record4356{v_length:f64=NaN;}
class Record4362{v_x:f64=NaN;v_y:f64=NaN;v_v:f64=NaN;v_amp:f64=NaN;v_f:f64=NaN;v_ph:f64=NaN;}
class Record3710{v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_len:f64=NaN;v_wid:f64=NaN;v_delay:f64=NaN;v_back:bool=false;has_v_back:bool=false;v_side:f64=NaN;v_ph:f64=NaN;v_w:f64=NaN;v_amp:f64=NaN;v_sink:f64=NaN;v_va:f64=NaN;v_tilt:f64=NaN;v_max:f64=NaN;v_life:f64=NaN;v_age:f64=NaN;v_landed:bool=false;has_v_landed:bool=false;v_x:f64=NaN;v_y:f64=NaN;}
class Record5727{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record2021|null>=changetype<Array<Record2021|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1986=$object6803()){(this.v_list = []);
(this.v_ground = ($nullish6804=support_opts_622.v_ground,($nullish6804==null?(support_fn625):$nullish6804)));}
add(support_b_632:Record2021|null=null):void{let support_life_634:f64=($nullish6786=support_b_632!.v_life,(isNaN($nullish6786)?1.0:$nullish6786));
this.v_list.push($object6787(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record2021|null=$get6789(this.v_list,support_i_646);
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
if(($logical6791=($logical6790=(support_b_648!.v_g <= f64(0.0)),$logical6790?true:(support_b_648!.v_y < f64(support_floor_650))),$logical6791?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical6792=(support_b_648!.v_bounce > f64(0.0)),$logical6792?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items6793=this.v_list;for(let $i6794:i32=0;$i6794<$items6793.length;$i6794++){let support_b_660:Record2021|null=$items6793[$i6794];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array6796(((($nullish6797=support_b_660!.v_ramp,($nullish6797==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6797))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get6798(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get6799(support_R_670,(f64(support_n_672) - f64(1.0))):$get6800(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get6801(support_R_670,(f64(support_n_672) - f64(3.0))):$get6802(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class shared_Class966{v_R:Rng=changetype<Rng>(0);v_floor:f64=NaN;v_list:Array<Record3710|null>=changetype<Array<Record3710|null>>(0);constructor(shared_rng_973:Rng=changetype<Rng>(0),shared_floor_974:f64=0.0){(this.v_R = shared_rng_973);
(this.v_floor = shared_floor_974);
(this.v_list = []);}
add(shared_f_981:Record3710|null=null):void{let shared_R_983:Rng=this.v_R;
this.v_list.push($object6805(0.0,0.0,0.0,7.0,2.0,0.0,false,shared_R_983.sign(),shared_R_983.range(0.0,TAU),shared_R_983.range(3.2,4.6),shared_R_983.range(6.0,11.0),shared_R_983.range(14.0,24.0),shared_R_983.range(-(9.0),9.0),shared_R_983.range(-(0.35),0.35),shared_f_981,shared_f_981!.v_life,0.0,false));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_993:f64=NaN):void{{let shared_i_995:f64=(f64(this.v_list.length) - f64(1.0));for(;(shared_i_995 >= f64(0.0));shared_i_995--){let shared_f_997:Record3710|null=$get6807(this.v_list,shared_i_995);
if((shared_f_997!.v_delay > f64(0.0))){(shared_f_997!.v_delay -= shared_dt_993);
continue;}
if((((shared_f_997!.v_life -= shared_dt_993)) <= f64(0.0))){this.v_list.splice(i32(shared_i_995),i32(1.0));
continue;}
(shared_f_997!.v_age += shared_dt_993);
if(shared_f_997!.v_landed){(shared_f_997!.v_a += (f64(((f64((f64(round((f64(shared_f_997!.v_a) / f64(Math.PI)))) * f64(Math.PI))) - f64(shared_f_997!.v_a)))) * f64(Math.min(1.0,(f64(shared_dt_993) * f64(10.0))))));
continue;}
(shared_f_997!.v_vx -= (f64((f64(shared_f_997!.v_vx) * f64(3.4))) * f64(shared_dt_993)));
(shared_f_997!.v_vy -= (f64((f64(shared_f_997!.v_vy) * f64(3.4))) * f64(shared_dt_993)));
let shared_s_999:f64=smooth(0.1,0.6,shared_f_997!.v_age);let shared_ph_1001:f64=(f64((f64(shared_f_997!.v_age) * f64(shared_f_997!.v_w))) + f64(shared_f_997!.v_ph));let shared_c_1003:f64=cos(shared_ph_1001);
(shared_f_997!.v_x += (f64(((f64(shared_f_997!.v_vx) + f64((f64((f64((f64(sin(shared_ph_1001)) * f64(shared_f_997!.v_amp))) * f64(shared_s_999))) * f64(0.9)))))) * f64(shared_dt_993)));
(shared_f_997!.v_y += (f64(((f64(shared_f_997!.v_vy) + f64((f64((f64(shared_f_997!.v_sink) * f64(shared_s_999))) * f64(((f64((f64((f64(shared_c_1003) * f64(shared_c_1003))) * f64(1.5))) - f64(0.2))))))))) * f64(shared_dt_993)));
let shared_rest_1005:f64=(f64((f64((f64(round((f64(shared_f_997!.v_a) / f64(Math.PI)))) * f64(Math.PI))) + f64(shared_f_997!.v_tilt))) + f64((f64(sin(shared_ph_1001)) * f64(0.6))));
(shared_f_997!.v_a += (f64((f64((f64(shared_f_997!.v_va) * f64(shared_dt_993))) * f64(((f64(1.0) - f64(shared_s_999)))))) + f64((f64(((f64(shared_rest_1005) - f64(shared_f_997!.v_a)))) * f64(Math.min(1.0,(f64((f64(shared_dt_993) * f64(5.0))) * f64(shared_s_999))))))));
if((shared_f_997!.v_y >= f64((f64(this.v_floor) - f64(0.5))))){(shared_f_997!.v_y = (f64(this.v_floor) - f64(0.5)));
(shared_f_997!.v_landed = true);
(shared_f_997!.v_life = Math.min(shared_f_997!.v_life,0.6));}}}}
draw(shared_p_1013:Writer=changetype<Writer>(0),shared_R_1014:Array<f64>=changetype<Array<f64>>(0),shared_layer_1015:string=""):void{{const $items6808=this.v_list;for(let $i6809:i32=0;$i6809<$items6808.length;$i6809++){let shared_f_1017:Record3710|null=$items6808[$i6809];{if(($logical6811=(shared_f_1017!.v_delay > f64(0.0)),$logical6811?true:(($logical6810=shared_layer_1015,($logical6810!="")?(((shared_f_1017!.v_back?"back":"front")) != shared_layer_1015):false))))continue;
let shared_k_1019:f64=(f64(shared_f_1017!.v_life) / f64(shared_f_1017!.v_max));let shared_a_1021:f64=Math.min(Math.min(1.0,(f64(shared_f_1017!.v_life) / f64(0.45))),(f64(shared_f_1017!.v_age) / f64(0.06)));let shared_ca_1023:f64=cos(shared_f_1017!.v_a);let shared_sa_1025:f64=sin(shared_f_1017!.v_a);
shared_feather_837(shared_p_1013,(f64(shared_f_1017!.v_x) - f64((f64(((f64(shared_ca_1023) * f64(shared_f_1017!.v_len)))) / f64(2.0)))),(f64(shared_f_1017!.v_y) - f64((f64(((f64(shared_sa_1025) * f64(shared_f_1017!.v_len)))) / f64(2.0)))),shared_f_1017!.v_a,shared_f_1017!.v_len,shared_f_1017!.v_wid,shared_R_1014,shared_a_1021,shared_f_1017!.v_side,((shared_f_1017!.v_age < f64(0.06))?1.0:0.0),0.2);
shared_p_1013.glow(shared_f_1017!.v_x,shared_f_1017!.v_y,(f64(4.0) + f64((f64(shared_f_1017!.v_len) * f64(0.5)))),$get6812(shared_R_1014,(f64(shared_R_1014.length) - f64(3.0))),(f64((f64(0.22) * f64(shared_a_1021))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shared_k_1019))))))));}}}}}
class Record1964{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1976{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2021{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1986{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6636:bool=false;
let $logical6645:f64=NaN;
let $logical6646:f64=NaN;
let $logical6665:bool=false;
let $nullish6673:f64=NaN;
let $nullish6674:f64=NaN;
let $logical6675:bool=false;
let $logical6676:bool=false;
let $logical6677:bool=false;
let $logical6678:bool=false;
let $logical6680:bool=false;
let $logical6682:bool=false;
let $logical6683:bool=false;
let $logical6684:((a0:f64)=>f64)|null=null;
let $logical6685:((a0:f64)=>bool)|null=null;
let $logical6686:bool=false;
let $logical6694:bool=false;
let $logical6695:bool=false;
let $logical6697:bool=false;
let $logical6724:bool=false;
let $logical6727:bool=false;
let $logical6730:bool=false;
let $logical6731:bool=false;
let $logical6732:bool=false;
let $logical6733:bool=false;
let $logical6745:bool=false;
let $logical6750:bool=false;
let $logical6752:bool=false;
let $logical6753:bool=false;
let $logical6759:bool=false;
let $logical6760:bool=false;
let $logical6761:bool=false;
let $logical6764:bool=false;
let $logical6766:bool=false;
let $logical6767:bool=false;
let $logical6769:bool=false;
let $logical6770:bool=false;
let $logical6772:bool=false;
let $logical6775:bool=false;
let $logical6780:bool=false;
let $logical6782:bool=false;
let $nullish6786:f64=NaN;
let $logical6790:bool=false;
let $logical6791:bool=false;
let $logical6792:bool=false;
let $nullish6795:Array<f64>=changetype<Array<f64>>(0);
let $nullish6797:Array<f64>=changetype<Array<f64>>(0);
let $nullish6804:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical6810:string="";
let $logical6811:bool=false;
let scene_col_1311:((a0:f64,a1:bool)=>f64)=changetype<((a0:f64,a1:bool)=>f64)>(0);
let scene_burnt_1304:((a0:f64)=>bool)=changetype<((a0:f64)=>bool)>(0);
let scene_keep_1292:((a0:f64)=>bool)=changetype<((a0:f64)=>bool)>(0);
let scene_heat_1288:f64=NaN;
let scene_u_1286:f64=NaN;
let scene_spin_1255:f64=NaN;
let scene_lightAt_1176:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_pulse_1163:((a0:Record1164,a1:f64,a2:f64)=>f64)=changetype<((a0:Record1164,a1:f64,a2:f64)=>f64)>(0);
let scene_width_1152:((a0:Record1164,a1:f64,a2:f64)=>f64)=changetype<((a0:Record1164,a1:f64,a2:f64)=>f64)>(0);
let scene_fade_1145:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_liftD_1138:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_frontD_1129:((a0:Record1164,a1:f64)=>f64)=changetype<((a0:Record1164,a1:f64)=>f64)>(0);
let scene_angle_1114:((a0:Record1164,a1:f64)=>f64)=changetype<((a0:Record1164,a1:f64)=>f64)>(0);
let scene_glinted_1112:bool=false;
let scene_shut_1110:bool=false;
let scene_hit_1108:bool=false;
let scene_t_1106:f64=NaN;
let scene_core_1104:Uint8Array=changetype<Uint8Array>(0);
let scene_row_1102:Float32Array=changetype<Float32Array>(0);
let scene_DMAX_1100:f64=NaN;
let scene_motes_1093:Array<Record4362>=changetype<Array<Record4362>>(0);
let scene_shafts_1080:Array<Record1164>=changetype<Array<Record1164>>(0);
let scene_feathers_1078:shared_Class966=changetype<shared_Class966>(0);
let scene_lights_1076:Lights=changetype<Lights>(0);
let scene_ps_1071:Particles=changetype<Particles>(0);
let scene_WING_1069:Array<f64>=changetype<Array<f64>>(0);
let scene_mid_1067:f64=NaN;
let scene_R_1065:Rng=changetype<Rng>(0);
let scene_C_1061:Array<f64>=changetype<Array<f64>>(0);
let shared_B_937:Array<f64>=changetype<Array<f64>>(0);
let shared_lead_935:f64=NaN;
let shared_edge_933:f64=NaN;
let shared_sa_923:f64=NaN;
let shared_ca_921:f64=NaN;
let shared_quill_917:f64=NaN;
let shared_side_915:f64=NaN;
let shared_a_914:f64=NaN;
let shared_wid_912:f64=NaN;
let shared_len_911:f64=NaN;
let shared_y_909:f64=NaN;
let shared_x_908:f64=NaN;
let shared_p_907:Writer=changetype<Writer>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical6636=(numbers_t_412 <= f64(numbers_t0_413)),$logical6636?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6637((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object6638()):Array<Array<f64>|null>{const $bind6639:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind6639.v_jag)?0.22:$bind6639.v_jag);let shape_depth_482:f64=(isNaN($bind6639.v_depth)?5.0:$bind6639.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get6640(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind6642:Array<f64>|null=$get6641(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind6642![0];let shape_ay_495:f64=$bind6642![1];const $bind6644:Array<f64>|null=$get6643(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind6644![0];let shape_by_500:f64=$bind6644![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push6648(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical6645=shape_L_506,truth($logical6645)?$logical6645:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical6646=shape_L_506,truth($logical6646)?$logical6646:1.0)))))) * f64(shape_off_508))))],$get6647(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object6649()):Array<Array<Array<f64>|null>>{const $bind6650:Record511=$arg2;let shape_count_518:f64=(isNaN($bind6650.v_count)?3.0:$bind6650.v_count);let shape_len_520:f64=(isNaN($bind6650.v_len)?20.0:$bind6650.v_len);let shape_jag_522:f64=(isNaN($bind6650.v_jag)?0.3:$bind6650.v_jag);let shape_spread_524:f64=(isNaN($bind6650.v_spread)?0.9:$bind6650.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind6652:Array<f64>|null=$get6651(shape_path_516,shape_i_530);let shape_x_533:f64=$bind6652![0];let shape_y_535:f64=$bind6652![1];const $bind6654:Array<f64>|null=$get6653(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind6654![0];let shape_py_540:f64=$bind6654![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object6655(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from6660(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array6662((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get6663(support_R_704,(f64(support_n_706) - f64(2.0))):$get6664(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical6665=(support_r_736 <= f64(0.0)),$logical6665?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array6666((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get6667(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get6668(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get6669(support_R_747,(f64(support_n_749) - f64(3.0))):$get6670(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2807=$object6671()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array6672((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish6673=support_opts_783.v_a,(isNaN($nullish6673)?1.0:$nullish6673));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish6674=support_opts_783.v_glint,(isNaN($nullish6674)?-(1.0):$nullish6674));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical6678=($logical6676=($logical6675=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical6675?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical6676?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical6678?true:(($logical6677=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical6677?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get6679(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical6680=(support_glint_802 >= f64(0.0)),$logical6680?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get6681(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical6683=($logical6682=(support_u_813 >= f64(0.0)),$logical6682?(support_u_813 <= f64(1.0)):false),$logical6683?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_oval_NN_833(shared_p_848:Writer=changetype<Writer>(0),shared_cx_849:f64=NaN,shared_cy_850:f64=NaN,shared_rx_851:f64=NaN,shared_ry_852:f64=NaN,shared_c_853:f64=NaN,shared_a_854:f64=1.0,shared_keep_855:((a0:f64)=>f64)|null=null):void{if((shared_rx_851 < f64(0.5)))return;
let shared_n_857:f64=(f64(Math.ceil((f64((f64(Math.max(shared_rx_851,shared_ry_852)) * f64(TAU))) * f64(1.5)))) + f64(6.0));let shared_fc_859:bool=false;let shared_fa_861:bool=false;
{let shared_j_863:f64=0.0;for(;(shared_j_863 < f64(shared_n_857));shared_j_863++){let shared_g_865:f64=(f64(((f64(shared_j_863) / f64(shared_n_857)))) * f64(TAU));
if(($logical6684=shared_keep_855,(changetype<usize>($logical6684)!=0)?!(truth(shared_keep_855!(shared_g_865))):false))continue;
shared_p_848.dot((f64(shared_cx_849) + f64((f64(cos(shared_g_865)) * f64(shared_rx_851)))),(f64(shared_cy_850) + f64((f64(sin(shared_g_865)) * f64(shared_ry_852)))),shared_c_853,shared_a_854);}}}
function shared_oval_FN_835(shared_p_876:Writer=changetype<Writer>(0),shared_cx_877:f64=NaN,shared_cy_878:f64=NaN,shared_rx_879:f64=NaN,shared_ry_880:f64=NaN,shared_c_881:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_882:f64=1.0,shared_keep_883:((a0:f64)=>bool)|null=null):void{if((shared_rx_879 < f64(0.5)))return;
let shared_n_885:f64=(f64(Math.ceil((f64((f64(Math.max(shared_rx_879,shared_ry_880)) * f64(TAU))) * f64(1.5)))) + f64(6.0));let shared_fc_887:bool=true;let shared_fa_889:bool=false;
{let shared_j_891:f64=0.0;for(;(shared_j_891 < f64(shared_n_885));shared_j_891++){let shared_g_893:f64=(f64(((f64(shared_j_891) / f64(shared_n_885)))) * f64(TAU));
if(($logical6685=shared_keep_883,(changetype<usize>($logical6685)!=0)?!(shared_keep_883!(shared_g_893)):false))continue;
shared_p_876.dot((f64(shared_cx_877) + f64((f64(cos(shared_g_893)) * f64(shared_rx_879)))),(f64(shared_cy_878) + f64((f64(sin(shared_g_893)) * f64(shared_ry_880)))),shared_c_881(shared_g_893),shared_a_882);}}}
function shared_feather_837($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,shared_ang_910:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,shared_R_913:Array<f64>=changetype<Array<f64>>(0),$arg7:f64=1.0,$arg8:f64=1.0,shared_hot_916:f64=0.0,$arg10:f64=0.02):void{shared_p_907=$arg0;shared_x_908=$arg1;shared_y_909=$arg2;shared_len_911=$arg4;shared_wid_912=$arg5;shared_a_914=$arg7;shared_side_915=$arg8;shared_quill_917=$arg10;if(($logical6686=(shared_len_911 < f64(1.5)),$logical6686?true:(shared_a_914 <= f64(0.02))))return;
let shared_n_919:f64=shared_R_913.length;shared_ca_921=cos(shared_ang_910);shared_sa_923=sin(shared_ang_910);let shared_x1_925:f64=(f64(shared_x_908) + f64((f64(shared_ca_921) * f64(shared_len_911))));let shared_y1_927:f64=(f64(shared_y_909) + f64((f64(shared_sa_923) * f64(shared_len_911))));let shared_pad_929:f64=(f64(shared_wid_912) + f64(1.2));let shared_h_931:bool=(shared_hot_916 > f64(0.5));
shared_edge_933=(shared_h_931?$get6687(shared_R_913,(f64(shared_n_919) - f64(3.0))):$get6688(shared_R_913,(f64(shared_n_919) - f64(5.0))));shared_lead_935=(shared_h_931?WHITE:$get6689(shared_R_913,(f64(shared_n_919) - f64(2.0))));shared_B_937=(shared_h_931?[WHITE,WHITE,$get6690(shared_R_913,(f64(shared_n_919) - f64(2.0)))]:[$get6691(shared_R_913,(f64(shared_n_919) - f64(2.0))),$get6692(shared_R_913,(f64(shared_n_919) - f64(3.0))),$get6693(shared_R_913,(f64(shared_n_919) - f64(4.0)))]);
shared_p_907.each((f64(Math.min(shared_x_908,shared_x1_925)) - f64(shared_pad_929)),(f64(Math.min(shared_y_909,shared_y1_927)) - f64(shared_pad_929)),(f64(Math.max(shared_x_908,shared_x1_925)) + f64(shared_pad_929)),(f64(Math.max(shared_y_909,shared_y1_927)) + f64(shared_pad_929)),shared_fn944);}
function shared_fn944(shared_px_945:f64=NaN,shared_py_946:f64=NaN,shared_sx_947:f64=NaN,shared_sy_948:f64=NaN):void{let shared_dx_950:f64=(f64(shared_px_945) - f64(shared_x_908));let shared_dy_952:f64=(f64(shared_py_946) - f64(shared_y_909));let shared_u_954:f64=(f64(((f64((f64(shared_dx_950) * f64(shared_ca_921))) + f64((f64(shared_dy_952) * f64(shared_sa_923)))))) / f64(shared_len_911));
if(($logical6694=(shared_u_954 < f64(0.0)),$logical6694?true:(shared_u_954 > f64(1.05))))return;
let shared_v_956:f64=(f64(((f64((f64(-(shared_dx_950)) * f64(shared_sa_923))) + f64((f64(shared_dy_952) * f64(shared_ca_921)))))) * f64(shared_side_915));let shared_av_958:f64=Math.abs(shared_v_956);
let shared_w_960:f64=(f64((f64(shared_wid_912) * f64(Math.sqrt(clamp((f64(((f64(shared_u_954) - f64(shared_quill_917)))) / f64(0.22))))))) * f64(Math.sqrt(Math.max(0.0,(f64(1.0) - f64(pow(Math.max(0.0,(f64(((f64(shared_u_954) - f64(0.55)))) / f64(0.47))),2.0)))))));
let shared_lim_962:f64=((shared_v_956 < f64(0.0))?(f64(shared_w_960) * f64(0.42)):shared_w_960);let shared_fade_964:f64=((shared_u_954 < f64(0.72))?1.0:(f64(1.0) - f64((f64(((f64(shared_u_954) - f64(0.72)))) * f64(1.6)))));
if(($logical6695=(shared_av_958 < f64(0.5)),$logical6695?(shared_u_954 < f64(0.9)):false))return shared_p_907.put(shared_sx_947,shared_sy_948,((shared_u_954 < f64(0.5))?WHITE:$get6696(shared_B_937,0.0)),shared_a_914);
if(($logical6697=(shared_av_958 > f64((f64(shared_lim_962) + f64(0.05)))),$logical6697?true:(shared_w_960 < f64(0.5))))return;
if(((f64(shared_lim_962) - f64(shared_av_958)) < f64(1.0)))return ((shared_v_956 > f64(0.0))?shared_p_907.put(shared_sx_947,shared_sy_948,((shared_u_954 > f64(0.85))?$get6698(shared_B_937,2.0):shared_edge_933),(f64(shared_a_914) * f64(shared_fade_964))):shared_p_907.put(shared_sx_947,shared_sy_948,shared_lead_935,shared_a_914));
if((shared_u_954 < f64(0.72)))return shared_p_907.put(shared_sx_947,shared_sy_948,((shared_u_954 < f64(0.38))?$get6699(shared_B_937,0.0):$get6700(shared_B_937,1.0)),shared_a_914);
shared_p_907.blendPx(shared_sx_947,shared_sy_948,$get6701(shared_B_937,2.0),(f64(shared_a_914) * f64(shared_fade_964)));}
function scene_fn1053(scene_x_1054:f64=NaN):f64{return (f64(scene_x_1054) - f64(Math.floor(scene_x_1054)));
return NaN;}
function scene_create_1027(scene_o_1059:Record1398=changetype<Record1398>(0)):Record5727{scene_C_1061=fit(scene_o_1059.v_palette,8.0);let scene_N_1063:f64=Math.max(3.0,f64(i32(i64(scene_o_1059.v_shafts))|i32(i64(0.0))));scene_R_1065=new Rng(scene_o_1059.v_seed);scene_mid_1067=(f64(((f64(scene_N_1063) - f64(1.0)))) / f64(2.0));
scene_WING_1069=[$get6702(scene_C_1061,2.0),$get6703(scene_C_1061,3.0),$get6704(scene_C_1061,4.0),$get6705(scene_C_1061,5.0),$get6706(scene_C_1061,6.0),WHITE];
scene_ps_1071=new Particles(scene_R_1065,scene_fn1074,[WHITE,$get6711(scene_C_1061,6.0),$get6712(scene_C_1061,5.0),$get6713(scene_C_1061,3.0)],0);
scene_lights_1076=new Lights();scene_feathers_1078=new shared_Class966(scene_R_1065,0.0);
scene_shafts_1080=$from6716(scene_N_1063,scene_fn1085);
scene_motes_1093=$from6719(72.0,scene_fn1096);
{let scene_i_1098:f64=0.0;for(;(scene_i_1098 < f64(6.0));scene_i_1098++)scene_feathers_1078.add($object6720(scene_R_1065.range(-(46.0),46.0),scene_R_1065.range(-(150.0),-(100.0)),scene_R_1065.range(-(8.0),8.0),scene_R_1065.range(0.0,8.0),scene_R_1065.range(-(0.4),0.4),scene_R_1065.range(7.0,9.0),scene_R_1065.range(1.9,2.3),scene_R_1065.range(1.4,1.7),scene_R_1065.range(26.0,36.0),((f64(scene_i_1098) % f64(3.0)) == 0.0),(f64((f64((f64(scene_HIT_1041) + f64(0.1))) + f64((f64(scene_i_1098) * f64(0.16))))) + f64(scene_R_1065.range(0.0,0.08)))));}
scene_DMAX_1100=(f64(scene_PY_1031) - f64(scene_TOP_1029));scene_row_1102=new Float32Array(i32(192.0));scene_core_1104=new Uint8Array(i32(192.0));
scene_t_1106=0.0;scene_hit_1108=false;scene_shut_1110=false;scene_glinted_1112=false;
scene_angle_1114=scene_fn1119;
scene_frontD_1129=scene_fn1134;
scene_liftD_1138=scene_fn1142;
scene_fade_1145=scene_fn1149;
scene_width_1152=scene_fn1158;
scene_pulse_1163=scene_fn1169;
scene_lightAt_1176=scene_fn1181;
scene_fan_1201
scene_sun_1247
scene_sigil_1278
return $object6721(scene_fn1356,scene_fn1384,scene_fn1388);
return changetype<Record5727>(0);}
function scene_fn1074($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1085(scene___1086:f64=NaN,scene_i_1087:f64=NaN):Record1164{let scene_off_1089:f64=(f64(scene_i_1087) - f64(scene_mid_1067));let scene_far_1091:f64=(f64(Math.abs(scene_off_1089)) / f64(scene_mid_1067));
return $object6722((f64((f64(scene_off_1089) * f64(((f64(0.4) / f64(scene_mid_1067)))))) + f64(scene_R_1065.range(-(0.02),0.02))),(f64(scene_R_1065.range(0.05,0.085)) * f64(((f64(1.0) - f64((f64(scene_far_1091) * f64(0.25))))))),(f64(((f64(1.0) - f64((f64(scene_far_1091) * f64(0.35)))))) * f64(scene_R_1065.range(0.8,1.0))),scene_R_1065.range(0.0,1.0),scene_far_1091);
return changetype<Record1164>(0);}
function scene_fn1096():Record4362{return ($object6723(scene_R_1065.range(-(80.0),80.0),scene_R_1065.range(0.0,1.0),scene_R_1065.range(7.0,18.0),scene_R_1065.range(0.5,2.5),scene_R_1065.range(0.6,1.5),scene_R_1065.range(0.0,TAU)));
return changetype<Record4362>(0);}
function scene_fn1119(scene_s_1120:Record1164=changetype<Record1164>(0),scene_tt_1121:f64=NaN):f64{let scene_st_1123:f64=(f64(scene_s_1120.v_far) * f64(0.1));let scene_open_1125:f64=ease_outBack(numbers_seg_394(scene_tt_1121,(f64(scene_OPEN_1039) + f64(scene_st_1123)),(f64((f64(scene_OPEN_1039) + f64(scene_st_1123))) + f64(0.42))),1.5);let scene_fold_1127:f64=ease_inOutCubic(numbers_seg_394(scene_tt_1121,(f64(scene_FOLD_1043) - f64((f64(scene_s_1120.v_far) * f64(0.1)))),scene_SHUT_1045));
return (f64((f64(scene_s_1120.v_th) * f64(scene_open_1125))) * f64(((f64(1.0) - f64(scene_fold_1127)))));
return NaN;}
function scene_fn1134(scene_s_1135:Record1164=changetype<Record1164>(0),scene_tt_1136:f64=NaN):f64{return (f64(scene_DMAX_1100) * f64(((f64(1.0) - f64(ease_inQuad(numbers_seg_394(scene_tt_1136,(f64(scene_OPEN_1039) + f64((f64(scene_s_1135.v_far) * f64(0.06)))),(f64(scene_HIT_1041) + f64((f64(scene_s_1135.v_far) * f64(0.06)))))))))));
return NaN;}
function scene_fn1142(scene_tt_1143:f64=NaN):f64{return (f64(scene_DMAX_1100) * f64(ease_inQuad(numbers_seg_394(scene_tt_1143,(f64(scene_SHUT_1045) + f64(0.05)),scene_LIFT_1047))));
return NaN;}
function scene_fn1149(scene_tt_1150:f64=NaN):f64{return (f64(smooth(scene_OPEN_1039,(f64(scene_OPEN_1039) + f64(0.1)),scene_tt_1150)) * f64(((f64(1.0) - f64(smooth((f64(scene_LIFT_1047) - f64(0.05)),(f64(scene_LIFT_1047) + f64(0.05)),scene_tt_1150))))));
return NaN;}
function scene_fn1158(scene_s_1159:Record1164=changetype<Record1164>(0),scene_d_1160:f64=NaN,scene_tt_1161:f64=NaN):f64{return (f64(((f64(1.4) + f64((f64(scene_d_1160) * f64(scene_s_1159.v_spread)))))) * f64(lerp(1.0,0.25,smooth(scene_SHUT_1045,scene_LIFT_1047,scene_tt_1161))));
return NaN;}
function scene_fn1169(scene_s_1170:Record1164=changetype<Record1164>(0),scene_d_1171:f64=NaN,scene_tt_1172:f64=NaN):f64{if(($logical6724=(scene_tt_1172 < f64(scene_HIT_1041)),$logical6724?true:(scene_tt_1172 > f64(scene_SHUT_1045))))return 1.0;
let scene_D_1174:f64=(f64(scene_DMAX_1100) * f64(((f64(1.0) - f64(scene_frac_1049((f64((f64(((f64(scene_tt_1172) - f64(scene_HIT_1041)))) / f64(0.6))) + f64(scene_s_1170.v_ph))))))));
return (f64(1.0) + f64((f64(0.9) * f64(exp(-((pow(((f64(((f64(scene_d_1171) - f64(scene_D_1174)))) / f64(12.0))),2.0))))))));
return NaN;}
function scene_fn1181(scene_x_1182:f64=NaN,scene_y_1183:f64=NaN):f64{let scene_dy_1185:f64=(f64(scene_PY_1031) - f64(scene_y_1183));
if((scene_dy_1185 <= f64(0.0)))return 0.0;
let scene_I_1187:f64=0.0;
{const $items6725=scene_shafts_1080;for(let $i6726:i32=0;$i6726<$items6725.length;$i6726++){let scene_s_1189:Record1164=$items6725[$i6726];{let scene_a_1191:f64=scene_angle_1114(scene_s_1189,scene_t_1106);let scene_d_1193:f64=(f64(scene_dy_1185) / f64(cos(scene_a_1191)));let scene_xc_1195:f64=(f64(Math.tan(scene_a_1191)) * f64(scene_dy_1185));let scene_hw_1197:f64=(f64((f64(scene_width_1152(scene_s_1189,scene_d_1193,scene_t_1106)) / f64(2.0))) / f64(cos(scene_a_1191)));
if(($logical6727=(scene_d_1193 < f64(scene_liftD_1138(scene_t_1106))),$logical6727?true:(scene_d_1193 < f64(scene_frontD_1129(scene_s_1189,scene_t_1106)))))continue;
let scene_v_1199:f64=(f64(((f64(scene_x_1182) - f64(scene_xc_1195)))) / f64(scene_hw_1197));
if((Math.abs(scene_v_1199) < f64(1.0)))(scene_I_1187 += (f64(((f64(1.0) - f64((f64(scene_v_1199) * f64(scene_v_1199)))))) * f64(scene_s_1189.v_b)));}}}
return (f64(scene_I_1187) * f64(scene_fade_1145(scene_t_1106)));
return NaN;}
function scene_fan_1201(scene_p_1205:Writer=changetype<Writer>(0)):void{let scene_k_1207:f64=scene_fade_1145(scene_t_1106);
if((scene_k_1207 <= f64(0.0)))return;
let scene_lift_1209:f64=scene_liftD_1138(scene_t_1106);
{let scene_y_1211:f64=Math.ceil(scene_TOP_1029);for(;(scene_y_1211 < f64(scene_PY_1031));scene_y_1211++){let scene_dy_1213:f64=(f64(scene_PY_1031) - f64(((f64(scene_y_1211) + f64(0.5)))));
scene_row_1102.fill(f32(0.0));
scene_core_1104.fill(u8(0.0));
let scene_any_1215:bool=false;
{const $items6728=scene_shafts_1080;for(let $i6729:i32=0;$i6729<$items6728.length;$i6729++){let scene_s_1217:Record1164=$items6728[$i6729];{let scene_a_1219:f64=scene_angle_1114(scene_s_1217,scene_t_1106);let scene_ca_1221:f64=cos(scene_a_1219);let scene_d_1223:f64=(f64(scene_dy_1213) / f64(scene_ca_1221));
if(($logical6730=(scene_d_1223 < f64(scene_lift_1209)),$logical6730?true:(scene_d_1223 < f64((f64(scene_frontD_1129(scene_s_1217,scene_t_1106)) - f64(6.0))))))continue;
let scene_xc_1225:f64=(f64(Math.tan(scene_a_1219)) * f64(scene_dy_1213));let scene_hw_1227:f64=(f64((f64(scene_width_1152(scene_s_1217,scene_d_1223,scene_t_1106)) / f64(2.0))) / f64(scene_ca_1221));let scene_soft_1229:f64=(f64(smooth((f64(scene_frontD_1129(scene_s_1217,scene_t_1106)) - f64(6.0)),(f64(scene_frontD_1129(scene_s_1217,scene_t_1106)) + f64(4.0)),scene_d_1223)) * f64(smooth(scene_lift_1209,(f64(scene_lift_1209) + f64(6.0)),scene_d_1223)));
let scene_I0_1231:f64=(f64((f64((f64(scene_s_1217.v_b) * f64(scene_pulse_1163(scene_s_1217,scene_d_1223,scene_t_1106)))) * f64(scene_soft_1229))) * f64(scene_k_1207));
{let scene_x_1233:f64=Math.floor((f64(scene_xc_1225) - f64(scene_hw_1227)));for(;(scene_x_1233 <= f64(Math.ceil((f64(scene_xc_1225) + f64(scene_hw_1227)))));scene_x_1233++){let scene_v_1235:f64=(f64(((f64((f64(scene_x_1233) + f64(0.5))) - f64(scene_xc_1225)))) / f64(scene_hw_1227));let scene_i_1237:f64=(f64(scene_x_1233) + f64(96.0));
if(($logical6732=($logical6731=(scene_i_1237 < f64(0.0)),$logical6731?true:(scene_i_1237 >= f64(192.0))),$logical6732?true:(Math.abs(scene_v_1235) >= f64(1.0))))continue;
scene_row_1102[i32(scene_i_1237)]+=f32((f64(scene_I0_1231) * f64(pow((f64(1.0) - f64((f64(scene_v_1235) * f64(scene_v_1235)))),1.3))));
(scene_any_1215 = true);}}
let scene_ci_1239:f64=(f64(round((f64(scene_xc_1225) - f64(0.5)))) + f64(96.0));
if(($logical6733=(scene_ci_1239 >= f64(0.0)),$logical6733?(scene_ci_1239 < f64(192.0)):false))scene_core_1104[i32(scene_ci_1239)]=u8(Math.max($get6734(scene_core_1104,scene_ci_1239),Math.min(255.0,(f64(scene_I0_1231) * f64(200.0)))));}}}
if(!(scene_any_1215))continue;
{let scene_i_1241:f64=0.0;for(;(scene_i_1241 < f64(192.0));scene_i_1241++){let scene_I_1243:f64=$get6735(scene_row_1102,scene_i_1241);
if((scene_I_1243 < f64(0.02)))continue;
let scene_x_1245:f64=(f64(scene_i_1241) - f64(96.0));
scene_p_1205.blend(scene_x_1245,scene_y_1211,$get6736(scene_C_1061,6.0),Math.min(0.6,(f64(scene_I_1243) * f64(0.38))));
scene_p_1205.light(scene_x_1245,scene_y_1211,$get6737(scene_C_1061,4.0),Math.min(0.9,(f64(scene_I_1243) * f64(0.32))));
if(truth($get6738(scene_core_1104,scene_i_1241)))scene_p_1205.dot(scene_x_1245,scene_y_1211,(($get6739(scene_core_1104,scene_i_1241) > f64(150.0))?WHITE:$get6740(scene_C_1061,6.0)),Math.min(1.0,(f64($get6741(scene_core_1104,scene_i_1241)) / f64(180.0))));}}}}
if((scene_t_1106 > f64((f64(scene_HIT_1041) - f64(0.05)))))scene_p_1205.glow(0.0,(f64(scene_PY_1031) - f64(3.0)),20.0,$get6742(scene_C_1061,5.0),(f64(0.5) * f64(scene_k_1207)));}
function scene_sun_1247(scene_p_1251:Writer=changetype<Writer>(0)):void{let scene_r_1253:f64=(f64((f64(15.0) * f64(ease_outBack(numbers_seg_394(scene_t_1106,0.02,0.45),1.8)))) * f64(((f64(1.0) - f64(ease_inBack(numbers_seg_394(scene_t_1106,scene_SHUT_1045,(f64(scene_LIFT_1047) + f64(0.1))),1.5))))));
if((scene_r_1253 > f64(0.5))){scene_spin_1255=(f64(scene_t_1106) * f64(0.6));
scene_p_1251.glow(0.0,scene_SUN_1033,Math.min(32.0,(f64(scene_r_1253) * f64(3.0))),$get6743(scene_C_1061,4.0),0.5);
scene_p_1251.glow(0.0,scene_SUN_1033,(f64(scene_r_1253) * f64(1.4)),WHITE,0.35);
scene_p_1251.circle(0.0,scene_SUN_1033,(f64(scene_r_1253) * f64(0.45)),WHITE);
shared_oval_NN_833(scene_p_1251,0.0,scene_SUN_1033,(f64(scene_r_1253) * f64(0.62)),(f64(scene_r_1253) * f64(0.62)),$get6744(scene_C_1061,6.0),1.0);
shared_oval_FN_835(scene_p_1251,0.0,scene_SUN_1033,scene_r_1253,scene_r_1253,scene_fn1259,1.0);
{let scene_j_1262:f64=0.0;for(;(scene_j_1262 < f64(16.0));scene_j_1262++){let scene_g_1264:f64=(f64(scene_spin_1255) + f64((f64(((f64(scene_j_1262) * f64(TAU)))) / f64(16.0))));let scene_l_1266:f64=(truth((f64(scene_j_1262) % f64(2.0)))?3.0:6.0);
scene_p_1251.lineBoth((f64(cos(scene_g_1264)) * f64(((f64(scene_r_1253) + f64(2.0))))),(f64(scene_SUN_1033) + f64((f64(sin(scene_g_1264)) * f64(((f64(scene_r_1253) + f64(2.0))))))),(f64(cos(scene_g_1264)) * f64(((f64((f64(scene_r_1253) + f64(2.0))) + f64(scene_l_1266))))),(f64(scene_SUN_1033) + f64((f64(sin(scene_g_1264)) * f64(((f64((f64(scene_r_1253) + f64(2.0))) + f64(scene_l_1266))))))),scene_fn1270,scene_fn1275);}}}
if(($logical6745=(scene_t_1106 > f64(scene_LIFT_1047)),$logical6745?(scene_t_1106 < f64((f64(scene_LIFT_1047) + f64(0.3)))):false))sparkle(scene_p_1251,0.0,scene_SUN_1033,(f64(10.0) * f64(((f64(1.0) - f64((f64(((f64(scene_t_1106) - f64(scene_LIFT_1047)))) / f64(0.3))))))),WHITE,$get6746(scene_C_1061,5.0),0.6);}
function scene_fn1259(scene_g_1260:f64=NaN):f64{return (((sin((f64((f64(scene_g_1260) * f64(6.0))) + f64((f64(scene_spin_1255) * f64(4.0))))) > f64(0.5))?WHITE:$get6747(scene_C_1061,5.0)));
return NaN;}
function scene_fn1270(scene_u_1271:f64=NaN):f64{return (((scene_u_1271 < f64(0.4))?$get6748(scene_C_1061,6.0):$get6749(scene_C_1061,4.0)));
return NaN;}
function scene_fn1275(scene_u_1276:f64=NaN):f64{return (f64(1.1) - f64(scene_u_1276));
return NaN;}
function scene_sigil_1278(scene_p_1283:Writer=changetype<Writer>(0),scene_back_1284:bool=false):void{if((scene_t_1106 < f64(scene_HIT_1041)))return;
scene_u_1286=numbers_seg_394(scene_t_1106,scene_HIT_1041,(f64(scene_HIT_1041) + f64(0.2)));scene_heat_1288=(f64(1.0) - f64(smooth(scene_SHUT_1045,(f64(scene_SHUT_1045) + f64(0.8)),scene_t_1106)));let scene_out_1290:f64=(f64(1.0) - f64(smooth((f64(scene_SHUT_1045) + f64(0.4)),(f64(scene_SHUT_1045) + f64(1.0)),scene_t_1106)));
if((scene_out_1290 <= f64(0.0)))return;
scene_keep_1292=(scene_back_1284?scene_fn1296:scene_fn1301);
scene_burnt_1304=scene_fn1308;
scene_col_1311=scene_fn1316;
shared_oval_FN_835(scene_p_1283,0.0,0.0,scene_RX_1037,(f64(scene_RX_1037) * f64(scene_SY_1035)),scene_fn1324,scene_out_1290,scene_fn1329);
shared_oval_FN_835(scene_p_1283,0.0,0.0,(f64(scene_RX_1037) * f64(0.72)),(f64((f64(scene_RX_1037) * f64(0.72))) * f64(scene_SY_1035)),scene_fn1334,scene_out_1290,scene_fn1339);
{let scene_j_1342:f64=0.0;for(;(scene_j_1342 < f64(12.0));scene_j_1342++){let scene_g_1344:f64=(f64((f64(scene_t_1106) * f64(0.35))) + f64((f64(((f64(scene_j_1342) * f64(TAU)))) / f64(12.0))));
if(($logical6750=!(scene_keep_1292(scene_g_1344)),$logical6750?true:!(scene_burnt_1304(scene_g_1344))))continue;
let scene_c_1346:f64=scene_col_1311(scene_g_1344,((f64(scene_j_1342) % f64(2.0)) == 0.0));let scene_r0_1348:f64=(f64(scene_RX_1037) * f64(0.78));let scene_r1_1350:f64=(f64(scene_RX_1037) * f64(((((f64(scene_j_1342) % f64(3.0)) == 0.0)?0.95:0.88))));
if(truth(scene_c_1346))scene_p_1283.line((f64(cos(scene_g_1344)) * f64(scene_r0_1348)),(f64((f64(sin(scene_g_1344)) * f64(scene_r0_1348))) * f64(scene_SY_1035)),(f64(cos(scene_g_1344)) * f64(scene_r1_1350)),(f64((f64(sin(scene_g_1344)) * f64(scene_r1_1350))) * f64(scene_SY_1035)),scene_c_1346,scene_out_1290);}}
if(!(scene_back_1284)){{let scene_i_1352:f64=-(2.0);for(;(scene_i_1352 <= f64(2.0));scene_i_1352++)scene_p_1283.glow((f64((f64(scene_i_1352) * f64(scene_RX_1037))) * f64(0.45)),-(2.0),16.0,$get6751(scene_C_1061,4.0),(f64((f64(((f64(0.34) - f64((f64(Math.abs(scene_i_1352)) * f64(0.05)))))) * f64(scene_out_1290))) * f64(((f64(0.5) + f64((f64(0.5) * f64(scene_heat_1288))))))));}
scene_p_1283.glow(0.0,-(1.0),10.0,WHITE,(f64((f64(0.3) * f64(scene_heat_1288))) * f64(scene_out_1290)));}}
function scene_fn1296(scene_g_1297:f64=NaN):bool{return (sin(scene_g_1297) < f64(0.0));
return false;}
function scene_fn1301(scene_g_1302:f64=NaN):bool{return (sin(scene_g_1302) >= f64(0.0));
return false;}
function scene_fn1308(scene_g_1309:f64=NaN):bool{return (Math.abs((f64((f64(((f64((f64(((f64((f64(scene_g_1309) - f64((f64(Math.PI) / f64(2.0))))) + f64(Math.PI)))) % f64(TAU))) + f64(TAU)))) % f64(TAU))) - f64(Math.PI))) <= f64((f64((f64(scene_u_1286) * f64(Math.PI))) + f64(0.01))));
return false;}
function scene_fn1316(scene_g_1317:f64=NaN,scene_hot_1318:bool=false):f64{if(!(scene_burnt_1304(scene_g_1317)))return 0.0;
let scene_flick_1320:bool=(rand(round((f64(scene_g_1317) * f64(40.0))),Math.floor((f64(scene_t_1106) * f64(20.0)))) < f64(0.18));
return (($logical6753=(scene_t_1106 < f64((f64(scene_HIT_1041) + f64(0.08)))),$logical6753?true:(($logical6752=scene_flick_1320,$logical6752?(scene_heat_1288 > f64(0.4)):false)))?WHITE:((scene_heat_1288 > f64(0.6))?((scene_hot_1318?$get6754(scene_C_1061,6.0):$get6755(scene_C_1061,5.0))):((scene_heat_1288 > f64(0.3))?$get6756(scene_C_1061,4.0):((scene_heat_1288 > f64(0.1))?$get6757(scene_C_1061,3.0):$get6758(scene_C_1061,2.0)))));
return NaN;}
function scene_fn1324(scene_g_1325:f64=NaN):f64{return scene_col_1311(scene_g_1325,true);
return NaN;}
function scene_fn1329(scene_g_1330:f64=NaN):bool{return ($logical6759=scene_keep_1292(scene_g_1330),$logical6759?scene_burnt_1304(scene_g_1330):false);
return false;}
function scene_fn1334(scene_g_1335:f64=NaN):f64{return scene_col_1311(scene_g_1335,false);
return NaN;}
function scene_fn1339(scene_g_1340:f64=NaN):bool{return ($logical6760=scene_keep_1292(scene_g_1340),$logical6760?scene_burnt_1304(scene_g_1340):false);
return false;}
function scene_fn1356(scene_dt_1357:f64=NaN):void{(scene_t_1106 += scene_dt_1357);
if(($logical6761=(scene_t_1106 < f64((f64(scene_OPEN_1039) + f64(0.1)))),$logical6761?scene_R_1065.chance(0.5):false)){let scene_a_1359:f64=scene_R_1065.range(0.0,TAU);let scene_D_1361:f64=scene_R_1065.range(22.0,34.0);let scene_x_1363:f64=(f64(cos(scene_a_1359)) * f64(scene_D_1361));let scene_y_1365:f64=(f64(scene_SUN_1033) + f64((f64(sin(scene_a_1359)) * f64(scene_D_1361))));let scene_T_1367:f64=scene_R_1065.range(0.18,0.28);let scene_v_1369:f64=(f64(((f64(((f64(scene_D_1361) - f64(10.0)))) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_1367)))) - f64(1.0)))));
scene_ps_1071.spawn(2.0,scene_x_1363,scene_y_1365,(f64(((f64(-(scene_x_1363)) / f64(scene_D_1361)))) * f64(scene_v_1369)),(f64(((f64(((f64(scene_SUN_1033) - f64(scene_y_1365)))) / f64(scene_D_1361)))) * f64(scene_v_1369)),scene_T_1367,(scene_R_1065.chance(0.5)?$get6762(scene_C_1061,6.0):$get6763(scene_C_1061,5.0)));}
if(($logical6764=!(scene_hit_1108),$logical6764?(scene_t_1106 >= f64(scene_HIT_1041)):false)){(scene_hit_1108 = true);
scene_lights_1076.add(0.0,-(30.0),64.0,$get6765(scene_C_1061,5.0),0.85,0.5);
scene_lights_1076.add(0.0,-(6.0),30.0,WHITE,0.8,0.12);
{let scene_i_1371:f64=0.0;for(;(scene_i_1371 < f64(26.0));scene_i_1371++){let scene_a_1373:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1065.range(-(1.2),1.2)));let scene_sp_1375:f64=scene_R_1065.range(70.0,190.0);
scene_ps_1071.spawn(0.0,scene_R_1065.range(-(3.0),3.0),-(2.0),(f64(cos(scene_a_1373)) * f64(scene_sp_1375)),(f64(sin(scene_a_1373)) * f64(scene_sp_1375)),scene_R_1065.range(0.25,0.6));}}}
if(($logical6767=($logical6766=(scene_t_1106 > f64(scene_HIT_1041)),$logical6766?(scene_t_1106 < f64((f64(scene_SHUT_1045) + f64(0.1)))):false),$logical6767?scene_R_1065.chance(0.35):false)){let scene_g_1377:f64=scene_R_1065.range(0.0,TAU);let scene_r_1379:f64=(f64(scene_RX_1037) * f64(((scene_R_1065.chance(0.5)?1.0:0.72))));
scene_ps_1071.spawn(7.0,(f64(cos(scene_g_1377)) * f64(scene_r_1379)),(f64((f64((f64(sin(scene_g_1377)) * f64(scene_r_1379))) * f64(scene_SY_1035))) - f64(1.0)),scene_R_1065.range(-(6.0),6.0),-(scene_R_1065.range(12.0,30.0)),scene_R_1065.range(0.5,0.8),$get6768(scene_C_1061,5.0),1.0,0.0,((sin(scene_g_1377) < f64(0.0))?4.0:0.0));}
if(($logical6770=($logical6769=(scene_t_1106 > f64(scene_HIT_1041)),$logical6769?(scene_t_1106 < f64(scene_FOLD_1043)):false),$logical6770?scene_R_1065.chance(0.05):false))scene_ps_1071.spawn(6.0,(f64(scene_R_1065.range(-(1.0),1.0)) * f64(40.0)),-(scene_R_1065.range(20.0,160.0)),0.0,scene_R_1065.range(2.0,8.0),scene_R_1065.range(0.3,0.6),(scene_R_1065.chance(0.5)?WHITE:$get6771(scene_C_1061,6.0)),scene_R_1065.range(0.8,1.8));
if(($logical6772=!(scene_shut_1110),$logical6772?(scene_t_1106 >= f64(scene_SHUT_1045)):false)){(scene_shut_1110 = true);
scene_lights_1076.add(0.0,-(60.0),70.0,$get6773(scene_C_1061,5.0),0.7,0.35);
{let scene_i_1381:f64=0.0;for(;(scene_i_1381 < f64(12.0));scene_i_1381++)scene_ps_1071.spawn(6.0,scene_R_1065.range(-(4.0),4.0),-(scene_R_1065.range(10.0,170.0)),scene_R_1065.range(-(25.0),25.0),scene_R_1065.range(-(10.0),10.0),scene_R_1065.range(0.4,0.8),(scene_R_1065.chance(0.5)?WHITE:$get6774(scene_C_1061,6.0)),scene_R_1065.range(0.8,2.0));}}
if(($logical6775=!(scene_glinted_1112),$logical6775?(scene_t_1106 >= f64(scene_LIFT_1047)):false)){(scene_glinted_1112 = true);
scene_lights_1076.add(0.0,scene_SUN_1033,40.0,WHITE,0.6,0.2);}
scene_ps_1071.update(scene_dt_1357);
scene_feathers_1078.update(scene_dt_1357);
scene_lights_1076.update(scene_dt_1357);}
function scene_fn1384(scene_p_1385:Writer=changetype<Writer>(0)):void{scene_fan_1201(scene_p_1385);
scene_sigil_1278(scene_p_1385,true);
scene_feathers_1078.draw(scene_p_1385,scene_WING_1069,"back");
scene_ps_1071.draw(1);}
function scene_fn1388(scene_p_1389:Writer=changetype<Writer>(0)):void{scene_sigil_1278(scene_p_1389,false);
{const $items6776=scene_motes_1093;for(let $i6777:i32=0;$i6777<$items6776.length;$i6777++){let scene_m_1391:Record4362=$items6776[$i6777];{let scene_y_1393:f64=(f64(scene_TOP_1029) + f64(((f64(((f64(((f64(((f64((f64(scene_m_1391.v_y) * f64(scene_DMAX_1100))) + f64((f64(scene_t_1106) * f64(scene_m_1391.v_v)))))) % f64(scene_DMAX_1100)))) + f64(scene_DMAX_1100)))) % f64(scene_DMAX_1100)))));let scene_x_1395:f64=(f64(scene_m_1391.v_x) + f64((f64(sin((f64((f64(scene_t_1106) * f64(scene_m_1391.v_f))) + f64(scene_m_1391.v_ph)))) * f64(scene_m_1391.v_amp))));let scene_I_1397:f64=scene_lightAt_1176(scene_x_1395,scene_y_1393);
if((scene_I_1397 < f64(0.2)))continue;
scene_p_1389.dot(scene_x_1395,scene_y_1393,((scene_I_1397 > f64(0.7))?WHITE:$get6778(scene_C_1061,6.0)),Math.min(1.0,(f64(scene_I_1397) * f64(1.3))));
scene_p_1389.light(scene_x_1395,scene_y_1393,$get6779(scene_C_1061,5.0),(f64(0.4) * f64(Math.min(1.0,scene_I_1397))));}}}
scene_sun_1247(scene_p_1389);
if(($logical6780=(scene_t_1106 > f64((f64(scene_HIT_1041) - f64(0.02)))),$logical6780?(scene_t_1106 < f64((f64(scene_HIT_1041) + f64(0.25)))):false))sparkle(scene_p_1389,0.0,(f64(scene_PY_1031) - f64(2.0)),(f64(12.0) * f64(((f64(1.0) - f64((f64(((f64(scene_t_1106) - f64(scene_HIT_1041)))) / f64(0.25))))))),WHITE,$get6781(scene_C_1061,5.0),0.7);
if(($logical6782=(scene_t_1106 > f64(scene_SHUT_1045)),$logical6782?(scene_t_1106 < f64((f64(scene_SHUT_1045) + f64(0.2)))):false))sparkle(scene_p_1389,0.0,(f64(scene_PY_1031) - f64(2.0)),(f64(8.0) * f64(((f64(1.0) - f64((f64(((f64(scene_t_1106) - f64(scene_SHUT_1045)))) / f64(0.2))))))),WHITE,$get6783(scene_C_1061,5.0),0.5);
scene_feathers_1078.draw(scene_p_1389,scene_WING_1069,"front");
scene_ps_1071.draw(0);
scene_lights_1076.draw();}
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
let support_PF_612:Record1964=$object6784(1.0,2.0,4.0);
let support_B_614:Record1976=$object6785(0.0,1.0,2.0);
let scene_TOP_1029:f64=-(204.0);let scene_PY_1031:f64=-(1.0);let scene_SUN_1033:f64=(f64(scene_TOP_1029) + f64(38.0));let scene_SY_1035:f64=0.24;let scene_RX_1037:f64=26.0;
let scene_OPEN_1039:f64=0.3;let scene_HIT_1041:f64=0.66;let scene_FOLD_1043:f64=2.05;let scene_SHUT_1045:f64=2.45;let scene_LIFT_1047:f64=2.75;
let scene_frac_1049:((a0:f64)=>f64)=scene_fn1053;
function $array6637(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6638():Record470{const r=new Record470();return r;}
function $get6640(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6641(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6643(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6647(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push6648(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6649():Record511{const r=new Record511();return r;}
function $get6651(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6653(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object6655(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6658(a0:f64):Record1887{const r=new Record1887();r.v_length=a0;return r;}
function $from6660(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6662(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6663(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6664(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6666(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6667(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6668(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6669(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6670(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6671():Record2807{const r=new Record2807();return r;}
function $array6672(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6679(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6681(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6687(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6688(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6689(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6690(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6691(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6692(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6693(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6696(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6698(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6699(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6700(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6701(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6702(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6703(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6704(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6705(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6706(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6708(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6709(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6710(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6707(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record4245{const r=new Record4245();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get6711(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6712(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6713(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6714(a0:f64):Record4282{const r=new Record4282();r.v_length=a0;return r;}
function $from6716(n:f64,cb:((a0:f64,a1:f64)=>Record1164)):Array<Record1164>{const out=new Array<Record1164>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object6717(a0:f64):Record4356{const r=new Record4356();r.v_length=a0;return r;}
function $from6719(n:f64,cb:(()=>Record4362)):Array<Record4362>{const out=new Array<Record4362>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $object6720(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:bool,a10:f64):Record3710|null{const r=new Record3710();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_a=a4;r.v_len=a5;r.v_wid=a6;r.v_life=a7;r.v_sink=a8;r.v_back=a9;r.has_v_back=true;r.v_delay=a10;return r;}
function $object6721(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record5727{const r=new Record5727();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object6722(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1164{const r=new Record1164();r.v_th=a0;r.v_spread=a1;r.v_b=a2;r.v_ph=a3;r.v_far=a4;return r;}
function $object6723(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record4362{const r=new Record4362();r.v_x=a0;r.v_y=a1;r.v_v=a2;r.v_amp=a3;r.v_f=a4;r.v_ph=a5;return r;}
function $get6734(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6735(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6736(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6737(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6738(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6739(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6740(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6741(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6742(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6743(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6744(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6746(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6747(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6748(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6749(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6751(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6754(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6755(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6756(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6757(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6758(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6762(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6763(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6765(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6768(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6771(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6773(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6774(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6778(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6779(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6781(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6783(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6784(a0:f64,a1:f64,a2:f64):Record1964{const r=new Record1964();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6785(a0:f64,a1:f64,a2:f64):Record1976{const r=new Record1976();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6787(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2021|null,a12:f64,a13:f64):Record2021|null{const r=new Record2021();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6789(a:Array<Record2021|null>,i:f64):Record2021|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array6796(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6798(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6799(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6800(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6801(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6802(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6803():Record1986{const r=new Record1986();return r;}
function $object6805(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64,a14:Record3710|null,a15:f64,a16:f64,a17:bool):Record3710|null{const r=new Record3710();r.v_vx=a0;r.v_vy=a1;r.v_a=a2;r.v_len=a3;r.v_wid=a4;r.v_delay=a5;r.v_back=a6;r.has_v_back=true;r.v_side=a7;r.v_ph=a8;r.v_w=a9;r.v_amp=a10;r.v_sink=a11;r.v_va=a12;r.v_tilt=a13;if(!isNaN(a14!.v_vx)){r.v_vx=a14!.v_vx;}if(!isNaN(a14!.v_vy)){r.v_vy=a14!.v_vy;}if(!isNaN(a14!.v_a)){r.v_a=a14!.v_a;}if(!isNaN(a14!.v_len)){r.v_len=a14!.v_len;}if(!isNaN(a14!.v_wid)){r.v_wid=a14!.v_wid;}if(!isNaN(a14!.v_delay)){r.v_delay=a14!.v_delay;}if(a14!.has_v_back){r.v_back=a14!.v_back;r.has_v_back=true;}if(!isNaN(a14!.v_side)){r.v_side=a14!.v_side;}if(!isNaN(a14!.v_ph)){r.v_ph=a14!.v_ph;}if(!isNaN(a14!.v_w)){r.v_w=a14!.v_w;}if(!isNaN(a14!.v_amp)){r.v_amp=a14!.v_amp;}if(!isNaN(a14!.v_sink)){r.v_sink=a14!.v_sink;}if(!isNaN(a14!.v_va)){r.v_va=a14!.v_va;}if(!isNaN(a14!.v_tilt)){r.v_tilt=a14!.v_tilt;}if(!isNaN(a14!.v_max)){r.v_max=a14!.v_max;}if(!isNaN(a14!.v_life)){r.v_life=a14!.v_life;}if(!isNaN(a14!.v_age)){r.v_age=a14!.v_age;}if(a14!.has_v_landed){r.v_landed=a14!.v_landed;r.has_v_landed=true;}if(!isNaN(a14!.v_x)){r.v_x=a14!.v_x;}if(!isNaN(a14!.v_y)){r.v_y=a14!.v_y;}r.v_max=a15;r.v_age=a16;r.v_landed=a17;r.has_v_landed=true;return r;}
function $get6807(a:Array<Record3710|null>,i:f64):Record3710|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get6812(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
let savedFx:Record5727=changetype<Record5727>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1398();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_shafts=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1027(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
