// Native port of scifi/tractor-beam; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1975{v_length:f64=NaN;}
class Record2895{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1085{v_id:f64=NaN;v_r0:f64=NaN;v_th0:f64=NaN;v_dir:f64=NaN;v_s:f64=NaN;v_a0:f64=NaN;v_va:f64=NaN;v_born:f64=NaN;}
class Record1084{v_size:f64=NaN;v_a:f64=NaN;v_lift:f64=NaN;v_px:f64=NaN;v_py:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_z:f64=NaN;}
class Record1232{v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);v_stone:Array<f64>=changetype<Array<f64>>(0);v_hull:Array<f64>=changetype<Array<f64>>(0);}
class Record5876{v_C:Array<f64>=changetype<Array<f64>>(0);v_S:Array<f64>=changetype<Array<f64>>(0);v_rocks:Array<Record1085>=changetype<Array<Record1085>>(0);v_g:shared_Class867=changetype<shared_Class867>(0);}
class Record5564{v_length:f64=NaN;}
class Record5644{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_box:Array<f64>|null=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class shared_Class867{v_D:f64=NaN;v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_box:Array<f64>|null=changetype<Array<f64>>(0);v_ps:Particles=changetype<Particles>(0);v_specs:Array<Record917>=changetype<Array<Record917>>(0);constructor(shared_period_874:f64=NaN,shared_opts_875:Record5644=$object7481()){(this.v_D = shared_period_874);
(this.v_ground = ($nullish7482=shared_opts_875.v_ground,($nullish7482==null?(shared_fn878):$nullish7482)));
(this.v_box = ($nullish7483=shared_opts_875.v_box,($nullish7483==null?null:$nullish7483)));
(this.v_ps = new Particles(new Rng(1),this.v_ground,shared_opts_875.v_sparks,shared_opts_875.v_haze));
(this.v_specs = []);}
add(shared_born_894:f64=NaN,shared_k_895:f64=NaN,shared_x_896:f64=NaN,shared_y_897:f64=NaN,shared_vx_898:f64=NaN,shared_vy_899:f64=NaN,shared_life_900:f64=NaN,shared_col_901:f64=WHITE,shared_size_902:f64=1.0,shared_flag_903:f64=0.0):void{let shared_n_905:f64=this.v_specs.length;let shared_D_907:f64=this.v_D;
let shared_seed_909:f64=(f64(rand(shared_n_905,41.0)) * f64(100.0));
if((shared_k_895 == 6.0)){let shared_m_911:f64=Math.ceil((f64(((f64(8.0) * f64(shared_D_907)))) / f64(TAU)));let shared_f_913:f64=(f64((f64(((f64(TAU) * f64(shared_m_911)))) / f64(shared_D_907))) - f64(8.0));
if((shared_f_913 < f64(5.0)))(shared_seed_909 = (f64(shared_f_913) + f64((f64(5.0) * f64(Math.floor((f64(rand(shared_n_905,43.0)) * f64(19.0))))))));}
this.v_specs.push($object7469((f64(((f64(((f64(shared_born_894) % f64(shared_D_907)))) + f64(shared_D_907)))) % f64(shared_D_907)),shared_k_895,shared_x_896,shared_y_897,shared_vx_898,shared_vy_899,shared_life_900,(truth(shared_col_901)?hex(shared_col_901):0.0),shared_size_902,shared_flag_903,shared_seed_909));}
get count():f64{return this.v_specs.length;
return NaN;}
state(shared_s_924:Record917=changetype<Record917>(0),shared_age_925:f64=NaN):Particle|null{let shared_q_927:Particle|null=$object7471(shared_s_924.v_k,shared_s_924.v_x,shared_s_924.v_y,shared_s_924.v_vx,shared_s_924.v_vy,shared_s_924.v_life,shared_s_924.v_life,shared_s_924.v_col,shared_s_924.v_size,shared_s_924.v_seed,0.0,shared_s_924.v_flag,0.0);
let shared_a_929:f64=0.0;
while((shared_a_929 < f64((f64(shared_age_925) - f64(1e-9))))){let shared_dt_931:f64=Math.min(shared_STEP_842,(f64(shared_age_925) - f64(shared_a_929)));
shared_move_836(shared_q_927,shared_dt_931,shared_a_929,this.v_ground);
(shared_a_929 += shared_dt_931);
(shared_q_927!.life -= shared_dt_931);
if((shared_q_927!.life <= f64(0.0))){if(($logical7472=(shared_q_927!.k != 9.0),$logical7472?true:!(truth((f64(i32(i64(shared_q_927!.flag))&i32(i64(support_PF_615.v_SMOKES))))))))return null;
let shared_big_933:f64=f64(i32(i64(shared_q_927!.flag))&i32(i64(support_PF_615.v_BIG)));let shared_L_935:f64=(truth(shared_big_933)?(f64(1.3) + f64(rand((f64(shared_s_924.v_seed) * f64(7.0)),1.0))):(f64(0.8) + f64((f64(rand((f64(shared_s_924.v_seed) * f64(7.0)),1.0)) * f64(0.6)))));
((((((((((shared_q_927!.k=i32(8.0)) , (shared_q_927!.vx = (f64(shared_q_927!.vx) * f64(0.6)))) , (shared_q_927!.vy = (f64((f64(shared_q_927!.vy) * f64(0.6))) - f64(6.0)))) , (shared_q_927!.life = shared_L_935)) , (shared_q_927!.max = shared_L_935)) , (shared_q_927!.col=colorBits(0.0))) , (shared_q_927!.size = (f64(shared_q_927!.size) * f64(((truth(shared_big_933)?0.85:0.7)))))) , (shared_q_927!.flag=i32((truth(shared_big_933)?support_PF_615.v_BIG:0.0)))) , shared_q_927));}}
if((this.v_box!=null)){const $bind7473:Array<f64>|null=this.v_box;let shared_x0_938:f64=$bind7473![0];let shared_y0_940:f64=$bind7473![1];let shared_x1_942:f64=$bind7473![2];let shared_y1_944:f64=$bind7473![3];
if(($logical7476=($logical7475=($logical7474=(shared_q_927!.x < f64(shared_x0_938)),$logical7474?true:(shared_q_927!.x > f64(shared_x1_942))),$logical7475?true:(shared_q_927!.y < f64(shared_y0_940))),$logical7476?true:(shared_q_927!.y > f64(shared_y1_944))))return null;}
return shared_q_927;
return changetype<Particle>(0);}
at(shared_t_951:f64=NaN):Particles{let shared_D_953:f64=this.v_D;let shared_list_955:Array<Particle|null>=[];
{const $items7477=this.v_specs;for(let $i7478:i32=0;$i7478<$items7477.length;$i7478++){let shared_s_957:Record917=$items7477[$i7478];{let shared_span_959:f64=(truth(($logical7479=(shared_s_957.v_k == 9.0),$logical7479?f64(i32(i64(shared_s_957.v_flag))&i32(i64(support_PF_615.v_SMOKES))):0.0))?(f64(shared_s_957.v_life) + f64(2.4)):shared_s_957.v_life);
{let shared_age_961:f64=(f64(((f64(((f64(((f64(shared_t_951) - f64(shared_s_957.v_born)))) % f64(shared_D_953)))) + f64(shared_D_953)))) % f64(shared_D_953));for(;(shared_age_961 < f64(shared_span_959));(shared_age_961 += shared_D_953)){let shared_q_963:Particle|null=this.state(shared_s_957,shared_age_961);
if((shared_q_963!=null))shared_list_955.push(shared_q_963);}}}}}
(this.v_ps.list=changetype<Array<Particle>>(shared_list_955));
(this.v_ps.t = shared_t_951);
return this.v_ps;
return changetype<Particles>(0);}}
class support_Class619{v_list:Array<Record2109|null>=changetype<Array<Record2109|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2074=$object7502()){(this.v_list = []);
(this.v_ground = ($nullish7503=support_opts_625.v_ground,($nullish7503==null?(support_fn628):$nullish7503)));}
add(support_b_635:Record2109|null=changetype<Record2109>(0)):void{let support_life_637:f64=($nullish7485=support_b_635!.v_life,(isNaN($nullish7485)?1.0:$nullish7485));
this.v_list.push($object7486(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2109|null=$get7488(this.v_list,support_i_649);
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
if(($logical7490=($logical7489=(support_b_651!.v_g <= f64(0.0)),$logical7489?true:(support_b_651!.v_y < f64(support_floor_653))),$logical7490?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical7491=(support_b_651!.v_bounce > f64(0.0)),$logical7491?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items7492=this.v_list;for(let $i7493:i32=0;$i7493<$items7492.length;$i7493++){let support_b_663:Record2109|null=$items7492[$i7493];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array7495(((($nullish7496=support_b_663!.v_ramp,($nullish7496==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish7496))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get7497(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get7498(support_R_673,(f64(support_n_675) - f64(1.0))):$get7499(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get7500(support_R_673,(f64(support_n_675) - f64(3.0))):$get7501(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2052{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2064{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record917{v_k:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_life:f64=NaN;v_col:f64=NaN;v_size:f64=NaN;v_seed:f64=NaN;v_flag:f64=NaN;v_born:f64=NaN;}
class Record3903{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;v_rng:Rng=changetype<Rng>(0);}
class Record2109{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2074{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical7278:bool=false;
let $logical7287:f64=NaN;
let $logical7288:f64=NaN;
let $logical7307:bool=false;
let $nullish7315:f64=NaN;
let $nullish7316:f64=NaN;
let $logical7317:bool=false;
let $logical7318:bool=false;
let $logical7319:bool=false;
let $logical7320:bool=false;
let $logical7322:bool=false;
let $logical7324:bool=false;
let $logical7325:bool=false;
let $logical7326:bool=false;
let $logical7327:bool=false;
let $logical7328:bool=false;
let $logical7329:bool=false;
let $logical7330:bool=false;
let $logical7332:bool=false;
let $logical7339:bool=false;
let $logical7342:bool=false;
let $logical7349:bool=false;
let $logical7358:bool=false;
let $logical7363:bool=false;
let $logical7370:bool=false;
let $logical7371:bool=false;
let $logical7374:bool=false;
let $logical7411:bool=false;
let $logical7416:f64=NaN;
let $logical7417:f64=NaN;
let $logical7432:bool=false;
let $logical7472:bool=false;
let $logical7474:bool=false;
let $logical7475:bool=false;
let $logical7476:bool=false;
let $logical7479:bool=false;
let $nullish7482:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $nullish7483:Array<f64>|null=changetype<Array<f64>>(0);
let $nullish7485:f64=NaN;
let $logical7489:bool=false;
let $logical7490:bool=false;
let $logical7491:bool=false;
let $nullish7494:Array<f64>=changetype<Array<f64>>(0);
let $nullish7496:Array<f64>=changetype<Array<f64>>(0);
let $nullish7503:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_c_1444:f64=NaN;
let scene_z_1437:f64=NaN;
let scene_mote_1430:bool=false;
let scene_S_1314:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1312:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1307:Writer=changetype<Writer>(0);
let scene_rn_1244:Rng=changetype<Rng>(0);
let scene_o_1236:Record1232=changetype<Record1232>(0);
let scene_y_1167:f64=NaN;
let scene_H_1164:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1163:Array<f64>=changetype<Array<f64>>(0);
let scene_rad_1109:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_lit_1107:f64=NaN;
let scene_sa_1105:f64=NaN;
let scene_ca_1103:f64=NaN;
let scene_R_1101:f64=NaN;
let scene_n_1099:f64=NaN;
let scene_back_1097:bool=false;
let scene_C_1096:Array<f64>=changetype<Array<f64>>(0);
let scene_S_1095:Array<f64>=changetype<Array<f64>>(0);
let scene_r_1094:Record1085=changetype<Record1085>(0);
let scene_q_1093:Record1084=changetype<Record1084>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical7278=(numbers_t_415 <= f64(numbers_t0_416)),$logical7278?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array7279((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object7280()):Array<Array<f64>|null>{const $bind7281:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind7281.v_jag)?0.22:$bind7281.v_jag);let shape_depth_485:f64=(isNaN($bind7281.v_depth)?5.0:$bind7281.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get7282(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind7284:Array<f64>|null=$get7283(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind7284![0];let shape_ay_498:f64=$bind7284![1];const $bind7286:Array<f64>|null=$get7285(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind7286![0];let shape_by_503:f64=$bind7286![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push7290(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical7287=shape_L_509,truth($logical7287)?$logical7287:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical7288=shape_L_509,truth($logical7288)?$logical7288:1.0)))))) * f64(shape_off_511))))],$get7289(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object7291()):Array<Array<Array<f64>|null>>{const $bind7292:Record514=$arg2;let shape_count_521:f64=(isNaN($bind7292.v_count)?3.0:$bind7292.v_count);let shape_len_523:f64=(isNaN($bind7292.v_len)?20.0:$bind7292.v_len);let shape_jag_525:f64=(isNaN($bind7292.v_jag)?0.3:$bind7292.v_jag);let shape_spread_527:f64=(isNaN($bind7292.v_spread)?0.9:$bind7292.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind7294:Array<f64>|null=$get7293(shape_path_519,shape_i_533);let shape_x_536:f64=$bind7294![0];let shape_y_538:f64=$bind7294![1];const $bind7296:Array<f64>|null=$get7295(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind7296![0];let shape_py_543:f64=$bind7296![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object7297(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from7302(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array7304((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get7305(support_R_707,(f64(support_n_709) - f64(2.0))):$get7306(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical7307=(support_r_739 <= f64(0.0)),$logical7307?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array7308((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get7309(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get7310(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get7311(support_R_750,(f64(support_n_752) - f64(3.0))):$get7312(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2895=$object7313()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array7314((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish7315=support_opts_786.v_a,(isNaN($nullish7315)?1.0:$nullish7315));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish7316=support_opts_786.v_glint,(isNaN($nullish7316)?-(1.0):$nullish7316));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical7320=($logical7318=($logical7317=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical7317?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical7318?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical7320?true:(($logical7319=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical7319?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get7321(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical7322=(support_glint_805 >= f64(0.0)),$logical7322?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get7323(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical7325=($logical7324=(support_u_816 >= f64(0.0)),$logical7324?(support_u_816 <= f64(1.0)):false),$logical7325?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_move_836(shared_q_850:Particle|null=changetype<Particle>(0),shared_dt_851:f64=NaN,shared_age_852:f64=NaN,shared_ground_853:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0)):void{switch(i32(shared_q_850!.k)){case i32(9.0):(shared_q_850!.vy -= (f64(95.0) * f64(shared_dt_851)));(shared_q_850!.vx += (f64((f64(sin((f64((f64(shared_age_852) * f64(17.0))) + f64(shared_q_850!.seed)))) * f64(30.0))) * f64(shared_dt_851)));(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(5.0))) * f64(shared_dt_851)));(shared_q_850!.vy -= (f64((f64(shared_q_850!.vy) * f64(3.2))) * f64(shared_dt_851)));break;case i32(11.0):{(shared_q_850!.vy += (f64(support_GRAVITY_613) * f64(shared_dt_851)));
(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(0.8))) * f64(shared_dt_851)));
let shared_g_855:f64=shared_ground_853(shared_q_850!.x);let shared_ny_857:f64=(f64(shared_q_850!.y) + f64((f64(shared_q_850!.vy) * f64(shared_dt_851))));
(shared_q_850!.x += (f64(shared_q_850!.vx) * f64(shared_dt_851)));
if(($logical7327=($logical7326=(shared_q_850!.vy > f64(0.0)),$logical7326?(shared_q_850!.y <= f64(shared_g_855)):false),$logical7327?(shared_ny_857 >= f64(shared_g_855)):false)){(shared_q_850!.y = (f64(shared_g_855) - f64(0.25)));
if(($logical7328=(shared_q_850!.vy > f64(130.0)),$logical7328?(rand((f64(shared_q_850!.seed) * f64(1000.0)),shared_q_850!.hops++) < f64(0.4)):false))(((shared_q_850!.vy = (f64(-(shared_q_850!.vy)) * f64(0.25)))) , ((shared_q_850!.vx = (f64(shared_q_850!.vx) * f64(0.5)))));else (((shared_q_850!.vx = (shared_q_850!.vy = 0.0))) , ((shared_q_850!.life = Math.min(shared_q_850!.life,0.5))));}else (shared_q_850!.y = shared_ny_857);
return;}case i32(0.0):{(shared_q_850!.vy += (f64((f64(support_GRAVITY_613) * f64(0.45))) * f64(shared_dt_851)));
(shared_q_850!.vx -= (f64((f64(shared_q_850!.vx) * f64(2.2))) * f64(shared_dt_851)));
(shared_q_850!.vy -= (f64((f64(shared_q_850!.vy) * f64(2.2))) * f64(shared_dt_851)));
let shared_g_859:f64=shared_ground_853(shared_q_850!.x);let shared_ny_861:f64=(f64(shared_q_850!.y) + f64((f64(shared_q_850!.vy) * f64(shared_dt_851))));
(shared_q_850!.x += (f64(shared_q_850!.vx) * f64(shared_dt_851)));
if(($logical7330=($logical7329=(shared_q_850!.vy > f64(0.0)),$logical7329?(shared_q_850!.y <= f64(shared_g_859)):false),$logical7330?(shared_ny_861 >= f64(shared_g_859)):false))((((shared_q_850!.vy = (f64(-(shared_q_850!.vy)) * f64(0.45)))) , ((shared_q_850!.vx *= 0.7))) , ((shared_q_850!.y = (f64(shared_g_859) - f64(0.25)))));else (shared_q_850!.y = shared_ny_861);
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
if(($logical7332=(shared_a_985 < f64(0.0)),$logical7332?true:(shared_a_985 >= f64(shared_life_983))))return;
let shared_q_987:f64=(f64(1.0) - f64((f64(shared_a_985) / f64(shared_life_983))));
shared_p_975.glow(shared_x_978,shared_y_979,(f64(shared_r_980) * f64(((f64(0.55) + f64((f64(0.45) * f64(shared_q_987))))))),shared_c_981,(f64((f64(shared_k_982) * f64(shared_q_987))) * f64(shared_q_987)));}
function shared_fn995(shared_t_996:f64=NaN,shared_t0_997:f64=NaN,shared_D_998:f64=NaN):f64{return (f64(((f64(((f64(((f64(shared_t_996) - f64(shared_t0_997)))) % f64(shared_D_998)))) + f64(shared_D_998)))) % f64(shared_D_998));
return NaN;}
function scene_fn1028(scene_y_1029:f64=NaN):f64{return lerp(scene_BOTW_1022,scene_TOPW_1020,clamp((f64(scene_y_1029) / f64(scene_LENS_1018))));
return NaN;}
function scene_haul_1000(scene_r0_1038:f64=NaN,scene_th0_1039:f64=NaN,scene_dir_1040:f64=NaN,scene_turns_1041:f64=NaN,scene_k_1042:f64=NaN):Array<f64>{let scene_s_1044:f64=pow(clamp(scene_k_1042),1.8);let scene_y_1046:f64=lerp(-(2.0),(f64(scene_LENS_1018) + f64(5.0)),scene_s_1044);let scene_th_1048:f64=(f64(scene_th0_1039) + f64((f64((f64((f64(scene_dir_1040) * f64(TAU))) * f64(scene_turns_1041))) * f64(scene_s_1044))));let scene_rr_1050:f64=(f64((f64(scene_r0_1038) * f64(((f64(scene_half_1024(scene_y_1046)) / f64(scene_BOTW_1022)))))) * f64(((f64(1.0) - f64((f64(0.5) * f64(scene_s_1044)))))));
return [(f64(cos(scene_th_1048)) * f64(scene_rr_1050)),scene_y_1046,sin(scene_th_1048)];
return changetype<Array<f64>>(0);}
function scene_rockAt_1002(scene_r_1064:Record1085=changetype<Record1085>(0),scene_age_1065:f64=NaN):Record1084{let scene_lift_1067:f64=clamp((f64(((f64((f64(scene_age_1065) - f64(scene_POP_1052))) - f64(scene_HOVER_1054)))) / f64(scene_RISE_1056)));
if((scene_lift_1067 > f64(0.0))){const $bind7333:Array<f64>=scene_haul_1000(scene_r_1064.v_r0,scene_r_1064.v_th0,scene_r_1064.v_dir,1.3,scene_lift_1067);let scene_x_1070:f64=$bind7333[0];let scene_y_1072:f64=$bind7333[1];let scene_z_1074:f64=$bind7333[2];const $bind7334:Array<f64>=scene_haul_1000(scene_r_1064.v_r0,scene_r_1064.v_th0,scene_r_1064.v_dir,1.3,(f64(scene_lift_1067) - f64(0.07)));let scene_x1_1077:f64=$bind7334[0];let scene_y1_1079:f64=$bind7334[1];
return $object7335(scene_x_1070,scene_y_1072,scene_z_1074,scene_x1_1077,scene_y1_1079,(f64(scene_r_1064.v_s) * f64(((f64(1.0) - f64((f64(0.6) * f64(pow(scene_lift_1067,2.5)))))))),(f64(scene_r_1064.v_a0) + f64((f64((f64(scene_r_1064.v_va) * f64(scene_age_1065))) * f64(((f64(0.3) + f64((f64(scene_lift_1067) * f64(2.0))))))))),scene_lift_1067);}
let scene_y_1081:f64=((scene_age_1065 < f64(scene_POP_1052))?lerp(3.0,-(2.0),(f64(scene_age_1065) / f64(scene_POP_1052))):(f64(-(2.0)) - f64((f64(2.0) * f64(smooth(0.0,scene_HOVER_1054,(f64(scene_age_1065) - f64(scene_POP_1052))))))));let scene_wob_1083:f64=((scene_age_1065 > f64(scene_POP_1052))?(f64(sin((f64((f64(scene_age_1065) * f64(55.0))) + f64((f64(scene_r_1064.v_th0) * f64(9.0)))))) * f64(0.7)):0.0);
return $object7336((f64((f64(cos(scene_r_1064.v_th0)) * f64(scene_r_1064.v_r0))) + f64(scene_wob_1083)),scene_y_1081,1.0,scene_r_1064.v_s,(f64(scene_r_1064.v_a0) + f64((f64((f64(scene_r_1064.v_va) * f64(scene_age_1065))) * f64(0.3)))),0.0);
return changetype<Record1084>(0);}
function scene_rock_1004(scene_p_1092:Writer=changetype<Writer>(0),$arg1:Record1084=changetype<Record1084>(0),$arg2:Record1085=changetype<Record1085>(0),$arg3:Array<f64>=changetype<Array<f64>>(0),$arg4:Array<f64>=changetype<Array<f64>>(0),$arg5:bool=false):void{scene_q_1093=$arg1;scene_r_1094=$arg2;scene_S_1095=$arg3;scene_C_1096=$arg4;scene_back_1097=$arg5;scene_n_1099=6.0;scene_R_1101=Math.max(0.9,scene_q_1093.v_size);scene_ca_1103=cos(scene_q_1093.v_a);scene_sa_1105=sin(scene_q_1093.v_a);scene_lit_1107=mix($get7337(scene_S_1095,4.0),$get7338(scene_C_1096,6.0),(f64(0.3) + f64((f64(0.6) * f64(scene_q_1093.v_lift)))));
scene_rad_1109=scene_fn1113;
if(($logical7339=(scene_q_1093.v_lift > f64(0.15)),$logical7339?!(scene_back_1097):false)){scene_p_1092.lineBoth(scene_q_1093.v_px,scene_q_1093.v_py,scene_q_1093.v_x,scene_q_1093.v_y,scene_fn1124,scene_fn1129);
{let scene_i_1132:f64=1.0;for(;(scene_i_1132 <= f64(3.0));scene_i_1132++)scene_p_1092.disc(lerp(scene_q_1093.v_x,scene_q_1093.v_px,(f64(scene_i_1132) / f64(3.0))),(f64(lerp(scene_q_1093.v_y,scene_q_1093.v_py,(f64(scene_i_1132) / f64(3.0)))) + f64(1.0)),(f64(scene_R_1101) * f64(((f64(0.5) + f64((f64(0.25) * f64(scene_i_1132))))))),mix($get7340(scene_S_1095,3.0),$get7341(scene_C_1096,5.0),0.4),(f64((f64(0.22) * f64(((f64(1.0) - f64((f64(scene_i_1132) / f64(4.0)))))))) * f64(scene_q_1093.v_lift)));}}
scene_p_1092.shade((f64((f64(scene_q_1093.v_x) - f64(scene_R_1101))) - f64(2.0)),(f64((f64(scene_q_1093.v_y) - f64(scene_R_1101))) - f64(2.0)),(f64((f64(scene_q_1093.v_x) + f64(scene_R_1101))) + f64(2.0)),(f64((f64(scene_q_1093.v_y) + f64(scene_R_1101))) + f64(2.0)),scene_fn1138);
if(($logical7342=!(scene_back_1097),$logical7342?(scene_q_1093.v_lift > f64(0.0)):false))scene_p_1092.glow(scene_q_1093.v_x,(f64(scene_q_1093.v_y) - f64(scene_R_1101)),(f64(5.0) + f64(scene_R_1101)),$get7343(scene_C_1096,5.0),(f64(0.25) * f64(scene_q_1093.v_lift)));}
function scene_fn1113(scene_ang_1114:f64=NaN):f64{let scene_f_1116:f64=(f64(((f64(((f64(((f64(((f64(scene_ang_1114) / f64(TAU)))) * f64(scene_n_1099)))) % f64(scene_n_1099)))) + f64(scene_n_1099)))) % f64(scene_n_1099));let scene_i_1118:f64=Math.floor(scene_f_1116);let scene_k_1120:f64=(f64(scene_f_1116) - f64(scene_i_1118));
return (f64(scene_R_1101) * f64(((f64(0.75) + f64((f64(0.35) * f64(lerp(rand(scene_r_1094.v_id,scene_i_1118),rand(scene_r_1094.v_id,(f64(((f64(scene_i_1118) + f64(1.0)))) % f64(scene_n_1099))),scene_k_1120))))))));
return NaN;}
function scene_fn1124(scene_u_1125:f64=NaN):f64{return (((scene_u_1125 > f64(0.6))?$get7344(scene_C_1096,5.0):$get7345(scene_C_1096,3.0)));
return NaN;}
function scene_fn1129(scene_u_1130:f64=NaN):f64{return (f64(0.7) * f64(scene_u_1130));
return NaN;}
function scene_fn1138(scene_x_1139:f64=NaN,scene_y_1140:f64=NaN,scene_out_1141:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1143:f64=(f64(scene_x_1139) - f64(scene_q_1093.v_x));let scene_dy_1145:f64=(f64(scene_y_1140) - f64(scene_q_1093.v_y));let scene_u_1147:f64=(f64((f64(scene_dx_1143) * f64(scene_ca_1103))) + f64((f64(scene_dy_1145) * f64(scene_sa_1105))));let scene_v_1149:f64=(f64((f64(-(scene_dx_1143)) * f64(scene_sa_1105))) + f64((f64(scene_dy_1145) * f64(scene_ca_1103))));let scene_d_1151:f64=hypot(scene_u_1147,scene_v_1149);let scene_e_1153:f64=scene_rad_1109(atan2(scene_v_1149,scene_u_1147));
if((scene_d_1151 > f64((f64(scene_e_1153) + f64(0.8)))))return NaN;
(scene_out_1141.c = ((scene_d_1151 > f64(scene_e_1153))?$get7346(scene_S_1095,0.0):(scene_back_1097?(((scene_dy_1145 < f64((f64(-(0.3)) * f64(scene_R_1101))))?$get7347(scene_S_1095,3.0):$get7348(scene_S_1095,1.0))):((scene_dy_1145 < f64((f64(-(0.45)) * f64(scene_R_1101))))?((($logical7349=(scene_q_1093.v_lift > f64(0.35)),$logical7349?(scene_d_1151 > f64((f64(scene_e_1153) - f64(1.0)))):false)?$get7350(scene_C_1096,6.0):scene_lit_1107)):((scene_dy_1145 < f64((f64(-(0.1)) * f64(scene_R_1101))))?(((scene_dx_1143 < f64(0.0))?$get7351(scene_S_1095,4.0):$get7352(scene_S_1095,3.0))):((scene_dy_1145 > f64((f64(0.35) * f64(scene_R_1101))))?$get7353(scene_S_1095,1.0):$get7354(scene_S_1095,2.0)))))));
return NaN;}
function scene_pod_1006(scene_p_1161:Writer=changetype<Writer>(0),scene_t_1162:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:Array<f64>=changetype<Array<f64>>(0),scene_y0_1165:f64=NaN):void{scene_C_1163=$arg2;scene_H_1164=$arg3;scene_y_1167=round(scene_y0_1165);
scene_p_1161.shade(-(21.0),(f64(scene_y_1167) - f64(12.0)),21.0,(f64(scene_y_1167) + f64(6.0)),scene_fn1173);
{let scene_i_1198:f64=0.0;for(;(scene_i_1198 < f64(6.0));scene_i_1198++){let scene_lx_1200:f64=(f64(-(15.0)) + f64((f64(scene_i_1198) * f64(6.0))));let scene_k_1202:f64=(f64(0.5) + f64((f64(0.5) * f64(cos((f64(TAU) * f64(((f64((f64(4.0) * f64(((f64(scene_t_1162) / f64(scene_D_1016)))))) - f64((f64(scene_i_1198) / f64(6.0))))))))))));
scene_p_1161.px(scene_lx_1200,(f64(scene_y_1167) + f64(1.0)),((scene_k_1202 > f64(0.7))?WHITE:((scene_k_1202 > f64(0.35))?$get7355(scene_C_1163,5.0):$get7356(scene_C_1163,2.0))));
if((scene_k_1202 > f64(0.5)))scene_p_1161.glow(scene_lx_1200,(f64(scene_y_1167) + f64(1.0)),5.0,$get7357(scene_C_1163,5.0),(f64(0.35) * f64(scene_k_1202)));}}
scene_p_1161.ellipseColor(0.0,(f64(scene_y_1167) + f64(5.5)),7.5,2.2,scene_fn1206);}
function scene_fn1173(scene_x_1174:f64=NaN,scene_yy_1175:f64=NaN,scene_out_1176:PaintValue=changetype<PaintValue>(0)):f64{let scene_dy_1178:f64=(f64(scene_yy_1175) - f64(scene_y_1167));
let scene_cx_1180:f64=(f64(scene_x_1174) / f64(8.5));let scene_cy_1182:f64=(f64(((f64(scene_dy_1178) + f64(5.0)))) / f64(6.0));
if(($logical7358=(scene_cy_1182 < f64(0.0)),$logical7358?((f64((f64(scene_cx_1180) * f64(scene_cx_1180))) + f64((f64(scene_cy_1182) * f64(scene_cy_1182)))) <= f64(1.0)):false)){let scene_d_1184:f64=(f64((f64(scene_cx_1180) * f64(scene_cx_1180))) + f64((f64(scene_cy_1182) * f64(scene_cy_1182))));let scene_l_1186:f64=(f64((f64(-(scene_cx_1180)) * f64(0.6))) - f64((f64(scene_cy_1182) * f64(0.8))));
(scene_out_1176.c = ((scene_d_1184 > f64(0.8))?$get7359(scene_H_1164,0.0):((scene_l_1186 > f64(0.85))?WHITE:((scene_l_1186 > f64(0.6))?$get7360(scene_C_1163,6.0):((scene_l_1186 > f64(0.2))?$get7361(scene_C_1163,4.0):$get7362(scene_C_1163,3.0))))));
return NaN;}
let scene_hx_1188:f64=(f64(scene_x_1174) / f64(20.0));let scene_hy_1190:f64=(f64(((f64(scene_dy_1178) + f64(0.5)))) / f64(4.5));
if(($logical7363=(scene_dy_1178 <= f64(0.0)),$logical7363?((f64((f64(scene_hx_1188) * f64(scene_hx_1188))) + f64((f64(scene_hy_1190) * f64(scene_hy_1190)))) <= f64(1.0)):false)){let scene_d_1192:f64=(f64((f64(scene_hx_1188) * f64(scene_hx_1188))) + f64((f64(scene_hy_1190) * f64(scene_hy_1190))));let scene_l_1194:f64=(f64((f64(-(scene_hx_1188)) * f64(0.55))) - f64((f64(scene_hy_1190) * f64(0.7))));
(scene_out_1176.c = ((scene_d_1192 > f64(0.88))?$get7364(scene_H_1164,0.0):((scene_dy_1178 == -(2.0))?$get7365(scene_H_1164,1.0):((scene_l_1194 > f64(0.55))?$get7366(scene_H_1164,5.0):((scene_l_1194 > f64(0.25))?$get7367(scene_H_1164,4.0):((scene_l_1194 > f64(-(0.1)))?$get7368(scene_H_1164,3.0):$get7369(scene_H_1164,2.0)))))));
return NaN;}
let scene_w_1196:f64=(f64(19.5) - f64((f64(scene_dy_1178) * f64(2.4))));
if(($logical7371=($logical7370=(scene_dy_1178 > f64(0.0)),$logical7370?(scene_dy_1178 <= f64(5.0)):false),$logical7371?(Math.abs(scene_x_1174) <= f64(scene_w_1196)):false))(scene_out_1176.c = ((Math.abs(scene_x_1174) > f64((f64(scene_w_1196) - f64(1.0))))?$get7372(scene_H_1164,0.0):((scene_dy_1178 == 1.0)?$get7373(scene_H_1164,2.0):(($logical7374=(scene_dy_1178 >= f64(4.0)),$logical7374?(Math.abs(scene_x_1174) < f64(9.0)):false)?$get7375(scene_C_1163,3.0):$get7376(scene_H_1164,1.0)))));
return NaN;}
function scene_fn1206(scene_d_1207:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_1207 < f64(0.45))?WHITE:((scene_d_1207 < f64(0.75))?$get7377(scene_C_1163,6.0):((scene_d_1207 < f64(0.9))?$get7378(scene_C_1163,5.0):$get7379(scene_C_1163,3.0)))));
return NaN;}
function scene_hoop_1008(scene_p_1215:Writer=changetype<Writer>(0),scene_y_1216:f64=NaN,scene_rx_1217:f64=NaN,scene_c_1218:f64=NaN,scene_back_1219:bool=false):void{let scene_ry_1221:f64=(f64(scene_rx_1217) * f64(0.17));
{let scene_i_1223:f64=0.0;let scene_n_1225:f64=Math.ceil((f64(scene_rx_1217) * f64(7.0)));for(;(scene_i_1223 < f64(scene_n_1225));scene_i_1223++){let scene_g_1227:f64=(f64(((f64(scene_i_1223) / f64(scene_n_1225)))) * f64(TAU));let scene_s_1229:f64=sin(scene_g_1227);
if(((scene_s_1229 >= f64(0.0)) == scene_back_1219))continue;
scene_p_1215.px((f64(cos(scene_g_1227)) * f64(scene_rx_1217)),(f64(scene_y_1216) + f64((f64(scene_s_1229) * f64(scene_ry_1221)))),scene_c_1218);}}}
function scene_setup_1010($arg0:Record1232=changetype<Record1232>(0)):Record5876|null{scene_o_1236=$arg0;let scene_key_1238:string=(""+jsString(scene_o_1236.v_seed)+":"+scene_o_1236.v_palette.join()+":"+scene_o_1236.v_stone.join()+"");
if(scene_cache_1231.has(scene_key_1238))return (scene_cache_1231.has(scene_key_1238)?scene_cache_1231.get(scene_key_1238):changetype<Record5876>(0));
let scene_C_1240:Array<f64>=fit(scene_o_1236.v_palette,8.0);let scene_S_1242:Array<f64>=fit(scene_o_1236.v_stone,5.0);scene_rn_1244=new Rng(scene_o_1236.v_seed);
let scene_rocks_1246:Array<Record1085>=$from7385(7.0,scene_fn1251);
let scene_g_1255:shared_Class867=new shared_Class867(scene_D_1016,$object7386(scene_fn1258,[-(58.0),-(112.0),58.0,14.0]));
{const $items7387=scene_rocks_1246;for(let $i7388:i32=0;$i7388<$items7387.length;$i7388++){let scene_r_1260:Record1085=$items7387[$i7388];{let scene_x_1262:f64=(f64(cos(scene_r_1260.v_th0)) * f64(scene_r_1260.v_r0));
{let scene_i_1264:f64=0.0;for(;(scene_i_1264 < f64(5.0));scene_i_1264++)scene_g_1255.add((f64(scene_r_1260.v_born) + f64(0.02)),5.0,(f64(scene_x_1262) + f64(scene_rn_1244.range(-(3.0),3.0))),-(1.0),scene_rn_1244.range(-(34.0),34.0),-(scene_rn_1244.range(8.0,26.0)),scene_rn_1244.range(0.5,0.9),mix($get7389(scene_S_1242,3.0),$get7390(scene_C_1240,4.0),0.3),scene_rn_1244.range(2.2,3.6));}
{let scene_i_1266:f64=0.0;for(;(scene_i_1266 < f64(6.0));scene_i_1266++)scene_g_1255.add((f64(scene_r_1260.v_born) + f64(0.02)),11.0,(f64(scene_x_1262) + f64(scene_rn_1244.range(-(2.0),2.0))),-(2.0),scene_rn_1244.range(-(45.0),45.0),-(scene_rn_1244.range(60.0,150.0)),scene_rn_1244.range(0.5,0.9),[$get7394(scene_S_1242,2.0),$get7395(scene_S_1242,3.0),$get7396(scene_S_1242,4.0)][i32(Math.floor(scene_rn_1244.next()*[$get7397(scene_S_1242,2.0),$get7398(scene_S_1242,3.0),$get7399(scene_S_1242,4.0)].length))],(scene_rn_1244.chance(0.3)?2.0:1.0));}}}}
{let scene_i_1268:f64=0.0;for(;(scene_i_1268 < f64(16.0));scene_i_1268++){let scene_s_1270:f64=scene_rn_1244.sign();
scene_g_1255.add(scene_rn_1244.range(0.0,scene_D_1016),5.0,(f64(scene_s_1270) * f64(scene_rn_1244.range(14.0,34.0))),-(scene_rn_1244.range(0.0,3.0)),(f64(-(scene_s_1270)) * f64(scene_rn_1244.range(6.0,22.0))),-(scene_rn_1244.range(4.0,14.0)),scene_rn_1244.range(0.9,1.5),mix($get7400(scene_S_1242,3.0),$get7401(scene_C_1240,5.0),0.3),scene_rn_1244.range(2.6,4.4));}}
let scene_v_1272:Record5876|null=$object7402(scene_C_1240,scene_S_1242,scene_rocks_1246,scene_g_1255);
scene_cache_1231.set(scene_key_1238,scene_v_1272);
return scene_v_1272;
return changetype<Record5876>(0);}
function scene_fn1251(scene___1252:f64=NaN,scene_i_1253:f64=NaN):Record1085{return ($object7404((f64(scene_i_1253) + f64((f64(scene_o_1236.v_seed) * f64(31.0)))),(f64((f64(((f64(scene_i_1253) / f64(7.0)))) * f64(scene_D_1016))) + f64(scene_rn_1244.range(-(0.06),0.06))),scene_rn_1244.range(8.0,25.0),(f64(((truth((f64(scene_i_1253) % f64(2.0)))?0.0:Math.PI))) + f64(scene_rn_1244.range(-(0.45),0.45))),scene_rn_1244.sign(),scene_rn_1244.range(2.4,4.4),scene_rn_1244.range(0.0,TAU),scene_rn_1244.range(-(7.0),7.0)));
return changetype<Record1085>(0);}
function scene_fn1258($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_drawBack_1012(scene_p_1278:Writer=changetype<Writer>(0),scene_t_1279:f64=NaN,scene_o_1280:Record1232=changetype<Record1232>(0)):void{const $bind7405:Record5876|null=scene_setup_1010(scene_o_1280);let scene_C_1283:Array<f64>=$bind7405!.v_C;let scene_S_1285:Array<f64>=$bind7405!.v_S;let scene_rocks_1287:Array<Record1085>=$bind7405!.v_rocks;let scene_g_1289:shared_Class867=$bind7405!.v_g;
{let scene_y_1291:f64=-(6.0);for(;(scene_y_1291 <= f64(6.0));scene_y_1291++){let scene_x_1293:f64=-(scene_BOTW_1022);for(;(scene_x_1293 <= f64(scene_BOTW_1022));scene_x_1293++){let scene_d_1295:f64=hypot((f64(((f64(scene_x_1293) + f64(0.5)))) / f64(scene_BOTW_1022)),(f64(((f64(scene_y_1291) + f64(0.5)))) / f64(5.5)));
if((scene_d_1295 <= f64(1.0)))scene_p_1278.blend((f64(scene_x_1293) + f64(0.5)),(f64(scene_y_1291) + f64(0.5)),((scene_d_1295 < f64(0.35))?$get7406(scene_C_1283,6.0):$get7407(scene_C_1283,5.0)),(f64(0.2) + f64((f64(0.55) * f64(pow(((f64(1.0) - f64(scene_d_1295))),1.5))))));}}}
scene_hoop_1008(scene_p_1278,0.0,(f64(scene_BOTW_1022) + f64(1.0)),$get7408(scene_C_1283,5.0),true);
scene_g_1289.at(scene_t_1279).draw(1);
{const $items7409=scene_rocks_1287;for(let $i7410:i32=0;$i7410<$items7409.length;$i7410++){let scene_r_1297:Record1085=$items7409[$i7410];{let scene_age_1299:f64=shared_since_989(scene_t_1279,scene_r_1297.v_born,scene_D_1016);
if((scene_age_1299 >= f64(scene_LIFE_1058)))continue;
let scene_q_1301:Record1084=scene_rockAt_1002(scene_r_1297,scene_age_1299);
if(($logical7411=(scene_q_1301.v_z < f64(0.0)),$logical7411?(scene_q_1301.v_lift > f64(0.0)):false))scene_rock_1004(scene_p_1278,scene_q_1301,scene_r_1297,scene_S_1285,scene_C_1283,true);}}}}
function scene_draw_1014($arg0:Writer=changetype<Writer>(0),scene_t_1308:f64=NaN,scene_o_1309:Record1232=changetype<Record1232>(0)):void{scene_p_1307=$arg0;const $bind7412:Record5876|null=scene_setup_1010(scene_o_1309);scene_C_1312=$bind7412!.v_C;scene_S_1314=$bind7412!.v_S;let scene_rocks_1316:Array<Record1085>=$bind7412!.v_rocks;let scene_g_1318:shared_Class867=$bind7412!.v_g;let scene_H_1320:Array<f64>=fit(scene_o_1309.v_hull,6.0);let scene_ph_1322:f64=(f64(scene_t_1308) / f64(scene_D_1016));let scene_podY_1324:f64=(f64((f64(scene_LENS_1018) - f64(5.0))) + f64((f64(1.5) * f64(sin((f64((f64(TAU) * f64(2.0))) * f64(scene_ph_1322)))))));
{let scene_y_1326:f64=Math.ceil((f64(scene_LENS_1018) + f64(3.0)));for(;(scene_y_1326 < f64(0.0));scene_y_1326++){let scene_w_1328:f64=scene_half_1024(scene_y_1326);let scene_v_1330:f64=(f64(((f64(scene_y_1326) - f64(scene_LENS_1018)))) / f64(-(scene_LENS_1018)));let scene_pulse_1332:f64=((((f64(((f64(((f64(((f64((f64(scene_v_1330) * f64(3.2))) + f64((f64(scene_ph_1322) * f64(6.0)))))) % f64(1.0)))) + f64(1.0)))) % f64(1.0))) < f64(0.08))?1.0:0.0);
{let scene_x_1334:f64=(f64(Math.floor(-(scene_w_1328))) - f64(1.0));for(;(scene_x_1334 <= f64(Math.ceil(scene_w_1328)));scene_x_1334++){let scene_q_1336:f64=(f64(Math.abs((f64(scene_x_1334) + f64(0.5)))) / f64(scene_w_1328));
if((scene_q_1336 > f64((f64(1.0) + f64((f64(1.2) / f64(scene_w_1328)))))))continue;
if((scene_q_1336 > f64(1.0)))scene_p_1307.dot(scene_x_1334,scene_y_1326,$get7413(scene_C_1312,4.0),(f64(0.6) - f64((f64(0.3) * f64(scene_v_1330)))));else if((scene_q_1336 > f64((f64(1.0) - f64((f64(1.0) / f64(scene_w_1328)))))))scene_p_1307.px(scene_x_1334,scene_y_1326,((scene_v_1330 < f64(0.2))?WHITE:((scene_v_1330 < f64(0.45))?$get7414(scene_C_1312,6.0):$get7415(scene_C_1312,5.0))));else {let scene_curtain_1338:f64=0.0;
{let scene_s_1340:f64=0.0;for(;(scene_s_1340 < f64(4.0));scene_s_1340++)if((Math.abs((f64((f64((f64(((f64(scene_x_1334) + f64(0.5)))) / f64(scene_w_1328))) - f64((f64(((f64(rand(scene_o_1309.v_seed,scene_s_1340,7.0)) - f64(0.5)))) * f64(1.4))))) - f64((f64(0.12) * f64(sin((f64((f64(TAU) * f64(scene_ph_1322))) + f64((f64(scene_s_1340) * f64(1.7)))))))))) < f64(0.045)))(scene_curtain_1338 = 1.0);}
let scene_core_1342:f64=(f64(pow(((f64(1.0) - f64(scene_q_1336))),2.0)) * f64(pow(((f64(1.0) - f64(scene_v_1330))),1.6)));let scene_a_1344:f64=(f64((f64((f64((f64(0.08) + f64((f64(0.22) * f64(pow(scene_q_1336,4.0)))))) + f64((f64(0.6) * f64(scene_core_1342))))) + f64((f64(0.12) * f64(scene_pulse_1332))))) + f64((f64(0.18) * f64(scene_curtain_1338))));
scene_p_1307.blend((f64(scene_x_1334) + f64(0.5)),(f64(scene_y_1326) + f64(0.5)),((scene_core_1342 > f64(0.45))?WHITE:(truth(($logical7417=($logical7416=scene_curtain_1338,truth($logical7416)?$logical7416:scene_pulse_1332),truth($logical7417)?$logical7417:(scene_v_1330 < f64(0.35))))?$get7418(scene_C_1312,5.0):$get7419(scene_C_1312,4.0))),clamp(scene_a_1344));}}}
if(((f64(i32(i64(scene_y_1326))&i32(i64(3.0)))) == 0.0)){const $items7420=[-(1.0),1.0];for(let $i7421:i32=0;$i7421<$items7420.length;$i7421++){let scene_s_1346:f64=$items7420[$i7421];scene_p_1307.glow((f64(scene_s_1346) * f64(scene_w_1328)),scene_y_1326,8.0,$get7422(scene_C_1312,4.0),0.18);}}}}
{let scene_i_1348:f64=0.0;for(;(scene_i_1348 < f64(5.0));scene_i_1348++){let scene_k_1350:f64=(f64(shared_since_989(scene_t_1308,(f64(((f64(scene_i_1348) / f64(5.0)))) * f64(scene_D_1016)),scene_D_1016)) / f64(1.1));
if((scene_k_1350 >= f64(1.0)))continue;
let scene_y_1352:f64=lerp(0.0,(f64(scene_LENS_1018) + f64(5.0)),ease_inQuad(scene_k_1350));let scene_w_1354:f64=(f64(scene_half_1024(scene_y_1352)) + f64(1.0));
scene_hoop_1008(scene_p_1307,scene_y_1352,scene_w_1354,$get7423(scene_C_1312,3.0),true);
scene_hoop_1008(scene_p_1307,scene_y_1352,scene_w_1354,((scene_k_1350 < f64(0.12))?WHITE:$get7424(scene_C_1312,6.0)),false);
scene_p_1307.glow(0.0,(f64(scene_y_1352) + f64((f64(scene_w_1354) * f64(0.17)))),(f64(scene_w_1354) + f64(4.0)),$get7425(scene_C_1312,5.0),0.12);}}
$cycle7426(scene_t_1308,scene_D_1016,22.0,(f64(scene_o_1309.v_seed) + f64(1.0)),scene_fn1358,scene_fn1365);
$cycle7427(scene_t_1308,scene_D_1016,9.0,(f64(scene_o_1309.v_seed) + f64(3.0)),scene_fn1387,scene_fn1394);
$cycle7428(scene_t_1308,scene_D_1016,46.0,(f64(scene_o_1309.v_seed) + f64(2.0)),scene_fn1408,scene_fn1415);
$cycle7429(scene_t_1308,scene_D_1016,8.0,(f64(scene_o_1309.v_seed) + f64(4.0)),0.5,scene_fn1455);
{const $items7430=scene_rocks_1316;for(let $i7431:i32=0;$i7431<$items7430.length;$i7431++){let scene_r_1469:Record1085=$items7430[$i7431];{let scene_age_1471:f64=shared_since_989(scene_t_1308,scene_r_1469.v_born,scene_D_1016);
if((scene_age_1471 >= f64(scene_LIFE_1058)))continue;
let scene_q_1473:Record1084=scene_rockAt_1002(scene_r_1469,scene_age_1471);
if(($logical7432=(scene_q_1473.v_z >= f64(0.0)),$logical7432?true:(scene_q_1473.v_lift <= f64(0.0))))scene_rock_1004(scene_p_1307,scene_q_1473,scene_r_1469,scene_S_1314,scene_C_1312,false);
if((scene_age_1471 > f64((f64(scene_LIFE_1058) - f64(0.1)))))sparkle(scene_p_1307,scene_q_1473.v_x,(f64(scene_LENS_1018) + f64(3.0)),5.0,$get7433(scene_C_1312,6.0),$get7434(scene_C_1312,5.0),0.5);}}}
{const $items7435=scene_rocks_1316;for(let $i7436:i32=0;$i7436<$items7435.length;$i7436++){let scene_r_1475:Record1085=$items7435[$i7436];shared_flash_838(scene_p_1307,scene_t_1308,(f64((f64(scene_r_1475.v_born) + f64(scene_LIFE_1058))) - f64(0.08)),0.0,(f64(scene_LENS_1018) + f64(3.0)),30.0,$get7437(scene_C_1312,5.0),0.7,0.28);}}
scene_g_1318.at(scene_t_1308).draw(0);
scene_hoop_1008(scene_p_1307,0.0,(f64(scene_BOTW_1022) + f64(1.0)),WHITE,false);
scene_hoop_1008(scene_p_1307,1.0,scene_BOTW_1022,$get7438(scene_C_1312,5.0),false);
scene_pod_1006(scene_p_1307,scene_t_1308,scene_C_1312,scene_H_1320,scene_podY_1324);
let scene_fl_1477:f64=(f64(0.85) + f64((f64(0.15) * f64(sin((f64((f64(TAU) * f64(6.0))) * f64(scene_ph_1322)))))));
scene_p_1307.glow(0.0,(f64(scene_LENS_1018) + f64(6.0)),36.0,$get7439(scene_C_1312,5.0),(f64(0.7) * f64(scene_fl_1477)));
scene_p_1307.glow(0.0,(f64(scene_LENS_1018) + f64(6.0)),12.0,WHITE,(f64(0.7) * f64(scene_fl_1477)));
{let scene_y_1479:f64=(f64(scene_LENS_1018) + f64(16.0));for(;(scene_y_1479 < f64(-(8.0)));(scene_y_1479 += 14.0))scene_p_1307.glow(0.0,scene_y_1479,(f64(scene_half_1024(scene_y_1479)) + f64(10.0)),$get7440(scene_C_1312,4.0),0.16);}
{const $items7441=[-(20.0),0.0,20.0];for(let $i7442:i32=0;$i7442<$items7441.length;$i7442++){let scene_x_1481:f64=$items7441[$i7442];scene_p_1307.glow(scene_x_1481,-(2.0),22.0,$get7443(scene_C_1312,4.0),0.26);}}}
function scene_fn1358(scene_r_1359:Rng=changetype<Rng>(0)):f64{return scene_r_1359.range(0.6,1.0);
return NaN;}
function scene_fn1365(scene_age_1366:f64=NaN,scene_life_1367:f64=NaN,scene_r_1368:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_1370:f64=(f64(scene_age_1366) / f64(scene_life_1367));let scene_y_1372:f64=lerp(-(2.0),(f64(scene_LENS_1018) + f64(5.0)),(f64(scene_k_1370) * f64(scene_k_1370)));let scene_w_1374:f64=scene_half_1024(scene_y_1372);let scene_x_1376:f64=(f64(scene_r_1368.range(-(0.85),0.85)) * f64(scene_w_1374));let scene_L_1378:f64=(f64(2.0) + f64((f64(6.0) * f64(scene_k_1370))));
scene_p_1307.lineFn(scene_x_1376,scene_y_1372,scene_x_1376,(f64(scene_y_1372) + f64(scene_L_1378)),scene_fn1382,Math.min(1.0,(f64(((f64(1.0) - f64(scene_k_1370)))) * f64(3.0))));}
function scene_fn1382(scene_u_1383:f64=NaN):f64{return (((scene_u_1383 < f64(0.3))?WHITE:$get7444(scene_C_1312,5.0)));
return NaN;}
function scene_fn1387(scene_r_1388:Rng=changetype<Rng>(0)):f64{return scene_r_1388.range(1.4,2.0);
return NaN;}
function scene_fn1394(scene_age_1395:f64=NaN,scene_life_1396:f64=NaN,scene_r_1397:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_1399:f64=(f64(scene_age_1395) / f64(scene_life_1396));const $bind7445:Array<f64>=scene_haul_1000(scene_r_1397.range(8.0,26.0),scene_r_1397.range(0.0,TAU),scene_r_1397.sign(),0.8,scene_k_1399);let scene_x_1402:f64=$bind7445[0];let scene_y_1404:f64=$bind7445[1];
scene_p_1307.disc(scene_x_1402,scene_y_1404,lerp(4.0,1.5,scene_k_1399),mix($get7446(scene_S_1314,3.0),$get7447(scene_C_1312,5.0),(f64(0.25) + f64((f64(0.5) * f64(scene_k_1399))))),(f64((f64(0.4) * f64(Math.min(1.0,(f64(scene_k_1399) * f64(6.0)))))) * f64(((f64(1.0) - f64(scene_k_1399))))));}
function scene_fn1408(scene_r_1409:Rng=changetype<Rng>(0)):f64{return scene_r_1409.range(0.8,1.3);
return NaN;}
function scene_fn1415(scene_age_1416:f64=NaN,scene_life_1417:f64=NaN,scene_r_1418:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_1420:f64=(f64(scene_age_1416) / f64(scene_life_1417));let scene_r0_1422:f64=scene_r_1418.range(6.0,30.0);let scene_th0_1424:f64=scene_r_1418.range(0.0,TAU);let scene_dir_1426:f64=scene_r_1418.sign();let scene_turns_1428:f64=scene_r_1418.range(1.0,1.8);scene_mote_1430=scene_r_1418.chance(0.45);
const $bind7448:Array<f64>=scene_haul_1000(scene_r0_1422,scene_th0_1424,scene_dir_1426,scene_turns_1428,scene_k_1420);let scene_x_1433:f64=$bind7448[0];let scene_y_1435:f64=$bind7448[1];scene_z_1437=$bind7448[2];const $bind7449:Array<f64>=scene_haul_1000(scene_r0_1422,scene_th0_1424,scene_dir_1426,scene_turns_1428,(f64(scene_k_1420) - f64(((scene_mote_1430?0.13:0.06)))));let scene_x1_1440:f64=$bind7449[0];let scene_y1_1442:f64=$bind7449[1];
scene_c_1444=(scene_mote_1430?((scene_r_1418.chance(0.5)?WHITE:$get7450(scene_C_1312,6.0))):[$get7454(scene_S_1314,3.0),$get7455(scene_S_1314,4.0),$get7456(scene_S_1314,4.0)][i32(Math.floor(scene_r_1418.next()*[$get7457(scene_S_1314,3.0),$get7458(scene_S_1314,4.0),$get7459(scene_S_1314,4.0)].length))]);
scene_p_1307.lineFn(scene_x1_1440,scene_y1_1442,scene_x_1433,scene_y_1435,scene_fn1448);
if(scene_mote_1430){scene_p_1307.px(scene_x_1433,scene_y_1435,WHITE);
scene_p_1307.glow(scene_x_1433,scene_y_1435,4.0,$get7460(scene_C_1312,5.0),0.45);}}
function scene_fn1448(scene_u_1449:f64=NaN):f64{return (((scene_u_1449 > f64(0.5))?(((scene_z_1437 > f64(0.0))?scene_c_1444:scale(scene_c_1444,0.7))):(scene_mote_1430?$get7461(scene_C_1312,4.0):$get7462(scene_S_1314,2.0))));
return NaN;}
function scene_fn1455(scene_age_1456:f64=NaN,scene_life_1457:f64=NaN,scene_r_1458:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_1460:f64=(f64(scene_age_1456) / f64(scene_life_1457));const $bind7463:Array<f64>=scene_haul_1000(scene_r_1458.range(4.0,24.0),scene_r_1458.range(0.0,TAU),scene_r_1458.sign(),0.6,(f64(scene_r_1458.range(0.1,0.7)) + f64((f64(scene_k_1460) * f64(0.15)))));let scene_x_1463:f64=$bind7463[0];let scene_y_1465:f64=$bind7463[1];let scene_arm_1467:f64=round((f64(2.0) * f64(sin((f64(Math.PI) * f64(scene_k_1460))))));
if((scene_arm_1467 > f64(0.0)))sparkle(scene_p_1307,scene_x_1463,scene_y_1465,scene_arm_1467,$get7464(scene_C_1312,6.0),$get7465(scene_C_1312,5.0),0.4);}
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
let support_PF_615:Record2052=$object7466(1.0,2.0,4.0);
let support_B_617:Record2064=$object7467(0.0,1.0,2.0);
let shared_SOFT_840:Set<f64>=$setfrom7468([4.0,5.0,8.0]);
let shared_STEP_842:f64=(f64(1.0) / f64(240.0));
let shared_since_989:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn995;
let scene_D_1016:f64=3.0;let scene_LENS_1018:f64=-(84.0);let scene_TOPW_1020:f64=5.5;let scene_BOTW_1022:f64=32.0;
let scene_half_1024:((a0:f64)=>f64)=scene_fn1028;
let scene_POP_1052:f64=0.1;let scene_HOVER_1054:f64=0.32;let scene_RISE_1056:f64=1.4;let scene_LIFE_1058:f64=(f64((f64(scene_POP_1052) + f64(scene_HOVER_1054))) + f64(scene_RISE_1056));
let scene_cache_1231:Map<string,Record5876|null>=new Map<string,Record5876|null>();
function $array7279(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object7280():Record473{const r=new Record473();return r;}
function $get7282(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7283(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7285(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7289(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push7290(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object7291():Record514{const r=new Record514();return r;}
function $get7293(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7295(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object7297(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object7300(a0:f64):Record1975{const r=new Record1975();r.v_length=a0;return r;}
function $from7302(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array7304(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7305(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7306(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7308(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7309(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7310(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7311(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7312(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7313():Record2895{const r=new Record2895();return r;}
function $array7314(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7335(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record1084{const r=new Record1084();r.v_x=a0;r.v_y=a1;r.v_z=a2;r.v_px=a3;r.v_py=a4;r.v_size=a5;r.v_a=a6;r.v_lift=a7;return r;}
function $object7336(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record1084{const r=new Record1084();r.v_x=a0;r.v_y=a1;r.v_z=a2;r.v_size=a3;r.v_a=a4;r.v_lift=a5;return r;}
function $get7337(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7338(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7340(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7341(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7343(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7344(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7345(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7346(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7347(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7348(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7350(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7351(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7352(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7353(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7354(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7355(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7356(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7357(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7359(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7360(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7361(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7364(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7365(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7367(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7372(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7375(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7376(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7377(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7378(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7383(a0:f64):Record5564{const r=new Record5564();r.v_length=a0;return r;}
function $from7385(n:f64,cb:((a0:f64,a1:f64)=>Record1085)):Array<Record1085>{const out=new Array<Record1085>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object7386(a0:((a0:f64)=>f64),a1:Array<f64>|null):Record5644{const r=new Record5644();r.v_ground=a0;r.v_box=a1;return r;}
function $get7389(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7390(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7392(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7395(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7396(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7397(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7398(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7399(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7400(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7401(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7402(a0:Array<f64>,a1:Array<f64>,a2:Array<Record1085>,a3:shared_Class867):Record5876|null{const r=new Record5876();r.v_C=a0;r.v_S=a1;r.v_rocks=a2;r.v_g=a3;return r;}
function $object7404(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record1085{const r=new Record1085();r.v_id=a0;r.v_born=a1;r.v_r0=a2;r.v_th0=a3;r.v_dir=a4;r.v_s=a5;r.v_a0=a6;r.v_va=a7;return r;}
function $get7406(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7407(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7408(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7414(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7415(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7418(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7422(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7423(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7424(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7425(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle7426(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle7427(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle7428(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle7429(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get7433(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7437(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7438(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7439(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7443(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7444(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7446(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7447(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7450(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7451(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7452(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7453(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7454(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7455(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7456(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7457(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7458(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7459(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7460(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7461(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7462(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7464(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7465(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7466(a0:f64,a1:f64,a2:f64):Record2052{const r=new Record2052();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object7467(a0:f64,a1:f64,a2:f64):Record2064{const r=new Record2064();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $setfrom7468(a:Array<f64>):Set<f64>{const r=new Set<f64>();for(let i:i32=0;i<a!.length;i++)r.add(a![i]);return r;}
function $object7469(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64):Record917{const r=new Record917();r.v_born=a0;r.v_k=a1;r.v_x=a2;r.v_y=a3;r.v_vx=a4;r.v_vy=a5;r.v_life=a6;r.v_col=a7;r.v_size=a8;r.v_flag=a9;r.v_seed=a10;return r;}
function $object7471(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Particle|null{const r=new Particle();r.k=i32(a0);r.x=a1;r.y=a2;r.vx=a3;r.vy=a4;r.life=a5;r.max=a6;r.col=colorBits(a7);r.size=a8;r.seed=a9;r.delay=a10;r.flag=i32(a11);r.hops=a12;return r;}
function $object7481():Record5644{const r=new Record5644();return r;}
function $object7484(a0:((a0:f64)=>f64),a1:Array<f64>,a2:f64):Record3903{const r=new Record3903();r.v_ground=a0;r.v_sparks=a1;r.v_haze=a2;return r;}
function $object7486(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2109|null,a12:f64,a13:f64):Record2109|null{const r=new Record2109();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get7488(a:Array<Record2109|null>,i:f64):Record2109|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2109>(0);}
function $array7495(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7497(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7498(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7499(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7500(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7501(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7502():Record2074{const r=new Record2074();return r;}

export function drawNative(time:f64):void{const o=new Record1232();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_hull=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29])))];o.v_stone=[f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31]))),f64(i32(u32(PARAM[32]))),f64(i32(u32(PARAM[33]))),f64(i32(u32(PARAM[34])))];o.v_seed=PARAM[1];scene_drawBack_1012(canvas,time%3,o);scene_draw_1014(canvas,time%3,o);}
