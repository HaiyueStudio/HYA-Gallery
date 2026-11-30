// Native port of ui/crit-number; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1886{v_length:f64=NaN;}
class Record2806{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3206{v_mini:Record3209=changetype<Record3209>(0);v_big:Record3209=changetype<Record3209>(0);}
class Record3209{v_h:f64=NaN;v_space:f64=NaN;v_gap:f64=NaN;v_glyphs:Record3218=changetype<Record3218>(0);}
class Record8665{v_ch:string="";v_g:Record8742|null=changetype<Record8742>(0);v_x:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;}
class Record3218{v_0:Record8742|null=changetype<Record8742>(0);v_1:Record8742|null=changetype<Record8742>(0);v_2:Record8742|null=changetype<Record8742>(0);v_3:Record8742|null=changetype<Record8742>(0);v_4:Record8742|null=changetype<Record8742>(0);v_5:Record8742|null=changetype<Record8742>(0);v_6:Record8742|null=changetype<Record8742>(0);v_7:Record8742|null=changetype<Record8742>(0);v_8:Record8742|null=changetype<Record8742>(0);v_9:Record8742|null=changetype<Record8742>(0);v_A:Record8742|null=changetype<Record8742>(0);v_B:Record8742|null=changetype<Record8742>(0);v_C:Record8742|null=changetype<Record8742>(0);v_D:Record8742|null=changetype<Record8742>(0);v_E:Record8742|null=changetype<Record8742>(0);v_F:Record8742|null=changetype<Record8742>(0);v_G:Record8742|null=changetype<Record8742>(0);v_H:Record8742|null=changetype<Record8742>(0);v_I:Record8742|null=changetype<Record8742>(0);v_J:Record8742|null=changetype<Record8742>(0);v_K:Record8742|null=changetype<Record8742>(0);v_L:Record8742|null=changetype<Record8742>(0);v_M:Record8742|null=changetype<Record8742>(0);v_N:Record8742|null=changetype<Record8742>(0);v_O:Record8742|null=changetype<Record8742>(0);v_P:Record8742|null=changetype<Record8742>(0);v_Q:Record8742|null=changetype<Record8742>(0);v_R:Record8742|null=changetype<Record8742>(0);v_S:Record8742|null=changetype<Record8742>(0);v_T:Record8742|null=changetype<Record8742>(0);v_U:Record8742|null=changetype<Record8742>(0);v_V:Record8742|null=changetype<Record8742>(0);v_W:Record8742|null=changetype<Record8742>(0);v_X:Record8742|null=changetype<Record8742>(0);v_Y:Record8742|null=changetype<Record8742>(0);v_Z:Record8742|null=changetype<Record8742>(0);v__u2b_:Record8742|null=changetype<Record8742>(0);v__u2d_:Record8742|null=changetype<Record8742>(0);v__u21_:Record8742|null=changetype<Record8742>(0);v__u3f_:Record8742|null=changetype<Record8742>(0);v__u2e_:Record8742|null=changetype<Record8742>(0);v__u2c_:Record8742|null=changetype<Record8742>(0);v__u3a_:Record8742|null=changetype<Record8742>(0);v__u2f_:Record8742|null=changetype<Record8742>(0);v__u25_:Record8742|null=changetype<Record8742>(0);v_x:Record8742|null=changetype<Record8742>(0);v__u2a_:Record8742|null=changetype<Record8742>(0);v__u27_:Record8742|null=changetype<Record8742>(0);v__u28_:Record8742|null=changetype<Record8742>(0);v__u29_:Record8742|null=changetype<Record8742>(0);v__u3c_:Record8742|null=changetype<Record8742>(0);v__u3e_:Record8742|null=changetype<Record8742>(0);v__u3d_:Record8742|null=changetype<Record8742>(0);v__:Record8742|null=changetype<Record8742>(0);v__u23_:Record8742|null=changetype<Record8742>(0);}
class Record8742{v_rows:Array<Array<bool>|null>=changetype<Array<Array<bool>|null>>(0);v_w:f64=NaN;}
class Record8687{v_letters:Array<Record8665>=changetype<Array<Record8665>>(0);v_w:f64=NaN;v_h:f64=NaN;}
class Record8731{v_g:Record8742|null=changetype<Record8742>(0);v_sy:f64=NaN;v_sx:f64=NaN;v_slant:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_flash:f64=NaN;v_a:f64=NaN;}
class Record867{v_ow:f64=NaN;v_fill:Array<f64>=changetype<Array<f64>>(0);v_shine:f64=NaN;v_glint:f64=NaN;v_shineY:f64=NaN;v_edge:f64=NaN;v_under:f64=NaN;v_outline:f64=NaN;v_shadow:f64=NaN;}
class Record9763{v_dip:f64=NaN;v_len:f64=NaN;}
class Record10293{v_r:f64=NaN;v_len:f64=NaN;v_a:f64=NaN;}
class Record1397{v_palette:Array<f64>=changetype<Array<f64>>(0);v_text:string="";v_label:string="";v_seed:f64=NaN;}
class Record10394{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record10438{v_length:f64=NaN;}
class Record10465{v_length:f64=NaN;}
class Record10582{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record2020{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class support_Class619{v_list:Array<Record2020|null>=changetype<Array<Record2020|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1985=$object12967()){(this.v_list = []);
(this.v_ground = ($nullish12968=support_opts_625.v_ground,($nullish12968==null?(support_fn628):$nullish12968)));}
add(support_b_635:Record2020|null=changetype<Record2020>(0)):void{let support_life_637:f64=($nullish12950=support_b_635!.v_life,(isNaN($nullish12950)?1.0:$nullish12950));
this.v_list.push($object12951(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2020|null=$get12953(this.v_list,support_i_649);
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
if(($logical12955=($logical12954=(support_b_651!.v_g <= f64(0.0)),$logical12954?true:(support_b_651!.v_y < f64(support_floor_653))),$logical12955?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical12956=(support_b_651!.v_bounce > f64(0.0)),$logical12956?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items12957=this.v_list;for(let $i12958:i32=0;$i12958<$items12957.length;$i12958++){let support_b_663:Record2020|null=$items12957[$i12958];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array12960(((($nullish12961=support_b_663!.v_ramp,($nullish12961==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish12961))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get12962(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get12963(support_R_673,(f64(support_n_675) - f64(1.0))):$get12964(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get12965(support_R_673,(f64(support_n_675) - f64(3.0))):$get12966(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1963{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1975{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1985{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical12586:bool=false;
let $logical12595:f64=NaN;
let $logical12596:f64=NaN;
let $logical12615:bool=false;
let $nullish12623:f64=NaN;
let $nullish12624:f64=NaN;
let $logical12625:bool=false;
let $logical12626:bool=false;
let $logical12627:bool=false;
let $logical12628:bool=false;
let $logical12630:bool=false;
let $logical12632:bool=false;
let $logical12633:bool=false;
let $nullish12639:Record8742|null=changetype<Record8742>(0);
let $nullish12640:Record8742|null=changetype<Record8742>(0);
let $nullish12646:f64=NaN;
let $nullish12647:f64=NaN;
let $nullish12649:f64=NaN;
let $nullish12650:f64=NaN;
let $nullish12655:f64=NaN;
let $nullish12657:f64=NaN;
let $logical12658:f64=NaN;
let $logical12660:bool=false;
let $logical12661:bool=false;
let $logical12662:bool=false;
let $nullish12663:f64=NaN;
let $logical12664:bool=false;
let $logical12665:bool=false;
let $logical12666:bool=false;
let $nullish12668:f64=NaN;
let $logical12669:f64=NaN;
let $logical12670:f64=NaN;
let $logical12671:f64=NaN;
let $nullish12673:f64=NaN;
let $nullish12674:f64=NaN;
let $logical12675:bool=false;
let $logical12677:bool=false;
let $logical12679:bool=false;
let $logical12680:bool=false;
let $logical12684:bool=false;
let $logical12685:bool=false;
let $logical12687:bool=false;
let $logical12688:bool=false;
let $logical12692:bool=false;
let $logical12694:bool=false;
let $logical12695:bool=false;
let $logical12696:bool=false;
let $logical12697:bool=false;
let $logical12698:bool=false;
let $logical12700:bool=false;
let $logical12701:bool=false;
let $logical12714:bool=false;
let $logical12716:bool=false;
let $logical12725:bool=false;
let $logical12726:bool=false;
let $logical12727:bool=false;
let $logical12728:bool=false;
let $logical12729:bool=false;
let $logical12730:bool=false;
let $logical12735:bool=false;
let $logical12738:bool=false;
let $logical12770:bool=false;
let $logical12773:bool=false;
let $logical12780:bool=false;
let $logical12781:bool=false;
let $logical12782:bool=false;
let $logical12783:bool=false;
let $logical12785:bool=false;
let $logical12798:bool=false;
let $logical12800:bool=false;
let $logical12802:bool=false;
let $logical12806:bool=false;
let $logical12815:bool=false;
let $logical12816:bool=false;
let $logical12818:bool=false;
let $logical12828:bool=false;
let $nullish12950:f64=NaN;
let $logical12954:bool=false;
let $logical12955:bool=false;
let $logical12956:bool=false;
let $nullish12959:Array<f64>=changetype<Array<f64>>(0);
let $nullish12961:Array<f64>=changetype<Array<f64>>(0);
let $nullish12968:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_lyo_1380:f64=NaN;
let scene_lxo_1378:f64=NaN;
let scene_ls_1372:f64=NaN;
let scene_g_1394:f64=NaN;
let scene_lk_1368:f64=NaN;
let scene_y0_1350:f64=NaN;
let scene_x0_1348:f64=NaN;
let scene_k_1335:f64=NaN;
let scene_flash_1331:f64=NaN;
let scene_syN_1329:f64=NaN;
let scene_sxN_1327:f64=NaN;
let scene_rr_1318:f64=NaN;
let scene_rk_1316:f64=NaN;
let scene_sy_1301:f64=NaN;
let scene_sx_1299:f64=NaN;
let scene_sizeAt_1246:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_spawnStar_1227:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64)=>void)>(0);
let scene_tagGone_1225:bool=false;
let scene_popped_1223:bool=false;
let scene_stamped_1221:bool=false;
let scene_slammed_1219:bool=false;
let scene_t_1217:f64=NaN;
let scene_end_1215:f64=NaN;
let scene_reach_1206:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_lines_1197:Array<Record10293>=changetype<Array<Record10293>>(0);
let scene_tips_1192:Array<Record9763|null>=changetype<Array<Record9763|null>>(0);
let scene_lab_1190:Record8687=changetype<Record8687>(0);
let scene_num_1188:Record8687=changetype<Record8687>(0);
let scene_lights_1186:Lights=changetype<Lights>(0);
let scene_bits_1184:support_Class619=changetype<support_Class619>(0);
let scene_ps_1182:Particles=changetype<Particles>(0);
let scene_SHADOW_1180:f64=NaN;
let scene_R_1178:Rng=changetype<Rng>(0);
let scene_C_1176:Array<f64>=changetype<Array<f64>>(0);
let scene_o_1174:Record1397=changetype<Record1397>(0);
let scene_k_1154:f64=NaN;
let scene_C_1150:Array<f64>=changetype<Array<f64>>(0);
let scene_lean_1133:f64=NaN;
let scene_h_1132:f64=NaN;
let scene_w_1131:f64=NaN;
let scene_y_1130:f64=NaN;
let scene_x_1129:f64=NaN;
let scene_C_1128:Array<f64>=changetype<Array<f64>>(0);
let scene_edge_1061:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_step_1059:f64=NaN;
let scene_V_1051:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let scene_n_1049:f64=NaN;
let scene_a_1047:f64=NaN;
let scene_heat_1045:f64=NaN;
let scene_rot_1043:f64=NaN;
let scene_cy_1041:f64=NaN;
let scene_cx_1040:f64=NaN;
let scene_C_1039:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical12586=(numbers_t_415 <= f64(numbers_t0_416)),$logical12586?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array12587((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object12588()):Array<Array<f64>|null>{const $bind12589:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind12589.v_jag)?0.22:$bind12589.v_jag);let shape_depth_485:f64=(isNaN($bind12589.v_depth)?5.0:$bind12589.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get12590(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind12592:Array<f64>|null=$get12591(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind12592![0];let shape_ay_498:f64=$bind12592![1];const $bind12594:Array<f64>|null=$get12593(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind12594![0];let shape_by_503:f64=$bind12594![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push12598(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical12595=shape_L_509,truth($logical12595)?$logical12595:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical12596=shape_L_509,truth($logical12596)?$logical12596:1.0)))))) * f64(shape_off_511))))],$get12597(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object12599()):Array<Array<Array<f64>|null>>{const $bind12600:Record514=$arg2;let shape_count_521:f64=(isNaN($bind12600.v_count)?3.0:$bind12600.v_count);let shape_len_523:f64=(isNaN($bind12600.v_len)?20.0:$bind12600.v_len);let shape_jag_525:f64=(isNaN($bind12600.v_jag)?0.3:$bind12600.v_jag);let shape_spread_527:f64=(isNaN($bind12600.v_spread)?0.9:$bind12600.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind12602:Array<f64>|null=$get12601(shape_path_519,shape_i_533);let shape_x_536:f64=$bind12602![0];let shape_y_538:f64=$bind12602![1];const $bind12604:Array<f64>|null=$get12603(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind12604![0];let shape_py_543:f64=$bind12604![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object12605(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from12610(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array12612((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get12613(support_R_707,(f64(support_n_709) - f64(2.0))):$get12614(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical12615=(support_r_739 <= f64(0.0)),$logical12615?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array12616((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get12617(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get12618(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get12619(support_R_750,(f64(support_n_752) - f64(3.0))):$get12620(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2806=$object12621()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array12622((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish12623=support_opts_786.v_a,(isNaN($nullish12623)?1.0:$nullish12623));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish12624=support_opts_786.v_glint,(isNaN($nullish12624)?-(1.0):$nullish12624));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical12628=($logical12626=($logical12625=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical12625?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical12626?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical12628?true:(($logical12627=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical12627?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get12629(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical12630=(support_glint_805 >= f64(0.0)),$logical12630?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get12631(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical12633=($logical12632=(support_u_816 >= f64(0.0)),$logical12632?(support_u_816 <= f64(1.0)):false),$logical12633?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_spell_836(shared_str_848:string="",shared_font_849:string="big"):Record8687{let shared_F_851:Record3209=$key12634(shared_FONTS_842,shared_font_849);let shared_letters_853:Array<Record8665>=[];
let shared_x_855:f64=0.0;
{const $str12635=shared_str_848;for(let $ch12636:i32=0;$ch12636<$str12635.length;$ch12636++){let shared_ch_857:string=$str12635.charAt($ch12636);{let shared_g_859:Record8742|null=($nullish12640=($nullish12639=$key12637(shared_F_851.v_glyphs,shared_ch_857),($nullish12639==null?$key12638(shared_F_851.v_glyphs,shared_ch_857.toUpperCase()):$nullish12639)),($nullish12640==null?null:$nullish12640));
let shared_w_861:f64=((shared_g_859!=null)?shared_g_859!.v_w:shared_F_851.v_space);
shared_letters_853.push($object12641(shared_ch_857,shared_g_859,shared_x_855,shared_w_861,shared_F_851.v_h));
(shared_x_855 += (f64(shared_w_861) + f64(shared_F_851.v_gap)));}}}
return $object12643(shared_letters_853,Math.max(0.0,(f64(shared_x_855) - f64(shared_F_851.v_gap))),shared_F_851.v_h);
return changetype<Record8687>(0);}
function shared_drawWord_838(shared_p_871:Writer=changetype<Writer>(0),shared_items_872:Array<Record8731|null>=changetype<Array<Record8731|null>>(0),shared_st_873:Record867=changetype<Record867>(0)):void{if(!(truth(shared_items_872.length)))return;
shared_x0_875=Infinity;shared_y0_877=Infinity;shared_x1_879=-(Infinity);shared_y1_881=-(Infinity);
{const $items12644=shared_items_872;for(let $i12645:i32=0;$i12645<$items12644.length;$i12645++){let shared_it_883:Record8731|null=$items12644[$i12645];{let shared_h_885:f64=(f64(shared_it_883!.v_g!.v_rows.length) * f64(shared_it_883!.v_sy));let shared_w_887:f64=(f64(shared_it_883!.v_g!.v_w) * f64(shared_it_883!.v_sx));let shared_sl_889:f64=(f64(Math.abs(($nullish12646=shared_it_883!.v_slant,(isNaN($nullish12646)?0.0:$nullish12646)))) * f64(shared_it_883!.v_g!.v_rows.length));
(shared_x0_875 = Math.min(shared_x0_875,(f64(shared_it_883!.v_x) - f64(shared_sl_889))));
(shared_x1_879 = Math.max(shared_x1_879,(f64((f64(shared_it_883!.v_x) + f64(shared_w_887))) + f64(shared_sl_889))));
(shared_y0_877 = Math.min(shared_y0_877,shared_it_883!.v_y));
(shared_y1_881 = Math.max(shared_y1_881,(f64(shared_it_883!.v_y) + f64(shared_h_885))));}}}
let shared_ow_891:f64=($nullish12647=shared_st_873.v_ow,(isNaN($nullish12647)?1.0:$nullish12647));
(shared_x0_875 = (f64((f64(Math.floor(shared_x0_875)) - f64(1.0))) - f64(shared_ow_891)));
(shared_y0_877 = (f64((f64(Math.floor(shared_y0_877)) - f64(1.0))) - f64(shared_ow_891)));
(shared_x1_879 = (f64((f64(Math.ceil(shared_x1_879)) + f64(2.0))) + f64(shared_ow_891)));
(shared_y1_881 = (f64((f64(Math.ceil(shared_y1_881)) + f64(3.0))) + f64(shared_ow_891)));
shared_W_893=(f64(shared_x1_879) - f64(shared_x0_875));shared_H_895=(f64(shared_y1_881) - f64(shared_y0_877));
if(((f64(shared_W_893) * f64(shared_H_895)) > f64(shared_ids_863.length)))(((shared_ids_863 = new Int16Array(i32((f64((f64(shared_W_893) * f64(shared_H_895))) * f64(2.0)))))) , ((shared_edges_865 = new Uint8Array(i32((f64((f64(shared_W_893) * f64(shared_H_895))) * f64(2.0)))))));
shared_ids_863.fill(i32(0.0));
$array12648((shared_items_872)!,shared_fn900);
let shared_at_945:((a0:f64,a1:f64)=>f64)=shared_fn950;
let shared_F_954:Array<f64>=shared_st_873.v_fill;let shared_nF_956:f64=shared_F_954.length;let shared_shine_958:f64=shared_st_873.v_shine;let shared_glint_960:f64=($nullish12649=shared_st_873.v_glint,(isNaN($nullish12649)?WHITE:$nullish12649));let shared_sy0_962:f64=($nullish12650=shared_st_873.v_shineY,(isNaN($nullish12650)?shared_y0_877:$nullish12650));
{let shared_y_964:f64=shared_y0_877;for(;(shared_y_964 < f64(shared_y1_881));shared_y_964++){let shared_x_966:f64=shared_x0_875;for(;(shared_x_966 < f64(shared_x1_879));shared_x_966++){let shared_id_968:f64=shared_at_945(shared_x_966,shared_y_964);
if(truth(shared_id_968)){let shared_it_970:Record8731|null=$get12651(shared_items_872,(f64(shared_id_968) - f64(1.0)));let shared_v_972:f64=(f64(((f64((f64(shared_y_964) + f64(0.5))) - f64(shared_it_970!.v_y)))) / f64(((f64(shared_it_970!.v_g!.v_rows.length) * f64(shared_it_970!.v_sy)))));
let shared_i_974:f64=Math.min((f64(shared_nF_956) - f64(1.0)),Math.max(0.0,Math.floor((f64(((f64(1.0) - f64(shared_v_972)))) * f64(shared_nF_956)))));
let shared_c_976:f64=$get12652(shared_F_954,shared_i_974);
let shared_e_978:f64=$get12653(shared_edges_865,(f64((f64(((f64(shared_y_964) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_x_966) - f64(shared_x0_875))))));
if(truth(f64(i32(i64(shared_e_978))&i32(i64(1.0)))))(shared_c_976 = ($nullish12655=shared_st_873.v_edge,(isNaN($nullish12655)?$get12654(shared_F_954,(f64(shared_nF_956) - f64(1.0))):$nullish12655)));else if(truth(f64(i32(i64(shared_e_978))&i32(i64(2.0)))))(shared_c_976 = ($nullish12657=shared_st_873.v_under,(isNaN($nullish12657)?$get12656(shared_F_954,0.0):$nullish12657)));else if(($logical12658=f64(i32(i64(shared_e_978))&i32(i64(4.0))),truth($logical12658)?(shared_i_974 < f64((f64(shared_nF_956) - f64(1.0)))):false))(shared_c_976 = $get12659(shared_F_954,(f64(shared_i_974) + f64(1.0))));
if(($logical12660=!isNaN(shared_shine_958),$logical12660?(shared_shine_958 != null):false)){let shared_d_980:f64=Math.abs((f64((f64((f64(shared_x_966) + f64(0.5))) - f64((f64(((f64((f64(shared_y_964) + f64(0.5))) - f64(shared_sy0_962)))) * f64(0.6))))) - f64(shared_shine_958)));
if((shared_d_980 < f64(1.1)))(shared_c_976 = WHITE);else if((shared_d_980 < f64(2.4)))(shared_c_976 = shared_glint_960);}
if(($logical12662=(shared_it_970!.v_flash > f64(0.6)),$logical12662?true:(($logical12661=(shared_it_970!.v_flash > f64(0.25)),$logical12661?(shared_v_972 < f64(0.5)):false))))(shared_c_976 = WHITE);
shared_p_871.dot(shared_x_966,shared_y_964,shared_c_976,($nullish12663=shared_it_970!.v_a,(isNaN($nullish12663)?1.0:$nullish12663)));
continue;}
let shared_n_982:f64=0.0;
{let shared_dy_984:f64=-(shared_ow_891);for(;($logical12664=(shared_dy_984 <= f64(shared_ow_891)),$logical12664?!(truth(shared_n_982)):false);shared_dy_984++){let shared_dx_986:f64=-(shared_ow_891);for(;($logical12665=(shared_dx_986 <= f64(shared_ow_891)),$logical12665?!(truth(shared_n_982)):false);shared_dx_986++)if(($logical12666=(shared_ow_891 < f64(2.0)),$logical12666?true:((f64(Math.abs(shared_dx_986)) + f64(Math.abs(shared_dy_984))) < f64(4.0))))(shared_n_982 = shared_at_945((f64(shared_x_966) + f64(shared_dx_986)),(f64(shared_y_964) + f64(shared_dy_984))));}}
if(truth(shared_n_982)){shared_p_871.dot(shared_x_966,shared_y_964,shared_st_873.v_outline,($nullish12668=$get12667(shared_items_872,(f64(shared_n_982) - f64(1.0)))!.v_a,(isNaN($nullish12668)?1.0:$nullish12668)));
continue;}
let shared_s_988:f64=($logical12670=($logical12669=shared_at_945((f64(shared_x_966) - f64(shared_ow_891)),(f64((f64(shared_y_964) - f64(1.0))) - f64(shared_ow_891))),truth($logical12669)?$logical12669:shared_at_945((f64((f64(shared_x_966) + f64(1.0))) - f64(shared_ow_891)),(f64((f64(shared_y_964) - f64(1.0))) - f64(shared_ow_891)))),truth($logical12670)?$logical12670:shared_at_945((f64(shared_x_966) - f64(shared_ow_891)),(f64(shared_y_964) - f64(shared_ow_891))));
if(truth(($logical12671=shared_s_988,truth($logical12671)?shared_st_873.v_shadow:$logical12671)))shared_p_871.dot(shared_x_966,shared_y_964,shared_st_873.v_shadow,(f64((($nullish12673=$get12672(shared_items_872,(f64(shared_s_988) - f64(1.0)))!.v_a,(isNaN($nullish12673)?1.0:$nullish12673)))) * f64(0.9)));}}}}
function shared_fn900(shared_it_901:Record8731|null=changetype<Record8731>(0),shared_k_902:f64=NaN,$arg2:Array<Record8731|null>=changetype<Array<Record8731|null>>(0)):void{let shared_g_904:Record8742|null=shared_it_901!.v_g;let shared_gh_906:f64=shared_g_904!.v_rows.length;let shared_h_908:f64=(f64(shared_gh_906) * f64(shared_it_901!.v_sy));let shared_bot_910:f64=(f64(shared_it_901!.v_y) + f64(shared_h_908));let shared_sl_912:f64=($nullish12674=shared_it_901!.v_slant,(isNaN($nullish12674)?0.0:$nullish12674));
{let shared_py_914:f64=Math.floor(shared_it_901!.v_y);for(;(shared_py_914 < f64(Math.ceil(shared_bot_910)));shared_py_914++){let shared_gy_916:f64=Math.floor((f64(((f64((f64(shared_py_914) + f64(0.5))) - f64(shared_it_901!.v_y)))) / f64(shared_it_901!.v_sy)));
if(($logical12675=(shared_gy_916 < f64(0.0)),$logical12675?true:(shared_gy_916 >= f64(shared_gh_906))))continue;
let shared_shift_918:f64=round((f64(((f64(((f64((f64(shared_bot_910) - f64(shared_py_914))) - f64(0.5)))) / f64(shared_it_901!.v_sy)))) * f64(shared_sl_912)));
let shared_ry_920:f64=(f64((f64((f64(shared_py_914) + f64(0.5))) - f64(shared_it_901!.v_y))) - f64((f64(shared_gy_916) * f64(shared_it_901!.v_sy))));let shared_row_922:Array<bool>|null=$get12676(shared_g_904!.v_rows,shared_gy_916);
{let shared_px_924:f64=(f64(Math.floor((f64(shared_it_901!.v_x) + f64(shared_shift_918)))) - f64(1.0));for(;(shared_px_924 <= f64(Math.ceil((f64((f64(shared_it_901!.v_x) + f64(shared_shift_918))) + f64((f64(shared_g_904!.v_w) * f64(shared_it_901!.v_sx)))))));shared_px_924++){let shared_fx_926:f64=(f64((f64((f64(shared_px_924) + f64(0.5))) - f64(shared_it_901!.v_x))) - f64(shared_shift_918));shared_gx_928=Math.floor((f64(shared_fx_926) / f64(shared_it_901!.v_sx)));
if(($logical12679=($logical12677=(shared_gx_928 < f64(0.0)),$logical12677?true:(shared_gx_928 >= f64(shared_g_904!.v_w))),$logical12679?true:!($get12678(shared_row_922,shared_gx_928))))continue;
let shared_i_930:f64=(f64((f64(((f64(shared_py_914) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_px_924) - f64(shared_x0_875)))));
if(($logical12680=(shared_i_930 < f64(0.0)),$logical12680?true:(shared_i_930 >= f64((f64(shared_W_893) * f64(shared_H_895))))))continue;
$store12681(shared_ids_863,shared_i_930,(f64(shared_k_902) + f64(1.0)));
let shared_rx_932:f64=(f64(shared_fx_926) - f64((f64(shared_gx_928) * f64(shared_it_901!.v_sx))));let shared_up_934:Array<bool>|null=((shared_gy_916 > f64(0.0))?$get12682(shared_g_904!.v_rows,(f64(shared_gy_916) - f64(1.0))):null);let shared_dn_936:Array<bool>|null=((shared_gy_916 < f64((f64(shared_gh_906) - f64(1.0))))?$get12683(shared_g_904!.v_rows,(f64(shared_gy_916) + f64(1.0))):null);
let shared_open_938:((a0:Array<bool>|null)=>bool)=shared_fn942;
$store12689(shared_edges_865,shared_i_930,f64(i32(i64(f64(i32(i64(((($logical12684=(shared_ry_920 < f64(1.0)),$logical12684?shared_open_938(shared_up_934):false)?1.0:0.0))))|i32(i64(((($logical12685=(shared_ry_920 >= f64((f64(shared_it_901!.v_sy) - f64(1.0)))),$logical12685?shared_open_938(shared_dn_936):false)?2.0:0.0)))))))|i32(i64(((($logical12688=(shared_rx_932 < f64(1.0)),$logical12688?!((($logical12687=(shared_gx_928 > f64(0.0)),$logical12687?$get12686(shared_row_922,(f64(shared_gx_928) - f64(1.0))):false))):false)?4.0:0.0))))));}}}}}
function shared_fn942(shared_r_943:Array<bool>|null=changetype<Array<bool>>(0)):bool{return ($logical12695=!((shared_r_943!=null)),$logical12695?true:(($logical12694=($logical12692=!($get12690(shared_r_943,shared_gx_928)),$logical12692?!($get12691(shared_r_943,(f64(shared_gx_928) - f64(1.0)))):false),$logical12694?!($get12693(shared_r_943,(f64(shared_gx_928) + f64(1.0)))):false)));
return false;}
function shared_fn950(shared_x_951:f64=NaN,shared_y_952:f64=NaN):f64{return ((($logical12698=($logical12697=($logical12696=(shared_x_951 < f64(shared_x0_875)),$logical12696?true:(shared_y_952 < f64(shared_y0_877))),$logical12697?true:(shared_x_951 >= f64(shared_x1_879))),$logical12698?true:(shared_y_952 >= f64(shared_y1_881)))?0.0:$get12699(shared_ids_863,(f64((f64(((f64(shared_y_952) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_x_951) - f64(shared_x0_875))))))));
return NaN;}
function shared_shake_840(shared_t_998:f64=NaN,shared_amp_999:f64=NaN,shared_t0_1000:f64=0.0,shared_len_1001:f64=0.3,shared_seed_1002:f64=1.0,shared_hz_1003:f64=32.0):Array<f64>{if(($logical12700=(shared_t_998 < f64(shared_t0_1000)),$logical12700?true:(shared_t_998 > f64((f64(shared_t0_1000) + f64(shared_len_1001))))))return [0.0,0.0];
let shared_k_1005:f64=(f64(1.0) - f64((f64(((f64(shared_t_998) - f64(shared_t0_1000)))) / f64(shared_len_1001))));
return [round((f64((f64((f64(noise((f64(shared_t_998) * f64(shared_hz_1003)),shared_seed_1002)) * f64(shared_amp_999))) * f64(shared_k_1005))) * f64(1.7))),round((f64((f64((f64(noise((f64(shared_t_998) * f64(shared_hz_1003)),(f64(shared_seed_1002) + f64(7.0)))) * f64(shared_amp_999))) * f64(shared_k_1005))) * f64(1.3)))];
return changetype<Array<f64>>(0);}
function scene_starburst_1007(scene_p_1038:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,scene_R_1042:f64=NaN,$arg5:f64=NaN,scene_tips_1044:Array<Record9763|null>=changetype<Array<Record9763|null>>(0),$arg7:f64=NaN,scene_boil_1046:f64=NaN,$arg9:f64=1.0):void{scene_C_1039=$arg1;scene_cx_1040=$arg2;scene_cy_1041=$arg3;scene_rot_1043=$arg5;scene_heat_1045=$arg7;scene_a_1047=$arg9;if(($logical12701=(scene_R_1042 < f64(2.0)),$logical12701?true:(scene_a_1047 <= f64(0.0))))return;
scene_n_1049=scene_tips_1044.length;scene_V_1051=[];
{let scene_i_1053:f64=0.0;for(;(scene_i_1053 < f64((f64(scene_n_1049) * f64(2.0))));scene_i_1053++){let scene_an_1055:f64=(f64(scene_rot_1043) + f64((f64(((f64(scene_i_1053) * f64(Math.PI)))) / f64(scene_n_1049))));let scene_r_1057:f64=(f64(scene_R_1042) * f64(((truth((f64(scene_i_1053) % f64(2.0)))?(f64(0.6) + f64($get12702(scene_tips_1044,f64(i32(i64(scene_i_1053))>>i32(i64(1.0))))!.v_dip)):(f64($get12703(scene_tips_1044,f64(i32(i64(scene_i_1053))>>i32(i64(1.0))))!.v_len) * f64(((f64(1.0) + f64((f64(0.14) * f64(((f64(rand(scene_boil_1046,scene_i_1053)) - f64(0.5))))))))))))));
scene_V_1051.push([(f64(cos(scene_an_1055)) * f64(scene_r_1057)),(f64(sin(scene_an_1055)) * f64(scene_r_1057)),scene_an_1055]);}}
scene_step_1059=(f64(Math.PI) / f64(scene_n_1049));
scene_edge_1061=scene_fn1066;
let scene_M_1090:f64=(f64((f64(scene_R_1042) * f64(1.15))) + f64(2.0));
scene_p_1038.shade((f64(scene_cx_1040) - f64((f64(scene_M_1090) * f64(scene_SX_1021)))),(f64(scene_cy_1041) - f64(scene_M_1090)),(f64(scene_cx_1040) + f64((f64(scene_M_1090) * f64(scene_SX_1021)))),(f64(scene_cy_1041) + f64(scene_M_1090)),scene_fn1096);}
function scene_fn1066(scene_dx_1067:f64=NaN,scene_dy_1068:f64=NaN):f64{let scene_a_1070:f64=(f64(atan2(scene_dy_1068,scene_dx_1067)) - f64(scene_rot_1043));
(scene_a_1070 -= (f64(Math.floor((f64(scene_a_1070) / f64(TAU)))) * f64(TAU)));
let scene_i_1072:f64=Math.min((f64(scene_V_1051.length) - f64(1.0)),Math.floor((f64(scene_a_1070) / f64(scene_step_1059))));const $bind12706:Array<f64>|null=$get12705(scene_V_1051,scene_i_1072);let scene_x0_1075:f64=$bind12706![0];let scene_y0_1077:f64=$bind12706![1];const $bind12708:Array<f64>|null=$get12707(scene_V_1051,(f64(((f64(scene_i_1072) + f64(1.0)))) % f64(scene_V_1051.length)));let scene_x1_1080:f64=$bind12708![0];let scene_y1_1082:f64=$bind12708![1];
let scene_ex_1084:f64=(f64(scene_x1_1080) - f64(scene_x0_1075));let scene_ey_1086:f64=(f64(scene_y1_1082) - f64(scene_y0_1077));let scene_den_1088:f64=(f64((f64(scene_dx_1067) * f64(scene_ey_1086))) - f64((f64(scene_dy_1068) * f64(scene_ex_1084))));
return ((Math.abs(scene_den_1088) < f64(1e-9))?hypot(scene_x0_1075,scene_y0_1077):(f64(((f64((f64(scene_x0_1075) * f64(scene_ey_1086))) - f64((f64(scene_y0_1077) * f64(scene_ex_1084)))))) / f64(scene_den_1088)));
return NaN;}
function scene_fn1096(scene_x_1097:f64=NaN,scene_y_1098:f64=NaN,scene_o_1099:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1101:f64=(f64(((f64(scene_x_1097) - f64(scene_cx_1040)))) / f64(scene_SX_1021));let scene_dy_1103:f64=(f64(scene_y_1098) - f64(scene_cy_1041));let scene_d_1105:f64=hypot(scene_dx_1101,scene_dy_1103);
if((scene_d_1105 < f64(0.01)))return WHITE;
let scene_L_1107:f64=scene_edge_1061((f64(scene_dx_1101) / f64(scene_d_1105)),(f64(scene_dy_1103) / f64(scene_d_1105)));let scene_gap_1109:f64=(f64(((f64(scene_L_1107) - f64(scene_d_1105)))) * f64(((f64(1.0) + f64((f64(0.3) * f64(Math.abs((f64(scene_dx_1101) / f64(scene_d_1105))))))))));let scene_q_1111:f64=(f64(scene_d_1105) / f64(scene_L_1107));
if((scene_gap_1109 < f64(0.0)))return NaN;
(scene_o_1099.a = scene_a_1047);
if((scene_heat_1045 > f64(0.85)))return ((scene_gap_1109 < f64(1.0))?$get12709(scene_C_1039,6.0):WHITE);
if((scene_gap_1109 < f64(1.0)))return $get12710(scene_C_1039,1.0);
if((scene_gap_1109 < f64(2.2)))return ((scene_heat_1045 > f64(0.3))?WHITE:$get12711(scene_C_1039,6.0));
if((scene_gap_1109 < f64(3.4)))return ((scene_heat_1045 > f64(0.3))?$get12712(scene_C_1039,6.0):$get12713(scene_C_1039,5.0));
if(($logical12714=(scene_gap_1109 >= f64(6.0)),$logical12714?(scene_gap_1109 < f64(7.0)):false))return ((scene_heat_1045 > f64(0.5))?WHITE:$get12715(scene_C_1039,4.0));
let scene_an_1113:f64=(f64(atan2(scene_dy_1103,scene_dx_1101)) - f64(scene_rot_1043));let scene_sp_1115:f64=(f64((f64(Math.abs((f64((f64(((f64((f64(((f64(scene_an_1113) / f64(TAU)))) * f64(scene_n_1049))) + f64(0.5)))) % f64(1.0))) - f64(0.5)))) * f64(((f64(TAU) / f64(scene_n_1049)))))) * f64(scene_d_1105));
if(($logical12716=(scene_sp_1115 < f64(0.6)),$logical12716?(scene_q_1111 > f64(0.25)):false))return ((scene_heat_1045 > f64(0.5))?WHITE:((scene_q_1111 > f64(0.6))?$get12717(scene_C_1039,5.0):$get12718(scene_C_1039,4.0)));
let scene_i_1117:f64=round((f64((((scene_q_1111 > f64(0.72))?3.0:((scene_q_1111 > f64(0.45))?4.0:5.0)))) - f64((f64(scene_heat_1045) * f64(5.0)))));
return ((scene_i_1117 <= f64(0.0))?WHITE:$get12719([WHITE,$get12720(scene_C_1039,6.0),$get12721(scene_C_1039,5.0),$get12722(scene_C_1039,4.0),$get12723(scene_C_1039,3.0),$get12724(scene_C_1039,2.0)],scene_i_1117));
return NaN;}
function scene_tag_1009(scene_p_1127:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,$arg6:f64=NaN):void{scene_C_1128=$arg1;scene_x_1129=$arg2;scene_y_1130=$arg3;scene_w_1131=$arg4;scene_h_1132=$arg5;scene_lean_1133=$arg6;scene_p_1127.shade((f64(scene_x_1129) - f64(1.0)),(f64(scene_y_1130) - f64(1.0)),(f64((f64((f64(scene_x_1129) + f64(scene_w_1131))) + f64(scene_lean_1133))) + f64(1.0)),(f64((f64(scene_y_1130) + f64(scene_h_1132))) + f64(1.0)),scene_fn1138);}
function scene_fn1138(scene_px_1139:f64=NaN,scene_py_1140:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_lx_1142:f64=(f64((f64(scene_px_1139) - f64(scene_x_1129))) - f64((f64(scene_lean_1133) * f64(((f64(((f64((f64(scene_y_1130) + f64(scene_h_1132))) - f64(scene_py_1140)))) / f64(scene_h_1132)))))));
if(($logical12727=($logical12726=($logical12725=(scene_py_1140 < f64(scene_y_1130)),$logical12725?true:(scene_py_1140 > f64((f64(scene_y_1130) + f64(scene_h_1132))))),$logical12726?true:(scene_lx_1142 < f64(0.0))),$logical12727?true:(scene_lx_1142 > f64(scene_w_1131))))return NaN;
if(($logical12730=($logical12729=($logical12728=(scene_lx_1142 < f64(1.0)),$logical12728?true:(scene_lx_1142 > f64((f64(scene_w_1131) - f64(1.0))))),$logical12729?true:(scene_py_1140 < f64((f64(scene_y_1130) + f64(1.0))))),$logical12730?true:(scene_py_1140 > f64((f64((f64(scene_y_1130) + f64(scene_h_1132))) - f64(1.0))))))return $get12731(scene_C_1128,0.0);
return ((scene_py_1140 < f64((f64(scene_y_1130) + f64(2.0))))?$get12732(scene_C_1128,4.0):((scene_py_1140 < f64((f64(scene_y_1130) + f64((f64(scene_h_1132) * f64(0.55))))))?$get12733(scene_C_1128,3.0):$get12734(scene_C_1128,2.0)));
return NaN;}
function scene_speedLines_1011(scene_p_1149:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_t_1151:f64=NaN,scene_lines_1152:Array<Record10293>=changetype<Array<Record10293>>(0)):void{scene_C_1150=$arg1;scene_k_1154=(f64(scene_t_1151) / f64(0.24));
if(($logical12735=(scene_k_1154 <= f64(0.0)),$logical12735?true:(scene_k_1154 >= f64(1.0))))return;
{const $items12736=scene_lines_1152;for(let $i12737:i32=0;$i12737<$items12736.length;$i12737++){let scene_l_1156:Record10293=$items12736[$i12737];{let scene_r0_1158:f64=(f64(scene_l_1156.v_r) * f64(((f64(1.0) + f64((f64(0.5) * f64(ease_outExpo(scene_k_1154))))))));let scene_r1_1160:f64=(f64((f64(scene_r0_1158) + f64((f64(scene_l_1156.v_len) * f64(((f64(1.0) - f64(scene_k_1154)))))))) + f64(2.0));let scene_ca_1162:f64=(f64(cos(scene_l_1156.v_a)) * f64(1.2));let scene_sa_1164:f64=(f64(sin(scene_l_1156.v_a)) * f64(0.92));
scene_p_1149.lineFn((f64(scene_ca_1162) * f64(scene_r0_1158)),(f64(scene_sa_1164) * f64(scene_r0_1158)),(f64(scene_ca_1162) * f64(scene_r1_1160)),(f64(scene_sa_1164) * f64(scene_r1_1160)),scene_fn1168);}}}}
function scene_fn1168(scene_u_1169:f64=NaN):f64{return ((($logical12738=(scene_u_1169 > f64(0.5)),$logical12738?true:(scene_k_1154 < f64(0.3)))?WHITE:$get12739(scene_C_1150,6.0)));
return NaN;}
function scene_create_1013($arg0:Record1397=changetype<Record1397>(0)):Record10582{scene_o_1174=$arg0;scene_C_1176=fit(scene_o_1174.v_palette,8.0);scene_R_1178=new Rng(scene_o_1174.v_seed);scene_SHADOW_1180=scale($get12740(scene_C_1176,0.0),0.5);
scene_ps_1182=new Particles(scene_R_1178,null,[$get12746(scene_C_1176,7.0),$get12747(scene_C_1176,6.0),$get12748(scene_C_1176,5.0),$get12749(scene_C_1176,3.0)],0);scene_bits_1184=new support_Class619();scene_lights_1186=new Lights();
scene_num_1188=shared_spell_836(scene_o_1174.v_text);scene_lab_1190=shared_spell_836(scene_o_1174.v_label,"mini");
scene_tips_1192=$from12752(13.0,scene_fn1195);
scene_lines_1197=$from12755(18.0,scene_fn1202);
scene_reach_1206=scene_fn1211;
scene_end_1215=(f64(1.5) - f64(0.05));
scene_t_1217=0.0;scene_slammed_1219=false;scene_stamped_1221=false;scene_popped_1223=false;scene_tagGone_1225=false;
scene_spawnStar_1227=scene_fn1237;
scene_sizeAt_1246=scene_fn1250;
return $object12756(scene_fn1255,scene_fn1295);
return changetype<Record10582>(0);}
function scene_fn1195():Record9763|null{return ($object12757(scene_R_1178.range(0.86,1.12),scene_R_1178.range(-(0.06),0.06)));
return changetype<Record9763>(0);}
function scene_fn1202(scene___1203:f64=NaN,scene_i_1204:f64=NaN):Record10293{return ($object12758((f64((f64(((f64(scene_i_1204) / f64(18.0)))) * f64(TAU))) + f64(scene_R_1178.range(-(0.1),0.1))),scene_R_1178.range(31.0,34.0),scene_R_1178.range(8.0,15.0)));
return changetype<Record10293>(0);}
function scene_fn1211(scene_v_1212:f64=NaN,scene_d_1213:f64=NaN):f64{return (((scene_v_1212 <= f64((f64(scene_d_1213) * f64(2.2))))?9.0:(f64(-(Math.log((f64(1.0) - f64((f64(((f64(scene_d_1213) * f64(2.2)))) / f64(scene_v_1212))))))) / f64(2.2))));
return NaN;}
function scene_fn1237(scene_x_1238:f64=NaN,scene_y_1239:f64=NaN,scene_vx_1240:f64=NaN,scene_vy_1241:f64=NaN,scene_life_1242:f64=NaN,scene_c_1243:f64=NaN,scene_size_1244:f64=NaN):void{return scene_ps_1182.spawn(6.0,scene_x_1238,scene_y_1239,scene_vx_1240,scene_vy_1241,Math.min(scene_life_1242,(f64(scene_end_1215) - f64(scene_t_1217))),scene_c_1243,scene_size_1244);}
function scene_fn1250(scene_t_1251:f64=NaN):f64{return (f64(scene_NS_1023) + f64((f64((f64(3.0) * f64(exp((f64(-(scene_t_1251)) * f64(26.0)))))) * f64(cos((f64(scene_t_1251) * f64(38.0)))))));
return NaN;}
function scene_fn1255(scene_dt_1256:f64=NaN):void{(scene_t_1217 += scene_dt_1256);
if(!(scene_slammed_1219)){(scene_slammed_1219 = true);
scene_lights_1186.add(0.0,0.0,70.0,WHITE,0.9,0.16);
scene_lights_1186.add(0.0,0.0,60.0,$get12759(scene_C_1176,4.0),0.45,0.5);
{let scene_i_1258:f64=0.0;for(;(scene_i_1258 < f64(30.0));scene_i_1258++){let scene_an_1260:f64=scene_R_1178.range(0.0,TAU);let scene_sp_1262:f64=scene_R_1178.range(140.0,300.0);
scene_ps_1182.spawn(0.0,(f64(cos(scene_an_1260)) * f64(8.0)),(f64(sin(scene_an_1260)) * f64(6.0)),(f64((f64(cos(scene_an_1260)) * f64(scene_sp_1262))) * f64(1.15)),(f64((f64(sin(scene_an_1260)) * f64(scene_sp_1262))) - f64(40.0)),Math.min(scene_R_1178.range(0.12,0.32),scene_reach_1206((f64(scene_sp_1262) * f64(1.15)),40.0)));}}
{let scene_i_1264:f64=0.0;for(;(scene_i_1264 < f64(10.0));scene_i_1264++){let scene_an_1266:f64=scene_R_1178.range(0.0,TAU);let scene_sp_1268:f64=scene_R_1178.range(90.0,170.0);
scene_bits_1184.add($object12760(support_B_617.v_SHARD,(f64(cos(scene_an_1266)) * f64(10.0)),(f64(sin(scene_an_1266)) * f64(7.0)),(f64((f64(cos(scene_an_1266)) * f64(scene_sp_1268))) * f64(1.15)),(f64((f64(sin(scene_an_1266)) * f64(scene_sp_1268))) - f64(60.0)),0.35,1.6,Math.min(scene_R_1178.range(0.3,0.5),(f64(scene_end_1215) - f64(scene_t_1217))),scene_R_1178.range(0.0,TAU),scene_R_1178.range(-(24.0),24.0),scene_R_1178.range(2.0,3.5),[$get12764(scene_C_1176,7.0),$get12765(scene_C_1176,6.0),$get12766(scene_C_1176,5.0)][i32(Math.floor(scene_R_1178.next()*[$get12767(scene_C_1176,7.0),$get12768(scene_C_1176,6.0),$get12769(scene_C_1176,5.0)].length))]));}}}
if(($logical12770=!(scene_stamped_1221),$logical12770?(scene_t_1217 >= f64(0.09)):false)){(scene_stamped_1221 = true);
scene_lights_1186.add(-(4.0),-(20.0),30.0,$get12771(scene_C_1176,6.0),0.5,0.2);
{let scene_i_1270:f64=0.0;for(;(scene_i_1270 < f64(6.0));scene_i_1270++)scene_ps_1182.spawn(6.0,(f64(-(4.0)) + f64(scene_R_1178.range(-(16.0),16.0))),(f64(-(20.0)) + f64(scene_R_1178.range(-(4.0),4.0))),scene_R_1178.range(-(40.0),40.0),scene_R_1178.range(-(30.0),10.0),scene_R_1178.range(0.2,0.4),$get12772(scene_C_1176,6.0),scene_R_1178.range(0.5,1.4));}}
if(($logical12773=!(scene_tagGone_1225),$logical12773?(scene_t_1217 >= f64(scene_TAGOUT_1017)):false)){(scene_tagGone_1225 = true);
{let scene_i_1272:f64=0.0;for(;(scene_i_1272 < f64(6.0));scene_i_1272++)scene_spawnStar_1227((f64(-(10.0)) + f64(scene_R_1178.range(-(16.0),16.0))),(f64(-(14.0)) + f64(scene_R_1178.range(-(5.0),5.0))),scene_R_1178.range(-(50.0),50.0),-(scene_R_1178.range(10.0,60.0)),scene_R_1178.range(0.25,0.4),[$get12776(scene_C_1176,7.0),$get12777(scene_C_1176,6.0)][i32(Math.floor(scene_R_1178.next()*[$get12778(scene_C_1176,7.0),$get12779(scene_C_1176,6.0)].length))],(truth(scene_i_1272)?0.6:1.6));}}
if(($logical12781=($logical12780=(scene_t_1217 > f64(0.3)),$logical12780?(scene_t_1217 < f64((f64(scene_FOLD_1015) - f64(0.1)))):false),$logical12781?scene_R_1178.chance(0.07):false)){let scene_an_1274:f64=scene_R_1178.range(0.0,TAU);let scene_sp_1276:f64=scene_R_1178.range(70.0,150.0);
scene_ps_1182.spawn(0.0,(f64((f64(cos(scene_an_1274)) * f64(30.0))) * f64(scene_SX_1021)),(f64(sin(scene_an_1274)) * f64(30.0)),(f64(cos(scene_an_1274)) * f64(scene_sp_1276)),(f64((f64(sin(scene_an_1274)) * f64(scene_sp_1276))) - f64(30.0)),Math.min(scene_R_1178.range(0.12,0.26),scene_reach_1206(scene_sp_1276,14.0)));}
if(($logical12783=($logical12782=(scene_t_1217 > f64(0.12)),$logical12782?(scene_t_1217 < f64(scene_FOLD_1015)):false),$logical12783?scene_R_1178.chance(0.16):false)){let scene_an_1278:f64=scene_R_1178.range(0.0,TAU);let scene_r_1280:f64=scene_R_1178.range(14.0,28.0);
scene_ps_1182.spawn(7.0,(f64((f64(cos(scene_an_1278)) * f64(scene_r_1280))) * f64(scene_SX_1021)),(f64(sin(scene_an_1278)) * f64(scene_r_1280)),scene_R_1178.range(-(10.0),10.0),-(scene_R_1178.range(15.0,40.0)),Math.min(scene_R_1178.range(0.5,0.9),(f64(scene_end_1215) - f64(scene_t_1217))),$get12784(scene_C_1176,5.0),scene_R_1178.range(1.0,2.0));}
if(($logical12785=!(scene_popped_1223),$logical12785?(scene_t_1217 >= f64((f64(scene_POP_1019) + f64(0.05)))):false)){(scene_popped_1223 = true);
scene_lights_1186.add(0.0,0.0,44.0,$get12786(scene_C_1176,6.0),0.7,0.25);
{let scene_i_1282:f64=0.0;for(;(scene_i_1282 < f64(14.0));scene_i_1282++){let scene_an_1284:f64=(f64((f64(((f64(scene_i_1282) / f64(14.0)))) * f64(TAU))) + f64(scene_R_1178.range(-(0.15),0.15)));let scene_sp_1286:f64=scene_R_1178.range(60.0,130.0);
scene_ps_1182.spawn(6.0,(f64((f64(cos(scene_an_1284)) * f64(10.0))) * f64(scene_SX_1021)),(f64(sin(scene_an_1284)) * f64(7.0)),(f64((f64(cos(scene_an_1284)) * f64(scene_sp_1286))) * f64(scene_SX_1021)),(f64((f64(sin(scene_an_1284)) * f64(scene_sp_1286))) - f64(10.0)),Math.min(scene_R_1178.range(0.3,0.42),(f64(scene_end_1215) - f64(scene_t_1217))),[$get12790(scene_C_1176,7.0),$get12791(scene_C_1176,6.0),$get12792(scene_C_1176,5.0)][i32(Math.floor(scene_R_1178.next()*[$get12793(scene_C_1176,7.0),$get12794(scene_C_1176,6.0),$get12795(scene_C_1176,5.0)].length))],(truth((f64(scene_i_1282) % f64(3.0)))?0.6:scene_R_1178.range(1.3,2.2)));}}
{let scene_i_1288:f64=0.0;for(;(scene_i_1288 < f64(8.0));scene_i_1288++){let scene_an_1290:f64=scene_R_1178.range(0.0,TAU);let scene_sp_1292:f64=scene_R_1178.range(120.0,240.0);
scene_ps_1182.spawn(0.0,(f64(cos(scene_an_1290)) * f64(6.0)),(f64(sin(scene_an_1290)) * f64(4.0)),(f64(cos(scene_an_1290)) * f64(scene_sp_1292)),(f64((f64(sin(scene_an_1290)) * f64(scene_sp_1292))) - f64(30.0)),Math.min(Math.min(scene_R_1178.range(0.15,0.3),(f64(scene_end_1215) - f64(scene_t_1217))),scene_reach_1206(scene_sp_1292,40.0)));}}}
scene_ps_1182.update(scene_dt_1256);
scene_bits_1184.update(scene_dt_1256);
scene_lights_1186.update(scene_dt_1256);}
function scene_fn1295(scene_p_1296:Writer=changetype<Writer>(0)):void{const $bind12796:Array<f64>=shared_shake_840(scene_t_1217,4.0,0.0,0.32,scene_o_1174.v_seed);scene_sx_1299=$bind12796[0];scene_sy_1301=$bind12796[1];const $bind12797:Array<f64>=shared_shake_840(scene_t_1217,2.0,0.09,0.15,(f64(scene_o_1174.v_seed) + f64(3.0)));let scene_lx_1304:f64=$bind12797[0];let scene_ly_1306:f64=$bind12797[1];
let scene_grow_1308:f64=((scene_t_1217 < f64(0.04))?1.25:(f64(1.0) + f64((f64(0.1) * f64(exp((f64(-(((f64(scene_t_1217) - f64(0.04))))) * f64(14.0))))))));let scene_fold_1310:f64=(f64(1.0) - f64(ease_inBack(numbers_seg_397(scene_t_1217,(f64(scene_FOLD_1015) - f64(0.12)),scene_FOLD_1015),2.4)));
let scene_heat_1312:f64=((scene_t_1217 < f64(0.035))?1.0:clamp((f64(1.0) - f64((f64(((f64(scene_t_1217) - f64(0.035)))) / f64(0.12))))));let scene_breathe_1314:f64=(f64(1.0) + f64((f64(0.04) * f64(sin((f64(scene_t_1217) * f64(16.0)))))));
if((scene_fold_1310 > f64(0.02)))scene_starburst_1007(scene_p_1296,scene_C_1176,scene_sx_1299,scene_sy_1301,(f64((f64((f64(31.0) * f64(scene_grow_1308))) * f64(scene_fold_1310))) * f64(scene_breathe_1314)),(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(0.25) * f64(scene_t_1217)))),scene_tips_1192,scene_heat_1312,((scene_t_1217 < f64(0.2))?0.0:Math.floor((f64(scene_t_1217) * f64(10.0)))));
scene_speedLines_1011(scene_p_1296,scene_C_1176,scene_t_1217,scene_lines_1197);
scene_rk_1316=(f64(scene_t_1217) / f64(0.26));
scene_rr_1318=(f64(30.0) + f64((f64(22.0) * f64(ease_outCubic(scene_rk_1316)))));
if(($logical12798=(scene_rk_1316 > f64(0.0)),$logical12798?(scene_rk_1316 < f64(1.0)):false))scene_p_1296.ellipseAlpha(0.0,0.0,(f64(scene_rr_1318) * f64(scene_SX_1021)),scene_rr_1318,((scene_rk_1316 < f64(0.35))?WHITE:$get12799(scene_C_1176,6.0)),scene_fn1322);
scene_bits_1184.draw(scene_p_1296);
scene_ps_1182.draw();
let scene_s_1325:f64=scene_sizeAt_1246(scene_t_1217);scene_sxN_1327=scene_s_1325;scene_syN_1329=scene_s_1325;scene_flash_1331=((scene_t_1217 < f64(0.035))?1.0:((scene_t_1217 < f64(0.07))?0.5:0.0));
let scene_pu_1333:f64=(f64(((f64(scene_t_1217) - f64(scene_POP_1019)))) / f64(0.05));
if((scene_pu_1333 >= f64(1.0))){scene_k_1335=(f64(((f64((f64(scene_t_1217) - f64(scene_POP_1019))) - f64(0.05)))) / f64(0.22));
if(($logical12800=(scene_k_1335 > f64(0.0)),$logical12800?(scene_k_1335 < f64(1.0)):false))scene_p_1296.ellipseAlpha(0.0,0.0,(f64(((f64(6.0) + f64((f64(22.0) * f64(ease_outCubic(scene_k_1335))))))) * f64(scene_SX_1021)),(f64(6.0) + f64((f64(22.0) * f64(ease_outCubic(scene_k_1335))))),((scene_k_1335 < f64(0.4))?WHITE:$get12801(scene_C_1176,6.0)),scene_fn1339);}else {let scene_sq_1342:f64=numbers_seg_397(scene_t_1217,(f64(scene_POP_1019) - f64(0.07)),scene_POP_1019);
if(($logical12802=(scene_sq_1342 > f64(0.0)),$logical12802?(scene_pu_1333 <= f64(0.0)):false))(((scene_sxN_1327 = (f64(scene_NS_1023) * f64(((f64(1.0) + f64((f64(0.14) * f64(scene_sq_1342))))))))) , ((scene_syN_1329 = (f64(scene_NS_1023) * f64(((f64(1.0) - f64((f64(0.12) * f64(scene_sq_1342))))))))));
if((scene_pu_1333 > f64(0.0)))(((scene_sxN_1327 = (scene_syN_1329 = (f64(scene_NS_1023) * f64(((f64(1.0) + f64((f64(0.25) * f64(scene_pu_1333)))))))))) , ((scene_flash_1331 = 1.0)));
let scene_W_1344:f64=(f64(scene_num_1188.v_w) * f64(scene_sxN_1327));let scene_H_1346:f64=(f64(7.0) * f64(scene_syN_1329));scene_x0_1348=(f64((f64(scene_sx_1299) - f64((f64(scene_W_1344) / f64(2.0))))) - f64(3.0));scene_y0_1350=(f64((f64((f64(scene_sy_1301) + f64(scene_NY_1025))) - f64((f64(scene_H_1346) / f64(2.0))))) - f64((f64(3.0) * f64(smooth(0.15,scene_FOLD_1015,scene_t_1217)))));
let scene_items_1352:Array<Record8731|null>=$array12804(($array12805((scene_num_1188.v_letters)!,scene_fn1356))!,scene_fn1361);
let scene_sh_1364:f64=numbers_seg_397(scene_t_1217,0.36,0.6);let scene_shine_1366:f64=(($logical12806=(scene_sh_1364 > f64(0.0)),$logical12806?(scene_sh_1364 < f64(1.0)):false)?(f64((f64(scene_x0_1348) - f64(10.0))) + f64((f64(((f64(scene_W_1344) + f64(26.0)))) * f64(ease_inOutSine(scene_sh_1364))))):0.0);
shared_drawWord_838(scene_p_1296,scene_items_1352,$object12807([$get12808(scene_C_1176,5.0),$get12809(scene_C_1176,6.0),$get12810(scene_C_1176,6.0),$get12811(scene_C_1176,7.0)],WHITE,$get12812(scene_C_1176,4.0),$get12813(scene_C_1176,0.0),2.0,scene_SHADOW_1180,scene_shine_1366,scene_y0_1350,$get12814(scene_C_1176,5.0)));
if(($logical12816=($logical12815=(scene_shine_1366 != null),$logical12815?(scene_shine_1366 > f64(scene_x0_1348)):false),$logical12816?(scene_shine_1366 < f64((f64(scene_x0_1348) + f64(scene_W_1344)))):false))scene_p_1296.glowLine(scene_shine_1366,scene_y0_1350,(f64(scene_shine_1366) + f64((f64(0.6) * f64(scene_H_1346)))),(f64(scene_y0_1350) + f64(scene_H_1346)),8.0,$get12817(scene_C_1176,6.0),0.3);
scene_lk_1368=(f64(scene_t_1217) - f64(0.06));let scene_lo_1370:f64=numbers_seg_397(scene_t_1217,(f64(scene_TAGOUT_1017) - f64(0.05)),scene_TAGOUT_1017);
if(($logical12818=(scene_lk_1368 > f64(0.0)),$logical12818?(scene_t_1217 < f64(scene_TAGOUT_1017)):false)){scene_ls_1372=((scene_lk_1368 < f64(0.035))?3.0:((scene_lk_1368 < f64(0.07))?1.8:(f64(2.0) * f64(((f64(1.0) + f64((f64(0.15) * f64(scene_lo_1370)))))))));let scene_LW_1374:f64=(f64(scene_lab_1190.v_w) * f64(scene_ls_1372));let scene_lh_1376:f64=(f64(5.0) * f64(scene_ls_1372));scene_lxo_1378=(f64((f64((f64(scene_sx_1299) + f64(scene_lx_1304))) - f64(8.0))) - f64((f64(scene_LW_1374) / f64(2.0))));scene_lyo_1380=(f64((f64((f64((f64(scene_y0_1350) - f64(3.0))) - f64(scene_lh_1376))) + f64(scene_ly_1306))) - f64((f64(2.0) * f64(scene_lo_1370))));
if((scene_lo_1370 > f64(0.5)))scene_tag_1009(scene_p_1296,[WHITE,0.0,WHITE,WHITE,WHITE],(f64(scene_lxo_1378) - f64(4.0)),(f64(scene_lyo_1380) - f64(3.0)),(f64(scene_LW_1374) + f64(8.0)),(f64(scene_lh_1376) + f64(5.0)),3.0);else scene_tag_1009(scene_p_1296,scene_C_1176,(f64(scene_lxo_1378) - f64(4.0)),(f64(scene_lyo_1380) - f64(3.0)),(f64(scene_LW_1374) + f64(8.0)),(f64(scene_lh_1376) + f64(5.0)),3.0);
let scene_lit_1382:Array<Record8731|null>=$array12820(($array12821((scene_lab_1190.v_letters)!,scene_fn1386))!,scene_fn1391);
shared_drawWord_838(scene_p_1296,scene_lit_1382,$object12822([$get12823(scene_C_1176,6.0),$get12824(scene_C_1176,7.0),$get12825(scene_C_1176,7.0)],WHITE,$get12826(scene_C_1176,5.0),0.0,$get12827(scene_C_1176,1.0)));}
scene_g_1394=(f64(((f64(scene_t_1217) - f64(0.6)))) / f64(0.24));
if(($logical12828=(scene_g_1394 > f64(0.0)),$logical12828?(scene_g_1394 < f64(1.0)):false))sparkle(scene_p_1296,(f64((f64(scene_x0_1348) + f64(scene_W_1344))) - f64(2.0)),(f64(scene_y0_1350) + f64(1.0)),(f64(6.0) * f64(sin((f64(scene_g_1394) * f64(Math.PI))))),$get12829(scene_C_1176,6.0),$get12830(scene_C_1176,5.0),0.6);}
let scene_hold_1396:f64=(f64(smooth(0.0,0.1,scene_t_1217)) * f64(((f64(1.0) - f64(smooth((f64(scene_FOLD_1015) - f64(0.1)),(f64(scene_POP_1019) + f64(0.1)),scene_t_1217))))));
scene_p_1296.glow(scene_sx_1299,scene_sy_1301,56.0,$get12831(scene_C_1176,4.0),(f64((f64(0.14) * f64(scene_hold_1396))) * f64(((f64(1.0) + f64((f64(0.2) * f64(sin((f64(scene_t_1217) * f64(16.0)))))))))));
if((scene_t_1217 < f64(0.12)))scene_p_1296.glow(0.0,0.0,64.0,WHITE,(f64(0.8) * f64(((f64(1.0) - f64((f64(scene_t_1217) / f64(0.12))))))));
scene_lights_1186.draw();}
function scene_fn1322(scene_d_1323:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_1323 > f64((f64(1.0) - f64((f64(1.6) / f64(scene_rr_1318))))))?(f64(1.2) - f64(scene_rk_1316)):0.0));
return NaN;}
function scene_fn1339(scene_d_1340:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_1340 > f64((f64(1.0) - f64((f64(1.5) / f64(((f64(6.0) + f64((f64(22.0) * f64(ease_outCubic(scene_k_1335))))))))))))?(f64(1.3) - f64(scene_k_1335)):0.0));
return NaN;}
function scene_fn1356(scene_L_1357:Record8665=changetype<Record8665>(0),$arg1:f64=NaN,$arg2:Array<Record8665>=changetype<Array<Record8665>>(0)):Record8742|null{return scene_L_1357.v_g;
return changetype<Record8742>(0);}
function scene_fn1361(scene_L_1362:Record8665=changetype<Record8665>(0),$arg1:f64=NaN,$arg2:Array<Record8665>=changetype<Array<Record8665>>(0)):Record8731|null{return ($object12832(scene_L_1362.v_g,(f64(scene_x0_1348) + f64((f64(scene_L_1362.v_x) * f64(scene_sxN_1327)))),scene_y0_1350,scene_sxN_1327,scene_syN_1329,1.0,scene_flash_1331));
return changetype<Record8731>(0);}
function scene_fn1386(scene_L_1387:Record8665=changetype<Record8665>(0),$arg1:f64=NaN,$arg2:Array<Record8665>=changetype<Array<Record8665>>(0)):Record8742|null{return scene_L_1387.v_g;
return changetype<Record8742>(0);}
function scene_fn1391(scene_L_1392:Record8665=changetype<Record8665>(0),$arg1:f64=NaN,$arg2:Array<Record8665>=changetype<Array<Record8665>>(0)):Record8731|null{return ($object12833(scene_L_1392.v_g,(f64((f64(scene_lxo_1378) + f64(1.0))) + f64((f64(scene_L_1392.v_x) * f64(scene_ls_1372)))),scene_lyo_1380,scene_ls_1372,scene_ls_1372,0.5,((scene_lk_1368 < f64(0.035))?1.0:0.0)));
return changetype<Record8731>(0);}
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
let support_PF_615:Record1963=$object12834(1.0,2.0,4.0);
let support_B_617:Record1975=$object12835(0.0,1.0,2.0);
let shared_FONTS_842:Record3206=$object12836($object12837(5.0,2.0,1.0,$object12838($object12839(3.0,[[true,true,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object12840(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12841(3.0,[[true,true,false],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object12842(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,true],[true,true,false]]),$object12843(3.0,[[true,false,true],[true,false,true],[true,true,true],[false,false,true],[false,false,true]]),$object12844(3.0,[[true,true,true],[true,false,false],[true,true,false],[false,false,true],[true,true,false]]),$object12845(3.0,[[false,true,true],[true,false,false],[true,true,true],[true,false,true],[true,true,true]]),$object12846(3.0,[[true,true,true],[false,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object12847(3.0,[[true,true,true],[true,false,true],[true,true,true],[true,false,true],[true,true,true]]),$object12848(3.0,[[true,true,true],[true,false,true],[true,true,true],[false,false,true],[true,true,false]]),$object12849(3.0,[[false,true,false],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object12850(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,true,false]]),$object12851(3.0,[[false,true,true],[true,false,false],[true,false,false],[true,false,false],[false,true,true]]),$object12852(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,true,false]]),$object12853(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,true,true]]),$object12854(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,false,false]]),$object12855(3.0,[[false,true,true],[true,false,false],[true,false,true],[true,false,true],[false,true,true]]),$object12856(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object12857(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12858(3.0,[[false,false,true],[false,false,true],[false,false,true],[true,false,true],[false,true,false]]),$object12859(3.0,[[true,false,true],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object12860(3.0,[[true,false,false],[true,false,false],[true,false,false],[true,false,false],[true,true,true]]),$object12861(3.0,[[true,false,true],[true,true,true],[true,true,true],[true,false,true],[true,false,true]]),$object12862(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,false,true]]),$object12863(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object12864(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,false],[true,false,false]]),$object12865(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,true,false],[false,true,true]]),$object12866(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object12867(3.0,[[false,true,true],[true,false,false],[false,true,false],[false,false,true],[true,true,false]]),$object12868(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false]]),$object12869(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object12870(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object12871(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,true,true],[true,false,true]]),$object12872(3.0,[[true,false,true],[true,false,true],[false,true,false],[true,false,true],[true,false,true]]),$object12873(3.0,[[true,false,true],[true,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object12874(3.0,[[true,true,true],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object12875(3.0,[[false,false,false],[false,true,false],[true,true,true],[false,true,false],[false,false,false]]),$object12876(3.0,[[false,false,false],[false,false,false],[true,true,true],[false,false,false],[false,false,false]]),$object12877(1.0,[[true],[true],[true],[false],[true]]),$object12878(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,false],[false,true,false]]),$object12879(1.0,[[false],[false],[false],[false],[true]]),$object12880(2.0,[[false,false],[false,false],[false,false],[false,true],[true,false]]),$object12881(1.0,[[false],[true],[false],[true],[false]]),$object12882(3.0,[[false,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,false]]),$object12883(3.0,[[true,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,true]]),$object12884(3.0,[[false,false,false],[true,false,true],[false,true,false],[true,false,true],[false,false,false]]),$object12885(3.0,[[true,false,true],[false,true,false],[true,false,true],[false,false,false],[false,false,false]]),$object12886(1.0,[[true],[true],[false],[false],[false]]),$object12887(2.0,[[false,true],[true,false],[true,false],[true,false],[false,true]]),$object12888(2.0,[[true,false],[false,true],[false,true],[false,true],[true,false]]),$object12889(3.0,[[false,false,true],[false,true,false],[true,false,false],[false,true,false],[false,false,true]]),$object12890(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,true,false],[true,false,false]]),$object12891(3.0,[[false,false,false],[true,true,true],[false,false,false],[true,true,true],[false,false,false]]),$object12892(3.0,[[false,false,false],[false,false,false],[false,false,false],[false,false,false],[true,true,true]]),$object12893(3.0,[[true,false,true],[true,true,true],[true,false,true],[true,true,true],[true,false,true]]))),$object12894(7.0,3.0,1.0,$object12895($object12896(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,true,true],[true,false,true,false,true],[true,true,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12897(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12898(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,true,true,true,true]]),$object12899(5.0,[[true,true,true,true,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,true,false],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12900(5.0,[[false,false,false,true,false],[false,false,true,true,false],[false,true,false,true,false],[true,false,false,true,false],[true,true,true,true,true],[false,false,false,true,false],[false,false,false,true,false]]),$object12901(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12902(5.0,[[false,false,true,true,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12903(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[false,true,false,false,false],[false,true,false,false,false]]),$object12904(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12905(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,true,true,false,false]]),$object12906(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12907(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object12908(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,true],[false,true,true,true,false]]),$object12909(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object12910(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object12911(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object12912(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true]]),$object12913(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12914(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12915(5.0,[[false,false,true,true,true],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[true,false,false,true,false],[false,true,true,false,false]]),$object12916(5.0,[[true,false,false,false,true],[true,false,false,true,false],[true,false,true,false,false],[true,true,false,false,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object12917(5.0,[[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object12918(5.0,[[true,false,false,false,true],[true,true,false,true,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12919(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,true,false,false,true],[true,false,true,false,true],[true,false,false,true,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12920(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12921(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object12922(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,false,true,false],[false,true,true,false,true]]),$object12923(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object12924(5.0,[[false,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[false,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,true,true,true,false]]),$object12925(5.0,[[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object12926(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12927(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false]]),$object12928(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,true,false,true],[false,true,false,true,false]]),$object12929(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true],[true,false,false,false,true]]),$object12930(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object12931(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object12932(1.0,[[true],[true],[true],[true],[true],[false],[true]]),$object12933(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,false,false],[false,false,true,false,false]]),$object12934(5.0,[[false,false,false,false,false],[false,false,true,false,false],[false,false,true,false,false],[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,false,false,false]]),$object12935(4.0,[[false,false,false,false],[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false],[false,false,false,false]]),$object12936(1.0,[[false],[false],[false],[false],[false],[false],[true]]),$object12937(2.0,[[false,false],[false,false],[false,false],[false,false],[false,false],[false,true],[true,false]]),$object12938(1.0,[[false],[false],[true],[false],[false],[true],[false]]),$object12939(5.0,[[false,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object12940(5.0,[[true,true,false,false,false],[true,true,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,true,true],[false,false,false,true,true]]),$object12941(5.0,[[false,false,false,false,false],[false,false,false,false,false],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true]]),$object12942(5.0,[[false,false,false,false,false],[false,false,true,false,false],[true,false,true,false,true],[false,true,true,true,false],[true,false,true,false,true],[false,false,true,false,false],[false,false,false,false,false]]),$object12943(1.0,[[true],[true],[false],[false],[false],[false],[false]]),$object12944(4.0,[[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true]]),$object12945(4.0,[[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false]]),$object12946(4.0,[[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false]]),$object12947(3.0,[[false,false,true],[false,true,false],[true,false,false],[true,false,false],[true,false,false],[false,true,false],[false,false,true]]),$object12948(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,false,true],[false,false,true],[false,true,false],[true,false,false]]),$object12949(5.0,[[false,true,false,true,false],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[false,true,false,true,false]]))));
let shared_ids_863:Int16Array=new Int16Array(i32(4096.0));let shared_edges_865:Uint8Array=new Uint8Array(i32(4096.0));
let scene_FOLD_1015:f64=0.92;let scene_TAGOUT_1017:f64=0.98;let scene_POP_1019:f64=1.06;let scene_SX_1021:f64=1.3;let scene_NS_1023:f64=4.0;let scene_NY_1025:f64=5.0;
function $array12587(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object12588():Record473{const r=new Record473();return r;}
function $get12590(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12591(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12593(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12597(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push12598(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object12599():Record514{const r=new Record514();return r;}
function $get12601(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12603(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object12605(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object12608(a0:f64):Record1886{const r=new Record1886();r.v_length=a0;return r;}
function $from12610(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array12612(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12613(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12614(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array12616(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12617(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12618(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12619(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12620(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12621():Record2806{const r=new Record2806();return r;}
function $array12622(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12629(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12631(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $key12634(a:Record3206,k:string):Record3209{if(k=="mini")return a.v_mini;if(k=="big")return a.v_big;return changetype<Record3209>(0);}
function $key12637(a:Record3218,k:string):Record8742|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8742>(0);}
function $key12638(a:Record3218,k:string):Record8742|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8742>(0);}
function $object12641(a0:string,a1:Record8742|null,a2:f64,a3:f64,a4:f64):Record8665{const r=new Record8665();r.v_ch=a0;r.v_g=a1;r.v_x=a2;r.v_w=a3;r.v_h=a4;return r;}
function $object12643(a0:Array<Record8665>,a1:f64,a2:f64):Record8687{const r=new Record8687();r.v_letters=a0;r.v_w=a1;r.v_h=a2;return r;}
function $array12648(a:Array<Record8731|null>,cb:((a0:Record8731|null,a1:f64,a2:Array<Record8731|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get12651(a:Array<Record8731|null>,i:f64):Record8731|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8731>(0);}
function $get12652(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12653(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12654(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12656(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12659(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12667(a:Array<Record8731|null>,i:f64):Record8731|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8731>(0);}
function $get12672(a:Array<Record8731|null>,i:f64):Record8731|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8731>(0);}
function $get12676(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get12678(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store12681(a:Int16Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i32(r);return r;}
function $get12682(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get12683(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get12686(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store12689(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get12690(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get12691(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get12693(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get12699(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12702(a:Array<Record9763|null>,i:f64):Record9763|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record9763>(0);}
function $get12703(a:Array<Record9763|null>,i:f64):Record9763|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record9763>(0);}
function $get12705(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12707(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12709(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12710(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12711(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12712(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12713(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12715(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12717(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12718(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12719(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12720(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12721(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12722(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12723(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12724(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12731(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12732(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12733(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12734(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12739(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12740(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12742(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12743(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12744(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12745(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12741(a0:Rng,a1:Array<f64>):Record10394{const r=new Record10394();r.v_rng=a0;r.v_sparks=a1;return r;}
function $get12746(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12747(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12748(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12749(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12750(a0:f64):Record10438{const r=new Record10438();r.v_length=a0;return r;}
function $from12752(n:f64,cb:(()=>Record9763|null)):Array<Record9763|null>{const out=new Array<Record9763|null>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $object12753(a0:f64):Record10465{const r=new Record10465();r.v_length=a0;return r;}
function $from12755(n:f64,cb:((a0:f64,a1:f64)=>Record10293)):Array<Record10293>{const out=new Array<Record10293>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object12756(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record10582{const r=new Record10582();r.v_update=a0;r.v_draw=a1;return r;}
function $object12757(a0:f64,a1:f64):Record9763|null{const r=new Record9763();r.v_len=a0;r.v_dip=a1;return r;}
function $object12758(a0:f64,a1:f64,a2:f64):Record10293{const r=new Record10293();r.v_a=a0;r.v_r=a1;r.v_len=a2;return r;}
function $get12759(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12761(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12762(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12763(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12764(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12765(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12766(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12767(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12768(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12769(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12760(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record2020|null{const r=new Record2020();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_life=a7;r.v_a=a8;r.v_va=a9;r.v_s=a10;r.v_c=a11;return r;}
function $get12771(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12772(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12774(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12775(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12776(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12777(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12778(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12779(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12784(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12786(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12787(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12788(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12789(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12790(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12791(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12792(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12793(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12794(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12795(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12799(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12801(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array12803(a:Array<Record8665>,cb:((a0:Record8665,a1:f64,a2:Array<Record8665>)=>Record8742|null)):Array<Record8665>{const out=new Array<Record8665>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array12804(a:Array<Record8665>,cb:((a0:Record8665,a1:f64,a2:Array<Record8665>)=>Record8731|null)):Array<Record8731|null>{const out=new Array<Record8731|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array12805(a:Array<Record8665>,cb:((a0:Record8665,a1:f64,a2:Array<Record8665>)=>Record8742|null)):Array<Record8665>{const out=new Array<Record8665>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get12808(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12809(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12810(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12811(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12812(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12813(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12814(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12807(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64):Record867{const r=new Record867();r.v_fill=a0;r.v_edge=a1;r.v_under=a2;r.v_outline=a3;r.v_ow=a4;r.v_shadow=a5;r.v_shine=a6;r.v_shineY=a7;r.v_glint=a8;return r;}
function $get12817(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array12819(a:Array<Record8665>,cb:((a0:Record8665,a1:f64,a2:Array<Record8665>)=>Record8742|null)):Array<Record8665>{const out=new Array<Record8665>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array12820(a:Array<Record8665>,cb:((a0:Record8665,a1:f64,a2:Array<Record8665>)=>Record8731|null)):Array<Record8731|null>{const out=new Array<Record8731|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array12821(a:Array<Record8665>,cb:((a0:Record8665,a1:f64,a2:Array<Record8665>)=>Record8742|null)):Array<Record8665>{const out=new Array<Record8665>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get12823(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12824(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12825(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12822(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64):Record867{const r=new Record867();r.v_fill=a0;r.v_edge=a1;r.v_under=a2;r.v_outline=a3;r.v_shadow=a4;return r;}
function $get12829(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12830(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12831(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12832(a0:Record8742|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record8731|null{const r=new Record8731();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_sx=a3;r.v_sy=a4;r.v_slant=a5;r.v_flash=a6;return r;}
function $object12833(a0:Record8742|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record8731|null{const r=new Record8731();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_sx=a3;r.v_sy=a4;r.v_slant=a5;r.v_flash=a6;return r;}
function $object12834(a0:f64,a1:f64,a2:f64):Record1963{const r=new Record1963();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object12835(a0:f64,a1:f64,a2:f64):Record1975{const r=new Record1975();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object12839(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12840(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12841(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12842(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12843(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12844(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12845(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12846(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12847(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12848(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12849(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12850(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12851(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12852(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12853(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12854(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12855(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12856(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12857(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12858(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12859(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12860(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12861(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12862(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12863(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12864(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12865(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12866(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12867(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12868(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12869(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12870(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12871(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12872(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12873(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12874(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12875(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12876(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12877(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12878(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12879(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12880(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12881(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12882(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12883(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12884(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12885(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12886(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12887(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12888(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12889(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12890(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12891(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12892(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12893(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12838(a0:Record8742|null,a1:Record8742|null,a2:Record8742|null,a3:Record8742|null,a4:Record8742|null,a5:Record8742|null,a6:Record8742|null,a7:Record8742|null,a8:Record8742|null,a9:Record8742|null,a10:Record8742|null,a11:Record8742|null,a12:Record8742|null,a13:Record8742|null,a14:Record8742|null,a15:Record8742|null,a16:Record8742|null,a17:Record8742|null,a18:Record8742|null,a19:Record8742|null,a20:Record8742|null,a21:Record8742|null,a22:Record8742|null,a23:Record8742|null,a24:Record8742|null,a25:Record8742|null,a26:Record8742|null,a27:Record8742|null,a28:Record8742|null,a29:Record8742|null,a30:Record8742|null,a31:Record8742|null,a32:Record8742|null,a33:Record8742|null,a34:Record8742|null,a35:Record8742|null,a36:Record8742|null,a37:Record8742|null,a38:Record8742|null,a39:Record8742|null,a40:Record8742|null,a41:Record8742|null,a42:Record8742|null,a43:Record8742|null,a44:Record8742|null,a45:Record8742|null,a46:Record8742|null,a47:Record8742|null,a48:Record8742|null,a49:Record8742|null,a50:Record8742|null,a51:Record8742|null,a52:Record8742|null,a53:Record8742|null,a54:Record8742|null):Record3218{const r=new Record3218();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u2b_=a36;r.v__u2d_=a37;r.v__u21_=a38;r.v__u3f_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u28_=a48;r.v__u29_=a49;r.v__u3c_=a50;r.v__u3e_=a51;r.v__u3d_=a52;r.v__=a53;r.v__u23_=a54;return r;}
function $object12837(a0:f64,a1:f64,a2:f64,a3:Record3218):Record3209{const r=new Record3209();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object12896(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12897(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12898(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12899(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12900(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12901(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12902(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12903(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12904(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12905(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12906(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12907(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12908(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12909(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12910(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12911(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12912(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12913(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12914(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12915(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12916(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12917(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12918(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12919(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12920(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12921(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12922(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12923(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12924(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12925(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12926(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12927(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12928(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12929(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12930(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12931(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12932(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12933(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12934(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12935(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12936(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12937(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12938(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12939(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12940(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12941(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12942(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12943(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12944(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12945(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12946(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12947(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12948(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12949(a0:f64,a1:Array<Array<bool>|null>):Record8742|null{const r=new Record8742();r.v_w=a0;r.v_rows=a1;return r;}
function $object12895(a0:Record8742|null,a1:Record8742|null,a2:Record8742|null,a3:Record8742|null,a4:Record8742|null,a5:Record8742|null,a6:Record8742|null,a7:Record8742|null,a8:Record8742|null,a9:Record8742|null,a10:Record8742|null,a11:Record8742|null,a12:Record8742|null,a13:Record8742|null,a14:Record8742|null,a15:Record8742|null,a16:Record8742|null,a17:Record8742|null,a18:Record8742|null,a19:Record8742|null,a20:Record8742|null,a21:Record8742|null,a22:Record8742|null,a23:Record8742|null,a24:Record8742|null,a25:Record8742|null,a26:Record8742|null,a27:Record8742|null,a28:Record8742|null,a29:Record8742|null,a30:Record8742|null,a31:Record8742|null,a32:Record8742|null,a33:Record8742|null,a34:Record8742|null,a35:Record8742|null,a36:Record8742|null,a37:Record8742|null,a38:Record8742|null,a39:Record8742|null,a40:Record8742|null,a41:Record8742|null,a42:Record8742|null,a43:Record8742|null,a44:Record8742|null,a45:Record8742|null,a46:Record8742|null,a47:Record8742|null,a48:Record8742|null,a49:Record8742|null,a50:Record8742|null,a51:Record8742|null,a52:Record8742|null,a53:Record8742|null):Record3218{const r=new Record3218();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u21_=a36;r.v__u3f_=a37;r.v__u2b_=a38;r.v__u2d_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u3c_=a48;r.v__u3e_=a49;r.v__u3d_=a50;r.v__u28_=a51;r.v__u29_=a52;r.v__u23_=a53;return r;}
function $object12894(a0:f64,a1:f64,a2:f64,a3:Record3218):Record3209{const r=new Record3209();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object12836(a0:Record3209,a1:Record3209):Record3206{const r=new Record3206();r.v_mini=a0;r.v_big=a1;return r;}
function $object12951(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2020|null,a12:f64,a13:f64):Record2020|null{const r=new Record2020();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get12953(a:Array<Record2020|null>,i:f64):Record2020|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2020>(0);}
function $array12960(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12962(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12963(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12964(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12965(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12966(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12967():Record1985{const r=new Record1985();return r;}
let savedFx:Record10582=changetype<Record10582>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1397();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_text=parameterText(0);o.v_label=parameterText(1);o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1013(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
