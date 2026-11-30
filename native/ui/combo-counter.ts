// Native port of ui/combo-counter; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1722{v_length:f64=NaN;}
class Record2642{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3042{v_mini:Record3045=changetype<Record3045>(0);v_big:Record3045=changetype<Record3045>(0);}
class Record3045{v_h:f64=NaN;v_space:f64=NaN;v_gap:f64=NaN;v_glyphs:Record3054=changetype<Record3054>(0);}
class Record8501{v_ch:string="";v_g:Record8578|null=changetype<Record8578>(0);v_x:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;}
class Record3054{v_0:Record8578|null=changetype<Record8578>(0);v_1:Record8578|null=changetype<Record8578>(0);v_2:Record8578|null=changetype<Record8578>(0);v_3:Record8578|null=changetype<Record8578>(0);v_4:Record8578|null=changetype<Record8578>(0);v_5:Record8578|null=changetype<Record8578>(0);v_6:Record8578|null=changetype<Record8578>(0);v_7:Record8578|null=changetype<Record8578>(0);v_8:Record8578|null=changetype<Record8578>(0);v_9:Record8578|null=changetype<Record8578>(0);v_A:Record8578|null=changetype<Record8578>(0);v_B:Record8578|null=changetype<Record8578>(0);v_C:Record8578|null=changetype<Record8578>(0);v_D:Record8578|null=changetype<Record8578>(0);v_E:Record8578|null=changetype<Record8578>(0);v_F:Record8578|null=changetype<Record8578>(0);v_G:Record8578|null=changetype<Record8578>(0);v_H:Record8578|null=changetype<Record8578>(0);v_I:Record8578|null=changetype<Record8578>(0);v_J:Record8578|null=changetype<Record8578>(0);v_K:Record8578|null=changetype<Record8578>(0);v_L:Record8578|null=changetype<Record8578>(0);v_M:Record8578|null=changetype<Record8578>(0);v_N:Record8578|null=changetype<Record8578>(0);v_O:Record8578|null=changetype<Record8578>(0);v_P:Record8578|null=changetype<Record8578>(0);v_Q:Record8578|null=changetype<Record8578>(0);v_R:Record8578|null=changetype<Record8578>(0);v_S:Record8578|null=changetype<Record8578>(0);v_T:Record8578|null=changetype<Record8578>(0);v_U:Record8578|null=changetype<Record8578>(0);v_V:Record8578|null=changetype<Record8578>(0);v_W:Record8578|null=changetype<Record8578>(0);v_X:Record8578|null=changetype<Record8578>(0);v_Y:Record8578|null=changetype<Record8578>(0);v_Z:Record8578|null=changetype<Record8578>(0);v__u2b_:Record8578|null=changetype<Record8578>(0);v__u2d_:Record8578|null=changetype<Record8578>(0);v__u21_:Record8578|null=changetype<Record8578>(0);v__u3f_:Record8578|null=changetype<Record8578>(0);v__u2e_:Record8578|null=changetype<Record8578>(0);v__u2c_:Record8578|null=changetype<Record8578>(0);v__u3a_:Record8578|null=changetype<Record8578>(0);v__u2f_:Record8578|null=changetype<Record8578>(0);v__u25_:Record8578|null=changetype<Record8578>(0);v_x:Record8578|null=changetype<Record8578>(0);v__u2a_:Record8578|null=changetype<Record8578>(0);v__u27_:Record8578|null=changetype<Record8578>(0);v__u28_:Record8578|null=changetype<Record8578>(0);v__u29_:Record8578|null=changetype<Record8578>(0);v__u3c_:Record8578|null=changetype<Record8578>(0);v__u3e_:Record8578|null=changetype<Record8578>(0);v__u3d_:Record8578|null=changetype<Record8578>(0);v__:Record8578|null=changetype<Record8578>(0);v__u23_:Record8578|null=changetype<Record8578>(0);}
class Record8578{v_rows:Array<Array<bool>|null>=changetype<Array<Array<bool>|null>>(0);v_w:f64=NaN;}
class Record8523{v_letters:Array<Record8501>=changetype<Array<Record8501>>(0);v_w:f64=NaN;v_h:f64=NaN;}
class Record10739{v_g:Record8578|null=changetype<Record8578>(0);v_sy:f64=NaN;v_sx:f64=NaN;v_slant:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_flash:f64=NaN;v_a:f64=NaN;}
class Record867{v_ow:f64=NaN;v_fill:Array<f64>=changetype<Array<f64>>(0);v_shine:f64=NaN;v_glint:f64=NaN;v_shineY:f64=NaN;v_edge:f64=NaN;v_under:f64=NaN;v_outline:f64=NaN;v_shadow:f64=NaN;}
class Record1232{v_palette:Array<f64>=changetype<Array<f64>>(0);v_count:f64=NaN;v_label:string="";v_seed:f64=NaN;}
class Record9705{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record9773{v_length:f64=NaN;}
class Record9893{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1856|null>=changetype<Array<Record1856|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1821=$object11736()){(this.v_list = []);
(this.v_ground = ($nullish11737=support_opts_625.v_ground,($nullish11737==null?(support_fn628):$nullish11737)));}
add(support_b_635:Record1856|null=changetype<Record1856>(0)):void{let support_life_637:f64=($nullish11719=support_b_635!.v_life,(isNaN($nullish11719)?1.0:$nullish11719));
this.v_list.push($object11720(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1856|null=$get11722(this.v_list,support_i_649);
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
if(($logical11724=($logical11723=(support_b_651!.v_g <= f64(0.0)),$logical11723?true:(support_b_651!.v_y < f64(support_floor_653))),$logical11724?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical11725=(support_b_651!.v_bounce > f64(0.0)),$logical11725?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items11726=this.v_list;for(let $i11727:i32=0;$i11727<$items11726.length;$i11727++){let support_b_663:Record1856|null=$items11726[$i11727];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array11729(((($nullish11730=support_b_663!.v_ramp,($nullish11730==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish11730))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get11731(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get11732(support_R_673,(f64(support_n_675) - f64(1.0))):$get11733(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get11734(support_R_673,(f64(support_n_675) - f64(3.0))):$get11735(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1799{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1811{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1856{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1821{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical11406:bool=false;
let $logical11415:f64=NaN;
let $logical11416:f64=NaN;
let $logical11435:bool=false;
let $nullish11443:f64=NaN;
let $nullish11444:f64=NaN;
let $logical11445:bool=false;
let $logical11446:bool=false;
let $logical11447:bool=false;
let $logical11448:bool=false;
let $logical11450:bool=false;
let $logical11452:bool=false;
let $logical11453:bool=false;
let $nullish11459:Record8578|null=changetype<Record8578>(0);
let $nullish11460:Record8578|null=changetype<Record8578>(0);
let $nullish11466:f64=NaN;
let $nullish11467:f64=NaN;
let $nullish11469:f64=NaN;
let $nullish11470:f64=NaN;
let $nullish11475:f64=NaN;
let $nullish11477:f64=NaN;
let $logical11478:f64=NaN;
let $logical11480:bool=false;
let $logical11481:bool=false;
let $logical11482:bool=false;
let $nullish11483:f64=NaN;
let $logical11484:bool=false;
let $logical11485:bool=false;
let $logical11486:bool=false;
let $nullish11488:f64=NaN;
let $logical11489:f64=NaN;
let $logical11490:f64=NaN;
let $logical11491:f64=NaN;
let $nullish11493:f64=NaN;
let $nullish11494:f64=NaN;
let $logical11495:bool=false;
let $logical11497:bool=false;
let $logical11499:bool=false;
let $logical11500:bool=false;
let $logical11504:bool=false;
let $logical11505:bool=false;
let $logical11507:bool=false;
let $logical11508:bool=false;
let $logical11512:bool=false;
let $logical11514:bool=false;
let $logical11515:bool=false;
let $logical11516:bool=false;
let $logical11517:bool=false;
let $logical11518:bool=false;
let $logical11520:bool=false;
let $logical11537:bool=false;
let $logical11539:bool=false;
let $logical11540:bool=false;
let $logical11547:bool=false;
let $logical11555:bool=false;
let $logical11560:bool=false;
let $logical11562:bool=false;
let $logical11563:bool=false;
let $logical11564:bool=false;
let $logical11565:bool=false;
let $logical11581:bool=false;
let $logical11588:bool=false;
let $logical11589:bool=false;
let $logical11597:Record8578|null=changetype<Record8578>(0);
let $logical11600:Record8578|null=changetype<Record8578>(0);
let $nullish11719:f64=NaN;
let $logical11723:bool=false;
let $logical11724:bool=false;
let $logical11725:bool=false;
let $nullish11728:Array<f64>=changetype<Array<f64>>(0);
let $nullish11730:Array<f64>=changetype<Array<f64>>(0);
let $nullish11737:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_lx_1193:f64=NaN;
let scene_by_1186:f64=NaN;
let scene_bx_1184:f64=NaN;
let scene_items_1182:Array<Record10739|null>=changetype<Array<Record10739|null>>(0);
let scene_bs_1180:f64=NaN;
let scene_r_1154:f64=NaN;
let scene_g_1231:f64=NaN;
let scene_a_1171:f64=NaN;
let scene_flash_1169:f64=NaN;
let scene_pulse_1167:f64=NaN;
let scene_stretch_1165:f64=NaN;
let scene_x_1161:f64=NaN;
let scene_rk_1152:f64=NaN;
let scene_sy_1130:f64=NaN;
let scene_sx_1128:f64=NaN;
let scene_xAt_1097:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_out_1095:bool=false;
let scene_hit_1093:bool=false;
let scene_t_1091:f64=NaN;
let scene_spikes_1082:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);
let scene_BASE_1080:f64=NaN;
let scene_X0_1078:f64=NaN;
let scene_W_1076:f64=NaN;
let scene_LS_1074:f64=NaN;
let scene_BS_1072:f64=NaN;
let scene_lab_1070:Record8523=changetype<Record8523>(0);
let scene_big_1068:Record8523=changetype<Record8523>(0);
let scene_lights_1066:Lights=changetype<Lights>(0);
let scene_ps_1064:Particles=changetype<Particles>(0);
let scene_SHADOW_1062:f64=NaN;
let scene_R_1060:Rng=changetype<Rng>(0);
let scene_C_1058:Array<f64>=changetype<Array<f64>>(0);
let scene_o_1056:Record1232=changetype<Record1232>(0);
let scene_dir_1027:f64=NaN;
let scene_C_1024:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical11406=(numbers_t_415 <= f64(numbers_t0_416)),$logical11406?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array11407((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object11408()):Array<Array<f64>|null>{const $bind11409:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind11409.v_jag)?0.22:$bind11409.v_jag);let shape_depth_485:f64=(isNaN($bind11409.v_depth)?5.0:$bind11409.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get11410(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind11412:Array<f64>|null=$get11411(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind11412![0];let shape_ay_498:f64=$bind11412![1];const $bind11414:Array<f64>|null=$get11413(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind11414![0];let shape_by_503:f64=$bind11414![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push11418(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical11415=shape_L_509,truth($logical11415)?$logical11415:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical11416=shape_L_509,truth($logical11416)?$logical11416:1.0)))))) * f64(shape_off_511))))],$get11417(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object11419()):Array<Array<Array<f64>|null>>{const $bind11420:Record514=$arg2;let shape_count_521:f64=(isNaN($bind11420.v_count)?3.0:$bind11420.v_count);let shape_len_523:f64=(isNaN($bind11420.v_len)?20.0:$bind11420.v_len);let shape_jag_525:f64=(isNaN($bind11420.v_jag)?0.3:$bind11420.v_jag);let shape_spread_527:f64=(isNaN($bind11420.v_spread)?0.9:$bind11420.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind11422:Array<f64>|null=$get11421(shape_path_519,shape_i_533);let shape_x_536:f64=$bind11422![0];let shape_y_538:f64=$bind11422![1];const $bind11424:Array<f64>|null=$get11423(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind11424![0];let shape_py_543:f64=$bind11424![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object11425(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from11430(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array11432((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get11433(support_R_707,(f64(support_n_709) - f64(2.0))):$get11434(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical11435=(support_r_739 <= f64(0.0)),$logical11435?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array11436((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get11437(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get11438(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get11439(support_R_750,(f64(support_n_752) - f64(3.0))):$get11440(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2642=$object11441()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array11442((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish11443=support_opts_786.v_a,(isNaN($nullish11443)?1.0:$nullish11443));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish11444=support_opts_786.v_glint,(isNaN($nullish11444)?-(1.0):$nullish11444));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical11448=($logical11446=($logical11445=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical11445?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical11446?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical11448?true:(($logical11447=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical11447?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get11449(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical11450=(support_glint_805 >= f64(0.0)),$logical11450?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get11451(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical11453=($logical11452=(support_u_816 >= f64(0.0)),$logical11452?(support_u_816 <= f64(1.0)):false),$logical11453?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_spell_836(shared_str_848:string="",shared_font_849:string="big"):Record8523{let shared_F_851:Record3045=$key11454(shared_FONTS_842,shared_font_849);let shared_letters_853:Array<Record8501>=[];
let shared_x_855:f64=0.0;
{const $str11455=shared_str_848;for(let $ch11456:i32=0;$ch11456<$str11455.length;$ch11456++){let shared_ch_857:string=$str11455.charAt($ch11456);{let shared_g_859:Record8578|null=($nullish11460=($nullish11459=$key11457(shared_F_851.v_glyphs,shared_ch_857),($nullish11459==null?$key11458(shared_F_851.v_glyphs,shared_ch_857.toUpperCase()):$nullish11459)),($nullish11460==null?null:$nullish11460));
let shared_w_861:f64=((shared_g_859!=null)?shared_g_859!.v_w:shared_F_851.v_space);
shared_letters_853.push($object11461(shared_ch_857,shared_g_859,shared_x_855,shared_w_861,shared_F_851.v_h));
(shared_x_855 += (f64(shared_w_861) + f64(shared_F_851.v_gap)));}}}
return $object11463(shared_letters_853,Math.max(0.0,(f64(shared_x_855) - f64(shared_F_851.v_gap))),shared_F_851.v_h);
return changetype<Record8523>(0);}
function shared_drawWord_838(shared_p_871:Writer=changetype<Writer>(0),shared_items_872:Array<Record10739|null>=changetype<Array<Record10739|null>>(0),shared_st_873:Record867=changetype<Record867>(0)):void{if(!(truth(shared_items_872.length)))return;
shared_x0_875=Infinity;shared_y0_877=Infinity;shared_x1_879=-(Infinity);shared_y1_881=-(Infinity);
{const $items11464=shared_items_872;for(let $i11465:i32=0;$i11465<$items11464.length;$i11465++){let shared_it_883:Record10739|null=$items11464[$i11465];{let shared_h_885:f64=(f64(shared_it_883!.v_g!.v_rows.length) * f64(shared_it_883!.v_sy));let shared_w_887:f64=(f64(shared_it_883!.v_g!.v_w) * f64(shared_it_883!.v_sx));let shared_sl_889:f64=(f64(Math.abs(($nullish11466=shared_it_883!.v_slant,(isNaN($nullish11466)?0.0:$nullish11466)))) * f64(shared_it_883!.v_g!.v_rows.length));
(shared_x0_875 = Math.min(shared_x0_875,(f64(shared_it_883!.v_x) - f64(shared_sl_889))));
(shared_x1_879 = Math.max(shared_x1_879,(f64((f64(shared_it_883!.v_x) + f64(shared_w_887))) + f64(shared_sl_889))));
(shared_y0_877 = Math.min(shared_y0_877,shared_it_883!.v_y));
(shared_y1_881 = Math.max(shared_y1_881,(f64(shared_it_883!.v_y) + f64(shared_h_885))));}}}
let shared_ow_891:f64=($nullish11467=shared_st_873.v_ow,(isNaN($nullish11467)?1.0:$nullish11467));
(shared_x0_875 = (f64((f64(Math.floor(shared_x0_875)) - f64(1.0))) - f64(shared_ow_891)));
(shared_y0_877 = (f64((f64(Math.floor(shared_y0_877)) - f64(1.0))) - f64(shared_ow_891)));
(shared_x1_879 = (f64((f64(Math.ceil(shared_x1_879)) + f64(2.0))) + f64(shared_ow_891)));
(shared_y1_881 = (f64((f64(Math.ceil(shared_y1_881)) + f64(3.0))) + f64(shared_ow_891)));
shared_W_893=(f64(shared_x1_879) - f64(shared_x0_875));shared_H_895=(f64(shared_y1_881) - f64(shared_y0_877));
if(((f64(shared_W_893) * f64(shared_H_895)) > f64(shared_ids_863.length)))(((shared_ids_863 = new Int16Array(i32((f64((f64(shared_W_893) * f64(shared_H_895))) * f64(2.0)))))) , ((shared_edges_865 = new Uint8Array(i32((f64((f64(shared_W_893) * f64(shared_H_895))) * f64(2.0)))))));
shared_ids_863.fill(i32(0.0));
$array11468((shared_items_872)!,shared_fn900);
let shared_at_945:((a0:f64,a1:f64)=>f64)=shared_fn950;
let shared_F_954:Array<f64>=shared_st_873.v_fill;let shared_nF_956:f64=shared_F_954.length;let shared_shine_958:f64=shared_st_873.v_shine;let shared_glint_960:f64=($nullish11469=shared_st_873.v_glint,(isNaN($nullish11469)?WHITE:$nullish11469));let shared_sy0_962:f64=($nullish11470=shared_st_873.v_shineY,(isNaN($nullish11470)?shared_y0_877:$nullish11470));
{let shared_y_964:f64=shared_y0_877;for(;(shared_y_964 < f64(shared_y1_881));shared_y_964++){let shared_x_966:f64=shared_x0_875;for(;(shared_x_966 < f64(shared_x1_879));shared_x_966++){let shared_id_968:f64=shared_at_945(shared_x_966,shared_y_964);
if(truth(shared_id_968)){let shared_it_970:Record10739|null=$get11471(shared_items_872,(f64(shared_id_968) - f64(1.0)));let shared_v_972:f64=(f64(((f64((f64(shared_y_964) + f64(0.5))) - f64(shared_it_970!.v_y)))) / f64(((f64(shared_it_970!.v_g!.v_rows.length) * f64(shared_it_970!.v_sy)))));
let shared_i_974:f64=Math.min((f64(shared_nF_956) - f64(1.0)),Math.max(0.0,Math.floor((f64(((f64(1.0) - f64(shared_v_972)))) * f64(shared_nF_956)))));
let shared_c_976:f64=$get11472(shared_F_954,shared_i_974);
let shared_e_978:f64=$get11473(shared_edges_865,(f64((f64(((f64(shared_y_964) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_x_966) - f64(shared_x0_875))))));
if(truth(f64(i32(i64(shared_e_978))&i32(i64(1.0)))))(shared_c_976 = ($nullish11475=shared_st_873.v_edge,(isNaN($nullish11475)?$get11474(shared_F_954,(f64(shared_nF_956) - f64(1.0))):$nullish11475)));else if(truth(f64(i32(i64(shared_e_978))&i32(i64(2.0)))))(shared_c_976 = ($nullish11477=shared_st_873.v_under,(isNaN($nullish11477)?$get11476(shared_F_954,0.0):$nullish11477)));else if(($logical11478=f64(i32(i64(shared_e_978))&i32(i64(4.0))),truth($logical11478)?(shared_i_974 < f64((f64(shared_nF_956) - f64(1.0)))):false))(shared_c_976 = $get11479(shared_F_954,(f64(shared_i_974) + f64(1.0))));
if(($logical11480=!isNaN(shared_shine_958),$logical11480?(shared_shine_958 != null):false)){let shared_d_980:f64=Math.abs((f64((f64((f64(shared_x_966) + f64(0.5))) - f64((f64(((f64((f64(shared_y_964) + f64(0.5))) - f64(shared_sy0_962)))) * f64(0.6))))) - f64(shared_shine_958)));
if((shared_d_980 < f64(1.1)))(shared_c_976 = WHITE);else if((shared_d_980 < f64(2.4)))(shared_c_976 = shared_glint_960);}
if(($logical11482=(shared_it_970!.v_flash > f64(0.6)),$logical11482?true:(($logical11481=(shared_it_970!.v_flash > f64(0.25)),$logical11481?(shared_v_972 < f64(0.5)):false))))(shared_c_976 = WHITE);
shared_p_871.dot(shared_x_966,shared_y_964,shared_c_976,($nullish11483=shared_it_970!.v_a,(isNaN($nullish11483)?1.0:$nullish11483)));
continue;}
let shared_n_982:f64=0.0;
{let shared_dy_984:f64=-(shared_ow_891);for(;($logical11484=(shared_dy_984 <= f64(shared_ow_891)),$logical11484?!(truth(shared_n_982)):false);shared_dy_984++){let shared_dx_986:f64=-(shared_ow_891);for(;($logical11485=(shared_dx_986 <= f64(shared_ow_891)),$logical11485?!(truth(shared_n_982)):false);shared_dx_986++)if(($logical11486=(shared_ow_891 < f64(2.0)),$logical11486?true:((f64(Math.abs(shared_dx_986)) + f64(Math.abs(shared_dy_984))) < f64(4.0))))(shared_n_982 = shared_at_945((f64(shared_x_966) + f64(shared_dx_986)),(f64(shared_y_964) + f64(shared_dy_984))));}}
if(truth(shared_n_982)){shared_p_871.dot(shared_x_966,shared_y_964,shared_st_873.v_outline,($nullish11488=$get11487(shared_items_872,(f64(shared_n_982) - f64(1.0)))!.v_a,(isNaN($nullish11488)?1.0:$nullish11488)));
continue;}
let shared_s_988:f64=($logical11490=($logical11489=shared_at_945((f64(shared_x_966) - f64(shared_ow_891)),(f64((f64(shared_y_964) - f64(1.0))) - f64(shared_ow_891))),truth($logical11489)?$logical11489:shared_at_945((f64((f64(shared_x_966) + f64(1.0))) - f64(shared_ow_891)),(f64((f64(shared_y_964) - f64(1.0))) - f64(shared_ow_891)))),truth($logical11490)?$logical11490:shared_at_945((f64(shared_x_966) - f64(shared_ow_891)),(f64(shared_y_964) - f64(shared_ow_891))));
if(truth(($logical11491=shared_s_988,truth($logical11491)?shared_st_873.v_shadow:$logical11491)))shared_p_871.dot(shared_x_966,shared_y_964,shared_st_873.v_shadow,(f64((($nullish11493=$get11492(shared_items_872,(f64(shared_s_988) - f64(1.0)))!.v_a,(isNaN($nullish11493)?1.0:$nullish11493)))) * f64(0.9)));}}}}
function shared_fn900(shared_it_901:Record10739|null=changetype<Record10739>(0),shared_k_902:f64=NaN,$arg2:Array<Record10739|null>=changetype<Array<Record10739|null>>(0)):void{let shared_g_904:Record8578|null=shared_it_901!.v_g;let shared_gh_906:f64=shared_g_904!.v_rows.length;let shared_h_908:f64=(f64(shared_gh_906) * f64(shared_it_901!.v_sy));let shared_bot_910:f64=(f64(shared_it_901!.v_y) + f64(shared_h_908));let shared_sl_912:f64=($nullish11494=shared_it_901!.v_slant,(isNaN($nullish11494)?0.0:$nullish11494));
{let shared_py_914:f64=Math.floor(shared_it_901!.v_y);for(;(shared_py_914 < f64(Math.ceil(shared_bot_910)));shared_py_914++){let shared_gy_916:f64=Math.floor((f64(((f64((f64(shared_py_914) + f64(0.5))) - f64(shared_it_901!.v_y)))) / f64(shared_it_901!.v_sy)));
if(($logical11495=(shared_gy_916 < f64(0.0)),$logical11495?true:(shared_gy_916 >= f64(shared_gh_906))))continue;
let shared_shift_918:f64=round((f64(((f64(((f64((f64(shared_bot_910) - f64(shared_py_914))) - f64(0.5)))) / f64(shared_it_901!.v_sy)))) * f64(shared_sl_912)));
let shared_ry_920:f64=(f64((f64((f64(shared_py_914) + f64(0.5))) - f64(shared_it_901!.v_y))) - f64((f64(shared_gy_916) * f64(shared_it_901!.v_sy))));let shared_row_922:Array<bool>|null=$get11496(shared_g_904!.v_rows,shared_gy_916);
{let shared_px_924:f64=(f64(Math.floor((f64(shared_it_901!.v_x) + f64(shared_shift_918)))) - f64(1.0));for(;(shared_px_924 <= f64(Math.ceil((f64((f64(shared_it_901!.v_x) + f64(shared_shift_918))) + f64((f64(shared_g_904!.v_w) * f64(shared_it_901!.v_sx)))))));shared_px_924++){let shared_fx_926:f64=(f64((f64((f64(shared_px_924) + f64(0.5))) - f64(shared_it_901!.v_x))) - f64(shared_shift_918));shared_gx_928=Math.floor((f64(shared_fx_926) / f64(shared_it_901!.v_sx)));
if(($logical11499=($logical11497=(shared_gx_928 < f64(0.0)),$logical11497?true:(shared_gx_928 >= f64(shared_g_904!.v_w))),$logical11499?true:!($get11498(shared_row_922,shared_gx_928))))continue;
let shared_i_930:f64=(f64((f64(((f64(shared_py_914) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_px_924) - f64(shared_x0_875)))));
if(($logical11500=(shared_i_930 < f64(0.0)),$logical11500?true:(shared_i_930 >= f64((f64(shared_W_893) * f64(shared_H_895))))))continue;
$store11501(shared_ids_863,shared_i_930,(f64(shared_k_902) + f64(1.0)));
let shared_rx_932:f64=(f64(shared_fx_926) - f64((f64(shared_gx_928) * f64(shared_it_901!.v_sx))));let shared_up_934:Array<bool>|null=((shared_gy_916 > f64(0.0))?$get11502(shared_g_904!.v_rows,(f64(shared_gy_916) - f64(1.0))):null);let shared_dn_936:Array<bool>|null=((shared_gy_916 < f64((f64(shared_gh_906) - f64(1.0))))?$get11503(shared_g_904!.v_rows,(f64(shared_gy_916) + f64(1.0))):null);
let shared_open_938:((a0:Array<bool>|null)=>bool)=shared_fn942;
$store11509(shared_edges_865,shared_i_930,f64(i32(i64(f64(i32(i64(((($logical11504=(shared_ry_920 < f64(1.0)),$logical11504?shared_open_938(shared_up_934):false)?1.0:0.0))))|i32(i64(((($logical11505=(shared_ry_920 >= f64((f64(shared_it_901!.v_sy) - f64(1.0)))),$logical11505?shared_open_938(shared_dn_936):false)?2.0:0.0)))))))|i32(i64(((($logical11508=(shared_rx_932 < f64(1.0)),$logical11508?!((($logical11507=(shared_gx_928 > f64(0.0)),$logical11507?$get11506(shared_row_922,(f64(shared_gx_928) - f64(1.0))):false))):false)?4.0:0.0))))));}}}}}
function shared_fn942(shared_r_943:Array<bool>|null=changetype<Array<bool>>(0)):bool{return ($logical11515=!((shared_r_943!=null)),$logical11515?true:(($logical11514=($logical11512=!($get11510(shared_r_943,shared_gx_928)),$logical11512?!($get11511(shared_r_943,(f64(shared_gx_928) - f64(1.0)))):false),$logical11514?!($get11513(shared_r_943,(f64(shared_gx_928) + f64(1.0)))):false)));
return false;}
function shared_fn950(shared_x_951:f64=NaN,shared_y_952:f64=NaN):f64{return ((($logical11518=($logical11517=($logical11516=(shared_x_951 < f64(shared_x0_875)),$logical11516?true:(shared_y_952 < f64(shared_y0_877))),$logical11517?true:(shared_x_951 >= f64(shared_x1_879))),$logical11518?true:(shared_y_952 >= f64(shared_y1_881)))?0.0:$get11519(shared_ids_863,(f64((f64(((f64(shared_y_952) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_x_951) - f64(shared_x0_875))))))));
return NaN;}
function shared_shake_840(shared_t_998:f64=NaN,shared_amp_999:f64=NaN,shared_t0_1000:f64=0.0,shared_len_1001:f64=0.3,shared_seed_1002:f64=1.0,shared_hz_1003:f64=32.0):Array<f64>{if(($logical11520=(shared_t_998 < f64(shared_t0_1000)),$logical11520?true:(shared_t_998 > f64((f64(shared_t0_1000) + f64(shared_len_1001))))))return [0.0,0.0];
let shared_k_1005:f64=(f64(1.0) - f64((f64(((f64(shared_t_998) - f64(shared_t0_1000)))) / f64(shared_len_1001))));
return [round((f64((f64((f64(noise((f64(shared_t_998) * f64(shared_hz_1003)),shared_seed_1002)) * f64(shared_amp_999))) * f64(shared_k_1005))) * f64(1.7))),round((f64((f64((f64(noise((f64(shared_t_998) * f64(shared_hz_1003)),(f64(shared_seed_1002) + f64(7.0)))) * f64(shared_amp_999))) * f64(shared_k_1005))) * f64(1.3)))];
return changetype<Array<f64>>(0);}
function scene_speedLines_1007(scene_p_1023:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_t_1025:f64=NaN,scene_k_1026:f64=NaN,$arg4:f64=NaN):void{scene_C_1024=$arg1;scene_dir_1027=$arg4;if((scene_k_1026 <= f64(0.02)))return;
let scene_f_1029:f64=Math.floor((f64(scene_t_1025) * f64(30.0)));
{let scene_i_1031:f64=0.0;for(;(scene_i_1031 < f64(18.0));scene_i_1031++){if((rand(scene_f_1029,scene_i_1031,3.0) > f64(scene_k_1026)))continue;
let scene_y_1033:f64=round((f64(((f64(rand(scene_f_1029,scene_i_1031,1.0)) - f64(0.5)))) * f64(60.0)));let scene_L_1035:f64=(f64(16.0) + f64((f64(rand(scene_f_1029,scene_i_1031,2.0)) * f64(50.0))));let scene_x_1037:f64=(f64(((f64(rand(scene_f_1029,scene_i_1031,4.0)) - f64(0.5)))) * f64(190.0));
let scene_x0_1039:f64=Math.max(-(100.0),(f64(scene_x_1037) - f64((f64(scene_L_1035) / f64(2.0)))));let scene_x1_1041:f64=Math.min(100.0,(f64(scene_x_1037) + f64((f64(scene_L_1035) / f64(2.0)))));
scene_p_1023.lineBoth(scene_x0_1039,scene_y_1033,scene_x1_1041,scene_y_1033,scene_fn1045,scene_fn1050);}}}
function scene_fn1045(scene_u_1046:f64=NaN):f64{return ((((((scene_dir_1027 > f64(0.0))?scene_u_1046:(f64(1.0) - f64(scene_u_1046)))) > f64(0.75))?WHITE:(((((scene_dir_1027 > f64(0.0))?scene_u_1046:(f64(1.0) - f64(scene_u_1046)))) > f64(0.35))?$get11521(scene_C_1024,6.0):$get11522(scene_C_1024,4.0))));
return NaN;}
function scene_fn1050(scene_u_1051:f64=NaN):f64{return ((((((scene_dir_1027 > f64(0.0))?scene_u_1051:(f64(1.0) - f64(scene_u_1051)))) < f64(0.25))?0.6:1.0));
return NaN;}
function scene_create_1009($arg0:Record1232=changetype<Record1232>(0)):Record9893{scene_o_1056=$arg0;scene_C_1058=fit(scene_o_1056.v_palette,8.0);scene_R_1060=new Rng(scene_o_1056.v_seed);scene_SHADOW_1062=scale($get11523(scene_C_1058,0.0),0.5);
scene_ps_1064=new Particles(scene_R_1060,null,[$get11529(scene_C_1058,7.0),$get11530(scene_C_1058,6.0),$get11531(scene_C_1058,5.0),$get11532(scene_C_1058,3.0)],0);scene_lights_1066=new Lights();
scene_big_1068=shared_spell_836(("x"+jsString(round(scene_o_1056.v_count))));scene_lab_1070=shared_spell_836(scene_o_1056.v_label);
scene_BS_1072=4.0;scene_LS_1074=2.0;scene_W_1076=(f64((f64((f64(scene_big_1068.v_w) * f64(scene_BS_1072))) + f64(4.0))) + f64((f64(scene_lab_1070.v_w) * f64(scene_LS_1074))));scene_X0_1078=(f64(-(scene_W_1076)) / f64(2.0));scene_BASE_1080=12.0;
scene_spikes_1082=$from11535(10.0,scene_fn1087);
scene_t_1091=0.0;scene_hit_1093=false;scene_out_1095=false;
scene_xAt_1097=scene_fn1101;
return $object11536(scene_fn1108,scene_fn1124);
return changetype<Record9893>(0);}
function scene_fn1087(scene___1088:f64=NaN,scene_i_1089:f64=NaN):Array<f64>{return [(f64((f64(((f64(scene_i_1089) / f64(10.0)))) * f64(TAU))) + f64(scene_R_1060.range(-(0.15),0.15))),scene_R_1060.range(14.0,24.0)];
return changetype<Array<f64>>(0);}
function scene_fn1101(scene_t_1102:f64=NaN):f64{(scene_t_1102 = Math.max(0.0,scene_t_1102));
if((scene_t_1102 < f64(scene_HIT_1011)))return (f64(-(32.0)) * f64(pow((f64(1.0) - f64((f64(scene_t_1102) / f64(scene_HIT_1011)))),2.0)));
if((scene_t_1102 < f64(scene_OUT_1015)))return (f64((f64(7.0) * f64(exp((f64(-(((f64(scene_t_1102) - f64(scene_HIT_1011))))) * f64(18.0)))))) * f64(sin((f64(((f64(scene_t_1102) - f64(scene_HIT_1011)))) * f64(34.0)))));
let scene_u_1104:f64=numbers_seg_397(scene_t_1102,scene_OUT_1015,(f64(scene_OUT_1015) + f64(0.2)));
return ((scene_u_1104 < f64(0.3))?(f64(-(4.0)) * f64(ease_outQuad((f64(scene_u_1104) / f64(0.3))))):(f64(-(4.0)) + f64((f64(24.0) * f64(ease_inQuad((f64(((f64(scene_u_1104) - f64(0.3)))) / f64(0.7))))))));
return NaN;}
function scene_fn1108(scene_dt_1109:f64=NaN):void{(scene_t_1091 += scene_dt_1109);
if(($logical11537=!(scene_hit_1093),$logical11537?(scene_t_1091 >= f64(scene_HIT_1011)):false)){(scene_hit_1093 = true);
scene_lights_1066.add(0.0,0.0,70.0,$get11538(scene_C_1058,5.0),0.7,0.4);
scene_lights_1066.add(-(20.0),0.0,34.0,WHITE,0.8,0.1);
{let scene_i_1111:f64=0.0;for(;(scene_i_1111 < f64(26.0));scene_i_1111++){let scene_an_1113:f64=(f64(scene_R_1060.range(-(1.2),1.2)) + f64(((scene_R_1060.chance(0.3)?Math.PI:0.0))));let scene_sp_1115:f64=scene_R_1060.range(120.0,300.0);
scene_ps_1064.spawn(0.0,scene_R_1060.range(-(20.0),20.0),scene_R_1060.range(-(8.0),8.0),(f64(cos(scene_an_1113)) * f64(scene_sp_1115)),(f64((f64((f64(sin(scene_an_1113)) * f64(scene_sp_1115))) * f64(0.6))) - f64(20.0)),scene_R_1060.range(0.12,0.3));}}}
if(($logical11540=($logical11539=(scene_t_1091 > f64(scene_BEAT_1013)),$logical11539?(scene_t_1091 < f64(scene_OUT_1015)):false),$logical11540?scene_R_1060.chance(0.1):false)){let scene_x_1117:f64=(f64(scene_X0_1078) + f64(scene_R_1060.range(0.0,(f64(scene_big_1068.v_w) * f64(scene_BS_1072)))));let scene_y_1119:f64=(f64(scene_BASE_1080) - f64(scene_R_1060.range(0.0,30.0)));
scene_ps_1064.spawn(6.0,scene_x_1117,scene_y_1119,scene_R_1060.range(-(10.0),10.0),-(scene_R_1060.range(5.0,20.0)),scene_R_1060.range(0.25,0.45),[$get11543(scene_C_1058,7.0),$get11544(scene_C_1058,6.0)][i32(Math.floor(scene_R_1060.next()*[$get11545(scene_C_1058,7.0),$get11546(scene_C_1058,6.0)].length))],(scene_R_1060.chance(0.3)?1.6:0.6));}
if(($logical11547=!(scene_out_1095),$logical11547?(scene_t_1091 >= f64((f64(scene_OUT_1015) + f64(0.06)))):false)){(scene_out_1095 = true);
{let scene_i_1121:f64=0.0;for(;(scene_i_1121 < f64(10.0));scene_i_1121++)scene_ps_1064.spawn(1.0,scene_R_1060.range(-(50.0),30.0),scene_R_1060.range(-(14.0),10.0),scene_R_1060.range(220.0,320.0),scene_R_1060.range(-(10.0),10.0),scene_R_1060.range(0.06,0.14),[$get11550(scene_C_1058,7.0),$get11551(scene_C_1058,6.0)][i32(Math.floor(scene_R_1060.next()*[$get11552(scene_C_1058,7.0),$get11553(scene_C_1058,6.0)].length))],1.0);}}
scene_ps_1064.update(scene_dt_1109);
scene_lights_1066.update(scene_dt_1109);}
function scene_fn1124(scene_p_1125:Writer=changetype<Writer>(0)):void{const $bind11554:Array<f64>=shared_shake_840(scene_t_1091,3.0,scene_HIT_1011,0.25,scene_o_1056.v_seed);scene_sx_1128=$bind11554[0];scene_sy_1130=$bind11554[1];
scene_speedLines_1007(scene_p_1125,scene_C_1058,scene_t_1091,((scene_t_1091 < f64(scene_HIT_1011))?1.0:((scene_t_1091 < f64(scene_OUT_1015))?(f64(Math.max(0.0,(f64(1.0) - f64((f64(((f64(scene_t_1091) - f64(scene_HIT_1011)))) / f64(0.35)))))) * f64(0.9)):(f64(numbers_seg_397(scene_t_1091,(f64(scene_OUT_1015) + f64(0.04)),(f64(scene_OUT_1015) + f64(0.12)))) * f64(((f64(1.0) - f64(numbers_seg_397(scene_t_1091,(f64(scene_OUT_1015) + f64(0.18)),(f64(scene_OUT_1015) + f64(0.3)))))))))),((scene_t_1091 >= f64(scene_OUT_1015))?-(1.0):1.0));
let scene_hk_1132:f64=(f64(scene_t_1091) - f64(scene_HIT_1011));
if(($logical11555=(scene_hk_1132 >= f64(0.0)),$logical11555?(scene_hk_1132 < f64(0.07)):false)){let scene_cx_1134:f64=(f64(scene_X0_1078) + f64((f64(((f64(scene_big_1068.v_w) * f64(scene_BS_1072)))) / f64(2.0))));let scene_k_1136:f64=((scene_hk_1132 < f64(0.035))?1.0:1.3);
{const $items11556=scene_spikes_1082;for(let $i11557:i32=0;$i11557<$items11556.length;$i11557++){const $bind11558:Array<f64>=$items11556[$i11557];let scene_an_1139:f64=$bind11558[0];let scene_L_1141:f64=$bind11558[1];{let scene_ca_1143:f64=(f64(cos(scene_an_1139)) * f64(1.4));let scene_sa_1145:f64=sin(scene_an_1139);
if((scene_k_1136 == 1.0))scene_p_1125.beamColor(scene_cx_1134,0.0,(f64(scene_cx_1134) + f64((f64(scene_ca_1143) * f64(scene_L_1141)))),(f64(scene_sa_1145) * f64(scene_L_1141)),3.0,scene_fn1149);else scene_p_1125.line((f64(scene_cx_1134) + f64((f64((f64(scene_ca_1143) * f64(scene_L_1141))) * f64(0.5)))),(f64((f64(scene_sa_1145) * f64(scene_L_1141))) * f64(0.5)),(f64(scene_cx_1134) + f64((f64((f64(scene_ca_1143) * f64(scene_L_1141))) * f64(scene_k_1136)))),(f64((f64(scene_sa_1145) * f64(scene_L_1141))) * f64(scene_k_1136)),$get11559(scene_C_1058,5.0));}}}}
scene_rk_1152=(f64(((f64(scene_t_1091) - f64(scene_HIT_1011)))) / f64(0.32));
if(($logical11560=(scene_rk_1152 > f64(0.0)),$logical11560?(scene_rk_1152 < f64(1.0)):false)){scene_r_1154=(f64(20.0) + f64((f64(34.0) * f64(ease_outCubic(scene_rk_1152)))));
scene_p_1125.ellipseAlpha(scene_sx_1128,scene_sy_1130,(f64(scene_r_1154) * f64(1.5)),(f64(scene_r_1154) * f64(0.75)),((scene_rk_1152 < f64(0.3))?WHITE:$get11561(scene_C_1058,5.0)),scene_fn1158);}
scene_ps_1064.draw();
scene_x_1161=scene_xAt_1097(scene_t_1091);let scene_moving_1163:bool=($logical11562=(scene_t_1091 < f64(scene_HIT_1011)),$logical11562?true:(scene_t_1091 > f64((f64(scene_OUT_1015) + f64(0.06)))));scene_stretch_1165=(scene_moving_1163?(((scene_t_1091 < f64(scene_HIT_1011))?1.22:1.12)):1.0);
scene_pulse_1167=exp(-((pow(((f64(((f64(scene_t_1091) - f64(scene_BEAT_1013)))) / f64(0.05))),2.0))));scene_flash_1169=(($logical11564=(($logical11563=(scene_t_1091 >= f64(scene_HIT_1011)),$logical11563?(scene_t_1091 < f64((f64(scene_HIT_1011) + f64(0.07)))):false)),$logical11564?true:(scene_pulse_1167 > f64(0.6)))?1.0:0.0);
scene_a_1171=((scene_t_1091 > f64(scene_OUT_1015))?(f64(1.0) - f64(numbers_seg_397(scene_t_1091,(f64(scene_OUT_1015) + f64(0.08)),(f64(scene_OUT_1015) + f64(0.2))))):((scene_t_1091 < f64(0.035))?0.5:1.0));
let scene_layout_1173:((a0:f64)=>Array<Record10739|null>)=scene_fn1177;
if(($logical11565=scene_moving_1163,$logical11565?(scene_a_1171 > f64(0.0)):false)){{const $items11566=[[0.03,$get11569(scene_C_1058,2.0)],[0.015,$get11570(scene_C_1058,3.0)]];for(let $i11567:i32=0;$i11567<$items11566.length;$i11567++){const $bind11568:Array<f64>=$items11566[$i11567];let scene_lag_1201:f64=$bind11568[0];let scene_c_1203:f64=$bind11568[1];{let scene_items_1205:Array<Record10739|null>=scene_layout_1173((f64(scene_xAt_1097((f64(scene_t_1091) - f64((((scene_t_1091 < f64(scene_HIT_1011))?scene_lag_1201:-(scene_lag_1201))))))) + f64(scene_sx_1128)));
shared_drawWord_838(scene_p_1125,$array11571((scene_items_1205)!,scene_fn1209),$object11572([scene_c_1203],scene_c_1203,scene_c_1203,0.0,0.0));}}}}
if((scene_a_1171 > f64(0.0))){let scene_sh_1212:f64=numbers_seg_397(scene_t_1091,0.62,0.86);let scene_items_1214:Array<Record10739|null>=scene_layout_1173((f64(scene_x_1161) + f64(scene_sx_1128)));
shared_drawWord_838(scene_p_1125,$array11573((scene_items_1214)!,scene_fn1218),$object11574([$get11575(scene_C_1058,4.0),$get11576(scene_C_1058,5.0),$get11577(scene_C_1058,6.0),$get11578(scene_C_1058,7.0)],WHITE,$get11579(scene_C_1058,3.0),$get11580(scene_C_1058,0.0),2.0,scene_SHADOW_1062,(($logical11581=(scene_sh_1212 > f64(0.0)),$logical11581?(scene_sh_1212 < f64(1.0)):false)?(f64((f64(scene_X0_1078) - f64(10.0))) + f64((f64(((f64(scene_W_1076) + f64(24.0)))) * f64(scene_sh_1212)))):0.0),(f64(scene_BASE_1080) - f64(28.0)),$get11582(scene_C_1058,6.0)));
let scene_bk_1221:f64=(f64(numbers_seg_397(scene_t_1091,(f64(scene_HIT_1011) + f64(0.1)),(f64(scene_HIT_1011) + f64(0.2)))) * f64((((scene_t_1091 > f64(scene_OUT_1015))?0.0:1.0))));
if((scene_bk_1221 > f64(0.0))){let scene_bw_1223:f64=(f64(scene_W_1076) * f64(scene_bk_1221));let scene_left_1225:f64=(f64(1.0) - f64(numbers_seg_397(scene_t_1091,(f64(scene_HIT_1011) + f64(0.2)),scene_OUT_1015)));let scene_bx_1227:f64=(f64((f64(scene_X0_1078) + f64(scene_x_1161))) + f64(scene_sx_1128));let scene_by_1229:f64=(f64((f64(scene_BASE_1080) + f64(5.0))) + f64(scene_sy_1130));
scene_p_1125.rect((f64(scene_bx_1227) - f64(1.0)),(f64(scene_by_1229) - f64(1.0)),(f64(scene_bw_1223) + f64(2.0)),4.0,$get11583(scene_C_1058,0.0));
scene_p_1125.rect(scene_bx_1227,scene_by_1229,scene_bw_1223,2.0,$get11584(scene_C_1058,1.0));
if((scene_left_1225 > f64(0.0)))((scene_p_1125.rect(scene_bx_1227,scene_by_1229,(f64(scene_bw_1223) * f64(scene_left_1225)),2.0,$get11585(scene_C_1058,5.0)) , scene_p_1125.rect(scene_bx_1227,scene_by_1229,(f64(scene_bw_1223) * f64(scene_left_1225)),1.0,$get11586(scene_C_1058,6.0))) , scene_p_1125.px((f64((f64(scene_bx_1227) + f64((f64(scene_bw_1223) * f64(scene_left_1225))))) - f64(1.0)),scene_by_1229,WHITE));}}
scene_p_1125.glow((f64(scene_sx_1128) - f64(20.0)),0.0,60.0,$get11587(scene_C_1058,4.0),(f64((f64((f64(0.2) * f64(scene_a_1171))) + f64(((($logical11588=(scene_t_1091 >= f64(scene_HIT_1011)),$logical11588?(scene_t_1091 < f64((f64(scene_HIT_1011) + f64(0.15)))):false)?(f64(0.5) * f64(((f64(1.0) - f64((f64(((f64(scene_t_1091) - f64(scene_HIT_1011)))) / f64(0.15))))))):0.0))))) + f64((f64(0.25) * f64(scene_pulse_1167)))));
scene_g_1231=(f64(((f64(scene_t_1091) - f64(0.86)))) / f64(0.22));
if(($logical11589=(scene_g_1231 > f64(0.0)),$logical11589?(scene_g_1231 < f64(1.0)):false))sparkle(scene_p_1125,(f64((f64(scene_X0_1078) + f64(scene_W_1076))) - f64(2.0)),(f64(scene_BASE_1080) - f64(14.0)),(f64(6.0) * f64(sin((f64(scene_g_1231) * f64(Math.PI))))),$get11590(scene_C_1058,7.0),$get11591(scene_C_1058,5.0),0.5);
scene_lights_1066.draw();}
function scene_fn1149(scene_u_1150:f64=NaN,$arg1:f64=NaN):f64{return (((scene_u_1150 < f64(0.5))?WHITE:$get11592(scene_C_1058,6.0)));
return NaN;}
function scene_fn1158(scene_d_1159:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_1159 > f64((f64(1.0) - f64((f64(1.5) / f64(((f64(scene_r_1154) * f64(0.75)))))))))?(f64(1.25) - f64(scene_rk_1152)):0.0));
return NaN;}
function scene_fn1177(scene_dx_1178:f64=NaN):Array<Record10739|null>{scene_bs_1180=(f64(scene_BS_1072) * f64(((f64(1.0) + f64((f64(0.12) * f64(scene_pulse_1167)))))));scene_items_1182=[];
scene_bx_1184=(f64((f64(scene_X0_1078) + f64(scene_dx_1178))) - f64((f64(((f64((f64(scene_big_1068.v_w) * f64(scene_BS_1072))) * f64(((f64(scene_stretch_1165) - f64(1.0))))))) / f64(2.0))));scene_by_1186=(f64(scene_BASE_1080) - f64((f64(7.0) * f64(scene_bs_1180))));
$array11593((scene_big_1068.v_letters)!,scene_fn1190);
scene_lx_1193=(f64((f64((f64(scene_X0_1078) + f64(scene_dx_1178))) + f64((f64((f64(scene_big_1068.v_w) * f64(scene_BS_1072))) * f64(scene_stretch_1165))))) + f64(4.0));
$array11594((scene_lab_1070.v_letters)!,scene_fn1197);
return scene_items_1182;
return changetype<Array<Record10739|null>>(0);}
function scene_fn1190(scene_L_1191:Record8501=changetype<Record8501>(0),$arg1:f64=NaN,$arg2:Array<Record8501>=changetype<Array<Record8501>>(0)):f64{return ($logical11597=scene_L_1191.v_g,(changetype<usize>($logical11597)!=0)?scene_items_1182.push($object11595(scene_L_1191.v_g,(f64(scene_bx_1184) + f64((f64((f64(scene_L_1191.v_x) * f64(scene_BS_1072))) * f64(scene_stretch_1165)))),scene_by_1186,(f64(scene_BS_1072) * f64(scene_stretch_1165)),scene_bs_1180,1.0,scene_flash_1169,scene_a_1171)):0.0);
return NaN;}
function scene_fn1197(scene_L_1198:Record8501=changetype<Record8501>(0),$arg1:f64=NaN,$arg2:Array<Record8501>=changetype<Array<Record8501>>(0)):f64{return ($logical11600=scene_L_1198.v_g,(changetype<usize>($logical11600)!=0)?scene_items_1182.push($object11598(scene_L_1198.v_g,(f64(scene_lx_1193) + f64((f64((f64(scene_L_1198.v_x) * f64(scene_LS_1074))) * f64(scene_stretch_1165)))),(f64(scene_BASE_1080) - f64((f64(7.0) * f64(scene_LS_1074)))),(f64(scene_LS_1074) * f64(scene_stretch_1165)),scene_LS_1074,0.5,scene_flash_1169,scene_a_1171)):0.0);
return NaN;}
function scene_fn1209(scene_it_1210:Record10739|null=changetype<Record10739>(0),$arg1:f64=NaN,$arg2:Array<Record10739|null>=changetype<Array<Record10739|null>>(0)):Record10739|null{return ($object11601(scene_it_1210,0.0));
return changetype<Record10739>(0);}
function scene_fn1218(scene_it_1219:Record10739|null=changetype<Record10739>(0),$arg1:f64=NaN,$arg2:Array<Record10739|null>=changetype<Array<Record10739|null>>(0)):Record10739|null{return ($object11602(scene_it_1219,(f64(scene_it_1219!.v_y) + f64(scene_sy_1130))));
return changetype<Record10739>(0);}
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
let support_PF_615:Record1799=$object11603(1.0,2.0,4.0);
let support_B_617:Record1811=$object11604(0.0,1.0,2.0);
let shared_FONTS_842:Record3042=$object11605($object11606(5.0,2.0,1.0,$object11607($object11608(3.0,[[true,true,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object11609(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object11610(3.0,[[true,true,false],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object11611(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,true],[true,true,false]]),$object11612(3.0,[[true,false,true],[true,false,true],[true,true,true],[false,false,true],[false,false,true]]),$object11613(3.0,[[true,true,true],[true,false,false],[true,true,false],[false,false,true],[true,true,false]]),$object11614(3.0,[[false,true,true],[true,false,false],[true,true,true],[true,false,true],[true,true,true]]),$object11615(3.0,[[true,true,true],[false,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object11616(3.0,[[true,true,true],[true,false,true],[true,true,true],[true,false,true],[true,true,true]]),$object11617(3.0,[[true,true,true],[true,false,true],[true,true,true],[false,false,true],[true,true,false]]),$object11618(3.0,[[false,true,false],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object11619(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,true,false]]),$object11620(3.0,[[false,true,true],[true,false,false],[true,false,false],[true,false,false],[false,true,true]]),$object11621(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,true,false]]),$object11622(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,true,true]]),$object11623(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,false,false]]),$object11624(3.0,[[false,true,true],[true,false,false],[true,false,true],[true,false,true],[false,true,true]]),$object11625(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object11626(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object11627(3.0,[[false,false,true],[false,false,true],[false,false,true],[true,false,true],[false,true,false]]),$object11628(3.0,[[true,false,true],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object11629(3.0,[[true,false,false],[true,false,false],[true,false,false],[true,false,false],[true,true,true]]),$object11630(3.0,[[true,false,true],[true,true,true],[true,true,true],[true,false,true],[true,false,true]]),$object11631(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,false,true]]),$object11632(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object11633(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,false],[true,false,false]]),$object11634(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,true,false],[false,true,true]]),$object11635(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object11636(3.0,[[false,true,true],[true,false,false],[false,true,false],[false,false,true],[true,true,false]]),$object11637(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false]]),$object11638(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object11639(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object11640(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,true,true],[true,false,true]]),$object11641(3.0,[[true,false,true],[true,false,true],[false,true,false],[true,false,true],[true,false,true]]),$object11642(3.0,[[true,false,true],[true,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object11643(3.0,[[true,true,true],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object11644(3.0,[[false,false,false],[false,true,false],[true,true,true],[false,true,false],[false,false,false]]),$object11645(3.0,[[false,false,false],[false,false,false],[true,true,true],[false,false,false],[false,false,false]]),$object11646(1.0,[[true],[true],[true],[false],[true]]),$object11647(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,false],[false,true,false]]),$object11648(1.0,[[false],[false],[false],[false],[true]]),$object11649(2.0,[[false,false],[false,false],[false,false],[false,true],[true,false]]),$object11650(1.0,[[false],[true],[false],[true],[false]]),$object11651(3.0,[[false,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,false]]),$object11652(3.0,[[true,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,true]]),$object11653(3.0,[[false,false,false],[true,false,true],[false,true,false],[true,false,true],[false,false,false]]),$object11654(3.0,[[true,false,true],[false,true,false],[true,false,true],[false,false,false],[false,false,false]]),$object11655(1.0,[[true],[true],[false],[false],[false]]),$object11656(2.0,[[false,true],[true,false],[true,false],[true,false],[false,true]]),$object11657(2.0,[[true,false],[false,true],[false,true],[false,true],[true,false]]),$object11658(3.0,[[false,false,true],[false,true,false],[true,false,false],[false,true,false],[false,false,true]]),$object11659(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,true,false],[true,false,false]]),$object11660(3.0,[[false,false,false],[true,true,true],[false,false,false],[true,true,true],[false,false,false]]),$object11661(3.0,[[false,false,false],[false,false,false],[false,false,false],[false,false,false],[true,true,true]]),$object11662(3.0,[[true,false,true],[true,true,true],[true,false,true],[true,true,true],[true,false,true]]))),$object11663(7.0,3.0,1.0,$object11664($object11665(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,true,true],[true,false,true,false,true],[true,true,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11666(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object11667(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,true,true,true,true]]),$object11668(5.0,[[true,true,true,true,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,true,false],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11669(5.0,[[false,false,false,true,false],[false,false,true,true,false],[false,true,false,true,false],[true,false,false,true,false],[true,true,true,true,true],[false,false,false,true,false],[false,false,false,true,false]]),$object11670(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11671(5.0,[[false,false,true,true,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11672(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[false,true,false,false,false],[false,true,false,false,false]]),$object11673(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11674(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,true,true,false,false]]),$object11675(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object11676(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object11677(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,true],[false,true,true,true,false]]),$object11678(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object11679(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object11680(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object11681(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true]]),$object11682(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object11683(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object11684(5.0,[[false,false,true,true,true],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[true,false,false,true,false],[false,true,true,false,false]]),$object11685(5.0,[[true,false,false,false,true],[true,false,false,true,false],[true,false,true,false,false],[true,true,false,false,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object11686(5.0,[[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object11687(5.0,[[true,false,false,false,true],[true,true,false,true,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object11688(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,true,false,false,true],[true,false,true,false,true],[true,false,false,true,true],[true,false,false,false,true],[true,false,false,false,true]]),$object11689(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11690(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object11691(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,false,true,false],[false,true,true,false,true]]),$object11692(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object11693(5.0,[[false,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[false,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,true,true,true,false]]),$object11694(5.0,[[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object11695(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object11696(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false]]),$object11697(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,true,false,true],[false,true,false,true,false]]),$object11698(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true],[true,false,false,false,true]]),$object11699(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object11700(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object11701(1.0,[[true],[true],[true],[true],[true],[false],[true]]),$object11702(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,false,false],[false,false,true,false,false]]),$object11703(5.0,[[false,false,false,false,false],[false,false,true,false,false],[false,false,true,false,false],[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,false,false,false]]),$object11704(4.0,[[false,false,false,false],[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false],[false,false,false,false]]),$object11705(1.0,[[false],[false],[false],[false],[false],[false],[true]]),$object11706(2.0,[[false,false],[false,false],[false,false],[false,false],[false,false],[false,true],[true,false]]),$object11707(1.0,[[false],[false],[true],[false],[false],[true],[false]]),$object11708(5.0,[[false,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object11709(5.0,[[true,true,false,false,false],[true,true,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,true,true],[false,false,false,true,true]]),$object11710(5.0,[[false,false,false,false,false],[false,false,false,false,false],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true]]),$object11711(5.0,[[false,false,false,false,false],[false,false,true,false,false],[true,false,true,false,true],[false,true,true,true,false],[true,false,true,false,true],[false,false,true,false,false],[false,false,false,false,false]]),$object11712(1.0,[[true],[true],[false],[false],[false],[false],[false]]),$object11713(4.0,[[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true]]),$object11714(4.0,[[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false]]),$object11715(4.0,[[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false]]),$object11716(3.0,[[false,false,true],[false,true,false],[true,false,false],[true,false,false],[true,false,false],[false,true,false],[false,false,true]]),$object11717(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,false,true],[false,false,true],[false,true,false],[true,false,false]]),$object11718(5.0,[[false,true,false,true,false],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[false,true,false,true,false]]))));
let shared_ids_863:Int16Array=new Int16Array(i32(4096.0));let shared_edges_865:Uint8Array=new Uint8Array(i32(4096.0));
let scene_HIT_1011:f64=0.1;let scene_BEAT_1013:f64=0.5;let scene_OUT_1015:f64=1.1;
function $array11407(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object11408():Record473{const r=new Record473();return r;}
function $get11410(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get11411(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get11413(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get11417(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push11418(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object11419():Record514{const r=new Record514();return r;}
function $get11421(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get11423(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object11425(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object11428(a0:f64):Record1722{const r=new Record1722();r.v_length=a0;return r;}
function $from11430(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array11432(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get11433(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array11436(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get11437(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11438(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11439(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11441():Record2642{const r=new Record2642();return r;}
function $array11442(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get11449(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11451(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $key11454(a:Record3042,k:string):Record3045{if(k=="mini")return a.v_mini;if(k=="big")return a.v_big;return changetype<Record3045>(0);}
function $key11457(a:Record3054,k:string):Record8578|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8578>(0);}
function $key11458(a:Record3054,k:string):Record8578|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8578>(0);}
function $object11461(a0:string,a1:Record8578|null,a2:f64,a3:f64,a4:f64):Record8501{const r=new Record8501();r.v_ch=a0;r.v_g=a1;r.v_x=a2;r.v_w=a3;r.v_h=a4;return r;}
function $object11463(a0:Array<Record8501>,a1:f64,a2:f64):Record8523{const r=new Record8523();r.v_letters=a0;r.v_w=a1;r.v_h=a2;return r;}
function $array11468(a:Array<Record10739|null>,cb:((a0:Record10739|null,a1:f64,a2:Array<Record10739|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get11471(a:Array<Record10739|null>,i:f64):Record10739|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record10739>(0);}
function $get11472(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11473(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11474(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11476(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11479(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11487(a:Array<Record10739|null>,i:f64):Record10739|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record10739>(0);}
function $get11492(a:Array<Record10739|null>,i:f64):Record10739|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record10739>(0);}
function $get11496(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get11498(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store11501(a:Int16Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i32(r);return r;}
function $get11502(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get11503(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get11506(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store11509(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get11510(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get11511(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get11513(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get11519(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11521(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11522(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11523(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11525(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11526(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11527(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11528(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11524(a0:Rng,a1:Array<f64>):Record9705{const r=new Record9705();r.v_rng=a0;r.v_sparks=a1;return r;}
function $get11529(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11530(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11531(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11532(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11533(a0:f64):Record9773{const r=new Record9773();r.v_length=a0;return r;}
function $from11535(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object11536(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record9893{const r=new Record9893();r.v_update=a0;r.v_draw=a1;return r;}
function $get11538(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11541(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11542(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11543(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11544(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11545(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11546(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11548(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11549(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11550(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11551(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11552(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11553(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11559(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11561(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11569(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11570(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array11571(a:Array<Record10739|null>,cb:((a0:Record10739|null,a1:f64,a2:Array<Record10739|null>)=>Record10739|null)):Array<Record10739|null>{const out=new Array<Record10739|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object11572(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64):Record867{const r=new Record867();r.v_fill=a0;r.v_edge=a1;r.v_under=a2;r.v_outline=a3;r.v_shadow=a4;return r;}
function $array11573(a:Array<Record10739|null>,cb:((a0:Record10739|null,a1:f64,a2:Array<Record10739|null>)=>Record10739|null)):Array<Record10739|null>{const out=new Array<Record10739|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get11575(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11576(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11577(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11578(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11579(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11580(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11582(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11574(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64):Record867{const r=new Record867();r.v_fill=a0;r.v_edge=a1;r.v_under=a2;r.v_outline=a3;r.v_ow=a4;r.v_shadow=a5;r.v_shine=a6;r.v_shineY=a7;r.v_glint=a8;return r;}
function $get11583(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11584(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11585(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11586(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11587(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11590(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11591(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11592(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array11593(a:Array<Record8501>,cb:((a0:Record8501,a1:f64,a2:Array<Record8501>)=>f64)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $array11594(a:Array<Record8501>,cb:((a0:Record8501,a1:f64,a2:Array<Record8501>)=>f64)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $object11595(a0:Record8578|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record10739|null{const r=new Record10739();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_sx=a3;r.v_sy=a4;r.v_slant=a5;r.v_flash=a6;r.v_a=a7;return r;}
function $object11598(a0:Record8578|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record10739|null{const r=new Record10739();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_sx=a3;r.v_sy=a4;r.v_slant=a5;r.v_flash=a6;r.v_a=a7;return r;}
function $object11601(a0:Record10739|null,a1:f64):Record10739|null{const r=new Record10739();if(a0!.v_g!=null){r.v_g=a0!.v_g;}if(!isNaN(a0!.v_sy)){r.v_sy=a0!.v_sy;}if(!isNaN(a0!.v_sx)){r.v_sx=a0!.v_sx;}if(!isNaN(a0!.v_slant)){r.v_slant=a0!.v_slant;}if(!isNaN(a0!.v_x)){r.v_x=a0!.v_x;}if(!isNaN(a0!.v_y)){r.v_y=a0!.v_y;}if(!isNaN(a0!.v_flash)){r.v_flash=a0!.v_flash;}if(!isNaN(a0!.v_a)){r.v_a=a0!.v_a;}r.v_flash=a1;return r;}
function $object11602(a0:Record10739|null,a1:f64):Record10739|null{const r=new Record10739();if(a0!.v_g!=null){r.v_g=a0!.v_g;}if(!isNaN(a0!.v_sy)){r.v_sy=a0!.v_sy;}if(!isNaN(a0!.v_sx)){r.v_sx=a0!.v_sx;}if(!isNaN(a0!.v_slant)){r.v_slant=a0!.v_slant;}if(!isNaN(a0!.v_x)){r.v_x=a0!.v_x;}if(!isNaN(a0!.v_y)){r.v_y=a0!.v_y;}if(!isNaN(a0!.v_flash)){r.v_flash=a0!.v_flash;}if(!isNaN(a0!.v_a)){r.v_a=a0!.v_a;}r.v_y=a1;return r;}
function $object11603(a0:f64,a1:f64,a2:f64):Record1799{const r=new Record1799();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object11604(a0:f64,a1:f64,a2:f64):Record1811{const r=new Record1811();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object11608(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11609(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11610(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11611(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11612(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11613(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11614(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11615(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11616(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11617(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11618(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11619(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11620(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11621(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11622(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11623(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11624(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11625(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11626(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11627(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11628(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11629(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11630(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11631(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11632(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11633(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11634(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11635(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11636(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11637(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11638(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11639(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11640(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11641(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11642(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11643(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11644(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11645(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11646(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11647(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11648(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11649(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11650(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11651(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11652(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11653(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11654(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11655(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11656(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11657(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11658(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11659(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11660(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11661(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11662(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11607(a0:Record8578|null,a1:Record8578|null,a2:Record8578|null,a3:Record8578|null,a4:Record8578|null,a5:Record8578|null,a6:Record8578|null,a7:Record8578|null,a8:Record8578|null,a9:Record8578|null,a10:Record8578|null,a11:Record8578|null,a12:Record8578|null,a13:Record8578|null,a14:Record8578|null,a15:Record8578|null,a16:Record8578|null,a17:Record8578|null,a18:Record8578|null,a19:Record8578|null,a20:Record8578|null,a21:Record8578|null,a22:Record8578|null,a23:Record8578|null,a24:Record8578|null,a25:Record8578|null,a26:Record8578|null,a27:Record8578|null,a28:Record8578|null,a29:Record8578|null,a30:Record8578|null,a31:Record8578|null,a32:Record8578|null,a33:Record8578|null,a34:Record8578|null,a35:Record8578|null,a36:Record8578|null,a37:Record8578|null,a38:Record8578|null,a39:Record8578|null,a40:Record8578|null,a41:Record8578|null,a42:Record8578|null,a43:Record8578|null,a44:Record8578|null,a45:Record8578|null,a46:Record8578|null,a47:Record8578|null,a48:Record8578|null,a49:Record8578|null,a50:Record8578|null,a51:Record8578|null,a52:Record8578|null,a53:Record8578|null,a54:Record8578|null):Record3054{const r=new Record3054();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u2b_=a36;r.v__u2d_=a37;r.v__u21_=a38;r.v__u3f_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u28_=a48;r.v__u29_=a49;r.v__u3c_=a50;r.v__u3e_=a51;r.v__u3d_=a52;r.v__=a53;r.v__u23_=a54;return r;}
function $object11606(a0:f64,a1:f64,a2:f64,a3:Record3054):Record3045{const r=new Record3045();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object11665(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11666(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11667(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11668(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11669(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11670(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11671(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11672(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11673(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11674(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11675(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11676(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11677(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11678(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11679(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11680(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11681(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11682(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11683(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11684(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11685(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11686(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11687(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11688(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11689(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11690(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11691(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11692(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11693(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11694(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11695(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11696(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11697(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11698(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11699(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11700(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11701(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11702(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11703(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11704(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11705(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11706(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11707(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11708(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11709(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11710(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11711(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11712(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11713(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11714(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11715(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11716(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11717(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11718(a0:f64,a1:Array<Array<bool>|null>):Record8578|null{const r=new Record8578();r.v_w=a0;r.v_rows=a1;return r;}
function $object11664(a0:Record8578|null,a1:Record8578|null,a2:Record8578|null,a3:Record8578|null,a4:Record8578|null,a5:Record8578|null,a6:Record8578|null,a7:Record8578|null,a8:Record8578|null,a9:Record8578|null,a10:Record8578|null,a11:Record8578|null,a12:Record8578|null,a13:Record8578|null,a14:Record8578|null,a15:Record8578|null,a16:Record8578|null,a17:Record8578|null,a18:Record8578|null,a19:Record8578|null,a20:Record8578|null,a21:Record8578|null,a22:Record8578|null,a23:Record8578|null,a24:Record8578|null,a25:Record8578|null,a26:Record8578|null,a27:Record8578|null,a28:Record8578|null,a29:Record8578|null,a30:Record8578|null,a31:Record8578|null,a32:Record8578|null,a33:Record8578|null,a34:Record8578|null,a35:Record8578|null,a36:Record8578|null,a37:Record8578|null,a38:Record8578|null,a39:Record8578|null,a40:Record8578|null,a41:Record8578|null,a42:Record8578|null,a43:Record8578|null,a44:Record8578|null,a45:Record8578|null,a46:Record8578|null,a47:Record8578|null,a48:Record8578|null,a49:Record8578|null,a50:Record8578|null,a51:Record8578|null,a52:Record8578|null,a53:Record8578|null):Record3054{const r=new Record3054();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u21_=a36;r.v__u3f_=a37;r.v__u2b_=a38;r.v__u2d_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u3c_=a48;r.v__u3e_=a49;r.v__u3d_=a50;r.v__u28_=a51;r.v__u29_=a52;r.v__u23_=a53;return r;}
function $object11663(a0:f64,a1:f64,a2:f64,a3:Record3054):Record3045{const r=new Record3045();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object11605(a0:Record3045,a1:Record3045):Record3042{const r=new Record3042();r.v_mini=a0;r.v_big=a1;return r;}
function $object11720(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1856|null,a12:f64,a13:f64):Record1856|null{const r=new Record1856();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get11722(a:Array<Record1856|null>,i:f64):Record1856|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1856>(0);}
function $array11729(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get11731(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11732(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11733(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11734(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11735(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11736():Record1821{const r=new Record1821();return r;}
let savedFx:Record9893=changetype<Record9893>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1232();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_count=PARAM[6];o.v_label=parameterText(0);o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1009(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
