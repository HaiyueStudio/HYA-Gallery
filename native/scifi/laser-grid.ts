// Native port of scifi/laser-grid; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1772{v_length:f64=NaN;}
class Record2692{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1184{v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);v_metal:Array<f64>=changetype<Array<f64>>(0);}
class shared_Class865{v_D:f64=NaN;v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_box:Array<f64>|null=changetype<Array<f64>>(0);v_ps:Particles=changetype<Particles>(0);v_specs:Array<Record915>=changetype<Array<Record915>>(0);constructor(shared_period_872:f64=NaN,shared_opts_873:Record5200=$object6456()){(this!.v_D = shared_period_872);
(this!.v_ground = ($nullish6457=shared_opts_873.v_ground,($nullish6457==null?(shared_fn876):$nullish6457)));
(this!.v_box = ($nullish6458=shared_opts_873.v_box,($nullish6458==null?null:$nullish6458)));
(this!.v_ps = new Particles(new Rng(1),this!.v_ground,shared_opts_873.v_sparks,shared_opts_873.v_haze));
(this!.v_specs = []);}
add(shared_born_892:f64=NaN,shared_k_893:f64=NaN,shared_x_894:f64=NaN,shared_y_895:f64=NaN,shared_vx_896:f64=NaN,shared_vy_897:f64=NaN,shared_life_898:f64=NaN,shared_col_899:f64=WHITE,shared_size_900:f64=1.0,shared_flag_901:f64=0.0):void{let shared_n_903:f64=this!.v_specs.length;let shared_D_905:f64=this!.v_D;
let shared_seed_907:f64=(f64(rand(shared_n_903,41.0)) * f64(100.0));
if((shared_k_893 == 6.0)){let shared_m_909:f64=Math.ceil((f64(((f64(8.0) * f64(shared_D_905)))) / f64(TAU)));let shared_f_911:f64=(f64((f64(((f64(TAU) * f64(shared_m_909)))) / f64(shared_D_905))) - f64(8.0));
if((shared_f_911 < f64(5.0)))(shared_seed_907 = (f64(shared_f_911) + f64((f64(5.0) * f64(Math.floor((f64(rand(shared_n_903,43.0)) * f64(19.0))))))));}
this!.v_specs.push($object6444((f64(((f64(((f64(shared_born_892) % f64(shared_D_905)))) + f64(shared_D_905)))) % f64(shared_D_905)),shared_k_893,shared_x_894,shared_y_895,shared_vx_896,shared_vy_897,shared_life_898,(truth(shared_col_899)?hex(shared_col_899):0.0),shared_size_900,shared_flag_901,shared_seed_907));}
get count():f64{return this!.v_specs.length;
return NaN;}
state(shared_s_922:Record915=changetype<Record915>(0),shared_age_923:f64=NaN):Particle|null{let shared_q_925:Particle|null=$object6446(shared_s_922.v_k,shared_s_922.v_x,shared_s_922.v_y,shared_s_922.v_vx,shared_s_922.v_vy,shared_s_922.v_life,shared_s_922.v_life,shared_s_922.v_col,shared_s_922.v_size,shared_s_922.v_seed,0.0,shared_s_922.v_flag,0.0);
let shared_a_927:f64=0.0;
while((shared_a_927 < f64((f64(shared_age_923) - f64(1e-9))))){let shared_dt_929:f64=Math.min(shared_STEP_840,(f64(shared_age_923) - f64(shared_a_927)));
shared_move_836(shared_q_925,shared_dt_929,shared_a_927,this!.v_ground);
(shared_a_927 += shared_dt_929);
(shared_q_925!.life -= shared_dt_929);
if((shared_q_925!.life <= f64(0.0))){if(($logical6447=(shared_q_925!.k != 9.0),$logical6447?true:!(truth((f64(i32(i64(shared_q_925!.flag))&i32(i64(support_PF_615.v_SMOKES))))))))return null;
let shared_big_931:f64=f64(i32(i64(shared_q_925!.flag))&i32(i64(support_PF_615.v_BIG)));let shared_L_933:f64=(truth(shared_big_931)?(f64(1.3) + f64(rand((f64(shared_s_922.v_seed) * f64(7.0)),1.0))):(f64(0.8) + f64((f64(rand((f64(shared_s_922.v_seed) * f64(7.0)),1.0)) * f64(0.6)))));
((((((((((shared_q_925!.k=i32(8.0)) , (shared_q_925!.vx = (f64(shared_q_925!.vx) * f64(0.6)))) , (shared_q_925!.vy = (f64((f64(shared_q_925!.vy) * f64(0.6))) - f64(6.0)))) , (shared_q_925!.life = shared_L_933)) , (shared_q_925!.max = shared_L_933)) , (shared_q_925!.col=colorBits(0.0))) , (shared_q_925!.size = (f64(shared_q_925!.size) * f64(((truth(shared_big_931)?0.85:0.7)))))) , (shared_q_925!.flag=i32((truth(shared_big_931)?support_PF_615.v_BIG:0.0)))) , shared_q_925));}}
if((this!.v_box!=null)){const $bind6448:Array<f64>|null=this!.v_box;let shared_x0_936:f64=$bind6448![0];let shared_y0_938:f64=$bind6448![1];let shared_x1_940:f64=$bind6448![2];let shared_y1_942:f64=$bind6448![3];
if(($logical6451=($logical6450=($logical6449=(shared_q_925!.x < f64(shared_x0_936)),$logical6449?true:(shared_q_925!.x > f64(shared_x1_940))),$logical6450?true:(shared_q_925!.y < f64(shared_y0_938))),$logical6451?true:(shared_q_925!.y > f64(shared_y1_942))))return null;}
return shared_q_925;
return changetype<Particle>(0);}
at(shared_t_949:f64=NaN):Particles{let shared_D_951:f64=this!.v_D;let shared_list_953:Array<Particle|null>=[];
{const $items6452=this!.v_specs;for(let $i6453:i32=0;$i6453<$items6452.length;$i6453++){let shared_s_955:Record915=$items6452[$i6453];{let shared_span_957:f64=(truth(($logical6454=(shared_s_955.v_k == 9.0),$logical6454?f64(i32(i64(shared_s_955.v_flag))&i32(i64(support_PF_615.v_SMOKES))):0.0))?(f64(shared_s_955.v_life) + f64(2.4)):shared_s_955.v_life);
{let shared_age_959:f64=(f64(((f64(((f64(((f64(shared_t_949) - f64(shared_s_955.v_born)))) % f64(shared_D_951)))) + f64(shared_D_951)))) % f64(shared_D_951));for(;(shared_age_959 < f64(shared_span_957));(shared_age_959 += shared_D_951)){let shared_q_961:Particle|null=this!.state(shared_s_955,shared_age_959);
if((shared_q_961!=null))shared_list_953.push(shared_q_961);}}}}}
(this!.v_ps.list=changetype<Array<Particle>>(shared_list_953));
(this!.v_ps.t = shared_t_949);
return this!.v_ps;
return changetype<Particles>(0);}}
class Record5200{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_box:Array<f64>|null=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class support_Class619{v_list:Array<Record1906|null>=changetype<Array<Record1906|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1871=$object6477()){(this.v_list = []);
(this.v_ground = ($nullish6478=support_opts_625.v_ground,($nullish6478==null?(support_fn628):$nullish6478)));}
add(support_b_635:Record1906|null=changetype<Record1906>(0)):void{let support_life_637:f64=($nullish6460=support_b_635!.v_life,(isNaN($nullish6460)?1.0:$nullish6460));
this.v_list.push($object6461(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1906|null=$get6463(this.v_list,support_i_649);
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
if(($logical6465=($logical6464=(support_b_651!.v_g <= f64(0.0)),$logical6464?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6465?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6466=(support_b_651!.v_bounce > f64(0.0)),$logical6466?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6467=this.v_list;for(let $i6468:i32=0;$i6468<$items6467.length;$i6468++){let support_b_663:Record1906|null=$items6467[$i6468];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6470(((($nullish6471=support_b_663!.v_ramp,($nullish6471==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6471))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6472(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6473(support_R_673,(f64(support_n_675) - f64(1.0))):$get6474(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6475(support_R_673,(f64(support_n_675) - f64(3.0))):$get6476(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1849{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1861{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record915{v_k:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_life:f64=NaN;v_col:f64=NaN;v_size:f64=NaN;v_seed:f64=NaN;v_flag:f64=NaN;v_born:f64=NaN;}
class Record3700{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;v_rng:Rng=changetype<Rng>(0);}
class Record1906{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1871{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6287:bool=false;
let $logical6296:f64=NaN;
let $logical6297:f64=NaN;
let $logical6316:bool=false;
let $nullish6324:f64=NaN;
let $nullish6325:f64=NaN;
let $logical6326:bool=false;
let $logical6327:bool=false;
let $logical6328:bool=false;
let $logical6329:bool=false;
let $logical6331:bool=false;
let $logical6333:bool=false;
let $logical6334:bool=false;
let $logical6335:bool=false;
let $logical6336:bool=false;
let $logical6337:bool=false;
let $logical6338:bool=false;
let $logical6339:bool=false;
let $logical6355:bool=false;
let $logical6356:bool=false;
let $logical6357:bool=false;
let $logical6362:bool=false;
let $logical6369:bool=false;
let $logical6370:bool=false;
let $logical6371:bool=false;
let $logical6375:bool=false;
let $logical6376:bool=false;
let $logical6377:bool=false;
let $logical6384:bool=false;
let $logical6387:bool=false;
let $logical6393:bool=false;
let $logical6405:f64=NaN;
let $logical6447:bool=false;
let $logical6449:bool=false;
let $logical6450:bool=false;
let $logical6451:bool=false;
let $logical6454:bool=false;
let $nullish6457:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $nullish6458:Array<f64>|null=changetype<Array<f64>>(0);
let $nullish6460:f64=NaN;
let $logical6464:bool=false;
let $logical6465:bool=false;
let $logical6466:bool=false;
let $nullish6469:Array<f64>=changetype<Array<f64>>(0);
let $nullish6471:Array<f64>=changetype<Array<f64>>(0);
let $nullish6478:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_y_1150:f64=NaN;
let scene_t_1139:f64=NaN;
let scene_t_1035:f64=NaN;
let scene_C_1034:Array<f64>=changetype<Array<f64>>(0);
let scene_t_1015:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical6287=(numbers_t_415 <= f64(numbers_t0_416)),$logical6287?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6288((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object6289()):Array<Array<f64>|null>{const $bind6290:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind6290.v_jag)?0.22:$bind6290.v_jag);let shape_depth_485:f64=(isNaN($bind6290.v_depth)?5.0:$bind6290.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get6291(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind6293:Array<f64>|null=$get6292(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind6293![0];let shape_ay_498:f64=$bind6293![1];const $bind6295:Array<f64>|null=$get6294(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind6295![0];let shape_by_503:f64=$bind6295![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push6299(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical6296=shape_L_509,truth($logical6296)?$logical6296:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical6297=shape_L_509,truth($logical6297)?$logical6297:1.0)))))) * f64(shape_off_511))))],$get6298(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object6300()):Array<Array<Array<f64>|null>>{const $bind6301:Record514=$arg2;let shape_count_521:f64=(isNaN($bind6301.v_count)?3.0:$bind6301.v_count);let shape_len_523:f64=(isNaN($bind6301.v_len)?20.0:$bind6301.v_len);let shape_jag_525:f64=(isNaN($bind6301.v_jag)?0.3:$bind6301.v_jag);let shape_spread_527:f64=(isNaN($bind6301.v_spread)?0.9:$bind6301.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind6303:Array<f64>|null=$get6302(shape_path_519,shape_i_533);let shape_x_536:f64=$bind6303![0];let shape_y_538:f64=$bind6303![1];const $bind6305:Array<f64>|null=$get6304(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind6305![0];let shape_py_543:f64=$bind6305![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object6306(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from6311(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array6313((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get6314(support_R_707,(f64(support_n_709) - f64(2.0))):$get6315(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical6316=(support_r_739 <= f64(0.0)),$logical6316?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array6317((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get6318(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get6319(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get6320(support_R_750,(f64(support_n_752) - f64(3.0))):$get6321(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2692=$object6322()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array6323((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish6324=support_opts_786.v_a,(isNaN($nullish6324)?1.0:$nullish6324));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish6325=support_opts_786.v_glint,(isNaN($nullish6325)?-(1.0):$nullish6325));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical6329=($logical6327=($logical6326=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical6326?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical6327?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical6329?true:(($logical6328=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical6328?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get6330(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical6331=(support_glint_805 >= f64(0.0)),$logical6331?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get6332(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical6334=($logical6333=(support_u_816 >= f64(0.0)),$logical6333?(support_u_816 <= f64(1.0)):false),$logical6334?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_move_836(shared_q_848:Particle|null=changetype<Particle>(0),shared_dt_849:f64=NaN,shared_age_850:f64=NaN,shared_ground_851:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0)):void{switch(i32(shared_q_848!.k)){case i32(9.0):(shared_q_848!.vy -= (f64(95.0) * f64(shared_dt_849)));(shared_q_848!.vx += (f64((f64(sin((f64((f64(shared_age_850) * f64(17.0))) + f64(shared_q_848!.seed)))) * f64(30.0))) * f64(shared_dt_849)));(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(5.0))) * f64(shared_dt_849)));(shared_q_848!.vy -= (f64((f64(shared_q_848!.vy) * f64(3.2))) * f64(shared_dt_849)));break;case i32(11.0):{(shared_q_848!.vy += (f64(support_GRAVITY_613) * f64(shared_dt_849)));
(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(0.8))) * f64(shared_dt_849)));
let shared_g_853:f64=shared_ground_851(shared_q_848!.x);let shared_ny_855:f64=(f64(shared_q_848!.y) + f64((f64(shared_q_848!.vy) * f64(shared_dt_849))));
(shared_q_848!.x += (f64(shared_q_848!.vx) * f64(shared_dt_849)));
if(($logical6336=($logical6335=(shared_q_848!.vy > f64(0.0)),$logical6335?(shared_q_848!.y <= f64(shared_g_853)):false),$logical6336?(shared_ny_855 >= f64(shared_g_853)):false)){(shared_q_848!.y = (f64(shared_g_853) - f64(0.25)));
if(($logical6337=(shared_q_848!.vy > f64(130.0)),$logical6337?(rand((f64(shared_q_848!.seed) * f64(1000.0)),shared_q_848!.hops++) < f64(0.4)):false))(((shared_q_848!.vy = (f64(-(shared_q_848!.vy)) * f64(0.25)))) , ((shared_q_848!.vx = (f64(shared_q_848!.vx) * f64(0.5)))));else (((shared_q_848!.vx = (shared_q_848!.vy = 0.0))) , ((shared_q_848!.life = Math.min(shared_q_848!.life,0.5))));}else (shared_q_848!.y = shared_ny_855);
return;}case i32(0.0):{(shared_q_848!.vy += (f64((f64(support_GRAVITY_613) * f64(0.45))) * f64(shared_dt_849)));
(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(2.2))) * f64(shared_dt_849)));
(shared_q_848!.vy -= (f64((f64(shared_q_848!.vy) * f64(2.2))) * f64(shared_dt_849)));
let shared_g_857:f64=shared_ground_851(shared_q_848!.x);let shared_ny_859:f64=(f64(shared_q_848!.y) + f64((f64(shared_q_848!.vy) * f64(shared_dt_849))));
(shared_q_848!.x += (f64(shared_q_848!.vx) * f64(shared_dt_849)));
if(($logical6339=($logical6338=(shared_q_848!.vy > f64(0.0)),$logical6338?(shared_q_848!.y <= f64(shared_g_857)):false),$logical6339?(shared_ny_859 >= f64(shared_g_857)):false))((((shared_q_848!.vy = (f64(-(shared_q_848!.vy)) * f64(0.45)))) , ((shared_q_848!.vx *= 0.7))) , ((shared_q_848!.y = (f64(shared_g_857) - f64(0.25)))));else (shared_q_848!.y = shared_ny_859);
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
function scene_fn992(scene_t_993:f64=NaN,scene_s_994:f64=NaN):f64{return (f64(scene_s_994) * f64(((f64(34.0) - f64((f64(68.0) * f64(((f64(0.5) - f64((f64(0.5) * f64(cos((f64((f64(TAU) * f64(((f64(scene_t_993) / f64(scene_D_977)))))) + f64((((scene_s_994 > f64(0.0))?0.0:1.9)))))))))))))))));
return NaN;}
function scene_fn1001(scene_t_1002:f64=NaN,$arg1:Array<f64>=changetype<Array<f64>>(0)):f64{const $bind6341:Array<f64>=$arg1;let scene_y_1004:f64=$bind6341[0];let scene_a_1006:f64=$bind6341[1];let scene_n_1008:f64=$bind6341[2];let scene_f_1010:f64=$bind6341[3];return (f64(scene_y_1004) + f64((f64(scene_a_1006) * f64(sin((f64((f64((f64(TAU) * f64(scene_n_1008))) * f64(((f64(scene_t_1002) / f64(scene_D_977)))))) + f64(scene_f_1010)))))));
return NaN;}
function scene_beams_963($arg0:f64=NaN):Array<Array<f64>|null>{scene_t_1015=$arg0;let scene_out_1017:Array<Array<f64>|null>=$array6342((scene_SLIDE_985)!,scene_fn1021);
{const $items6343=[-(1.0),1.0];for(let $i6344:i32=0;$i6344<$items6343.length;$i6344++){let scene_s_1024:f64=$items6343[$i6344];scene_out_1017.push([(f64(scene_s_1024) * f64(scene_IN_983)),(f64(scene_TOP_981) + f64(6.0)),scene_sweepX_987(scene_t_1015,scene_s_1024),0.0]);}}
return scene_out_1017;
return changetype<Array<Array<f64>|null>>(0);}
function scene_fn1021(scene_b_1022:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{return [-(scene_IN_983),scene_slideY_996(scene_t_1015,scene_b_1022),scene_IN_983,scene_slideY_996(scene_t_1015,scene_b_1022)];
return changetype<Array<f64>>(0);}
function scene_laser_965(scene_p_1032:Writer=changetype<Writer>(0),scene_b_1033:Array<f64>|null=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:f64=NaN,scene_seed_1036:f64=NaN):void{scene_C_1034=$arg2;scene_t_1035=$arg3;const $bind6346:Array<f64>|null=scene_b_1033;let scene_x0_1039:f64=$bind6346![0];let scene_y0_1041:f64=$bind6346![1];let scene_x1_1043:f64=$bind6346![2];let scene_y1_1045:f64=$bind6346![3];let scene_steep_1047:bool=(Math.abs((f64(scene_y1_1045) - f64(scene_y0_1041))) > f64(Math.abs((f64(scene_x1_1043) - f64(scene_x0_1039)))));let scene_ox_1049:f64=(scene_steep_1047?1.0:0.0);let scene_oy_1051:f64=(scene_steep_1047?0.0:1.0);
{const $items6347=[-(1.0),1.0];for(let $i6348:i32=0;$i6348<$items6347.length;$i6348++){let scene_s_1053:f64=$items6347[$i6348];scene_p_1032.line((f64(scene_x0_1039) + f64((f64(scene_s_1053) * f64(scene_ox_1049)))),(f64(scene_y0_1041) + f64((f64(scene_s_1053) * f64(scene_oy_1051)))),(f64(scene_x1_1043) + f64((f64(scene_s_1053) * f64(scene_ox_1049)))),(f64(scene_y1_1045) + f64((f64(scene_s_1053) * f64(scene_oy_1051)))),((scene_s_1053 < f64(0.0))?$get6349(scene_C_1034,4.0):$get6350(scene_C_1034,3.0)));}}
scene_p_1032.lineFn(scene_x0_1039,scene_y0_1041,scene_x1_1043,scene_y1_1045,scene_fn1057);
let scene_L_1060:f64=hypot((f64(scene_x1_1043) - f64(scene_x0_1039)),(f64(scene_y1_1045) - f64(scene_y0_1041)));
{let scene_d_1062:f64=0.0;for(;(scene_d_1062 <= f64(scene_L_1060));(scene_d_1062 += 5.0)){let scene_x_1064:f64=lerp(scene_x0_1039,scene_x1_1043,(f64(scene_d_1062) / f64(scene_L_1060)));let scene_y_1066:f64=lerp(scene_y0_1041,scene_y1_1045,(f64(scene_d_1062) / f64(scene_L_1060)));let scene_h_1068:f64=(f64(0.5) + f64((f64(0.5) * f64(tileFbm((f64((f64(scene_x_1064) / f64(14.0))) + f64((f64(((f64(scene_t_1035) / f64(scene_D_977)))) * f64(4.0)))),(f64(scene_y_1066) / f64(10.0)),4.0,0.0,scene_seed_1036)))));
scene_p_1032.glow(scene_x_1064,scene_y_1066,(f64(6.0) + f64((f64(4.0) * f64(scene_h_1068)))),$get6351(scene_C_1034,3.0),(f64(0.14) + f64((f64((f64(0.3) * f64(scene_h_1068))) * f64(scene_h_1068)))));}}}
function scene_fn1057(scene_u_1058:f64=NaN):f64{return ((((f64(((f64(((f64(((f64((f64(scene_u_1058) * f64(5.0))) - f64((f64(scene_t_1035) * f64(3.0)))))) % f64(1.0)))) + f64(1.0)))) % f64(1.0)) < f64(0.12))?$get6352(scene_C_1034,6.0):WHITE));
return NaN;}
function scene_cross_967(scene_a_1074:Array<f64>|null=changetype<Array<f64>>(0),scene_b_1075:Array<f64>|null=changetype<Array<f64>>(0)):Array<f64>|null{const $bind6353:Array<f64>|null=scene_a_1074;let scene_x1_1078:f64=$bind6353![0];let scene_y1_1080:f64=$bind6353![1];let scene_x2_1082:f64=$bind6353![2];let scene_y2_1084:f64=$bind6353![3];const $bind6354:Array<f64>|null=scene_b_1075;let scene_x3_1087:f64=$bind6354![0];let scene_y3_1089:f64=$bind6354![1];let scene_x4_1091:f64=$bind6354![2];let scene_y4_1093:f64=$bind6354![3];let scene_d_1095:f64=(f64((f64(((f64(scene_x1_1078) - f64(scene_x2_1082)))) * f64(((f64(scene_y3_1089) - f64(scene_y4_1093)))))) - f64((f64(((f64(scene_y1_1080) - f64(scene_y2_1084)))) * f64(((f64(scene_x3_1087) - f64(scene_x4_1091)))))));
if((Math.abs(scene_d_1095) < f64(0.000001)))return null;
let scene_u_1097:f64=(f64(((f64((f64(((f64(scene_x1_1078) - f64(scene_x3_1087)))) * f64(((f64(scene_y3_1089) - f64(scene_y4_1093)))))) - f64((f64(((f64(scene_y1_1080) - f64(scene_y3_1089)))) * f64(((f64(scene_x3_1087) - f64(scene_x4_1091))))))))) / f64(scene_d_1095));let scene_v_1099:f64=(f64(-(((f64((f64(((f64(scene_x1_1078) - f64(scene_x2_1082)))) * f64(((f64(scene_y1_1080) - f64(scene_y3_1089)))))) - f64((f64(((f64(scene_y1_1080) - f64(scene_y2_1084)))) * f64(((f64(scene_x1_1078) - f64(scene_x3_1087)))))))))) / f64(scene_d_1095));
return (($logical6357=($logical6356=($logical6355=(scene_u_1097 >= f64(0.0)),$logical6355?(scene_u_1097 <= f64(1.0)):false),$logical6356?(scene_v_1099 >= f64(0.0)):false),$logical6357?(scene_v_1099 <= f64(1.0)):false)?[(f64(scene_x1_1078) + f64((f64(scene_u_1097) * f64(((f64(scene_x2_1082) - f64(scene_x1_1078))))))),(f64(scene_y1_1080) + f64((f64(scene_u_1097) * f64(((f64(scene_y2_1084) - f64(scene_y1_1080)))))))]:null);
return changetype<Array<f64>>(0);}
function scene_near_969(scene_b_1106:Array<f64>|null=changetype<Array<f64>>(0),scene_x_1107:f64=NaN,scene_y_1108:f64=NaN):f64{const $bind6358:Array<f64>|null=scene_b_1106;let scene_x0_1111:f64=$bind6358![0];let scene_y0_1113:f64=$bind6358![1];let scene_x1_1115:f64=$bind6358![2];let scene_y1_1117:f64=$bind6358![3];let scene_dx_1119:f64=(f64(scene_x1_1115) - f64(scene_x0_1111));let scene_dy_1121:f64=(f64(scene_y1_1117) - f64(scene_y0_1113));let scene_u_1123:f64=clamp((f64(((f64((f64(((f64(scene_x_1107) - f64(scene_x0_1111)))) * f64(scene_dx_1119))) + f64((f64(((f64(scene_y_1108) - f64(scene_y0_1113)))) * f64(scene_dy_1121)))))) / f64(((f64((f64(scene_dx_1119) * f64(scene_dx_1119))) + f64((f64(scene_dy_1121) * f64(scene_dy_1121))))))));let scene_ex_1125:f64=(f64((f64(scene_x0_1111) + f64((f64(scene_dx_1119) * f64(scene_u_1123))))) - f64(scene_x_1107));let scene_ey_1127:f64=(f64((f64(scene_y0_1113) + f64((f64(scene_dy_1121) * f64(scene_u_1123))))) - f64(scene_y_1108));
return Math.sqrt((f64((f64(scene_ex_1125) * f64(scene_ex_1125))) + f64((f64(scene_ey_1127) * f64(scene_ey_1127)))));
return NaN;}
function scene_post_971(scene_p_1135:Writer=changetype<Writer>(0),scene_s_1136:f64=NaN,scene_H_1137:Array<f64>=changetype<Array<f64>>(0),scene_C_1138:Array<f64>=changetype<Array<f64>>(0),$arg4:f64=NaN):void{scene_t_1139=$arg4;let scene_x0_1141:f64=(f64((f64(scene_s_1136) * f64(scene_PX_979))) - f64(4.0));let scene_B_1143:Array<f64>=$array6359((scene_SLIDE_985)!,scene_fn1147);
{scene_y_1150=(f64(scene_TOP_981) + f64(4.0));for(;(scene_y_1150 < f64(0.0));scene_y_1150++){let scene_glint_1152:f64=$variadic6360($array6361((scene_B_1143)!,scene_fn1156));
{let scene_i_1159:f64=0.0;for(;(scene_i_1159 < f64(8.0));scene_i_1159++){let scene_x_1161:f64=(f64(scene_x0_1141) + f64(scene_i_1159));let scene_inner_1163:bool=((scene_s_1136 < f64(0.0))?(scene_i_1159 >= f64(6.0)):(scene_i_1159 <= f64(1.0)));
let scene_c_1165:f64=(($logical6362=(scene_i_1159 == 0.0),$logical6362?true:(scene_i_1159 == 7.0))?$get6363(scene_H_1137,0.0):((scene_i_1159 == 1.0)?$get6364(scene_H_1137,4.0):((scene_i_1159 == 2.0)?$get6365(scene_H_1137,3.0):((scene_i_1159 == 4.0)?$get6366(scene_H_1137,1.0):((scene_i_1159 == 6.0)?$get6367(scene_H_1137,2.0):$get6368(scene_H_1137,3.0))))));
if(($logical6371=($logical6370=($logical6369=scene_inner_1163,$logical6369?(scene_i_1159 != 0.0):false),$logical6370?(scene_i_1159 != 7.0):false),$logical6371?(scene_glint_1152 > f64(0.35)):false))(scene_c_1165 = ((scene_glint_1152 > f64(0.75))?$get6372(scene_C_1138,5.0):$get6373(scene_C_1138,3.0)));
scene_p_1135.px(scene_x_1161,scene_y_1150,scene_c_1165);}}}}
{let scene_y_1167:f64=(f64(scene_TOP_981) + f64(12.0));for(;(scene_y_1167 < f64(-(4.0)));(scene_y_1167 += 9.0))scene_p_1135.px((f64(scene_x0_1141) + f64(3.0)),scene_y_1167,$get6374(scene_H_1137,5.0));}
{let scene_y_1169:f64=scene_TOP_981;for(;(scene_y_1169 < f64((f64(scene_TOP_981) + f64(10.0))));scene_y_1169++){let scene_i_1171:f64=-(1.0);for(;(scene_i_1171 < f64(9.0));scene_i_1171++)scene_p_1135.px((f64(scene_x0_1141) + f64(scene_i_1171)),scene_y_1169,(($logical6377=($logical6376=($logical6375=(scene_i_1171 == -(1.0)),$logical6375?true:(scene_i_1171 == 8.0)),$logical6376?true:(scene_y_1169 == scene_TOP_981)),$logical6377?true:(scene_y_1169 == (f64(scene_TOP_981) + f64(9.0))))?$get6378(scene_H_1137,0.0):((scene_y_1169 == (f64(scene_TOP_981) + f64(1.0)))?$get6379(scene_H_1137,5.0):((scene_i_1171 < f64(3.0))?$get6380(scene_H_1137,4.0):$get6381(scene_H_1137,2.0)))));}}
scene_p_1135.px((f64(scene_s_1136) * f64(scene_IN_983)),(f64(scene_TOP_981) + f64(6.0)),WHITE);
scene_p_1135.px((f64(scene_s_1136) * f64(scene_IN_983)),(f64(scene_TOP_981) + f64(5.0)),$get6382(scene_C_1138,5.0));
scene_p_1135.px((f64(scene_s_1136) * f64(scene_IN_983)),(f64(scene_TOP_981) + f64(7.0)),$get6383(scene_C_1138,4.0));
{let scene_i_1173:f64=-(3.0);for(;(scene_i_1173 < f64(11.0));scene_i_1173++)((scene_p_1135.px((f64(scene_x0_1141) + f64(scene_i_1173)),-(2.0),(($logical6384=(scene_i_1173 == -(3.0)),$logical6384?true:(scene_i_1173 == 10.0))?$get6385(scene_H_1137,0.0):$get6386(scene_H_1137,4.0))) , scene_p_1135.px((f64(scene_x0_1141) + f64(scene_i_1173)),-(1.0),(($logical6387=(scene_i_1173 == -(3.0)),$logical6387?true:(scene_i_1173 == 10.0))?$get6388(scene_H_1137,0.0):$get6389(scene_H_1137,2.0)))) , scene_p_1135.px((f64(scene_x0_1141) + f64(scene_i_1173)),0.0,$get6390(scene_H_1137,1.0)));}
{const $items6391=scene_B_1143;for(let $i6392:i32=0;$i6392<$items6391.length;$i6392++){let scene_by_1175:f64=$items6391[$i6392];{let scene_y_1177:f64=round(scene_by_1175);
{let scene_j_1179:f64=-(2.0);for(;(scene_j_1179 <= f64(2.0));scene_j_1179++){let scene_i_1181:f64=0.0;for(;(scene_i_1181 < f64(4.0));scene_i_1181++)scene_p_1135.px(((scene_s_1136 < f64(0.0))?(f64((f64(scene_x0_1141) + f64(5.0))) + f64(scene_i_1181)):(f64((f64(scene_x0_1141) - f64(1.0))) + f64(scene_i_1181))),(f64(scene_y_1177) + f64(scene_j_1179)),(($logical6393=(Math.abs(scene_j_1179) == 2.0),$logical6393?true:(scene_i_1181 == (((scene_s_1136 < f64(0.0))?3.0:0.0))))?$get6394(scene_H_1137,0.0):((scene_j_1179 < f64(0.0))?$get6395(scene_H_1137,5.0):$get6396(scene_H_1137,3.0))));}}
scene_p_1135.px((f64(scene_s_1136) * f64(scene_IN_983)),scene_y_1177,WHITE);
scene_p_1135.glow((f64(scene_s_1136) * f64(scene_IN_983)),scene_y_1177,7.0,$get6397(scene_C_1138,4.0),0.55);}}}
scene_p_1135.glow((f64(scene_s_1136) * f64(scene_IN_983)),(f64(scene_TOP_981) + f64(6.0)),8.0,$get6398(scene_C_1138,4.0),0.55);}
function scene_fn1147(scene_b_1148:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{return scene_slideY_996(scene_t_1139,scene_b_1148);
return NaN;}
function scene_fn1156(scene_by_1157:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return exp(-((pow(((f64(((f64(scene_y_1150) - f64(scene_by_1157)))) / f64(2.5))),2.0))));
return NaN;}
function scene_ghosts_973(scene_o_1189:Record1184=changetype<Record1184>(0),scene_C_1190:Array<f64>=changetype<Array<f64>>(0)):shared_Class865|null{let scene_key_1192:string=(""+jsString(scene_o_1189.v_seed)+":"+scene_o_1189.v_palette.join()+"");
if(scene_cache_1183.has(scene_key_1192))return (scene_cache_1183.has(scene_key_1192)?scene_cache_1183.get(scene_key_1192):changetype<shared_Class865>(0));
let scene_rn_1194:Rng=new Rng(scene_o_1189.v_seed);let scene_g_1196:shared_Class865|null=new shared_Class865(scene_D_977,$object6401(scene_fn1199,[WHITE,$get6402(scene_C_1190,6.0),$get6403(scene_C_1190,4.0),$get6404(scene_C_1190,3.0)],[-(62.0),-(80.0),62.0,7.0]));
{let scene_i_1201:f64=0.0;for(;(scene_i_1201 < f64(36.0));scene_i_1201++){let scene_tb_1203:f64=(f64((f64(((f64(scene_i_1201) / f64(36.0)))) * f64(scene_D_977))) + f64(scene_rn_1194.range(0.0,0.05)));let scene_s_1205:f64=(truth((f64(scene_i_1201) % f64(2.0)))?1.0:-(1.0));let scene_x_1207:f64=scene_sweepX_987(scene_tb_1203,scene_s_1205);let scene_dir_1209:f64=($logical6405=Math.sign((f64(scene_sweepX_987((f64(scene_tb_1203) + f64(0.02)),scene_s_1205)) - f64(scene_x_1207))),truth($logical6405)?$logical6405:1.0);let scene_a_1211:f64=(f64((f64(-(Math.PI)) / f64(2.0))) - f64((f64(scene_dir_1209) * f64(scene_rn_1194.range(0.2,1.1)))));
scene_g_1196!.add(scene_tb_1203,0.0,scene_x_1207,-(1.0),(f64(cos(scene_a_1211)) * f64(scene_rn_1194.range(50.0,140.0))),(f64(sin(scene_a_1211)) * f64(scene_rn_1194.range(50.0,140.0))),scene_rn_1194.range(0.2,0.45));
if(((f64(scene_i_1201) % f64(4.0)) == 0.0))scene_g_1196!.add(scene_tb_1203,8.0,scene_x_1207,-(2.0),scene_rn_1194.range(-(4.0),4.0),-(scene_rn_1194.range(6.0,14.0)),scene_rn_1194.range(0.8,1.2),hex(-13620678.0),scene_rn_1194.range(1.6,2.4));}}
scene_cache_1183.set(scene_key_1192,scene_g_1196);
return scene_g_1196;
return changetype<shared_Class865>(0);}
function scene_fn1199($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_draw_975(scene_p_1217:Writer=changetype<Writer>(0),scene_t_1218:f64=NaN,scene_o_1219:Record1184=changetype<Record1184>(0)):void{let scene_C_1221:Array<f64>=fit(scene_o_1219.v_palette,8.0);let scene_H_1223:Array<f64>=fit(scene_o_1219.v_metal,6.0);let scene_B_1225:Array<Array<f64>|null>=scene_beams_963(scene_t_1218);let scene_S_1227:f64=scene_o_1219.v_seed;
{const $items6407=[-(1.0),1.0];for(let $i6408:i32=0;$i6408<$items6407.length;$i6408++){let scene_s_1229:f64=$items6407[$i6408];{let scene_k_1231:f64=0.0;for(;(scene_k_1231 < f64(14.0));scene_k_1231++){let scene_ago_1233:f64=(f64(scene_k_1231) * f64(0.025));let scene_x_1235:f64=scene_sweepX_987((f64(scene_t_1218) - f64(scene_ago_1233)),scene_s_1229);let scene_c_1237:f64=((scene_k_1231 < f64(2.0))?WHITE:((scene_k_1231 < f64(5.0))?$get6409(scene_C_1221,6.0):((scene_k_1231 < f64(9.0))?$get6410(scene_C_1221,4.0):$get6411(scene_C_1221,3.0))));
scene_p_1217.dot(scene_x_1235,0.0,scene_c_1237,(f64(1.0) - f64((f64(scene_k_1231) / f64(14.0)))));
scene_p_1217.dot(scene_x_1235,1.0,$get6412(scene_C_1221,3.0),(f64(0.6) - f64((f64(scene_k_1231) / f64(24.0)))));}}}}
{let scene_x_1239:f64=-(40.0);for(;(scene_x_1239 <= f64(40.0));(scene_x_1239 += 20.0))scene_p_1217.glow(scene_x_1239,-(2.0),20.0,$get6413(scene_C_1221,3.0),0.12);}
let scene_ph_1241:f64=(f64(scene_t_1218) / f64(scene_D_977));
{let scene_y_1243:f64=-(60.0);for(;(scene_y_1243 < f64(0.0));scene_y_1243++){let scene_x_1245:f64=(f64(-(scene_IN_983)) + f64(1.0));for(;(scene_x_1245 < f64(scene_IN_983));scene_x_1245++){let scene_d_1247:f64=99.0;
{const $items6414=scene_B_1225;for(let $i6415:i32=0;$i6415<$items6414.length;$i6415++){let scene_b_1249:Array<f64>|null=$items6414[$i6415];(scene_d_1247 = Math.min(scene_d_1247,scene_near_969(scene_b_1249,(f64(scene_x_1245) + f64(0.5)),(f64(scene_y_1243) + f64(0.5)))));}}
if((scene_d_1247 > f64(11.0)))continue;
let scene_low_1251:f64=(f64(0.35) + f64((f64(0.65) * f64(clamp((f64(((f64(scene_y_1243) + f64(60.0)))) / f64(50.0)))))));let scene_n_1253:f64=(f64(0.5) + f64((f64(0.5) * f64(tileFbm((f64((f64(((f64(scene_x_1245) + f64(0.5)))) / f64(18.0))) + f64((f64(scene_ph_1241) * f64(3.0)))),(f64((f64(((f64(scene_y_1243) + f64(0.5)))) / f64(7.0))) + f64((f64(0.4) * f64(sin((f64(TAU) * f64(scene_ph_1241))))))),3.0,0.0,(f64(scene_S_1227) + f64(7.0)),2.0)))));let scene_dens_1255:f64=(f64(clamp((f64(((f64(scene_n_1253) - f64(0.42)))) * f64(2.2)))) * f64(scene_low_1251));
if((scene_dens_1255 <= f64(0.02)))continue;
let scene_lit_1257:f64=exp((f64(-(scene_d_1247)) / f64(4.5)));
scene_p_1217.blend((f64(scene_x_1245) + f64(0.5)),(f64(scene_y_1243) + f64(0.5)),((scene_lit_1257 > f64(0.5))?$get6416(scene_C_1221,4.0):((scene_lit_1257 > f64(0.15))?$get6417(scene_C_1221,3.0):$get6418(scene_C_1221,1.0))),(f64((f64(scene_dens_1255) * f64(0.8))) * f64(scene_lit_1257)));}}}
{const $items6419=[-(1.0),1.0];for(let $i6420:i32=0;$i6420<$items6419.length;$i6420++){let scene_s_1259:f64=$items6419[$i6420];scene_post_971(scene_p_1217,scene_s_1259,scene_H_1223,scene_C_1221,scene_t_1218);}}
{const $items6421=scene_B_1225;for(let $i6422:i32=0;$i6422<$items6421.length;$i6422++){let scene_b_1261:Array<f64>|null=$items6421[$i6422];scene_laser_965(scene_p_1217,scene_b_1261,scene_C_1221,scene_t_1218,scene_S_1227);}}
{let scene_i_1263:f64=0.0;for(;(scene_i_1263 < f64(90.0));scene_i_1263++){let scene_x_1265:f64=(f64((f64(((f64((f64(rand(scene_S_1227,scene_i_1263)) * f64(2.0))) - f64(1.0)))) * f64(((f64(scene_IN_983) - f64(3.0)))))) + f64((f64(4.0) * f64(sin((f64((f64(TAU) * f64(((f64(scene_t_1218) / f64(scene_D_977)))))) + f64(scene_i_1263)))))));let scene_y_1267:f64=(f64((f64(-(2.0)) - f64((f64(rand(scene_S_1227,scene_i_1263,1.0)) * f64(62.0))))) + f64((f64(3.0) * f64(sin((f64((f64((f64(TAU) * f64(2.0))) * f64(((f64(scene_t_1218) / f64(scene_D_977)))))) + f64((f64(scene_i_1263) * f64(1.7)))))))));
let scene_d_1269:f64=9.0;
{const $items6423=scene_B_1225;for(let $i6424:i32=0;$i6424<$items6423.length;$i6424++){let scene_b_1271:Array<f64>|null=$items6423[$i6424];(scene_d_1269 = Math.min(scene_d_1269,scene_near_969(scene_b_1271,scene_x_1265,scene_y_1267)));}}
if((scene_d_1269 < f64(1.6))){scene_p_1217.px(scene_x_1265,scene_y_1267,((scene_d_1269 < f64(0.9))?WHITE:$get6425(scene_C_1221,6.0)));
scene_p_1217.glow(scene_x_1265,scene_y_1267,3.0,$get6426(scene_C_1221,5.0),0.45);}}}
{let scene_i_1273:f64=0.0;for(;(scene_i_1273 < f64(scene_B_1225.length));scene_i_1273++){let scene_j_1275:f64=(f64(scene_i_1273) + f64(1.0));for(;(scene_j_1275 < f64(scene_B_1225.length));scene_j_1275++){let scene_c_1277:Array<f64>|null=scene_cross_967($get6427(scene_B_1225,scene_i_1273),$get6428(scene_B_1225,scene_j_1275));
if(!((scene_c_1277!=null)))continue;
scene_p_1217.glow($get6429(scene_c_1277,0.0),$get6430(scene_c_1277,1.0),9.0,$get6431(scene_C_1221,5.0),0.4);
sparkle(scene_p_1217,$get6432(scene_c_1277,0.0),$get6433(scene_c_1277,1.0),2.0,$get6434(scene_C_1221,6.0),$get6435(scene_C_1221,5.0),0.3);}}}
{const $items6436=[-(1.0),1.0];for(let $i6437:i32=0;$i6437<$items6436.length;$i6437++){let scene_s_1279:f64=$items6436[$i6437];{let scene_x_1281:f64=scene_sweepX_987(scene_t_1218,scene_s_1279);
scene_p_1217.px(scene_x_1281,-(1.0),WHITE);
scene_p_1217.px((f64(scene_x_1281) - f64(1.0)),0.0,$get6438(scene_C_1221,6.0));
scene_p_1217.px((f64(scene_x_1281) + f64(1.0)),0.0,$get6439(scene_C_1221,6.0));
scene_p_1217.glow(scene_x_1281,-(1.0),10.0,$get6440(scene_C_1221,4.0),0.55);
scene_p_1217.glow(scene_x_1281,-(1.0),4.0,WHITE,0.35);}}}
scene_ghosts_973(scene_o_1219,scene_C_1221)!.at(scene_t_1218).draw();}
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
let support_PF_615:Record1849=$object6441(1.0,2.0,4.0);
let support_B_617:Record1861=$object6442(0.0,1.0,2.0);
let shared_SOFT_838:Set<f64>=$setfrom6443([4.0,5.0,8.0]);
let shared_STEP_840:f64=(f64(1.0) / f64(240.0));
let scene_D_977:f64=3.0;let scene_PX_979:f64=48.0;let scene_TOP_981:f64=-(64.0);let scene_IN_983:f64=(f64(scene_PX_979) - f64(4.0));
let scene_SLIDE_985:Array<Array<f64>>=[[-(14.0),8.0,1.0,0.0],[-(31.0),12.0,2.0,1.3],[-(48.0),9.0,1.0,3.6]];
let scene_sweepX_987:((a0:f64,a1:f64)=>f64)=scene_fn992;
let scene_slideY_996:((a0:f64,a1:Array<f64>)=>f64)=scene_fn1001;
let scene_cache_1183:Map<string,shared_Class865|null>=new Map<string,shared_Class865|null>();
function $array6288(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6289():Record473{const r=new Record473();return r;}
function $get6291(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6292(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6294(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6298(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push6299(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6300():Record514{const r=new Record514();return r;}
function $get6302(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6304(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object6306(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6309(a0:f64):Record1772{const r=new Record1772();r.v_length=a0;return r;}
function $from6311(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6313(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6314(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6315(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6317(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6318(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6319(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6320(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6322():Record2692{const r=new Record2692();return r;}
function $array6323(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6330(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6332(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6342(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get6349(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6350(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6351(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6352(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6359(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $variadic6360(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $array6361(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get6363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6364(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6365(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6367(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6372(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6378(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6380(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6381(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6382(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6383(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6385(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6386(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6388(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6389(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6390(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6395(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6396(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6397(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6398(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6402(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6404(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6401(a0:((a0:f64)=>f64),a1:Array<f64>,a2:Array<f64>|null):Record5200{const r=new Record5200();r.v_ground=a0;r.v_sparks=a1;r.v_box=a2;return r;}
function $get6409(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6410(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6411(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6412(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6416(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6417(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6418(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6425(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6426(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6427(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6428(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6429(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6430(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6431(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6432(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6433(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6435(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6438(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6439(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6441(a0:f64,a1:f64,a2:f64):Record1849{const r=new Record1849();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6442(a0:f64,a1:f64,a2:f64):Record1861{const r=new Record1861();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $setfrom6443(a:Array<f64>):Set<f64>{const r=new Set<f64>();for(let i:i32=0;i<a!.length;i++)r.add(a![i]);return r;}
function $object6444(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64):Record915{const r=new Record915();r.v_born=a0;r.v_k=a1;r.v_x=a2;r.v_y=a3;r.v_vx=a4;r.v_vy=a5;r.v_life=a6;r.v_col=a7;r.v_size=a8;r.v_flag=a9;r.v_seed=a10;return r;}
function $object6446(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Particle|null{const r=new Particle();r.k=i32(a0);r.x=a1;r.y=a2;r.vx=a3;r.vy=a4;r.life=a5;r.max=a6;r.col=colorBits(a7);r.size=a8;r.seed=a9;r.delay=a10;r.flag=i32(a11);r.hops=a12;return r;}
function $object6456():Record5200{const r=new Record5200();return r;}
function $object6459(a0:((a0:f64)=>f64),a1:Array<f64>,a2:f64):Record3700{const r=new Record3700();r.v_ground=a0;r.v_sparks=a1;r.v_haze=a2;return r;}
function $object6461(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1906|null,a12:f64,a13:f64):Record1906|null{const r=new Record1906();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6463(a:Array<Record1906|null>,i:f64):Record1906|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1906>(0);}
function $array6470(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6472(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6473(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6474(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6475(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6476(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6477():Record1871{const r=new Record1871();return r;}

export function drawNative(time:f64):void{const o=new Record1184();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_metal=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29])))];o.v_seed=PARAM[1];scene_draw_975(canvas,time%3,o);}
