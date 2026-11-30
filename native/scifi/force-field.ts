// Native port of scifi/force-field; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2020{v_length:f64=NaN;}
class Record2940{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1165{v_lon:f64=NaN;v_lat:f64=NaN;v_t:f64=NaN;v_big:bool=false;has_v_big:bool=false;v_N:Array<f64>=changetype<Array<f64>>(0);}
class Record4720{v_q:f64=NaN;v_r:f64=NaN;v_hx:f64=NaN;v_hy:f64=NaN;v_e:f64=NaN;v_corner:f64=NaN;}
class Record5171{v_near:Array<Record4970>=changetype<Array<Record4970>>(0);v_far:Array<Record4970>=changetype<Array<Record4970>>(0);}
class Record4970{v_x:f64=NaN;v_y:f64=NaN;v_X:f64=NaN;v_Y:f64=NaN;v_Z:f64=NaN;v_lon:f64=NaN;v_lat:f64=NaN;v_q:f64=NaN;v_r:f64=NaN;v_id:f64=NaN;v_e:f64=NaN;v_corner:f64=NaN;v_rim:f64=NaN;v_sil:f64=NaN;v_seam:bool=false;has_v_seam:bool=false;v_bevel:bool=false;has_v_bevel:bool=false;}
class Record1219{v_seed:f64=NaN;v_sparks:Array<f64>=changetype<Array<f64>>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_radius:f64=NaN;v_actor:MaskActor=changetype<MaskActor>(0);}
class shared_Class867{v_D:f64=NaN;v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_box:Array<f64>|null=changetype<Array<f64>>(0);v_ps:Particles=changetype<Particles>(0);v_specs:Array<Record917>=changetype<Array<Record917>>(0);constructor(shared_period_874:f64=NaN,shared_opts_875:Record5511=$object8151()){(this!.v_D = shared_period_874);
(this!.v_ground = ($nullish8152=shared_opts_875.v_ground,($nullish8152==null?(shared_fn878):$nullish8152)));
(this!.v_box = ($nullish8153=shared_opts_875.v_box,($nullish8153==null?null:$nullish8153)));
(this!.v_ps = new Particles(new Rng(1),this!.v_ground,shared_opts_875.v_sparks,shared_opts_875.v_haze));
(this!.v_specs = []);}
add(shared_born_894:f64=NaN,shared_k_895:f64=NaN,shared_x_896:f64=NaN,shared_y_897:f64=NaN,shared_vx_898:f64=NaN,shared_vy_899:f64=NaN,shared_life_900:f64=NaN,shared_col_901:f64=WHITE,shared_size_902:f64=1.0,shared_flag_903:f64=0.0):void{let shared_n_905:f64=this!.v_specs.length;let shared_D_907:f64=this!.v_D;
let shared_seed_909:f64=(f64(rand(shared_n_905,41.0)) * f64(100.0));
if((shared_k_895 == 6.0)){let shared_m_911:f64=Math.ceil((f64(((f64(8.0) * f64(shared_D_907)))) / f64(TAU)));let shared_f_913:f64=(f64((f64(((f64(TAU) * f64(shared_m_911)))) / f64(shared_D_907))) - f64(8.0));
if((shared_f_913 < f64(5.0)))(shared_seed_909 = (f64(shared_f_913) + f64((f64(5.0) * f64(Math.floor((f64(rand(shared_n_905,43.0)) * f64(19.0))))))));}
this!.v_specs.push($object8139((f64(((f64(((f64(shared_born_894) % f64(shared_D_907)))) + f64(shared_D_907)))) % f64(shared_D_907)),shared_k_895,shared_x_896,shared_y_897,shared_vx_898,shared_vy_899,shared_life_900,(truth(shared_col_901)?hex(shared_col_901):0.0),shared_size_902,shared_flag_903,shared_seed_909));}
get count():f64{return this!.v_specs.length;
return NaN;}
state(shared_s_924:Record917=changetype<Record917>(0),shared_age_925:f64=NaN):Particle|null{let shared_q_927:Particle|null=$object8141(shared_s_924.v_k,shared_s_924.v_x,shared_s_924.v_y,shared_s_924.v_vx,shared_s_924.v_vy,shared_s_924.v_life,shared_s_924.v_life,shared_s_924.v_col,shared_s_924.v_size,shared_s_924.v_seed,0.0,shared_s_924.v_flag,0.0);
let shared_a_929:f64=0.0;
while((shared_a_929 < f64((f64(shared_age_925) - f64(1e-9))))){let shared_dt_931:f64=Math.min(shared_STEP_842,(f64(shared_age_925) - f64(shared_a_929)));
shared_move_836(shared_q_927,shared_dt_931,shared_a_929,this!.v_ground);
(shared_a_929 += shared_dt_931);
(shared_q_927!.life -= shared_dt_931);
if((shared_q_927!.life <= f64(0.0))){if(($logical8142=(shared_q_927!.k != 9.0),$logical8142?true:!(truth((f64(i32(i64(shared_q_927!.flag))&i32(i64(support_PF_615.v_SMOKES))))))))return null;
let shared_big_933:f64=f64(i32(i64(shared_q_927!.flag))&i32(i64(support_PF_615.v_BIG)));let shared_L_935:f64=(truth(shared_big_933)?(f64(1.3) + f64(rand((f64(shared_s_924.v_seed) * f64(7.0)),1.0))):(f64(0.8) + f64((f64(rand((f64(shared_s_924.v_seed) * f64(7.0)),1.0)) * f64(0.6)))));
((((((((((shared_q_927!.k=i32(8.0)) , (shared_q_927!.vx = (f64(shared_q_927!.vx) * f64(0.6)))) , (shared_q_927!.vy = (f64((f64(shared_q_927!.vy) * f64(0.6))) - f64(6.0)))) , (shared_q_927!.life = shared_L_935)) , (shared_q_927!.max = shared_L_935)) , (shared_q_927!.col=colorBits(0.0))) , (shared_q_927!.size = (f64(shared_q_927!.size) * f64(((truth(shared_big_933)?0.85:0.7)))))) , (shared_q_927!.flag=i32((truth(shared_big_933)?support_PF_615.v_BIG:0.0)))) , shared_q_927));}}
if((this!.v_box!=null)){const $bind8143:Array<f64>|null=this!.v_box;let shared_x0_938:f64=$bind8143![0];let shared_y0_940:f64=$bind8143![1];let shared_x1_942:f64=$bind8143![2];let shared_y1_944:f64=$bind8143![3];
if(($logical8146=($logical8145=($logical8144=(shared_q_927!.x < f64(shared_x0_938)),$logical8144?true:(shared_q_927!.x > f64(shared_x1_942))),$logical8145?true:(shared_q_927!.y < f64(shared_y0_940))),$logical8146?true:(shared_q_927!.y > f64(shared_y1_944))))return null;}
return shared_q_927;
return changetype<Particle>(0);}
at(shared_t_951:f64=NaN):Particles{let shared_D_953:f64=this!.v_D;let shared_list_955:Array<Particle|null>=[];
{const $items8147=this!.v_specs;for(let $i8148:i32=0;$i8148<$items8147.length;$i8148++){let shared_s_957:Record917=$items8147[$i8148];{let shared_span_959:f64=(truth(($logical8149=(shared_s_957.v_k == 9.0),$logical8149?f64(i32(i64(shared_s_957.v_flag))&i32(i64(support_PF_615.v_SMOKES))):0.0))?(f64(shared_s_957.v_life) + f64(2.4)):shared_s_957.v_life);
{let shared_age_961:f64=(f64(((f64(((f64(((f64(shared_t_951) - f64(shared_s_957.v_born)))) % f64(shared_D_953)))) + f64(shared_D_953)))) % f64(shared_D_953));for(;(shared_age_961 < f64(shared_span_959));(shared_age_961 += shared_D_953)){let shared_q_963:Particle|null=this!.state(shared_s_957,shared_age_961);
if((shared_q_963!=null))shared_list_955.push(shared_q_963);}}}}}
(this!.v_ps.list=changetype<Array<Particle>>(shared_list_955));
(this!.v_ps.t = shared_t_951);
return this!.v_ps;
return changetype<Particles>(0);}}
class Record5511{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_box:Array<f64>|null=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class support_Class619{v_list:Array<Record2154|null>=changetype<Array<Record2154|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2119=$object8172()){(this.v_list = []);
(this.v_ground = ($nullish8173=support_opts_625.v_ground,($nullish8173==null?(support_fn628):$nullish8173)));}
add(support_b_635:Record2154|null=changetype<Record2154>(0)):void{let support_life_637:f64=($nullish8155=support_b_635!.v_life,(isNaN($nullish8155)?1.0:$nullish8155));
this.v_list.push($object8156(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2154|null=$get8158(this.v_list,support_i_649);
if((((support_b_651!.v_life -= support_dt_647)) <= f64(0.0))){this.v_list.splice(i32(support_i_649),i32(1.0));
continue;}
if(support_b_651!.v_rest)continue;
(support_b_651!.v_vy += (f64((f64(support_GRAVITY_613) * f64(support_b_651!.v_g))) * f64(support_dt_647)));
(support_b_651!.v_vx -= (f64((f64(support_b_651!.v_vx) * f64(support_b_651!.v_drag))) * f64(support_dt_647)));
(support_b_651!.v_vy -= (f64((f64(support_b_651!.v_vy) * f64(support_b_651!.v_drag))) * f64(support_dt_647)));
(support_b_651!.v_x += (f64(support_b_651!.v_vx) * f64(support_dt_647)));
(support_b_651!.v_y += (f64(support_b_651!.v_vy) * f64(support_dt_647)));
(support_b_651!.v_a += (f64(support_b_651!.v_va) * f64(support_dt_647)));
let support_floor_653:f64=this.v_ground(support_b_651!.v_x);let support_sp_655:f64=support_b_651!.v_vy;
if(($logical8160=($logical8159=(support_b_651!.v_g <= f64(0.0)),$logical8159?true:(support_b_651!.v_y < f64(support_floor_653))),$logical8160?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical8161=(support_b_651!.v_bounce > f64(0.0)),$logical8161?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items8162=this.v_list;for(let $i8163:i32=0;$i8163<$items8162.length;$i8163++){let support_b_663:Record2154|null=$items8162[$i8163];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array8165(((($nullish8166=support_b_663!.v_ramp,($nullish8166==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish8166))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get8167(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get8168(support_R_673,(f64(support_n_675) - f64(1.0))):$get8169(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get8170(support_R_673,(f64(support_n_675) - f64(3.0))):$get8171(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2097{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2109{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record917{v_k:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_life:f64=NaN;v_col:f64=NaN;v_size:f64=NaN;v_seed:f64=NaN;v_flag:f64=NaN;v_born:f64=NaN;}
class Record3948{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;v_rng:Rng=changetype<Rng>(0);}
class Record2154{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2119{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical7924:bool=false;
let $logical7933:f64=NaN;
let $logical7934:f64=NaN;
let $logical7953:bool=false;
let $nullish7961:f64=NaN;
let $nullish7962:f64=NaN;
let $logical7963:bool=false;
let $logical7964:bool=false;
let $logical7965:bool=false;
let $logical7966:bool=false;
let $logical7968:bool=false;
let $logical7970:bool=false;
let $logical7971:bool=false;
let $logical7972:bool=false;
let $logical7973:bool=false;
let $logical7974:bool=false;
let $logical7975:bool=false;
let $logical7976:bool=false;
let $logical7978:bool=false;
let $logical7980:bool=false;
let $logical7994:bool=false;
let $logical7995:bool=false;
let $logical7996:bool=false;
let $logical7997:bool=false;
let $logical7998:bool=false;
let $logical7999:bool=false;
let $logical8000:bool=false;
let $logical8013:bool=false;
let $logical8014:bool=false;
let $logical8023:bool=false;
let $logical8044:bool=false;
let $logical8045:bool=false;
let $logical8046:bool=false;
let $logical8058:bool=false;
let $logical8059:bool=false;
let $logical8063:bool=false;
let $logical8068:bool=false;
let $logical8069:bool=false;
let $logical8074:bool=false;
let $logical8076:bool=false;
let $logical8080:bool=false;
let $logical8081:bool=false;
let $logical8097:bool=false;
let $logical8106:bool=false;
let $logical8107:bool=false;
let $logical8116:bool=false;
let $logical8142:bool=false;
let $logical8144:bool=false;
let $logical8145:bool=false;
let $logical8146:bool=false;
let $logical8149:bool=false;
let $nullish8152:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $nullish8153:Array<f64>|null=changetype<Array<f64>>(0);
let $nullish8155:f64=NaN;
let $logical8159:bool=false;
let $logical8160:bool=false;
let $logical8161:bool=false;
let $nullish8164:Array<f64>=changetype<Array<f64>>(0);
let $nullish8166:Array<f64>=changetype<Array<f64>>(0);
let $nullish8173:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_L_1495:f64=NaN;
let scene_sy_1493:f64=NaN;
let scene_sx_1491:f64=NaN;
let scene_hy_1452:f64=NaN;
let scene_hx_1450:f64=NaN;
let scene_near_1392:bool=false;
let scene_D_1320:f64=NaN;
let scene_t_1313:f64=NaN;
let scene_f_1207:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let scene_R_1169:f64=NaN;
let scene_i_1141:f64=NaN;
let scene_ids_1108:Array<Map<f64,f64>|null>=changetype<Array<Map<f64,f64>|null>>(0);
let scene_W_1106:f64=NaN;
let scene_N_1104:f64=NaN;
let support_n_790:f64=NaN;
let support_R_788:Array<f64>=changetype<Array<f64>>(0);
let support_lean_784:f64=NaN;
let support_w_783:f64=NaN;
let support_h_782:f64=NaN;
let support_base_781:f64=NaN;
let support_x_780:f64=NaN;
let shape_rot_583:f64=NaN;
let shape_n_582:f64=NaN;
let shape_r_581:f64=NaN;
let shape_cy_580:f64=NaN;
let shape_cx_579:f64=NaN;
function numbers_fn370(numbers_a_371:f64=NaN,numbers_b_372:f64=NaN,numbers_x_373:f64=NaN):f64{return (((numbers_b_372 == numbers_a_371)?0.0:(f64(((f64(numbers_x_373) - f64(numbers_a_371)))) / f64(((f64(numbers_b_372) - f64(numbers_a_371)))))));
return NaN;}
function numbers_fn383(numbers_x_384:f64=NaN,numbers_a0_385:f64=NaN,numbers_a1_386:f64=NaN,numbers_b0_387:f64=NaN,numbers_b1_388:f64=NaN):f64{return lerp(numbers_b0_387,numbers_b1_388,numbers_invLerp_364(numbers_a0_385,numbers_a1_386,numbers_x_384));
return NaN;}
function numbers_fn394(numbers_x_395:f64=NaN):f64{return (f64(numbers_x_395) - f64(Math.floor(numbers_x_395)));
return NaN;}
function numbers_fn403(numbers_t_404:f64=NaN,numbers_t0_405:f64=NaN,numbers_t1_406:f64=NaN):f64{return clamp((f64(((f64(numbers_t_404) - f64(numbers_t0_405)))) / f64(((f64(numbers_t1_406) - f64(numbers_t0_405))))));
return NaN;}
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical7924=(numbers_t_415 <= f64(numbers_t0_416)),$logical7924?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array7925((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Rng=changetype<Rng>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object7926()):Array<Array<f64>|null>{const $bind7927:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind7927.v_jag)?0.22:$bind7927.v_jag);let shape_depth_485:f64=(isNaN($bind7927.v_depth)?5.0:$bind7927.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get7928(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind7930:Array<f64>|null=$get7929(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind7930![0];let shape_ay_498:f64=$bind7930![1];const $bind7932:Array<f64>|null=$get7931(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind7932![0];let shape_by_503:f64=$bind7932![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push7936(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical7933=shape_L_509,truth($logical7933)?$logical7933:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical7934=shape_L_509,truth($logical7934)?$logical7934:1.0)))))) * f64(shape_off_511))))],$get7935(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Rng=changetype<Rng>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object7937()):Array<Array<Array<f64>|null>>{const $bind7938:Record514=$arg2;let shape_count_521:f64=(isNaN($bind7938.v_count)?3.0:$bind7938.v_count);let shape_len_523:f64=(isNaN($bind7938.v_len)?20.0:$bind7938.v_len);let shape_jag_525:f64=(isNaN($bind7938.v_jag)?0.3:$bind7938.v_jag);let shape_spread_527:f64=(isNaN($bind7938.v_spread)?0.9:$bind7938.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind7940:Array<f64>|null=$get7939(shape_path_519,shape_i_533);let shape_x_536:f64=$bind7940![0];let shape_y_538:f64=$bind7940![1];const $bind7942:Array<f64>|null=$get7941(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind7942![0];let shape_py_543:f64=$bind7942![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.next() < f64(0.5))?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object7943(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from7948(shape_n_582,shape_fn588);
return changetype<Array<Array<f64>>>(0);}
function shape_fn588(shape___589:f64=NaN,shape_i_590:f64=NaN):Array<f64>{return [(f64(shape_cx_579) + f64((f64(cos((f64(shape_rot_583) + f64((f64(((f64(shape_i_590) * f64(TAU)))) / f64(shape_n_582)))))) * f64(shape_r_581)))),(f64(shape_cy_580) + f64((f64(sin((f64(shape_rot_583) + f64((f64(((f64(shape_i_590) * f64(TAU)))) / f64(shape_n_582)))))) * f64(shape_r_581))))];
return changetype<Array<f64>>(0);}
function shape_trail_467(shape_pos_598:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shape_t_599:f64=NaN,shape_n_600:f64=NaN,shape_dt_601:f64=NaN):Array<f64>{let shape_out_603:Array<f64>=[];
{let shape_i_605:f64=0.0;for(;(shape_i_605 < f64(shape_n_600));shape_i_605++)shape_out_603.push(shape_pos_598(Math.max(0.0,(f64(shape_t_599) - f64((f64(shape_i_605) * f64(shape_dt_601)))))));}
return shape_out_603;
return changetype<Array<f64>>(0);}
function support_fn628($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_607(support_p_700:Writer=changetype<Writer>(0),support_x_701:f64=NaN,support_y_702:f64=NaN,support_L_703:f64=NaN,support_k_704:f64=NaN,support_ramp_705:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_703 < f64(1.0)))return;
let support_R_707:Array<f64>=$array7950((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get7951(support_R_707,(f64(support_n_709) - f64(2.0))):$get7952(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical7953=(support_r_739 <= f64(0.0)),$logical7953?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array7954((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get7955(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get7956(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get7957(support_R_750,(f64(support_n_752) - f64(3.0))):$get7958(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2940=$object7959()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array7960((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish7961=support_opts_786.v_a,(isNaN($nullish7961)?1.0:$nullish7961));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish7962=support_opts_786.v_glint,(isNaN($nullish7962)?-(1.0):$nullish7962));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical7966=($logical7964=($logical7963=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical7963?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical7964?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical7966?true:(($logical7965=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical7965?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get7967(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical7968=(support_glint_805 >= f64(0.0)),$logical7968?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get7969(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical7971=($logical7970=(support_u_816 >= f64(0.0)),$logical7970?(support_u_816 <= f64(1.0)):false),$logical7971?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_move_836(shared_q_850:Particle|null=changetype<Particle>(0),shared_dt_851:f64=NaN,shared_age_852:f64=NaN,shared_ground_853:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0)):void{switch(i32(shared_q_850!.k)){case i32(9.0):(shared_q_850!.vy -= (f64(95.0) * f64(shared_dt_851)));(shared_q_850!.vx += (f64((f64(sin((f64((f64(shared_age_852) * f64(17.0))) + f64(shared_q_850!.seed)))) * f64(30.0))) * f64(shared_dt_851)));(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(5.0))) * f64(shared_dt_851)));(shared_q_850!.vy -= (f64((f64(shared_q_850!.vy) * f64(3.2))) * f64(shared_dt_851)));break;case i32(11.0):{(shared_q_850!.vy += (f64(support_GRAVITY_613) * f64(shared_dt_851)));
(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(0.8))) * f64(shared_dt_851)));
let shared_g_855:f64=shared_ground_853(shared_q_850!.x);let shared_ny_857:f64=(f64(shared_q_850!.y) + f64((f64(shared_q_850!.vy) * f64(shared_dt_851))));
(shared_q_850!.x += (f64(shared_q_850!.vx) * f64(shared_dt_851)));
if(($logical7973=($logical7972=(shared_q_850!.vy > f64(0.0)),$logical7972?(shared_q_850!.y <= f64(shared_g_855)):false),$logical7973?(shared_ny_857 >= f64(shared_g_855)):false)){(shared_q_850!.y = (f64(shared_g_855) - f64(0.25)));
if(($logical7974=(shared_q_850!.vy > f64(130.0)),$logical7974?(rand((f64(shared_q_850!.seed) * f64(1000.0)),shared_q_850!.hops++) < f64(0.4)):false))(((shared_q_850!.vy = (f64(-(shared_q_850!.vy)) * f64(0.25)))) , ((shared_q_850!.vx = (f64(shared_q_850!.vx) * f64(0.5)))));else (((shared_q_850!.vx = (shared_q_850!.vy = 0.0))) , ((shared_q_850!.life = Math.min(shared_q_850!.life,0.5))));}else (shared_q_850!.y = shared_ny_857);
return;}case i32(0.0):{(shared_q_850!.vy += (f64((f64(support_GRAVITY_613) * f64(0.45))) * f64(shared_dt_851)));
(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(2.2))) * f64(shared_dt_851)));
(shared_q_850!.vy -= (f64((f64(shared_q_850!.vy) * f64(2.2))) * f64(shared_dt_851)));
let shared_g_859:f64=shared_ground_853(shared_q_850!.x);let shared_ny_861:f64=(f64(shared_q_850!.y) + f64((f64(shared_q_850!.vy) * f64(shared_dt_851))));
(shared_q_850!.x += (f64(shared_q_850!.vx) * f64(shared_dt_851)));
if(($logical7976=($logical7975=(shared_q_850!.vy > f64(0.0)),$logical7975?(shared_q_850!.y <= f64(shared_g_859)):false),$logical7976?(shared_ny_861 >= f64(shared_g_859)):false))((((shared_q_850!.vy = (f64(-(shared_q_850!.vy)) * f64(0.45)))) , ((shared_q_850!.vx *= 0.7))) , ((shared_q_850!.y = (f64(shared_g_859) - f64(0.25)))));else (shared_q_850!.y = shared_ny_861);
return;}case i32(2.0):(((shared_q_850!.vx += (f64((f64(shared_q_850!.vx) * f64(3.0))) * f64(shared_dt_851)))) , ((shared_q_850!.vy += (f64((f64(shared_q_850!.vy) * f64(3.0))) * f64(shared_dt_851)))));break;case i32(3.0):(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(2.2))) * f64(shared_dt_851)));(shared_q_850!.vy -= (f64((f64((f64(shared_q_850!.vy) * f64(2.2))) * f64(shared_dt_851))) - f64((f64(35.0) * f64(shared_dt_851)))));(shared_q_850!.x += (f64((f64(sin((f64((f64(shared_age_852) * f64(2.5))) + f64(shared_q_850!.seed)))) * f64(7.0))) * f64(shared_dt_851)));break;case i32(7.0):(shared_q_850!.vy += (f64(((f64(-(30.0)) + f64((f64(sin((f64((f64(shared_age_852) * f64(3.0))) + f64(shared_q_850!.seed)))) * f64(20.0)))))) * f64(shared_dt_851)));(shared_q_850!.vx += (f64((f64(cos((f64((f64(shared_age_852) * f64(2.3))) + f64(shared_q_850!.seed)))) * f64(45.0))) * f64(shared_dt_851)));(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(1.6))) * f64(shared_dt_851)));(shared_q_850!.vy -= (f64((f64(shared_q_850!.vy) * f64(1.6))) * f64(shared_dt_851)));break;case i32(8.0):{let shared_big_863:f64=f64(i32(i64(shared_q_850!.flag))&i32(i64(support_PF_615.v_BIG)));
(shared_q_850!.vy -= (f64(((truth(shared_big_863)?23.0:16.0))) * f64(shared_dt_851)));
(shared_q_850!.vx += (f64((f64(sin((f64((f64(shared_age_852) * f64(1.3))) + f64(shared_q_850!.seed)))) * f64(8.0))) * f64(shared_dt_851)));
(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(1.6))) * f64(shared_dt_851)));
(shared_q_850!.vy -= (f64((f64(shared_q_850!.vy) * f64(1.2))) * f64(shared_dt_851)));
break;}case i32(1.0):(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(0.6))) * f64(shared_dt_851)));(shared_q_850!.vy -= (f64((f64(shared_q_850!.vy) * f64(0.6))) * f64(shared_dt_851)));break;default:{let shared_drag_865:f64=(shared_SOFT_840.has(shared_q_850!.k)?4.0:1.6);
(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(shared_drag_865))) * f64(shared_dt_851)));
(shared_q_850!.vy -= (f64((f64((f64(shared_q_850!.vy) * f64(shared_drag_865))) * f64(shared_dt_851))) + f64((f64(5.0) * f64(shared_dt_851)))));}}
(shared_q_850!.x += (f64(shared_q_850!.vx) * f64(shared_dt_851)));
(shared_q_850!.y += (f64(shared_q_850!.vy) * f64(shared_dt_851)));}
function shared_fn878($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function shared_flash_838(shared_p_975:Writer=changetype<Writer>(0),shared_t_976:f64=NaN,shared_t0_977:f64=NaN,shared_x_978:f64=NaN,shared_y_979:f64=NaN,shared_r_980:f64=NaN,shared_c_981:f64=NaN,shared_k_982:f64=NaN,shared_life_983:f64=NaN):void{let shared_a_985:f64=(f64(shared_t_976) - f64(shared_t0_977));
if(($logical7978=(shared_a_985 < f64(0.0)),$logical7978?true:(shared_a_985 >= f64(shared_life_983))))return;
let shared_q_987:f64=(f64(1.0) - f64((f64(shared_a_985) / f64(shared_life_983))));
shared_p_975.glow(shared_x_978,shared_y_979,(f64(shared_r_980) * f64(((f64(0.55) + f64((f64(0.45) * f64(shared_q_987))))))),shared_c_981,(f64((f64(shared_k_982) * f64(shared_q_987))) * f64(shared_q_987)));}
function shared_fn995(shared_t_996:f64=NaN,shared_t0_997:f64=NaN,shared_D_998:f64=NaN):f64{return (f64(((f64(((f64(((f64(shared_t_996) - f64(shared_t0_997)))) % f64(shared_D_998)))) + f64(shared_D_998)))) % f64(shared_D_998));
return NaN;}
function scene_fn1032(scene_s_1033:Record1165|null=changetype<Record1165>(0),$arg1:f64=NaN,$arg2:Array<Record1165|null>=changetype<Array<Record1165|null>>(0)):Record1165|null{return ($object7979(scene_s_1033,[(f64(cos(scene_s_1033!.v_lat)) * f64(sin(scene_s_1033!.v_lon))),sin(scene_s_1033!.v_lat),(f64(cos(scene_s_1033!.v_lat)) * f64(cos(scene_s_1033!.v_lon)))]));
return changetype<Record1165>(0);}
function scene_cell_1000(scene_gx_1039:f64=NaN,scene_gy_1040:f64=NaN):Record4720{let scene_fq_1042:f64=(f64((f64(((f64(scene_S3_1018) / f64(3.0)))) * f64(scene_gx_1039))) - f64((f64(scene_gy_1040) / f64(3.0))));let scene_fr_1044:f64=(f64(((f64(2.0) / f64(3.0)))) * f64(scene_gy_1040));let scene_fs_1046:f64=(f64(-(scene_fq_1042)) - f64(scene_fr_1044));
let scene_q_1048:f64=round(scene_fq_1042);let scene_r_1050:f64=round(scene_fr_1044);
let scene_s_1052:f64=round(scene_fs_1046);let scene_dq_1054:f64=Math.abs((f64(scene_q_1048) - f64(scene_fq_1042)));let scene_dr_1056:f64=Math.abs((f64(scene_r_1050) - f64(scene_fr_1044)));let scene_ds_1058:f64=Math.abs((f64(scene_s_1052) - f64(scene_fs_1046)));
if(($logical7980=(scene_dq_1054 > f64(scene_dr_1056)),$logical7980?(scene_dq_1054 > f64(scene_ds_1058)):false))(scene_q_1048 = (f64(-(scene_r_1050)) - f64(scene_s_1052)));else if((scene_dr_1056 > f64(scene_ds_1058)))(scene_r_1050 = (f64(-(scene_q_1048)) - f64(scene_s_1052)));
let scene_hx_1060:f64=(f64(scene_S3_1018) * f64(((f64(scene_q_1048) + f64((f64(scene_r_1050) / f64(2.0)))))));let scene_hy_1062:f64=(f64(1.5) * f64(scene_r_1050));let scene_dx_1064:f64=(f64(scene_gx_1039) - f64(scene_hx_1060));let scene_dy_1066:f64=(f64(scene_gy_1040) - f64(scene_hy_1062));let scene_ax_1068:f64=Math.abs(scene_dx_1064);
let scene_e_1070:f64=(f64(Math.max(Math.max(scene_ax_1068,Math.abs((f64((f64(scene_ax_1068) / f64(2.0))) + f64((f64(((f64(scene_dy_1066) * f64(scene_S3_1018)))) / f64(2.0)))))),Math.abs((f64((f64(scene_ax_1068) / f64(2.0))) - f64((f64(((f64(scene_dy_1066) * f64(scene_S3_1018)))) / f64(2.0))))))) / f64(((f64(scene_S3_1018) / f64(2.0)))));
let scene_k_1072:f64=round((f64(((f64(atan2(scene_dy_1066,scene_dx_1064)) - f64((f64(Math.PI) / f64(6.0)))))) / f64(((f64(Math.PI) / f64(3.0))))));let scene_ca_1074:f64=(f64((f64(Math.PI) / f64(6.0))) + f64((f64(((f64(scene_k_1072) * f64(Math.PI)))) / f64(3.0))));
return $object7981(scene_q_1048,scene_r_1050,scene_hx_1060,scene_hy_1062,scene_e_1070,hypot((f64(scene_dx_1064) - f64(cos(scene_ca_1074))),(f64(scene_dy_1066) - f64(sin(scene_ca_1074)))));
return changetype<Record4720>(0);}
function scene_project_1002(scene_R_1081:f64=NaN,scene_lon_1082:f64=NaN,scene_lat_1083:f64=NaN):Array<f64>{let scene_X_1085:f64=(f64(cos(scene_lat_1083)) * f64(sin(scene_lon_1082)));let scene_Y_1087:f64=sin(scene_lat_1083);let scene_Z_1089:f64=(f64(cos(scene_lat_1083)) * f64(cos(scene_lon_1082)));
return [(f64(scene_R_1081) * f64(scene_X_1085)),(f64(-(scene_R_1081)) * f64(((f64((f64(scene_Y_1087) * f64(scene_CA_1022))) - f64((f64(scene_Z_1089) * f64(scene_SA_1020))))))),(f64((f64(scene_Y_1087) * f64(scene_SA_1020))) + f64((f64(scene_Z_1089) * f64(scene_CA_1022))))];
return changetype<Array<f64>>(0);}
function scene_shell_1004(scene_R_1096:f64=NaN):Record5171|null{let scene_g_1098:Record5171|null=(scene_shells_1091.has(scene_R_1096)?scene_shells_1091.get(scene_R_1096):changetype<Record5171>(0));
if((scene_g_1098!=null))return scene_g_1098;
let scene_near_1100:Array<Record4970>=[];let scene_far_1102:Array<Record4970>=[];scene_N_1104=(f64(Math.ceil(scene_R_1096)) + f64(1.0));scene_W_1106=(f64((f64(2.0) * f64(scene_N_1104))) + f64(1.0));scene_ids_1108=[new Map<f64,f64>(),new Map<f64,f64>()];
{let scene_y_1110:f64=-(scene_N_1104);for(;(scene_y_1110 <= f64((f64(Math.ceil((f64(scene_R_1096) * f64(scene_SA_1020)))) + f64(1.0))));scene_y_1110++){let scene_x_1112:f64=-(scene_N_1104);for(;(scene_x_1112 <= f64(scene_N_1104));scene_x_1112++){let scene_u_1114:f64=(f64(((f64(scene_x_1112) + f64(0.5)))) / f64(scene_R_1096));let scene_vy_1116:f64=(f64(-(((f64(scene_y_1110) + f64(0.5))))) / f64(scene_R_1096));let scene_q_1118:f64=(f64((f64(scene_u_1114) * f64(scene_u_1114))) + f64((f64(scene_vy_1116) * f64(scene_vy_1116))));
if((scene_q_1118 > f64(1.0)))continue;
let scene_vz_1120:f64=Math.sqrt((f64(1.0) - f64(scene_q_1118)));
{const $items7982=[1.0,-(1.0)];for(let $i7983:i32=0;$i7983<$items7982.length;$i7983++){let scene_s_1122:f64=$items7982[$i7983];{let scene_Y_1124:f64=(f64((f64(scene_vy_1116) * f64(scene_CA_1022))) + f64((f64((f64(scene_s_1122) * f64(scene_vz_1120))) * f64(scene_SA_1020))));let scene_Z_1126:f64=(f64((f64(-(scene_vy_1116)) * f64(scene_SA_1020))) + f64((f64((f64(scene_s_1122) * f64(scene_vz_1120))) * f64(scene_CA_1022))));
if((scene_Y_1124 < f64(0.0)))continue;
let scene_lon_1128:f64=atan2(scene_u_1114,scene_Z_1126);let scene_lat_1130:f64=Math.asin(Math.min(1.0,scene_Y_1124));let scene_c_1132:Record4720=scene_cell_1000((f64(scene_lon_1128) * f64(scene_G_1024)),(f64((f64(scene_lat_1130) * f64(scene_G_1024))) * f64(scene_KY_1026)));let scene_id_1134:f64=(f64((f64(scene_c_1132.v_q) * f64(1000.0))) + f64(scene_c_1132.v_r));
(((scene_s_1122 > f64(0.0))?scene_near_1100:scene_far_1102)).push($object7984(scene_x_1112,scene_y_1110,scene_u_1114,scene_Y_1124,scene_Z_1126,scene_lon_1128,scene_lat_1130,scene_c_1132.v_q,scene_c_1132.v_r,scene_id_1134,scene_c_1132.v_e,scene_c_1132.v_corner,(f64(1.0) - f64(scene_vz_1120)),(f64(((f64(1.0) - f64(Math.sqrt(scene_q_1118))))) * f64(scene_R_1096))));
$get7987(scene_ids_1108,((scene_s_1122 > f64(0.0))?0.0:1.0))!.set((f64((f64((f64(((f64(scene_y_1110) + f64(scene_N_1104)))) * f64(scene_W_1106))) + f64(scene_x_1112))) + f64(scene_N_1104)),scene_id_1134);}}}}}}
$array7989(([scene_near_1100,scene_far_1102])!,scene_fn1139);
scene_shells_1091.set(scene_R_1096,((scene_g_1098 = $object7990(scene_near_1100,scene_far_1102))));
return scene_g_1098;
return changetype<Record5171>(0);}
function scene_fn1139(scene_list_1140:Array<Record4970>=changetype<Array<Record4970>>(0),$arg1:f64=NaN,$arg2:Array<Array<Record4970>>=changetype<Array<Array<Record4970>>>(0)):void{scene_i_1141=$arg1;let scene_at_1143:((a0:f64,a1:f64)=>f64)=scene_fn1148;
{const $items7992=scene_list_1140;for(let $i7993:i32=0;$i7993<$items7992.length;$i7993++){let scene_q_1152:Record4970=$items7992[$i7993];{let scene_r_1154:f64=scene_at_1143((f64(scene_q_1152.v_x) + f64(1.0)),scene_q_1152.v_y);let scene_d_1156:f64=scene_at_1143(scene_q_1152.v_x,(f64(scene_q_1152.v_y) + f64(1.0)));let scene_l_1158:f64=scene_at_1143((f64(scene_q_1152.v_x) - f64(1.0)),scene_q_1152.v_y);let scene_u_1160:f64=scene_at_1143(scene_q_1152.v_x,(f64(scene_q_1152.v_y) - f64(1.0)));
(scene_q_1152.v_seam = ($logical7996=(($logical7994=!isNaN(scene_r_1154),$logical7994?(scene_r_1154 != scene_q_1152.v_id):false)),$logical7996?true:(($logical7995=!isNaN(scene_d_1156),$logical7995?(scene_d_1156 != scene_q_1152.v_id):false))));
(scene_q_1152.v_bevel = ($logical8000=!(scene_q_1152.v_seam),$logical8000?(($logical7999=(($logical7997=!isNaN(scene_l_1158),$logical7997?(scene_l_1158 != scene_q_1152.v_id):false)),$logical7999?true:(($logical7998=!isNaN(scene_u_1160),$logical7998?(scene_u_1160 != scene_q_1152.v_id):false)))):false));}}}}
function scene_fn1148(scene_x_1149:f64=NaN,scene_y_1150:f64=NaN):f64{return ($get8001(scene_ids_1108,scene_i_1141)!.has((f64((f64((f64(((f64(scene_y_1150) + f64(scene_N_1104)))) * f64(scene_W_1106))) + f64(scene_x_1149))) + f64(scene_N_1104)))?$get8001(scene_ids_1108,scene_i_1141)!.get((f64((f64((f64(((f64(scene_y_1150) + f64(scene_N_1104)))) * f64(scene_W_1106))) + f64(scene_x_1149))) + f64(scene_N_1104))):NaN);
return NaN;}
function scene_cracks_1006($arg0:f64=NaN,scene_seed_1170:f64=NaN,scene_s_1171:Record1165|null=changetype<Record1165>(0)):Array<Array<Array<f64>|null>>|null{scene_R_1169=$arg0;let scene_key_1173:string=(""+jsString(scene_R_1169)+":"+jsString(scene_seed_1170)+"");
if(scene_crackCache_1162.has(scene_key_1173))return (scene_crackCache_1162.has(scene_key_1173)?scene_crackCache_1162.get(scene_key_1173):changetype<Array<Array<Array<f64>|null>>>(0));
let scene_rn_1175:Rng=new Rng((f64((f64(scene_seed_1170) * f64(13.0))) + f64(5.0)));let scene_out_1177:Array<Array<Array<f64>|null>>|null=[];
let scene_toScreen_1179:((a0:Array<Array<f64>|null>,a1:f64,a2:f64)=>Array<Array<f64>|null>)=scene_fn1185;
{let scene_i_1199:f64=0.0;for(;(scene_i_1199 < f64(5.0));scene_i_1199++){let scene_a_1201:f64=(f64((f64(((f64(scene_i_1199) / f64(5.0)))) * f64(TAU))) + f64(scene_rn_1175.range(-(0.35),0.35)));let scene_L_1203:f64=scene_rn_1175.range(0.42,0.8);
let scene_path_1205:Array<Array<f64>|null>=shape_bolt_459(scene_rn_1175,scene_s_1171!.v_lon,scene_s_1171!.v_lat,(f64(scene_s_1171!.v_lon) + f64((f64(((f64(cos(scene_a_1201)) * f64(scene_L_1203)))) / f64(cos(scene_s_1171!.v_lat))))),(f64(scene_s_1171!.v_lat) + f64((f64(sin(scene_a_1201)) * f64(scene_L_1203)))),$object8003(0.2,4.0));
scene_out_1177!.push(scene_toScreen_1179(scene_path_1205,0.0,1.0));
{const $items8005=shape_forks_461(scene_rn_1175,scene_path_1205,$object8007(scene_rn_1175.int(0.0,2.0),(f64(scene_L_1203) * f64(0.5)),0.25,0.9));for(let $i8006:i32=0;$i8006<$items8005.length;$i8006++){scene_f_1207=$items8005[$i8006];{let scene_j_1209:f64=$array8008((scene_path_1205)!,scene_fn1213);let scene_u0_1216:f64=(f64(Math.max(0.0,scene_j_1209)) / f64(((f64(scene_path_1205.length) - f64(1.0)))));
scene_out_1177!.push(scene_toScreen_1179(scene_f_1207,scene_u0_1216,(f64(scene_u0_1216) + f64(0.5))));}}}}}
scene_crackCache_1162.set(scene_key_1173,scene_out_1177);
return scene_out_1177;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function scene_fn1185(scene_path_1186:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),scene_u0_1187:f64=NaN,scene_u1_1188:f64=NaN):Array<Array<f64>|null>{let scene_pts_1190:Array<Array<f64>|null>=[];
{let scene_i_1192:f64=0.0;for(;(scene_i_1192 < f64(scene_path_1186.length));scene_i_1192++){const $bind8012:Array<f64>|null=$get8011(scene_path_1186,scene_i_1192);let scene_lon_1195:f64=$bind8012![0];let scene_lat_1197:f64=$bind8012![1];
if(($logical8014=($logical8013=(scene_lat_1197 < f64(0.03)),$logical8013?true:(scene_lat_1197 > f64(1.52))),$logical8014?true:(Math.abs(scene_lon_1195) > f64(1.5))))break;
scene_pts_1190.push($spread8015(scene_project_1002(scene_R_1169,scene_lon_1195,scene_lat_1197),(f64(scene_u0_1187) + f64((f64(((f64(((f64(scene_u1_1188) - f64(scene_u0_1187)))) * f64(scene_i_1192)))) / f64(((f64(scene_path_1186.length) - f64(1.0)))))))));}}
return scene_pts_1190;
return changetype<Array<Array<f64>|null>>(0);}
function scene_fn1213(scene_q_1214:Array<f64>|null=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{return ($logical8023=($get8017(scene_q_1214,0.0) == $get8018($get8019(scene_f_1207,0.0),0.0)),$logical8023?($get8020(scene_q_1214,1.0) == $get8021($get8022(scene_f_1207,0.0),1.0)):false);
return false;}
function scene_ghosts_1008(scene_o_1225:Record1219=changetype<Record1219>(0),scene_C_1226:Array<f64>=changetype<Array<f64>>(0),scene_R_1227:f64=NaN):shared_Class867|null{let scene_key_1229:string=(""+jsString(scene_R_1227)+":"+jsString(scene_o_1225.v_seed)+":"+scene_o_1225.v_sparks.join()+":"+scene_o_1225.v_palette.join()+"");
if(scene_ghostCache_1218.has(scene_key_1229))return (scene_ghostCache_1218.has(scene_key_1229)?scene_ghostCache_1218.get(scene_key_1229):changetype<shared_Class867>(0));
let scene_W_1231:f64=(f64($get8027([184.0,104.0],0.0)) - f64($get8028([76.0,84.0],0.0)));let scene_rn_1233:Rng=new Rng(scene_o_1225.v_seed);let scene_D_1235:f64=2.4;
let scene_g_1237:shared_Class867|null=new shared_Class867(scene_D_1235,$object8029(scene_fn1240,scene_o_1225.v_sparks,[-(70.0),-(80.0),(f64(scene_W_1231) - f64(6.0)),14.0]));
{const $items8030=scene_SHOTS_1028;for(let $i8031:i32=0;$i8031<$items8030.length;$i8031++){let scene_s_1242:Record1165|null=$items8030[$i8031];{const $bind8032:Array<f64>=scene_project_1002(scene_R_1227,scene_s_1242!.v_lon,scene_s_1242!.v_lat);let scene_hx_1245:f64=$bind8032[0];let scene_hy_1247:f64=$bind8032[1];let scene_n_1249:f64=(scene_s_1242!.v_big?1.0:0.55);
{let scene_i_1251:f64=0.0;for(;(scene_i_1251 < f64((f64(24.0) * f64(scene_n_1249))));scene_i_1251++){let scene_a_1253:f64=(f64(((scene_s_1242!.v_big?-(0.9):-(0.55)))) + f64(scene_rn_1233.range(-(0.7),0.65)));let scene_sp_1255:f64=(f64(scene_rn_1233.range(100.0,280.0)) * f64(((f64(0.7) + f64((f64(0.3) * f64(scene_n_1249)))))));
scene_g_1237!.add((f64(scene_s_1242!.v_t) + f64(scene_rn_1233.range(0.0,0.02))),0.0,scene_hx_1245,scene_hy_1247,(f64(cos(scene_a_1253)) * f64(scene_sp_1255)),(f64((f64(sin(scene_a_1253)) * f64(scene_sp_1255))) - f64(30.0)),scene_rn_1233.range(0.25,0.75));}}
{let scene_i_1257:f64=0.0;for(;(scene_i_1257 < f64((f64(7.0) * f64(scene_n_1249))));scene_i_1257++){let scene_a_1259:f64=(f64(-(0.9)) + f64(scene_rn_1233.range(-(1.2),1.2)));let scene_sp_1261:f64=scene_rn_1233.range(30.0,90.0);
scene_g_1237!.add((f64(scene_s_1242!.v_t) + f64(scene_rn_1233.range(0.0,0.05))),1.0,scene_hx_1245,scene_hy_1247,(f64(cos(scene_a_1259)) * f64(scene_sp_1261)),(f64((f64(sin(scene_a_1259)) * f64(scene_sp_1261))) - f64(15.0)),scene_rn_1233.range(0.3,0.6),[$get8036(scene_C_1226,5.0),$get8037(scene_C_1226,6.0),$get8038(scene_C_1226,4.0)][i32(Math.floor(scene_rn_1233.next()*[$get8039(scene_C_1226,5.0),$get8040(scene_C_1226,6.0),$get8041(scene_C_1226,4.0)].length))],0.7);}}
{let scene_i_1263:f64=0.0;for(;(scene_i_1263 < f64((f64(3.0) * f64(scene_n_1249))));scene_i_1263++)scene_g_1237!.add((f64((f64(scene_s_1242!.v_t) + f64(0.04))) + f64((f64(scene_i_1263) * f64(0.07)))),6.0,(f64(scene_hx_1245) + f64(scene_rn_1233.range(-(6.0),6.0))),(f64(scene_hy_1247) + f64(scene_rn_1233.range(-(5.0),5.0))),0.0,-(4.0),scene_rn_1233.range(0.3,0.5),$get8042(scene_C_1226,6.0),scene_rn_1233.range(1.0,2.0));}
{let scene_i_1265:f64=0.0;for(;(scene_i_1265 < f64((f64(3.0) * f64(scene_n_1249))));scene_i_1265++)scene_g_1237!.add((f64((f64(scene_s_1242!.v_t) + f64(0.03))) + f64((f64(scene_i_1265) * f64(0.04)))),8.0,(f64((f64(scene_hx_1245) + f64(2.0))) + f64(scene_rn_1233.range(-(2.0),2.0))),(f64(scene_hy_1247) - f64(1.0)),scene_rn_1233.range(8.0,22.0),scene_rn_1233.range(-(14.0),-(4.0)),scene_rn_1233.range(0.9,1.3),hex(-8888485.0),scene_rn_1233.range(2.2,3.4));}}}}
{let scene_r_1267:f64=0.0;for(;(scene_r_1267 < f64(12.0));scene_r_1267++){let scene_q_1269:f64=-(14.0);for(;(scene_q_1269 <= f64(14.0));scene_q_1269++){if(!(scene_glints_1282(scene_o_1225.v_seed,scene_q_1269,scene_r_1267)))continue;
let scene_lon_1271:f64=(f64(((f64(scene_S3_1018) * f64(((f64(scene_q_1269) + f64((f64(scene_r_1267) / f64(2.0))))))))) / f64(scene_G_1024));let scene_lat_1273:f64=(f64(((f64(1.5) * f64(scene_r_1267)))) / f64(((f64(scene_G_1024) * f64(scene_KY_1026)))));const $bind8043:Array<f64>=scene_project_1002(scene_R_1227,scene_lon_1271,scene_lat_1273);let scene_x_1276:f64=$bind8043[0];let scene_y_1278:f64=$bind8043[1];let scene_f_1280:f64=$bind8043[2];
if(($logical8046=($logical8045=($logical8044=(scene_f_1280 < f64(0.25)),$logical8044?true:(scene_lat_1273 < f64(0.15))),$logical8045?true:(scene_lat_1273 > f64(1.45))),$logical8046?true:(Math.abs(scene_lon_1271) > f64(1.3))))continue;
scene_g_1237!.add((f64(scene_glintAt_1293(scene_o_1225.v_seed,scene_q_1269,scene_r_1267)) + f64(0.03)),6.0,scene_x_1276,scene_y_1278,0.0,-(3.0),0.4,$get8047(scene_C_1226,6.0),(f64(1.4) + f64(rand(scene_q_1269,scene_r_1267,9.0))));}}}
scene_ghostCache_1218.set(scene_key_1229,scene_g_1237);
return scene_g_1237;
return changetype<shared_Class867>(0);}
function scene_fn1240($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1288(scene_S_1289:f64=NaN,scene_q_1290:f64=NaN,scene_r_1291:f64=NaN):bool{return (rand(scene_S_1289,scene_q_1290,scene_r_1291,3.0) < f64(0.2));
return false;}
function scene_fn1299(scene_S_1300:f64=NaN,scene_q_1301:f64=NaN,scene_r_1302:f64=NaN):f64{let scene_g_1304:f64=(f64(rand(scene_S_1300,scene_q_1301,scene_r_1302)) * f64(1.7));
return ((scene_g_1304 < f64(1.4))?(f64(1.0) + f64(scene_g_1304)):(f64(scene_g_1304) - f64(1.4)));
return NaN;}
function scene_drawShell_1010(scene_p_1312:Writer=changetype<Writer>(0),$arg1:f64=NaN,scene_o_1314:Record1219=changetype<Record1219>(0),scene_C_1315:Array<f64>=changetype<Array<f64>>(0),scene_near_1316:bool=false):void{scene_t_1313=$arg1;let scene_R_1318:f64=scene_o_1314.v_radius;scene_D_1320=2.4;let scene_S_1322:f64=scene_o_1314.v_seed;let scene_ph_1324:f64=(f64(scene_t_1313) / f64(scene_D_1320));const $bind8049:Record5171|null=scene_shell_1004(scene_R_1318);let scene_N_1327:Array<Record4970>=$bind8049!.v_near;let scene_F_1329:Array<Record4970>=$bind8049!.v_far;
let scene_ages_1331:Array<f64>=$array8050((scene_SHOTS_1028)!,scene_fn1335);
let scene_sk_1338:f64=clamp((f64(((f64(scene_ph_1324) - f64(0.72)))) / f64(0.26)));let scene_scanLat_1340:f64=(f64(-(0.2)) + f64((f64(scene_sk_1338) * f64(2.0))));let scene_scanK_1342:f64=sin((f64(Math.PI) * f64(scene_sk_1338)));
{const $items8051=(scene_near_1316?scene_N_1327:scene_F_1329);for(let $i8052:i32=0;$i8052<$items8051.length;$i8052++){let scene_q_1344:Record4970=$items8051[$i8052];{let scene_ff_1346:f64=(f64(scene_q_1344.v_rim) * f64(scene_q_1344.v_rim));
let scene_rp_1348:f64=0.0;let scene_hot_1350:f64=0.0;
{let scene_i_1352:f64=0.0;for(;(scene_i_1352 < f64(scene_SHOTS_1028.length));scene_i_1352++){let scene_s_1354:Record1165|null=$get8053(scene_SHOTS_1028,scene_i_1352);let scene_age_1356:f64=$get8054(scene_ages_1331,scene_i_1352);
if((scene_age_1356 >= f64(1.0)))continue;
let scene_d_1358:f64=Math.acos(clamp((f64((f64((f64(scene_q_1344.v_X) * f64($get8055(scene_s_1354!.v_N,0.0)))) + f64((f64(scene_q_1344.v_Y) * f64($get8056(scene_s_1354!.v_N,1.0)))))) + f64((f64(scene_q_1344.v_Z) * f64($get8057(scene_s_1354!.v_N,2.0))))),-(1.0),1.0));let scene_f_1360:f64=(f64(0.06) + f64((f64(3.1) * f64(scene_age_1356))));let scene_k_1362:f64=(f64(((f64(1.0) - f64(scene_age_1356)))) * f64(((scene_s_1354!.v_big?1.0:0.7))));
(scene_rp_1348 = Math.max(Math.max(scene_rp_1348,(f64(exp(-((pow(((f64(((f64(scene_d_1358) - f64(scene_f_1360)))) / f64(0.15))),2.0))))) * f64(scene_k_1362))),((scene_d_1358 < f64(scene_f_1360))?(f64((f64((f64(0.22) * f64(scene_k_1362))) * f64(scene_k_1362))) * f64(((f64(1.0) - f64((f64(scene_d_1358) / f64(scene_f_1360))))))):0.0)));
let scene_hr_1364:f64=(scene_s_1354!.v_big?0.3:0.17);
if(($logical8058=(scene_age_1356 < f64(0.55)),$logical8058?(scene_d_1358 < f64(scene_hr_1364)):false))(scene_hot_1350 = Math.max(scene_hot_1350,(($logical8059=(scene_age_1356 < f64(0.07)),$logical8059?(scene_d_1358 < f64((f64(scene_hr_1364) * f64(0.75)))):false)?2.0:(f64(pow(((f64(1.0) - f64((f64(scene_age_1356) / f64(0.55))))),1.5)) * f64(((f64(1.1) - f64((f64(((f64(0.6) * f64(scene_d_1358)))) / f64(scene_hr_1364))))))))));}}
let scene_gl_1366:f64=0.0;
if(scene_glints_1282(scene_S_1322,scene_q_1344.v_q,scene_q_1344.v_r)){let scene_a_1368:f64=shared_since_989(scene_t_1313,scene_glintAt_1293(scene_S_1322,scene_q_1344.v_q,scene_q_1344.v_r),scene_D_1320);
if((scene_a_1368 < f64(0.45)))(scene_gl_1366 = (f64(1.0) - f64((f64(scene_a_1368) / f64(0.45)))));}
let scene_sc_1370:f64=(f64(scene_scanK_1342) * f64(exp(-((pow(((f64(((f64(scene_q_1344.v_lat) - f64(scene_scanLat_1340)))) / f64(0.09))),2.0))))));
if(!(scene_near_1316)){if(scene_q_1344.v_seam)scene_p_1312.blend((f64(scene_q_1344.v_x) + f64(0.5)),(f64(scene_q_1344.v_y) + f64(0.5)),((scene_rp_1348 > f64(0.3))?$get8060(scene_C_1315,5.0):$get8061(scene_C_1315,3.0)),clamp((f64((f64((f64(0.18) + f64((f64(0.25) * f64(scene_ff_1346))))) + f64((f64(0.6) * f64(scene_rp_1348))))) + f64((f64(0.3) * f64(scene_sc_1370))))));else scene_p_1312.blend((f64(scene_q_1344.v_x) + f64(0.5)),(f64(scene_q_1344.v_y) + f64(0.5)),$get8062(scene_C_1315,2.0),(f64((f64(0.04) + f64((f64(0.06) * f64(scene_ff_1346))))) + f64((f64(0.15) * f64(scene_rp_1348)))));
continue;}
if((scene_q_1344.v_sil < f64(1.15))){let scene_lit_1372:f64=(f64((f64(-(scene_q_1344.v_X)) * f64(0.55))) + f64((f64(scene_q_1344.v_Y) * f64(0.85))));
scene_p_1312.px(scene_q_1344.v_x,scene_q_1344.v_y,(($logical8063=(scene_rp_1348 > f64(0.4)),$logical8063?true:(scene_lit_1372 > f64(0.8)))?WHITE:((scene_lit_1372 > f64(0.3))?$get8064(scene_C_1315,6.0):$get8065(scene_C_1315,5.0))));
scene_p_1312.light(scene_q_1344.v_x,scene_q_1344.v_y,$get8066(scene_C_1315,4.0),0.3);
continue;}
if((scene_hot_1350 >= f64(2.0))){scene_p_1312.px(scene_q_1344.v_x,scene_q_1344.v_y,(scene_q_1344.v_seam?$get8067(scene_C_1315,6.0):WHITE));
continue;}
if(scene_q_1344.v_seam){let scene_I_1374:f64=(f64((f64((f64((f64((f64((f64((f64(0.12) + f64((f64(0.5) * f64(scene_ff_1346))))) + f64((f64(0.08) * f64(sin((f64((f64((f64(scene_q_1344.v_lon) * f64(2.3))) + f64((f64(scene_q_1344.v_lat) * f64(3.0))))) - f64((f64(scene_ph_1324) * f64(TAU)))))))))) + f64((((scene_q_1344.v_corner < f64(0.32))?0.18:0.0))))) + f64((f64(0.9) * f64(scene_gl_1366))))) + f64((f64(0.7) * f64(scene_sc_1370))))) + f64((f64(1.3) * f64(scene_rp_1348))))) + f64(scene_hot_1350));
let scene_c_1376:f64=(($logical8069=($logical8068=(scene_gl_1366 > f64(0.6)),$logical8068?true:(scene_rp_1348 > f64(0.55))),$logical8069?true:(scene_hot_1350 > f64(0.5)))?WHITE:((scene_I_1374 > f64(0.8))?$get8070(scene_C_1315,6.0):((scene_I_1374 > f64(0.55))?$get8071(scene_C_1315,5.0):$get8072(scene_C_1315,4.0))));
if((scene_I_1374 > f64(0.36)))scene_p_1312.px(scene_q_1344.v_x,scene_q_1344.v_y,scene_c_1376);else scene_p_1312.blend((f64(scene_q_1344.v_x) + f64(0.5)),(f64(scene_q_1344.v_y) + f64(0.5)),scene_c_1376,(f64(0.3) + f64(scene_I_1374)));
scene_p_1312.light(scene_q_1344.v_x,scene_q_1344.v_y,$get8073(scene_C_1315,4.0),(f64(0.04) + f64((f64(0.08) * f64(scene_I_1374)))));}else {let scene_a_1378:f64=(f64((f64((f64((f64((f64((f64((f64(0.05) + f64((f64((f64(0.34) * f64(scene_ff_1346))) * f64(scene_q_1344.v_rim))))) + f64((f64(0.1) * f64(pow(scene_q_1344.v_e,4.0)))))) + f64(((scene_q_1344.v_bevel?(f64(0.12) + f64((f64(0.2) * f64(scene_ff_1346)))):0.0))))) + f64((f64(0.35) * f64(scene_gl_1366))))) + f64((f64(0.1) * f64(scene_sc_1370))))) + f64((f64(0.3) * f64(scene_rp_1348))))) + f64((f64(0.6) * f64(scene_hot_1350))));
let scene_c_1380:f64=((scene_hot_1350 > f64(0.6))?WHITE:(($logical8074=(scene_hot_1350 > f64(0.3)),$logical8074?true:(scene_gl_1366 > f64(0.5)))?$get8075(scene_C_1315,6.0):(($logical8076=(scene_rp_1348 > f64(0.4)),$logical8076?true:scene_q_1344.v_bevel)?$get8077(scene_C_1315,5.0):((scene_ff_1346 > f64(0.5))?$get8078(scene_C_1315,4.0):$get8079(scene_C_1315,3.0)))));
scene_p_1312.blend((f64(scene_q_1344.v_x) + f64(0.5)),(f64(scene_q_1344.v_y) + f64(0.5)),scene_c_1380,clamp(scene_a_1378));
if(($logical8081=($logical8080=(scene_rp_1348 > f64(0.1)),$logical8080?true:(scene_hot_1350 > f64(0.0))),$logical8081?true:(scene_gl_1366 > f64(0.0))))scene_p_1312.light(scene_q_1344.v_x,scene_q_1344.v_y,$get8082(scene_C_1315,4.0),(f64(0.06) * f64(((f64((f64(scene_rp_1348) + f64(scene_hot_1350))) + f64(scene_gl_1366))))));}}}}}
function scene_fn1335(scene_s_1336:Record1165|null=changetype<Record1165>(0),$arg1:f64=NaN,$arg2:Array<Record1165|null>=changetype<Array<Record1165|null>>(0)):f64{return shared_since_989(scene_t_1313,scene_s_1336!.v_t,scene_D_1320);
return NaN;}
function scene_drawFoot_1012(scene_p_1388:Writer=changetype<Writer>(0),scene_t_1389:f64=NaN,scene_C_1390:Array<f64>=changetype<Array<f64>>(0),scene_R_1391:f64=NaN,$arg4:bool=false):void{scene_near_1392=$arg4;let scene_D_1394:f64=2.4;let scene_keep_1396:((a0:f64)=>bool)=scene_fn1400;
support_band_609(scene_p_1388,0.0,0.0,(f64(scene_R_1391) + f64(1.0)),scene_SA_1020,2.0,1.0,[$get8083(scene_C_1390,1.0),$get8084(scene_C_1390,3.0),$get8085(scene_C_1390,5.0),$get8086(scene_C_1390,6.0)],scene_keep_1396);
{let scene_i_1403:f64=0.0;for(;(scene_i_1403 < f64(10.0));scene_i_1403++){let scene_g_1405:f64=(f64((f64(((f64(scene_i_1403) / f64(10.0)))) * f64(TAU))) + f64(0.31));
if(!(scene_keep_1396(scene_g_1405)))continue;
let scene_x_1407:f64=(f64(cos(scene_g_1405)) * f64(((f64(scene_R_1391) - f64(0.5)))));let scene_y_1409:f64=(f64((f64(sin(scene_g_1405)) * f64(scene_R_1391))) * f64(scene_SA_1020));let scene_k_1411:f64=(f64(0.5) + f64((f64(0.5) * f64(cos((f64(TAU) * f64(((f64((f64(2.0) * f64(((f64(scene_t_1389) / f64(scene_D_1394)))))) - f64((f64(scene_i_1403) / f64(10.0))))))))))));
scene_p_1388.px((f64(scene_x_1407) - f64(1.0)),scene_y_1409,$get8087(scene_C_1390,2.0));
scene_p_1388.px((f64(scene_x_1407) + f64(1.0)),scene_y_1409,$get8088(scene_C_1390,2.0));
scene_p_1388.px(scene_x_1407,scene_y_1409,((scene_k_1411 > f64(0.6))?WHITE:$get8089(scene_C_1390,5.0)));
scene_p_1388.glow(scene_x_1407,scene_y_1409,(f64(6.0) + f64((f64(4.0) * f64(scene_k_1411)))),$get8090(scene_C_1390,4.0),(f64(((scene_near_1392?0.25:0.15))) * f64(((f64(0.4) + f64(scene_k_1411))))));}}}
function scene_fn1400(scene_g_1401:f64=NaN):bool{return (((sin(scene_g_1401) >= f64(0.0))) == scene_near_1392);
return false;}
function scene_drawBack_1014(scene_p_1417:Writer=changetype<Writer>(0),scene_t_1418:f64=NaN,scene_o_1419:Record1219=changetype<Record1219>(0)):void{let scene_C_1421:Array<f64>=fit(scene_o_1419.v_palette,8.0);let scene_R_1423:f64=scene_o_1419.v_radius;
{let scene_x_1425:f64=-(scene_R_1423);for(;(scene_x_1425 <= f64(scene_R_1423));(scene_x_1425 += (f64(scene_R_1423) / f64(3.0))))scene_p_1417.glow(scene_x_1425,-(1.0),22.0,$get8091(scene_C_1421,3.0),0.1);}
scene_drawFoot_1012(scene_p_1417,scene_t_1418,scene_C_1421,scene_R_1423,false);
scene_drawShell_1010(scene_p_1417,scene_t_1418,scene_o_1419,scene_C_1421,false);}
function scene_draw_1016(scene_p_1431:Writer=changetype<Writer>(0),scene_t_1432:f64=NaN,scene_o_1433:Record1219=changetype<Record1219>(0)):void{let scene_C_1435:Array<f64>=fit(scene_o_1433.v_palette,8.0);let scene_SP_1437:Array<f64>=fit(scene_o_1433.v_sparks,4.0);let scene_R_1439:f64=scene_o_1433.v_radius;let scene_D_1441:f64=2.4;let scene_W_1443:f64=(f64($get8092([184.0,104.0],0.0)) - f64($get8093([76.0,84.0],0.0)));
scene_drawShell_1010(scene_p_1431,scene_t_1432,scene_o_1433,scene_C_1435,true);
scene_drawFoot_1012(scene_p_1431,scene_t_1432,scene_C_1435,scene_R_1439,true);
{const $items8094=scene_SHOTS_1028;for(let $i8095:i32=0;$i8095<$items8094.length;$i8095++){let scene_s_1445:Record1165|null=$items8094[$i8095];{let scene_age_1447:f64=shared_since_989(scene_t_1432,scene_s_1445!.v_t,scene_D_1441);const $bind8096:Array<f64>=scene_project_1002(scene_R_1439,scene_s_1445!.v_lon,scene_s_1445!.v_lat);scene_hx_1450=$bind8096[0];scene_hy_1452=$bind8096[1];let scene_n_1454:f64=(scene_s_1445!.v_big?1.0:0.6);
if(($logical8097=scene_s_1445!.v_big,$logical8097?(scene_age_1447 < f64(0.9)):false)){let scene_fade_1456:f64=(f64(1.0) - f64(smooth(0.35,0.9,scene_age_1447)));let scene_reach_1458:f64=clamp((f64(scene_age_1447) / f64(0.09)));
{const $items8098=[0.0,1.0];for(let $i8099:i32=0;$i8099<$items8098.length;$i8099++){let scene_pass_1460:f64=$items8098[$i8099];{const $items8100=scene_cracks_1006(scene_R_1439,scene_o_1433.v_seed,scene_s_1445)!;for(let $i8101:i32=0;$i8101<$items8100.length;$i8101++){let scene_c_1462:Array<Array<f64>|null>=$items8100[$i8101];{let scene_i_1464:f64=1.0;for(;(scene_i_1464 < f64(scene_c_1462.length));scene_i_1464++){const $bind8103:Array<f64>|null=$get8102(scene_c_1462,(f64(scene_i_1464) - f64(1.0)));let scene_x0_1467:f64=$bind8103![0];let scene_y0_1469:f64=$bind8103![1];let scene_f0_1471:f64=$bind8103![2];const $bind8105:Array<f64>|null=$get8104(scene_c_1462,scene_i_1464);let scene_x1_1474:f64=$bind8105![0];let scene_y1_1476:f64=$bind8105![1];let scene_f1_1478:f64=$bind8105![2];let scene_u_1480:f64=$bind8105![3];
if(($logical8107=($logical8106=(scene_u_1480 > f64(scene_reach_1458)),$logical8106?true:(scene_f0_1471 < f64(0.05))),$logical8107?true:(scene_f1_1478 < f64(0.05))))continue;
let scene_k_1482:f64=(f64(scene_fade_1456) * f64(((f64(1.2) - f64((f64(scene_u_1480) * f64(0.4)))))));
if((scene_pass_1460 == 0.0)){if((scene_age_1447 < f64(0.32))){const $items8108=[[1.0,0.0],[-(1.0),0.0],[0.0,1.0],[0.0,-(1.0)]];for(let $i8109:i32=0;$i8109<$items8108.length;$i8109++){const $bind8110:Array<f64>=$items8108[$i8109];let scene_ox_1485:f64=$bind8110[0];let scene_oy_1487:f64=$bind8110[1];scene_p_1431.line((f64(scene_x0_1467) + f64(scene_ox_1485)),(f64(scene_y0_1469) + f64(scene_oy_1487)),(f64(scene_x1_1474) + f64(scene_ox_1485)),(f64(scene_y1_1476) + f64(scene_oy_1487)),((scene_age_1447 < f64(0.12))?$get8111(scene_C_1435,6.0):$get8112(scene_C_1435,5.0)),(f64(scene_k_1482) * f64(((f64(1.0) - f64((f64(scene_age_1447) / f64(0.32))))))));}}
continue;}
scene_p_1431.line(scene_x0_1467,scene_y0_1469,scene_x1_1474,scene_y1_1476,((scene_age_1447 < f64((f64(0.12) + f64((f64(scene_u_1480) * f64(0.08))))))?WHITE:((scene_age_1447 < f64((f64(0.3) + f64((f64(scene_u_1480) * f64(0.1))))))?$get8113(scene_C_1435,6.0):$get8114(scene_C_1435,5.0))),scene_k_1482);
if(((f64(scene_i_1464) % f64(3.0)) == 0.0))scene_p_1431.glow(scene_x1_1474,scene_y1_1476,6.0,$get8115(scene_C_1435,4.0),(f64((f64(0.35) * f64(scene_fade_1456))) * f64(((f64(1.0) - f64((f64(scene_u_1480) * f64(0.5))))))));}}}}}}}
let scene_tk_1489:f64=(f64(((f64(scene_t_1432) - f64(((f64(scene_s_1445!.v_t) - f64(0.1))))))) / f64(0.1));
if(($logical8116=(scene_tk_1489 >= f64(0.0)),$logical8116?(scene_tk_1489 < f64(1.0)):false)){scene_sx_1491=(f64(scene_W_1443) - f64(3.0));scene_sy_1493=(f64(scene_hy_1452) - f64(12.0));scene_L_1495=hypot((f64(scene_sx_1491) - f64(scene_hx_1450)),(f64(scene_sy_1493) - f64(scene_hy_1452)));let scene_at_1497:((a0:f64)=>Array<f64>)=scene_fn1501;
let scene_h_1504:f64=(f64(scene_L_1495) * f64(scene_tk_1489));const $bind8117:Array<f64>=scene_at_1497(scene_h_1504);let scene_x_1507:f64=$bind8117[0];let scene_y_1509:f64=$bind8117[1];const $bind8118:Array<f64>=scene_at_1497((f64(scene_h_1504) - f64(2.0)));let scene_x2_1512:f64=$bind8118[0];let scene_y2_1514:f64=$bind8118[1];const $bind8119:Array<f64>=scene_at_1497((f64(scene_h_1504) - f64(7.0)));let scene_x7_1517:f64=$bind8119[0];let scene_y7_1519:f64=$bind8119[1];const $bind8120:Array<f64>=scene_at_1497((f64(scene_h_1504) - f64(16.0)));let scene_x16_1522:f64=$bind8120[0];let scene_y16_1524:f64=$bind8120[1];
scene_p_1431.line(scene_x16_1522,scene_y16_1524,scene_x7_1517,scene_y7_1519,$get8121(scene_SP_1437,3.0));
scene_p_1431.line(scene_x7_1517,scene_y7_1519,scene_x2_1512,scene_y2_1514,$get8122(scene_SP_1437,1.0));
scene_p_1431.line(scene_x2_1512,scene_y2_1514,scene_x_1507,scene_y_1509,$get8123(scene_SP_1437,0.0));
scene_p_1431.px(scene_x_1507,scene_y_1509,WHITE);
scene_p_1431.glow(scene_x_1507,scene_y_1509,9.0,$get8124(scene_SP_1437,1.0),0.55);}
if((scene_age_1447 < f64(0.14)))sparkle(scene_p_1431,scene_hx_1450,scene_hy_1452,(f64(((f64((f64(7.0) * f64(((f64(1.0) - f64((f64(scene_age_1447) / f64(0.14)))))))) + f64(1.0)))) * f64(scene_n_1454)),$get8125(scene_C_1435,6.0),$get8126(scene_C_1435,5.0),0.4);
shared_flash_838(scene_p_1431,scene_t_1432,scene_s_1445!.v_t,scene_hx_1450,scene_hy_1452,(f64(56.0) * f64(scene_n_1454)),$get8127(scene_C_1435,4.0),0.45,0.45);
shared_flash_838(scene_p_1431,scene_t_1432,scene_s_1445!.v_t,scene_hx_1450,scene_hy_1452,12.0,WHITE,(f64(0.5) * f64(scene_n_1454)),0.08);
shared_flash_838(scene_p_1431,scene_t_1432,scene_s_1445!.v_t,(f64(scene_hx_1450) + f64(3.0)),scene_hy_1452,22.0,$get8128(scene_SP_1437,1.0),(f64(0.4) * f64(scene_n_1454)),0.15);}}}
let scene_a0_1526:f64=shared_since_989(scene_t_1432,$get8129(scene_SHOTS_1028,0.0)!.v_t,scene_D_1441);
scene_p_1431.glow(0.0,(f64(-(scene_R_1439)) * f64(0.45)),(f64(scene_R_1439) * f64(1.3)),$get8130(scene_C_1435,3.0),(f64(0.11) + f64((f64(0.1) * f64(Math.max(0.0,(f64(1.0) - f64((f64(scene_a0_1526) * f64(2.0))))))))));
scene_ghosts_1008(scene_o_1433,scene_C_1435,scene_R_1439)!.at(scene_t_1432).draw();}
function scene_fn1501(scene_d_1502:f64=NaN):Array<f64>{return [(f64(scene_sx_1491) + f64((f64(((f64(((f64(scene_hx_1450) - f64(scene_sx_1491)))) * f64(Math.max(0.0,scene_d_1502))))) / f64(scene_L_1495)))),(f64(scene_sy_1493) + f64((f64(((f64(((f64(scene_hy_1452) - f64(scene_sy_1493)))) * f64(Math.max(0.0,scene_d_1502))))) / f64(scene_L_1495))))];
return changetype<Array<f64>>(0);}
let numbers_invLerp_364:((a0:f64,a1:f64,a2:f64)=>f64)=numbers_fn370;
let numbers_remap_375:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=numbers_fn383;
let numbers_fract_390:((a0:f64)=>f64)=numbers_fn394;
let numbers_seg_397:((a0:f64,a1:f64,a2:f64)=>f64)=numbers_fn403;
let numbers_bump_408:((a0:f64,a1:f64,a2:f64)=>f64)=numbers_fn414;
let numbers_pingpong_419:((a0:f64)=>f64)=numbers_fn423;
let numbers_dist_426:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=numbers_fn433;
let numbers_angleTo_439:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=numbers_fn446;
let color_ramp_452:((a0:Array<f64>)=>Array<f64>)=color_fn456;
let support_GRAVITY_613:f64=950.0;
let support_PF_615:Record2097=$object8131(1.0,2.0,4.0);
let support_B_617:Record2109=$object8132(0.0,1.0,2.0);
let shared_SOFT_840:Set<f64>=$setfrom8133([4.0,5.0,8.0]);
let shared_STEP_842:f64=(f64(1.0) / f64(240.0));
let shared_since_989:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn995;
let scene_S3_1018:f64=Math.sqrt(3.0);let scene_SA_1020:f64=0.13;let scene_CA_1022:f64=Math.sqrt((f64(1.0) - f64((f64(scene_SA_1020) * f64(scene_SA_1020)))));
let scene_G_1024:f64=6.3;let scene_KY_1026:f64=1.12;
let scene_SHOTS_1028:Array<Record1165|null>=$array8136(([$object8137(0.42,0.66,0.62,true),$object8138(1.5,0.95,0.26,false)])!,scene_fn1032);
let scene_shells_1091:Map<f64,Record5171|null>=new Map<f64,Record5171|null>();
let scene_crackCache_1162:Map<string,Array<Array<Array<f64>|null>>|null>=new Map<string,Array<Array<Array<f64>|null>>|null>();
let scene_ghostCache_1218:Map<string,shared_Class867|null>=new Map<string,shared_Class867|null>();
let scene_glints_1282:((a0:f64,a1:f64,a2:f64)=>bool)=scene_fn1288;
let scene_glintAt_1293:((a0:f64,a1:f64,a2:f64)=>f64)=scene_fn1299;
function $array7925(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object7926():Record473{const r=new Record473();return r;}
function $get7928(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7929(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7931(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7935(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push7936(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object7937():Record514{const r=new Record514();return r;}
function $get7939(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7941(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object7943(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object7946(a0:f64):Record2020{const r=new Record2020();r.v_length=a0;return r;}
function $from7948(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array7950(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7951(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7952(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7954(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7955(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7956(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7957(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7958(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7959():Record2940{const r=new Record2940();return r;}
function $array7960(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7967(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7969(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7979(a0:Record1165|null,a1:Array<f64>):Record1165|null{const r=new Record1165();if(!isNaN(a0!.v_lon)){r.v_lon=a0!.v_lon;}if(!isNaN(a0!.v_lat)){r.v_lat=a0!.v_lat;}if(!isNaN(a0!.v_t)){r.v_t=a0!.v_t;}if(a0!.has_v_big){r.v_big=a0!.v_big;r.has_v_big=true;}if(a0!.v_N!=null){r.v_N=a0!.v_N;}r.v_N=a1;return r;}
function $object7981(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record4720{const r=new Record4720();r.v_q=a0;r.v_r=a1;r.v_hx=a2;r.v_hy=a3;r.v_e=a4;r.v_corner=a5;return r;}
function $object7984(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64):Record4970{const r=new Record4970();r.v_x=a0;r.v_y=a1;r.v_X=a2;r.v_Y=a3;r.v_Z=a4;r.v_lon=a5;r.v_lat=a6;r.v_q=a7;r.v_r=a8;r.v_id=a9;r.v_e=a10;r.v_corner=a11;r.v_rim=a12;r.v_sil=a13;return r;}
function $get7986(a:Array<Map<f64,f64>|null>,i:f64):Map<f64,f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Map<f64,f64>>(0);}
function $get7987(a:Array<Map<f64,f64>|null>,i:f64):Map<f64,f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Map<f64,f64>>(0);}
function $array7989(a:Array<Array<Record4970>>,cb:((a0:Array<Record4970>,a1:f64,a2:Array<Array<Record4970>>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $object7990(a0:Array<Record4970>,a1:Array<Record4970>):Record5171|null{const r=new Record5171();r.v_near=a0;r.v_far=a1;return r;}
function $get8001(a:Array<Map<f64,f64>|null>,i:f64):Map<f64,f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Map<f64,f64>>(0);}
function $object8003(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object8007(a0:f64,a1:f64,a2:f64,a3:f64):Record514{const r=new Record514();r.v_count=a0;r.v_len=a1;r.v_jag=a2;r.v_spread=a3;return r;}
function $array8008(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):f64{for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))return f64(i);return -1.0;}
function $get8011(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $spread8015(a0:Array<f64>,a1:f64):Array<f64>|null{const r=new Array<f64>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);r.push(a1);return r;}
function $get8017(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8018(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8019(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8020(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8021(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8022(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8027(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8028(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8029(a0:((a0:f64)=>f64),a1:Array<f64>,a2:Array<f64>|null):Record5511{const r=new Record5511();r.v_ground=a0;r.v_sparks=a1;r.v_box=a2;return r;}
function $get8033(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8034(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8035(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8036(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8037(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8038(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8039(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8040(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8041(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8042(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8047(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array8050(a:Array<Record1165|null>,cb:((a0:Record1165|null,a1:f64,a2:Array<Record1165|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get8053(a:Array<Record1165|null>,i:f64):Record1165|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1165>(0);}
function $get8054(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8055(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8056(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8057(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8060(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8061(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8062(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8064(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8065(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8066(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8067(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8070(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8071(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8072(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8073(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8075(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8077(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8078(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8079(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8082(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8083(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8084(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8085(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8086(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8087(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8088(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8089(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8090(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8091(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8092(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8093(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8102(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8104(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8111(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8112(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8113(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8114(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8115(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8121(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8122(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8123(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8124(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8125(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8126(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8127(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8128(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8129(a:Array<Record1165|null>,i:f64):Record1165|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1165>(0);}
function $get8130(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8131(a0:f64,a1:f64,a2:f64):Record2097{const r=new Record2097();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object8132(a0:f64,a1:f64,a2:f64):Record2109{const r=new Record2109();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $setfrom8133(a:Array<f64>):Set<f64>{const r=new Set<f64>();for(let i:i32=0;i<a!.length;i++)r.add(a![i]);return r;}
function $object8134(a0:f64,a1:f64,a2:f64,a3:bool):Record1165|null{const r=new Record1165();r.v_t=a0;r.v_lon=a1;r.v_lat=a2;r.v_big=a3;r.has_v_big=true;return r;}
function $object8135(a0:f64,a1:f64,a2:f64,a3:bool):Record1165|null{const r=new Record1165();r.v_t=a0;r.v_lon=a1;r.v_lat=a2;r.v_big=a3;r.has_v_big=true;return r;}
function $array8136(a:Array<Record1165|null>,cb:((a0:Record1165|null,a1:f64,a2:Array<Record1165|null>)=>Record1165|null)):Array<Record1165|null>{const out=new Array<Record1165|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object8137(a0:f64,a1:f64,a2:f64,a3:bool):Record1165|null{const r=new Record1165();r.v_t=a0;r.v_lon=a1;r.v_lat=a2;r.v_big=a3;r.has_v_big=true;return r;}
function $object8138(a0:f64,a1:f64,a2:f64,a3:bool):Record1165|null{const r=new Record1165();r.v_t=a0;r.v_lon=a1;r.v_lat=a2;r.v_big=a3;r.has_v_big=true;return r;}
function $object8139(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64):Record917{const r=new Record917();r.v_born=a0;r.v_k=a1;r.v_x=a2;r.v_y=a3;r.v_vx=a4;r.v_vy=a5;r.v_life=a6;r.v_col=a7;r.v_size=a8;r.v_flag=a9;r.v_seed=a10;return r;}
function $object8141(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Particle|null{const r=new Particle();r.k=i32(a0);r.x=a1;r.y=a2;r.vx=a3;r.vy=a4;r.life=a5;r.max=a6;r.col=colorBits(a7);r.size=a8;r.seed=a9;r.delay=a10;r.flag=i32(a11);r.hops=a12;return r;}
function $object8151():Record5511{const r=new Record5511();return r;}
function $object8154(a0:((a0:f64)=>f64),a1:Array<f64>,a2:f64):Record3948{const r=new Record3948();r.v_ground=a0;r.v_sparks=a1;r.v_haze=a2;return r;}
function $object8156(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2154|null,a12:f64,a13:f64):Record2154|null{const r=new Record2154();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get8158(a:Array<Record2154|null>,i:f64):Record2154|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2154>(0);}
function $array8165(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8167(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8168(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8169(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8170(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8171(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8172():Record2119{const r=new Record2119();return r;}

export function drawNative(time:f64):void{const o=new Record1219();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_sparks=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_radius=PARAM[6];o.v_seed=PARAM[1];scene_drawBack_1014(canvas,time%2.4,o);scene_draw_1016(canvas,time%2.4,o);}
