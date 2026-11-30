// Native port of nature/acid-splash; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1766{v_length:f64=NaN;}
class Record2686{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record923{v_t0:f64=NaN;v_life:f64=NaN;v_rise:f64=NaN;v_len:f64=NaN;v_x:f64=NaN;v_amp:f64=NaN;v_k:f64=NaN;v_ph:f64=NaN;v_drift:f64=NaN;v_y:f64=NaN;}
class Record1279{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3595{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3644{v_length:f64=NaN;}
class Record1067{v_r:f64=NaN;v_a:f64=NaN;v_h:f64=NaN;v_shed:bool=false;has_v_shed:bool=false;}
class Record3686{v_length:f64=NaN;}
class Record4341{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record4687{v_x:f64=NaN;v_y:f64=NaN;v_t0:f64=NaN;}
class Record3108{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_s:f64=NaN;v_delay:f64=NaN;}
class Record4601{v_x:f64=NaN;v_t0:f64=NaN;v_w:f64=NaN;}
class support_Class619{v_list:Array<Record1900|null>=changetype<Array<Record1900|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1865=$object6111()){(this.v_list = []);
(this.v_ground = ($nullish6112=support_opts_625.v_ground,($nullish6112==null?(support_fn628):$nullish6112)));}
add(support_b_635:Record1900|null=changetype<Record1900>(0)):void{let support_life_637:f64=($nullish6094=support_b_635!.v_life,(isNaN($nullish6094)?1.0:$nullish6094));
this.v_list.push($object6095(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1900|null=$get6097(this.v_list,support_i_649);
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
if(($logical6099=($logical6098=(support_b_651!.v_g <= f64(0.0)),$logical6098?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6099?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6100=(support_b_651!.v_bounce > f64(0.0)),$logical6100?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6101=this.v_list;for(let $i6102:i32=0;$i6102<$items6101.length;$i6102++){let support_b_663:Record1900|null=$items6101[$i6102];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6104(((($nullish6105=support_b_663!.v_ramp,($nullish6105==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6105))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6106(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6107(support_R_673,(f64(support_n_675) - f64(1.0))):$get6108(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6109(support_R_673,(f64(support_n_675) - f64(3.0))):$get6110(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class shared_Class836{v_list:Array<Record3108|null>=changetype<Array<Record3108|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(shared_ground_842:((a0:f64)=>f64)=shared_fn845){(this.v_list = []);
(this.v_ground = shared_ground_842);}
add(shared_x_857:f64=NaN,shared_y_858:f64=NaN,shared_vx_859:f64=NaN,shared_vy_860:f64=NaN,shared_s_861:f64=1.0,shared_delay_862:f64=0.0):void{this.v_list.push($object6113(shared_x_857,shared_y_858,shared_vx_859,shared_vy_860,shared_s_861,shared_delay_862));}
update(shared_dt_870:f64=NaN,shared_onLand_871:((a0:Record3108|null,a1:f64)=>void)=changetype<((a0:Record3108|null,a1:f64)=>void)>(0)):void{{let shared_i_873:f64=(f64(this.v_list.length) - f64(1.0));for(;(shared_i_873 >= f64(0.0));shared_i_873--){let shared_d_875:Record3108|null=$get6115(this.v_list,shared_i_873);
if((shared_d_875!.v_delay > f64(0.0))){(shared_d_875!.v_delay -= shared_dt_870);
continue;}
let shared_drag_877:f64=(f64(0.6) / f64(shared_d_875!.v_s));let shared_py_879:f64=shared_d_875!.v_y;
(shared_d_875!.v_vy += (f64(support_GRAVITY_613) * f64(shared_dt_870)));
(shared_d_875!.v_vx -= (f64((f64(shared_d_875!.v_vx) * f64(shared_drag_877))) * f64(shared_dt_870)));
(shared_d_875!.v_vy -= (f64((f64((f64(shared_d_875!.v_vy) * f64(shared_drag_877))) * f64(0.5))) * f64(shared_dt_870)));
(shared_d_875!.v_x += (f64(shared_d_875!.v_vx) * f64(shared_dt_870)));
(shared_d_875!.v_y += (f64(shared_d_875!.v_vy) * f64(shared_dt_870)));
let shared_g_881:f64=this.v_ground(shared_d_875!.v_x);
if(($logical6117=($logical6116=(shared_d_875!.v_vy > f64(0.0)),$logical6116?(shared_py_879 <= f64(shared_g_881)):false),$logical6117?(shared_d_875!.v_y >= f64(shared_g_881)):false)){(shared_onLand_871!=null?shared_onLand_871(shared_d_875,shared_g_881):noop());
this.v_list.splice(i32(shared_i_873),i32(1.0));}}}}
draw(shared_p_888:Writer=changetype<Writer>(0),shared_C_889:Array<f64>=changetype<Array<f64>>(0)):void{let shared_n_891:f64=shared_C_889.length;
{const $items6118=this.v_list;for(let $i6119:i32=0;$i6119<$items6118.length;$i6119++){let shared_d_893:Record3108|null=$items6118[$i6119];{if((shared_d_893!.v_delay > f64(0.0)))continue;
let shared_sp_895:f64=($logical6120=hypot(shared_d_893!.v_vx,shared_d_893!.v_vy),truth($logical6120)?$logical6120:1.0);let shared_ux_897:f64=(f64(shared_d_893!.v_vx) / f64(shared_sp_895));let shared_uy_899:f64=(f64(shared_d_893!.v_vy) / f64(shared_sp_895));let shared_len_901:f64=Math.min(5.0,(f64(0.5) + f64((f64(shared_sp_895) * f64(0.012)))));
shared_p_888.line((f64(shared_d_893!.v_x) - f64((f64(shared_ux_897) * f64(shared_len_901)))),(f64(shared_d_893!.v_y) - f64((f64(shared_uy_899) * f64(shared_len_901)))),(f64(shared_d_893!.v_x) - f64(shared_ux_897)),(f64(shared_d_893!.v_y) - f64(shared_uy_899)),$get6121(shared_C_889,(f64(shared_n_891) - f64(4.0))));
shared_p_888.px(shared_d_893!.v_x,shared_d_893!.v_y,$get6122(shared_C_889,(f64(shared_n_891) - f64(1.0))));
if((shared_d_893!.v_s > f64(1.0)))(shared_p_888.px((f64(shared_d_893!.v_x) - f64(shared_ux_897)),(f64(shared_d_893!.v_y) - f64(shared_uy_899)),$get6123(shared_C_889,(f64(shared_n_891) - f64(2.0)))) , shared_p_888.px((f64(shared_d_893!.v_x) + f64(1.0)),shared_d_893!.v_y,$get6124(shared_C_889,(f64(shared_n_891) - f64(3.0)))));
shared_p_888.glow(shared_d_893!.v_x,shared_d_893!.v_y,(f64(3.0) + f64((f64(shared_d_893!.v_s) * f64(1.5)))),$get6125(shared_C_889,(f64(shared_n_891) - f64(2.0))),0.3);}}}}}
class Record1843{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1855{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1900{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1865{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5940:bool=false;
let $logical5949:f64=NaN;
let $logical5950:f64=NaN;
let $logical5969:bool=false;
let $nullish5977:f64=NaN;
let $nullish5978:f64=NaN;
let $logical5979:bool=false;
let $logical5980:bool=false;
let $logical5981:bool=false;
let $logical5982:bool=false;
let $logical5984:bool=false;
let $logical5986:bool=false;
let $logical5987:bool=false;
let $logical5988:bool=false;
let $logical6012:bool=false;
let $logical6027:bool=false;
let $logical6031:bool=false;
let $logical6033:bool=false;
let $logical6034:bool=false;
let $logical6037:bool=false;
let $logical6038:bool=false;
let $logical6050:bool=false;
let $logical6070:bool=false;
let $logical6083:bool=false;
let $logical6084:bool=false;
let $logical6085:bool=false;
let $logical6086:bool=false;
let $logical6088:bool=false;
let $nullish6094:f64=NaN;
let $logical6098:bool=false;
let $logical6099:bool=false;
let $logical6100:bool=false;
let $nullish6103:Array<f64>=changetype<Array<f64>>(0);
let $nullish6105:Array<f64>=changetype<Array<f64>>(0);
let $nullish6112:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical6116:bool=false;
let $logical6117:bool=false;
let $logical6120:f64=NaN;
let scene_ry_1244:f64=NaN;
let scene_rx_1242:f64=NaN;
let scene_y_1236:f64=NaN;
let scene_w_1142:f64=NaN;
let scene_crown_1096:((a0:Writer,a1:bool)=>void)=changetype<((a0:Writer,a1:bool)=>void)>(0);
let scene_steam_1085:((a0:f64,a1:f64,a2:bool)=>f64)=changetype<((a0:f64,a1:f64,a2:bool)=>f64)>(0);
let scene_tipOf_1066:((a0:Record1067)=>Array<f64>)=changetype<((a0:Record1067)=>Array<f64>)>(0);
let scene_spikeK_1059:(()=>f64)=changetype<(()=>f64)>(0);
let scene_crownH_1054:(()=>f64)=changetype<(()=>f64)>(0);
let scene_crownR_1049:(()=>f64)=changetype<(()=>f64)>(0);
let scene_gobY_1044:(()=>f64)=changetype<(()=>f64)>(0);
let scene_heat_1039:(()=>f64)=changetype<(()=>f64)>(0);
let scene_width_1030:(()=>f64)=changetype<(()=>f64)>(0);
let scene_level_1025:(()=>f64)=changetype<(()=>f64)>(0);
let scene_depth_1014:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_pitD_1009:(()=>f64)=changetype<(()=>f64)>(0);
let scene_pw_1004:(()=>f64)=changetype<(()=>f64)>(0);
let scene_hit_1002:bool=false;
let scene_t_1000:f64=NaN;
let scene_rag_991:Array<f64>=changetype<Array<f64>>(0);
let scene_spikes_982:Array<Record1067>=changetype<Array<Record1067>>(0);
let scene_pops_980:Array<Record4687|null>=changetype<Array<Record4687|null>>(0);
let scene_wisps_978:Array<Record923|null>=changetype<Array<Record923|null>>(0);
let scene_stains_976:Array<Record4601>=changetype<Array<Record4601>>(0);
let scene_lights_974:Lights=changetype<Lights>(0);
let scene_drops_972:shared_Class836=changetype<shared_Class836>(0);
let scene_ps_970:Particles=changetype<Particles>(0);
let scene_STEAM_968:f64=NaN;
let scene_BURNT_966:f64=NaN;
let scene_SCORCH_964:f64=NaN;
let scene_R_957:Rng=changetype<Rng>(0);
let scene_C_955:Array<f64>=changetype<Array<f64>>(0);
let scene_o_953:Record1279=changetype<Record1279>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical5940=(numbers_t_415 <= f64(numbers_t0_416)),$logical5940?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5941((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object5942()):Array<Array<f64>|null>{const $bind5943:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind5943.v_jag)?0.22:$bind5943.v_jag);let shape_depth_485:f64=(isNaN($bind5943.v_depth)?5.0:$bind5943.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get5944(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind5946:Array<f64>|null=$get5945(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind5946![0];let shape_ay_498:f64=$bind5946![1];const $bind5948:Array<f64>|null=$get5947(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind5948![0];let shape_by_503:f64=$bind5948![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push5952(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical5949=shape_L_509,truth($logical5949)?$logical5949:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical5950=shape_L_509,truth($logical5950)?$logical5950:1.0)))))) * f64(shape_off_511))))],$get5951(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object5953()):Array<Array<Array<f64>|null>>{const $bind5954:Record514=$arg2;let shape_count_521:f64=(isNaN($bind5954.v_count)?3.0:$bind5954.v_count);let shape_len_523:f64=(isNaN($bind5954.v_len)?20.0:$bind5954.v_len);let shape_jag_525:f64=(isNaN($bind5954.v_jag)?0.3:$bind5954.v_jag);let shape_spread_527:f64=(isNaN($bind5954.v_spread)?0.9:$bind5954.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind5956:Array<f64>|null=$get5955(shape_path_519,shape_i_533);let shape_x_536:f64=$bind5956![0];let shape_y_538:f64=$bind5956![1];const $bind5958:Array<f64>|null=$get5957(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind5958![0];let shape_py_543:f64=$bind5958![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object5959(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from5964(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array5966((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get5967(support_R_707,(f64(support_n_709) - f64(2.0))):$get5968(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical5969=(support_r_739 <= f64(0.0)),$logical5969?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array5970((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get5971(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get5972(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get5973(support_R_750,(f64(support_n_752) - f64(3.0))):$get5974(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2686=$object5975()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array5976((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish5977=support_opts_786.v_a,(isNaN($nullish5977)?1.0:$nullish5977));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish5978=support_opts_786.v_glint,(isNaN($nullish5978)?-(1.0):$nullish5978));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical5982=($logical5980=($logical5979=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical5979?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical5980?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical5982?true:(($logical5981=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical5981?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get5983(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical5984=(support_glint_805 >= f64(0.0)),$logical5984?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get5985(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical5987=($logical5986=(support_u_816 >= f64(0.0)),$logical5986?(support_u_816 <= f64(1.0)):false),$logical5987?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn845($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_wisp_903(scene_p_929:Writer=changetype<Writer>(0),scene_q_930:Record923|null=changetype<Record923>(0),scene_t_931:f64=NaN,scene_col_932:f64=NaN):void{let scene_age_934:f64=(f64(scene_t_931) - f64(scene_q_930!.v_t0));let scene_u_936:f64=(f64(scene_age_934) / f64(scene_q_930!.v_life));
if(($logical5988=(scene_u_936 < f64(0.0)),$logical5988?true:(scene_u_936 >= f64(1.0))))return;
let scene_head_938:f64=(f64(scene_q_930!.v_rise) * f64(scene_age_934));let scene_tail_940:f64=Math.max(0.0,(f64(scene_head_938) - f64(scene_q_930!.v_len)));let scene_fade_942:f64=(f64(smooth(0.0,0.15,scene_u_936)) * f64(((f64(1.0) - f64(smooth(0.4,1.0,scene_u_936))))));
{let scene_h_944:f64=scene_tail_940;for(;(scene_h_944 <= f64(scene_head_938));(scene_h_944 += 0.5)){let scene_s_946:f64=(f64(((f64(scene_h_944) - f64(scene_tail_940)))) / f64(Math.max(1.0,(f64(scene_head_938) - f64(scene_tail_940)))));let scene_x_948:f64=(f64((f64(scene_q_930!.v_x) + f64((f64((f64(scene_q_930!.v_amp) * f64(sin((f64((f64(scene_h_944) * f64(scene_q_930!.v_k))) + f64(scene_q_930!.v_ph)))))) * f64(((f64(0.2) + f64(scene_s_946)))))))) + f64((f64(scene_q_930!.v_drift) * f64(scene_age_934))));
scene_p_929.blend(scene_x_948,(f64(scene_q_930!.v_y) - f64(scene_h_944)),scene_col_932,(f64((f64(scene_fade_942) * f64(sin((f64(Math.PI) * f64(scene_s_946)))))) * f64(0.42)));}}}
function scene_create_905($arg0:Record1279=changetype<Record1279>(0)):Record4341{scene_o_953=$arg0;scene_C_955=fit(scene_o_953.v_palette,8.0);scene_R_957=new Rng(scene_o_953.v_seed);let scene_floor_959:((a0:f64)=>f64)=scene_fn962;
scene_SCORCH_964=mix($get5989(scene_C_955,0.0),hex(-15986924.0),0.6);scene_BURNT_966=mix($get5990(scene_C_955,1.0),hex(-15721942.0),0.6);scene_STEAM_968=mix($get5991(scene_C_955,7.0),hex(-1643288.0),0.75);
scene_ps_970=new Particles(scene_R_957,scene_floor_959,[$get5997(scene_C_955,7.0),$get5998(scene_C_955,6.0),$get5999(scene_C_955,5.0),$get6000(scene_C_955,4.0)],0);
scene_drops_972=new shared_Class836(scene_floor_959);scene_lights_974=new Lights();scene_stains_976=[];scene_wisps_978=[];scene_pops_980=[];
scene_spikes_982=$from6003(13.0,scene_fn987);
scene_rag_991=$from6006(80.0,scene_fn996);
scene_t_1000=0.0;scene_hit_1002=false;
scene_pw_1004=scene_fn1007;
scene_pitD_1009=scene_fn1012;
scene_depth_1014=scene_fn1018;
scene_level_1025=scene_fn1028;
scene_width_1030=scene_fn1033;
scene_heat_1039=scene_fn1042;
scene_gobY_1044=scene_fn1047;
scene_crownR_1049=scene_fn1052;
scene_crownH_1054=scene_fn1057;
scene_spikeK_1059=scene_fn1062;
scene_tipOf_1066=scene_fn1070;
scene_steam_1085=scene_fn1091;
scene_crown_1096=scene_fn1100;
return $object6007(scene_fn1137,scene_fn1185,scene_fn1233);
return changetype<Record4341>(0);}
function scene_fn962($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn987(scene___988:f64=NaN,scene_i_989:f64=NaN):Record1067{return ($object6008((f64((f64(((f64(scene_i_989) / f64(13.0)))) * f64(TAU))) + f64(scene_R_957.range(-(0.18),0.18))),scene_R_957.range(4.0,10.0),scene_R_957.range(0.85,1.12),false));
return changetype<Record1067>(0);}
function scene_fn996(scene___997:f64=NaN,scene_i_998:f64=NaN):f64{return (f64(rand(scene_i_998,scene_o_953.v_seed,5.0)) - f64(0.5));
return NaN;}
function scene_fn1007():f64{return (f64((f64(scene_W_919) * f64(ease_outCubic(clamp((f64(((f64(scene_t_1000) - f64(scene_HIT_907)))) / f64(scene_SPREAD_913))))))) * f64(1.02));
return NaN;}
function scene_fn1012():f64{return (f64(scene_PIT_921) * f64(ease_outCubic(clamp((f64(((f64(scene_t_1000) - f64(scene_HIT_907)))) / f64(1.1))))));
return NaN;}
function scene_fn1018(scene_x_1019:f64=NaN):f64{let scene_w_1021:f64=scene_pw_1004();let scene_d_1023:f64=(f64(Math.abs(scene_x_1019)) / f64(Math.max(1.0,scene_w_1021)));
return ((scene_d_1023 >= f64(1.0))?-(1.0):(f64((f64(scene_pitD_1009()) * f64(Math.sqrt((f64(1.0) - f64((f64(scene_d_1023) * f64(scene_d_1023)))))))) + f64((f64($get6009(scene_rag_991,(f64(((f64(round(scene_x_1019)) + f64(200.0)))) % f64(80.0)))) * f64(0.9)))));
return NaN;}
function scene_fn1028():f64{return (((scene_t_1000 < f64(scene_HIT_907))?0.0:(f64(-(1.6)) + f64((f64(((f64(scene_PIT_921) + f64(1.6)))) * f64(ease_inQuad(smooth(scene_DRY_915,scene_GONE_917,scene_t_1000))))))));
return NaN;}
function scene_fn1033():f64{let scene_L_1035:f64=scene_level_1025();let scene_w_1037:f64=scene_pw_1004();
return ((scene_L_1035 <= f64(0.0))?scene_w_1037:(f64(scene_w_1037) * f64(Math.sqrt(Math.max(0.0,(f64(1.0) - f64(pow(((f64(scene_L_1035) / f64(Math.max(0.1,scene_pitD_1009())))),2.0))))))));
return NaN;}
function scene_fn1042():f64{return (f64(smooth(scene_HIT_907,(f64(scene_HIT_907) + f64(0.3)),scene_t_1000)) * f64(((f64(1.0) - f64(smooth((f64(scene_GONE_917) - f64(0.3)),(f64(scene_GONE_917) + f64(0.25)),scene_t_1000))))));
return NaN;}
function scene_fn1047():f64{return (f64((f64(scene_Y0_909) + f64((f64(scene_V0_911) * f64(scene_t_1000))))) + f64((f64((f64((f64(0.5) * f64(950.0))) * f64(scene_t_1000))) * f64(scene_t_1000))));
return NaN;}
function scene_fn1052():f64{return (f64(4.0) + f64((f64(11.0) * f64(ease_outCubic(clamp((f64(((f64(scene_t_1000) - f64(scene_HIT_907)))) / f64(0.16))))))));
return NaN;}
function scene_fn1057():f64{return (f64(5.0) * f64(sin((f64(Math.PI) * f64(clamp((f64(((f64(scene_t_1000) - f64(scene_HIT_907)))) / f64(0.26))))))));
return NaN;}
function scene_fn1062():f64{let scene_u_1064:f64=clamp((f64(((f64((f64(scene_t_1000) - f64(scene_HIT_907))) - f64(0.015)))) / f64(0.26)));
return sin((f64(Math.PI) * f64(pow(scene_u_1064,0.6))));
return NaN;}
function scene_fn1070(scene_s_1071:Record1067=changetype<Record1067>(0)):Array<f64>{let scene_r_1073:f64=(f64(scene_crownR_1049()) * f64(scene_s_1071.v_r));let scene_h_1075:f64=scene_crownH_1054();let scene_sn_1077:f64=sin(scene_s_1071.v_a);let scene_sh_1079:f64=(f64(scene_s_1071.v_h) * f64(scene_spikeK_1059()));
let scene_bx_1081:f64=(f64(cos(scene_s_1071.v_a)) * f64(scene_r_1073));let scene_by_1083:f64=(f64((f64((f64(scene_sn_1077) * f64(scene_r_1073))) * f64(0.3))) - f64((f64(scene_h_1075) * f64(((f64(0.75) + f64((f64(0.25) * f64(Math.abs(scene_sn_1077))))))))));
return [scene_bx_1081,scene_by_1083,(f64(scene_bx_1081) + f64((f64((f64(cos(scene_s_1071.v_a)) * f64(scene_sh_1079))) * f64(0.55)))),(f64(scene_by_1083) - f64(scene_sh_1079))];
return changetype<Array<f64>>(0);}
function scene_fn1091(scene_x_1092:f64=NaN,scene_y_1093:f64=NaN,scene_big_1094:bool=false):f64{return scene_wisps_978.push($object6010(scene_x_1092,scene_y_1093,scene_t_1000,Math.min((f64(scene_R_957.range(0.5,0.9)) * f64(((scene_big_1094?1.3:1.0)))),(f64((f64(2.8) - f64(0.05))) - f64(scene_t_1000))),scene_R_957.range(22.0,32.0),(f64(scene_R_957.range(5.0,10.0)) * f64(((scene_big_1094?1.4:1.0)))),scene_R_957.range(1.0,2.5),scene_R_957.range(0.35,0.6),scene_R_957.range(0.0,TAU),scene_R_957.range(-(4.0),4.0)));
return NaN;}
function scene_fn1100(scene_p_1101:Writer=changetype<Writer>(0),scene_back_1102:bool=false):void{if(($logical6012=(scene_t_1000 < f64(scene_HIT_907)),$logical6012?true:(scene_t_1000 > f64((f64(scene_HIT_907) + f64(0.27))))))return;
let scene_r_1104:f64=scene_crownR_1049();let scene_h_1106:f64=scene_crownH_1054();let scene_ry_1108:f64=(f64(scene_r_1104) * f64(0.3));
{let scene_x_1110:f64=Math.floor(-(scene_r_1104));for(;(scene_x_1110 <= f64(Math.ceil(scene_r_1104)));scene_x_1110++){let scene_c_1112:f64=(f64(((f64(scene_x_1110) + f64(0.5)))) / f64(scene_r_1104));
if((Math.abs(scene_c_1112) > f64(1.0)))continue;
let scene_e_1114:f64=Math.sqrt((f64(1.0) - f64((f64(scene_c_1112) * f64(scene_c_1112)))));let scene_yb_1116:f64=(f64(((scene_back_1102?-(scene_ry_1108):scene_ry_1108))) * f64(scene_e_1114));let scene_hh_1118:f64=(f64(scene_h_1106) * f64(((f64(0.75) + f64((f64(0.25) * f64(scene_e_1114)))))));
{let scene_y_1120:f64=Math.floor((f64(scene_yb_1116) - f64(scene_hh_1118)));for(;(scene_y_1120 <= f64(round(scene_yb_1116)));scene_y_1120++){let scene_rim_1122:bool=(scene_y_1120 == Math.floor((f64(scene_yb_1116) - f64(scene_hh_1118))));
if(scene_rim_1122)scene_p_1101.px(scene_x_1110,scene_y_1120,(scene_back_1102?$get6013(scene_C_955,5.0):((scene_c_1112 < f64(0.1))?$get6014(scene_C_955,7.0):$get6015(scene_C_955,6.0))));else scene_p_1101.blend(scene_x_1110,scene_y_1120,$get6016(scene_C_955,(f64((((scene_c_1112 < f64(-(0.25)))?5.0:((scene_c_1112 > f64(0.45))?3.0:4.0)))) - f64(((scene_back_1102?1.0:0.0))))),(scene_back_1102?0.55:0.7));}}}}
{const $items6017=scene_spikes_982;for(let $i6018:i32=0;$i6018<$items6017.length;$i6018++){let scene_s_1124:Record1067=$items6017[$i6018];{if(((sin(scene_s_1124.v_a) < f64(0.0)) != scene_back_1102))continue;
const $bind6019:Array<f64>=scene_tipOf_1066(scene_s_1124);let scene_bx_1127:f64=$bind6019[0];let scene_by_1129:f64=$bind6019[1];let scene_tx_1131:f64=$bind6019[2];let scene_ty_1133:f64=$bind6019[3];
scene_p_1101.line(scene_bx_1127,scene_by_1129,scene_tx_1131,scene_ty_1133,(scene_back_1102?$get6020(scene_C_955,4.0):$get6021(scene_C_955,6.0)));
scene_p_1101.line((f64(scene_bx_1127) + f64(1.0)),scene_by_1129,(f64((f64(((f64(scene_bx_1127) + f64(scene_tx_1131)))) / f64(2.0))) + f64(0.5)),(f64(((f64(scene_by_1129) + f64(scene_ty_1133)))) / f64(2.0)),(scene_back_1102?$get6022(scene_C_955,3.0):$get6023(scene_C_955,5.0)));
if(!(scene_s_1124.v_shed))(scene_p_1101.px(scene_tx_1131,(f64(scene_ty_1133) - f64(1.0)),(scene_back_1102?$get6024(scene_C_955,5.0):$get6025(scene_C_955,7.0))) , scene_p_1101.px((f64(scene_tx_1131) + f64(1.0)),(f64(scene_ty_1133) - f64(1.0)),$get6026(scene_C_955,5.0)));}}}}
function scene_fn1137(scene_dt_1138:f64=NaN):void{(scene_t_1000 += scene_dt_1138);
let scene_f_1140:f64=Math.min(1.0,(f64(scene_dt_1138) * f64(120.0)));scene_w_1142=scene_width_1030();
if(($logical6027=!(scene_hit_1002),$logical6027?(scene_t_1000 >= f64(scene_HIT_907)):false)){(scene_hit_1002 = true);
scene_lights_974.add(0.0,-(4.0),28.0,WHITE,0.6,0.08);
scene_lights_974.add(0.0,-(10.0),56.0,$get6028(scene_C_955,5.0),0.5,0.6);
{let scene_i_1144:f64=0.0;for(;(scene_i_1144 < f64(26.0));scene_i_1144++){let scene_a_1146:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_957.range(-(1.35),1.35)));let scene_sp_1148:f64=scene_R_957.range(60.0,250.0);
scene_drops_972.add(scene_R_957.range(-(3.0),3.0),-(2.0),(f64(cos(scene_a_1146)) * f64(scene_sp_1148)),(f64(sin(scene_a_1146)) * f64(scene_sp_1148)),(scene_R_957.chance(0.3)?2.0:1.0));}}
{let scene_i_1150:f64=0.0;for(;(scene_i_1150 < f64(10.0));scene_i_1150++){let scene_a_1152:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_957.range(-(1.2),1.2)));let scene_sp_1154:f64=scene_R_957.range(120.0,260.0);
scene_ps_970.spawn(0.0,0.0,-(2.0),(f64(cos(scene_a_1152)) * f64(scene_sp_1154)),(f64(sin(scene_a_1152)) * f64(scene_sp_1154)),scene_R_957.range(0.12,0.3));}}
{let scene_i_1156:f64=0.0;for(;(scene_i_1156 < f64(5.0));scene_i_1156++)scene_steam_1085(scene_R_957.range(-(10.0),10.0),-(scene_R_957.range(2.0,6.0)),true);}}
if(scene_hit_1002){const $items6029=scene_spikes_982;for(let $i6030:i32=0;$i6030<$items6029.length;$i6030++){let scene_s_1158:Record1067=$items6029[$i6030];if(($logical6031=!(scene_s_1158.v_shed),$logical6031?(scene_t_1000 > f64((f64(scene_HIT_907) + f64(0.09)))):false)){(scene_s_1158.v_shed = true);
const $bind6032:Array<f64>=scene_tipOf_1066(scene_s_1158);let scene_tx_1161:f64=$bind6032[2];let scene_ty_1163:f64=$bind6032[3];
scene_drops_972.add(scene_tx_1161,(f64(scene_ty_1163) - f64(1.0)),(f64(cos(scene_s_1158.v_a)) * f64(scene_R_957.range(30.0,80.0))),-(scene_R_957.range(50.0,130.0)),(scene_R_957.chance(0.4)?2.0:1.0));}}}
scene_drops_972.update(scene_dt_1138,scene_fn1167);
let scene_lv_1170:f64=scene_level_1025();let scene_w2_1172:f64=scene_width_1030();
if(($logical6034=($logical6033=(scene_t_1000 > f64((f64(scene_HIT_907) + f64(0.15)))),$logical6033?(scene_t_1000 < f64(scene_GONE_917)):false),$logical6034?(scene_w2_1172 > f64(2.0)):false)){if(scene_R_957.chance((f64(0.3) * f64(scene_f_1140)))){let scene_x_1174:f64=(f64(scene_R_957.range(-(0.85),0.85)) * f64(scene_w2_1172));let scene_y_1176:f64=(f64(Math.min(scene_lv_1170,scene_depth_1014(scene_x_1174))) - f64(1.0));
scene_pops_980.push($object6035(scene_x_1174,scene_y_1176,scene_t_1000));
{let scene_j_1178:f64=0.0;for(;(scene_j_1178 < f64(scene_R_957.int(1.0,3.0)));scene_j_1178++)scene_drops_972.add(scene_x_1174,Math.min((f64(scene_y_1176) - f64(1.0)),-(1.0)),scene_R_957.range(-(40.0),40.0),-(scene_R_957.range(50.0,110.0)),1.0);}}
if(scene_R_957.chance((f64(0.14) * f64(scene_f_1140))))scene_steam_1085((f64(scene_R_957.range(-(0.9),0.9)) * f64(scene_w2_1172)),(f64(Math.min(scene_lv_1170,0.0)) - f64(1.0)),scene_R_957.chance(0.25));}
if(($logical6038=($logical6037=(scene_t_1000 > f64((f64(scene_GONE_917) - f64(0.2)))),$logical6037?(scene_t_1000 < f64((f64(2.8) - f64(0.5)))):false),$logical6038?scene_R_957.chance((f64(0.08) * f64(scene_f_1140))):false))scene_steam_1085((f64(scene_R_957.range(-(0.7),0.7)) * f64(scene_pw_1004())),0.0,false);
{let scene_i_1180:f64=(f64(scene_pops_980.length) - f64(1.0));for(;(scene_i_1180 >= f64(0.0));scene_i_1180--)if(((f64(scene_t_1000) - f64($get6039(scene_pops_980,scene_i_1180)!.v_t0)) > f64(0.1)))scene_pops_980.splice(i32(scene_i_1180),i32(1.0));}
{let scene_i_1182:f64=(f64(scene_wisps_978.length) - f64(1.0));for(;(scene_i_1182 >= f64(0.0));scene_i_1182--)if(((f64(scene_t_1000) - f64($get6040(scene_wisps_978,scene_i_1182)!.v_t0)) > f64($get6041(scene_wisps_978,scene_i_1182)!.v_life)))scene_wisps_978.splice(i32(scene_i_1182),i32(1.0));}
scene_ps_970.update(scene_dt_1138);
scene_lights_974.update(scene_dt_1138);}
function scene_fn1167(scene_d_1168:Record3108|null=changetype<Record3108>(0),$arg1:f64=NaN):void{if((Math.abs(scene_d_1168!.v_x) > f64(scene_pw_1004())))scene_stains_976.push($object6042(scene_d_1168!.v_x,scene_t_1000,(f64((f64(scene_d_1168!.v_s) * f64(0.8))) + f64(scene_R_957.range(0.3,1.2)))));
if((scene_t_1000 < f64(scene_GONE_917)))scene_steam_1085(scene_d_1168!.v_x,-(1.0),false);}
function scene_fn1185(scene_p_1186:Writer=changetype<Writer>(0)):void{let scene_fade_1188:f64=(f64(1.0) - f64(smooth((f64(2.8) - f64(0.6)),(f64(2.8) - f64(0.08)),scene_t_1000)));let scene_hk_1190:f64=scene_heat_1039();let scene_w_1192:f64=scene_pw_1004();let scene_lv_1194:f64=scene_level_1025();
{const $items6044=scene_stains_976;for(let $i6045:i32=0;$i6045<$items6044.length;$i6045++){let scene_s_1196:Record4601=$items6044[$i6045];{let scene_age_1198:f64=(f64(scene_t_1000) - f64(scene_s_1196.v_t0));let scene_k_1200:f64=(f64(1.0) - f64(smooth(1.0,1.8,scene_age_1198)));let scene_c_1202:f64=((scene_age_1198 < f64(0.15))?$get6046(scene_C_955,7.0):((scene_age_1198 < f64(0.5))?$get6047(scene_C_955,6.0):((scene_age_1198 < f64(0.9))?$get6048(scene_C_955,4.0):scene_BURNT_966)));
{let scene_x_1204:f64=Math.floor((f64(scene_s_1196.v_x) - f64(scene_s_1196.v_w)));for(;(scene_x_1204 <= f64(Math.ceil((f64(scene_s_1196.v_x) + f64(scene_s_1196.v_w)))));scene_x_1204++)scene_p_1186.dot(scene_x_1204,0.0,((Math.abs((f64(scene_x_1204) - f64(scene_s_1196.v_x))) < f64((f64(scene_s_1196.v_w) * f64(0.5))))?scene_SCORCH_964:scene_c_1202),(f64(scene_k_1200) * f64(scene_fade_1188)));}
if((scene_age_1198 < f64(0.5)))scene_p_1186.glow(scene_s_1196.v_x,-(1.0),5.0,$get6049(scene_C_955,5.0),(f64(0.3) * f64(((f64(1.0) - f64((f64(scene_age_1198) / f64(0.5))))))));}}}
scene_crown_1096(scene_p_1186,true);
if(($logical6050=(scene_t_1000 > f64(scene_HIT_907)),$logical6050?(scene_w_1192 > f64(1.0)):false)){{let scene_x_1206:f64=(f64(Math.floor(-(scene_w_1192))) - f64(1.0));for(;(scene_x_1206 <= f64((f64(Math.ceil(scene_w_1192)) + f64(1.0))));scene_x_1206++){let scene_dp_1208:f64=scene_depth_1014((f64(scene_x_1206) + f64(0.5)));
if((scene_dp_1208 < f64(0.0)))continue;
let scene_bottom_1210:f64=Math.max(0.0,round(scene_dp_1208));let scene_edge_1212:bool=((f64(Math.abs((f64(scene_x_1206) + f64(0.5)))) / f64(scene_w_1192)) > f64(0.88));
{let scene_y_1214:f64=0.0;for(;(scene_y_1214 <= f64(scene_bottom_1210));scene_y_1214++)scene_p_1186.dot(scene_x_1206,scene_y_1214,((scene_y_1214 == scene_bottom_1210)?(((scene_hk_1190 > f64(0.5))?$get6051(scene_C_955,6.0):((scene_hk_1190 > f64(0.15))?$get6052(scene_C_955,4.0):scene_BURNT_966))):scene_SCORCH_964),scene_fade_1188);}
scene_p_1186.dot(scene_x_1206,(f64(scene_bottom_1210) + f64(1.0)),((scene_hk_1190 > f64(0.5))?$get6053(scene_C_955,5.0):((scene_hk_1190 > f64(0.15))?$get6054(scene_C_955,3.0):scene_SCORCH_964)),(f64(scene_fade_1188) * f64(0.8)));
if(scene_edge_1212)scene_p_1186.dot(scene_x_1206,-(1.0),((scene_hk_1190 > f64(0.4))?$get6055(scene_C_955,7.0):((scene_hk_1190 > f64(0.1))?$get6056(scene_C_955,5.0):scene_BURNT_966)),scene_fade_1188);}}
{const $items6057=[-(1.0),1.0];for(let $i6058:i32=0;$i6058<$items6057.length;$i6058++){let scene_sd_1216:f64=$items6057[$i6058];scene_p_1186.glow((f64(scene_sd_1216) * f64(scene_w_1192)),-(1.0),8.0,$get6059(scene_C_955,6.0),(f64(0.45) * f64(scene_hk_1190)));}}
if((scene_t_1000 < f64(scene_GONE_917))){let scene_x_1218:f64=Math.floor(-(scene_w_1192));for(;(scene_x_1218 <= f64(Math.ceil(scene_w_1192)));scene_x_1218++){let scene_dp_1220:f64=scene_depth_1014((f64(scene_x_1218) + f64(0.5)));
if((scene_dp_1220 < f64(0.0)))continue;
let scene_d_1222:f64=(f64(Math.abs((f64(scene_x_1218) + f64(0.5)))) / f64(scene_w_1192));let scene_dome_1224:f64=((scene_lv_1194 < f64(0.0))?round((f64(scene_lv_1194) * f64(Math.sqrt(Math.max(0.0,(f64(1.0) - f64((f64(scene_d_1222) * f64(scene_d_1222))))))))):round(scene_lv_1194));let scene_bottom_1226:f64=round(scene_dp_1220);
if((scene_dome_1224 > f64(scene_bottom_1226)))continue;
let scene_n_1228:f64=(f64(noise((f64((f64(scene_x_1218) * f64(0.25))) - f64((f64(scene_t_1000) * f64(2.4)))),3.0)) + f64((f64(noise((f64((f64(scene_x_1218) * f64(0.1))) + f64((f64(scene_t_1000) * f64(1.4)))),5.0)) * f64(0.6))));
{let scene_y_1230:f64=scene_dome_1224;for(;(scene_y_1230 <= f64(scene_bottom_1226));scene_y_1230++)scene_p_1186.px(scene_x_1218,scene_y_1230,((scene_y_1230 == scene_dome_1224)?(((scene_n_1228 > f64(0.7))?$get6060(scene_C_955,7.0):$get6061(scene_C_955,6.0))):((scene_y_1230 == (f64(scene_dome_1224) + f64(1.0)))?(((scene_n_1228 > f64(0.2))?$get6062(scene_C_955,5.0):$get6063(scene_C_955,4.0))):((scene_y_1230 >= f64(scene_bottom_1226))?$get6064(scene_C_955,3.0):$get6065(scene_C_955,4.0)))));}}}
scene_p_1186.glow(0.0,-(6.0),(f64((f64(scene_w_1192) * f64(1.4))) + f64(10.0)),$get6066(scene_C_955,4.0),(f64((f64(0.3) * f64(scene_hk_1190))) * f64(((f64(0.85) + f64((f64(0.15) * f64(sin((f64(scene_t_1000) * f64(9.0)))))))))));
scene_p_1186.glow(0.0,1.0,(f64(scene_w_1192) * f64(0.9)),$get6067(scene_C_955,6.0),(f64(0.2) * f64(scene_hk_1190)));}
scene_ps_970.draw(1);}
function scene_fn1233(scene_p_1234:Writer=changetype<Writer>(0)):void{if((scene_t_1000 < f64(scene_HIT_907))){scene_y_1236=scene_gobY_1044();let scene_v_1238:f64=(f64(scene_V0_911) + f64((f64(950.0) * f64(scene_t_1000))));let scene_st_1240:f64=(f64(1.0) + f64((f64(scene_v_1238) * f64(0.0022))));scene_rx_1242=(f64(2.6) / f64(Math.sqrt(scene_st_1240)));scene_ry_1244=(f64(2.8) * f64(scene_st_1240));
scene_p_1234.shade((f64(-(scene_rx_1242)) - f64(1.0)),(f64((f64(scene_y_1236) - f64(scene_ry_1244))) - f64(4.0)),(f64(scene_rx_1242) + f64(1.0)),(f64((f64(scene_y_1236) + f64(scene_ry_1244))) + f64(1.0)),scene_fn1250);
scene_p_1234.px(-(1.0),(f64(scene_y_1236) - f64((f64(scene_ry_1244) * f64(0.3)))),WHITE);
{let scene_i_1263:f64=1.0;for(;(scene_i_1263 <= f64(3.0));scene_i_1263++)scene_p_1234.dot(0.0,(f64((f64((f64(scene_y_1236) - f64(scene_ry_1244))) - f64(2.0))) - f64((f64(scene_i_1263) * f64(4.0)))),$get6068(scene_C_955,5.0),(f64(1.0) - f64((f64(scene_i_1263) * f64(0.25)))));}
scene_p_1234.glow(0.0,scene_y_1236,10.0,$get6069(scene_C_955,5.0),0.45);}
scene_crown_1096(scene_p_1234,false);
let scene_e_1265:f64=(f64(scene_t_1000) - f64(scene_HIT_907));
if(($logical6070=(scene_e_1265 >= f64(0.0)),$logical6070?(scene_e_1265 < f64(0.07)):false)){let scene_k_1267:f64=(f64(1.0) - f64((f64(scene_e_1265) / f64(0.07))));
scene_p_1234.ellipse(0.0,-(2.0),(f64(6.0) + f64((f64(6.0) * f64(((f64(1.0) - f64(scene_k_1267))))))),2.5,((scene_k_1267 > f64(0.5))?WHITE:$get6071(scene_C_955,7.0)));
sparkle(scene_p_1234,0.0,-(4.0),(f64(8.0) * f64(scene_k_1267)),$get6072(scene_C_955,7.0),$get6073(scene_C_955,6.0),0.6);}
{const $items6074=scene_pops_980;for(let $i6075:i32=0;$i6075<$items6074.length;$i6075++){let scene_q_1269:Record4687|null=$items6074[$i6075];{let scene_k_1271:f64=(f64(((f64(scene_t_1000) - f64(scene_q_1269!.v_t0)))) / f64(0.1));
scene_p_1234.px(scene_q_1269!.v_x,scene_q_1269!.v_y,WHITE);
{const $items6076=[[1.0,0.0],[-(1.0),0.0],[0.0,-(1.0)]];for(let $i6077:i32=0;$i6077<$items6076.length;$i6077++){const $bind6078:Array<f64>=$items6076[$i6077];let scene_dx_1274:f64=$bind6078[0];let scene_dy_1276:f64=$bind6078[1];scene_p_1234.dot((f64(scene_q_1269!.v_x) + f64((f64(scene_dx_1274) * f64(((f64(1.0) + f64((f64(scene_k_1271) * f64(2.0))))))))),(f64(scene_q_1269!.v_y) + f64((f64(scene_dy_1276) * f64(((f64(1.0) + f64((f64(scene_k_1271) * f64(2.0))))))))),$get6079(scene_C_955,7.0),(f64(1.0) - f64(scene_k_1271)));}}
scene_p_1234.glow(scene_q_1269!.v_x,scene_q_1269!.v_y,4.0,$get6080(scene_C_955,6.0),(f64(0.4) * f64(((f64(1.0) - f64(scene_k_1271))))));}}}
{const $items6081=scene_wisps_978;for(let $i6082:i32=0;$i6082<$items6081.length;$i6082++){let scene_q_1278:Record923|null=$items6081[$i6082];scene_wisp_903(scene_p_1234,scene_q_1278,scene_t_1000,scene_STEAM_968);}}
scene_drops_972.draw(scene_p_1234,scene_C_955);
scene_ps_970.draw(0);
scene_lights_974.draw();}
function scene_fn1250(scene_x_1251:f64=NaN,scene_yy_1252:f64=NaN,scene_out_1253:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1255:f64=(f64(scene_x_1251) / f64(scene_rx_1242));let scene_dy_1257:f64=(f64(((f64(scene_yy_1252) - f64(scene_y_1236)))) / f64(scene_ry_1244));let scene_tail_1259:bool=($logical6084=($logical6083=(scene_dy_1257 < f64(0.0)),$logical6083?(Math.abs(scene_x_1251) < f64((f64((f64(scene_rx_1242) * f64(((f64(1.0) + f64((f64(scene_dy_1257) * f64(0.9)))))))) + f64(0.4)))):false),$logical6084?(scene_dy_1257 > f64(-(1.7))):false);
let scene_d_1261:f64=(f64((f64(scene_dx_1255) * f64(scene_dx_1255))) + f64((f64(scene_dy_1257) * f64(scene_dy_1257))));
if(($logical6085=(scene_d_1261 > f64(1.25)),$logical6085?!(scene_tail_1259):false))return NaN;
(scene_out_1253.c = (($logical6086=(scene_d_1261 > f64(1.0)),$logical6086?!(scene_tail_1259):false)?$get6087(scene_C_955,2.0):(($logical6088=(scene_dx_1255 < f64(-(0.2))),$logical6088?(scene_dy_1257 < f64(-(0.1))):false)?$get6089(scene_C_955,7.0):((scene_dy_1257 > f64(0.45))?$get6090(scene_C_955,4.0):$get6091(scene_C_955,5.0)))));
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
let support_PF_615:Record1843=$object6092(1.0,2.0,4.0);
let support_B_617:Record1855=$object6093(0.0,1.0,2.0);
let scene_HIT_907:f64=0.3;let scene_Y0_909:f64=-(62.0);let scene_V0_911:f64=60.0;let scene_SPREAD_913:f64=0.4;let scene_DRY_915:f64=0.7;let scene_GONE_917:f64=2.2;let scene_W_919:f64=30.0;let scene_PIT_921:f64=5.0;
function $array5941(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5942():Record473{const r=new Record473();return r;}
function $get5944(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5945(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5947(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5951(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push5952(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5953():Record514{const r=new Record514();return r;}
function $get5955(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5957(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5959(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5962(a0:f64):Record1766{const r=new Record1766();r.v_length=a0;return r;}
function $from5964(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5966(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5967(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5968(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5970(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5971(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5972(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5973(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5974(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5975():Record2686{const r=new Record2686();return r;}
function $array5976(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5983(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5985(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5989(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5990(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5991(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5993(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5994(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5995(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5996(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5992(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3595{const r=new Record3595();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get5997(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5998(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5999(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6000(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6001(a0:f64):Record3644{const r=new Record3644();r.v_length=a0;return r;}
function $from6003(n:f64,cb:((a0:f64,a1:f64)=>Record1067)):Array<Record1067>{const out=new Array<Record1067>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object6004(a0:f64):Record3686{const r=new Record3686();r.v_length=a0;return r;}
function $from6006(n:f64,cb:((a0:f64,a1:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object6007(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4341{const r=new Record4341();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object6008(a0:f64,a1:f64,a2:f64,a3:bool):Record1067{const r=new Record1067();r.v_a=a0;r.v_h=a1;r.v_r=a2;r.v_shed=a3;r.has_v_shed=true;return r;}
function $get6009(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6010(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64):Record923|null{const r=new Record923();r.v_x=a0;r.v_y=a1;r.v_t0=a2;r.v_life=a3;r.v_rise=a4;r.v_len=a5;r.v_amp=a6;r.v_k=a7;r.v_ph=a8;r.v_drift=a9;return r;}
function $get6013(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6014(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6015(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6016(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6020(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6021(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6022(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6023(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6024(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6025(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6026(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6028(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6035(a0:f64,a1:f64,a2:f64):Record4687|null{const r=new Record4687();r.v_x=a0;r.v_y=a1;r.v_t0=a2;return r;}
function $get6039(a:Array<Record4687|null>,i:f64):Record4687|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4687>(0);}
function $get6040(a:Array<Record923|null>,i:f64):Record923|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record923>(0);}
function $get6041(a:Array<Record923|null>,i:f64):Record923|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record923>(0);}
function $object6042(a0:f64,a1:f64,a2:f64):Record4601{const r=new Record4601();r.v_x=a0;r.v_t0=a1;r.v_w=a2;return r;}
function $get6046(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6047(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6048(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6049(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6051(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6052(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6053(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6054(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6055(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6056(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6059(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6060(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6061(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6062(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6063(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6064(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6065(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6066(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6067(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6068(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6069(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6071(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6072(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6073(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6079(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6080(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6087(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6089(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6090(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6091(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6092(a0:f64,a1:f64,a2:f64):Record1843{const r=new Record1843();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6093(a0:f64,a1:f64,a2:f64):Record1855{const r=new Record1855();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6095(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1900|null,a12:f64,a13:f64):Record1900|null{const r=new Record1900();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6097(a:Array<Record1900|null>,i:f64):Record1900|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1900>(0);}
function $array6104(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6106(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6107(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6108(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6109(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6110(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6111():Record1865{const r=new Record1865();return r;}
function $object6113(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3108|null{const r=new Record3108();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_s=a4;r.v_delay=a5;return r;}
function $get6115(a:Array<Record3108|null>,i:f64):Record3108|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record3108>(0);}
function $get6121(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6122(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6123(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6124(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6125(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
let savedFx:Record4341=changetype<Record4341>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1279();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_905(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
