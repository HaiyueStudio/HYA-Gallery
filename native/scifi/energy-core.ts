// Native port of scifi/energy-core; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1947{v_length:f64=NaN;}
class Record2867{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1221{v_x:f64=NaN;v_z:f64=NaN;}
class Record1120{v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);v_metal:Array<f64>=changetype<Array<f64>>(0);}
class Record5123{v_C:Array<f64>=changetype<Array<f64>>(0);v_arcs:Array<Record4959>=changetype<Array<Record4959>>(0);v_g:shared_Class867=changetype<shared_Class867>(0);}
class Record4794{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;v_box:Array<f64>|null=changetype<Array<f64>>(0);}
class shared_Class867{v_D:f64=NaN;v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_box:Array<f64>|null=changetype<Array<f64>>(0);v_ps:Particles=changetype<Particles>(0);v_specs:Array<Record917>=changetype<Array<Record917>>(0);constructor(shared_period_874:f64=NaN,shared_opts_875:Record4794=$object7079()){(this.v_D = shared_period_874);
(this.v_ground = ($nullish7080=shared_opts_875.v_ground,($nullish7080==null?(shared_fn878):$nullish7080)));
(this.v_box = ($nullish7081=shared_opts_875.v_box,($nullish7081==null?null:$nullish7081)));
(this.v_ps = new Particles(new Rng(1),this.v_ground,shared_opts_875.v_sparks,shared_opts_875.v_haze));
(this.v_specs = []);}
add(shared_born_894:f64=NaN,shared_k_895:f64=NaN,shared_x_896:f64=NaN,shared_y_897:f64=NaN,shared_vx_898:f64=NaN,shared_vy_899:f64=NaN,shared_life_900:f64=NaN,shared_col_901:f64=WHITE,shared_size_902:f64=1.0,shared_flag_903:f64=0.0):void{let shared_n_905:f64=this.v_specs.length;let shared_D_907:f64=this.v_D;
let shared_seed_909:f64=(f64(rand(shared_n_905,41.0)) * f64(100.0));
if((shared_k_895 == 6.0)){let shared_m_911:f64=Math.ceil((f64(((f64(8.0) * f64(shared_D_907)))) / f64(TAU)));let shared_f_913:f64=(f64((f64(((f64(TAU) * f64(shared_m_911)))) / f64(shared_D_907))) - f64(8.0));
if((shared_f_913 < f64(5.0)))(shared_seed_909 = (f64(shared_f_913) + f64((f64(5.0) * f64(Math.floor((f64(rand(shared_n_905,43.0)) * f64(19.0))))))));}
this.v_specs.push($object7067((f64(((f64(((f64(shared_born_894) % f64(shared_D_907)))) + f64(shared_D_907)))) % f64(shared_D_907)),shared_k_895,shared_x_896,shared_y_897,shared_vx_898,shared_vy_899,shared_life_900,(truth(shared_col_901)?hex(shared_col_901):0.0),shared_size_902,shared_flag_903,shared_seed_909));}
get count():f64{return this.v_specs.length;
return NaN;}
state(shared_s_924:Record917=changetype<Record917>(0),shared_age_925:f64=NaN):Particle|null{let shared_q_927:Particle|null=$object7069(shared_s_924.v_k,shared_s_924.v_x,shared_s_924.v_y,shared_s_924.v_vx,shared_s_924.v_vy,shared_s_924.v_life,shared_s_924.v_life,shared_s_924.v_col,shared_s_924.v_size,shared_s_924.v_seed,0.0,shared_s_924.v_flag,0.0);
let shared_a_929:f64=0.0;
while((shared_a_929 < f64((f64(shared_age_925) - f64(1e-9))))){let shared_dt_931:f64=Math.min(shared_STEP_842,(f64(shared_age_925) - f64(shared_a_929)));
shared_move_836(shared_q_927,shared_dt_931,shared_a_929,this.v_ground);
(shared_a_929 += shared_dt_931);
(shared_q_927!.life -= shared_dt_931);
if((shared_q_927!.life <= f64(0.0))){if(($logical7070=(shared_q_927!.k != 9.0),$logical7070?true:!(truth((f64(i32(i64(shared_q_927!.flag))&i32(i64(support_PF_615.v_SMOKES))))))))return null;
let shared_big_933:f64=f64(i32(i64(shared_q_927!.flag))&i32(i64(support_PF_615.v_BIG)));let shared_L_935:f64=(truth(shared_big_933)?(f64(1.3) + f64(rand((f64(shared_s_924.v_seed) * f64(7.0)),1.0))):(f64(0.8) + f64((f64(rand((f64(shared_s_924.v_seed) * f64(7.0)),1.0)) * f64(0.6)))));
((((((((((shared_q_927!.k=i32(8.0)) , (shared_q_927!.vx = (f64(shared_q_927!.vx) * f64(0.6)))) , (shared_q_927!.vy = (f64((f64(shared_q_927!.vy) * f64(0.6))) - f64(6.0)))) , (shared_q_927!.life = shared_L_935)) , (shared_q_927!.max = shared_L_935)) , (shared_q_927!.col=colorBits(0.0))) , (shared_q_927!.size = (f64(shared_q_927!.size) * f64(((truth(shared_big_933)?0.85:0.7)))))) , (shared_q_927!.flag=i32((truth(shared_big_933)?support_PF_615.v_BIG:0.0)))) , shared_q_927));}}
if((this.v_box!=null)){const $bind7071:Array<f64>|null=this.v_box;let shared_x0_938:f64=$bind7071![0];let shared_y0_940:f64=$bind7071![1];let shared_x1_942:f64=$bind7071![2];let shared_y1_944:f64=$bind7071![3];
if(($logical7074=($logical7073=($logical7072=(shared_q_927!.x < f64(shared_x0_938)),$logical7072?true:(shared_q_927!.x > f64(shared_x1_942))),$logical7073?true:(shared_q_927!.y < f64(shared_y0_940))),$logical7074?true:(shared_q_927!.y > f64(shared_y1_944))))return null;}
return shared_q_927;
return changetype<Particle>(0);}
at(shared_t_951:f64=NaN):Particles{let shared_D_953:f64=this.v_D;let shared_list_955:Array<Particle|null>=[];
{const $items7075=this.v_specs;for(let $i7076:i32=0;$i7076<$items7075.length;$i7076++){let shared_s_957:Record917=$items7075[$i7076];{let shared_span_959:f64=(truth(($logical7077=(shared_s_957.v_k == 9.0),$logical7077?f64(i32(i64(shared_s_957.v_flag))&i32(i64(support_PF_615.v_SMOKES))):0.0))?(f64(shared_s_957.v_life) + f64(2.4)):shared_s_957.v_life);
{let shared_age_961:f64=(f64(((f64(((f64(((f64(shared_t_951) - f64(shared_s_957.v_born)))) % f64(shared_D_953)))) + f64(shared_D_953)))) % f64(shared_D_953));for(;(shared_age_961 < f64(shared_span_959));(shared_age_961 += shared_D_953)){let shared_q_963:Particle|null=this.state(shared_s_957,shared_age_961);
if((shared_q_963!=null))shared_list_955.push(shared_q_963);}}}}}
(this.v_ps.list=changetype<Array<Particle>>(shared_list_955));
(this.v_ps.t = shared_t_951);
return this.v_ps;
return changetype<Particles>(0);}}
class Record4959{v_s:f64=NaN;v_path:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_fk:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);}
class Record1338{v_spin:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_r:f64=NaN;v_tilt:f64=NaN;}
class support_Class619{v_list:Array<Record2081|null>=changetype<Array<Record2081|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2046=$object7100()){(this.v_list = []);
(this.v_ground = ($nullish7101=support_opts_625.v_ground,($nullish7101==null?(support_fn628):$nullish7101)));}
add(support_b_635:Record2081|null=changetype<Record2081>(0)):void{let support_life_637:f64=($nullish7083=support_b_635!.v_life,(isNaN($nullish7083)?1.0:$nullish7083));
this.v_list.push($object7084(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2081|null=$get7086(this.v_list,support_i_649);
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
if(($logical7088=($logical7087=(support_b_651!.v_g <= f64(0.0)),$logical7087?true:(support_b_651!.v_y < f64(support_floor_653))),$logical7088?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical7089=(support_b_651!.v_bounce > f64(0.0)),$logical7089?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items7090=this.v_list;for(let $i7091:i32=0;$i7091<$items7090.length;$i7091++){let support_b_663:Record2081|null=$items7090[$i7091];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array7093(((($nullish7094=support_b_663!.v_ramp,($nullish7094==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish7094))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get7095(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get7096(support_R_673,(f64(support_n_675) - f64(1.0))):$get7097(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get7098(support_R_673,(f64(support_n_675) - f64(3.0))):$get7099(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2024{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2036{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record4622{v_length:f64=NaN;}
class Record917{v_k:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_life:f64=NaN;v_col:f64=NaN;v_size:f64=NaN;v_seed:f64=NaN;v_flag:f64=NaN;v_born:f64=NaN;}
class Record3875{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;v_rng:Rng=changetype<Rng>(0);}
class Record2081{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2046{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6873:bool=false;
let $logical6882:f64=NaN;
let $logical6883:f64=NaN;
let $logical6902:bool=false;
let $nullish6910:f64=NaN;
let $nullish6911:f64=NaN;
let $logical6912:bool=false;
let $logical6913:bool=false;
let $logical6914:bool=false;
let $logical6915:bool=false;
let $logical6917:bool=false;
let $logical6919:bool=false;
let $logical6920:bool=false;
let $logical6921:bool=false;
let $logical6922:bool=false;
let $logical6923:bool=false;
let $logical6924:bool=false;
let $logical6925:bool=false;
let $logical6934:bool=false;
let $logical6946:bool=false;
let $logical6966:f64=NaN;
let $logical6971:bool=false;
let $logical6972:bool=false;
let $logical6973:bool=false;
let $logical6978:bool=false;
let $logical6995:bool=false;
let $logical7004:bool=false;
let $logical7018:bool=false;
let $logical7050:bool=false;
let $logical7070:bool=false;
let $logical7072:bool=false;
let $logical7073:bool=false;
let $logical7074:bool=false;
let $logical7077:bool=false;
let $nullish7080:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $nullish7081:Array<f64>|null=changetype<Array<f64>>(0);
let $nullish7083:f64=NaN;
let $logical7087:bool=false;
let $logical7088:bool=false;
let $logical7089:bool=false;
let $nullish7092:Array<f64>=changetype<Array<f64>>(0);
let $nullish7094:Array<f64>=changetype<Array<f64>>(0);
let $nullish7101:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_H_1411:Array<f64>=changetype<Array<f64>>(0);
let scene_ph_1288:f64=NaN;
let scene_seed_1286:f64=NaN;
let scene_pulse_1285:f64=NaN;
let scene_R_1284:f64=NaN;
let scene_C_1283:Array<f64>=changetype<Array<f64>>(0);
let scene_H_1199:Array<f64>=changetype<Array<f64>>(0);
let scene_ts_1141:f64=NaN;
let scene_t_1065:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical6873=(numbers_t_415 <= f64(numbers_t0_416)),$logical6873?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6874((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Rng=changetype<Rng>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object6875()):Array<Array<f64>|null>{const $bind6876:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind6876.v_jag)?0.22:$bind6876.v_jag);let shape_depth_485:f64=(isNaN($bind6876.v_depth)?5.0:$bind6876.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get6877(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind6879:Array<f64>|null=$get6878(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind6879![0];let shape_ay_498:f64=$bind6879![1];const $bind6881:Array<f64>|null=$get6880(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind6881![0];let shape_by_503:f64=$bind6881![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push6885(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical6882=shape_L_509,truth($logical6882)?$logical6882:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical6883=shape_L_509,truth($logical6883)?$logical6883:1.0)))))) * f64(shape_off_511))))],$get6884(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Rng=changetype<Rng>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object6886()):Array<Array<Array<f64>|null>>{const $bind6887:Record514=$arg2;let shape_count_521:f64=(isNaN($bind6887.v_count)?3.0:$bind6887.v_count);let shape_len_523:f64=(isNaN($bind6887.v_len)?20.0:$bind6887.v_len);let shape_jag_525:f64=(isNaN($bind6887.v_jag)?0.3:$bind6887.v_jag);let shape_spread_527:f64=(isNaN($bind6887.v_spread)?0.9:$bind6887.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind6889:Array<f64>|null=$get6888(shape_path_519,shape_i_533);let shape_x_536:f64=$bind6889![0];let shape_y_538:f64=$bind6889![1];const $bind6891:Array<f64>|null=$get6890(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind6891![0];let shape_py_543:f64=$bind6891![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.next() < f64(0.5))?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object6892(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from6897(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array6899((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get6900(support_R_707,(f64(support_n_709) - f64(2.0))):$get6901(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical6902=(support_r_739 <= f64(0.0)),$logical6902?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array6903((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get6904(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get6905(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get6906(support_R_750,(f64(support_n_752) - f64(3.0))):$get6907(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2867=$object6908()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array6909((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish6910=support_opts_786.v_a,(isNaN($nullish6910)?1.0:$nullish6910));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish6911=support_opts_786.v_glint,(isNaN($nullish6911)?-(1.0):$nullish6911));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical6915=($logical6913=($logical6912=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical6912?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical6913?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical6915?true:(($logical6914=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical6914?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get6916(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical6917=(support_glint_805 >= f64(0.0)),$logical6917?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get6918(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical6920=($logical6919=(support_u_816 >= f64(0.0)),$logical6919?(support_u_816 <= f64(1.0)):false),$logical6920?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_move_836(shared_q_850:Particle|null=changetype<Particle>(0),shared_dt_851:f64=NaN,shared_age_852:f64=NaN,shared_ground_853:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0)):void{switch(i32(shared_q_850!.k)){case i32(9.0):(shared_q_850!.vy -= (f64(95.0) * f64(shared_dt_851)));(shared_q_850!.vx += (f64((f64(sin((f64((f64(shared_age_852) * f64(17.0))) + f64(shared_q_850!.seed)))) * f64(30.0))) * f64(shared_dt_851)));(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(5.0))) * f64(shared_dt_851)));(shared_q_850!.vy -= (f64((f64(shared_q_850!.vy) * f64(3.2))) * f64(shared_dt_851)));break;case i32(11.0):{(shared_q_850!.vy += (f64(support_GRAVITY_613) * f64(shared_dt_851)));
(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(0.8))) * f64(shared_dt_851)));
let shared_g_855:f64=shared_ground_853(shared_q_850!.x);let shared_ny_857:f64=(f64(shared_q_850!.y) + f64((f64(shared_q_850!.vy) * f64(shared_dt_851))));
(shared_q_850!.x += (f64(shared_q_850!.vx) * f64(shared_dt_851)));
if(($logical6922=($logical6921=(shared_q_850!.vy > f64(0.0)),$logical6921?(shared_q_850!.y <= f64(shared_g_855)):false),$logical6922?(shared_ny_857 >= f64(shared_g_855)):false)){(shared_q_850!.y = (f64(shared_g_855) - f64(0.25)));
if(($logical6923=(shared_q_850!.vy > f64(130.0)),$logical6923?(rand((f64(shared_q_850!.seed) * f64(1000.0)),shared_q_850!.hops++) < f64(0.4)):false))(((shared_q_850!.vy = (f64(-(shared_q_850!.vy)) * f64(0.25)))) , ((shared_q_850!.vx = (f64(shared_q_850!.vx) * f64(0.5)))));else (((shared_q_850!.vx = (shared_q_850!.vy = 0.0))) , ((shared_q_850!.life = Math.min(shared_q_850!.life,0.5))));}else (shared_q_850!.y = shared_ny_857);
return;}case i32(0.0):{(shared_q_850!.vy += (f64((f64(support_GRAVITY_613) * f64(0.45))) * f64(shared_dt_851)));
(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(2.2))) * f64(shared_dt_851)));
(shared_q_850!.vy -= (f64((f64(shared_q_850!.vy) * f64(2.2))) * f64(shared_dt_851)));
let shared_g_859:f64=shared_ground_853(shared_q_850!.x);let shared_ny_861:f64=(f64(shared_q_850!.y) + f64((f64(shared_q_850!.vy) * f64(shared_dt_851))));
(shared_q_850!.x += (f64(shared_q_850!.vx) * f64(shared_dt_851)));
if(($logical6925=($logical6924=(shared_q_850!.vy > f64(0.0)),$logical6924?(shared_q_850!.y <= f64(shared_g_859)):false),$logical6925?(shared_ny_861 >= f64(shared_g_859)):false))((((shared_q_850!.vy = (f64(-(shared_q_850!.vy)) * f64(0.45)))) , ((shared_q_850!.vx *= 0.7))) , ((shared_q_850!.y = (f64(shared_g_859) - f64(0.25)))));else (shared_q_850!.y = shared_ny_861);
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
function shared_fn971(shared_t_972:f64=NaN,shared_t0_973:f64=NaN,shared_D_974:f64=NaN):f64{return (f64(((f64(((f64(((f64(shared_t_972) - f64(shared_t0_973)))) % f64(shared_D_974)))) + f64(shared_D_974)))) % f64(shared_D_974));
return NaN;}
function shared_strokeArc_838(shared_p_982:Writer=changetype<Writer>(0),shared_pts_983:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_C_984:Array<f64>=changetype<Array<f64>>(0),shared_k_985:f64=1.0,shared_w_986:f64=1.0):void{const $bind6927:Array<f64>=shared_C_984;let shared_halo_989:f64=$bind6927[0];let shared_body_991:f64=$bind6927[1];let shared_glow_993:f64=$bind6927[2];
{const $items6928=[0.0,1.0,2.0];for(let $i6929:i32=0;$i6929<$items6928.length;$i6929++){let shared_pass_995:f64=$items6928[$i6929];{let shared_i_997:f64=1.0;for(;(shared_i_997 < f64(shared_pts_983.length));shared_i_997++){const $bind6931:Array<f64>|null=$get6930(shared_pts_983,(f64(shared_i_997) - f64(1.0)));let shared_ax_1000:f64=$bind6931![0];let shared_ay_1002:f64=$bind6931![1];const $bind6933:Array<f64>|null=$get6932(shared_pts_983,shared_i_997);let shared_bx_1005:f64=$bind6933![0];let shared_by_1007:f64=$bind6933![1];let shared_L_1009:f64=Math.max(1.0,hypot((f64(shared_bx_1005) - f64(shared_ax_1000)),(f64(shared_by_1007) - f64(shared_ay_1002))));
{let shared_d_1011:f64=0.0;for(;(shared_d_1011 <= f64(shared_L_1009));(shared_d_1011 += 0.5)){let shared_x_1013:f64=(f64(shared_ax_1000) + f64((f64(((f64(((f64(shared_bx_1005) - f64(shared_ax_1000)))) * f64(shared_d_1011)))) / f64(shared_L_1009))));let shared_y_1015:f64=(f64(shared_ay_1002) + f64((f64(((f64(((f64(shared_by_1007) - f64(shared_ay_1002)))) * f64(shared_d_1011)))) / f64(shared_L_1009))));
if((shared_pass_995 == 0.0))shared_p_982.circle(shared_x_1013,shared_y_1015,(f64((((shared_k_985 > f64(0.6))?1.6:1.1))) * f64(shared_w_986)),shared_halo_989);else if((shared_pass_995 == 1.0))shared_p_982.circle(shared_x_1013,shared_y_1015,(f64((((shared_k_985 > f64(0.6))?0.9:0.6))) * f64(shared_w_986)),shared_body_991);else if((shared_k_985 > f64(0.3)))shared_p_982.px(shared_x_1013,shared_y_1015,WHITE);}}
if(($logical6934=(shared_pass_995 == 0.0),$logical6934?((f64(shared_i_997) % f64(3.0)) == 0.0):false))shared_p_982.glow(shared_ax_1000,shared_ay_1002,(f64(9.0) * f64(shared_w_986)),shared_glow_993,(f64(0.45) * f64(shared_k_985)));}}}}}
function scene_fn1057(scene_a_1058:f64=NaN):f64{return (((scene_a_1058 < f64(0.03))?(f64(scene_a_1058) / f64(0.03)):exp((f64(-(((f64(scene_a_1058) - f64(0.03))))) / f64(0.12)))));
return NaN;}
function scene_fn1064($arg0:f64=NaN):f64{scene_t_1065=$arg0;return $reduce6935(scene_BEATS_1051,scene_fn1070,0.0);
return NaN;}
function scene_fn1070(scene_m_1071:f64=NaN,$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{const $bind6936:Array<f64>=$arg1;let scene_b_1073:f64=$bind6936[0];let scene_k_1075:f64=$bind6936[1];return Math.max(scene_m_1071,(f64(scene_k_1075) * f64(scene_env_1053(shared_since_965(scene_t_1065,scene_b_1073,scene_D_1035)))));
return NaN;}
function scene_fn1082(scene___1083:f64=NaN,scene_i_1084:f64=NaN):Record1221{let scene_a_1086:f64=(f64((f64(((f64(scene_i_1084) / f64(6.0)))) * f64(TAU))) + f64((f64(Math.PI) / f64(6.0))));
return $object6937((f64(scene_RC_1041) * f64(sin(scene_a_1086))),cos(scene_a_1086));
return changetype<Record1221>(0);}
function scene_ringPt_1017(scene_r_1094:f64=NaN,scene_tilt_1095:f64=NaN,scene_spin_1096:f64=NaN,scene_a_1097:f64=NaN):Array<f64>{let scene_x_1099:f64=(f64(scene_r_1094) * f64(cos(scene_a_1097)));let scene_z0_1101:f64=(f64(scene_r_1094) * f64(sin(scene_a_1097)));let scene_y_1103:f64=(f64(-(scene_z0_1101)) * f64(sin(scene_tilt_1095)));let scene_z_1105:f64=(f64(scene_z0_1101) * f64(cos(scene_tilt_1095)));
return [(f64((f64(scene_x_1099) * f64(cos(scene_spin_1096)))) + f64((f64(scene_z_1105) * f64(sin(scene_spin_1096))))),(f64(scene_CY_1037) - f64(scene_y_1103)),(f64((f64(-(scene_x_1099)) * f64(sin(scene_spin_1096)))) + f64((f64(scene_z_1105) * f64(cos(scene_spin_1096)))))];
return changetype<Array<f64>>(0);}
function scene_fn1111(scene_t_1112:f64=NaN):f64{return (f64(TAU) * f64(((f64(scene_t_1112) / f64(scene_D_1035)))));
return NaN;}
function scene_fn1116(scene_t_1117:f64=NaN):f64{return (f64((f64((f64(-(TAU)) * f64(2.0))) * f64(((f64(scene_t_1117) / f64(scene_D_1035)))))) + f64(1.0));
return NaN;}
function scene_setup_1019(scene_o_1124:Record1120=changetype<Record1120>(0)):Record5123|null{let scene_key_1126:string=(""+jsString(scene_o_1124.v_seed)+":"+scene_o_1124.v_palette.join()+"");
if(scene_cache_1119.has(scene_key_1126))return (scene_cache_1119.has(scene_key_1126)?scene_cache_1119.get(scene_key_1126):changetype<Record5123>(0));
let scene_C_1128:Array<f64>=fit(scene_o_1124.v_palette,8.0);let scene_rn_1130:Rng=new Rng(scene_o_1124.v_seed);
let scene_g_1132:shared_Class867=new shared_Class867(scene_D_1035,$object6940(scene_fn1135,[WHITE,$get6941(scene_C_1128,6.0),$get6942(scene_C_1128,5.0),$get6943(scene_C_1128,4.0)],$get6944(scene_C_1128,5.0),[-(54.0),-(98.0),54.0,11.0]));
let scene_arcs_1137:Array<Record4959>=[];
{let scene_s_1139:f64=0.0;for(;(scene_s_1139 < f64(scene_NS_1049));scene_s_1139++){scene_ts_1141=(f64(scene_s_1139) * f64(scene_SLOT_1047));let scene_hot_1143:bool=$array6945((scene_BEATS_1051)!,scene_fn1147);
{let scene_n_1153:f64=0.0;for(;(scene_n_1153 < f64(((scene_hot_1143?2.0:1.0))));scene_n_1153++){if(($logical6946=!(scene_hot_1143),$logical6946?!(scene_rn_1130.chance(0.4)):false))continue;
let scene_bar_1155:Record1221=$array6948((scene_BARS_1077)!,scene_fn1159)[i32(Math.floor(scene_rn_1130.next()*$array6949((scene_BARS_1077)!,scene_fn1159).length))];let scene_ty_1162:f64=scene_rn_1130.range((f64(scene_TOPY_1043) + f64(8.0)),(f64(scene_BOTY_1045) - f64(6.0)));let scene_ang_1164:f64=atan2((f64(scene_ty_1162) - f64(scene_CY_1037)),scene_bar_1155.v_x);
let scene_sx_1166:f64=(f64(cos(scene_ang_1164)) * f64(scene_R0_1039));let scene_sy_1168:f64=(f64(scene_CY_1037) + f64((f64(sin(scene_ang_1164)) * f64(scene_R0_1039))));let scene_path_1170:Array<Array<f64>|null>=shape_bolt_459(scene_rn_1130,scene_sx_1166,scene_sy_1168,(f64(scene_bar_1155.v_x) - f64((f64(Math.sign(scene_bar_1155.v_x)) * f64(1.5)))),scene_ty_1162,$object6950(0.3,4.0));
scene_arcs_1137.push($object6951(scene_s_1139,scene_path_1170,shape_forks_461(scene_rn_1130,scene_path_1170,$object6952(scene_rn_1130.int(0.0,1.0),7.0,0.35))));
{let scene_i_1172:f64=0.0;for(;(scene_i_1172 < f64(5.0));scene_i_1172++){let scene_a_1174:f64=(f64((f64(atan2((f64(scene_ty_1162) - f64(scene_sy_1168)),(f64(scene_bar_1155.v_x) - f64(scene_sx_1166)))) + f64(Math.PI))) + f64(scene_rn_1130.range(-(1.2),1.2)));let scene_sp_1176:f64=scene_rn_1130.range(60.0,170.0);
scene_g_1132.add(scene_ts_1141,0.0,scene_bar_1155.v_x,scene_ty_1162,(f64(cos(scene_a_1174)) * f64(scene_sp_1176)),(f64((f64(sin(scene_a_1174)) * f64(scene_sp_1176))) - f64(40.0)),scene_rn_1130.range(0.2,0.5));}}}}}}
{const $items6954=scene_BEATS_1051;for(let $i6955:i32=0;$i6955<$items6954.length;$i6955++){const $bind6956:Array<f64>=$items6954[$i6955];let scene_b_1179:f64=$bind6956[0];let scene_strong_1181:f64=$bind6956[2];{if(!(truth(scene_strong_1181)))continue;
{let scene_i_1183:f64=0.0;for(;(scene_i_1183 < f64(12.0));scene_i_1183++){let scene_a_1185:f64=scene_rn_1130.range(0.0,TAU);let scene_sp_1187:f64=scene_rn_1130.range(40.0,110.0);
scene_g_1132.add((f64(scene_b_1179) + f64(0.02)),1.0,(f64(cos(scene_a_1185)) * f64(scene_R0_1039)),(f64(scene_CY_1037) + f64((f64(sin(scene_a_1185)) * f64(scene_R0_1039)))),(f64(cos(scene_a_1185)) * f64(scene_sp_1187)),(f64(sin(scene_a_1185)) * f64(scene_sp_1187)),scene_rn_1130.range(0.25,0.5),[WHITE,$get6959(scene_C_1128,6.0),$get6960(scene_C_1128,5.0)][i32(Math.floor(scene_rn_1130.next()*[WHITE,$get6961(scene_C_1128,6.0),$get6962(scene_C_1128,5.0)].length))],0.7);}}}}}
let scene_v_1189:Record5123|null=$object6963(scene_C_1128,scene_arcs_1137,scene_g_1132);
scene_cache_1119.set(scene_key_1126,scene_v_1189);
return scene_v_1189;
return changetype<Record5123>(0);}
function scene_fn1135($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1147($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):bool{const $bind6965:Array<f64>=$arg0;let scene_b_1149:f64=$bind6965[0];let scene_strong_1151:f64=$bind6965[2];return ($logical6966=scene_strong_1151,truth($logical6966)?(shared_since_965(scene_ts_1141,scene_b_1149,scene_D_1035) < f64(0.16)):false);
return false;}
function scene_fn1159(scene_b_1160:Record1221=changetype<Record1221>(0),$arg1:f64=NaN,$arg2:Array<Record1221>=changetype<Array<Record1221>>(0)):bool{return (scene_b_1160.v_z > f64(-(0.2)));
return false;}
function scene_plinth_1021(scene_p_1197:Writer=changetype<Writer>(0),scene_C_1198:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),scene_t_1200:f64=NaN,scene_pulse_1201:f64=NaN):void{scene_H_1199=$arg2;scene_p_1197.shade(-(30.0),-(10.0),30.0,2.0,scene_fn1207);
{let scene_i_1216:f64=0.0;for(;(scene_i_1216 < f64(7.0));scene_i_1216++){let scene_x_1218:f64=(f64(-(18.0)) + f64((f64(scene_i_1216) * f64(6.0))));let scene_k_1220:f64=(f64(0.5) + f64((f64(0.5) * f64(cos((f64(TAU) * f64(((f64((f64(2.0) * f64(((f64(scene_t_1200) / f64(scene_D_1035)))))) - f64((f64(scene_i_1216) / f64(7.0))))))))))));
scene_p_1197.px(scene_x_1218,-(3.0),((scene_k_1220 > f64(0.75))?WHITE:((scene_k_1220 > f64(0.4))?$get6967(scene_C_1198,5.0):$get6968(scene_C_1198,2.0))));
if((scene_k_1220 > f64(0.6)))scene_p_1197.glow(scene_x_1218,-(3.0),4.0,$get6969(scene_C_1198,4.0),(f64(0.3) * f64(scene_k_1220)));}}
scene_p_1197.glow(0.0,-(8.0),26.0,$get6970(scene_C_1198,4.0),(f64(0.25) + f64((f64(0.3) * f64(scene_pulse_1201)))));}
function scene_fn1207(scene_x_1208:f64=NaN,scene_y_1209:f64=NaN,scene_out_1210:PaintValue=changetype<PaintValue>(0)):f64{let scene_top_1212:bool=(((f64(pow(((f64(scene_x_1208) / f64(29.0))),2.0)) + f64(pow(((f64(((f64(scene_y_1209) + f64(7.0)))) / f64(4.0))),2.0)))) <= f64(1.0));let scene_side_1214:bool=($logical6972=($logical6971=(Math.abs(scene_x_1208) <= f64(29.0)),$logical6971?(scene_y_1209 > f64(-(7.0))):false),$logical6972?(scene_y_1209 <= f64(0.0)):false);
if(($logical6973=!(scene_top_1212),$logical6973?!(scene_side_1214):false))return NaN;
if(scene_top_1212)(scene_out_1210.c = ((((f64(pow(((f64(scene_x_1208) / f64(29.0))),2.0)) + f64(pow(((f64(((f64(scene_y_1209) + f64(7.0)))) / f64(4.0))),2.0)))) > f64(0.82))?$get6974(scene_H_1199,0.0):((scene_y_1209 < f64(-(8.0)))?$get6975(scene_H_1199,5.0):((scene_x_1208 < f64(0.0))?$get6976(scene_H_1199,4.0):$get6977(scene_H_1199,3.0)))));else (scene_out_1210.c = (($logical6978=(Math.abs(scene_x_1208) > f64(28.0)),$logical6978?true:(scene_y_1209 == 0.0))?$get6979(scene_H_1199,0.0):((scene_y_1209 == -(6.0))?$get6980(scene_H_1199,4.0):((scene_x_1208 < f64(-(14.0)))?$get6981(scene_H_1199,3.0):((scene_x_1208 > f64(14.0))?$get6982(scene_H_1199,1.0):$get6983(scene_H_1199,2.0))))));
return NaN;}
function scene_barDraw_1023(scene_p_1229:Writer=changetype<Writer>(0),scene_b_1230:Record1221=changetype<Record1221>(0),scene_C_1231:Array<f64>=changetype<Array<f64>>(0),scene_H_1232:Array<f64>=changetype<Array<f64>>(0),scene_pulse_1233:f64=NaN,scene_back_1234:bool=false):void{let scene_lit_1236:f64=(scene_back_1234?$get6984(scene_C_1231,3.0):((scene_pulse_1233 > f64(0.5))?$get6985(scene_C_1231,6.0):$get6986(scene_C_1231,5.0)));let scene_inward_1238:f64=-(Math.sign(scene_b_1230.v_x));
{let scene_y_1240:f64=(f64(scene_TOPY_1043) + f64(2.0));for(;(scene_y_1240 < f64(scene_BOTY_1045));scene_y_1240++){let scene_i_1242:f64=-(1.0);for(;(scene_i_1242 <= f64(1.0));scene_i_1242++){let scene_face_1244:bool=(scene_i_1242 == scene_inward_1238);
scene_p_1229.px((f64(scene_b_1230.v_x) + f64(scene_i_1242)),scene_y_1240,(scene_back_1234?((scene_face_1244?scene_lit_1236:$get6987(scene_H_1232,1.0))):(scene_face_1244?scene_lit_1236:((scene_i_1242 == 0.0)?$get6988(scene_H_1232,3.0):$get6989(scene_H_1232,1.0)))));}}}}
function scene_hoop_1025(scene_p_1254:Writer=changetype<Writer>(0),scene_y_1255:f64=NaN,scene_rx_1256:f64=NaN,scene_H_1257:Array<f64>=changetype<Array<f64>>(0),scene_C_1258:Array<f64>=changetype<Array<f64>>(0),scene_near_1259:bool=false,scene_pulse_1260:f64=NaN):void{{let scene_i_1262:f64=0.0;let scene_n_1264:f64=Math.ceil((f64(scene_rx_1256) * f64(8.0)));for(;(scene_i_1262 < f64(scene_n_1264));scene_i_1262++){let scene_g_1266:f64=(f64(((f64(scene_i_1262) / f64(scene_n_1264)))) * f64(TAU));let scene_s_1268:f64=sin(scene_g_1266);
if(((scene_s_1268 >= f64(0.0)) != scene_near_1259))continue;
let scene_x_1270:f64=(f64(cos(scene_g_1266)) * f64(scene_rx_1256));let scene_yy_1272:f64=(f64(scene_y_1255) + f64((f64(scene_s_1268) * f64(4.0))));
scene_p_1254.px(scene_x_1270,scene_yy_1272,(scene_near_1259?(((scene_s_1268 > f64(0.6))?$get6990(scene_H_1257,4.0):$get6991(scene_H_1257,3.0))):$get6992(scene_H_1257,1.0)));
scene_p_1254.px(scene_x_1270,(f64(scene_yy_1272) + f64(1.0)),(scene_near_1259?$get6993(scene_H_1257,1.0):$get6994(scene_H_1257,0.0)));
if(($logical6995=scene_near_1259,$logical6995?(scene_s_1268 < f64(0.3)):false))scene_p_1254.px(scene_x_1270,(f64(scene_yy_1272) - f64(1.0)),((scene_pulse_1260 > f64(0.5))?$get6996(scene_C_1258,5.0):$get6997(scene_C_1258,3.0)));}}}
function scene_core_1027(scene_p_1281:Writer=changetype<Writer>(0),scene_t_1282:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN):void{scene_C_1283=$arg2;scene_R_1284=$arg3;scene_pulse_1285=$arg4;scene_seed_1286=$arg5;scene_ph_1288=(f64(scene_t_1282) / f64(scene_D_1035));
scene_p_1281.shade((f64(-(scene_R_1284)) - f64(2.0)),(f64((f64(scene_CY_1037) - f64(scene_R_1284))) - f64(2.0)),(f64(scene_R_1284) + f64(2.0)),(f64((f64(scene_CY_1037) + f64(scene_R_1284))) + f64(2.0)),scene_fn1294);
let scene_f_1313:f64=Math.floor((f64(scene_t_1282) * f64(15.0)));let scene_r_1315:Rng=rng(scene_seed_1286,scene_f_1313,5.0);
{let scene_i_1317:f64=0.0;for(;(scene_i_1317 < f64(3.0));scene_i_1317++){let scene_a_1319:f64=(f64((f64((f64(((f64(scene_i_1317) / f64(3.0)))) * f64(TAU))) + f64((f64(scene_f_1313) * f64(0.7))))) + f64(scene_r_1315.range(-(0.4),0.4)));let scene_pts_1321:Array<Array<f64>|null>=shape_bolt_459(scene_r_1315,0.0,scene_CY_1037,(f64((f64(cos(scene_a_1319)) * f64(scene_R_1284))) * f64(0.88)),(f64(scene_CY_1037) + f64((f64((f64(sin(scene_a_1319)) * f64(scene_R_1284))) * f64(0.88)))),$object6998(0.32,3.0));
scene_p_1281.polylineColor(changetype<Array<Array<f64>>>(scene_pts_1321),scene_fn1325);
const $bind7000:Array<f64>|null=$get6999(scene_pts_1321,(f64(scene_pts_1321.length) - f64(1.0)));let scene_ex_1329:f64=$bind7000![0];let scene_ey_1331:f64=$bind7000![1];
scene_p_1281.px(scene_ex_1329,scene_ey_1331,WHITE);
scene_p_1281.glow(scene_ex_1329,scene_ey_1331,4.0,$get7001(scene_C_1283,5.0),0.4);}}
scene_p_1281.circle(0.0,scene_CY_1037,(f64(1.8) + f64((f64(scene_pulse_1285) * f64(2.0)))),WHITE);
scene_p_1281.circleColor(0.0,scene_CY_1037,(f64(3.0) + f64((f64(scene_pulse_1285) * f64(2.0)))),scene_fn1335,0.0001);
scene_p_1281.px((f64(-(scene_R_1284)) * f64(0.45)),(f64(scene_CY_1037) - f64((f64(scene_R_1284) * f64(0.55)))),WHITE);
scene_p_1281.px((f64((f64(-(scene_R_1284)) * f64(0.45))) + f64(1.0)),(f64(scene_CY_1037) - f64((f64(scene_R_1284) * f64(0.55)))),$get7002(scene_C_1283,6.0));}
function scene_fn1294(scene_x_1295:f64=NaN,scene_y_1296:f64=NaN,scene_out_1297:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1299:f64=scene_x_1295;let scene_dy_1301:f64=(f64(scene_y_1296) - f64(scene_CY_1037));let scene_d_1303:f64=(f64(Math.sqrt((f64((f64(scene_dx_1299) * f64(scene_dx_1299))) + f64((f64(scene_dy_1301) * f64(scene_dy_1301)))))) / f64(scene_R_1284));
if((scene_d_1303 > f64(1.1)))return NaN;
if((scene_d_1303 > f64(1.0)))return ((scene_out_1297.c = $get7003(scene_C_1283,2.0)));
if((scene_d_1303 > f64(0.9)))return ((scene_out_1297.c = (($logical7004=(scene_dy_1301 < f64((f64(-(scene_R_1284)) * f64(0.3)))),$logical7004?(scene_dx_1299 < f64((f64(scene_R_1284) * f64(0.3)))):false)?$get7005(scene_C_1283,6.0):$get7006(scene_C_1283,4.0))));
let scene_a_1305:f64=atan2(scene_dy_1301,scene_dx_1299);let scene_n_1307:f64=(f64(0.5) + f64((f64(0.5) * f64(tileFbm((f64((f64((f64(((f64(scene_a_1305) / f64(TAU)))) * f64(6.0))) + f64((f64(scene_ph_1288) * f64(6.0))))) + f64((f64(scene_d_1303) * f64(1.5)))),(f64((f64(scene_d_1303) * f64(2.2))) - f64((f64(scene_ph_1288) * f64(4.0)))),6.0,4.0,scene_seed_1286,2.0)))));
let scene_band_1309:bool=(Math.abs((f64(scene_n_1307) - f64(0.5))) < f64((f64(0.05) + f64((f64(0.05) * f64(scene_pulse_1285))))));let scene_heat_1311:f64=(f64(pow(((f64(1.0) - f64(scene_d_1303))),2.0)) + f64((f64(scene_pulse_1285) * f64(0.45))));
if(scene_band_1309)(scene_out_1297.c = ((scene_heat_1311 > f64(0.5))?WHITE:((scene_heat_1311 > f64(0.2))?$get7007(scene_C_1283,6.0):$get7008(scene_C_1283,5.0))));else (scene_out_1297.c = ((scene_heat_1311 > f64(0.7))?$get7009(scene_C_1283,6.0):((scene_heat_1311 > f64(0.42))?$get7010(scene_C_1283,5.0):((scene_heat_1311 > f64(0.2))?$get7011(scene_C_1283,3.0):((scene_n_1307 > f64(0.5))?$get7012(scene_C_1283,2.0):$get7013(scene_C_1283,1.0))))));
return NaN;}
function scene_fn1325(scene_u_1326:f64=NaN):f64{return (((scene_u_1326 < f64(0.4))?WHITE:$get7014(scene_C_1283,6.0)));
return NaN;}
function scene_fn1335(scene_d_1336:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_1336 > f64(0.6))?$get7015(scene_C_1283,6.0):WHITE));
return NaN;}
function scene_ring_1029(scene_p_1345:Writer=changetype<Writer>(0),scene_t_1346:f64=NaN,scene_rg_1347:Record1338=changetype<Record1338>(0),scene_C_1348:Array<f64>=changetype<Array<f64>>(0),scene_front_1349:bool=false,scene_pulse_1350:f64=NaN):void{let scene_spin_1352:f64=scene_rg_1347.v_spin(scene_t_1346);let scene_bead_1354:f64=(f64((f64(((f64(scene_t_1346) / f64(scene_D_1035)))) * f64(TAU))) * f64(3.0));
{let scene_i_1356:f64=0.0;let scene_n_1358:f64=Math.ceil((f64(scene_rg_1347.v_r) * f64(9.0)));for(;(scene_i_1356 < f64(scene_n_1358));scene_i_1356++){let scene_a_1360:f64=(f64(((f64(scene_i_1356) / f64(scene_n_1358)))) * f64(TAU));const $bind7016:Array<f64>=scene_ringPt_1017(scene_rg_1347.v_r,scene_rg_1347.v_tilt,scene_spin_1352,scene_a_1360);let scene_x_1363:f64=$bind7016[0];let scene_y_1365:f64=$bind7016[1];let scene_z_1367:f64=$bind7016[2];
if(((scene_z_1367 >= f64(0.0)) != scene_front_1349))continue;
let scene_u_1369:f64=(f64(((f64(((f64(((f64(((f64(scene_a_1360) - f64(scene_bead_1354)))) / f64(TAU)))) % f64(1.0)))) + f64(1.0)))) % f64(1.0));let scene_head_1371:bool=(scene_u_1369 > f64(0.9));
scene_p_1345.px(scene_x_1363,scene_y_1365,(scene_head_1371?WHITE:(!(scene_front_1349)?$get7017(scene_C_1348,3.0):(($logical7018=(scene_z_1367 > f64((f64(0.5) * f64(scene_rg_1347.v_r)))),$logical7018?true:(scene_pulse_1350 > f64(0.6)))?$get7019(scene_C_1348,6.0):$get7020(scene_C_1348,5.0)))));}}
if(scene_front_1349){const $bind7021:Array<f64>=scene_ringPt_1017(scene_rg_1347.v_r,scene_rg_1347.v_tilt,scene_spin_1352,scene_bead_1354);let scene_x_1374:f64=$bind7021[0];let scene_y_1376:f64=$bind7021[1];
scene_p_1345.glow(scene_x_1374,scene_y_1376,6.0,$get7022(scene_C_1348,5.0),0.5);}}
function scene_drawBack_1031(scene_p_1382:Writer=changetype<Writer>(0),scene_t_1383:f64=NaN,scene_o_1384:Record1120=changetype<Record1120>(0)):void{let scene_C_1386:Array<f64>=fit(scene_o_1384.v_palette,8.0);let scene_H_1388:Array<f64>=fit(scene_o_1384.v_metal,6.0);let scene_pulse_1390:f64=scene_pulseAt_1060(scene_t_1383);
scene_hoop_1025(scene_p_1382,scene_BOTY_1045,scene_RC_1041,scene_H_1388,scene_C_1386,false,scene_pulse_1390);
scene_hoop_1025(scene_p_1382,scene_TOPY_1043,scene_RC_1041,scene_H_1388,scene_C_1386,false,scene_pulse_1390);
{const $items7023=scene_BARS_1077;for(let $i7024:i32=0;$i7024<$items7023.length;$i7024++){let scene_b_1392:Record1221=$items7023[$i7024];if((scene_b_1392.v_z < f64(0.0)))scene_barDraw_1023(scene_p_1382,scene_b_1392,scene_C_1386,scene_H_1388,scene_pulse_1390,true);}}
{const $items7025=scene_RINGS_1107;for(let $i7026:i32=0;$i7026<$items7025.length;$i7026++){let scene_rg_1394:Record1338=$items7025[$i7026];scene_ring_1029(scene_p_1382,scene_t_1383,scene_rg_1394,scene_C_1386,false,scene_pulse_1390);}}}
function scene_draw_1033(scene_p_1400:Writer=changetype<Writer>(0),scene_t_1401:f64=NaN,scene_o_1402:Record1120=changetype<Record1120>(0)):void{const $bind7027:Record5123|null=scene_setup_1019(scene_o_1402);let scene_C_1405:Array<f64>=$bind7027!.v_C;let scene_arcs_1407:Array<Record4959>=$bind7027!.v_arcs;let scene_g_1409:shared_Class867=$bind7027!.v_g;scene_H_1411=fit(scene_o_1402.v_metal,6.0);let scene_pulse_1413:f64=scene_pulseAt_1060(scene_t_1401);let scene_R_1415:f64=(f64(scene_R0_1039) * f64(((f64(1.0) + f64((f64(0.14) * f64(scene_pulse_1413)))))));
scene_plinth_1021(scene_p_1400,scene_C_1405,scene_H_1411,scene_t_1401,scene_pulse_1413);
scene_core_1027(scene_p_1400,scene_t_1401,scene_C_1405,scene_R_1415,scene_pulse_1413,scene_o_1402.v_seed);
{const $items7028=scene_RINGS_1107;for(let $i7029:i32=0;$i7029<$items7028.length;$i7029++){let scene_rg_1417:Record1338=$items7028[$i7029];scene_ring_1029(scene_p_1400,scene_t_1401,scene_rg_1417,scene_C_1405,true,scene_pulse_1413);}}
{const $items7030=scene_BARS_1077;for(let $i7031:i32=0;$i7031<$items7030.length;$i7031++){let scene_b_1419:Record1221=$items7030[$i7031];if((scene_b_1419.v_z >= f64(0.0)))scene_barDraw_1023(scene_p_1400,scene_b_1419,scene_C_1405,scene_H_1411,scene_pulse_1413,false);}}
scene_hoop_1025(scene_p_1400,scene_BOTY_1045,scene_RC_1041,scene_H_1411,scene_C_1405,true,scene_pulse_1413);
scene_hoop_1025(scene_p_1400,scene_TOPY_1043,scene_RC_1041,scene_H_1411,scene_C_1405,true,scene_pulse_1413);
scene_p_1400.shade(-(15.0),(f64(scene_TOPY_1043) - f64(7.0)),15.0,scene_TOPY_1043,scene_fn1425);
scene_p_1400.px(0.0,(f64(scene_TOPY_1043) - f64(7.0)),((scene_pulse_1413 > f64(0.4))?WHITE:$get7032(scene_C_1405,5.0)));
scene_p_1400.glow(0.0,(f64(scene_TOPY_1043) - f64(7.0)),5.0,$get7033(scene_C_1405,4.0),(f64(0.4) + f64((f64(0.4) * f64(scene_pulse_1413)))));
let scene_s_1434:f64=(f64(Math.floor((f64(scene_t_1401) / f64(scene_SLOT_1047)))) % f64(scene_NS_1049));let scene_k_1436:f64=(f64(1.0) - f64((f64(((f64(scene_t_1401) - f64((f64(Math.floor((f64(scene_t_1401) / f64(scene_SLOT_1047)))) * f64(scene_SLOT_1047)))))) / f64(scene_SLOT_1047))));
{const $items7034=scene_arcs_1407;for(let $i7035:i32=0;$i7035<$items7034.length;$i7035++){let scene_a_1438:Record4959=$items7034[$i7035];{if((scene_a_1438.v_s != scene_s_1434))continue;
shared_strokeArc_838(scene_p_1400,scene_a_1438.v_path,[$get7036(scene_C_1405,2.0),$get7037(scene_C_1405,5.0),$get7038(scene_C_1405,4.0)],scene_k_1436);
{const $items7039=scene_a_1438.v_fk;for(let $i7040:i32=0;$i7040<$items7039.length;$i7040++){let scene_f_1440:Array<Array<f64>|null>=$items7039[$i7040];shared_strokeArc_838(scene_p_1400,scene_f_1440,[$get7041(scene_C_1405,2.0),$get7042(scene_C_1405,5.0),$get7043(scene_C_1405,4.0)],scene_k_1436,0.6);}}
const $bind7045:Array<f64>|null=$get7044(scene_a_1438.v_path,(f64(scene_a_1438.v_path.length) - f64(1.0)));let scene_ex_1443:f64=$bind7045![0];let scene_ey_1445:f64=$bind7045![1];
scene_p_1400.glow(scene_ex_1443,scene_ey_1445,8.0,$get7046(scene_C_1405,5.0),(f64(0.6) * f64(scene_k_1436)));}}}
{const $items7047=scene_BEATS_1051;for(let $i7048:i32=0;$i7048<$items7047.length;$i7048++){const $bind7049:Array<f64>=$items7047[$i7048];let scene_b_1448:f64=$bind7049[0];let scene_strong_1450:f64=$bind7049[2];{let scene_a_1452:f64=shared_since_965(scene_t_1401,scene_b_1448,scene_D_1035);
if(($logical7050=!(truth(scene_strong_1450)),$logical7050?true:(scene_a_1452 > f64(0.45))))continue;
let scene_q_1454:f64=(f64(scene_a_1452) / f64(0.45));let scene_r_1456:f64=(f64(scene_R0_1039) + f64((f64(34.0) * f64(ease_outCubic(scene_q_1454)))));
scene_p_1400.ring(0.0,scene_CY_1037,scene_r_1456,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_q_1454)))))),((scene_q_1454 < f64(0.25))?WHITE:((scene_q_1454 < f64(0.5))?$get7051(scene_C_1405,6.0):$get7052(scene_C_1405,5.0))),(f64(1.1) - f64(scene_q_1454)));
scene_p_1400.glowRing(0.0,scene_CY_1037,scene_r_1456,6.0,$get7053(scene_C_1405,4.0),(f64(0.35) * f64(((f64(1.0) - f64(scene_q_1454))))));}}}
scene_g_1409.at(scene_t_1401).draw();
scene_p_1400.glow(0.0,scene_CY_1037,46.0,$get7054(scene_C_1405,4.0),(f64(0.2) + f64((f64(0.3) * f64(scene_pulse_1413)))));
scene_p_1400.glow(0.0,scene_CY_1037,9.0,WHITE,(f64(0.35) + f64((f64(0.4) * f64(scene_pulse_1413)))));}
function scene_fn1425(scene_x_1426:f64=NaN,scene_y_1427:f64=NaN,scene_out_1428:PaintValue=changetype<PaintValue>(0)):f64{let scene_d_1430:f64=(f64(pow(((f64(scene_x_1426) / f64(14.5))),2.0)) + f64(pow(((f64(((f64(scene_y_1427) - f64(scene_TOPY_1043)))) / f64(6.5))),2.0)));
if((scene_d_1430 > f64(1.0)))return NaN;
let scene_l_1432:f64=(f64((f64(-(scene_x_1426)) * f64(0.05))) - f64((f64(((f64(scene_y_1427) - f64(scene_TOPY_1043)))) * f64(0.12))));
(scene_out_1428.c = ((scene_d_1430 > f64(0.8))?$get7055(scene_H_1411,0.0):((scene_l_1432 > f64(0.55))?$get7056(scene_H_1411,5.0):((scene_l_1432 > f64(0.3))?$get7057(scene_H_1411,4.0):$get7058(scene_H_1411,3.0)))));
return NaN;}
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
let support_PF_615:Record2024=$object7059(1.0,2.0,4.0);
let support_B_617:Record2036=$object7060(0.0,1.0,2.0);
let shared_SOFT_840:Set<f64>=$setfrom7061([4.0,5.0,8.0]);
let shared_STEP_842:f64=(f64(1.0) / f64(240.0));
let shared_since_965:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn971;
let scene_D_1035:f64=2.4;let scene_CY_1037:f64=-(36.0);let scene_R0_1039:f64=11.0;let scene_RC_1041:f64=24.0;let scene_TOPY_1043:f64=-(64.0);let scene_BOTY_1045:f64=-(9.0);let scene_SLOT_1047:f64=0.1;let scene_NS_1049:f64=round((f64(scene_D_1035) / f64(scene_SLOT_1047)));
let scene_BEATS_1051:Array<Array<f64>>=[[0.05,1.0,true],[0.25,0.5,false],[1.25,1.0,true],[1.45,0.5,false]];
let scene_env_1053:((a0:f64)=>f64)=scene_fn1057;
let scene_pulseAt_1060:((a0:f64)=>f64)=scene_fn1064;
let scene_BARS_1077:Array<Record1221>=$from7064(6.0,scene_fn1082);
let scene_RINGS_1107:Array<Record1338>=[$object7065(17.0,1.15,scene_fn1111),$object7066(19.0,-(0.9),scene_fn1116)];
let scene_cache_1119:Map<string,Record5123|null>=new Map<string,Record5123|null>();
function $array6874(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6875():Record473{const r=new Record473();return r;}
function $get6877(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6878(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6880(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6884(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push6885(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6886():Record514{const r=new Record514();return r;}
function $get6888(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6890(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object6892(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6895(a0:f64):Record1947{const r=new Record1947();r.v_length=a0;return r;}
function $from6897(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6899(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6900(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6901(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6903(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6904(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6905(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6906(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6907(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6908():Record2867{const r=new Record2867();return r;}
function $array6909(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6916(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6918(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6930(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6932(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $reduce6935(a:Array<Array<f64>>,cb:((a0:f64,a1:Array<f64>,a2:f64,a3:Array<Array<f64>>)=>f64),v:f64):f64{for(let i:i32=0;i<a!.length;i++)v=cb(v,a![i],f64(i),a);return v;}
function $object6937(a0:f64,a1:f64):Record1221{const r=new Record1221();r.v_x=a0;r.v_z=a1;return r;}
function $get6941(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6942(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6943(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6944(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6940(a0:((a0:f64)=>f64),a1:Array<f64>,a2:f64,a3:Array<f64>|null):Record4794{const r=new Record4794();r.v_ground=a0;r.v_sparks=a1;r.v_haze=a2;r.v_box=a3;return r;}
function $array6945(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>bool)):bool{for(let i:i32=0;i<a.length;i++)if((cb(a[i],f64(i),a)))return true;return false;}
function $array6947(a:Array<Record1221>,cb:((a0:Record1221,a1:f64,a2:Array<Record1221>)=>bool)):Array<Record1221>{const out=new Array<Record1221>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array6948(a:Array<Record1221>,cb:((a0:Record1221,a1:f64,a2:Array<Record1221>)=>bool)):Array<Record1221>{const out=new Array<Record1221>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array6949(a:Array<Record1221>,cb:((a0:Record1221,a1:f64,a2:Array<Record1221>)=>bool)):Array<Record1221>{const out=new Array<Record1221>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $object6950(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6952(a0:f64,a1:f64,a2:f64):Record514{const r=new Record514();r.v_count=a0;r.v_len=a1;r.v_jag=a2;return r;}
function $object6951(a0:f64,a1:Array<Array<f64>|null>,a2:Array<Array<Array<f64>|null>>):Record4959{const r=new Record4959();r.v_s=a0;r.v_path=a1;r.v_fk=a2;return r;}
function $get6957(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6958(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6959(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6960(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6961(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6962(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6963(a0:Array<f64>,a1:Array<Record4959>,a2:shared_Class867):Record5123|null{const r=new Record5123();r.v_C=a0;r.v_arcs=a1;r.v_g=a2;return r;}
function $get6967(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6968(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6969(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6970(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6974(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6975(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6976(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6977(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6979(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6980(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6981(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6982(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6983(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6984(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6985(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6986(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6987(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6988(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6989(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6990(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6991(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6992(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6993(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6994(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6996(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6997(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6998(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $get6999(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7001(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7002(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7003(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7005(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7006(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7007(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7008(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7009(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7010(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7011(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7012(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7013(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7014(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7015(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7017(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7019(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7020(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7022(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7032(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7033(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7036(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7037(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7038(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7041(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7042(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7043(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7044(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7046(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7051(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7052(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7053(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7054(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7055(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7056(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7057(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7058(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7059(a0:f64,a1:f64,a2:f64):Record2024{const r=new Record2024();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object7060(a0:f64,a1:f64,a2:f64):Record2036{const r=new Record2036();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $setfrom7061(a:Array<f64>):Set<f64>{const r=new Set<f64>();for(let i:i32=0;i<a!.length;i++)r.add(a![i]);return r;}
function $object7062(a0:f64):Record4622{const r=new Record4622();r.v_length=a0;return r;}
function $from7064(n:f64,cb:((a0:f64,a1:f64)=>Record1221)):Array<Record1221>{const out=new Array<Record1221>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object7065(a0:f64,a1:f64,a2:((a0:f64)=>f64)):Record1338{const r=new Record1338();r.v_r=a0;r.v_tilt=a1;r.v_spin=a2;return r;}
function $object7066(a0:f64,a1:f64,a2:((a0:f64)=>f64)):Record1338{const r=new Record1338();r.v_r=a0;r.v_tilt=a1;r.v_spin=a2;return r;}
function $object7067(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64):Record917{const r=new Record917();r.v_born=a0;r.v_k=a1;r.v_x=a2;r.v_y=a3;r.v_vx=a4;r.v_vy=a5;r.v_life=a6;r.v_col=a7;r.v_size=a8;r.v_flag=a9;r.v_seed=a10;return r;}
function $object7069(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Particle|null{const r=new Particle();r.k=i32(a0);r.x=a1;r.y=a2;r.vx=a3;r.vy=a4;r.life=a5;r.max=a6;r.col=colorBits(a7);r.size=a8;r.seed=a9;r.delay=a10;r.flag=i32(a11);r.hops=a12;return r;}
function $object7079():Record4794{const r=new Record4794();return r;}
function $object7082(a0:((a0:f64)=>f64),a1:Array<f64>,a2:f64):Record3875{const r=new Record3875();r.v_ground=a0;r.v_sparks=a1;r.v_haze=a2;return r;}
function $object7084(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2081|null,a12:f64,a13:f64):Record2081|null{const r=new Record2081();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get7086(a:Array<Record2081|null>,i:f64):Record2081|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2081>(0);}
function $array7093(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7095(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7096(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7097(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7098(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7099(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7100():Record2046{const r=new Record2046();return r;}

export function drawNative(time:f64):void{const o=new Record1120();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_metal=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29])))];o.v_seed=PARAM[1];scene_drawBack_1031(canvas,time%2.4,o);scene_draw_1033(canvas,time%2.4,o);}
