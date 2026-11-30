// Native port of scifi/jetpack; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1593{v_length:f64=NaN;}
class Record2513{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record976{v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);v_metal:Array<f64>=changetype<Array<f64>>(0);v_length:f64=NaN;}
class shared_Class865{v_D:f64=NaN;v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_box:Array<f64>|null=changetype<Array<f64>>(0);v_ps:Particles=changetype<Particles>(0);v_specs:Array<Record915>=changetype<Array<Record915>>(0);constructor(shared_period_872:f64=NaN,shared_opts_873:Record4044=$object5490()){(this!.v_D = shared_period_872);
(this!.v_ground = ($nullish5491=shared_opts_873.v_ground,($nullish5491==null?(shared_fn876):$nullish5491)));
(this!.v_box = ($nullish5492=shared_opts_873.v_box,($nullish5492==null?null:$nullish5492)));
(this!.v_ps = new Particles(new Rng(1),this!.v_ground,shared_opts_873.v_sparks,shared_opts_873.v_haze));
(this!.v_specs = []);}
add(shared_born_892:f64=NaN,shared_k_893:f64=NaN,shared_x_894:f64=NaN,shared_y_895:f64=NaN,shared_vx_896:f64=NaN,shared_vy_897:f64=NaN,shared_life_898:f64=NaN,shared_col_899:f64=WHITE,shared_size_900:f64=1.0,shared_flag_901:f64=0.0):void{let shared_n_903:f64=this!.v_specs.length;let shared_D_905:f64=this!.v_D;
let shared_seed_907:f64=(f64(rand(shared_n_903,41.0)) * f64(100.0));
if((shared_k_893 == 6.0)){let shared_m_909:f64=Math.ceil((f64(((f64(8.0) * f64(shared_D_905)))) / f64(TAU)));let shared_f_911:f64=(f64((f64(((f64(TAU) * f64(shared_m_909)))) / f64(shared_D_905))) - f64(8.0));
if((shared_f_911 < f64(5.0)))(shared_seed_907 = (f64(shared_f_911) + f64((f64(5.0) * f64(Math.floor((f64(rand(shared_n_903,43.0)) * f64(19.0))))))));}
this!.v_specs.push($object5478((f64(((f64(((f64(shared_born_892) % f64(shared_D_905)))) + f64(shared_D_905)))) % f64(shared_D_905)),shared_k_893,shared_x_894,shared_y_895,shared_vx_896,shared_vy_897,shared_life_898,(truth(shared_col_899)?hex(shared_col_899):0.0),shared_size_900,shared_flag_901,shared_seed_907));}
get count():f64{return this!.v_specs.length;
return NaN;}
state(shared_s_922:Record915=changetype<Record915>(0),shared_age_923:f64=NaN):Particle|null{let shared_q_925:Particle|null=$object5480(shared_s_922.v_k,shared_s_922.v_x,shared_s_922.v_y,shared_s_922.v_vx,shared_s_922.v_vy,shared_s_922.v_life,shared_s_922.v_life,shared_s_922.v_col,shared_s_922.v_size,shared_s_922.v_seed,0.0,shared_s_922.v_flag,0.0);
let shared_a_927:f64=0.0;
while((shared_a_927 < f64((f64(shared_age_923) - f64(1e-9))))){let shared_dt_929:f64=Math.min(shared_STEP_840,(f64(shared_age_923) - f64(shared_a_927)));
shared_move_836(shared_q_925,shared_dt_929,shared_a_927,this!.v_ground);
(shared_a_927 += shared_dt_929);
(shared_q_925!.life -= shared_dt_929);
if((shared_q_925!.life <= f64(0.0))){if(($logical5481=(shared_q_925!.k != 9.0),$logical5481?true:!(truth((f64(i32(i64(shared_q_925!.flag))&i32(i64(support_PF_615.v_SMOKES))))))))return null;
let shared_big_931:f64=f64(i32(i64(shared_q_925!.flag))&i32(i64(support_PF_615.v_BIG)));let shared_L_933:f64=(truth(shared_big_931)?(f64(1.3) + f64(rand((f64(shared_s_922.v_seed) * f64(7.0)),1.0))):(f64(0.8) + f64((f64(rand((f64(shared_s_922.v_seed) * f64(7.0)),1.0)) * f64(0.6)))));
((((((((((shared_q_925!.k=i32(8.0)) , (shared_q_925!.vx = (f64(shared_q_925!.vx) * f64(0.6)))) , (shared_q_925!.vy = (f64((f64(shared_q_925!.vy) * f64(0.6))) - f64(6.0)))) , (shared_q_925!.life = shared_L_933)) , (shared_q_925!.max = shared_L_933)) , (shared_q_925!.col=colorBits(0.0))) , (shared_q_925!.size = (f64(shared_q_925!.size) * f64(((truth(shared_big_931)?0.85:0.7)))))) , (shared_q_925!.flag=i32((truth(shared_big_931)?support_PF_615.v_BIG:0.0)))) , shared_q_925));}}
if((this!.v_box!=null)){const $bind5482:Array<f64>|null=this!.v_box;let shared_x0_936:f64=$bind5482![0];let shared_y0_938:f64=$bind5482![1];let shared_x1_940:f64=$bind5482![2];let shared_y1_942:f64=$bind5482![3];
if(($logical5485=($logical5484=($logical5483=(shared_q_925!.x < f64(shared_x0_936)),$logical5483?true:(shared_q_925!.x > f64(shared_x1_940))),$logical5484?true:(shared_q_925!.y < f64(shared_y0_938))),$logical5485?true:(shared_q_925!.y > f64(shared_y1_942))))return null;}
return shared_q_925;
return changetype<Particle>(0);}
at(shared_t_949:f64=NaN):Particles{let shared_D_951:f64=this!.v_D;let shared_list_953:Array<Particle|null>=[];
{const $items5486=this!.v_specs;for(let $i5487:i32=0;$i5487<$items5486.length;$i5487++){let shared_s_955:Record915=$items5486[$i5487];{let shared_span_957:f64=(truth(($logical5488=(shared_s_955.v_k == 9.0),$logical5488?f64(i32(i64(shared_s_955.v_flag))&i32(i64(support_PF_615.v_SMOKES))):0.0))?(f64(shared_s_955.v_life) + f64(2.4)):shared_s_955.v_life);
{let shared_age_959:f64=(f64(((f64(((f64(((f64(shared_t_949) - f64(shared_s_955.v_born)))) % f64(shared_D_951)))) + f64(shared_D_951)))) % f64(shared_D_951));for(;(shared_age_959 < f64(shared_span_957));(shared_age_959 += shared_D_951)){let shared_q_961:Particle|null=this!.state(shared_s_955,shared_age_959);
if((shared_q_961!=null))shared_list_953.push(shared_q_961);}}}}}
(this!.v_ps.list=changetype<Array<Particle>>(shared_list_953));
(this!.v_ps.t = shared_t_949);
return this!.v_ps;
return changetype<Particles>(0);}}
class Record4044{v_sparks:Array<f64>=changetype<Array<f64>>(0);v_box:Array<f64>|null=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class support_Class619{v_list:Array<Record1727|null>=changetype<Array<Record1727|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1692=$object5511()){(this.v_list = []);
(this.v_ground = ($nullish5512=support_opts_625.v_ground,($nullish5512==null?(support_fn628):$nullish5512)));}
add(support_b_635:Record1727|null=changetype<Record1727>(0)):void{let support_life_637:f64=($nullish5494=support_b_635!.v_life,(isNaN($nullish5494)?1.0:$nullish5494));
this.v_list.push($object5495(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1727|null=$get5497(this.v_list,support_i_649);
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
if(($logical5499=($logical5498=(support_b_651!.v_g <= f64(0.0)),$logical5498?true:(support_b_651!.v_y < f64(support_floor_653))),$logical5499?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical5500=(support_b_651!.v_bounce > f64(0.0)),$logical5500?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items5501=this.v_list;for(let $i5502:i32=0;$i5502<$items5501.length;$i5502++){let support_b_663:Record1727|null=$items5501[$i5502];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array5504(((($nullish5505=support_b_663!.v_ramp,($nullish5505==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5505))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get5506(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get5507(support_R_673,(f64(support_n_675) - f64(1.0))):$get5508(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get5509(support_R_673,(f64(support_n_675) - f64(3.0))):$get5510(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1670{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1682{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record915{v_k:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_life:f64=NaN;v_col:f64=NaN;v_size:f64=NaN;v_seed:f64=NaN;v_flag:f64=NaN;v_born:f64=NaN;}
class Record3521{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;v_rng:Rng=changetype<Rng>(0);}
class Record1727{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1692{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5376:bool=false;
let $logical5385:f64=NaN;
let $logical5386:f64=NaN;
let $logical5405:bool=false;
let $nullish5413:f64=NaN;
let $nullish5414:f64=NaN;
let $logical5415:bool=false;
let $logical5416:bool=false;
let $logical5417:bool=false;
let $logical5418:bool=false;
let $logical5420:bool=false;
let $logical5422:bool=false;
let $logical5423:bool=false;
let $logical5424:bool=false;
let $logical5425:bool=false;
let $logical5426:bool=false;
let $logical5427:bool=false;
let $logical5428:bool=false;
let $logical5442:bool=false;
let $logical5460:bool=false;
let $logical5467:bool=false;
let $logical5481:bool=false;
let $logical5483:bool=false;
let $logical5484:bool=false;
let $logical5485:bool=false;
let $logical5488:bool=false;
let $nullish5491:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $nullish5492:Array<f64>|null=changetype<Array<f64>>(0);
let $nullish5494:f64=NaN;
let $logical5498:bool=false;
let $logical5499:bool=false;
let $logical5500:bool=false;
let $nullish5503:Array<f64>=changetype<Array<f64>>(0);
let $nullish5505:Array<f64>=changetype<Array<f64>>(0);
let $nullish5512:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_L_1069:f64=NaN;
let scene_cx_1067:f64=NaN;
let scene_s_1065:f64=NaN;
let scene_dy_1061:f64=NaN;
let scene_S_1059:f64=NaN;
let scene_ph_1055:f64=NaN;
let scene_F_1051:Array<f64>=changetype<Array<f64>>(0);
let scene_cx_1014:f64=NaN;
let scene_dy_1010:f64=NaN;
let scene_H_1008:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical5376=(numbers_t_415 <= f64(numbers_t0_416)),$logical5376?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5377((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object5378()):Array<Array<f64>|null>{const $bind5379:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind5379.v_jag)?0.22:$bind5379.v_jag);let shape_depth_485:f64=(isNaN($bind5379.v_depth)?5.0:$bind5379.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get5380(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind5382:Array<f64>|null=$get5381(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind5382![0];let shape_ay_498:f64=$bind5382![1];const $bind5384:Array<f64>|null=$get5383(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind5384![0];let shape_by_503:f64=$bind5384![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push5388(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical5385=shape_L_509,truth($logical5385)?$logical5385:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical5386=shape_L_509,truth($logical5386)?$logical5386:1.0)))))) * f64(shape_off_511))))],$get5387(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object5389()):Array<Array<Array<f64>|null>>{const $bind5390:Record514=$arg2;let shape_count_521:f64=(isNaN($bind5390.v_count)?3.0:$bind5390.v_count);let shape_len_523:f64=(isNaN($bind5390.v_len)?20.0:$bind5390.v_len);let shape_jag_525:f64=(isNaN($bind5390.v_jag)?0.3:$bind5390.v_jag);let shape_spread_527:f64=(isNaN($bind5390.v_spread)?0.9:$bind5390.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind5392:Array<f64>|null=$get5391(shape_path_519,shape_i_533);let shape_x_536:f64=$bind5392![0];let shape_y_538:f64=$bind5392![1];const $bind5394:Array<f64>|null=$get5393(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind5394![0];let shape_py_543:f64=$bind5394![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object5395(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from5400(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array5402((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get5403(support_R_707,(f64(support_n_709) - f64(2.0))):$get5404(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical5405=(support_r_739 <= f64(0.0)),$logical5405?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array5406((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get5407(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get5408(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get5409(support_R_750,(f64(support_n_752) - f64(3.0))):$get5410(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2513=$object5411()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array5412((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish5413=support_opts_786.v_a,(isNaN($nullish5413)?1.0:$nullish5413));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish5414=support_opts_786.v_glint,(isNaN($nullish5414)?-(1.0):$nullish5414));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical5418=($logical5416=($logical5415=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical5415?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical5416?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical5418?true:(($logical5417=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical5417?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get5419(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical5420=(support_glint_805 >= f64(0.0)),$logical5420?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get5421(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical5423=($logical5422=(support_u_816 >= f64(0.0)),$logical5422?(support_u_816 <= f64(1.0)):false),$logical5423?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_move_836(shared_q_848:Particle|null=changetype<Particle>(0),shared_dt_849:f64=NaN,shared_age_850:f64=NaN,shared_ground_851:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0)):void{switch(i32(shared_q_848!.k)){case i32(9.0):(shared_q_848!.vy -= (f64(95.0) * f64(shared_dt_849)));(shared_q_848!.vx += (f64((f64(sin((f64((f64(shared_age_850) * f64(17.0))) + f64(shared_q_848!.seed)))) * f64(30.0))) * f64(shared_dt_849)));(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(5.0))) * f64(shared_dt_849)));(shared_q_848!.vy -= (f64((f64(shared_q_848!.vy) * f64(3.2))) * f64(shared_dt_849)));break;case i32(11.0):{(shared_q_848!.vy += (f64(support_GRAVITY_613) * f64(shared_dt_849)));
(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(0.8))) * f64(shared_dt_849)));
let shared_g_853:f64=shared_ground_851(shared_q_848!.x);let shared_ny_855:f64=(f64(shared_q_848!.y) + f64((f64(shared_q_848!.vy) * f64(shared_dt_849))));
(shared_q_848!.x += (f64(shared_q_848!.vx) * f64(shared_dt_849)));
if(($logical5425=($logical5424=(shared_q_848!.vy > f64(0.0)),$logical5424?(shared_q_848!.y <= f64(shared_g_853)):false),$logical5425?(shared_ny_855 >= f64(shared_g_853)):false)){(shared_q_848!.y = (f64(shared_g_853) - f64(0.25)));
if(($logical5426=(shared_q_848!.vy > f64(130.0)),$logical5426?(rand((f64(shared_q_848!.seed) * f64(1000.0)),shared_q_848!.hops++) < f64(0.4)):false))(((shared_q_848!.vy = (f64(-(shared_q_848!.vy)) * f64(0.25)))) , ((shared_q_848!.vx = (f64(shared_q_848!.vx) * f64(0.5)))));else (((shared_q_848!.vx = (shared_q_848!.vy = 0.0))) , ((shared_q_848!.life = Math.min(shared_q_848!.life,0.5))));}else (shared_q_848!.y = shared_ny_855);
return;}case i32(0.0):{(shared_q_848!.vy += (f64((f64(support_GRAVITY_613) * f64(0.45))) * f64(shared_dt_849)));
(shared_q_848!.vx -= (f64((f64(shared_q_848!.vx) * f64(2.2))) * f64(shared_dt_849)));
(shared_q_848!.vy -= (f64((f64(shared_q_848!.vy) * f64(2.2))) * f64(shared_dt_849)));
let shared_g_857:f64=shared_ground_851(shared_q_848!.x);let shared_ny_859:f64=(f64(shared_q_848!.y) + f64((f64(shared_q_848!.vy) * f64(shared_dt_849))));
(shared_q_848!.x += (f64(shared_q_848!.vx) * f64(shared_dt_849)));
if(($logical5428=($logical5427=(shared_q_848!.vy > f64(0.0)),$logical5427?(shared_q_848!.y <= f64(shared_g_857)):false),$logical5428?(shared_ny_859 >= f64(shared_g_857)):false))((((shared_q_848!.vy = (f64(-(shared_q_848!.vy)) * f64(0.45)))) , ((shared_q_848!.vx *= 0.7))) , ((shared_q_848!.y = (f64(shared_g_857) - f64(0.25)))));else (shared_q_848!.y = shared_ny_859);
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
function scene_ghosts_963(scene_o_981:Record976=changetype<Record976>(0),scene_F_982:Array<f64>=changetype<Array<f64>>(0)):shared_Class865|null{let scene_key_984:string=(""+jsString(scene_o_981.v_seed)+":"+scene_o_981.v_palette.join()+":"+jsString(scene_o_981.v_length)+"");
if(scene_cache_975.has(scene_key_984))return (scene_cache_975.has(scene_key_984)?scene_cache_975.get(scene_key_984):changetype<shared_Class865>(0));
let scene_rn_986:Rng=new Rng(scene_o_981.v_seed);let scene_L_988:f64=scene_o_981.v_length;
let scene_g_990:shared_Class865|null=new shared_Class865(scene_D_969,$object5432([WHITE,$get5433(scene_F_982,6.0),$get5434(scene_F_982,5.0),$get5435(scene_F_982,4.0)],[-(46.0),-(28.0),46.0,84.0]));
{const $items5436=[-(1.0),1.0];for(let $i5437:i32=0;$i5437<$items5436.length;$i5437++){let scene_s_992:f64=$items5436[$i5437];{{let scene_i_994:f64=0.0;for(;(scene_i_994 < f64(26.0));scene_i_994++)scene_g_990!.add(scene_rn_986.range(0.0,scene_D_969),9.0,(f64((f64(scene_s_992) * f64(scene_GAP_971))) + f64(scene_rn_986.range(-(1.5),1.5))),(f64(scene_L_988) * f64(scene_rn_986.range(0.55,0.85))),scene_rn_986.range(-(10.0),10.0),scene_rn_986.range(70.0,130.0),scene_rn_986.range(0.22,0.4),0.0,scene_rn_986.range(2.2,3.4),f64(i32(i64(support_PF_615.v_SMOKES))|i32(i64(((scene_rn_986.chance(0.5)?support_PF_615.v_BIG:0.0))))));}
{let scene_i_996:f64=0.0;for(;(scene_i_996 < f64(10.0));scene_i_996++)scene_g_990!.add(scene_rn_986.range(0.0,scene_D_969),8.0,(f64((f64(scene_s_992) * f64(scene_GAP_971))) + f64(scene_rn_986.range(-(3.0),3.0))),(f64(scene_L_988) + f64(scene_rn_986.range(2.0,8.0))),(f64(scene_s_992) * f64(scene_rn_986.range(0.0,14.0))),scene_rn_986.range(40.0,80.0),scene_rn_986.range(1.1,1.6),0.0,scene_rn_986.range(3.0,5.0),support_PF_615.v_BIG);}
{let scene_i_998:f64=0.0;for(;(scene_i_998 < f64(10.0));scene_i_998++)scene_g_990!.add(scene_rn_986.range(0.0,scene_D_969),0.0,(f64((f64(scene_s_992) * f64(scene_GAP_971))) + f64(scene_rn_986.range(-(1.0),1.0))),(f64(scene_L_988) * f64(scene_rn_986.range(0.3,0.7))),(f64(scene_s_992) * f64(scene_rn_986.range(-(40.0),60.0))),scene_rn_986.range(80.0,200.0),scene_rn_986.range(0.2,0.45));}
{let scene_i_1000:f64=0.0;for(;(scene_i_1000 < f64(5.0));scene_i_1000++)scene_g_990!.add(scene_rn_986.range(0.0,scene_D_969),7.0,(f64((f64(scene_s_992) * f64(scene_GAP_971))) + f64(scene_rn_986.range(-(2.0),2.0))),(f64(scene_L_988) * f64(scene_rn_986.range(0.6,1.0))),(f64(scene_s_992) * f64(scene_rn_986.range(10.0,40.0))),scene_rn_986.range(20.0,60.0),scene_rn_986.range(0.6,1.1),$get5438(scene_F_982,4.0),scene_rn_986.range(0.8,1.6));}}}}
scene_cache_975.set(scene_key_984,scene_g_990);
return scene_g_990;
return changetype<shared_Class865>(0);}
function scene_pack_965(scene_p_1007:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_F_1009:Array<f64>=changetype<Array<f64>>(0),$arg3:f64=NaN):void{scene_H_1008=$arg1;scene_dy_1010=$arg3;{const $items5440=[-(1.0),1.0];for(let $i5441:i32=0;$i5441<$items5440.length;$i5441++){let scene_s_1012:f64=$items5440[$i5441];{scene_cx_1014=(f64(scene_s_1012) * f64(scene_GAP_971));
scene_p_1007.shade((f64(scene_cx_1014) - f64(5.0)),(f64(-(24.0)) + f64(scene_dy_1010)),(f64(scene_cx_1014) + f64(5.0)),(f64(-(3.0)) + f64(scene_dy_1010)),scene_fn1020);
{let scene_y_1033:f64=-(3.0);for(;(scene_y_1033 <= f64(0.0));scene_y_1033++){let scene_w_1035:f64=(f64(2.0) + f64((f64(((f64(scene_y_1033) + f64(3.0)))) * f64(0.7))));
{let scene_x_1037:f64=Math.floor((f64(scene_cx_1014) - f64(scene_w_1035)));for(;(scene_x_1037 <= f64(Math.ceil((f64(scene_cx_1014) + f64(scene_w_1035)))));scene_x_1037++){let scene_inner_1039:bool=($logical5442=(Math.abs((f64((f64(scene_x_1037) + f64(0.5))) - f64(scene_cx_1014))) < f64((f64(scene_w_1035) - f64(1.2)))),$logical5442?(scene_y_1033 >= f64(-(1.0))):false);
scene_p_1007.px(scene_x_1037,(f64(scene_y_1033) + f64(scene_dy_1010)),(scene_inner_1039?(((scene_y_1033 == 0.0)?$get5443(scene_F_1009,6.0):$get5444(scene_F_1009,4.0))):((Math.abs((f64((f64(scene_x_1037) + f64(0.5))) - f64(scene_cx_1014))) > f64((f64(scene_w_1035) - f64(0.6))))?$get5445(scene_H_1008,0.0):((scene_x_1037 < f64(scene_cx_1014))?$get5446(scene_H_1008,3.0):$get5447(scene_H_1008,1.0)))));}}}}}}}
{let scene_y_1041:f64=-(20.0);for(;(scene_y_1041 <= f64(-(6.0)));scene_y_1041++)((scene_p_1007.px(-(1.0),(f64(scene_y_1041) + f64(scene_dy_1010)),$get5448(scene_H_1008,1.0)) , scene_p_1007.px(0.0,(f64(scene_y_1041) + f64(scene_dy_1010)),$get5449(scene_H_1008,2.0))) , scene_p_1007.px(1.0,(f64(scene_y_1041) + f64(scene_dy_1010)),$get5450(scene_H_1008,0.0)));}
scene_p_1007.px(0.0,(f64(-(16.0)) + f64(scene_dy_1010)),$get5451(scene_F_1009,5.0));}
function scene_fn1020(scene_x_1021:f64=NaN,scene_y_1022:f64=NaN,scene_out_1023:PaintValue=changetype<PaintValue>(0)):f64{let scene_u_1025:f64=(f64(((f64(scene_x_1021) - f64(scene_cx_1014)))) / f64(4.5));let scene_top_1027:f64=(f64(-(19.0)) + f64(scene_dy_1010));let scene_v_1029:f64=((scene_y_1022 < f64(scene_top_1027))?(f64(((f64(scene_y_1022) - f64(scene_top_1027)))) / f64(4.5)):0.0);
if(((f64((f64(scene_u_1025) * f64(scene_u_1025))) + f64((f64(scene_v_1029) * f64(scene_v_1029)))) > f64(1.0)))return NaN;
let scene_l_1031:f64=(f64((f64(-(scene_u_1025)) * f64(0.8))) - f64((f64(scene_v_1029) * f64(0.6))));
(scene_out_1023.c = (((f64((f64(scene_u_1025) * f64(scene_u_1025))) + f64((f64(scene_v_1029) * f64(scene_v_1029)))) > f64(0.78))?$get5452(scene_H_1008,0.0):((Math.abs((f64(scene_y_1022) - f64(((f64(-(12.0)) + f64(scene_dy_1010)))))) < f64(0.6))?$get5453(scene_H_1008,1.0):((scene_l_1031 > f64(0.55))?$get5454(scene_H_1008,5.0):((scene_l_1031 > f64(0.15))?$get5455(scene_H_1008,4.0):((scene_l_1031 > f64(-(0.35)))?$get5456(scene_H_1008,3.0):$get5457(scene_H_1008,2.0)))))));
return NaN;}
function scene_draw_967(scene_p_1047:Writer=changetype<Writer>(0),scene_t_1048:f64=NaN,scene_o_1049:Record976=changetype<Record976>(0)):void{scene_F_1051=fit(scene_o_1049.v_palette,8.0);let scene_H_1053:Array<f64>=fit(scene_o_1049.v_metal,6.0);scene_ph_1055=(f64(scene_t_1048) / f64(scene_D_969));let scene_f_1057:f64=(f64(Math.floor((f64(scene_t_1048) * f64(scene_FR_973)))) % f64(round((f64(scene_D_969) * f64(scene_FR_973)))));scene_S_1059=scene_o_1049.v_seed;
scene_dy_1061=round((f64(sin((f64((f64(TAU) * f64(12.0))) * f64(scene_ph_1055)))) * f64(0.6)));
let scene_g_1063:Particles=scene_ghosts_963(scene_o_1049,scene_F_1051)!.at(scene_t_1048);
scene_g_1063.draw(1);
{const $items5458=[-(1.0),1.0];for(let $i5459:i32=0;$i5459<$items5458.length;$i5459++){scene_s_1065=$items5458[$i5459];{scene_cx_1067=(f64((f64(scene_s_1065) * f64(scene_GAP_971))) + f64((((rand(scene_S_1059,scene_f_1057,scene_s_1065) < f64(0.15))?(f64(scene_s_1065) * f64(0.5)):0.0))));scene_L_1069=(f64(scene_o_1049.v_length) * f64(((f64((f64(0.92) + f64((f64(0.08) * f64(sin((f64((f64((f64(TAU) * f64(7.0))) * f64(scene_ph_1055))) + f64(scene_s_1065)))))))) + f64((f64(0.06) * f64(((f64(rand(scene_S_1059,scene_f_1057,scene_s_1065,1.0)) - f64(0.5))))))))));
scene_p_1047.shade((f64(scene_cx_1067) - f64(7.0)),scene_dy_1061,(f64(scene_cx_1067) + f64(7.0)),(f64((f64(scene_dy_1061) + f64(scene_L_1069))) + f64(4.0)),scene_fn1075);
{let scene_i_1090:f64=0.0;for(;(scene_i_1090 < f64(3.0));scene_i_1090++){let scene_y_1092:f64=round((f64((f64((f64(scene_dy_1061) + f64(5.0))) + f64((f64(scene_i_1090) * f64(6.5))))) + f64((f64(sin((f64((f64((f64(TAU) * f64(4.0))) * f64(scene_ph_1055))) + f64(scene_i_1090)))) * f64(0.5)))));let scene_r_1094:f64=round((f64((f64(2.2) - f64((f64(scene_i_1090) * f64(0.45))))) + f64((f64(0.4) * f64(sin((f64((f64((f64(TAU) * f64(8.0))) * f64(scene_ph_1055))) + f64((f64(scene_i_1090) * f64(2.0))))))))));
if(($logical5460=(scene_y_1092 > f64((f64(scene_dy_1061) + f64((f64(scene_L_1069) * f64(0.75)))))),$logical5460?true:(scene_r_1094 < f64(1.0))))break;
{let scene_yy_1096:f64=-(scene_r_1094);for(;(scene_yy_1096 <= f64(scene_r_1094));scene_yy_1096++){let scene_xx_1098:f64=-(scene_r_1094);for(;(scene_xx_1098 <= f64(scene_r_1094));scene_xx_1098++){let scene_d_1100:f64=(f64(Math.abs(scene_xx_1098)) + f64(Math.abs(scene_yy_1096)));
if((scene_d_1100 <= f64(scene_r_1094)))scene_p_1047.px((f64(scene_cx_1067) + f64(scene_xx_1098)),(f64(scene_y_1092) + f64(scene_yy_1096)),((scene_d_1100 < f64(scene_r_1094))?WHITE:((scene_i_1090 == 0.0)?$get5461(scene_F_1051,6.0):$get5462(scene_F_1051,5.0))));}}}
scene_p_1047.glow(scene_cx_1067,scene_y_1092,6.0,$get5463(scene_F_1051,6.0),0.35);}}
scene_p_1047.glow(scene_cx_1067,(f64(scene_dy_1061) + f64(2.0)),9.0,WHITE,0.45);
scene_p_1047.glow(scene_cx_1067,(f64(scene_dy_1061) + f64((f64(scene_L_1069) * f64(0.45)))),(f64(scene_L_1069) * f64(0.8)),$get5464(scene_F_1051,4.0),0.35);}}}
scene_pack_965(scene_p_1047,scene_H_1053,scene_F_1051,scene_dy_1061);
scene_g_1063.draw(0);
scene_p_1047.glow(0.0,(f64(scene_o_1049.v_length) + f64(14.0)),34.0,$get5465(scene_F_1051,4.0),0.16);
scene_p_1047.glow(0.0,(f64(scene_o_1049.v_length) * f64(0.4)),30.0,$get5466(scene_F_1051,5.0),0.18);}
function scene_fn1075(scene_x_1076:f64=NaN,scene_y_1077:f64=NaN,scene_out_1078:PaintValue=changetype<PaintValue>(0)):f64{let scene_v_1080:f64=(f64(((f64(scene_y_1077) - f64(scene_dy_1061)))) / f64(scene_L_1069));let scene_w_1082:f64=(f64(lerp(3.4,0.6,scene_v_1080)) + f64((f64((f64(1.4) * f64(sin((f64(scene_v_1080) * f64(Math.PI)))))) * f64((((scene_v_1080 < f64(1.0))?1.0:0.0))))));
let scene_n_1084:f64=tileFbm((f64((f64(((f64(scene_x_1076) - f64(scene_cx_1067)))) / f64(3.0))) + f64((f64(scene_s_1065) * f64(5.0)))),(f64((f64(((f64(scene_y_1077) - f64(scene_dy_1061)))) / f64(4.0))) - f64((f64(scene_ph_1055) * f64(20.0)))),0.0,10.0,(f64(scene_S_1059) + f64((((scene_s_1065 > f64(0.0))?9.0:0.0)))),2.0);let scene_q_1086:f64=(f64((f64(Math.abs((f64(scene_x_1076) - f64(scene_cx_1067)))) / f64(scene_w_1082))) + f64((f64(scene_n_1084) * f64(0.45))));
if(($logical5467=(scene_v_1080 > f64(1.15)),$logical5467?true:(scene_q_1086 > f64(1.2))))return NaN;
let scene_heat_1088:f64=(f64((f64((f64(((f64(1.0) - f64(scene_v_1080)))) * f64(1.15))) - f64((f64(scene_q_1086) * f64(0.9))))) + f64((f64(scene_n_1084) * f64(0.25))));
if((scene_q_1086 > f64(0.95))){(scene_out_1078.c = ((scene_heat_1088 > f64(0.2))?$get5468(scene_F_1051,3.0):$get5469(scene_F_1051,2.0)));
if((scene_heat_1088 < f64(-(0.3))))(scene_out_1078.a = 0.5);
return NaN;}
(scene_out_1078.c = ((scene_heat_1088 > f64(0.82))?WHITE:((scene_heat_1088 > f64(0.62))?$get5470(scene_F_1051,6.0):((scene_heat_1088 > f64(0.42))?$get5471(scene_F_1051,5.0):((scene_heat_1088 > f64(0.22))?$get5472(scene_F_1051,4.0):((scene_heat_1088 > f64(0.02))?$get5473(scene_F_1051,3.0):$get5474(scene_F_1051,2.0)))))));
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
let support_PF_615:Record1670=$object5475(1.0,2.0,4.0);
let support_B_617:Record1682=$object5476(0.0,1.0,2.0);
let shared_SOFT_838:Set<f64>=$setfrom5477([4.0,5.0,8.0]);
let shared_STEP_840:f64=(f64(1.0) / f64(240.0));
let scene_D_969:f64=2.0;let scene_GAP_971:f64=8.0;let scene_FR_973:f64=30.0;
let scene_cache_975:Map<string,shared_Class865|null>=new Map<string,shared_Class865|null>();
function $array5377(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5378():Record473{const r=new Record473();return r;}
function $get5380(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5381(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5383(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5387(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push5388(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5389():Record514{const r=new Record514();return r;}
function $get5391(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5393(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5395(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5398(a0:f64):Record1593{const r=new Record1593();r.v_length=a0;return r;}
function $from5400(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5402(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5404(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5406(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5407(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5408(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5409(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5410(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5411():Record2513{const r=new Record2513();return r;}
function $array5412(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5433(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5435(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5432(a0:Array<f64>,a1:Array<f64>|null):Record4044{const r=new Record4044();r.v_sparks=a0;r.v_box=a1;return r;}
function $get5438(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5443(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5444(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5445(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5446(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5447(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5448(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5449(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5450(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5451(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5452(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5453(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5454(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5455(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5456(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5457(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5461(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5462(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5463(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5464(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5465(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5466(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5468(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5469(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5470(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5471(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5472(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5473(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5474(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5475(a0:f64,a1:f64,a2:f64):Record1670{const r=new Record1670();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5476(a0:f64,a1:f64,a2:f64):Record1682{const r=new Record1682();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $setfrom5477(a:Array<f64>):Set<f64>{const r=new Set<f64>();for(let i:i32=0;i<a!.length;i++)r.add(a![i]);return r;}
function $object5478(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64):Record915{const r=new Record915();r.v_born=a0;r.v_k=a1;r.v_x=a2;r.v_y=a3;r.v_vx=a4;r.v_vy=a5;r.v_life=a6;r.v_col=a7;r.v_size=a8;r.v_flag=a9;r.v_seed=a10;return r;}
function $object5480(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Particle|null{const r=new Particle();r.k=i32(a0);r.x=a1;r.y=a2;r.vx=a3;r.vy=a4;r.life=a5;r.max=a6;r.col=colorBits(a7);r.size=a8;r.seed=a9;r.delay=a10;r.flag=i32(a11);r.hops=a12;return r;}
function $object5490():Record4044{const r=new Record4044();return r;}
function $object5493(a0:((a0:f64)=>f64),a1:Array<f64>,a2:f64):Record3521{const r=new Record3521();r.v_ground=a0;r.v_sparks=a1;r.v_haze=a2;return r;}
function $object5495(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1727|null,a12:f64,a13:f64):Record1727|null{const r=new Record1727();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5497(a:Array<Record1727|null>,i:f64):Record1727|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1727>(0);}
function $array5504(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5506(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5507(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5508(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5509(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5510(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5511():Record1692{const r=new Record1692();return r;}

export function drawNative(time:f64):void{const o=new Record976();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_metal=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29])))];o.v_length=PARAM[6];o.v_seed=PARAM[1];scene_draw_967(canvas,time%2,o);}
