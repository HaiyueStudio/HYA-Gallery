// Native port of scifi/scanner; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1690{v_length:f64=NaN;}
class Record2610{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record4314{v_edge:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_rows:Map<f64,Array<f64>|null>=changetype<Map<f64,Array<f64>|null>>(0);}
class Record1063{v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);v_actor:MaskActor=changetype<MaskActor>(0);}
class shared_Class865{v_D:f64=NaN;v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_box:Array<f64>|null=changetype<Array<f64>>(0);v_ps:Particles=changetype<Particles>(0);v_specs:Array<Record915>=changetype<Array<Record915>>(0);constructor(shared_period_872:f64=NaN,shared_opts_873:Record4496=$object6077()){(this!.v_D = shared_period_872);
(this!.v_ground = ($nullish6078=shared_opts_873.v_ground,($nullish6078==null?(shared_fn876):$nullish6078)));
(this!.v_box = ($nullish6079=shared_opts_873.v_box,($nullish6079==null?null:$nullish6079)));
(this!.v_ps = new Particles(new Rng(1),this!.v_ground,shared_opts_873.v_sparks,shared_opts_873.v_haze));
(this!.v_specs = []);}
add(shared_born_892:f64=NaN,shared_k_893:f64=NaN,shared_x_894:f64=NaN,shared_y_895:f64=NaN,shared_vx_896:f64=NaN,shared_vy_897:f64=NaN,shared_life_898:f64=NaN,shared_col_899:f64=WHITE,shared_size_900:f64=1.0,shared_flag_901:f64=0.0):void{let shared_n_903:f64=this!.v_specs.length;let shared_D_905:f64=this!.v_D;
let shared_seed_907:f64=(f64(rand(shared_n_903,41.0)) * f64(100.0));
if((shared_k_893 == 6.0)){let shared_m_909:f64=Math.ceil((f64(((f64(8.0) * f64(shared_D_905)))) / f64(TAU)));let shared_f_911:f64=(f64((f64(((f64(TAU) * f64(shared_m_909)))) / f64(shared_D_905))) - f64(8.0));
if((shared_f_911 < f64(5.0)))(shared_seed_907 = (f64(shared_f_911) + f64((f64(5.0) * f64(Math.floor((f64(rand(shared_n_903,43.0)) * f64(19.0))))))));}
this!.v_specs.push($object6065((f64(((f64(((f64(shared_born_892) % f64(shared_D_905)))) + f64(shared_D_905)))) % f64(shared_D_905)),shared_k_893,shared_x_894,shared_y_895,shared_vx_896,shared_vy_897,shared_life_898,(truth(shared_col_899)?hex(shared_col_899):0.0),shared_size_900,shared_flag_901,shared_seed_907));}
get count():f64{return this!.v_specs.length;
return NaN;}
state(shared_s_922:Record915=changetype<Record915>(0),shared_age_923:f64=NaN):Particle|null{let shared_q_925:Particle|null=$object6067(shared_s_922.v_k,shared_s_922.v_x,shared_s_922.v_y,shared_s_922.v_vx,shared_s_922.v_vy,shared_s_922.v_life,shared_s_922.v_life,shared_s_922.v_col,shared_s_922.v_size,shared_s_922.v_seed,0.0,shared_s_922.v_flag,0.0);
let shared_a_927:f64=0.0;
while((shared_a_927 < f64((f64(shared_age_923) - f64(1e-9))))){let shared_dt_929:f64=Math.min(shared_STEP_840,(f64(shared_age_923) - f64(shared_a_927)));
shared_move_836(shared_q_925,shared_dt_929,shared_a_927,this!.v_ground);
(shared_a_927 += shared_dt_929);
(shared_q_925!.life -= shared_dt_929);
if((shared_q_925!.life <= f64(0.0))){if(($logical6068=(shared_q_925!.k != 9.0),$logical6068?true:!(truth((f64(i32(i64(shared_q_925!.flag))&i32(i64(support_PF_615.v_SMOKES))))))))return null;
let shared_big_931:f64=f64(i32(i64(shared_q_925!.flag))&i32(i64(support_PF_615.v_BIG)));let shared_L_933:f64=(truth(shared_big_931)?(f64(1.3) + f64(rand((f64(shared_s_922.v_seed) * f64(7.0)),1.0))):(f64(0.8) + f64((f64(rand((f64(shared_s_922.v_seed) * f64(7.0)),1.0)) * f64(0.6)))));
((((((((((shared_q_925!.k=i32(8.0)) , (shared_q_925!.vx = (f64(shared_q_925!.vx) * f64(0.6)))) , (shared_q_925!.vy = (f64((f64(shared_q_925!.vy) * f64(0.6))) - f64(6.0)))) , (shared_q_925!.life = shared_L_933)) , (shared_q_925!.max = shared_L_933)) , (shared_q_925!.col=colorBits(0.0))) , (shared_q_925!.size = (f64(shared_q_925!.size) * f64(((truth(shared_big_931)?0.85:0.7)))))) , (shared_q_925!.flag=i32((truth(shared_big_931)?support_PF_615.v_BIG:0.0)))) , shared_q_925));}}
if((this!.v_box!=null)){const $bind6069:Array<f64>|null=this!.v_box;let shared_x0_936:f64=$bind6069![0];let shared_y0_938:f64=$bind6069![1];let shared_x1_940:f64=$bind6069![2];let shared_y1_942:f64=$bind6069![3];
if(($logical6072=($logical6071=($logical6070=(shared_q_925!.x < f64(shared_x0_936)),$logical6070?true:(shared_q_925!.x > f64(shared_x1_940))),$logical6071?true:(shared_q_925!.y < f64(shared_y0_938))),$logical6072?true:(shared_q_925!.y > f64(shared_y1_942))))return null;}
return shared_q_925;
return changetype<Particle>(0);}
at(shared_t_949:f64=NaN):Particles{let shared_D_951:f64=this!.v_D;let shared_list_953:Array<Particle|null>=[];
{const $items6073=this!.v_specs;for(let $i6074:i32=0;$i6074<$items6073.length;$i6074++){let shared_s_955:Record915=$items6073[$i6074];{let shared_span_957:f64=(truth(($logical6075=(shared_s_955.v_k == 9.0),$logical6075?f64(i32(i64(shared_s_955.v_flag))&i32(i64(support_PF_615.v_SMOKES))):0.0))?(f64(shared_s_955.v_life) + f64(2.4)):shared_s_955.v_life);
{let shared_age_959:f64=(f64(((f64(((f64(((f64(shared_t_949) - f64(shared_s_955.v_born)))) % f64(shared_D_951)))) + f64(shared_D_951)))) % f64(shared_D_951));for(;(shared_age_959 < f64(shared_span_957));(shared_age_959 += shared_D_951)){let shared_q_961:Particle|null=this!.state(shared_s_955,shared_age_959);
if((shared_q_961!=null))shared_list_953.push(shared_q_961);}}}}}
(this!.v_ps.list=changetype<Array<Particle>>(shared_list_953));
(this!.v_ps.t = shared_t_949);
return this!.v_ps;
return changetype<Particles>(0);}}
class Record4496{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_box:Array<f64>|null=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record5481{v_font:string="";v_scale:f64=NaN;v_shadow:f64=NaN;}
class support_Class619{v_list:Array<Record1824|null>=changetype<Array<Record1824|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1789=$object6098()){(this.v_list = []);
(this.v_ground = ($nullish6099=support_opts_625.v_ground,($nullish6099==null?(support_fn628):$nullish6099)));}
add(support_b_635:Record1824|null=changetype<Record1824>(0)):void{let support_life_637:f64=($nullish6081=support_b_635!.v_life,(isNaN($nullish6081)?1.0:$nullish6081));
this.v_list.push($object6082(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1824|null=$get6084(this.v_list,support_i_649);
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
if(($logical6086=($logical6085=(support_b_651!.v_g <= f64(0.0)),$logical6085?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6086?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6087=(support_b_651!.v_bounce > f64(0.0)),$logical6087?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6088=this.v_list;for(let $i6089:i32=0;$i6089<$items6088.length;$i6089++){let support_b_663:Record1824|null=$items6088[$i6089];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6091(((($nullish6092=support_b_663!.v_ramp,($nullish6092==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6092))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6093(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6094(support_R_673,(f64(support_n_675) - f64(1.0))):$get6095(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6096(support_R_673,(f64(support_n_675) - f64(3.0))):$get6097(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1767{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1779{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record915{v_k:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_life:f64=NaN;v_col:f64=NaN;v_size:f64=NaN;v_seed:f64=NaN;v_flag:f64=NaN;v_born:f64=NaN;}
class Record3618{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;v_rng:Rng=changetype<Rng>(0);}
class Record1824{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1789{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5921:bool=false;
let $logical5930:f64=NaN;
let $logical5931:f64=NaN;
let $logical5950:bool=false;
let $nullish5958:f64=NaN;
let $nullish5959:f64=NaN;
let $logical5960:bool=false;
let $logical5961:bool=false;
let $logical5962:bool=false;
let $logical5963:bool=false;
let $logical5965:bool=false;
let $logical5967:bool=false;
let $logical5968:bool=false;
let $logical5969:bool=false;
let $logical5970:bool=false;
let $logical5971:bool=false;
let $logical5972:bool=false;
let $logical5973:bool=false;
let $nullish5975:Array<f64>|null=changetype<Array<f64>>(0);
let $logical5979:f64=NaN;
let $logical5980:f64=NaN;
let $logical5981:f64=NaN;
let $logical5985:bool=false;
let $logical5986:bool=false;
let $logical5987:bool=false;
let $logical5989:bool=false;
let $nullish5991:Map<string,shared_Class865|null>|null=changetype<Map<string,shared_Class865|null>>(0);
let $logical6004:bool=false;
let $logical6005:bool=false;
let $logical6006:bool=false;
let $logical6007:bool=false;
let $logical6008:bool=false;
let $logical6009:bool=false;
let $logical6010:bool=false;
let $logical6016:bool=false;
let $logical6023:bool=false;
let $logical6024:bool=false;
let $logical6029:bool=false;
let $logical6036:Array<f64>|null=changetype<Array<f64>>(0);
let $logical6038:bool=false;
let $logical6048:bool=false;
let $logical6051:bool=false;
let $logical6052:bool=false;
let $logical6057:bool=false;
let $logical6068:bool=false;
let $logical6070:bool=false;
let $logical6071:bool=false;
let $logical6072:bool=false;
let $logical6075:bool=false;
let $nullish6078:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $nullish6079:Array<f64>|null=changetype<Array<f64>>(0);
let $nullish6081:f64=NaN;
let $logical6085:bool=false;
let $logical6086:bool=false;
let $logical6087:bool=false;
let $nullish6090:Array<f64>=changetype<Array<f64>>(0);
let $nullish6092:Array<f64>=changetype<Array<f64>>(0);
let $nullish6099:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_m_1003:MaskBits=changetype<MaskBits>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical5921=(numbers_t_415 <= f64(numbers_t0_416)),$logical5921?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5922((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object5923()):Array<Array<f64>|null>{const $bind5924:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind5924.v_jag)?0.22:$bind5924.v_jag);let shape_depth_485:f64=(isNaN($bind5924.v_depth)?5.0:$bind5924.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get5925(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind5927:Array<f64>|null=$get5926(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind5927![0];let shape_ay_498:f64=$bind5927![1];const $bind5929:Array<f64>|null=$get5928(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind5929![0];let shape_by_503:f64=$bind5929![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push5933(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical5930=shape_L_509,truth($logical5930)?$logical5930:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical5931=shape_L_509,truth($logical5931)?$logical5931:1.0)))))) * f64(shape_off_511))))],$get5932(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object5934()):Array<Array<Array<f64>|null>>{const $bind5935:Record514=$arg2;let shape_count_521:f64=(isNaN($bind5935.v_count)?3.0:$bind5935.v_count);let shape_len_523:f64=(isNaN($bind5935.v_len)?20.0:$bind5935.v_len);let shape_jag_525:f64=(isNaN($bind5935.v_jag)?0.3:$bind5935.v_jag);let shape_spread_527:f64=(isNaN($bind5935.v_spread)?0.9:$bind5935.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind5937:Array<f64>|null=$get5936(shape_path_519,shape_i_533);let shape_x_536:f64=$bind5937![0];let shape_y_538:f64=$bind5937![1];const $bind5939:Array<f64>|null=$get5938(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind5939![0];let shape_py_543:f64=$bind5939![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object5940(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from5945(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array5947((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get5948(support_R_707,(f64(support_n_709) - f64(2.0))):$get5949(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical5950=(support_r_739 <= f64(0.0)),$logical5950?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array5951((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get5952(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get5953(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get5954(support_R_750,(f64(support_n_752) - f64(3.0))):$get5955(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2610=$object5956()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array5957((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish5958=support_opts_786.v_a,(isNaN($nullish5958)?1.0:$nullish5958));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish5959=support_opts_786.v_glint,(isNaN($nullish5959)?-(1.0):$nullish5959));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical5963=($logical5961=($logical5960=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical5960?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical5961?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical5963?true:(($logical5962=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical5962?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get5964(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical5965=(support_glint_805 >= f64(0.0)),$logical5965?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get5966(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical5968=($logical5967=(support_u_816 >= f64(0.0)),$logical5967?(support_u_816 <= f64(1.0)):false),$logical5968?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_move_836(shared_q_848:Particle|null=changetype<Particle>(0),shared_dt_849:f64=NaN,shared_age_850:f64=NaN,shared_ground_851:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0)):void{switch(i32(shared_q_848!.k)){case i32(9.0):(shared_q_848!.vy -= (f64(95.0) * f64(shared_dt_849)));(shared_q_848!.vx += (f64((f64(sin((f64((f64(shared_age_850) * f64(17.0))) + f64(shared_q_848!.seed)))) * f64(30.0))) * f64(shared_dt_849)));(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(5.0))) * f64(shared_dt_849)));(shared_q_848!.vy -= (f64((f64(shared_q_848!.vy) * f64(3.2))) * f64(shared_dt_849)));break;case i32(11.0):{(shared_q_848!.vy += (f64(support_GRAVITY_613) * f64(shared_dt_849)));
(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(0.8))) * f64(shared_dt_849)));
let shared_g_853:f64=shared_ground_851(shared_q_848!.x);let shared_ny_855:f64=(f64(shared_q_848!.y) + f64((f64(shared_q_848!.vy) * f64(shared_dt_849))));
(shared_q_848!.x += (f64(shared_q_848!.vx) * f64(shared_dt_849)));
if(($logical5970=($logical5969=(shared_q_848!.vy > f64(0.0)),$logical5969?(shared_q_848!.y <= f64(shared_g_853)):false),$logical5970?(shared_ny_855 >= f64(shared_g_853)):false)){(shared_q_848!.y = (f64(shared_g_853) - f64(0.25)));
if(($logical5971=(shared_q_848!.vy > f64(130.0)),$logical5971?(rand((f64(shared_q_848!.seed) * f64(1000.0)),shared_q_848!.hops++) < f64(0.4)):false))(((shared_q_848!.vy = (f64(-(shared_q_848!.vy)) * f64(0.25)))) , ((shared_q_848!.vx = (f64(shared_q_848!.vx) * f64(0.5)))));else (((shared_q_848!.vx = (shared_q_848!.vy = 0.0))) , ((shared_q_848!.life = Math.min(shared_q_848!.life,0.5))));}else (shared_q_848!.y = shared_ny_855);
return;}case i32(0.0):{(shared_q_848!.vy += (f64((f64(support_GRAVITY_613) * f64(0.45))) * f64(shared_dt_849)));
(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(2.2))) * f64(shared_dt_849)));
(shared_q_848!.vy -= (f64((f64(shared_q_848!.vy) * f64(2.2))) * f64(shared_dt_849)));
let shared_g_857:f64=shared_ground_851(shared_q_848!.x);let shared_ny_859:f64=(f64(shared_q_848!.y) + f64((f64(shared_q_848!.vy) * f64(shared_dt_849))));
(shared_q_848!.x += (f64(shared_q_848!.vx) * f64(shared_dt_849)));
if(($logical5973=($logical5972=(shared_q_848!.vy > f64(0.0)),$logical5972?(shared_q_848!.y <= f64(shared_g_857)):false),$logical5973?(shared_ny_859 >= f64(shared_g_857)):false))((((shared_q_848!.vy = (f64(-(shared_q_848!.vy)) * f64(0.45)))) , ((shared_q_848!.vx *= 0.7))) , ((shared_q_848!.y = (f64(shared_g_857) - f64(0.25)))));else (shared_q_848!.y = shared_ny_859);
return;}case i32(2.0):(((shared_q_848!.vx += (f64((f64(shared_q_848!.vx) * f64(3.0))) * f64(shared_dt_849)))) , ((shared_q_848!.vy += (f64((f64(shared_q_848!.vy) * f64(3.0))) * f64(shared_dt_849)))));break;case i32(3.0):(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(2.2))) * f64(shared_dt_849)));(shared_q_848!.vy -= (f64((f64((f64(shared_q_848!.vy) * f64(2.2))) * f64(shared_dt_849))) - f64((f64(35.0) * f64(shared_dt_849)))));(shared_q_848!.x += (f64((f64(sin((f64((f64(shared_age_850) * f64(2.5))) + f64(shared_q_848!.seed)))) * f64(7.0))) * f64(shared_dt_849)));break;case i32(7.0):(shared_q_848!.vy += (f64(((f64(-(30.0)) + f64((f64(sin((f64((f64(shared_age_850) * f64(3.0))) + f64(shared_q_848!.seed)))) * f64(20.0)))))) * f64(shared_dt_849)));(shared_q_848!.vx += (f64((f64(cos((f64((f64(shared_age_850) * f64(2.3))) + f64(shared_q_848!.seed)))) * f64(45.0))) * f64(shared_dt_849)));(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(1.6))) * f64(shared_dt_849)));(shared_q_848!.vy -= (f64((f64(shared_q_848!.vy) * f64(1.6))) * f64(shared_dt_849)));break;case i32(8.0):{let shared_big_861:f64=f64(i32(i64(shared_q_848!.flag))&i32(i64(support_PF_615.v_BIG)));
(shared_q_848!.vy -= (f64(((truth(shared_big_861)?23.0:16.0))) * f64(shared_dt_849)));
(shared_q_848!.vx += (f64((f64(sin((f64((f64(shared_age_850) * f64(1.3))) + f64(shared_q_848!.seed)))) * f64(8.0))) * f64(shared_dt_849)));
(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(1.6))) * f64(shared_dt_849)));
(shared_q_848!.vy -= (f64((f64(shared_q_848!.vy) * f64(1.2))) * f64(shared_dt_849)));
break;}case i32(1.0):(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(0.6))) * f64(shared_dt_849)));(shared_q_848!.vy -= (f64((f64(shared_q_848!.vy) * f64(0.6))) * f64(shared_dt_849)));break;default:{let shared_drag_863:f64=(shared_SOFT_838.has(shared_q_848!.k)?4.0:1.6);
(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(shared_drag_863))) * f64(shared_dt_849)));
(shared_q_848!.vy -= (f64((f64((f64(shared_q_848!.vy) * f64(shared_drag_863))) * f64(shared_dt_849))) + f64((f64(5.0) * f64(shared_dt_849)))));}}
(shared_q_848!.x += (f64(shared_q_848!.vx) * f64(shared_dt_849)));
(shared_q_848!.y += (f64(shared_q_848!.vy) * f64(shared_dt_849)));}
function shared_fn876($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function shared_fn969(shared_t_970:f64=NaN,shared_t0_971:f64=NaN,shared_D_972:f64=NaN):f64{return (f64(((f64(((f64(((f64(shared_t_970) - f64(shared_t0_971)))) % f64(shared_D_972)))) + f64(shared_D_972)))) % f64(shared_D_972));
return NaN;}
function scene_body_974(scene_A_999:MaskActor=changetype<MaskActor>(0)):Record4314|null{let scene_b_1001:Record4314|null=(scene_bodies_994.has(scene_A_999)?scene_bodies_994.get(scene_A_999):changetype<Record4314>(0));
if((scene_b_1001!=null))return scene_b_1001;
scene_m_1003=scene_A_999.mask;let scene_on_1005:((a0:f64,a1:f64)=>f64)=scene_fn1010;
let scene_edge_1014:Array<Array<f64>>=[];let scene_rows_1016:Map<f64,Array<f64>|null>=new Map<f64,Array<f64>|null>();
{let scene_y_1018:f64=-(1.0);for(;(scene_y_1018 <= f64(scene_m_1003.h));scene_y_1018++){let scene_x_1020:f64=-(1.0);for(;(scene_x_1020 <= f64(scene_m_1003.w));scene_x_1020++){if(truth(scene_on_1005(scene_x_1020,scene_y_1018))){let scene_r_1022:Array<f64>|null=($nullish5975=(scene_rows_1016.has((f64(scene_A_999.y) + f64(scene_y_1018)))?scene_rows_1016.get((f64(scene_A_999.y) + f64(scene_y_1018))):changetype<Array<f64>>(0)),($nullish5975==null?[(f64(scene_A_999.x) + f64(scene_x_1020)),(f64(scene_A_999.x) + f64(scene_x_1020))]:$nullish5975));
scene_rows_1016.set((f64(scene_A_999.y) + f64(scene_y_1018)),[Math.min($get5976(scene_r_1022,0.0),(f64(scene_A_999.x) + f64(scene_x_1020))),Math.max($get5977(scene_r_1022,1.0),(f64(scene_A_999.x) + f64(scene_x_1020)))]);}else if(truth(($logical5981=($logical5980=($logical5979=scene_on_1005((f64(scene_x_1020) - f64(1.0)),scene_y_1018),truth($logical5979)?$logical5979:scene_on_1005((f64(scene_x_1020) + f64(1.0)),scene_y_1018)),truth($logical5980)?$logical5980:scene_on_1005(scene_x_1020,(f64(scene_y_1018) - f64(1.0)))),truth($logical5981)?$logical5981:scene_on_1005(scene_x_1020,(f64(scene_y_1018) + f64(1.0))))))scene_edge_1014.push([(f64(scene_A_999.x) + f64(scene_x_1020)),(f64(scene_A_999.y) + f64(scene_y_1018))]);}}}
scene_bodies_994.set(scene_A_999,((scene_b_1001 = $object5983(scene_edge_1014,scene_rows_1016))));
return scene_b_1001;
return changetype<Record4314>(0);}
function scene_fn1010(scene_x_1011:f64=NaN,scene_y_1012:f64=NaN):f64{return ($logical5989=($logical5987=($logical5986=($logical5985=(scene_x_1011 >= f64(0.0)),$logical5985?(scene_y_1012 >= f64(0.0)):false),$logical5986?(scene_x_1011 < f64(scene_m_1003.w)):false),$logical5987?(scene_y_1012 < f64(scene_m_1003.h)):false),$logical5989?$get5988(scene_m_1003.data,(f64((f64(scene_y_1012) * f64(scene_m_1003.w))) + f64(scene_x_1011))):0.0);
return NaN;}
function scene_fn1029(scene_t_1030:f64=NaN,scene_A_1031:MaskActor=changetype<MaskActor>(0)):f64{return lerp((f64(scene_A_1031.y) - f64(3.0)),1.0,ease_inOutSine(clamp((f64(((f64(scene_t_1030) - f64(scene_SCAN0_986)))) / f64(((f64(scene_SCAN1_988) - f64(scene_SCAN0_986))))))));
return NaN;}
function scene_fn1038(scene_y_1039:f64=NaN,scene_A_1040:MaskActor=changetype<MaskActor>(0)):f64{return (f64(scene_SCAN0_986) + f64((f64(((f64(((f64(scene_SCAN1_988) - f64(scene_SCAN0_986)))) * f64(Math.acos((f64(1.0) - f64((f64(2.0) * f64(clamp((f64(((f64((f64(scene_y_1039) + f64(0.5))) - f64(((f64(scene_A_1040.y) - f64(3.0))))))) / f64(((f64(4.0) - f64(scene_A_1040.y))))))))))))))) / f64(Math.PI))));
return NaN;}
function scene_bracket_976(scene_p_1052:Writer=changetype<Writer>(0),scene_x_1053:f64=NaN,scene_y_1054:f64=NaN,scene_sx_1055:f64=NaN,scene_sy_1056:f64=NaN,scene_L_1057:f64=NaN,scene_c_1058:f64=NaN,scene_hot_1059:f64=NaN,scene_a_1060:f64=NaN):void{scene_p_1052.line(scene_x_1053,scene_y_1054,(f64(scene_x_1053) + f64((f64(scene_sx_1055) * f64(scene_L_1057)))),scene_y_1054,scene_c_1058,scene_a_1060);
scene_p_1052.line(scene_x_1053,scene_y_1054,scene_x_1053,(f64(scene_y_1054) + f64((f64(scene_sy_1056) * f64(scene_L_1057)))),scene_c_1058,scene_a_1060);
scene_p_1052.line((f64(scene_x_1053) + f64(scene_sx_1055)),(f64(scene_y_1054) + f64(scene_sy_1056)),(f64(scene_x_1053) + f64((f64(scene_sx_1055) * f64(3.0)))),(f64(scene_y_1054) + f64(scene_sy_1056)),scene_c_1058,(f64(scene_a_1060) * f64(0.6)));
scene_p_1052.dot(scene_x_1053,scene_y_1054,scene_hot_1059,scene_a_1060);}
function scene_ghosts_978(scene_o_1069:Record1063=changetype<Record1063>(0),scene_A_1070:MaskActor=changetype<MaskActor>(0),scene_C_1071:Array<f64>=changetype<Array<f64>>(0)):shared_Class865|null{let scene_key_1073:string=(""+jsString(scene_o_1069.v_seed)+":"+scene_o_1069.v_palette.join()+"");let scene_byActor_1075:Map<string,shared_Class865|null>|null=($nullish5991=(scene_ghostCache_1062.has(scene_A_1070)?scene_ghostCache_1062.get(scene_A_1070):changetype<Map<string,shared_Class865|null>>(0)),($nullish5991==null?new Map<string,shared_Class865|null>():$nullish5991));
scene_ghostCache_1062.set(scene_A_1070,scene_byActor_1075);
if(scene_byActor_1075!.has(scene_key_1073))return (scene_byActor_1075!.has(scene_key_1073)?scene_byActor_1075!.get(scene_key_1073):changetype<shared_Class865>(0));
const $bind5994:Record4314|null=scene_body_974(scene_A_1070);let scene_rows_1078:Map<f64,Array<f64>|null>=$bind5994!.v_rows;let scene_g_1080:shared_Class865|null=new shared_Class865(scene_D_982,$object5995(scene_fn1083,[-(40.0),-(58.0),68.0,9.0]));
{let scene_y_1085:f64=scene_A_1070.y;for(;(scene_y_1085 < f64(0.0));(scene_y_1085 += 3.0)){let scene_r_1087:Array<f64>|null=(scene_rows_1078.has(scene_y_1085)?scene_rows_1078.get(scene_y_1085):changetype<Array<f64>>(0));
if(!((scene_r_1087!=null)))continue;
{const $items5996=[[(f64($get5999(scene_r_1087,0.0)) - f64(1.0)),-(1.0)],[(f64($get6000(scene_r_1087,1.0)) + f64(1.0)),1.0]];for(let $i5997:i32=0;$i5997<$items5996.length;$i5997++){const $bind5998:Array<f64>=$items5996[$i5997];let scene_x_1090:f64=$bind5998[0];let scene_s_1092:f64=$bind5998[1];if((rand(scene_o_1069.v_seed,scene_y_1085,scene_s_1092) < f64(0.6)))scene_g_1080!.add(scene_scanT_1033(scene_y_1085,scene_A_1070),1.0,scene_x_1090,scene_y_1085,(f64(scene_s_1092) * f64(((f64(30.0) + f64((f64(50.0) * f64(rand(scene_y_1085,scene_s_1092,3.0)))))))),(f64(-(10.0)) + f64((f64(20.0) * f64(rand(scene_y_1085,scene_s_1092,4.0))))),(f64(0.2) + f64((f64(0.15) * f64(rand(scene_y_1085,scene_s_1092,5.0))))),((rand(scene_y_1085,scene_s_1092,6.0) < f64(0.4))?WHITE:$get6001(scene_C_1071,5.0)),0.6);}}}}
scene_byActor_1075!.set(scene_key_1073,scene_g_1080);
return scene_g_1080;
return changetype<shared_Class865>(0);}
function scene_fn1083($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_draw_980(scene_p_1098:Writer=changetype<Writer>(0),scene_t_1099:f64=NaN,scene_o_1100:Record1063=changetype<Record1063>(0)):void{let scene_C_1102:Array<f64>=fit(scene_o_1100.v_palette,8.0);let scene_A_1104:MaskActor=scene_o_1100.v_actor;const $bind6003:Record4314|null=scene_body_974(scene_A_1104);let scene_edge_1107:Array<Array<f64>>=$bind6003!.v_edge;let scene_rows_1109:Map<f64,Array<f64>|null>=$bind6003!.v_rows;
let scene_bx0_1111:f64=(f64(scene_A_1104.x) - f64(4.0));let scene_bx1_1113:f64=(f64((f64(scene_A_1104.x) + f64(scene_A_1104.w))) + f64(3.0));let scene_by0_1115:f64=(f64(scene_A_1104.y) - f64(4.0));let scene_by1_1117:f64=3.0;
let scene_lock_1119:f64=ease_outBack(clamp((f64(scene_t_1099) / f64(scene_LOCK_984))),2.2);let scene_out_1121:f64=ease_inCubic(clamp((f64(((f64(scene_t_1099) - f64(scene_LET_992)))) / f64(0.45))));let scene_spread_1123:f64=(f64((f64(((f64(1.0) - f64(scene_lock_1119)))) * f64(14.0))) + f64((f64(scene_out_1121) * f64(12.0))));
let scene_gone_1125:bool=($logical6005=(scene_t_1099 > f64((f64(scene_LET_992) + f64(0.45)))),$logical6005?true:(($logical6004=(scene_t_1099 > f64((f64(scene_LET_992) + f64(0.25)))),$logical6004?((f64(Math.floor((f64(((f64(scene_t_1099) - f64(scene_LET_992)))) * f64(20.0)))) % f64(2.0)) == 1.0):false)));let scene_vis_1127:f64=(scene_gone_1125?0.0:1.0);let scene_flash_1129:bool=($logical6010=($logical6008=(($logical6006=(scene_t_1099 > f64(scene_LOCK_984)),$logical6006?(scene_t_1099 < f64((f64(scene_LOCK_984) + f64(0.07)))):false)),$logical6008?true:(($logical6007=(scene_t_1099 > f64(scene_DONE_990)),$logical6007?(scene_t_1099 < f64((f64(scene_DONE_990) + f64(0.05)))):false))),$logical6010?true:(($logical6009=(scene_t_1099 > f64((f64(scene_DONE_990) + f64(0.12)))),$logical6009?(scene_t_1099 < f64((f64(scene_DONE_990) + f64(0.17)))):false)));
let scene_bc_1131:f64=(scene_flash_1129?WHITE:$get6011(scene_C_1102,5.0));let scene_L_1133:f64=7.0;
if((scene_vis_1127 > f64(0.0))){const $items6012=[[(f64(scene_bx0_1111) - f64(scene_spread_1123)),(f64(scene_by0_1115) - f64(scene_spread_1123)),1.0,1.0],[(f64(scene_bx1_1113) + f64(scene_spread_1123)),(f64(scene_by0_1115) - f64(scene_spread_1123)),-(1.0),1.0],[(f64(scene_bx0_1111) - f64(scene_spread_1123)),(f64(scene_by1_1117) + f64(scene_spread_1123)),1.0,-(1.0)],[(f64(scene_bx1_1113) + f64(scene_spread_1123)),(f64(scene_by1_1117) + f64(scene_spread_1123)),-(1.0),-(1.0)]];for(let $i6013:i32=0;$i6013<$items6012.length;$i6013++){const $bind6014:Array<f64>=$items6012[$i6013];let scene_x_1136:f64=$bind6014[0];let scene_y_1138:f64=$bind6014[1];let scene_sx_1140:f64=$bind6014[2];let scene_sy_1142:f64=$bind6014[3];{scene_bracket_976(scene_p_1098,scene_x_1136,scene_y_1138,scene_sx_1140,scene_sy_1142,scene_L_1133,scene_bc_1131,WHITE,scene_vis_1127);
scene_p_1098.glow(scene_x_1136,scene_y_1138,6.0,$get6015(scene_C_1102,4.0),(f64(0.35) * f64(scene_vis_1127)));}}}
let scene_lk_1144:f64=(f64(((f64(scene_t_1099) - f64(scene_LOCK_984)))) / f64(0.3));
if(($logical6016=(scene_lk_1144 >= f64(0.0)),$logical6016?(scene_lk_1144 < f64(1.0)):false)){let scene_e_1146:f64=(f64(3.0) + f64((f64(10.0) * f64(ease_outCubic(scene_lk_1144)))));let scene_c_1148:f64=((scene_lk_1144 < f64(0.25))?WHITE:((scene_lk_1144 < f64(0.5))?$get6017(scene_C_1102,6.0):((scene_lk_1144 < f64(0.75))?$get6018(scene_C_1102,5.0):$get6019(scene_C_1102,3.0))));
scene_p_1098.line((f64(scene_bx0_1111) - f64(scene_e_1146)),(f64(scene_by0_1115) - f64(scene_e_1146)),(f64(scene_bx1_1113) + f64(scene_e_1146)),(f64(scene_by0_1115) - f64(scene_e_1146)),scene_c_1148);
scene_p_1098.line((f64(scene_bx0_1111) - f64(scene_e_1146)),(f64(scene_by1_1117) + f64(scene_e_1146)),(f64(scene_bx1_1113) + f64(scene_e_1146)),(f64(scene_by1_1117) + f64(scene_e_1146)),scene_c_1148);
scene_p_1098.line((f64(scene_bx0_1111) - f64(scene_e_1146)),(f64(scene_by0_1115) - f64(scene_e_1146)),(f64(scene_bx0_1111) - f64(scene_e_1146)),(f64(scene_by1_1117) + f64(scene_e_1146)),scene_c_1148);
scene_p_1098.line((f64(scene_bx1_1113) + f64(scene_e_1146)),(f64(scene_by0_1115) - f64(scene_e_1146)),(f64(scene_bx1_1113) + f64(scene_e_1146)),(f64(scene_by1_1117) + f64(scene_e_1146)),scene_c_1148);}
let scene_pulse_1150:f64=((shared_since_963(scene_t_1099,scene_DONE_990,scene_D_982) < f64(0.3))?(f64(1.0) - f64((f64(shared_since_963(scene_t_1099,scene_DONE_990,scene_D_982)) / f64(0.3)))):0.0);let scene_offY_1152:f64=lerp((f64(scene_A_1104.y) - f64(2.0)),2.0,clamp((f64(((f64(scene_t_1099) - f64(scene_LET_992)))) / f64(0.4))));
if((scene_t_1099 > f64(scene_SCAN0_986))){const $items6020=scene_edge_1107;for(let $i6021:i32=0;$i6021<$items6020.length;$i6021++){const $bind6022:Array<f64>=$items6020[$i6021];let scene_x_1155:f64=$bind6022[0];let scene_y_1157:f64=$bind6022[1];{let scene_a_1159:f64=(f64(scene_t_1099) - f64(scene_scanT_1033(scene_y_1157,scene_A_1104)));
if(($logical6024=(scene_a_1159 < f64(0.0)),$logical6024?true:(($logical6023=(scene_t_1099 > f64(scene_LET_992)),$logical6023?(scene_y_1157 < f64(scene_offY_1152)):false))))continue;
let scene_c_1161:f64=((scene_pulse_1150 > f64(0.4))?WHITE:((scene_a_1159 < f64(0.07))?WHITE:((scene_a_1159 < f64(0.25))?$get6025(scene_C_1102,6.0):((scene_a_1159 < f64(0.6))?$get6026(scene_C_1102,5.0):((scene_t_1099 > f64((f64(scene_LET_992) - f64(0.3))))?$get6027(scene_C_1102,3.0):$get6028(scene_C_1102,4.0))))));
scene_p_1098.px(scene_x_1155,scene_y_1157,scene_c_1161);}}}
if(($logical6029=(scene_t_1099 > f64(scene_SCAN0_986)),$logical6029?(scene_t_1099 < f64(scene_SCAN1_988)):false)){let scene_y_1163:f64=Math.floor(scene_scanY_1024(scene_t_1099,scene_A_1104));
{let scene_k_1165:f64=1.0;for(;(scene_k_1165 <= f64(5.0));scene_k_1165++){let scene_r_1167:Array<f64>|null=(scene_rows_1109.has((f64(scene_y_1163) - f64(scene_k_1165)))?scene_rows_1109.get((f64(scene_y_1163) - f64(scene_k_1165))):changetype<Array<f64>>(0));
if((scene_r_1167!=null)){let scene_x_1169:f64=$get6030(scene_r_1167,0.0);for(;(scene_x_1169 <= f64($get6031(scene_r_1167,1.0)));scene_x_1169++)if(truth($get6032(scene_A_1104.mask.data,(f64((f64((f64(((f64((f64(scene_y_1163) - f64(scene_k_1165))) - f64(scene_A_1104.y)))) * f64(scene_A_1104.w))) + f64(scene_x_1169))) - f64(scene_A_1104.x)))))scene_p_1098.blend((f64(scene_x_1169) + f64(0.5)),(f64((f64(scene_y_1163) - f64(scene_k_1165))) + f64(0.5)),((scene_k_1165 < f64(2.0))?$get6033(scene_C_1102,6.0):$get6034(scene_C_1102,5.0)),(f64(0.55) - f64((f64(scene_k_1165) * f64(0.09)))));}}}
{let scene_x_1171:f64=(f64(scene_bx0_1111) - f64(2.0));for(;(scene_x_1171 <= f64((f64(scene_bx1_1113) + f64(2.0))));scene_x_1171++){let scene_r_1173:Array<f64>|null=(scene_rows_1109.has(scene_y_1163)?scene_rows_1109.get(scene_y_1163):changetype<Array<f64>>(0));let scene_inside_1175:bool=($logical6038=($logical6036=scene_r_1173,(changetype<usize>($logical6036)!=0)?(scene_x_1171 >= f64($get6035(scene_r_1173,0.0))):false),$logical6038?(scene_x_1171 <= f64($get6037(scene_r_1173,1.0))):false);
scene_p_1098.px(scene_x_1171,scene_y_1163,(scene_inside_1175?WHITE:$get6039(scene_C_1102,6.0)));
scene_p_1098.blend((f64(scene_x_1171) + f64(0.5)),(f64(scene_y_1163) - f64(0.5)),$get6040(scene_C_1102,5.0),0.35);}}
scene_p_1098.glowLine(scene_bx0_1111,scene_y_1163,scene_bx1_1113,scene_y_1163,6.0,$get6041(scene_C_1102,5.0),0.45);
let scene_r_1177:Array<f64>|null=(scene_rows_1109.has(scene_y_1163)?scene_rows_1109.get(scene_y_1163):changetype<Array<f64>>(0));
if((scene_r_1177!=null)){const $items6042=[(f64($get6044(scene_r_1177,0.0)) - f64(0.5)),(f64($get6045(scene_r_1177,1.0)) + f64(1.5))];for(let $i6043:i32=0;$i6043<$items6042.length;$i6043++){let scene_x_1179:f64=$items6042[$i6043];sparkle(scene_p_1098,scene_x_1179,(f64(scene_y_1163) + f64(0.5)),2.0,$get6046(scene_C_1102,6.0),$get6047(scene_C_1102,5.0),0.3);}}}
let scene_lead_1181:f64=clamp((f64(((f64(scene_t_1099) - f64(scene_LOCK_984)))) / f64(0.1)));
if(($logical6048=(scene_vis_1127 > f64(0.0)),$logical6048?(scene_lead_1181 > f64(0.0)):false)){let scene_px_1183:f64=(f64((f64(scene_bx1_1113) + f64(scene_spread_1123))) + f64(6.0));let scene_py_1185:f64=(f64((f64(scene_by0_1115) - f64(scene_spread_1123))) + f64(2.0));let scene_k_1187:f64=clamp((f64(((f64(scene_t_1099) - f64(scene_SCAN0_986)))) / f64(((f64(scene_SCAN1_988) - f64(scene_SCAN0_986))))));let scene_ok_1189:bool=(scene_t_1099 > f64(scene_DONE_990));
scene_p_1098.line((f64(scene_bx1_1113) + f64(scene_spread_1123)),(f64(scene_by0_1115) - f64(scene_spread_1123)),lerp((f64(scene_bx1_1113) + f64(scene_spread_1123)),(f64(scene_px_1183) - f64(1.0)),scene_lead_1181),lerp((f64(scene_by0_1115) - f64(scene_spread_1123)),(f64(scene_py_1185) + f64(4.0)),scene_lead_1181),$get6049(scene_C_1102,3.0));
if((scene_lead_1181 < f64(1.0)))return (scene_ghosts_978(scene_o_1100,scene_A_1104,scene_C_1102)!.at(scene_t_1099).draw(),NaN);
scene_p_1098.line((f64(scene_px_1183) - f64(1.0)),(f64(scene_py_1185) + f64(4.0)),(f64(scene_px_1183) + f64(1.0)),(f64(scene_py_1185) + f64(4.0)),$get6050(scene_C_1102,3.0));
let scene_del_1191:f64=clamp((f64(((f64(scene_t_1099) - f64(scene_LET_992)))) / f64(0.25)));let scene_full_1193:string=(scene_ok_1189?"OK":(""+jsString(Math.floor((f64(scene_k_1187) * f64(100.0))))+"%"));let scene_label_1195:string=scene_full_1193.slice(i32(0.0),i32(Math.ceil((f64(scene_full_1193.length) * f64(((f64(1.0) - f64(scene_del_1191))))))));
let scene_blinkOk_1197:bool=($logical6052=($logical6051=scene_ok_1189,$logical6051?((f64(Math.floor((f64(((f64(scene_t_1099) - f64(scene_DONE_990)))) * f64(8.0)))) % f64(2.0)) == 0.0):false),$logical6052?(scene_t_1099 < f64((f64(scene_DONE_990) + f64(0.5)))):false);
if((scene_label_1195!=""))$text6056(scene_p_1098,scene_label_1195,(f64(scene_px_1183) + f64(2.0)),scene_py_1185,(scene_blinkOk_1197?WHITE:$get6053(scene_C_1102,6.0)),$object6054("mini",2.0,$get6055(scene_C_1102,1.0)));
{let scene_i_1199:f64=0.0;for(;(scene_i_1199 < f64(10.0));scene_i_1199++){if((scene_i_1199 >= f64((f64(10.0) * f64(((f64(1.0) - f64(scene_del_1191))))))))break;
let scene_on_1201:bool=($logical6057=((f64(((f64(scene_i_1199) + f64(1.0)))) / f64(10.0)) <= f64((f64(scene_k_1187) + f64(0.000001)))),$logical6057?true:scene_ok_1189);
scene_p_1098.rect((f64((f64(scene_px_1183) + f64(2.0))) + f64((f64(scene_i_1199) * f64(3.0)))),(f64(scene_py_1185) + f64(13.0)),2.0,3.0,(scene_on_1201?((scene_ok_1189?$get6058(scene_C_1102,6.0):$get6059(scene_C_1102,5.0))):$get6060(scene_C_1102,2.0)));}}
scene_p_1098.glow((f64(scene_px_1183) + f64(16.0)),(f64(scene_py_1185) + f64(6.0)),18.0,$get6061(scene_C_1102,4.0),(f64(0.2) * f64(scene_vis_1127)));}
scene_ghosts_978(scene_o_1100,scene_A_1104,scene_C_1102)!.at(scene_t_1099).draw();}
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
let support_PF_615:Record1767=$object6062(1.0,2.0,4.0);
let support_B_617:Record1779=$object6063(0.0,1.0,2.0);
let shared_SOFT_838:Set<f64>=$setfrom6064([4.0,5.0,8.0]);
let shared_STEP_840:f64=(f64(1.0) / f64(240.0));
let shared_since_963:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn969;
let scene_D_982:f64=3.2;let scene_LOCK_984:f64=0.3;let scene_SCAN0_986:f64=0.42;let scene_SCAN1_988:f64=1.6;let scene_DONE_990:f64=1.75;let scene_LET_992:f64=2.5;
let scene_bodies_994:Map<MaskActor,Record4314|null>=new Map<MaskActor,Record4314|null>();
let scene_scanY_1024:((a0:f64,a1:MaskActor)=>f64)=scene_fn1029;
let scene_scanT_1033:((a0:f64,a1:MaskActor)=>f64)=scene_fn1038;
let scene_ghostCache_1062:Map<MaskActor,Map<string,shared_Class865|null>|null>=new Map<MaskActor,Map<string,shared_Class865|null>|null>();
function $array5922(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5923():Record473{const r=new Record473();return r;}
function $get5925(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5926(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5928(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5932(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push5933(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5934():Record514{const r=new Record514();return r;}
function $get5936(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5938(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5940(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5943(a0:f64):Record1690{const r=new Record1690();r.v_length=a0;return r;}
function $from5945(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5947(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5948(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5949(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5951(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5952(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5953(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5954(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5955(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5956():Record2610{const r=new Record2610();return r;}
function $array5957(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5964(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5966(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5976(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5977(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5983(a0:Array<Array<f64>>,a1:Map<f64,Array<f64>|null>):Record4314|null{const r=new Record4314();r.v_edge=a0;r.v_rows=a1;return r;}
function $get5988(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5995(a0:((a0:f64)=>f64),a1:Array<f64>|null):Record4496{const r=new Record4496();r.v_ground=a0;r.v_box=a1;return r;}
function $get5999(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6000(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6001(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6011(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6015(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6017(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6018(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6019(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6025(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6026(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6027(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6028(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6030(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6031(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6032(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6033(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6034(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6035(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6037(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6039(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6040(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6041(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6044(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6045(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6046(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6047(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6049(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6050(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6053(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6055(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6054(a0:string,a1:f64,a2:f64):Record5481{const r=new Record5481();r.v_font=a0;r.v_scale=a1;r.v_shadow=a2;return r;}
function $text6056(p:Writer,s:string,x:f64,y:f64,c:f64,o:Record5481):void{p.text(s,x,y,c,(o.v_font==null?"mini":o.v_font),(isNaN(o.v_scale)?1.0:o.v_scale),1.0,"left",NaN,(isNaN(o.v_shadow)?NaN:o.v_shadow));}
function $get6058(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6059(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6060(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6061(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6062(a0:f64,a1:f64,a2:f64):Record1767{const r=new Record1767();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6063(a0:f64,a1:f64,a2:f64):Record1779{const r=new Record1779();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $setfrom6064(a:Array<f64>):Set<f64>{const r=new Set<f64>();for(let i:i32=0;i<a!.length;i++)r.add(a![i]);return r;}
function $object6065(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64):Record915{const r=new Record915();r.v_born=a0;r.v_k=a1;r.v_x=a2;r.v_y=a3;r.v_vx=a4;r.v_vy=a5;r.v_life=a6;r.v_col=a7;r.v_size=a8;r.v_flag=a9;r.v_seed=a10;return r;}
function $object6067(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Particle|null{const r=new Particle();r.k=i32(a0);r.x=a1;r.y=a2;r.vx=a3;r.vy=a4;r.life=a5;r.max=a6;r.col=colorBits(a7);r.size=a8;r.seed=a9;r.delay=a10;r.flag=i32(a11);r.hops=a12;return r;}
function $object6077():Record4496{const r=new Record4496();return r;}
function $object6080(a0:((a0:f64)=>f64),a1:Array<f64>,a2:f64):Record3618{const r=new Record3618();r.v_ground=a0;r.v_sparks=a1;r.v_haze=a2;return r;}
function $object6082(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1824|null,a12:f64,a13:f64):Record1824|null{const r=new Record1824();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6084(a:Array<Record1824|null>,i:f64):Record1824|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1824>(0);}
function $array6091(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6093(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6094(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6095(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6096(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6097(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6098():Record1789{const r=new Record1789();return r;}

export function drawNative(time:f64):void{const o=new Record1063();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_draw_980(canvas,time%3.2,o);}
