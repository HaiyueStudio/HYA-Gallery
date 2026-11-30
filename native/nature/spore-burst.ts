// Native port of nature/spore-burst; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1650{v_length:f64=NaN;}
class Record2570{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1157{v_palette:Array<f64>=changetype<Array<f64>>(0);v_cap:Array<f64>=changetype<Array<f64>>(0);v_stem:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3933{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record4084{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record895{v_t0:f64=NaN;v_x:f64=NaN;v_vx:f64=NaN;v_seed:f64=NaN;v_y:f64=NaN;v_vy:f64=NaN;v_rise:f64=NaN;v_end:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;}
class Record3278{v_x:f64=NaN;v_y:f64=NaN;v_r:f64=NaN;v_a:f64=NaN;v_u:f64=NaN;}
class support_Class619{v_list:Array<Record1784|null>=changetype<Array<Record1784|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1749=$object5421()){(this.v_list = []);
(this.v_ground = ($nullish5422=support_opts_625.v_ground,($nullish5422==null?(support_fn628):$nullish5422)));}
add(support_b_635:Record1784|null=changetype<Record1784>(0)):void{let support_life_637:f64=($nullish5404=support_b_635!.v_life,(isNaN($nullish5404)?1.0:$nullish5404));
this.v_list.push($object5405(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1784|null=$get5407(this.v_list,support_i_649);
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
if(($logical5409=($logical5408=(support_b_651!.v_g <= f64(0.0)),$logical5408?true:(support_b_651!.v_y < f64(support_floor_653))),$logical5409?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical5410=(support_b_651!.v_bounce > f64(0.0)),$logical5410?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items5411=this.v_list;for(let $i5412:i32=0;$i5412<$items5411.length;$i5412++){let support_b_663:Record1784|null=$items5411[$i5412];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array5414(((($nullish5415=support_b_663!.v_ramp,($nullish5415==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5415))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get5416(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get5417(support_R_673,(f64(support_n_675) - f64(1.0))):$get5418(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get5419(support_R_673,(f64(support_n_675) - f64(3.0))):$get5420(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class shared_Class858{v_list:Array<Record895|null>=changetype<Array<Record895|null>>(0);v_n:f64=NaN;constructor(){(this.v_list = []);
(this.v_n = 0.0);}
add(shared_t_877:f64=NaN,shared_x_878:f64=NaN,shared_y_879:f64=NaN,shared_vx_880:f64=NaN,shared_vy_881:f64=NaN,shared_r0_882:f64=NaN,shared_r1_883:f64=NaN,shared_end_884:f64=NaN,shared_rise_885:f64=0.0):void{this.v_list.push($object5423(shared_x_878,shared_y_879,shared_vx_880,shared_vy_881,shared_r0_882,shared_r1_883,shared_t_877,shared_end_884,shared_rise_885,(f64(((f64(this.v_n++) * f64(37.7)))) % f64(100.0))));}
prune(shared_t_892:f64=NaN):void{{let shared_i_894:f64=(f64(this.v_list.length) - f64(1.0));for(;(shared_i_894 >= f64(0.0));shared_i_894--)if((shared_t_892 > f64($get5425(this.v_list,shared_i_894)!.v_end)))this.v_list.splice(i32(shared_i_894),i32(1.0));}}
at(shared_q_902:Record895|null=changetype<Record895>(0),shared_t_903:f64=NaN):Record3278{let shared_age_905:f64=(f64(shared_t_903) - f64(shared_q_902!.v_t0));let shared_e_907:f64=(f64(1.0) - f64(exp((f64(-(shared_age_905)) * f64(2.2)))));let shared_sw_909:f64=Math.min(1.0,shared_age_905);
let shared_x_911:f64=(f64((f64(shared_q_902!.v_x) + f64((f64(((f64(shared_q_902!.v_vx) / f64(2.2)))) * f64(shared_e_907))))) + f64((f64((f64(sin((f64((f64(shared_t_903) * f64(1.7))) + f64(shared_q_902!.v_seed)))) * f64(2.5))) * f64(shared_sw_909))));let shared_y_913:f64=(f64((f64((f64(shared_q_902!.v_y) + f64((f64(((f64(shared_q_902!.v_vy) / f64(2.2)))) * f64(shared_e_907))))) - f64((f64(shared_q_902!.v_rise) * f64(shared_age_905))))) + f64((f64((f64(sin((f64((f64(shared_t_903) * f64(1.3))) + f64((f64(shared_q_902!.v_seed) * f64(2.0)))))) * f64(1.5))) * f64(shared_sw_909))));
let shared_u_915:f64=clamp((f64(shared_age_905) / f64(Math.max(0.01,(f64(shared_q_902!.v_end) - f64(shared_q_902!.v_t0))))));let shared_r_917:f64=(f64(shared_q_902!.v_r0) + f64((f64(((f64(shared_q_902!.v_r1) - f64(shared_q_902!.v_r0)))) * f64(((f64(1.0) - f64(pow((f64(1.0) - f64(Math.min(1.0,(f64(shared_age_905) / f64(1.2))))),3.0))))))));
return $object5426(shared_x_911,shared_y_913,shared_r_917,(f64(clamp((f64(shared_age_905) / f64(0.15)))) * f64(((f64(1.0) - f64(clamp((f64(((f64(shared_u_915) - f64(0.4)))) / f64(0.6)))))))),shared_u_915);
return changetype<Record3278>(0);}
draw(shared_p_930:Writer=changetype<Writer>(0),shared_t_931:f64=NaN,shared_belly_932:f64=NaN,shared_body_933:f64=NaN,shared_cap_934:f64=NaN,shared_hi_935:f64=0.0,shared_k_936:f64=1.0,shared_glow_937:f64=0.0):void{{const $items5427=this.v_list;for(let $i5428:i32=0;$i5428<$items5427.length;$i5428++){let shared_q_939:Record895|null=$items5427[$i5428];{let shared_g_941:Record3278=this.at(shared_q_939,shared_t_931);
if((shared_g_941.v_a <= f64(0.02)))continue;
shared_gasPuff_836(shared_p_930,shared_g_941.v_x,shared_g_941.v_y,shared_g_941.v_r,(f64(shared_g_941.v_a) * f64(shared_k_936)),shared_belly_932,shared_body_933,shared_cap_934,((shared_g_941.v_u < f64(0.5))?shared_hi_935:0.0));
if(($logical5429=shared_glow_937,truth($logical5429)?(shared_g_941.v_r > f64(4.0)):false))shared_p_930.glow(shared_g_941.v_x,shared_g_941.v_y,(f64(shared_g_941.v_r) * f64(1.6)),shared_glow_937,(f64((f64(0.07) * f64(shared_g_941.v_a))) * f64(shared_k_936)));}}}}}
class Record1727{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1739{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1784{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1749{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5267:bool=false;
let $logical5276:f64=NaN;
let $logical5277:f64=NaN;
let $logical5296:bool=false;
let $nullish5304:f64=NaN;
let $nullish5305:f64=NaN;
let $logical5306:bool=false;
let $logical5307:bool=false;
let $logical5308:bool=false;
let $logical5309:bool=false;
let $logical5311:bool=false;
let $logical5313:bool=false;
let $logical5314:bool=false;
let $logical5315:bool=false;
let $logical5325:bool=false;
let $logical5330:bool=false;
let $logical5331:bool=false;
let $logical5333:bool=false;
let $logical5334:bool=false;
let $logical5338:bool=false;
let $logical5361:bool=false;
let $logical5362:bool=false;
let $logical5364:bool=false;
let $logical5380:bool=false;
let $logical5381:bool=false;
let $logical5384:bool=false;
let $logical5385:bool=false;
let $logical5399:bool=false;
let $nullish5404:f64=NaN;
let $logical5408:bool=false;
let $logical5409:bool=false;
let $logical5410:bool=false;
let $nullish5413:Array<f64>=changetype<Array<f64>>(0);
let $nullish5415:Array<f64>=changetype<Array<f64>>(0);
let $nullish5422:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical5429:f64=NaN;
let scene_shape_1071:(()=>Array<f64>)=changetype<(()=>Array<f64>)>(0);
let scene_charge_1066:(()=>f64)=changetype<(()=>f64)>(0);
let scene_g_1061:(()=>f64)=changetype<(()=>f64)>(0);
let scene_grown_1059:bool=false;
let scene_puffed_1057:bool=false;
let scene_t_1055:f64=NaN;
let scene_lights_1053:Lights=changetype<Lights>(0);
let scene_gas_1051:shared_Class858=changetype<shared_Class858>(0);
let scene_ps_1049:Particles=changetype<Particles>(0);
let scene_R_1042:Rng=changetype<Rng>(0);
let scene_Sm_1040:Array<f64>=changetype<Array<f64>>(0);
let scene_Cs_1038:Array<f64>=changetype<Array<f64>>(0);
let scene_K_1036:Array<f64>=changetype<Array<f64>>(0);
let scene_top_983:f64=NaN;
let scene_ch_979:f64=NaN;
let scene_cw_977:f64=NaN;
let scene_g_969:f64=NaN;
let scene_Cs_968:Array<f64>=changetype<Array<f64>>(0);
let scene_Sm_967:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical5267=(numbers_t_415 <= f64(numbers_t0_416)),$logical5267?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5268((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object5269()):Array<Array<f64>|null>{const $bind5270:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind5270.v_jag)?0.22:$bind5270.v_jag);let shape_depth_485:f64=(isNaN($bind5270.v_depth)?5.0:$bind5270.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get5271(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind5273:Array<f64>|null=$get5272(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind5273![0];let shape_ay_498:f64=$bind5273![1];const $bind5275:Array<f64>|null=$get5274(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind5275![0];let shape_by_503:f64=$bind5275![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push5279(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical5276=shape_L_509,truth($logical5276)?$logical5276:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical5277=shape_L_509,truth($logical5277)?$logical5277:1.0)))))) * f64(shape_off_511))))],$get5278(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object5280()):Array<Array<Array<f64>|null>>{const $bind5281:Record514=$arg2;let shape_count_521:f64=(isNaN($bind5281.v_count)?3.0:$bind5281.v_count);let shape_len_523:f64=(isNaN($bind5281.v_len)?20.0:$bind5281.v_len);let shape_jag_525:f64=(isNaN($bind5281.v_jag)?0.3:$bind5281.v_jag);let shape_spread_527:f64=(isNaN($bind5281.v_spread)?0.9:$bind5281.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind5283:Array<f64>|null=$get5282(shape_path_519,shape_i_533);let shape_x_536:f64=$bind5283![0];let shape_y_538:f64=$bind5283![1];const $bind5285:Array<f64>|null=$get5284(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind5285![0];let shape_py_543:f64=$bind5285![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object5286(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from5291(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array5293((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get5294(support_R_707,(f64(support_n_709) - f64(2.0))):$get5295(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical5296=(support_r_739 <= f64(0.0)),$logical5296?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array5297((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get5298(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get5299(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get5300(support_R_750,(f64(support_n_752) - f64(3.0))):$get5301(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2570=$object5302()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array5303((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish5304=support_opts_786.v_a,(isNaN($nullish5304)?1.0:$nullish5304));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish5305=support_opts_786.v_glint,(isNaN($nullish5305)?-(1.0):$nullish5305));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical5309=($logical5307=($logical5306=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical5306?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical5307?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical5309?true:(($logical5308=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical5308?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get5310(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical5311=(support_glint_805 >= f64(0.0)),$logical5311?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get5312(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical5314=($logical5313=(support_u_816 >= f64(0.0)),$logical5313?(support_u_816 <= f64(1.0)):false),$logical5314?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_gasPuff_836(shared_p_848:Writer=changetype<Writer>(0),shared_x_849:f64=NaN,shared_y_850:f64=NaN,shared_r_851:f64=NaN,shared_a_852:f64=NaN,shared_belly_853:f64=NaN,shared_body_854:f64=NaN,shared_cap_855:f64=NaN,shared_hi_856:f64=0.0):void{if(($logical5315=(shared_a_852 < f64(0.02)),$logical5315?true:(shared_r_851 < f64(0.6))))return;
shared_p_848.disc((f64(shared_x_849) + f64((f64(shared_r_851) * f64(0.06)))),(f64(shared_y_850) + f64((f64(shared_r_851) * f64(0.28)))),(f64(shared_r_851) * f64(0.9)),shared_belly_853,(f64(shared_a_852) * f64(0.55)));
shared_p_848.disc(shared_x_849,shared_y_850,shared_r_851,shared_body_854,(f64(shared_a_852) * f64(0.45)));
shared_p_848.disc((f64(shared_x_849) + f64((f64(shared_r_851) * f64(0.03)))),(f64(shared_y_850) - f64((f64(shared_r_851) * f64(0.02)))),(f64(shared_r_851) * f64(0.76)),shared_body_854,(f64(shared_a_852) * f64(0.5)));
shared_p_848.disc((f64(shared_x_849) - f64((f64(shared_r_851) * f64(0.2)))),(f64(shared_y_850) - f64((f64(shared_r_851) * f64(0.34)))),(f64(shared_r_851) * f64(0.52)),shared_cap_855,(f64(shared_a_852) * f64(0.45)));
if(truth(shared_hi_856))shared_p_848.disc((f64(shared_x_849) - f64((f64(shared_r_851) * f64(0.3)))),(f64(shared_y_850) - f64((f64(shared_r_851) * f64(0.55)))),(f64(shared_r_851) * f64(0.26)),shared_hi_856,(f64(shared_a_852) * f64(0.32)));}
function scene_toadstool_943(scene_p_965:Writer=changetype<Writer>(0),scene_K_966:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:Array<f64>=changetype<Array<f64>>(0),$arg4:f64=NaN,scene_sx_970:f64=NaN,scene_sy_971:f64=NaN,scene_glow_972:f64=NaN,scene_sink_973:f64=NaN):void{scene_Sm_967=$arg2;scene_Cs_968=$arg3;scene_g_969=$arg4;let scene_H_975:f64=(f64(17.0) * f64(scene_g_969));scene_cw_977=(f64((f64(17.0) * f64(scene_sx_970))) * f64(scene_g_969));scene_ch_979=(f64((f64(13.0) * f64(scene_sy_971))) * f64(scene_g_969));let scene_base_981:f64=scene_sink_973;scene_top_983=(f64(scene_base_981) - f64(scene_H_975));
if((scene_g_969 < f64(0.05)))return;
{let scene_y_985:f64=Math.floor(scene_top_983);for(;(scene_y_985 <= f64(Math.min(0.0,scene_base_981)));scene_y_985++){let scene_x_987:f64=-(4.0);for(;(scene_x_987 <= f64(4.0));scene_x_987++){let scene_w_989:f64=(f64(3.0) + f64((f64(((f64(((f64(scene_y_985) - f64(scene_top_983)))) / f64(scene_H_975)))) * f64(1.0))));
if((Math.abs((f64(scene_x_987) + f64(0.5))) > f64(scene_w_989)))continue;
let scene_q_991:f64=(f64(((f64((f64(scene_x_987) + f64(0.5))) + f64(scene_w_989)))) / f64(((f64(2.0) * f64(scene_w_989)))));
scene_p_965.px(scene_x_987,scene_y_985,((Math.abs((f64(scene_x_987) + f64(0.5))) > f64((f64(scene_w_989) - f64(0.8))))?$get5316(scene_Sm_967,1.0):((scene_q_991 < f64(0.4))?$get5317(scene_Sm_967,4.0):((scene_q_991 < f64(0.7))?$get5318(scene_Sm_967,3.0):$get5319(scene_Sm_967,2.0)))));}}}
let scene_ring_993:f64=(f64(scene_top_983) + f64((f64(scene_H_975) * f64(0.3))));
if((scene_ring_993 <= f64(0.0))){let scene_x_995:f64=-(5.0);for(;(scene_x_995 <= f64(5.0));scene_x_995++)scene_p_965.px(scene_x_995,(f64(scene_ring_993) + f64((((Math.abs(scene_x_995) > f64(3.0))?1.0:0.0)))),((Math.abs(scene_x_995) > f64(4.0))?$get5320(scene_Sm_967,1.0):$get5321(scene_Sm_967,3.0)));}
let scene_gy_997:f64=(f64(scene_top_983) + f64(1.0));
if((scene_gy_997 <= f64(0.0))){let scene_x_999:f64=Math.floor(-(scene_cw_977));for(;(scene_x_999 <= f64(Math.ceil(scene_cw_977)));scene_x_999++){let scene_d_1001:f64=(f64(Math.abs((f64(scene_x_999) + f64(0.5)))) / f64(scene_cw_977));
if((scene_d_1001 > f64(0.95)))continue;
scene_p_965.px(scene_x_999,scene_gy_997,((scene_d_1001 < f64(0.3))?$get5322(scene_Cs_968,0.0):(truth((f64(i32(i64(scene_x_999))&i32(i64(1.0)))))?$get5323(scene_Sm_967,2.0):$get5324(scene_Sm_967,3.0))));
if((scene_glow_972 > f64(0.05)))scene_p_965.px(scene_x_999,scene_gy_997,(truth(($logical5325=(scene_glow_972 > f64(0.6)),$logical5325?(f64(i32(i64(scene_x_999))&i32(i64(1.0)))):0.0))?$get5326(scene_K_966,7.0):$get5327(scene_K_966,5.0)));}}
if((scene_glow_972 > f64(0.05)))scene_p_965.glow(0.0,(f64(scene_gy_997) + f64(2.0)),(f64((f64(scene_cw_977) * f64(1.5))) + f64(6.0)),$get5328(scene_K_966,5.0),(f64(0.5) * f64(scene_glow_972)));
scene_p_965.shade((f64(-(scene_cw_977)) - f64(1.0)),(f64((f64(scene_top_983) - f64(scene_ch_979))) - f64(1.0)),(f64(scene_cw_977) + f64(1.0)),(f64(scene_top_983) + f64(1.0)),scene_fn1007);
scene_p_965.px((f64(-(scene_cw_977)) * f64(0.45)),(f64(scene_top_983) - f64((f64(scene_ch_979) * f64(0.8)))),$get5329(scene_Cs_968,5.0));}
function scene_fn1007(scene_x_1008:f64=NaN,scene_y_1009:f64=NaN,scene_out_1010:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1012:f64=(f64(scene_x_1008) / f64(scene_cw_977));let scene_dy_1014:f64=(f64(((f64(scene_top_983) - f64(scene_y_1009)))) / f64(scene_ch_979));let scene_d_1016:f64=(f64((f64(scene_dx_1012) * f64(scene_dx_1012))) + f64((f64(scene_dy_1014) * f64(scene_dy_1014))));
if(($logical5331=($logical5330=(scene_dy_1014 < f64(-(0.12))),$logical5330?true:(scene_d_1016 > f64(1.12))),$logical5331?true:(scene_y_1009 > f64(0.0))))return NaN;
if((scene_d_1016 > f64(1.0)))return ((scene_out_1010.c = $get5332(scene_Cs_968,0.0)));
let scene_i_1018:f64=(($logical5333=(scene_dx_1012 < f64(-(0.35))),$logical5333?(scene_dy_1014 > f64(0.45)):false)?5.0:(($logical5334=(scene_dx_1012 < f64(0.05)),$logical5334?(scene_dy_1014 > f64(0.3)):false)?4.0:((scene_dy_1014 < f64(0.18))?2.0:((scene_dx_1012 > f64(0.55))?2.0:3.0))));
{const $items5335=scene_SPOTS_953;for(let $i5336:i32=0;$i5336<$items5335.length;$i5336++){const $bind5337:Array<f64>=$items5335[$i5336];let scene_sx0_1021:f64=$bind5337[0];let scene_sy0_1023:f64=$bind5337[1];let scene_r_1025:f64=$bind5337[2];{let scene_ex_1027:f64=(f64(((f64(scene_dx_1012) - f64(scene_sx0_1021)))) * f64(scene_cw_977));let scene_ey_1029:f64=(f64(((f64(scene_dy_1014) - f64(scene_sy0_1023)))) * f64(scene_ch_979));
if(((f64((f64(scene_ex_1027) * f64(scene_ex_1027))) + f64((f64((f64(scene_ey_1029) * f64(scene_ey_1029))) * f64(1.6)))) < f64((f64((f64((f64(scene_r_1025) * f64(scene_r_1025))) * f64(scene_g_969))) * f64(scene_g_969)))))(scene_i_1018 = (($logical5338=(scene_ex_1027 < f64(0.0)),$logical5338?(scene_ey_1029 > f64(0.0)):false)?9.0:8.0));}}}
(scene_out_1010.c = ((scene_i_1018 == 9.0)?$get5339(scene_Sm_967,4.0):((scene_i_1018 == 8.0)?$get5340(scene_Sm_967,3.0):$get5341(scene_Cs_968,scene_i_1018))));
return NaN;}
function scene_create_945(scene_o_1034:Record1157=changetype<Record1157>(0)):Record4084{scene_K_1036=fit(scene_o_1034.v_palette,8.0);scene_Cs_1038=fit(scene_o_1034.v_cap,6.0);scene_Sm_1040=fit(scene_o_1034.v_stem,5.0);scene_R_1042=new Rng(scene_o_1034.v_seed);let scene_floor_1044:((a0:f64)=>f64)=scene_fn1047;
scene_ps_1049=new Particles(scene_R_1042,scene_floor_1044,[$get5348(scene_K_1036,7.0),$get5349(scene_K_1036,6.0),$get5350(scene_K_1036,5.0),$get5351(scene_K_1036,4.0)],$get5352(scene_K_1036,5.0));
scene_gas_1051=new shared_Class858();scene_lights_1053=new Lights();
scene_t_1055=0.0;scene_puffed_1057=false;scene_grown_1059=false;
scene_g_1061=scene_fn1064;
scene_charge_1066=scene_fn1069;
scene_shape_1071=scene_fn1074;
return $object5353(scene_fn1086,scene_fn1128,scene_fn1136);
return changetype<Record4084>(0);}
function scene_fn1047($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1064():f64{return (f64(ease_outBack(clamp((f64(scene_t_1055) / f64(scene_GROW_947))),1.6)) * f64(((f64(1.0) - f64(ease_inCubic(clamp((f64(((f64(scene_t_1055) - f64(scene_SINK_951)))) / f64(0.45)))))))));
return NaN;}
function scene_fn1069():f64{return smooth(scene_GROW_947,scene_PUFF_949,scene_t_1055);
return NaN;}
function scene_fn1074():Array<f64>{if((scene_t_1055 < f64(scene_PUFF_949))){let scene_k_1076:f64=scene_charge_1066();let scene_j_1078:f64=(f64((f64(sin((f64(scene_t_1055) * f64(70.0)))) * f64(0.04))) * f64(scene_k_1076));
return [(f64((f64(1.0) + f64((f64(0.28) * f64(scene_k_1076))))) + f64(scene_j_1078)),(f64((f64(1.0) + f64((f64(0.22) * f64(scene_k_1076))))) - f64(scene_j_1078))];}
let scene_e_1080:f64=(f64(scene_t_1055) - f64(scene_PUFF_949));let scene_sp_1082:f64=(f64(exp((f64(-(scene_e_1080)) * f64(7.0)))) * f64(cos((f64(scene_e_1080) * f64(26.0)))));
return [(f64(1.0) + f64((f64(0.25) * f64(scene_sp_1082)))),(f64(1.0) - f64((f64(0.35) * f64(scene_sp_1082))))];
return changetype<Array<f64>>(0);}
function scene_fn1086(scene_dt_1087:f64=NaN):void{(scene_t_1055 += scene_dt_1087);
let scene_f_1089:f64=Math.min(1.0,(f64(scene_dt_1087) * f64(120.0)));
if(!(scene_grown_1059)){(scene_grown_1059 = true);
{let scene_i_1091:f64=0.0;for(;(scene_i_1091 < f64(10.0));scene_i_1091++)scene_ps_1049.spawn(11.0,scene_R_1042.range(-(4.0),4.0),-(1.0),scene_R_1042.range(-(50.0),50.0),-(scene_R_1042.range(40.0,120.0)),scene_R_1042.range(0.5,0.8),[$get5356(scene_Sm_1040,1.0),$get5357(scene_Sm_1040,2.0)][i32(Math.floor(scene_R_1042.next()*[$get5358(scene_Sm_1040,1.0),$get5359(scene_Sm_1040,2.0)].length))],1.0);}
{let scene_i_1093:f64=0.0;for(;(scene_i_1093 < f64(4.0));scene_i_1093++)scene_ps_1049.spawn(5.0,scene_R_1042.range(-(4.0),4.0),-(1.0),(f64(scene_R_1042.sign()) * f64(scene_R_1042.range(10.0,40.0))),-(scene_R_1042.range(4.0,12.0)),scene_R_1042.range(0.4,0.7),$get5360(scene_Sm_1040,1.0),scene_R_1042.range(2.0,3.0));}}
if(($logical5362=($logical5361=(scene_t_1055 > f64(scene_GROW_947)),$logical5361?(scene_t_1055 < f64((f64(scene_PUFF_949) - f64(0.05)))):false),$logical5362?scene_R_1042.chance((f64(0.25) * f64(scene_f_1089))):false)){let scene_a_1095:f64=scene_R_1042.range((f64(Math.PI) * f64(1.05)),(f64(Math.PI) * f64(1.95)));let scene_d_1097:f64=scene_R_1042.range(20.0,38.0);let scene_x_1099:f64=(f64(cos(scene_a_1095)) * f64(scene_d_1097));let scene_y_1101:f64=(f64(-(18.0)) + f64((f64((f64(sin(scene_a_1095)) * f64(scene_d_1097))) * f64(0.7))));
scene_ps_1049.spawn(2.0,scene_x_1099,scene_y_1101,(f64(-(scene_x_1099)) * f64(3.0)),(f64(((f64(-(18.0)) - f64(scene_y_1101)))) * f64(3.0)),scene_R_1042.range(0.2,0.3),$get5363(scene_K_1036,6.0));}
if(($logical5364=!(scene_puffed_1057),$logical5364?(scene_t_1055 >= f64(scene_PUFF_949)):false)){(scene_puffed_1057 = true);
scene_lights_1053.add(0.0,-(22.0),30.0,WHITE,0.6,0.1);
scene_lights_1053.add(0.0,-(28.0),70.0,$get5365(scene_K_1036,5.0),0.55,0.9);
{let scene_i_1103:f64=0.0;for(;(scene_i_1103 < f64(30.0));scene_i_1103++){let scene_a_1105:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1042.range(-(1.1),1.1)));let scene_sp_1107:f64=scene_R_1042.range(15.0,95.0);
scene_gas_1051.add(scene_t_1055,scene_R_1042.range(-(8.0),8.0),(f64(-(20.0)) + f64(scene_R_1042.range(-(3.0),3.0))),(f64((f64(cos(scene_a_1105)) * f64(scene_sp_1107))) * f64(1.3)),(f64((f64(sin(scene_a_1105)) * f64(scene_sp_1107))) - f64(10.0)),scene_R_1042.range(3.0,5.0),scene_R_1042.range(8.0,14.0),(f64(scene_t_1055) + f64(scene_R_1042.range(1.6,2.2))),scene_R_1042.range(5.0,10.0));}}
{let scene_i_1109:f64=0.0;for(;(scene_i_1109 < f64(6.0));scene_i_1109++){let scene_sd_1111:f64=scene_R_1042.sign();
scene_gas_1051.add(scene_t_1055,(f64(scene_sd_1111) * f64(scene_R_1042.range(6.0,12.0))),-(5.0),(f64(scene_sd_1111) * f64(scene_R_1042.range(30.0,70.0))),-(scene_R_1042.range(2.0,14.0)),scene_R_1042.range(2.0,3.0),scene_R_1042.range(4.0,6.0),(f64(scene_t_1055) + f64(scene_R_1042.range(0.8,1.1))),scene_R_1042.range(4.0,8.0));}}
{let scene_i_1113:f64=0.0;for(;(scene_i_1113 < f64(40.0));scene_i_1113++){let scene_a_1115:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1042.range(-(1.4),1.4)));let scene_sp_1117:f64=scene_R_1042.range(40.0,160.0);
let scene_mote_1119:bool=scene_R_1042.chance(0.5);let scene_k_1121:f64=(scene_mote_1119?0.35:0.7);
scene_ps_1049.spawn((scene_mote_1119?1.0:3.0),scene_R_1042.range(-(5.0),5.0),-(20.0),(f64((f64(cos(scene_a_1115)) * f64(scene_sp_1117))) * f64(scene_k_1121)),(f64((f64(sin(scene_a_1115)) * f64(scene_sp_1117))) * f64(scene_k_1121)),scene_R_1042.range(1.0,2.0),[$get5370(scene_K_1036,7.0),$get5371(scene_K_1036,6.0),$get5372(scene_K_1036,6.0),$get5373(scene_K_1036,5.0)][i32(Math.floor(scene_R_1042.next()*[$get5374(scene_K_1036,7.0),$get5375(scene_K_1036,6.0),$get5376(scene_K_1036,6.0),$get5377(scene_K_1036,5.0)].length))],scene_R_1042.range(0.6,1.6));}}
{let scene_i_1123:f64=0.0;for(;(scene_i_1123 < f64(6.0));scene_i_1123++)scene_ps_1049.spawn(6.0,scene_R_1042.range(-(20.0),20.0),-(scene_R_1042.range(12.0,40.0)),0.0,-(6.0),scene_R_1042.range(0.3,0.6),$get5378(scene_K_1036,7.0),scene_R_1042.range(1.0,2.4),scene_R_1042.range(0.05,0.4));}
{let scene_i_1125:f64=0.0;for(;(scene_i_1125 < f64(8.0));scene_i_1125++)scene_ps_1049.spawn(5.0,(f64(scene_R_1042.sign()) * f64(scene_R_1042.range(4.0,10.0))),-(1.0),(f64(scene_R_1042.sign()) * f64(scene_R_1042.range(30.0,90.0))),-(scene_R_1042.range(2.0,10.0)),scene_R_1042.range(0.5,0.9),$get5379(scene_K_1036,3.0),scene_R_1042.range(2.0,3.5));}}
if(($logical5381=($logical5380=scene_puffed_1057,$logical5380?(scene_t_1055 < f64(2.6)):false),$logical5381?scene_R_1042.chance((f64(0.12) * f64(scene_f_1089))):false))scene_ps_1049.spawn(3.0,scene_R_1042.range(-(40.0),40.0),-(scene_R_1042.range(30.0,70.0)),scene_R_1042.range(-(8.0),8.0),scene_R_1042.range(4.0,14.0),Math.min(scene_R_1042.range(0.9,1.5),(f64((f64(3.2) - f64(0.05))) - f64(scene_t_1055))),(scene_R_1042.chance(0.5)?$get5382(scene_K_1036,7.0):$get5383(scene_K_1036,6.0)),scene_R_1042.range(0.6,1.5));
if(($logical5385=($logical5384=(scene_t_1055 > f64(scene_SINK_951)),$logical5384?(scene_t_1055 < f64((f64(scene_SINK_951) + f64(0.4)))):false),$logical5385?scene_R_1042.chance((f64(0.15) * f64(scene_f_1089))):false))scene_ps_1049.spawn(5.0,scene_R_1042.range(-(5.0),5.0),-(1.0),(f64(scene_R_1042.sign()) * f64(scene_R_1042.range(10.0,30.0))),-(scene_R_1042.range(2.0,8.0)),scene_R_1042.range(0.3,0.5),$get5386(scene_Sm_1040,1.0),scene_R_1042.range(1.5,2.5));
scene_gas_1051.prune(scene_t_1055);
scene_ps_1049.update(scene_dt_1087);
scene_lights_1053.update(scene_dt_1087);}
function scene_fn1128(scene_p_1129:Writer=changetype<Writer>(0)):void{let scene_k_1131:f64=(f64(scene_charge_1066()) * f64(((f64(1.0) - f64(smooth((f64(scene_PUFF_949) + f64(0.2)),(f64(scene_PUFF_949) + f64(1.2)),scene_t_1055))))));
if((scene_k_1131 > f64(0.0))){let scene_x_1133:f64=-(20.0);for(;(scene_x_1133 <= f64(20.0));scene_x_1133++)scene_p_1129.dot(scene_x_1133,0.0,((Math.abs(scene_x_1133) < f64(10.0))?$get5387(scene_K_1036,5.0):$get5388(scene_K_1036,4.0)),(f64(scene_k_1131) * f64(((f64(1.0) - f64((f64(Math.abs(scene_x_1133)) / f64(21.0))))))));}
scene_p_1129.glow(0.0,-(2.0),30.0,$get5389(scene_K_1036,4.0),(f64(0.25) * f64(scene_k_1131)));
scene_ps_1049.draw(1);}
function scene_fn1136(scene_p_1137:Writer=changetype<Writer>(0)):void{const $bind5390:Array<f64>=scene_shape_1071();let scene_sx_1140:f64=$bind5390[0];let scene_sy_1142:f64=$bind5390[1];let scene_gl_1144:f64=((scene_t_1055 < f64(scene_PUFF_949))?(f64(scene_charge_1066()) * f64(((f64(0.75) + f64((f64(0.25) * f64(sin((f64(scene_t_1055) * f64(((f64(20.0) + f64((f64(30.0) * f64(scene_charge_1066()))))))))))))))):Math.max(0.0,(f64(1.0) - f64((f64(((f64(scene_t_1055) - f64(scene_PUFF_949)))) * f64(1.5))))));
scene_toadstool_943(scene_p_1137,scene_K_1036,scene_Sm_1040,scene_Cs_1038,scene_g_1061(),scene_sx_1140,scene_sy_1142,scene_gl_1144,(f64(ease_inCubic(clamp((f64(((f64(scene_t_1055) - f64(scene_SINK_951)))) / f64(0.45))))) * f64(20.0)));
scene_gas_1051.draw(scene_p_1137,scene_t_1055,$get5391(scene_K_1036,2.0),$get5392(scene_K_1036,4.0),$get5393(scene_K_1036,6.0),$get5394(scene_K_1036,7.0),0.62,$get5395(scene_K_1036,6.0));
if(truth(scene_gas_1051.v_list.length)){let scene_cx_1146:f64=0.0;let scene_cy_1148:f64=0.0;let scene_n_1150:f64=0.0;
{const $items5396=scene_gas_1051.v_list;for(let $i5397:i32=0;$i5397<$items5396.length;$i5397++){let scene_q_1152:Record895|null=$items5396[$i5397];{let scene_g2_1154:Record3278=scene_gas_1051.at(scene_q_1152,scene_t_1055);
((((scene_cx_1146 += (f64(scene_g2_1154.v_x) * f64(scene_g2_1154.v_a)))) , ((scene_cy_1148 += (f64(scene_g2_1154.v_y) * f64(scene_g2_1154.v_a))))) , ((scene_n_1150 += scene_g2_1154.v_a)));}}}
if((scene_n_1150 > f64(0.2)))scene_p_1137.glow((f64(scene_cx_1146) / f64(scene_n_1150)),(f64(scene_cy_1148) / f64(scene_n_1150)),46.0,$get5398(scene_K_1036,5.0),Math.min(0.32,(f64(0.03) * f64(scene_n_1150))));}
let scene_e_1156:f64=(f64(scene_t_1055) - f64(scene_PUFF_949));
if(($logical5399=(scene_e_1156 > f64(0.0)),$logical5399?(scene_e_1156 < f64(0.1)):false))sparkle(scene_p_1137,0.0,-(20.0),(f64(10.0) * f64(((f64(1.0) - f64((f64(scene_e_1156) / f64(0.1))))))),$get5400(scene_K_1036,7.0),$get5401(scene_K_1036,6.0),0.6);
scene_ps_1049.draw(0);
scene_lights_1053.draw();}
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
let support_PF_615:Record1727=$object5402(1.0,2.0,4.0);
let support_B_617:Record1739=$object5403(0.0,1.0,2.0);
let scene_GROW_947:f64=0.32;let scene_PUFF_949:f64=0.8;let scene_SINK_951:f64=2.15;let scene_SPOTS_953:Array<Array<f64>>=[[-(0.45),0.45,1.4],[0.1,0.72,1.8],[0.55,0.38,1.2],[-(0.12),0.25,1.0],[0.3,0.12,0.9],[-(0.7),0.16,0.8]];
function $array5268(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5269():Record473{const r=new Record473();return r;}
function $get5271(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5272(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5274(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5278(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push5279(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5280():Record514{const r=new Record514();return r;}
function $get5282(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5284(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5286(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5289(a0:f64):Record1650{const r=new Record1650();r.v_length=a0;return r;}
function $from5291(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5293(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5294(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5295(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5297(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5298(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5299(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5300(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5301(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5302():Record2570{const r=new Record2570();return r;}
function $array5303(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5310(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5312(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5316(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5317(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5318(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5319(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5320(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5322(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5324(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5326(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5327(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5328(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5329(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5332(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5339(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5340(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5341(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5343(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5344(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5345(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5346(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5347(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5342(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>,a3:f64):Record3933{const r=new Record3933();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;r.v_haze=a3;return r;}
function $get5348(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5349(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5350(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5351(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5352(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5353(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4084{const r=new Record4084();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get5354(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5355(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5356(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5357(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5358(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5359(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5360(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5365(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5367(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5372(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5375(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5376(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5377(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5378(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5382(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5383(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5386(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5387(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5388(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5389(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5392(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5395(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5398(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5400(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5401(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5402(a0:f64,a1:f64,a2:f64):Record1727{const r=new Record1727();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5403(a0:f64,a1:f64,a2:f64):Record1739{const r=new Record1739();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5405(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1784|null,a12:f64,a13:f64):Record1784|null{const r=new Record1784();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5407(a:Array<Record1784|null>,i:f64):Record1784|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1784>(0);}
function $array5414(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5416(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5417(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5418(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5420(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5421():Record1749{const r=new Record1749();return r;}
function $object5423(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64):Record895|null{const r=new Record895();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_t0=a6;r.v_end=a7;r.v_rise=a8;r.v_seed=a9;return r;}
function $get5425(a:Array<Record895|null>,i:f64):Record895|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record895>(0);}
function $object5426(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record3278{const r=new Record3278();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_a=a3;r.v_u=a4;return r;}
let savedFx:Record4084=changetype<Record4084>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1157();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_cap=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29])))];o.v_stem=[f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31]))),f64(i32(u32(PARAM[32]))),f64(i32(u32(PARAM[33]))),f64(i32(u32(PARAM[34])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_945(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
