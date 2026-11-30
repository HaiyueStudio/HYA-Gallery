// Native port of ui/achievement; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1727{v_length:f64=NaN;}
class Record2647{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3047{v_mini:Record3050=changetype<Record3050>(0);v_big:Record3050=changetype<Record3050>(0);}
class Record3050{v_h:f64=NaN;v_space:f64=NaN;v_gap:f64=NaN;v_glyphs:Record3059=changetype<Record3059>(0);}
class Record8506{v_ch:string="";v_g:Record8583|null=changetype<Record8583>(0);v_x:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;}
class Record3059{v_0:Record8583|null=changetype<Record8583>(0);v_1:Record8583|null=changetype<Record8583>(0);v_2:Record8583|null=changetype<Record8583>(0);v_3:Record8583|null=changetype<Record8583>(0);v_4:Record8583|null=changetype<Record8583>(0);v_5:Record8583|null=changetype<Record8583>(0);v_6:Record8583|null=changetype<Record8583>(0);v_7:Record8583|null=changetype<Record8583>(0);v_8:Record8583|null=changetype<Record8583>(0);v_9:Record8583|null=changetype<Record8583>(0);v_A:Record8583|null=changetype<Record8583>(0);v_B:Record8583|null=changetype<Record8583>(0);v_C:Record8583|null=changetype<Record8583>(0);v_D:Record8583|null=changetype<Record8583>(0);v_E:Record8583|null=changetype<Record8583>(0);v_F:Record8583|null=changetype<Record8583>(0);v_G:Record8583|null=changetype<Record8583>(0);v_H:Record8583|null=changetype<Record8583>(0);v_I:Record8583|null=changetype<Record8583>(0);v_J:Record8583|null=changetype<Record8583>(0);v_K:Record8583|null=changetype<Record8583>(0);v_L:Record8583|null=changetype<Record8583>(0);v_M:Record8583|null=changetype<Record8583>(0);v_N:Record8583|null=changetype<Record8583>(0);v_O:Record8583|null=changetype<Record8583>(0);v_P:Record8583|null=changetype<Record8583>(0);v_Q:Record8583|null=changetype<Record8583>(0);v_R:Record8583|null=changetype<Record8583>(0);v_S:Record8583|null=changetype<Record8583>(0);v_T:Record8583|null=changetype<Record8583>(0);v_U:Record8583|null=changetype<Record8583>(0);v_V:Record8583|null=changetype<Record8583>(0);v_W:Record8583|null=changetype<Record8583>(0);v_X:Record8583|null=changetype<Record8583>(0);v_Y:Record8583|null=changetype<Record8583>(0);v_Z:Record8583|null=changetype<Record8583>(0);v__u2b_:Record8583|null=changetype<Record8583>(0);v__u2d_:Record8583|null=changetype<Record8583>(0);v__u21_:Record8583|null=changetype<Record8583>(0);v__u3f_:Record8583|null=changetype<Record8583>(0);v__u2e_:Record8583|null=changetype<Record8583>(0);v__u2c_:Record8583|null=changetype<Record8583>(0);v__u3a_:Record8583|null=changetype<Record8583>(0);v__u2f_:Record8583|null=changetype<Record8583>(0);v__u25_:Record8583|null=changetype<Record8583>(0);v_x:Record8583|null=changetype<Record8583>(0);v__u2a_:Record8583|null=changetype<Record8583>(0);v__u27_:Record8583|null=changetype<Record8583>(0);v__u28_:Record8583|null=changetype<Record8583>(0);v__u29_:Record8583|null=changetype<Record8583>(0);v__u3c_:Record8583|null=changetype<Record8583>(0);v__u3e_:Record8583|null=changetype<Record8583>(0);v__u3d_:Record8583|null=changetype<Record8583>(0);v__:Record8583|null=changetype<Record8583>(0);v__u23_:Record8583|null=changetype<Record8583>(0);}
class Record8583{v_rows:Array<Array<bool>|null>=changetype<Array<Array<bool>|null>>(0);v_w:f64=NaN;}
class Record8528{v_letters:Array<Record8506>=changetype<Array<Record8506>>(0);v_w:f64=NaN;v_h:f64=NaN;}
class Record8572{v_g:Record8583|null=changetype<Record8583>(0);v_sy:f64=NaN;v_sx:f64=NaN;v_slant:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_flash:f64=NaN;v_a:f64=NaN;}
class Record867{v_ow:f64=NaN;v_fill:Array<f64>=changetype<Array<f64>>(0);v_shine:f64=NaN;v_glint:f64=NaN;v_shineY:f64=NaN;v_edge:f64=NaN;v_under:f64=NaN;v_outline:f64=NaN;v_shadow:f64=NaN;}
class Record993{v_outline:f64=NaN;v_rim:f64=NaN;v_low:f64=NaN;v_top:f64=NaN;v_body:f64=NaN;}
class Record994{v_r:f64=NaN;v_a:f64=NaN;v_shine:f64=NaN;}
class Record1235{v_palette:Array<f64>=changetype<Array<f64>>(0);v_ribbon:Array<f64>=changetype<Array<f64>>(0);v_title:string="";v_text:string="";v_seed:f64=NaN;}
class Record10176{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record10307{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1861|null>=changetype<Array<Record1861|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1826=$object11951()){(this.v_list = []);
(this.v_ground = ($nullish11952=support_opts_625.v_ground,($nullish11952==null?(support_fn628):$nullish11952)));}
add(support_b_635:Record1861|null=changetype<Record1861>(0)):void{let support_life_637:f64=($nullish11934=support_b_635!.v_life,(isNaN($nullish11934)?1.0:$nullish11934));
this.v_list.push($object11935(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1861|null=$get11937(this.v_list,support_i_649);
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
if(($logical11939=($logical11938=(support_b_651!.v_g <= f64(0.0)),$logical11938?true:(support_b_651!.v_y < f64(support_floor_653))),$logical11939?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical11940=(support_b_651!.v_bounce > f64(0.0)),$logical11940?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items11941=this.v_list;for(let $i11942:i32=0;$i11942<$items11941.length;$i11942++){let support_b_663:Record1861|null=$items11941[$i11942];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array11944(((($nullish11945=support_b_663!.v_ramp,($nullish11945==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish11945))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get11946(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get11947(support_R_673,(f64(support_n_675) - f64(1.0))):$get11948(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get11949(support_R_673,(f64(support_n_675) - f64(3.0))):$get11950(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1804{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1816{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1861{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1826{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical11622:bool=false;
let $logical11631:f64=NaN;
let $logical11632:f64=NaN;
let $logical11651:bool=false;
let $nullish11659:f64=NaN;
let $nullish11660:f64=NaN;
let $logical11661:bool=false;
let $logical11662:bool=false;
let $logical11663:bool=false;
let $logical11664:bool=false;
let $logical11666:bool=false;
let $logical11668:bool=false;
let $logical11669:bool=false;
let $nullish11675:Record8583|null=changetype<Record8583>(0);
let $nullish11676:Record8583|null=changetype<Record8583>(0);
let $nullish11682:f64=NaN;
let $nullish11683:f64=NaN;
let $nullish11685:f64=NaN;
let $nullish11686:f64=NaN;
let $nullish11691:f64=NaN;
let $nullish11693:f64=NaN;
let $logical11694:f64=NaN;
let $logical11696:bool=false;
let $logical11697:bool=false;
let $logical11698:bool=false;
let $nullish11699:f64=NaN;
let $logical11700:bool=false;
let $logical11701:bool=false;
let $logical11702:bool=false;
let $nullish11704:f64=NaN;
let $logical11705:f64=NaN;
let $logical11706:f64=NaN;
let $logical11707:f64=NaN;
let $nullish11709:f64=NaN;
let $nullish11710:f64=NaN;
let $logical11711:bool=false;
let $logical11713:bool=false;
let $logical11715:bool=false;
let $logical11716:bool=false;
let $logical11720:bool=false;
let $logical11721:bool=false;
let $logical11723:bool=false;
let $logical11724:bool=false;
let $logical11728:bool=false;
let $logical11730:bool=false;
let $logical11731:bool=false;
let $logical11732:bool=false;
let $logical11733:bool=false;
let $logical11734:bool=false;
let $logical11738:bool=false;
let $logical11739:bool=false;
let $logical11750:bool=false;
let $logical11753:bool=false;
let $logical11757:bool=false;
let $logical11758:bool=false;
let $logical11759:bool=false;
let $logical11776:bool=false;
let $logical11787:bool=false;
let $logical11788:bool=false;
let $logical11790:bool=false;
let $logical11791:bool=false;
let $logical11810:bool=false;
let $nullish11934:f64=NaN;
let $logical11938:bool=false;
let $logical11939:bool=false;
let $logical11940:bool=false;
let $nullish11943:Array<f64>=changetype<Array<f64>>(0);
let $nullish11945:Array<f64>=changetype<Array<f64>>(0);
let $nullish11952:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_a_1180:f64=NaN;
let scene_x_1176:f64=NaN;
let scene_xAt_1154:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_end_1152:f64=NaN;
let scene_popped_1150:bool=false;
let scene_t_1148:f64=NaN;
let scene_TX_1146:f64=NaN;
let scene_sub_1144:Record8528=changetype<Record8528>(0);
let scene_title_1142:Record8528=changetype<Record8528>(0);
let scene_lights_1140:Lights=changetype<Lights>(0);
let scene_ps_1138:Particles=changetype<Particles>(0);
let scene_R_1136:Rng=changetype<Rng>(0);
let scene_B_1134:Array<f64>=changetype<Array<f64>>(0);
let scene_G_1132:Array<f64>=changetype<Array<f64>>(0);
let scene_inStar_1087:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_st_1085:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let scene_r_1076:f64=NaN;
let scene_shine_1074:f64=NaN;
let scene_white_1073:bool=false;
let scene_s_1072:f64=NaN;
let scene_y_1071:f64=NaN;
let scene_x_1070:f64=NaN;
let scene_B_1069:Array<f64>=changetype<Array<f64>>(0);
let scene_G_1068:Array<f64>=changetype<Array<f64>>(0);
let shared_Y1_1013:f64=NaN;
let shared_X1_1011:f64=NaN;
let shared_shine_1009:f64=NaN;
let shared_a_1007:f64=NaN;
let shared_r_1005:f64=NaN;
let shared_col_1003:Record993=changetype<Record993>(0);
let shared_h_1002:f64=NaN;
let shared_y_1000:f64=NaN;
let shared_x_999:f64=NaN;
let shared_gx_928:f64=NaN;
let shared_H_895:f64=NaN;
let shared_W_893:f64=NaN;
let shared_y1_881:f64=NaN;
let shared_x1_879:f64=NaN;
let shared_y0_877:f64=NaN;
let shared_x0_875:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical11622=(numbers_t_415 <= f64(numbers_t0_416)),$logical11622?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array11623((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object11624()):Array<Array<f64>|null>{const $bind11625:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind11625.v_jag)?0.22:$bind11625.v_jag);let shape_depth_485:f64=(isNaN($bind11625.v_depth)?5.0:$bind11625.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get11626(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind11628:Array<f64>|null=$get11627(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind11628![0];let shape_ay_498:f64=$bind11628![1];const $bind11630:Array<f64>|null=$get11629(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind11630![0];let shape_by_503:f64=$bind11630![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push11634(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical11631=shape_L_509,truth($logical11631)?$logical11631:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical11632=shape_L_509,truth($logical11632)?$logical11632:1.0)))))) * f64(shape_off_511))))],$get11633(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object11635()):Array<Array<Array<f64>|null>>{const $bind11636:Record514=$arg2;let shape_count_521:f64=(isNaN($bind11636.v_count)?3.0:$bind11636.v_count);let shape_len_523:f64=(isNaN($bind11636.v_len)?20.0:$bind11636.v_len);let shape_jag_525:f64=(isNaN($bind11636.v_jag)?0.3:$bind11636.v_jag);let shape_spread_527:f64=(isNaN($bind11636.v_spread)?0.9:$bind11636.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind11638:Array<f64>|null=$get11637(shape_path_519,shape_i_533);let shape_x_536:f64=$bind11638![0];let shape_y_538:f64=$bind11638![1];const $bind11640:Array<f64>|null=$get11639(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind11640![0];let shape_py_543:f64=$bind11640![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object11641(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>|null>{let shape_pts_564:Array<Array<f64>|null>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>|null>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from11646(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array11648((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get11649(support_R_707,(f64(support_n_709) - f64(2.0))):$get11650(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical11651=(support_r_739 <= f64(0.0)),$logical11651?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array11652((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get11653(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get11654(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get11655(support_R_750,(f64(support_n_752) - f64(3.0))):$get11656(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2647=$object11657()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array11658((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish11659=support_opts_786.v_a,(isNaN($nullish11659)?1.0:$nullish11659));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish11660=support_opts_786.v_glint,(isNaN($nullish11660)?-(1.0):$nullish11660));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical11664=($logical11662=($logical11661=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical11661?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical11662?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical11664?true:(($logical11663=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical11663?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get11665(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical11666=(support_glint_805 >= f64(0.0)),$logical11666?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get11667(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical11669=($logical11668=(support_u_816 >= f64(0.0)),$logical11668?(support_u_816 <= f64(1.0)):false),$logical11669?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_spell_836(shared_str_848:string="",shared_font_849:string="big"):Record8528{let shared_F_851:Record3050=$key11670(shared_FONTS_842,shared_font_849);let shared_letters_853:Array<Record8506>=[];
let shared_x_855:f64=0.0;
{const $str11671=shared_str_848;for(let $ch11672:i32=0;$ch11672<$str11671.length;$ch11672++){let shared_ch_857:string=$str11671.charAt($ch11672);{let shared_g_859:Record8583|null=($nullish11676=($nullish11675=$key11673(shared_F_851.v_glyphs,shared_ch_857),($nullish11675==null?$key11674(shared_F_851.v_glyphs,shared_ch_857.toUpperCase()):$nullish11675)),($nullish11676==null?null:$nullish11676));
let shared_w_861:f64=((shared_g_859!=null)?shared_g_859!.v_w:shared_F_851.v_space);
shared_letters_853.push($object11677(shared_ch_857,shared_g_859,shared_x_855,shared_w_861,shared_F_851.v_h));
(shared_x_855 += (f64(shared_w_861) + f64(shared_F_851.v_gap)));}}}
return $object11679(shared_letters_853,Math.max(0.0,(f64(shared_x_855) - f64(shared_F_851.v_gap))),shared_F_851.v_h);
return changetype<Record8528>(0);}
function shared_drawWord_838(shared_p_871:Writer=changetype<Writer>(0),shared_items_872:Array<Record8572|null>=changetype<Array<Record8572|null>>(0),shared_st_873:Record867=changetype<Record867>(0)):void{if(!(truth(shared_items_872.length)))return;
shared_x0_875=Infinity;shared_y0_877=Infinity;shared_x1_879=-(Infinity);shared_y1_881=-(Infinity);
{const $items11680=shared_items_872;for(let $i11681:i32=0;$i11681<$items11680.length;$i11681++){let shared_it_883:Record8572|null=$items11680[$i11681];{let shared_h_885:f64=(f64(shared_it_883!.v_g!.v_rows.length) * f64(shared_it_883!.v_sy));let shared_w_887:f64=(f64(shared_it_883!.v_g!.v_w) * f64(shared_it_883!.v_sx));let shared_sl_889:f64=(f64(Math.abs(($nullish11682=shared_it_883!.v_slant,(isNaN($nullish11682)?0.0:$nullish11682)))) * f64(shared_it_883!.v_g!.v_rows.length));
(shared_x0_875 = Math.min(shared_x0_875,(f64(shared_it_883!.v_x) - f64(shared_sl_889))));
(shared_x1_879 = Math.max(shared_x1_879,(f64((f64(shared_it_883!.v_x) + f64(shared_w_887))) + f64(shared_sl_889))));
(shared_y0_877 = Math.min(shared_y0_877,shared_it_883!.v_y));
(shared_y1_881 = Math.max(shared_y1_881,(f64(shared_it_883!.v_y) + f64(shared_h_885))));}}}
let shared_ow_891:f64=($nullish11683=shared_st_873.v_ow,(isNaN($nullish11683)?1.0:$nullish11683));
(shared_x0_875 = (f64((f64(Math.floor(shared_x0_875)) - f64(1.0))) - f64(shared_ow_891)));
(shared_y0_877 = (f64((f64(Math.floor(shared_y0_877)) - f64(1.0))) - f64(shared_ow_891)));
(shared_x1_879 = (f64((f64(Math.ceil(shared_x1_879)) + f64(2.0))) + f64(shared_ow_891)));
(shared_y1_881 = (f64((f64(Math.ceil(shared_y1_881)) + f64(3.0))) + f64(shared_ow_891)));
shared_W_893=(f64(shared_x1_879) - f64(shared_x0_875));shared_H_895=(f64(shared_y1_881) - f64(shared_y0_877));
if(((f64(shared_W_893) * f64(shared_H_895)) > f64(shared_ids_863.length)))(((shared_ids_863 = new Int16Array(i32((f64((f64(shared_W_893) * f64(shared_H_895))) * f64(2.0)))))) , ((shared_edges_865 = new Uint8Array(i32((f64((f64(shared_W_893) * f64(shared_H_895))) * f64(2.0)))))));
shared_ids_863.fill(i32(0.0));
$array11684((shared_items_872)!,shared_fn900);
let shared_at_945:((a0:f64,a1:f64)=>f64)=shared_fn950;
let shared_F_954:Array<f64>=shared_st_873.v_fill;let shared_nF_956:f64=shared_F_954.length;let shared_shine_958:f64=shared_st_873.v_shine;let shared_glint_960:f64=($nullish11685=shared_st_873.v_glint,(isNaN($nullish11685)?WHITE:$nullish11685));let shared_sy0_962:f64=($nullish11686=shared_st_873.v_shineY,(isNaN($nullish11686)?shared_y0_877:$nullish11686));
{let shared_y_964:f64=shared_y0_877;for(;(shared_y_964 < f64(shared_y1_881));shared_y_964++){let shared_x_966:f64=shared_x0_875;for(;(shared_x_966 < f64(shared_x1_879));shared_x_966++){let shared_id_968:f64=shared_at_945(shared_x_966,shared_y_964);
if(truth(shared_id_968)){let shared_it_970:Record8572|null=$get11687(shared_items_872,(f64(shared_id_968) - f64(1.0)));let shared_v_972:f64=(f64(((f64((f64(shared_y_964) + f64(0.5))) - f64(shared_it_970!.v_y)))) / f64(((f64(shared_it_970!.v_g!.v_rows.length) * f64(shared_it_970!.v_sy)))));
let shared_i_974:f64=Math.min((f64(shared_nF_956) - f64(1.0)),Math.max(0.0,Math.floor((f64(((f64(1.0) - f64(shared_v_972)))) * f64(shared_nF_956)))));
let shared_c_976:f64=$get11688(shared_F_954,shared_i_974);
let shared_e_978:f64=$get11689(shared_edges_865,(f64((f64(((f64(shared_y_964) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_x_966) - f64(shared_x0_875))))));
if(truth(f64(i32(i64(shared_e_978))&i32(i64(1.0)))))(shared_c_976 = ($nullish11691=shared_st_873.v_edge,(isNaN($nullish11691)?$get11690(shared_F_954,(f64(shared_nF_956) - f64(1.0))):$nullish11691)));else if(truth(f64(i32(i64(shared_e_978))&i32(i64(2.0)))))(shared_c_976 = ($nullish11693=shared_st_873.v_under,(isNaN($nullish11693)?$get11692(shared_F_954,0.0):$nullish11693)));else if(($logical11694=f64(i32(i64(shared_e_978))&i32(i64(4.0))),truth($logical11694)?(shared_i_974 < f64((f64(shared_nF_956) - f64(1.0)))):false))(shared_c_976 = $get11695(shared_F_954,(f64(shared_i_974) + f64(1.0))));
if(($logical11696=!isNaN(shared_shine_958),$logical11696?(shared_shine_958 != null):false)){let shared_d_980:f64=Math.abs((f64((f64((f64(shared_x_966) + f64(0.5))) - f64((f64(((f64((f64(shared_y_964) + f64(0.5))) - f64(shared_sy0_962)))) * f64(0.6))))) - f64(shared_shine_958)));
if((shared_d_980 < f64(1.1)))(shared_c_976 = WHITE);else if((shared_d_980 < f64(2.4)))(shared_c_976 = shared_glint_960);}
if(($logical11698=(shared_it_970!.v_flash > 0.6),$logical11698?true:(($logical11697=(shared_it_970!.v_flash > 0.25),$logical11697?(shared_v_972 < f64(0.5)):false))))(shared_c_976 = WHITE);
shared_p_871.dot(shared_x_966,shared_y_964,shared_c_976,($nullish11699=shared_it_970!.v_a,(isNaN($nullish11699)?1.0:$nullish11699)));
continue;}
let shared_n_982:f64=0.0;
{let shared_dy_984:f64=-(shared_ow_891);for(;($logical11700=(shared_dy_984 <= f64(shared_ow_891)),$logical11700?!(truth(shared_n_982)):false);shared_dy_984++){let shared_dx_986:f64=-(shared_ow_891);for(;($logical11701=(shared_dx_986 <= f64(shared_ow_891)),$logical11701?!(truth(shared_n_982)):false);shared_dx_986++)if(($logical11702=(shared_ow_891 < f64(2.0)),$logical11702?true:((f64(Math.abs(shared_dx_986)) + f64(Math.abs(shared_dy_984))) < f64(4.0))))(shared_n_982 = shared_at_945((f64(shared_x_966) + f64(shared_dx_986)),(f64(shared_y_964) + f64(shared_dy_984))));}}
if(truth(shared_n_982)){shared_p_871.dot(shared_x_966,shared_y_964,shared_st_873.v_outline,($nullish11704=$get11703(shared_items_872,(f64(shared_n_982) - f64(1.0)))!.v_a,(isNaN($nullish11704)?1.0:$nullish11704)));
continue;}
let shared_s_988:f64=($logical11706=($logical11705=shared_at_945((f64(shared_x_966) - f64(shared_ow_891)),(f64((f64(shared_y_964) - f64(1.0))) - f64(shared_ow_891))),truth($logical11705)?$logical11705:shared_at_945((f64((f64(shared_x_966) + f64(1.0))) - f64(shared_ow_891)),(f64((f64(shared_y_964) - f64(1.0))) - f64(shared_ow_891)))),truth($logical11706)?$logical11706:shared_at_945((f64(shared_x_966) - f64(shared_ow_891)),(f64(shared_y_964) - f64(shared_ow_891))));
if(truth(($logical11707=shared_s_988,truth($logical11707)?shared_st_873.v_shadow:$logical11707)))shared_p_871.dot(shared_x_966,shared_y_964,shared_st_873.v_shadow,(f64((($nullish11709=$get11708(shared_items_872,(f64(shared_s_988) - f64(1.0)))!.v_a,(isNaN($nullish11709)?1.0:$nullish11709)))) * f64(0.9)));}}}}
function shared_fn900(shared_it_901:Record8572|null=changetype<Record8572>(0),shared_k_902:f64=NaN,$arg2:Array<Record8572|null>=changetype<Array<Record8572|null>>(0)):void{let shared_g_904:Record8583|null=shared_it_901!.v_g;let shared_gh_906:f64=shared_g_904!.v_rows.length;let shared_h_908:f64=(f64(shared_gh_906) * f64(shared_it_901!.v_sy));let shared_bot_910:f64=(f64(shared_it_901!.v_y) + f64(shared_h_908));let shared_sl_912:f64=($nullish11710=shared_it_901!.v_slant,(isNaN($nullish11710)?0.0:$nullish11710));
{let shared_py_914:f64=Math.floor(shared_it_901!.v_y);for(;(shared_py_914 < f64(Math.ceil(shared_bot_910)));shared_py_914++){let shared_gy_916:f64=Math.floor((f64(((f64((f64(shared_py_914) + f64(0.5))) - f64(shared_it_901!.v_y)))) / f64(shared_it_901!.v_sy)));
if(($logical11711=(shared_gy_916 < f64(0.0)),$logical11711?true:(shared_gy_916 >= f64(shared_gh_906))))continue;
let shared_shift_918:f64=round((f64(((f64(((f64((f64(shared_bot_910) - f64(shared_py_914))) - f64(0.5)))) / f64(shared_it_901!.v_sy)))) * f64(shared_sl_912)));
let shared_ry_920:f64=(f64((f64((f64(shared_py_914) + f64(0.5))) - f64(shared_it_901!.v_y))) - f64((f64(shared_gy_916) * f64(shared_it_901!.v_sy))));let shared_row_922:Array<bool>|null=$get11712(shared_g_904!.v_rows,shared_gy_916);
{let shared_px_924:f64=(f64(Math.floor((f64(shared_it_901!.v_x) + f64(shared_shift_918)))) - f64(1.0));for(;(shared_px_924 <= f64(Math.ceil((f64((f64(shared_it_901!.v_x) + f64(shared_shift_918))) + f64((f64(shared_g_904!.v_w) * f64(shared_it_901!.v_sx)))))));shared_px_924++){let shared_fx_926:f64=(f64((f64((f64(shared_px_924) + f64(0.5))) - f64(shared_it_901!.v_x))) - f64(shared_shift_918));shared_gx_928=Math.floor((f64(shared_fx_926) / f64(shared_it_901!.v_sx)));
if(($logical11715=($logical11713=(shared_gx_928 < f64(0.0)),$logical11713?true:(shared_gx_928 >= f64(shared_g_904!.v_w))),$logical11715?true:!($get11714(shared_row_922,shared_gx_928))))continue;
let shared_i_930:f64=(f64((f64(((f64(shared_py_914) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_px_924) - f64(shared_x0_875)))));
if(($logical11716=(shared_i_930 < f64(0.0)),$logical11716?true:(shared_i_930 >= f64((f64(shared_W_893) * f64(shared_H_895))))))continue;
$store11717(shared_ids_863,shared_i_930,(f64(shared_k_902) + f64(1.0)));
let shared_rx_932:f64=(f64(shared_fx_926) - f64((f64(shared_gx_928) * f64(shared_it_901!.v_sx))));let shared_up_934:Array<bool>|null=((shared_gy_916 > f64(0.0))?$get11718(shared_g_904!.v_rows,(f64(shared_gy_916) - f64(1.0))):null);let shared_dn_936:Array<bool>|null=((shared_gy_916 < f64((f64(shared_gh_906) - f64(1.0))))?$get11719(shared_g_904!.v_rows,(f64(shared_gy_916) + f64(1.0))):null);
let shared_open_938:((a0:Array<bool>|null)=>bool)=shared_fn942;
$store11725(shared_edges_865,shared_i_930,f64(i32(i64(f64(i32(i64(((($logical11720=(shared_ry_920 < f64(1.0)),$logical11720?shared_open_938(shared_up_934):false)?1.0:0.0))))|i32(i64(((($logical11721=(shared_ry_920 >= f64((f64(shared_it_901!.v_sy) - f64(1.0)))),$logical11721?shared_open_938(shared_dn_936):false)?2.0:0.0)))))))|i32(i64(((($logical11724=(shared_rx_932 < f64(1.0)),$logical11724?!((($logical11723=(shared_gx_928 > f64(0.0)),$logical11723?$get11722(shared_row_922,(f64(shared_gx_928) - f64(1.0))):false))):false)?4.0:0.0))))));}}}}}
function shared_fn942(shared_r_943:Array<bool>|null=changetype<Array<bool>>(0)):bool{return ($logical11731=!((shared_r_943!=null)),$logical11731?true:(($logical11730=($logical11728=!($get11726(shared_r_943,shared_gx_928)),$logical11728?!($get11727(shared_r_943,(f64(shared_gx_928) - f64(1.0)))):false),$logical11730?!($get11729(shared_r_943,(f64(shared_gx_928) + f64(1.0)))):false)));
return false;}
function shared_fn950(shared_x_951:f64=NaN,shared_y_952:f64=NaN):f64{return ((($logical11734=($logical11733=($logical11732=(shared_x_951 < f64(shared_x0_875)),$logical11732?true:(shared_y_952 < f64(shared_y0_877))),$logical11733?true:(shared_x_951 >= f64(shared_x1_879))),$logical11734?true:(shared_y_952 >= f64(shared_y1_881)))?0.0:$get11735(shared_ids_863,(f64((f64(((f64(shared_y_952) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_x_951) - f64(shared_x0_875))))))));
return NaN;}
function shared_panel_840(shared_p_998:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,shared_w_1001:f64=NaN,$arg4:f64=NaN,$arg5:Record993=changetype<Record993>(0),$arg6:Record994=$object11736()):void{shared_x_999=$arg1;shared_y_1000=$arg2;shared_h_1002=$arg4;shared_col_1003=$arg5;const $bind11737:Record994=$arg6;shared_r_1005=(isNaN($bind11737.v_r)?3.0:$bind11737.v_r);shared_a_1007=(isNaN($bind11737.v_a)?1.0:$bind11737.v_a);shared_shine_1009=(isNaN($bind11737.v_shine)?0.0:$bind11737.v_shine);if(($logical11738=(shared_w_1001 < f64(2.0)),$logical11738?true:(shared_h_1002 < f64(2.0))))return;
shared_X1_1011=(f64(shared_x_999) + f64(shared_w_1001));shared_Y1_1013=(f64(shared_y_1000) + f64(shared_h_1002));
shared_p_998.shade(shared_x_999,shared_y_1000,shared_X1_1011,shared_Y1_1013,shared_fn1019);}
function shared_fn1019(shared_px_1020:f64=NaN,shared_py_1021:f64=NaN,shared_o_1022:PaintValue=changetype<PaintValue>(0)):f64{let shared_cx_1024:f64=Math.max(Math.max((f64((f64(shared_x_999) + f64(shared_r_1005))) - f64(shared_px_1020)),0.0),(f64(shared_px_1020) - f64(((f64(shared_X1_1011) - f64(shared_r_1005))))));let shared_cy_1026:f64=Math.max(Math.max((f64((f64(shared_y_1000) + f64(shared_r_1005))) - f64(shared_py_1021)),0.0),(f64(shared_py_1021) - f64(((f64(shared_Y1_1013) - f64(shared_r_1005))))));
let shared_e_1028:f64=(($logical11739=(shared_cx_1024 > f64(0.0)),$logical11739?(shared_cy_1026 > f64(0.0)):false)?(f64(shared_r_1005) - f64(hypot(shared_cx_1024,shared_cy_1026))):Math.min(Math.min(Math.min((f64(shared_px_1020) - f64(shared_x_999)),(f64(shared_X1_1011) - f64(shared_px_1020))),(f64(shared_py_1021) - f64(shared_y_1000))),(f64(shared_Y1_1013) - f64(shared_py_1021))));
if((shared_e_1028 < f64(0.0)))return NaN;
(shared_o_1022.a = shared_a_1007);
if((shared_e_1028 < f64(1.0)))return shared_col_1003.v_outline;
if(((f64(shared_py_1021) - f64(shared_y_1000)) < f64(2.0)))return shared_col_1003.v_rim;
if(((f64(shared_Y1_1013) - f64(shared_py_1021)) < f64(2.0)))return shared_col_1003.v_low;
if((shared_shine_1009 != null)){let shared_d_1030:f64=Math.abs((f64((f64(shared_px_1020) - f64((f64(((f64(shared_py_1021) - f64(shared_y_1000)))) * f64(0.6))))) - f64(shared_shine_1009)));
if((shared_d_1030 < f64(1.3)))return WHITE;
if((shared_d_1030 < f64(3.0)))return shared_col_1003.v_rim;}
return (((f64(shared_py_1021) - f64(shared_y_1000)) < f64((f64(shared_h_1002) * f64(0.45))))?shared_col_1003.v_top:shared_col_1003.v_body);
return NaN;}
function scene_medal_1032(scene_p_1067:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,$arg6:bool=false,$arg7:f64=NaN):void{scene_G_1068=$arg1;scene_B_1069=$arg2;scene_x_1070=$arg3;scene_y_1071=$arg4;scene_s_1072=$arg5;scene_white_1073=$arg6;scene_shine_1074=$arg7;scene_r_1076=(f64(10.0) * f64(scene_s_1072));
{const $items11740=[-(1.0),1.0];for(let $i11741:i32=0;$i11741<$items11740.length;$i11741++){let scene_sd_1078:f64=$items11740[$i11741];{scene_p_1067.polyColor(changetype<Array<Array<f64>>>([[(f64(scene_x_1070) + f64((f64((f64(scene_sd_1078) * f64(2.0))) * f64(scene_s_1072)))),(f64((f64(scene_y_1071) - f64(scene_r_1076))) + f64(2.0))],[(f64(scene_x_1070) + f64((f64((f64(scene_sd_1078) * f64(7.0))) * f64(scene_s_1072)))),(f64((f64(scene_y_1071) - f64(scene_r_1076))) + f64(2.0))],[(f64(scene_x_1070) + f64((f64((f64(scene_sd_1078) * f64(9.0))) * f64(scene_s_1072)))),(f64(scene_PY_1042) + f64(1.0))],[(f64(scene_x_1070) + f64((f64((f64(scene_sd_1078) * f64(4.0))) * f64(scene_s_1072)))),(f64(scene_PY_1042) + f64(1.0))]]),scene_fn1082);
scene_p_1067.line((f64(scene_x_1070) + f64((f64((f64(scene_sd_1078) * f64(2.0))) * f64(scene_s_1072)))),(f64((f64(scene_y_1071) - f64(scene_r_1076))) + f64(2.0)),(f64(scene_x_1070) + f64((f64((f64(scene_sd_1078) * f64(4.0))) * f64(scene_s_1072)))),(f64(scene_PY_1042) + f64(1.0)),$get11742(scene_B_1069,0.0));
scene_p_1067.line((f64(scene_x_1070) + f64((f64((f64(scene_sd_1078) * f64(7.0))) * f64(scene_s_1072)))),(f64((f64(scene_y_1071) - f64(scene_r_1076))) + f64(2.0)),(f64(scene_x_1070) + f64((f64((f64(scene_sd_1078) * f64(9.0))) * f64(scene_s_1072)))),(f64(scene_PY_1042) + f64(1.0)),$get11743(scene_B_1069,0.0));}}}
scene_st_1085=shape_star_463(scene_x_1070,(f64(scene_y_1071) + f64(0.5)),(f64(2.8) * f64(scene_s_1072)),(f64(6.5) * f64(scene_s_1072)),5.0);
scene_inStar_1087=scene_fn1092;
scene_p_1067.shade((f64((f64(scene_x_1070) - f64(scene_r_1076))) - f64(1.0)),(f64((f64(scene_y_1071) - f64(scene_r_1076))) - f64(1.0)),(f64((f64(scene_x_1070) + f64(scene_r_1076))) + f64(1.0)),(f64((f64(scene_y_1071) + f64(scene_r_1076))) + f64(1.0)),scene_fn1115);}
function scene_fn1082(scene_px_1083:f64=NaN,$arg1:f64=NaN):f64{return (((Math.abs((f64(scene_px_1083) - f64(scene_x_1070))) < f64((f64(4.5) * f64(scene_s_1072))))?$get11744(scene_B_1069,2.0):$get11745(scene_B_1069,3.0)));
return NaN;}
function scene_fn1092(scene_px_1093:f64=NaN,scene_py_1094:f64=NaN):bool{let scene_inside_1096:bool=false;
{let scene_i_1098:f64=0.0;let scene_j_1100:f64=(f64(scene_st_1085.length) - f64(1.0));for(;(scene_i_1098 < f64(scene_st_1085.length));(scene_j_1100 = scene_i_1098++)){const $bind11747:Array<f64>|null=$get11746(scene_st_1085,scene_i_1098);let scene_xi_1103:f64=$bind11747![0];let scene_yi_1105:f64=$bind11747![1];const $bind11749:Array<f64>|null=$get11748(scene_st_1085,scene_j_1100);let scene_xj_1108:f64=$bind11749![0];let scene_yj_1110:f64=$bind11749![1];
if(($logical11750=((scene_yi_1105 > f64(scene_py_1094)) != (scene_yj_1110 > f64(scene_py_1094))),$logical11750?(scene_px_1093 < f64((f64((f64(((f64(((f64(scene_xj_1108) - f64(scene_xi_1103)))) * f64(((f64(scene_py_1094) - f64(scene_yi_1105))))))) / f64(((f64(scene_yj_1110) - f64(scene_yi_1105)))))) + f64(scene_xi_1103)))):false))(scene_inside_1096 = !(scene_inside_1096));}}
return scene_inside_1096;
return false;}
function scene_fn1115(scene_px_1116:f64=NaN,scene_py_1117:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1119:f64=(f64(scene_px_1116) - f64(scene_x_1070));let scene_dy_1121:f64=(f64(scene_py_1117) - f64(scene_y_1071));let scene_d_1123:f64=hypot(scene_dx_1119,scene_dy_1121);
if((scene_d_1123 > f64(scene_r_1076)))return NaN;
if(scene_white_1073)return (((f64(scene_r_1076) - f64(scene_d_1123)) < f64(1.0))?$get11751(scene_G_1068,6.0):WHITE);
if(((f64(scene_r_1076) - f64(scene_d_1123)) < f64(1.0)))return $get11752(scene_G_1068,0.0);
let scene_l_1125:f64=(f64(-(((f64((f64(scene_dx_1119) * f64(0.6))) + f64((f64(scene_dy_1121) * f64(0.8))))))) / f64(scene_r_1076));
if(($logical11753=(scene_shine_1074 != null),$logical11753?(Math.abs((f64((f64(scene_dx_1119) - f64((f64(scene_dy_1121) * f64(0.6))))) - f64(scene_shine_1074))) < f64(1.2)):false))return WHITE;
if(((f64(scene_r_1076) - f64(scene_d_1123)) < f64(2.5)))return ((scene_l_1125 > f64(0.2))?$get11754(scene_G_1068,6.0):((scene_l_1125 > f64(-(0.3)))?$get11755(scene_G_1068,4.0):$get11756(scene_G_1068,3.0)));
if(scene_inStar_1087(scene_px_1116,scene_py_1117))return (($logical11759=($logical11758=($logical11757=!(scene_inStar_1087((f64(scene_px_1116) + f64(1.0)),scene_py_1117)),$logical11757?true:!(scene_inStar_1087((f64(scene_px_1116) - f64(1.0)),scene_py_1117))),$logical11758?true:!(scene_inStar_1087(scene_px_1116,(f64(scene_py_1117) + f64(1.0))))),$logical11759?true:!(scene_inStar_1087(scene_px_1116,(f64(scene_py_1117) - f64(1.0)))))?$get11760(scene_G_1068,2.0):(((f64(scene_dx_1119) + f64(scene_dy_1121)) < f64(0.0))?$get11761(scene_G_1068,7.0):$get11762(scene_G_1068,6.0)));
return ((scene_l_1125 > f64(0.4))?$get11763(scene_G_1068,5.0):((scene_l_1125 > f64(-(0.2)))?$get11764(scene_G_1068,4.0):$get11765(scene_G_1068,3.0)));
return NaN;}
function scene_create_1034(scene_o_1130:Record1235=changetype<Record1235>(0)):Record10307{scene_G_1132=fit(scene_o_1130.v_palette,8.0);scene_B_1134=fit(scene_o_1130.v_ribbon,5.0);scene_R_1136=new Rng(scene_o_1130.v_seed);
scene_ps_1138=new Particles(scene_R_1136,null,[$get11771(scene_G_1132,7.0),$get11772(scene_G_1132,6.0),$get11773(scene_G_1132,5.0),$get11774(scene_G_1132,3.0)],0);scene_lights_1140=new Lights();
scene_title_1142=shared_spell_836(scene_o_1130.v_title,"mini");scene_sub_1144=shared_spell_836(scene_o_1130.v_text,"mini");scene_TX_1146=(f64(scene_PX_1040) + f64(34.0));
scene_t_1148=0.0;scene_popped_1150=false;
scene_end_1152=(f64(2.4) - f64(0.05));
scene_xAt_1154=scene_fn1158;
return $object11775(scene_fn1163,scene_fn1173);
return changetype<Record10307>(0);}
function scene_fn1158(scene_t_1159:f64=NaN):f64{return (((scene_t_1159 < f64(scene_IN_1044))?(f64(30.0) * f64(pow((f64(1.0) - f64((f64(scene_t_1159) / f64(scene_IN_1044)))),3.0))):((scene_t_1159 < f64(scene_OUT_1050))?(f64((f64(-(3.0)) * f64(exp((f64(-(((f64(scene_t_1159) - f64(scene_IN_1044))))) * f64(12.0)))))) * f64(sin((f64(((f64(scene_t_1159) - f64(scene_IN_1044)))) * f64(30.0))))):((numbers_seg_397(scene_t_1159,scene_OUT_1050,(f64(scene_OUT_1050) + f64(0.06))) < f64(1.0))?(f64(-(3.0)) * f64(numbers_seg_397(scene_t_1159,scene_OUT_1050,(f64(scene_OUT_1050) + f64(0.06))))):(f64(-(3.0)) + f64((f64(33.0) * f64(ease_inQuad(numbers_seg_397(scene_t_1159,(f64(scene_OUT_1050) + f64(0.06)),(f64(scene_OUT_1050) + f64(0.24))))))))))));
return NaN;}
function scene_fn1163(scene_dt_1164:f64=NaN):void{(scene_t_1148 += scene_dt_1164);
if(($logical11776=!(scene_popped_1150),$logical11776?(scene_t_1148 >= f64((f64(scene_MEDAL_1046) + f64(0.06)))):false)){(scene_popped_1150 = true);
scene_lights_1140.add(scene_MX_1052,scene_MY_1054,36.0,$get11777(scene_G_1132,5.0),0.7,0.4);
{let scene_i_1166:f64=0.0;for(;(scene_i_1166 < f64(12.0));scene_i_1166++){let scene_an_1168:f64=(f64((f64(((f64(scene_i_1166) / f64(12.0)))) * f64(TAU))) + f64(scene_R_1136.range(-(0.2),0.2)));let scene_sp_1170:f64=scene_R_1136.range(40.0,90.0);
scene_ps_1138.spawn(6.0,(f64(scene_MX_1052) + f64((f64(cos(scene_an_1168)) * f64(9.0)))),(f64(scene_MY_1054) + f64((f64(sin(scene_an_1168)) * f64(9.0)))),(f64(cos(scene_an_1168)) * f64(scene_sp_1170)),(f64((f64(sin(scene_an_1168)) * f64(scene_sp_1170))) * f64(0.6)),scene_R_1136.range(0.25,0.45),[$get11781(scene_G_1132,7.0),$get11782(scene_G_1132,6.0),$get11783(scene_G_1132,5.0)][i32(Math.floor(scene_R_1136.next()*[$get11784(scene_G_1132,7.0),$get11785(scene_G_1132,6.0),$get11786(scene_G_1132,5.0)].length))],(truth((f64(scene_i_1166) % f64(3.0)))?0.6:scene_R_1136.range(1.2,1.8)));}}}
if(($logical11788=($logical11787=(scene_t_1148 > f64(0.5)),$logical11787?(scene_t_1148 < f64(scene_OUT_1050)):false),$logical11788?scene_R_1136.chance(0.05):false))scene_ps_1138.spawn(6.0,(f64(scene_MX_1052) + f64(scene_R_1136.range(-(11.0),11.0))),(f64(scene_MY_1054) + f64(scene_R_1136.range(-(11.0),9.0))),0.0,-(scene_R_1136.range(4.0,10.0)),Math.min(scene_R_1136.range(0.3,0.5),(f64(scene_end_1152) - f64(scene_t_1148))),$get11789(scene_G_1132,6.0),(scene_R_1136.chance(0.3)?1.4:0.6));
scene_ps_1138.update(scene_dt_1164);
scene_lights_1140.update(scene_dt_1164);}
function scene_fn1173(scene_p_1174:Writer=changetype<Writer>(0)):void{scene_x_1176=scene_xAt_1154(scene_t_1148);let scene_out_1178:bool=(scene_t_1148 > f64((f64(scene_OUT_1050) + f64(0.06))));scene_a_1180=((scene_t_1148 < f64(0.05))?0.5:(scene_out_1178?(f64(1.0) - f64(numbers_seg_397(scene_t_1148,(f64(scene_OUT_1050) + f64(0.12)),(f64(scene_OUT_1050) + f64(0.24))))):1.0));
if((scene_a_1180 <= f64(0.0)))return;
let scene_moving_1182:bool=($logical11790=(scene_t_1148 < f64((f64(scene_IN_1044) * f64(0.8)))),$logical11790?true:scene_out_1178);
if(scene_moving_1182){let scene_i_1184:f64=0.0;for(;(scene_i_1184 < f64(8.0));scene_i_1184++){let scene_y_1186:f64=(f64((f64(scene_PY_1042) + f64(3.0))) + f64((f64(rand(Math.floor((f64(scene_t_1148) * f64(30.0))),scene_i_1184,1.0)) * f64(((f64(scene_PH_1038) - f64(6.0)))))));let scene_L_1188:f64=(f64(10.0) + f64((f64(rand(Math.floor((f64(scene_t_1148) * f64(30.0))),scene_i_1184,2.0)) * f64(26.0))));let scene_x0_1190:f64=(f64((f64((f64(scene_x_1176) + f64((f64(scene_PW_1036) / f64(2.0))))) + f64(2.0))) + f64((f64(rand(scene_i_1184,3.0)) * f64(6.0))));
scene_p_1174.lineBoth(scene_x0_1190,scene_y_1186,Math.min(106.0,(f64(scene_x0_1190) + f64(scene_L_1188))),scene_y_1186,scene_fn1194,scene_fn1199);}}
let scene_sh_1202:f64=numbers_seg_397(scene_t_1148,scene_SHINE_1048,(f64(scene_SHINE_1048) + f64(0.36)));let scene_shine_1204:f64=(($logical11791=(scene_sh_1202 > f64(0.0)),$logical11791?(scene_sh_1202 < f64(1.0)):false)?(f64((f64(scene_PX_1040) - f64(12.0))) + f64((f64(((f64(scene_PW_1036) + f64(30.0)))) * f64(ease_inOutSine(scene_sh_1202))))):0.0);
shared_panel_840(scene_p_1174,(f64(scene_PX_1040) + f64(scene_x_1176)),scene_PY_1042,scene_PW_1036,scene_PH_1038,scene_INK_1056,$object11792(4.0,scene_a_1180,((scene_shine_1204 == null)?0.0:(f64(scene_shine_1204) + f64(scene_x_1176)))));
scene_p_1174.line((f64((f64(scene_PX_1040) + f64(scene_x_1176))) + f64(4.0)),(f64(scene_PY_1042) + f64(1.0)),(f64((f64((f64(scene_PX_1040) + f64(scene_x_1176))) + f64(scene_PW_1036))) - f64(5.0)),(f64(scene_PY_1042) + f64(1.0)),$get11793(scene_G_1132,4.0),scene_a_1180);
scene_p_1174.px((f64((f64(scene_PX_1040) + f64(scene_x_1176))) + f64(3.0)),(f64(scene_PY_1042) + f64(1.0)),$get11794(scene_G_1132,2.0));
let scene_ti_1206:Array<Record8572|null>=$array11796(($array11797((scene_title_1142.v_letters)!,scene_fn1210))!,scene_fn1215);
shared_drawWord_838(scene_p_1174,scene_ti_1206,$object11798([$get11799(scene_G_1132,4.0),$get11800(scene_G_1132,5.0),$get11801(scene_G_1132,6.0)],$get11802(scene_G_1132,7.0),$get11803(scene_G_1132,3.0),scene_INK_1056.v_outline,0.0,((scene_shine_1204 == null)?0.0:(f64(scene_shine_1204) + f64(scene_x_1176))),scene_PY_1042,$get11804(scene_G_1132,7.0)));
let scene_si_1218:Array<Record8572|null>=$array11806(($array11807((scene_sub_1144.v_letters)!,scene_fn1222))!,scene_fn1227);
shared_drawWord_838(scene_p_1174,scene_si_1218,$object11808([hex(-5204838.0),hex(-1649448.0),WHITE],WHITE,hex(-7968658.0),scene_INK_1056.v_outline,0.0,((scene_shine_1204 == null)?0.0:(f64(scene_shine_1204) + f64(scene_x_1176))),scene_PY_1042));
let scene_mk_1230:f64=(f64(scene_t_1148) - f64(scene_MEDAL_1046));
if((scene_mk_1230 > f64(0.0))){let scene_s_1232:f64=((scene_mk_1230 < f64(0.035))?1.5:(f64(1.0) + f64((f64((f64(0.35) * f64(exp((f64(-(scene_mk_1230)) * f64(16.0)))))) * f64(cos((f64(scene_mk_1230) * f64(28.0))))))));
scene_medal_1032(scene_p_1174,scene_G_1132,scene_B_1134,(f64(scene_MX_1052) + f64(scene_x_1176)),scene_MY_1054,scene_s_1232,(scene_mk_1230 < f64(0.07)),((scene_shine_1204 == null)?0.0:(f64((f64(scene_shine_1204) - f64(scene_MX_1052))) + f64(4.0))));
scene_p_1174.glow((f64(scene_MX_1052) + f64(scene_x_1176)),scene_MY_1054,20.0,$get11809(scene_G_1132,5.0),(f64((f64(0.3) * f64(scene_a_1180))) + f64((((scene_mk_1230 < f64(0.15))?(f64(0.5) * f64(((f64(1.0) - f64((f64(scene_mk_1230) / f64(0.15))))))):0.0)))));
let scene_g_1234:f64=(f64(((f64(((f64(scene_t_1148) - f64(1.5)))) % f64(0.9)))) / f64(0.9));
if(($logical11810=(scene_t_1148 > f64(1.5)),$logical11810?(scene_g_1234 < f64(0.25)):false))sparkle(scene_p_1174,(f64((f64(scene_MX_1052) + f64(scene_x_1176))) - f64(4.0)),(f64(scene_MY_1054) - f64(4.0)),(f64(4.0) * f64(sin((f64(((f64(scene_g_1234) / f64(0.25)))) * f64(Math.PI))))),$get11811(scene_G_1132,7.0),$get11812(scene_G_1132,6.0),0.5);}
scene_ps_1138.draw();
scene_lights_1140.draw();}
function scene_fn1194(scene_u_1195:f64=NaN):f64{return (((scene_u_1195 < f64(0.3))?WHITE:((scene_u_1195 < f64(0.6))?$get11813(scene_G_1132,6.0):$get11814(scene_G_1132,4.0))));
return NaN;}
function scene_fn1199(scene_u_1200:f64=NaN):f64{return (f64(scene_a_1180) * f64(((f64(1.1) - f64(scene_u_1200)))));
return NaN;}
function scene_fn1210(scene_L_1211:Record8506=changetype<Record8506>(0),$arg1:f64=NaN,$arg2:Array<Record8506>=changetype<Array<Record8506>>(0)):Record8583|null{return scene_L_1211.v_g;
return changetype<Record8583>(0);}
function scene_fn1215(scene_L_1216:Record8506=changetype<Record8506>(0),$arg1:f64=NaN,$arg2:Array<Record8506>=changetype<Array<Record8506>>(0)):Record8572|null{return ($object11815(scene_L_1216.v_g,(f64((f64(scene_TX_1146) + f64(scene_x_1176))) + f64((f64(scene_L_1216.v_x) * f64(2.0)))),(f64(scene_PY_1042) + f64(5.0)),2.0,2.0,scene_a_1180));
return changetype<Record8572>(0);}
function scene_fn1222(scene_L_1223:Record8506=changetype<Record8506>(0),$arg1:f64=NaN,$arg2:Array<Record8506>=changetype<Array<Record8506>>(0)):Record8583|null{return scene_L_1223.v_g;
return changetype<Record8583>(0);}
function scene_fn1227(scene_L_1228:Record8506=changetype<Record8506>(0),$arg1:f64=NaN,$arg2:Array<Record8506>=changetype<Array<Record8506>>(0)):Record8572|null{return ($object11816(scene_L_1228.v_g,(f64((f64(scene_TX_1146) + f64(scene_x_1176))) + f64((f64(scene_L_1228.v_x) * f64(2.0)))),(f64(scene_PY_1042) + f64(19.0)),2.0,2.0,scene_a_1180));
return changetype<Record8572>(0);}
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
let support_PF_615:Record1804=$object11817(1.0,2.0,4.0);
let support_B_617:Record1816=$object11818(0.0,1.0,2.0);
let shared_FONTS_842:Record3047=$object11819($object11820(5.0,2.0,1.0,$object11821($object11822(3.0,[[true,true,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object11823(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object11824(3.0,[[true,true,false],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object11825(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,true],[true,true,false]]),$object11826(3.0,[[true,false,true],[true,false,true],[true,true,true],[false,false,true],[false,false,true]]),$object11827(3.0,[[true,true,true],[true,false,false],[true,true,false],[false,false,true],[true,true,false]]),$object11828(3.0,[[false,true,true],[true,false,false],[true,true,true],[true,false,true],[true,true,true]]),$object11829(3.0,[[true,true,true],[false,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object11830(3.0,[[true,true,true],[true,false,true],[true,true,true],[true,false,true],[true,true,true]]),$object11831(3.0,[[true,true,true],[true,false,true],[true,true,true],[false,false,true],[true,true,false]]),$object11832(3.0,[[false,true,false],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object11833(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,true,false]]),$object11834(3.0,[[false,true,true],[true,false,false],[true,false,false],[true,false,false],[false,true,true]]),$object11835(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,true,false]]),$object11836(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,true,true]]),$object11837(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,false,false]]),$object11838(3.0,[[false,true,true],[true,false,false],[true,false,true],[true,false,true],[false,true,true]]),$object11839(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object11840(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object11841(3.0,[[false,false,true],[false,false,true],[false,false,true],[true,false,true],[false,true,false]]),$object11842(3.0,[[true,false,true],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object11843(3.0,[[true,false,false],[true,false,false],[true,false,false],[true,false,false],[true,true,true]]),$object11844(3.0,[[true,false,true],[true,true,true],[true,true,true],[true,false,true],[true,false,true]]),$object11845(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,false,true]]),$object11846(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object11847(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,false],[true,false,false]]),$object11848(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,true,false],[false,true,true]]),$object11849(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object11850(3.0,[[false,true,true],[true,false,false],[false,true,false],[false,false,true],[true,true,false]]),$object11851(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false]]),$object11852(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object11853(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object11854(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,true,true],[true,false,true]]),$object11855(3.0,[[true,false,true],[true,false,true],[false,true,false],[true,false,true],[true,false,true]]),$object11856(3.0,[[true,false,true],[true,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object11857(3.0,[[true,true,true],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object11858(3.0,[[false,false,false],[false,true,false],[true,true,true],[false,true,false],[false,false,false]]),$object11859(3.0,[[false,false,false],[false,false,false],[true,true,true],[false,false,false],[false,false,false]]),$object11860(1.0,[[true],[true],[true],[false],[true]]),$object11861(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,false],[false,true,false]]),$object11862(1.0,[[false],[false],[false],[false],[true]]),$object11863(2.0,[[false,false],[false,false],[false,false],[false,true],[true,false]]),$object11864(1.0,[[false],[true],[false],[true],[false]]),$object11865(3.0,[[false,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,false]]),$object11866(3.0,[[true,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,true]]),$object11867(3.0,[[false,false,false],[true,false,true],[false,true,false],[true,false,true],[false,false,false]]),$object11868(3.0,[[true,false,true],[false,true,false],[true,false,true],[false,false,false],[false,false,false]]),$object11869(1.0,[[true],[true],[false],[false],[false]]),$object11870(2.0,[[false,true],[true,false],[true,false],[true,false],[false,true]]),$object11871(2.0,[[true,false],[false,true],[false,true],[false,true],[true,false]]),$object11872(3.0,[[false,false,true],[false,true,false],[true,false,false],[false,true,false],[false,false,true]]),$object11873(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,true,false],[true,false,false]]),$object11874(3.0,[[false,false,false],[true,true,true],[false,false,false],[true,true,true],[false,false,false]]),$object11875(3.0,[[false,false,false],[false,false,false],[false,false,false],[false,false,false],[true,true,true]]),$object11876(3.0,[[true,false,true],[true,true,true],[true,false,true],[true,true,true],[true,false,true]]))),$object11877(7.0,3.0,1.0,$object11878($object11879(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,true,true],[true,false,true,false,true],[true,true,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11880(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object11881(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,true,true,true,true]]),$object11882(5.0,[[true,true,true,true,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,true,false],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11883(5.0,[[false,false,false,true,false],[false,false,true,true,false],[false,true,false,true,false],[true,false,false,true,false],[true,true,true,true,true],[false,false,false,true,false],[false,false,false,true,false]]),$object11884(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11885(5.0,[[false,false,true,true,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11886(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[false,true,false,false,false],[false,true,false,false,false]]),$object11887(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11888(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,true,true,false,false]]),$object11889(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object11890(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object11891(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,true],[false,true,true,true,false]]),$object11892(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object11893(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object11894(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object11895(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true]]),$object11896(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object11897(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object11898(5.0,[[false,false,true,true,true],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[true,false,false,true,false],[false,true,true,false,false]]),$object11899(5.0,[[true,false,false,false,true],[true,false,false,true,false],[true,false,true,false,false],[true,true,false,false,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object11900(5.0,[[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object11901(5.0,[[true,false,false,false,true],[true,true,false,true,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object11902(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,true,false,false,true],[true,false,true,false,true],[true,false,false,true,true],[true,false,false,false,true],[true,false,false,false,true]]),$object11903(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11904(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object11905(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,false,true,false],[false,true,true,false,true]]),$object11906(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object11907(5.0,[[false,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[false,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,true,true,true,false]]),$object11908(5.0,[[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object11909(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11910(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false]]),$object11911(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,true,false,true],[false,true,false,true,false]]),$object11912(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true],[true,false,false,false,true]]),$object11913(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object11914(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object11915(1.0,[[true],[true],[true],[true],[true],[false],[true]]),$object11916(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,false,false],[false,false,true,false,false]]),$object11917(5.0,[[false,false,false,false,false],[false,false,true,false,false],[false,false,true,false,false],[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,false,false,false]]),$object11918(4.0,[[false,false,false,false],[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false],[false,false,false,false]]),$object11919(1.0,[[false],[false],[false],[false],[false],[false],[true]]),$object11920(2.0,[[false,false],[false,false],[false,false],[false,false],[false,false],[false,true],[true,false]]),$object11921(1.0,[[false],[false],[true],[false],[false],[true],[false]]),$object11922(5.0,[[false,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object11923(5.0,[[true,true,false,false,false],[true,true,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,true,true],[false,false,false,true,true]]),$object11924(5.0,[[false,false,false,false,false],[false,false,false,false,false],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true]]),$object11925(5.0,[[false,false,false,false,false],[false,false,true,false,false],[true,false,true,false,true],[false,true,true,true,false],[true,false,true,false,true],[false,false,true,false,false],[false,false,false,false,false]]),$object11926(1.0,[[true],[true],[false],[false],[false],[false],[false]]),$object11927(4.0,[[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true]]),$object11928(4.0,[[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false]]),$object11929(4.0,[[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false]]),$object11930(3.0,[[false,false,true],[false,true,false],[true,false,false],[true,false,false],[true,false,false],[false,true,false],[false,false,true]]),$object11931(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,false,true],[false,false,true],[false,true,false],[true,false,false]]),$object11932(5.0,[[false,true,false,true,false],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[false,true,false,true,false]]))));
let shared_ids_863:Int16Array=new Int16Array(i32(4096.0));let shared_edges_865:Uint8Array=new Uint8Array(i32(4096.0));
let scene_PW_1036:f64=130.0;let scene_PH_1038:f64=34.0;let scene_PX_1040:f64=(f64(-(scene_PW_1036)) / f64(2.0));let scene_PY_1042:f64=(f64(-(scene_PH_1038)) / f64(2.0));let scene_IN_1044:f64=0.2;let scene_MEDAL_1046:f64=0.26;let scene_SHINE_1048:f64=0.95;let scene_OUT_1050:f64=1.92;
let scene_MX_1052:f64=(f64(scene_PX_1040) + f64(17.0));let scene_MY_1054:f64=2.0;
let scene_INK_1056:Record993=$object11933(hex(-15463923.0),hex(-9154726.0),hex(-13098198.0),hex(-13821151.0),hex(-14937835.0));
function $array11623(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object11624():Record473{const r=new Record473();return r;}
function $get11626(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get11627(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get11629(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get11633(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push11634(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object11635():Record514{const r=new Record514();return r;}
function $get11637(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get11639(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object11641(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object11644(a0:f64):Record1727{const r=new Record1727();r.v_length=a0;return r;}
function $from11646(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array11648(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get11649(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11650(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array11652(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get11653(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11654(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11655(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11656(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11657():Record2647{const r=new Record2647();return r;}
function $array11658(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get11665(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11667(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $key11670(a:Record3047,k:string):Record3050{if(k=="mini")return a.v_mini;if(k=="big")return a.v_big;return changetype<Record3050>(0);}
function $key11673(a:Record3059,k:string):Record8583|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8583>(0);}
function $key11674(a:Record3059,k:string):Record8583|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8583>(0);}
function $object11677(a0:string,a1:Record8583|null,a2:f64,a3:f64,a4:f64):Record8506{const r=new Record8506();r.v_ch=a0;r.v_g=a1;r.v_x=a2;r.v_w=a3;r.v_h=a4;return r;}
function $object11679(a0:Array<Record8506>,a1:f64,a2:f64):Record8528{const r=new Record8528();r.v_letters=a0;r.v_w=a1;r.v_h=a2;return r;}
function $array11684(a:Array<Record8572|null>,cb:((a0:Record8572|null,a1:f64,a2:Array<Record8572|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get11687(a:Array<Record8572|null>,i:f64):Record8572|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8572>(0);}
function $get11688(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11689(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11690(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11692(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11695(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11703(a:Array<Record8572|null>,i:f64):Record8572|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8572>(0);}
function $get11708(a:Array<Record8572|null>,i:f64):Record8572|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8572>(0);}
function $get11712(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get11714(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store11717(a:Int16Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i32(r);return r;}
function $get11718(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get11719(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get11722(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store11725(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get11726(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get11727(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get11729(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get11735(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11736():Record994{const r=new Record994();return r;}
function $get11742(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11743(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11744(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11745(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11746(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get11748(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get11751(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11752(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11754(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11755(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11756(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11760(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11761(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11762(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11763(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11764(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11765(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11767(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11768(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11769(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11770(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11766(a0:Rng,a1:Array<f64>):Record10176{const r=new Record10176();r.v_rng=a0;r.v_sparks=a1;return r;}
function $get11771(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11772(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11773(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11774(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11775(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record10307{const r=new Record10307();r.v_update=a0;r.v_draw=a1;return r;}
function $get11777(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11778(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11779(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11780(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11781(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11782(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11783(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11784(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11785(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11786(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11789(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11792(a0:f64,a1:f64,a2:f64):Record994{const r=new Record994();r.v_r=a0;r.v_a=a1;r.v_shine=a2;return r;}
function $get11793(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11794(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array11795(a:Array<Record8506>,cb:((a0:Record8506,a1:f64,a2:Array<Record8506>)=>Record8583|null)):Array<Record8506>{const out=new Array<Record8506>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array11796(a:Array<Record8506>,cb:((a0:Record8506,a1:f64,a2:Array<Record8506>)=>Record8572|null)):Array<Record8572|null>{const out=new Array<Record8572|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array11797(a:Array<Record8506>,cb:((a0:Record8506,a1:f64,a2:Array<Record8506>)=>Record8583|null)):Array<Record8506>{const out=new Array<Record8506>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get11799(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11800(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11801(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11802(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11803(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11804(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11798(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record867{const r=new Record867();r.v_fill=a0;r.v_edge=a1;r.v_under=a2;r.v_outline=a3;r.v_shadow=a4;r.v_shine=a5;r.v_shineY=a6;r.v_glint=a7;return r;}
function $array11805(a:Array<Record8506>,cb:((a0:Record8506,a1:f64,a2:Array<Record8506>)=>Record8583|null)):Array<Record8506>{const out=new Array<Record8506>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array11806(a:Array<Record8506>,cb:((a0:Record8506,a1:f64,a2:Array<Record8506>)=>Record8572|null)):Array<Record8572|null>{const out=new Array<Record8572|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array11807(a:Array<Record8506>,cb:((a0:Record8506,a1:f64,a2:Array<Record8506>)=>Record8583|null)):Array<Record8506>{const out=new Array<Record8506>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $object11808(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record867{const r=new Record867();r.v_fill=a0;r.v_edge=a1;r.v_under=a2;r.v_outline=a3;r.v_shadow=a4;r.v_shine=a5;r.v_shineY=a6;return r;}
function $get11809(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11811(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11812(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11813(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11814(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11815(a0:Record8583|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record8572|null{const r=new Record8572();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_sx=a3;r.v_sy=a4;r.v_a=a5;return r;}
function $object11816(a0:Record8583|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record8572|null{const r=new Record8572();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_sx=a3;r.v_sy=a4;r.v_a=a5;return r;}
function $object11817(a0:f64,a1:f64,a2:f64):Record1804{const r=new Record1804();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object11818(a0:f64,a1:f64,a2:f64):Record1816{const r=new Record1816();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object11822(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11823(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11824(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11825(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11826(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11827(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11828(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11829(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11830(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11831(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11832(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11833(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11834(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11835(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11836(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11837(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11838(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11839(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11840(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11841(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11842(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11843(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11844(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11845(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11846(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11847(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11848(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11849(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11850(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11851(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11852(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11853(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11854(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11855(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11856(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11857(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11858(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11859(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11860(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11861(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11862(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11863(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11864(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11865(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11866(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11867(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11868(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11869(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11870(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11871(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11872(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11873(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11874(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11875(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11876(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11821(a0:Record8583|null,a1:Record8583|null,a2:Record8583|null,a3:Record8583|null,a4:Record8583|null,a5:Record8583|null,a6:Record8583|null,a7:Record8583|null,a8:Record8583|null,a9:Record8583|null,a10:Record8583|null,a11:Record8583|null,a12:Record8583|null,a13:Record8583|null,a14:Record8583|null,a15:Record8583|null,a16:Record8583|null,a17:Record8583|null,a18:Record8583|null,a19:Record8583|null,a20:Record8583|null,a21:Record8583|null,a22:Record8583|null,a23:Record8583|null,a24:Record8583|null,a25:Record8583|null,a26:Record8583|null,a27:Record8583|null,a28:Record8583|null,a29:Record8583|null,a30:Record8583|null,a31:Record8583|null,a32:Record8583|null,a33:Record8583|null,a34:Record8583|null,a35:Record8583|null,a36:Record8583|null,a37:Record8583|null,a38:Record8583|null,a39:Record8583|null,a40:Record8583|null,a41:Record8583|null,a42:Record8583|null,a43:Record8583|null,a44:Record8583|null,a45:Record8583|null,a46:Record8583|null,a47:Record8583|null,a48:Record8583|null,a49:Record8583|null,a50:Record8583|null,a51:Record8583|null,a52:Record8583|null,a53:Record8583|null,a54:Record8583|null):Record3059{const r=new Record3059();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u2b_=a36;r.v__u2d_=a37;r.v__u21_=a38;r.v__u3f_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u28_=a48;r.v__u29_=a49;r.v__u3c_=a50;r.v__u3e_=a51;r.v__u3d_=a52;r.v__=a53;r.v__u23_=a54;return r;}
function $object11820(a0:f64,a1:f64,a2:f64,a3:Record3059):Record3050{const r=new Record3050();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object11879(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11880(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11881(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11882(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11883(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11884(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11885(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11886(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11887(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11888(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11889(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11890(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11891(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11892(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11893(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11894(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11895(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11896(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11897(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11898(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11899(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11900(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11901(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11902(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11903(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11904(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11905(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11906(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11907(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11908(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11909(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11910(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11911(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11912(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11913(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11914(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11915(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11916(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11917(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11918(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11919(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11920(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11921(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11922(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11923(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11924(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11925(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11926(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11927(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11928(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11929(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11930(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11931(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11932(a0:f64,a1:Array<Array<bool>|null>):Record8583|null{const r=new Record8583();r.v_w=a0;r.v_rows=a1;return r;}
function $object11878(a0:Record8583|null,a1:Record8583|null,a2:Record8583|null,a3:Record8583|null,a4:Record8583|null,a5:Record8583|null,a6:Record8583|null,a7:Record8583|null,a8:Record8583|null,a9:Record8583|null,a10:Record8583|null,a11:Record8583|null,a12:Record8583|null,a13:Record8583|null,a14:Record8583|null,a15:Record8583|null,a16:Record8583|null,a17:Record8583|null,a18:Record8583|null,a19:Record8583|null,a20:Record8583|null,a21:Record8583|null,a22:Record8583|null,a23:Record8583|null,a24:Record8583|null,a25:Record8583|null,a26:Record8583|null,a27:Record8583|null,a28:Record8583|null,a29:Record8583|null,a30:Record8583|null,a31:Record8583|null,a32:Record8583|null,a33:Record8583|null,a34:Record8583|null,a35:Record8583|null,a36:Record8583|null,a37:Record8583|null,a38:Record8583|null,a39:Record8583|null,a40:Record8583|null,a41:Record8583|null,a42:Record8583|null,a43:Record8583|null,a44:Record8583|null,a45:Record8583|null,a46:Record8583|null,a47:Record8583|null,a48:Record8583|null,a49:Record8583|null,a50:Record8583|null,a51:Record8583|null,a52:Record8583|null,a53:Record8583|null):Record3059{const r=new Record3059();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u21_=a36;r.v__u3f_=a37;r.v__u2b_=a38;r.v__u2d_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u3c_=a48;r.v__u3e_=a49;r.v__u3d_=a50;r.v__u28_=a51;r.v__u29_=a52;r.v__u23_=a53;return r;}
function $object11877(a0:f64,a1:f64,a2:f64,a3:Record3059):Record3050{const r=new Record3050();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object11819(a0:Record3050,a1:Record3050):Record3047{const r=new Record3047();r.v_mini=a0;r.v_big=a1;return r;}
function $object11933(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record993{const r=new Record993();r.v_outline=a0;r.v_rim=a1;r.v_top=a2;r.v_body=a3;r.v_low=a4;return r;}
function $object11935(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1861|null,a12:f64,a13:f64):Record1861|null{const r=new Record1861();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get11937(a:Array<Record1861|null>,i:f64):Record1861|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1861>(0);}
function $array11944(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get11946(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11947(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11948(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11949(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11950(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11951():Record1826{const r=new Record1826();return r;}
let savedFx:Record10307=changetype<Record10307>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1235();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_ribbon=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28])))];o.v_title=parameterText(0);o.v_text=parameterText(1);o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1034(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
