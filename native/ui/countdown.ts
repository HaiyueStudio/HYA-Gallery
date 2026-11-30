// Native port of ui/countdown; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1814{v_length:f64=NaN;}
class Record2734{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3134{v_mini:Record3137=changetype<Record3137>(0);v_big:Record3137=changetype<Record3137>(0);}
class Record3137{v_h:f64=NaN;v_space:f64=NaN;v_gap:f64=NaN;v_glyphs:Record3146=changetype<Record3146>(0);}
class Record8593{v_ch:string="";v_g:Record8670|null=changetype<Record8670>(0);v_x:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;}
class Record3146{v_0:Record8670|null=changetype<Record8670>(0);v_1:Record8670|null=changetype<Record8670>(0);v_2:Record8670|null=changetype<Record8670>(0);v_3:Record8670|null=changetype<Record8670>(0);v_4:Record8670|null=changetype<Record8670>(0);v_5:Record8670|null=changetype<Record8670>(0);v_6:Record8670|null=changetype<Record8670>(0);v_7:Record8670|null=changetype<Record8670>(0);v_8:Record8670|null=changetype<Record8670>(0);v_9:Record8670|null=changetype<Record8670>(0);v_A:Record8670|null=changetype<Record8670>(0);v_B:Record8670|null=changetype<Record8670>(0);v_C:Record8670|null=changetype<Record8670>(0);v_D:Record8670|null=changetype<Record8670>(0);v_E:Record8670|null=changetype<Record8670>(0);v_F:Record8670|null=changetype<Record8670>(0);v_G:Record8670|null=changetype<Record8670>(0);v_H:Record8670|null=changetype<Record8670>(0);v_I:Record8670|null=changetype<Record8670>(0);v_J:Record8670|null=changetype<Record8670>(0);v_K:Record8670|null=changetype<Record8670>(0);v_L:Record8670|null=changetype<Record8670>(0);v_M:Record8670|null=changetype<Record8670>(0);v_N:Record8670|null=changetype<Record8670>(0);v_O:Record8670|null=changetype<Record8670>(0);v_P:Record8670|null=changetype<Record8670>(0);v_Q:Record8670|null=changetype<Record8670>(0);v_R:Record8670|null=changetype<Record8670>(0);v_S:Record8670|null=changetype<Record8670>(0);v_T:Record8670|null=changetype<Record8670>(0);v_U:Record8670|null=changetype<Record8670>(0);v_V:Record8670|null=changetype<Record8670>(0);v_W:Record8670|null=changetype<Record8670>(0);v_X:Record8670|null=changetype<Record8670>(0);v_Y:Record8670|null=changetype<Record8670>(0);v_Z:Record8670|null=changetype<Record8670>(0);v__u2b_:Record8670|null=changetype<Record8670>(0);v__u2d_:Record8670|null=changetype<Record8670>(0);v__u21_:Record8670|null=changetype<Record8670>(0);v__u3f_:Record8670|null=changetype<Record8670>(0);v__u2e_:Record8670|null=changetype<Record8670>(0);v__u2c_:Record8670|null=changetype<Record8670>(0);v__u3a_:Record8670|null=changetype<Record8670>(0);v__u2f_:Record8670|null=changetype<Record8670>(0);v__u25_:Record8670|null=changetype<Record8670>(0);v_x:Record8670|null=changetype<Record8670>(0);v__u2a_:Record8670|null=changetype<Record8670>(0);v__u27_:Record8670|null=changetype<Record8670>(0);v__u28_:Record8670|null=changetype<Record8670>(0);v__u29_:Record8670|null=changetype<Record8670>(0);v__u3c_:Record8670|null=changetype<Record8670>(0);v__u3e_:Record8670|null=changetype<Record8670>(0);v__u3d_:Record8670|null=changetype<Record8670>(0);v__:Record8670|null=changetype<Record8670>(0);v__u23_:Record8670|null=changetype<Record8670>(0);}
class Record8670{v_rows:Array<Array<bool>|null>=changetype<Array<Array<bool>|null>>(0);v_w:f64=NaN;}
class Record8615{v_letters:Array<Record8593>=changetype<Array<Record8593>>(0);v_w:f64=NaN;v_h:f64=NaN;}
class Record8659{v_g:Record8670|null=changetype<Record8670>(0);v_sy:f64=NaN;v_sx:f64=NaN;v_slant:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_flash:f64=NaN;v_a:f64=NaN;}
class Record867{v_ow:f64=NaN;v_fill:Array<f64>=changetype<Array<f64>>(0);v_shine:f64=NaN;v_glint:f64=NaN;v_shineY:f64=NaN;v_edge:f64=NaN;v_under:f64=NaN;v_outline:f64=NaN;v_shadow:f64=NaN;}
class Record1321{v_palette:Array<f64>=changetype<Array<f64>>(0);v_go:Array<f64>=changetype<Array<f64>>(0);v_from:f64=NaN;v_word:string="";v_seed:f64=NaN;}
class Record10057{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record10099{v_length:f64=NaN;}
class Record10121{v_length:f64=NaN;}
class Record10127{v_a:f64=NaN;v_L:f64=NaN;}
class Record10214{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1948|null>=changetype<Array<Record1948|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1913=$object12508()){(this.v_list = []);
(this.v_ground = ($nullish12509=support_opts_625.v_ground,($nullish12509==null?(support_fn628):$nullish12509)));}
add(support_b_635:Record1948|null=changetype<Record1948>(0)):void{let support_life_637:f64=($nullish12491=support_b_635!.v_life,(isNaN($nullish12491)?1.0:$nullish12491));
this.v_list.push($object12492(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1948|null=$get12494(this.v_list,support_i_649);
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
if(($logical12496=($logical12495=(support_b_651!.v_g <= f64(0.0)),$logical12495?true:(support_b_651!.v_y < f64(support_floor_653))),$logical12496?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical12497=(support_b_651!.v_bounce > f64(0.0)),$logical12497?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items12498=this.v_list;for(let $i12499:i32=0;$i12499<$items12498.length;$i12499++){let support_b_663:Record1948|null=$items12498[$i12499];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array12501(((($nullish12502=support_b_663!.v_ramp,($nullish12502==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish12502))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get12503(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get12504(support_R_673,(f64(support_n_675) - f64(1.0))):$get12505(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get12506(support_R_673,(f64(support_n_675) - f64(3.0))):$get12507(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1891{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1903{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1948{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1913{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical12134:bool=false;
let $logical12143:f64=NaN;
let $logical12144:f64=NaN;
let $logical12163:bool=false;
let $nullish12171:f64=NaN;
let $nullish12172:f64=NaN;
let $logical12173:bool=false;
let $logical12174:bool=false;
let $logical12175:bool=false;
let $logical12176:bool=false;
let $logical12178:bool=false;
let $logical12180:bool=false;
let $logical12181:bool=false;
let $nullish12187:Record8670|null=changetype<Record8670>(0);
let $nullish12188:Record8670|null=changetype<Record8670>(0);
let $nullish12194:f64=NaN;
let $nullish12195:f64=NaN;
let $nullish12197:f64=NaN;
let $nullish12198:f64=NaN;
let $nullish12203:f64=NaN;
let $nullish12205:f64=NaN;
let $logical12206:f64=NaN;
let $logical12208:bool=false;
let $logical12209:bool=false;
let $logical12210:bool=false;
let $nullish12211:f64=NaN;
let $logical12212:bool=false;
let $logical12213:bool=false;
let $logical12214:bool=false;
let $nullish12216:f64=NaN;
let $logical12217:f64=NaN;
let $logical12218:f64=NaN;
let $logical12219:f64=NaN;
let $nullish12221:f64=NaN;
let $nullish12222:f64=NaN;
let $logical12223:bool=false;
let $logical12225:bool=false;
let $logical12227:bool=false;
let $logical12228:bool=false;
let $logical12232:bool=false;
let $logical12233:bool=false;
let $logical12235:bool=false;
let $logical12236:bool=false;
let $logical12240:bool=false;
let $logical12242:bool=false;
let $logical12243:bool=false;
let $logical12244:bool=false;
let $logical12245:bool=false;
let $logical12246:bool=false;
let $logical12248:bool=false;
let $logical12251:bool=false;
let $logical12252:bool=false;
let $logical12253:bool=false;
let $logical12260:bool=false;
let $logical12263:bool=false;
let $logical12295:bool=false;
let $logical12297:bool=false;
let $logical12298:bool=false;
let $logical12300:bool=false;
let $logical12311:bool=false;
let $logical12312:bool=false;
let $logical12319:bool=false;
let $logical12349:bool=false;
let $logical12356:bool=false;
let $logical12367:bool=false;
let $logical12370:bool=false;
let $nullish12491:f64=NaN;
let $logical12495:bool=false;
let $logical12496:bool=false;
let $logical12497:bool=false;
let $nullish12500:Array<f64>=changetype<Array<f64>>(0);
let $nullish12502:Array<f64>=changetype<Array<f64>>(0);
let $nullish12509:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_y0_1302:f64=NaN;
let scene_x0_1300:f64=NaN;
let scene_flash_1292:f64=NaN;
let scene_s_1290:f64=NaN;
let scene_bk_1251:f64=NaN;
let scene_sy_1249:f64=NaN;
let scene_sx_1247:f64=NaN;
let scene_y0_1230:f64=NaN;
let scene_x0_1228:f64=NaN;
let scene_s_1220:f64=NaN;
let scene_flash_1216:bool=false;
let scene_sy_1212:f64=NaN;
let scene_sx_1210:f64=NaN;
let scene_u_1205:f64=NaN;
let scene_popped_1142:bool=false;
let scene_went_1140:bool=false;
let scene_beat_1138:f64=NaN;
let scene_t_1136:f64=NaN;
let scene_reach_1127:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_sizeAt_1116:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0);
let scene_rays_1107:Array<Record10127>=changetype<Array<Record10127>>(0);
let scene_word_1105:Record8615|null=changetype<Record8615>(0);
let scene_digits_1096:Array<Record8615|null>=changetype<Array<Record8615|null>>(0);
let scene_end_1094:f64=NaN;
let scene_OUT_1092:f64=NaN;
let scene_GO_1090:f64=NaN;
let scene_lights_1088:Lights=changetype<Lights>(0);
let scene_gs_1086:Particles=changetype<Particles>(0);
let scene_ps_1084:Particles=changetype<Particles>(0);
let scene_n_1082:f64=NaN;
let scene_Rg_1080:Rng=changetype<Rng>(0);
let scene_G_1078:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1076:Array<f64>=changetype<Array<f64>>(0);
let scene_o_1074:Record1321=changetype<Record1321>(0);
let scene_flash_1030:bool=false;
let scene_f_1029:f64=NaN;
let scene_C_1026:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical12134=(numbers_t_415 <= f64(numbers_t0_416)),$logical12134?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array12135((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object12136()):Array<Array<f64>|null>{const $bind12137:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind12137.v_jag)?0.22:$bind12137.v_jag);let shape_depth_485:f64=(isNaN($bind12137.v_depth)?5.0:$bind12137.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get12138(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind12140:Array<f64>|null=$get12139(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind12140![0];let shape_ay_498:f64=$bind12140![1];const $bind12142:Array<f64>|null=$get12141(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind12142![0];let shape_by_503:f64=$bind12142![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push12146(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical12143=shape_L_509,truth($logical12143)?$logical12143:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical12144=shape_L_509,truth($logical12144)?$logical12144:1.0)))))) * f64(shape_off_511))))],$get12145(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object12147()):Array<Array<Array<f64>|null>>{const $bind12148:Record514=$arg2;let shape_count_521:f64=(isNaN($bind12148.v_count)?3.0:$bind12148.v_count);let shape_len_523:f64=(isNaN($bind12148.v_len)?20.0:$bind12148.v_len);let shape_jag_525:f64=(isNaN($bind12148.v_jag)?0.3:$bind12148.v_jag);let shape_spread_527:f64=(isNaN($bind12148.v_spread)?0.9:$bind12148.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind12150:Array<f64>|null=$get12149(shape_path_519,shape_i_533);let shape_x_536:f64=$bind12150![0];let shape_y_538:f64=$bind12150![1];const $bind12152:Array<f64>|null=$get12151(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind12152![0];let shape_py_543:f64=$bind12152![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object12153(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from12158(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array12160((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get12161(support_R_707,(f64(support_n_709) - f64(2.0))):$get12162(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical12163=(support_r_739 <= f64(0.0)),$logical12163?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array12164((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get12165(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get12166(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get12167(support_R_750,(f64(support_n_752) - f64(3.0))):$get12168(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2734=$object12169()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array12170((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish12171=support_opts_786.v_a,(isNaN($nullish12171)?1.0:$nullish12171));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish12172=support_opts_786.v_glint,(isNaN($nullish12172)?-(1.0):$nullish12172));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical12176=($logical12174=($logical12173=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical12173?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical12174?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical12176?true:(($logical12175=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical12175?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get12177(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical12178=(support_glint_805 >= f64(0.0)),$logical12178?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get12179(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical12181=($logical12180=(support_u_816 >= f64(0.0)),$logical12180?(support_u_816 <= f64(1.0)):false),$logical12181?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_spell_836(shared_str_848:string="",shared_font_849:string="big"):Record8615|null{let shared_F_851:Record3137=$key12182(shared_FONTS_842,shared_font_849);let shared_letters_853:Array<Record8593>=[];
let shared_x_855:f64=0.0;
{const $str12183=shared_str_848;for(let $ch12184:i32=0;$ch12184<$str12183.length;$ch12184++){let shared_ch_857:string=$str12183.charAt($ch12184);{let shared_g_859:Record8670|null=($nullish12188=($nullish12187=$key12185(shared_F_851.v_glyphs,shared_ch_857),($nullish12187==null?$key12186(shared_F_851.v_glyphs,shared_ch_857.toUpperCase()):$nullish12187)),($nullish12188==null?null:$nullish12188));
let shared_w_861:f64=((shared_g_859!=null)?shared_g_859!.v_w:shared_F_851.v_space);
shared_letters_853.push($object12189(shared_ch_857,shared_g_859,shared_x_855,shared_w_861,shared_F_851.v_h));
(shared_x_855 += (f64(shared_w_861) + f64(shared_F_851.v_gap)));}}}
return $object12191(shared_letters_853,Math.max(0.0,(f64(shared_x_855) - f64(shared_F_851.v_gap))),shared_F_851.v_h);
return changetype<Record8615>(0);}
function shared_drawWord_838(shared_p_871:Writer=changetype<Writer>(0),shared_items_872:Array<Record8659|null>=changetype<Array<Record8659|null>>(0),shared_st_873:Record867=changetype<Record867>(0)):void{if(!(truth(shared_items_872.length)))return;
shared_x0_875=Infinity;shared_y0_877=Infinity;shared_x1_879=-(Infinity);shared_y1_881=-(Infinity);
{const $items12192=shared_items_872;for(let $i12193:i32=0;$i12193<$items12192.length;$i12193++){let shared_it_883:Record8659|null=$items12192[$i12193];{let shared_h_885:f64=(f64(shared_it_883!.v_g!.v_rows.length) * f64(shared_it_883!.v_sy));let shared_w_887:f64=(f64(shared_it_883!.v_g!.v_w) * f64(shared_it_883!.v_sx));let shared_sl_889:f64=(f64(Math.abs(($nullish12194=shared_it_883!.v_slant,(isNaN($nullish12194)?0.0:$nullish12194)))) * f64(shared_it_883!.v_g!.v_rows.length));
(shared_x0_875 = Math.min(shared_x0_875,(f64(shared_it_883!.v_x) - f64(shared_sl_889))));
(shared_x1_879 = Math.max(shared_x1_879,(f64((f64(shared_it_883!.v_x) + f64(shared_w_887))) + f64(shared_sl_889))));
(shared_y0_877 = Math.min(shared_y0_877,shared_it_883!.v_y));
(shared_y1_881 = Math.max(shared_y1_881,(f64(shared_it_883!.v_y) + f64(shared_h_885))));}}}
let shared_ow_891:f64=($nullish12195=shared_st_873.v_ow,(isNaN($nullish12195)?1.0:$nullish12195));
(shared_x0_875 = (f64((f64(Math.floor(shared_x0_875)) - f64(1.0))) - f64(shared_ow_891)));
(shared_y0_877 = (f64((f64(Math.floor(shared_y0_877)) - f64(1.0))) - f64(shared_ow_891)));
(shared_x1_879 = (f64((f64(Math.ceil(shared_x1_879)) + f64(2.0))) + f64(shared_ow_891)));
(shared_y1_881 = (f64((f64(Math.ceil(shared_y1_881)) + f64(3.0))) + f64(shared_ow_891)));
shared_W_893=(f64(shared_x1_879) - f64(shared_x0_875));shared_H_895=(f64(shared_y1_881) - f64(shared_y0_877));
if(((f64(shared_W_893) * f64(shared_H_895)) > f64(shared_ids_863.length)))(((shared_ids_863 = new Int16Array(i32((f64((f64(shared_W_893) * f64(shared_H_895))) * f64(2.0)))))) , ((shared_edges_865 = new Uint8Array(i32((f64((f64(shared_W_893) * f64(shared_H_895))) * f64(2.0)))))));
shared_ids_863.fill(i32(0.0));
$array12196((shared_items_872)!,shared_fn900);
let shared_at_945:((a0:f64,a1:f64)=>f64)=shared_fn950;
let shared_F_954:Array<f64>=shared_st_873.v_fill;let shared_nF_956:f64=shared_F_954.length;let shared_shine_958:f64=shared_st_873.v_shine;let shared_glint_960:f64=($nullish12197=shared_st_873.v_glint,(isNaN($nullish12197)?WHITE:$nullish12197));let shared_sy0_962:f64=($nullish12198=shared_st_873.v_shineY,(isNaN($nullish12198)?shared_y0_877:$nullish12198));
{let shared_y_964:f64=shared_y0_877;for(;(shared_y_964 < f64(shared_y1_881));shared_y_964++){let shared_x_966:f64=shared_x0_875;for(;(shared_x_966 < f64(shared_x1_879));shared_x_966++){let shared_id_968:f64=shared_at_945(shared_x_966,shared_y_964);
if(truth(shared_id_968)){let shared_it_970:Record8659|null=$get12199(shared_items_872,(f64(shared_id_968) - f64(1.0)));let shared_v_972:f64=(f64(((f64((f64(shared_y_964) + f64(0.5))) - f64(shared_it_970!.v_y)))) / f64(((f64(shared_it_970!.v_g!.v_rows.length) * f64(shared_it_970!.v_sy)))));
let shared_i_974:f64=Math.min((f64(shared_nF_956) - f64(1.0)),Math.max(0.0,Math.floor((f64(((f64(1.0) - f64(shared_v_972)))) * f64(shared_nF_956)))));
let shared_c_976:f64=$get12200(shared_F_954,shared_i_974);
let shared_e_978:f64=$get12201(shared_edges_865,(f64((f64(((f64(shared_y_964) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_x_966) - f64(shared_x0_875))))));
if(truth(f64(i32(i64(shared_e_978))&i32(i64(1.0)))))(shared_c_976 = ($nullish12203=shared_st_873.v_edge,(isNaN($nullish12203)?$get12202(shared_F_954,(f64(shared_nF_956) - f64(1.0))):$nullish12203)));else if(truth(f64(i32(i64(shared_e_978))&i32(i64(2.0)))))(shared_c_976 = ($nullish12205=shared_st_873.v_under,(isNaN($nullish12205)?$get12204(shared_F_954,0.0):$nullish12205)));else if(($logical12206=f64(i32(i64(shared_e_978))&i32(i64(4.0))),truth($logical12206)?(shared_i_974 < f64((f64(shared_nF_956) - f64(1.0)))):false))(shared_c_976 = $get12207(shared_F_954,(f64(shared_i_974) + f64(1.0))));
if(($logical12208=!isNaN(shared_shine_958),$logical12208?(shared_shine_958 != null):false)){let shared_d_980:f64=Math.abs((f64((f64((f64(shared_x_966) + f64(0.5))) - f64((f64(((f64((f64(shared_y_964) + f64(0.5))) - f64(shared_sy0_962)))) * f64(0.6))))) - f64(shared_shine_958)));
if((shared_d_980 < f64(1.1)))(shared_c_976 = WHITE);else if((shared_d_980 < f64(2.4)))(shared_c_976 = shared_glint_960);}
if(($logical12210=(shared_it_970!.v_flash > f64(0.6)),$logical12210?true:(($logical12209=(shared_it_970!.v_flash > f64(0.25)),$logical12209?(shared_v_972 < f64(0.5)):false))))(shared_c_976 = WHITE);
shared_p_871.dot(shared_x_966,shared_y_964,shared_c_976,($nullish12211=shared_it_970!.v_a,(isNaN($nullish12211)?1.0:$nullish12211)));
continue;}
let shared_n_982:f64=0.0;
{let shared_dy_984:f64=-(shared_ow_891);for(;($logical12212=(shared_dy_984 <= f64(shared_ow_891)),$logical12212?!(truth(shared_n_982)):false);shared_dy_984++){let shared_dx_986:f64=-(shared_ow_891);for(;($logical12213=(shared_dx_986 <= f64(shared_ow_891)),$logical12213?!(truth(shared_n_982)):false);shared_dx_986++)if(($logical12214=(shared_ow_891 < f64(2.0)),$logical12214?true:((f64(Math.abs(shared_dx_986)) + f64(Math.abs(shared_dy_984))) < f64(4.0))))(shared_n_982 = shared_at_945((f64(shared_x_966) + f64(shared_dx_986)),(f64(shared_y_964) + f64(shared_dy_984))));}}
if(truth(shared_n_982)){shared_p_871.dot(shared_x_966,shared_y_964,shared_st_873.v_outline,($nullish12216=$get12215(shared_items_872,(f64(shared_n_982) - f64(1.0)))!.v_a,(isNaN($nullish12216)?1.0:$nullish12216)));
continue;}
let shared_s_988:f64=($logical12218=($logical12217=shared_at_945((f64(shared_x_966) - f64(shared_ow_891)),(f64((f64(shared_y_964) - f64(1.0))) - f64(shared_ow_891))),truth($logical12217)?$logical12217:shared_at_945((f64((f64(shared_x_966) + f64(1.0))) - f64(shared_ow_891)),(f64((f64(shared_y_964) - f64(1.0))) - f64(shared_ow_891)))),truth($logical12218)?$logical12218:shared_at_945((f64(shared_x_966) - f64(shared_ow_891)),(f64(shared_y_964) - f64(shared_ow_891))));
if(truth(($logical12219=shared_s_988,truth($logical12219)?shared_st_873.v_shadow:$logical12219)))shared_p_871.dot(shared_x_966,shared_y_964,shared_st_873.v_shadow,(f64((($nullish12221=$get12220(shared_items_872,(f64(shared_s_988) - f64(1.0)))!.v_a,(isNaN($nullish12221)?1.0:$nullish12221)))) * f64(0.9)));}}}}
function shared_fn900(shared_it_901:Record8659|null=changetype<Record8659>(0),shared_k_902:f64=NaN,$arg2:Array<Record8659|null>=changetype<Array<Record8659|null>>(0)):void{let shared_g_904:Record8670|null=shared_it_901!.v_g;let shared_gh_906:f64=shared_g_904!.v_rows.length;let shared_h_908:f64=(f64(shared_gh_906) * f64(shared_it_901!.v_sy));let shared_bot_910:f64=(f64(shared_it_901!.v_y) + f64(shared_h_908));let shared_sl_912:f64=($nullish12222=shared_it_901!.v_slant,(isNaN($nullish12222)?0.0:$nullish12222));
{let shared_py_914:f64=Math.floor(shared_it_901!.v_y);for(;(shared_py_914 < f64(Math.ceil(shared_bot_910)));shared_py_914++){let shared_gy_916:f64=Math.floor((f64(((f64((f64(shared_py_914) + f64(0.5))) - f64(shared_it_901!.v_y)))) / f64(shared_it_901!.v_sy)));
if(($logical12223=(shared_gy_916 < f64(0.0)),$logical12223?true:(shared_gy_916 >= f64(shared_gh_906))))continue;
let shared_shift_918:f64=round((f64(((f64(((f64((f64(shared_bot_910) - f64(shared_py_914))) - f64(0.5)))) / f64(shared_it_901!.v_sy)))) * f64(shared_sl_912)));
let shared_ry_920:f64=(f64((f64((f64(shared_py_914) + f64(0.5))) - f64(shared_it_901!.v_y))) - f64((f64(shared_gy_916) * f64(shared_it_901!.v_sy))));let shared_row_922:Array<bool>|null=$get12224(shared_g_904!.v_rows,shared_gy_916);
{let shared_px_924:f64=(f64(Math.floor((f64(shared_it_901!.v_x) + f64(shared_shift_918)))) - f64(1.0));for(;(shared_px_924 <= f64(Math.ceil((f64((f64(shared_it_901!.v_x) + f64(shared_shift_918))) + f64((f64(shared_g_904!.v_w) * f64(shared_it_901!.v_sx)))))));shared_px_924++){let shared_fx_926:f64=(f64((f64((f64(shared_px_924) + f64(0.5))) - f64(shared_it_901!.v_x))) - f64(shared_shift_918));shared_gx_928=Math.floor((f64(shared_fx_926) / f64(shared_it_901!.v_sx)));
if(($logical12227=($logical12225=(shared_gx_928 < f64(0.0)),$logical12225?true:(shared_gx_928 >= f64(shared_g_904!.v_w))),$logical12227?true:!($get12226(shared_row_922,shared_gx_928))))continue;
let shared_i_930:f64=(f64((f64(((f64(shared_py_914) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_px_924) - f64(shared_x0_875)))));
if(($logical12228=(shared_i_930 < f64(0.0)),$logical12228?true:(shared_i_930 >= f64((f64(shared_W_893) * f64(shared_H_895))))))continue;
$store12229(shared_ids_863,shared_i_930,(f64(shared_k_902) + f64(1.0)));
let shared_rx_932:f64=(f64(shared_fx_926) - f64((f64(shared_gx_928) * f64(shared_it_901!.v_sx))));let shared_up_934:Array<bool>|null=((shared_gy_916 > f64(0.0))?$get12230(shared_g_904!.v_rows,(f64(shared_gy_916) - f64(1.0))):null);let shared_dn_936:Array<bool>|null=((shared_gy_916 < f64((f64(shared_gh_906) - f64(1.0))))?$get12231(shared_g_904!.v_rows,(f64(shared_gy_916) + f64(1.0))):null);
let shared_open_938:((a0:Array<bool>|null)=>bool)=shared_fn942;
$store12237(shared_edges_865,shared_i_930,f64(i32(i64(f64(i32(i64(((($logical12232=(shared_ry_920 < f64(1.0)),$logical12232?shared_open_938(shared_up_934):false)?1.0:0.0))))|i32(i64(((($logical12233=(shared_ry_920 >= f64((f64(shared_it_901!.v_sy) - f64(1.0)))),$logical12233?shared_open_938(shared_dn_936):false)?2.0:0.0)))))))|i32(i64(((($logical12236=(shared_rx_932 < f64(1.0)),$logical12236?!((($logical12235=(shared_gx_928 > f64(0.0)),$logical12235?$get12234(shared_row_922,(f64(shared_gx_928) - f64(1.0))):false))):false)?4.0:0.0))))));}}}}}
function shared_fn942(shared_r_943:Array<bool>|null=changetype<Array<bool>>(0)):bool{return ($logical12243=!((shared_r_943!=null)),$logical12243?true:(($logical12242=($logical12240=!($get12238(shared_r_943,shared_gx_928)),$logical12240?!($get12239(shared_r_943,(f64(shared_gx_928) - f64(1.0)))):false),$logical12242?!($get12241(shared_r_943,(f64(shared_gx_928) + f64(1.0)))):false)));
return false;}
function shared_fn950(shared_x_951:f64=NaN,shared_y_952:f64=NaN):f64{return ((($logical12246=($logical12245=($logical12244=(shared_x_951 < f64(shared_x0_875)),$logical12244?true:(shared_y_952 < f64(shared_y0_877))),$logical12245?true:(shared_x_951 >= f64(shared_x1_879))),$logical12246?true:(shared_y_952 >= f64(shared_y1_881)))?0.0:$get12247(shared_ids_863,(f64((f64(((f64(shared_y_952) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_x_951) - f64(shared_x0_875))))))));
return NaN;}
function shared_shake_840(shared_t_998:f64=NaN,shared_amp_999:f64=NaN,shared_t0_1000:f64=0.0,shared_len_1001:f64=0.3,shared_seed_1002:f64=1.0,shared_hz_1003:f64=32.0):Array<f64>{if(($logical12248=(shared_t_998 < f64(shared_t0_1000)),$logical12248?true:(shared_t_998 > f64((f64(shared_t0_1000) + f64(shared_len_1001))))))return [0.0,0.0];
let shared_k_1005:f64=(f64(1.0) - f64((f64(((f64(shared_t_998) - f64(shared_t0_1000)))) / f64(shared_len_1001))));
return [round((f64((f64((f64(noise((f64(shared_t_998) * f64(shared_hz_1003)),shared_seed_1002)) * f64(shared_amp_999))) * f64(shared_k_1005))) * f64(1.7))),round((f64((f64((f64(noise((f64(shared_t_998) * f64(shared_hz_1003)),(f64(shared_seed_1002) + f64(7.0)))) * f64(shared_amp_999))) * f64(shared_k_1005))) * f64(1.3)))];
return changetype<Array<f64>>(0);}
function scene_timer_1007(scene_p_1025:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_x_1027:f64=NaN,scene_y_1028:f64=NaN,$arg4:f64=NaN,$arg5:bool=false,scene_t_1031:f64=NaN):f64{scene_C_1026=$arg1;scene_f_1029=$arg4;scene_flash_1030=$arg5;scene_p_1025.ringColor(scene_x_1027,scene_y_1028,(f64(scene_R_1013) + f64(4.0)),8.0,scene_fn1035);
{let scene_j_1038:f64=0.0;for(;(scene_j_1038 < f64(40.0));scene_j_1038++){let scene_an_1040:f64=(f64((f64(((f64(scene_j_1038) / f64(40.0)))) * f64(TAU))) + f64((f64(scene_t_1031) * f64(0.6))));
scene_p_1025.dot((f64(scene_x_1027) + f64((f64(cos(scene_an_1040)) * f64(((f64(scene_R_1013) - f64(6.0))))))),(f64(scene_y_1028) + f64((f64(sin(scene_an_1040)) * f64(((f64(scene_R_1013) - f64(6.0))))))),(truth((f64(scene_j_1038) % f64(5.0)))?$get12249(scene_C_1026,2.0):$get12250(scene_C_1026,4.0)),1.0);}}
let scene_head_1042:f64=(f64(scene_TOP_1015) + f64((f64(TAU) * f64(((f64(1.0) - f64(scene_f_1029)))))));
{let scene_i_1044:f64=0.0;for(;(scene_i_1044 < f64(12.0));scene_i_1044++){let scene_an_1046:f64=(f64(scene_TOP_1015) + f64((f64(((f64(scene_i_1044) * f64(TAU)))) / f64(12.0))));let scene_lit_1048:bool=($logical12251=(scene_an_1046 >= f64((f64(scene_head_1042) - f64(0.000001)))),$logical12251?true:(scene_f_1029 >= f64(0.999)));let scene_near_1050:bool=($logical12252=(Math.abs((f64(scene_an_1046) - f64(scene_head_1042))) < f64(0.2)),$logical12252?(scene_f_1029 < f64(0.999)):false);
let scene_ca_1052:f64=cos(scene_an_1046);let scene_sa_1054:f64=sin(scene_an_1046);
scene_p_1025.line((f64(scene_x_1027) + f64((f64(scene_ca_1052) * f64(((f64(scene_R_1013) + f64(6.0))))))),(f64(scene_y_1028) + f64((f64(scene_sa_1054) * f64(((f64(scene_R_1013) + f64(6.0))))))),(f64(scene_x_1027) + f64((f64(scene_ca_1052) * f64(((f64(scene_R_1013) + f64(8.0))))))),(f64(scene_y_1028) + f64((f64(scene_sa_1054) * f64(((f64(scene_R_1013) + f64(8.0))))))),(($logical12253=scene_flash_1030,$logical12253?true:scene_near_1050)?WHITE:(scene_lit_1048?$get12254(scene_C_1026,5.0):$get12255(scene_C_1026,2.0))));}}
if((scene_f_1029 <= f64(0.002)))return scene_head_1042;
scene_p_1025.arcColor(scene_x_1027,scene_y_1028,(f64(scene_R_1013) + f64(2.0)),5.0,scene_head_1042,(f64(scene_TOP_1015) + f64(TAU)),scene_fn1059);
{let scene_an_1065:f64=(f64(scene_head_1042) + f64(0.25));for(;(scene_an_1065 < f64((f64(scene_TOP_1015) + f64(TAU))));(scene_an_1065 += 0.55))scene_p_1025.glow((f64(scene_x_1027) + f64((f64(cos(scene_an_1065)) * f64(((f64(scene_R_1013) - f64(0.5))))))),(f64(scene_y_1028) + f64((f64(sin(scene_an_1065)) * f64(((f64(scene_R_1013) - f64(0.5))))))),9.0,$get12256(scene_C_1026,4.0),0.12);}
let scene_hx_1067:f64=(f64(scene_x_1027) + f64((f64(cos(scene_head_1042)) * f64(((f64(scene_R_1013) - f64(0.5)))))));let scene_hy_1069:f64=(f64(scene_y_1028) + f64((f64(sin(scene_head_1042)) * f64(((f64(scene_R_1013) - f64(0.5)))))));
scene_p_1025.glow(scene_hx_1067,scene_hy_1069,14.0,$get12257(scene_C_1026,5.0),0.5);
if(!(scene_flash_1030))sparkle(scene_p_1025,scene_hx_1067,scene_hy_1069,(f64(2.0) + f64((f64(1.5) * f64(((f64(0.5) + f64((f64(0.5) * f64(sin((f64(scene_t_1031) * f64(40.0)))))))))))),$get12258(scene_C_1026,6.0),$get12259(scene_C_1026,5.0),0.4);
return scene_head_1042;
return NaN;}
function scene_fn1035(scene_v_1036:f64=NaN,$arg1:f64=NaN):f64{return ((($logical12260=(scene_v_1036 < f64(0.13)),$logical12260?true:(scene_v_1036 > f64(0.87)))?$get12261(scene_C_1026,0.0):$get12262(scene_C_1026,1.0)));
return NaN;}
function scene_fn1059(scene_u_1060:f64=NaN,scene_v_1061:f64=NaN):f64{let scene_d_1063:f64=(f64((f64(scene_u_1060) * f64(TAU))) * f64(scene_f_1029));
if(($logical12263=scene_flash_1030,$logical12263?true:(scene_d_1063 < f64(0.1))))return WHITE;
if((scene_d_1063 < f64(0.32)))return ((scene_v_1061 > f64(0.5))?WHITE:$get12264(scene_C_1026,6.0));
return ((scene_v_1061 > f64(0.75))?$get12265(scene_C_1026,6.0):((scene_v_1061 > f64(0.4))?$get12266(scene_C_1026,5.0):((scene_v_1061 > f64(0.15))?$get12267(scene_C_1026,4.0):$get12268(scene_C_1026,3.0))));
return NaN;}
function scene_create_1009($arg0:Record1321=changetype<Record1321>(0)):Record10214{scene_o_1074=$arg0;scene_C_1076=fit(scene_o_1074.v_palette,8.0);scene_G_1078=fit(scene_o_1074.v_go,8.0);scene_Rg_1080=new Rng(scene_o_1074.v_seed);scene_n_1082=clamp(round(scene_o_1074.v_from),1.0,3.0);
scene_ps_1084=new Particles(scene_Rg_1080,null,[$get12274(scene_C_1076,7.0),$get12275(scene_C_1076,6.0),$get12276(scene_C_1076,5.0),$get12277(scene_C_1076,3.0)],0);scene_gs_1086=new Particles(scene_Rg_1080,null,[$get12283(scene_G_1078,7.0),$get12284(scene_G_1078,6.0),$get12285(scene_G_1078,5.0),$get12286(scene_G_1078,3.0)],0);
scene_lights_1088=new Lights();scene_GO_1090=(f64(scene_n_1082) * f64(scene_STEP_1011));scene_OUT_1092=(f64(scene_GO_1090) + f64(0.78));scene_end_1094=(f64(3.1) - f64(0.05));
scene_digits_1096=$from12289(scene_n_1082,scene_fn1101);scene_word_1105=shared_spell_836(scene_o_1074.v_word);
scene_rays_1107=$from12292(18.0,scene_fn1112);
scene_sizeAt_1116=scene_fn1122;
scene_reach_1127=scene_fn1132;
scene_t_1136=0.0;scene_beat_1138=-(1.0);scene_went_1140=false;scene_popped_1142=false;
return $object12293(scene_fn1146,scene_fn1200);
return changetype<Record10214>(0);}
function scene_fn1101(scene___1102:f64=NaN,scene_i_1103:f64=NaN):Record8615|null{return shared_spell_836(jsString((f64(scene_n_1082) - f64(scene_i_1103))));
return changetype<Record8615>(0);}
function scene_fn1112(scene___1113:f64=NaN,scene_i_1114:f64=NaN):Record10127{return ($object12294((f64((f64(((f64(scene_i_1114) / f64(18.0)))) * f64(TAU))) + f64(scene_Rg_1080.range(-(0.06),0.06))),(truth((f64(scene_i_1114) % f64(2.0)))?scene_Rg_1080.range(10.0,16.0):scene_Rg_1080.range(22.0,30.0))));
return changetype<Record10127>(0);}
function scene_fn1122(scene_u_1123:f64=NaN,scene_base_1124:f64=NaN,scene_big_1125:f64=NaN):f64{return (f64(scene_base_1124) + f64((f64((f64(scene_big_1125) * f64(exp((f64(-(scene_u_1123)) * f64(26.0)))))) * f64(cos((f64(scene_u_1123) * f64(38.0)))))));
return NaN;}
function scene_fn1132(scene_v_1133:f64=NaN,scene_d_1134:f64=NaN):f64{return (((scene_v_1133 <= f64((f64(scene_d_1134) * f64(2.2))))?9.0:(f64(-(Math.log((f64(1.0) - f64((f64(((f64(scene_d_1134) * f64(2.2)))) / f64(scene_v_1133))))))) / f64(2.2))));
return NaN;}
function scene_fn1146(scene_dt_1147:f64=NaN):void{(scene_t_1136 += scene_dt_1147);
let scene_i_1149:f64=Math.floor((f64(scene_t_1136) / f64(scene_STEP_1011)));
if(($logical12295=(scene_t_1136 < f64(scene_GO_1090)),$logical12295?(scene_i_1149 != scene_beat_1138):false)){(scene_beat_1138 = scene_i_1149);
scene_lights_1088.add(0.0,0.0,54.0,$get12296(scene_C_1076,5.0),0.6,0.35);
{let scene_j_1151:f64=0.0;for(;(scene_j_1151 < f64(14.0));scene_j_1151++){let scene_an_1153:f64=(f64((f64(((f64(scene_j_1151) / f64(14.0)))) * f64(TAU))) + f64(scene_Rg_1080.range(-(0.1),0.1)));let scene_sp_1155:f64=scene_Rg_1080.range(90.0,200.0);
scene_ps_1084.spawn(0.0,(f64(cos(scene_an_1153)) * f64(((f64(scene_R_1013) + f64(2.0))))),(f64(sin(scene_an_1153)) * f64(((f64(scene_R_1013) + f64(2.0))))),(f64(cos(scene_an_1153)) * f64(scene_sp_1155)),(f64(sin(scene_an_1153)) * f64(scene_sp_1155)),Math.min(scene_Rg_1080.range(0.12,0.3),scene_reach_1127(scene_sp_1155,26.0)));}}}
if((scene_t_1136 < f64(scene_GO_1090))){let scene_k_1157:f64=(f64(((f64(scene_t_1136) % f64(scene_STEP_1011)))) / f64(scene_STEP_1011));let scene_f_1159:f64=(f64(1.0) - f64(numbers_seg_397(scene_k_1157,0.06,0.97)));let scene_head_1161:f64=(f64(scene_TOP_1015) + f64((f64(TAU) * f64(((f64(1.0) - f64(scene_f_1159)))))));
if(($logical12298=($logical12297=(scene_f_1159 > f64(0.01)),$logical12297?(scene_f_1159 < f64(0.99)):false),$logical12298?scene_Rg_1080.chance(0.7):false)){let scene_hx_1163:f64=(f64(cos(scene_head_1161)) * f64(scene_R_1013));let scene_hy_1165:f64=(f64(sin(scene_head_1161)) * f64(scene_R_1013));let scene_tx_1167:f64=-(sin(scene_head_1161));let scene_ty_1169:f64=cos(scene_head_1161);let scene_out_1171:f64=scene_Rg_1080.range(-(0.4),1.0);let scene_sp_1173:f64=scene_Rg_1080.range(60.0,150.0);
scene_ps_1084.spawn(0.0,scene_hx_1163,scene_hy_1165,(f64(((f64((f64(-(scene_tx_1167)) * f64(0.8))) + f64((f64(cos(scene_head_1161)) * f64(scene_out_1171)))))) * f64(scene_sp_1173)),(f64((f64(((f64((f64(-(scene_ty_1169)) * f64(0.8))) + f64((f64(sin(scene_head_1161)) * f64(scene_out_1171)))))) * f64(scene_sp_1173))) - f64(20.0)),scene_Rg_1080.range(0.12,0.28));
if(scene_Rg_1080.chance(0.15))scene_ps_1084.spawn(7.0,scene_hx_1163,scene_hy_1165,(f64(cos(scene_head_1161)) * f64(scene_Rg_1080.range(5.0,20.0))),(f64(sin(scene_head_1161)) * f64(scene_Rg_1080.range(5.0,20.0))),scene_Rg_1080.range(0.4,0.8),$get12299(scene_C_1076,5.0),1.0);}}
if(($logical12300=!(scene_went_1140),$logical12300?(scene_t_1136 >= f64(scene_GO_1090)):false)){(scene_went_1140 = true);
scene_lights_1088.add(0.0,0.0,70.0,WHITE,0.9,0.18);
scene_lights_1088.add(0.0,0.0,64.0,$get12301(scene_G_1078,5.0),0.7,0.8);
{let scene_j_1175:f64=0.0;for(;(scene_j_1175 < f64(36.0));scene_j_1175++){let scene_an_1177:f64=scene_Rg_1080.range(0.0,TAU);let scene_sp_1179:f64=scene_Rg_1080.range(120.0,300.0);
scene_gs_1086.spawn(0.0,(f64(cos(scene_an_1177)) * f64(scene_R_1013)),(f64(sin(scene_an_1177)) * f64(scene_R_1013)),(f64(cos(scene_an_1177)) * f64(scene_sp_1179)),(f64((f64(sin(scene_an_1177)) * f64(scene_sp_1179))) - f64(40.0)),Math.min(scene_Rg_1080.range(0.18,0.36),scene_reach_1127(scene_sp_1179,24.0)));}}
{let scene_j_1181:f64=0.0;for(;(scene_j_1181 < f64(18.0));scene_j_1181++){let scene_an_1183:f64=scene_Rg_1080.range(0.0,TAU);let scene_sp_1185:f64=scene_Rg_1080.range(30.0,80.0);let scene_r_1187:f64=scene_Rg_1080.range(10.0,28.0);
scene_gs_1086.spawn(6.0,(f64(cos(scene_an_1183)) * f64(scene_r_1187)),(f64(sin(scene_an_1183)) * f64(scene_r_1187)),(f64(cos(scene_an_1183)) * f64(scene_sp_1185)),(f64((f64(sin(scene_an_1183)) * f64(scene_sp_1185))) - f64(10.0)),scene_Rg_1080.range(0.5,1.0),[$get12305(scene_G_1078,7.0),$get12306(scene_G_1078,6.0),$get12307(scene_G_1078,5.0)][i32(Math.floor(scene_Rg_1080.next()*[$get12308(scene_G_1078,7.0),$get12309(scene_G_1078,6.0),$get12310(scene_G_1078,5.0)].length))],(scene_Rg_1080.chance(0.4)?scene_Rg_1080.range(1.5,2.5):0.6));}}}
if(($logical12312=($logical12311=(scene_t_1136 > f64((f64(scene_GO_1090) + f64(0.2)))),$logical12311?(scene_t_1136 < f64((f64(scene_OUT_1092) - f64(0.1)))):false),$logical12312?scene_Rg_1080.chance(0.12):false)){let scene_an_1189:f64=scene_Rg_1080.range(0.0,TAU);let scene_r_1191:f64=scene_Rg_1080.range(30.0,46.0);
scene_gs_1086.spawn(6.0,(f64(cos(scene_an_1189)) * f64(scene_r_1191)),(f64((f64(sin(scene_an_1189)) * f64(scene_r_1191))) * f64(0.8)),0.0,-(scene_Rg_1080.range(4.0,12.0)),scene_Rg_1080.range(0.3,0.6),[$get12315(scene_G_1078,7.0),$get12316(scene_G_1078,6.0)][i32(Math.floor(scene_Rg_1080.next()*[$get12317(scene_G_1078,7.0),$get12318(scene_G_1078,6.0)].length))],(scene_Rg_1080.chance(0.3)?1.6:0.6));}
if(($logical12319=!(scene_popped_1142),$logical12319?(scene_t_1136 >= f64((f64(scene_OUT_1092) + f64(0.05)))):false)){(scene_popped_1142 = true);
scene_lights_1088.add(0.0,0.0,40.0,$get12320(scene_G_1078,6.0),0.6,0.25);
{let scene_j_1193:f64=0.0;for(;(scene_j_1193 < f64(14.0));scene_j_1193++){let scene_an_1195:f64=(f64((f64(((f64(scene_j_1193) / f64(14.0)))) * f64(TAU))) + f64(scene_Rg_1080.range(-(0.15),0.15)));let scene_sp_1197:f64=scene_Rg_1080.range(60.0,130.0);
scene_gs_1086.spawn(6.0,(f64(cos(scene_an_1195)) * f64(12.0)),(f64(sin(scene_an_1195)) * f64(8.0)),(f64(cos(scene_an_1195)) * f64(scene_sp_1197)),(f64((f64((f64(sin(scene_an_1195)) * f64(scene_sp_1197))) * f64(0.8))) - f64(10.0)),Math.min(scene_Rg_1080.range(0.3,0.45),(f64(scene_end_1094) - f64(scene_t_1136))),[$get12324(scene_G_1078,7.0),$get12325(scene_G_1078,6.0),$get12326(scene_G_1078,5.0)][i32(Math.floor(scene_Rg_1080.next()*[$get12327(scene_G_1078,7.0),$get12328(scene_G_1078,6.0),$get12329(scene_G_1078,5.0)].length))],(truth((f64(scene_j_1193) % f64(3.0)))?0.6:scene_Rg_1080.range(1.3,2.0)));}}}
scene_ps_1084.update(scene_dt_1147);
scene_gs_1086.update(scene_dt_1147);
scene_lights_1088.update(scene_dt_1147);}
function scene_fn1200(scene_p_1201:Writer=changetype<Writer>(0)):void{if((scene_t_1136 < f64(scene_GO_1090))){let scene_i_1203:f64=Math.floor((f64(scene_t_1136) / f64(scene_STEP_1011)));scene_u_1205=(f64(scene_t_1136) - f64((f64(scene_i_1203) * f64(scene_STEP_1011))));let scene_k_1207:f64=(f64(scene_u_1205) / f64(scene_STEP_1011));
const $bind12330:Array<f64>=shared_shake_840(scene_t_1136,3.0,(f64(scene_i_1203) * f64(scene_STEP_1011)),0.22,(f64(scene_o_1074.v_seed) + f64(scene_i_1203)));scene_sx_1210=$bind12330[0];scene_sy_1212=$bind12330[1];
let scene_f_1214:f64=(f64(1.0) - f64(numbers_seg_397(scene_k_1207,0.06,0.97)));scene_flash_1216=(scene_u_1205 < f64(0.07));
let scene_rk_1218:f64=(f64(scene_u_1205) / f64(0.3));
if((scene_rk_1218 < f64(1.0)))scene_p_1201.ring(scene_sx_1210,scene_sy_1212,(f64((f64(scene_R_1013) + f64(6.0))) + f64((f64(22.0) * f64(ease_outCubic(scene_rk_1218))))),(f64((f64(1.5) * f64(((f64(1.0) - f64(scene_rk_1218)))))) + f64(1.0)),((scene_rk_1218 < f64(0.3))?WHITE:$get12331(scene_C_1076,5.0)),(f64(1.3) * f64(((f64(1.0) - f64(scene_rk_1218))))));
scene_timer_1007(scene_p_1201,scene_C_1076,scene_sx_1210,scene_sy_1212,scene_f_1214,scene_flash_1216,scene_t_1136);
if((scene_u_1205 < f64(0.035)))scene_p_1201.circle(scene_sx_1210,scene_sy_1212,(f64(scene_R_1013) - f64(3.0)),WHITE);else if((scene_u_1205 < f64(0.07)))scene_p_1201.ring(scene_sx_1210,scene_sy_1212,(f64(scene_R_1013) - f64(3.0)),3.0,$get12332(scene_C_1076,6.0));
scene_s_1220=scene_sizeAt_1116(scene_u_1205,5.0,2.0);let scene_d_1222:Record8615|null=$get12333(scene_digits_1096,scene_i_1203);let scene_W_1224:f64=(f64(scene_d_1222!.v_w) * f64(scene_s_1220));let scene_H_1226:f64=(f64(7.0) * f64(scene_s_1220));scene_x0_1228=(f64(scene_sx_1210) - f64((f64(scene_W_1224) / f64(2.0))));scene_y0_1230=(f64(scene_sy_1212) - f64((f64(scene_H_1226) / f64(2.0))));
let scene_items_1232:Array<Record8659|null>=$array12335(($array12336((scene_d_1222!.v_letters)!,scene_fn1236))!,scene_fn1241);
shared_drawWord_838(scene_p_1201,scene_items_1232,$object12337([$get12338(scene_C_1076,4.0),$get12339(scene_C_1076,5.0),$get12340(scene_C_1076,6.0),$get12341(scene_C_1076,7.0)],WHITE,$get12342(scene_C_1076,3.0),$get12343(scene_C_1076,0.0),2.0,scale($get12344(scene_C_1076,0.0),0.5)));
scene_p_1201.glow(scene_sx_1210,scene_sy_1212,30.0,$get12345(scene_C_1076,4.0),(f64(0.22) + f64((((scene_u_1205 < f64(0.12))?(f64(0.6) * f64(((f64(1.0) - f64((f64(scene_u_1205) / f64(0.12))))))):0.0)))));
scene_p_1201.glow(scene_sx_1210,scene_sy_1212,(f64(scene_R_1013) + f64(8.0)),$get12346(scene_C_1076,3.0),(f64((f64(0.2) * f64(((f64(1.0) - f64(scene_k_1207)))))) + f64(0.08)));}else {let scene_u_1244:f64=(f64(scene_t_1136) - f64(scene_GO_1090));const $bind12347:Array<f64>=shared_shake_840(scene_t_1136,4.0,scene_GO_1090,0.3,(f64(scene_o_1074.v_seed) + f64(9.0)));scene_sx_1247=$bind12347[0];scene_sy_1249=$bind12347[1];
scene_bk_1251=(f64(scene_u_1244) / f64(0.4));
if((scene_bk_1251 < f64(1.0))){let scene_r_1253:f64=(f64((f64(scene_R_1013) + f64(4.0))) + f64((f64(30.0) * f64(ease_outCubic(scene_bk_1251)))));let scene_w_1255:f64=Math.max(1.0,(f64(7.0) * f64(((f64(1.0) - f64(scene_bk_1251))))));
scene_p_1201.ringColor(0.0,0.0,scene_r_1253,scene_w_1255,scene_fn1259,(f64(1.4) * f64(((f64(1.0) - f64(scene_bk_1251))))));
scene_p_1201.glowRing(0.0,0.0,(f64(scene_r_1253) - f64((f64(scene_w_1255) / f64(2.0)))),8.0,$get12348(scene_G_1078,5.0),(f64(0.5) * f64(((f64(1.0) - f64(scene_bk_1251))))));}
let scene_ik_1262:f64=(f64(((f64(scene_u_1244) - f64(0.05)))) / f64(0.3));
if(($logical12349=(scene_ik_1262 > f64(0.0)),$logical12349?(scene_ik_1262 < f64(1.0)):false))scene_p_1201.ring(0.0,0.0,(f64(scene_R_1013) + f64((f64(22.0) * f64(ease_outCubic(scene_ik_1262))))),1.0,$get12350(scene_G_1078,5.0),(f64(1.2) * f64(((f64(1.0) - f64(scene_ik_1262))))));
let scene_rk_1264:f64=(f64(ease_outExpo(clamp((f64(scene_u_1244) / f64(0.18))))) * f64(((f64(1.0) - f64(ease_inQuad(numbers_seg_397(scene_t_1136,(f64(scene_OUT_1092) - f64(0.25)),(f64(scene_OUT_1092) + f64(0.05)))))))));
{const $items12351=scene_rays_1107;for(let $i12352:i32=0;$i12352<$items12351.length;$i12352++){let scene_ry_1266:Record10127=$items12351[$i12352];{if((scene_rk_1264 <= f64(0.02)))break;
let scene_an_1268:f64=(f64(scene_ry_1266.v_a) + f64((f64(scene_u_1244) * f64(0.35))));let scene_ca_1270:f64=cos(scene_an_1268);let scene_sa_1272:f64=sin(scene_an_1268);let scene_r0_1274:f64=(f64((f64(1.0) / f64(Math.sqrt((f64(pow(((f64(scene_ca_1270) / f64(40.0))),2.0)) + f64(pow(((f64(scene_sa_1272) / f64(23.0))),2.0))))))) + f64((f64(3.0) * f64(scene_rk_1264))));let scene_r1_1276:f64=(f64(scene_r0_1274) + f64((f64((f64(scene_ry_1266.v_L) * f64(0.7))) * f64(scene_rk_1264))));
scene_p_1201.lineBoth((f64(scene_ca_1270) * f64(scene_r0_1274)),(f64(scene_sa_1272) * f64(scene_r0_1274)),(f64(scene_ca_1270) * f64(scene_r1_1276)),(f64(scene_sa_1272) * f64(scene_r1_1276)),scene_fn1280,scene_fn1285);}}}
let scene_pu_1288:f64=(f64(((f64(scene_t_1136) - f64(scene_OUT_1092)))) / f64(0.06));
if((scene_pu_1288 < f64(1.0))){scene_s_1290=scene_sizeAt_1116(scene_u_1244,5.0,3.5);scene_flash_1292=((scene_u_1244 < f64(0.035))?1.0:((scene_u_1244 < f64(0.07))?0.4:0.0));
let scene_throb_1294:f64=(f64(Math.max(0.0,sin((f64(((f64(scene_u_1244) - f64(0.25)))) * f64(9.0))))) * f64(smooth(0.25,0.35,scene_u_1244)));
if((scene_pu_1288 > f64(0.0)))(((scene_s_1290 = (f64(5.0) * f64(((f64(1.0) + f64((f64(0.25) * f64(scene_pu_1288))))))))) , ((scene_flash_1292 = 1.0)));
let scene_W_1296:f64=(f64(scene_word_1105!.v_w) * f64(scene_s_1290));let scene_H_1298:f64=(f64(7.0) * f64(scene_s_1290));scene_x0_1300=(f64(scene_sx_1247) - f64((f64(scene_W_1296) / f64(2.0))));scene_y0_1302=(f64(scene_sy_1249) - f64((f64(scene_H_1298) / f64(2.0))));
let scene_items_1304:Array<Record8659|null>=$array12354(($array12355((scene_word_1105!.v_letters)!,scene_fn1308))!,scene_fn1313);
let scene_sh_1316:f64=numbers_seg_397(scene_u_1244,0.32,0.56);let scene_shine_1318:f64=(($logical12356=(scene_sh_1316 > f64(0.0)),$logical12356?(scene_sh_1316 < f64(1.0)):false)?(f64((f64(scene_x0_1300) - f64(8.0))) + f64((f64(((f64(scene_W_1296) + f64(22.0)))) * f64(ease_inOutSine(scene_sh_1316))))):0.0);
shared_drawWord_838(scene_p_1201,scene_items_1304,$object12357([$get12358(scene_G_1078,4.0),$get12359(scene_G_1078,5.0),$get12360(scene_G_1078,6.0),$get12361(scene_G_1078,7.0)],WHITE,$get12362(scene_G_1078,3.0),$get12363(scene_G_1078,0.0),2.0,scale($get12364(scene_G_1078,0.0),0.5),scene_shine_1318,scene_y0_1302,$get12365(scene_G_1078,6.0)));
scene_p_1201.glow(scene_sx_1247,scene_sy_1249,46.0,$get12366(scene_G_1078,5.0),(f64((f64(0.25) + f64((f64(0.15) * f64(scene_throb_1294))))) + f64((((scene_u_1244 < f64(0.12))?(f64(0.7) * f64(((f64(1.0) - f64((f64(scene_u_1244) / f64(0.12))))))):0.0)))));}else {let scene_k_1320:f64=(f64(((f64((f64(scene_t_1136) - f64(scene_OUT_1092))) - f64(0.06)))) / f64(0.22));
if(($logical12367=(scene_k_1320 > f64(0.0)),$logical12367?(scene_k_1320 < f64(1.0)):false))scene_p_1201.ring(0.0,0.0,(f64(8.0) + f64((f64(26.0) * f64(ease_outCubic(scene_k_1320))))),1.0,((scene_k_1320 < f64(0.4))?WHITE:$get12368(scene_G_1078,6.0)),(f64(1.3) * f64(((f64(1.0) - f64(scene_k_1320))))));}}
scene_ps_1084.draw();
scene_gs_1086.draw();
scene_lights_1088.draw();}
function scene_fn1236(scene_L_1237:Record8593=changetype<Record8593>(0),$arg1:f64=NaN,$arg2:Array<Record8593>=changetype<Array<Record8593>>(0)):Record8670|null{return scene_L_1237.v_g;
return changetype<Record8670>(0);}
function scene_fn1241(scene_L_1242:Record8593=changetype<Record8593>(0),$arg1:f64=NaN,$arg2:Array<Record8593>=changetype<Array<Record8593>>(0)):Record8659|null{return ($object12369(scene_L_1242.v_g,(f64(scene_x0_1228) + f64((f64(scene_L_1242.v_x) * f64(scene_s_1220)))),scene_y0_1230,scene_s_1220,scene_s_1220,((scene_u_1205 < f64(0.035))?1.0:((scene_u_1205 < f64(0.07))?0.4:0.0))));
return changetype<Record8659>(0);}
function scene_fn1259(scene_v_1260:f64=NaN,$arg1:f64=NaN):f64{return ((($logical12370=(scene_bk_1251 < f64(0.2)),$logical12370?true:(scene_v_1260 > f64(0.6)))?WHITE:$get12371(scene_G_1078,6.0)));
return NaN;}
function scene_fn1280(scene_q_1281:f64=NaN):f64{return (((scene_q_1281 < f64(0.3))?WHITE:((scene_q_1281 < f64(0.65))?$get12372(scene_G_1078,6.0):$get12373(scene_G_1078,5.0))));
return NaN;}
function scene_fn1285(scene_q_1286:f64=NaN):f64{return (((scene_q_1286 < f64(0.6))?1.3:(f64(((f64(1.3) * f64(((f64(1.0) - f64(scene_q_1286))))))) / f64(0.4))));
return NaN;}
function scene_fn1308(scene_L_1309:Record8593=changetype<Record8593>(0),$arg1:f64=NaN,$arg2:Array<Record8593>=changetype<Array<Record8593>>(0)):Record8670|null{return scene_L_1309.v_g;
return changetype<Record8670>(0);}
function scene_fn1313(scene_L_1314:Record8593=changetype<Record8593>(0),$arg1:f64=NaN,$arg2:Array<Record8593>=changetype<Array<Record8593>>(0)):Record8659|null{return ($object12374(scene_L_1314.v_g,(f64(scene_x0_1300) + f64((f64(scene_L_1314.v_x) * f64(scene_s_1290)))),scene_y0_1302,scene_s_1290,scene_s_1290,1.0,scene_flash_1292));
return changetype<Record8659>(0);}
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
let support_PF_615:Record1891=$object12375(1.0,2.0,4.0);
let support_B_617:Record1903=$object12376(0.0,1.0,2.0);
let shared_FONTS_842:Record3134=$object12377($object12378(5.0,2.0,1.0,$object12379($object12380(3.0,[[true,true,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object12381(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12382(3.0,[[true,true,false],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object12383(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,true],[true,true,false]]),$object12384(3.0,[[true,false,true],[true,false,true],[true,true,true],[false,false,true],[false,false,true]]),$object12385(3.0,[[true,true,true],[true,false,false],[true,true,false],[false,false,true],[true,true,false]]),$object12386(3.0,[[false,true,true],[true,false,false],[true,true,true],[true,false,true],[true,true,true]]),$object12387(3.0,[[true,true,true],[false,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object12388(3.0,[[true,true,true],[true,false,true],[true,true,true],[true,false,true],[true,true,true]]),$object12389(3.0,[[true,true,true],[true,false,true],[true,true,true],[false,false,true],[true,true,false]]),$object12390(3.0,[[false,true,false],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object12391(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,true,false]]),$object12392(3.0,[[false,true,true],[true,false,false],[true,false,false],[true,false,false],[false,true,true]]),$object12393(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,true,false]]),$object12394(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,true,true]]),$object12395(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,false,false]]),$object12396(3.0,[[false,true,true],[true,false,false],[true,false,true],[true,false,true],[false,true,true]]),$object12397(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object12398(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12399(3.0,[[false,false,true],[false,false,true],[false,false,true],[true,false,true],[false,true,false]]),$object12400(3.0,[[true,false,true],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object12401(3.0,[[true,false,false],[true,false,false],[true,false,false],[true,false,false],[true,true,true]]),$object12402(3.0,[[true,false,true],[true,true,true],[true,true,true],[true,false,true],[true,false,true]]),$object12403(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,false,true]]),$object12404(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object12405(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,false],[true,false,false]]),$object12406(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,true,false],[false,true,true]]),$object12407(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object12408(3.0,[[false,true,true],[true,false,false],[false,true,false],[false,false,true],[true,true,false]]),$object12409(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false]]),$object12410(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object12411(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object12412(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,true,true],[true,false,true]]),$object12413(3.0,[[true,false,true],[true,false,true],[false,true,false],[true,false,true],[true,false,true]]),$object12414(3.0,[[true,false,true],[true,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object12415(3.0,[[true,true,true],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object12416(3.0,[[false,false,false],[false,true,false],[true,true,true],[false,true,false],[false,false,false]]),$object12417(3.0,[[false,false,false],[false,false,false],[true,true,true],[false,false,false],[false,false,false]]),$object12418(1.0,[[true],[true],[true],[false],[true]]),$object12419(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,false],[false,true,false]]),$object12420(1.0,[[false],[false],[false],[false],[true]]),$object12421(2.0,[[false,false],[false,false],[false,false],[false,true],[true,false]]),$object12422(1.0,[[false],[true],[false],[true],[false]]),$object12423(3.0,[[false,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,false]]),$object12424(3.0,[[true,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,true]]),$object12425(3.0,[[false,false,false],[true,false,true],[false,true,false],[true,false,true],[false,false,false]]),$object12426(3.0,[[true,false,true],[false,true,false],[true,false,true],[false,false,false],[false,false,false]]),$object12427(1.0,[[true],[true],[false],[false],[false]]),$object12428(2.0,[[false,true],[true,false],[true,false],[true,false],[false,true]]),$object12429(2.0,[[true,false],[false,true],[false,true],[false,true],[true,false]]),$object12430(3.0,[[false,false,true],[false,true,false],[true,false,false],[false,true,false],[false,false,true]]),$object12431(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,true,false],[true,false,false]]),$object12432(3.0,[[false,false,false],[true,true,true],[false,false,false],[true,true,true],[false,false,false]]),$object12433(3.0,[[false,false,false],[false,false,false],[false,false,false],[false,false,false],[true,true,true]]),$object12434(3.0,[[true,false,true],[true,true,true],[true,false,true],[true,true,true],[true,false,true]]))),$object12435(7.0,3.0,1.0,$object12436($object12437(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,true,true],[true,false,true,false,true],[true,true,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12438(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12439(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,true,true,true,true]]),$object12440(5.0,[[true,true,true,true,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,true,false],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12441(5.0,[[false,false,false,true,false],[false,false,true,true,false],[false,true,false,true,false],[true,false,false,true,false],[true,true,true,true,true],[false,false,false,true,false],[false,false,false,true,false]]),$object12442(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12443(5.0,[[false,false,true,true,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12444(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[false,true,false,false,false],[false,true,false,false,false]]),$object12445(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12446(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,true,true,false,false]]),$object12447(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12448(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object12449(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,true],[false,true,true,true,false]]),$object12450(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object12451(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object12452(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object12453(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true]]),$object12454(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12455(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12456(5.0,[[false,false,true,true,true],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[true,false,false,true,false],[false,true,true,false,false]]),$object12457(5.0,[[true,false,false,false,true],[true,false,false,true,false],[true,false,true,false,false],[true,true,false,false,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object12458(5.0,[[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object12459(5.0,[[true,false,false,false,true],[true,true,false,true,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12460(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,true,false,false,true],[true,false,true,false,true],[true,false,false,true,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12461(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12462(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object12463(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,false,true,false],[false,true,true,false,true]]),$object12464(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object12465(5.0,[[false,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[false,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,true,true,true,false]]),$object12466(5.0,[[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object12467(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12468(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false]]),$object12469(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,true,false,true],[false,true,false,true,false]]),$object12470(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true],[true,false,false,false,true]]),$object12471(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object12472(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object12473(1.0,[[true],[true],[true],[true],[true],[false],[true]]),$object12474(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,false,false],[false,false,true,false,false]]),$object12475(5.0,[[false,false,false,false,false],[false,false,true,false,false],[false,false,true,false,false],[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,false,false,false]]),$object12476(4.0,[[false,false,false,false],[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false],[false,false,false,false]]),$object12477(1.0,[[false],[false],[false],[false],[false],[false],[true]]),$object12478(2.0,[[false,false],[false,false],[false,false],[false,false],[false,false],[false,true],[true,false]]),$object12479(1.0,[[false],[false],[true],[false],[false],[true],[false]]),$object12480(5.0,[[false,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object12481(5.0,[[true,true,false,false,false],[true,true,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,true,true],[false,false,false,true,true]]),$object12482(5.0,[[false,false,false,false,false],[false,false,false,false,false],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true]]),$object12483(5.0,[[false,false,false,false,false],[false,false,true,false,false],[true,false,true,false,true],[false,true,true,true,false],[true,false,true,false,true],[false,false,true,false,false],[false,false,false,false,false]]),$object12484(1.0,[[true],[true],[false],[false],[false],[false],[false]]),$object12485(4.0,[[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true]]),$object12486(4.0,[[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false]]),$object12487(4.0,[[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false]]),$object12488(3.0,[[false,false,true],[false,true,false],[true,false,false],[true,false,false],[true,false,false],[false,true,false],[false,false,true]]),$object12489(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,false,true],[false,false,true],[false,true,false],[true,false,false]]),$object12490(5.0,[[false,true,false,true,false],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[false,true,false,true,false]]))));
let shared_ids_863:Int16Array=new Int16Array(i32(4096.0));let shared_edges_865:Uint8Array=new Uint8Array(i32(4096.0));
let scene_STEP_1011:f64=0.62;let scene_R_1013:f64=30.0;let scene_TOP_1015:f64=(f64(-(Math.PI)) / f64(2.0));
function $array12135(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object12136():Record473{const r=new Record473();return r;}
function $get12138(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12139(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12141(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12145(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push12146(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object12147():Record514{const r=new Record514();return r;}
function $get12149(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12151(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object12153(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object12156(a0:f64):Record1814{const r=new Record1814();r.v_length=a0;return r;}
function $from12158(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array12160(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12161(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12162(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array12164(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12165(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12166(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12167(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12168(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12169():Record2734{const r=new Record2734();return r;}
function $array12170(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12177(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12179(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $key12182(a:Record3134,k:string):Record3137{if(k=="mini")return a.v_mini;if(k=="big")return a.v_big;return changetype<Record3137>(0);}
function $key12185(a:Record3146,k:string):Record8670|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8670>(0);}
function $key12186(a:Record3146,k:string):Record8670|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8670>(0);}
function $object12189(a0:string,a1:Record8670|null,a2:f64,a3:f64,a4:f64):Record8593{const r=new Record8593();r.v_ch=a0;r.v_g=a1;r.v_x=a2;r.v_w=a3;r.v_h=a4;return r;}
function $object12191(a0:Array<Record8593>,a1:f64,a2:f64):Record8615|null{const r=new Record8615();r.v_letters=a0;r.v_w=a1;r.v_h=a2;return r;}
function $array12196(a:Array<Record8659|null>,cb:((a0:Record8659|null,a1:f64,a2:Array<Record8659|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get12199(a:Array<Record8659|null>,i:f64):Record8659|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8659>(0);}
function $get12200(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12201(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12202(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12204(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12207(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12215(a:Array<Record8659|null>,i:f64):Record8659|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8659>(0);}
function $get12220(a:Array<Record8659|null>,i:f64):Record8659|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8659>(0);}
function $get12224(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get12226(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store12229(a:Int16Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i32(r);return r;}
function $get12230(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get12231(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get12234(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store12237(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get12238(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get12239(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get12241(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get12247(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12249(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12250(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12254(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12255(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12256(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12257(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12258(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12259(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12261(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12262(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12264(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12265(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12266(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12267(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12268(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12270(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12271(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12272(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12273(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12269(a0:Rng,a1:Array<f64>):Record10057{const r=new Record10057();r.v_rng=a0;r.v_sparks=a1;return r;}
function $get12274(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12275(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12276(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12277(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12279(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12280(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12281(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12282(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12278(a0:Rng,a1:Array<f64>):Record10057{const r=new Record10057();r.v_rng=a0;r.v_sparks=a1;return r;}
function $get12283(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12284(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12285(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12286(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12287(a0:f64):Record10099{const r=new Record10099();r.v_length=a0;return r;}
function $from12289(n:f64,cb:((a0:f64,a1:f64)=>Record8615|null)):Array<Record8615|null>{const out=new Array<Record8615|null>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object12290(a0:f64):Record10121{const r=new Record10121();r.v_length=a0;return r;}
function $from12292(n:f64,cb:((a0:f64,a1:f64)=>Record10127)):Array<Record10127>{const out=new Array<Record10127>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object12293(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record10214{const r=new Record10214();r.v_update=a0;r.v_draw=a1;return r;}
function $object12294(a0:f64,a1:f64):Record10127{const r=new Record10127();r.v_a=a0;r.v_L=a1;return r;}
function $get12296(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12299(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12301(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12302(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12303(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12304(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12305(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12306(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12307(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12308(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12309(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12310(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12313(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12314(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12315(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12316(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12317(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12318(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12320(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12322(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12324(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12325(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12326(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12327(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12328(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12329(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12331(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12332(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12333(a:Array<Record8615|null>,i:f64):Record8615|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8615>(0);}
function $array12334(a:Array<Record8593>,cb:((a0:Record8593,a1:f64,a2:Array<Record8593>)=>Record8670|null)):Array<Record8593>{const out=new Array<Record8593>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array12335(a:Array<Record8593>,cb:((a0:Record8593,a1:f64,a2:Array<Record8593>)=>Record8659|null)):Array<Record8659|null>{const out=new Array<Record8659|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array12336(a:Array<Record8593>,cb:((a0:Record8593,a1:f64,a2:Array<Record8593>)=>Record8670|null)):Array<Record8593>{const out=new Array<Record8593>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get12338(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12339(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12340(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12341(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12342(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12343(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12344(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12337(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record867{const r=new Record867();r.v_fill=a0;r.v_edge=a1;r.v_under=a2;r.v_outline=a3;r.v_ow=a4;r.v_shadow=a5;return r;}
function $get12345(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12346(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12348(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12350(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array12353(a:Array<Record8593>,cb:((a0:Record8593,a1:f64,a2:Array<Record8593>)=>Record8670|null)):Array<Record8593>{const out=new Array<Record8593>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array12354(a:Array<Record8593>,cb:((a0:Record8593,a1:f64,a2:Array<Record8593>)=>Record8659|null)):Array<Record8659|null>{const out=new Array<Record8659|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array12355(a:Array<Record8593>,cb:((a0:Record8593,a1:f64,a2:Array<Record8593>)=>Record8670|null)):Array<Record8593>{const out=new Array<Record8593>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get12358(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12359(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12360(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12361(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12364(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12365(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12357(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64):Record867{const r=new Record867();r.v_fill=a0;r.v_edge=a1;r.v_under=a2;r.v_outline=a3;r.v_ow=a4;r.v_shadow=a5;r.v_shine=a6;r.v_shineY=a7;r.v_glint=a8;return r;}
function $get12366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12369(a0:Record8670|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record8659|null{const r=new Record8659();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_sx=a3;r.v_sy=a4;r.v_flash=a5;return r;}
function $get12371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12372(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12374(a0:Record8670|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record8659|null{const r=new Record8659();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_sx=a3;r.v_sy=a4;r.v_slant=a5;r.v_flash=a6;return r;}
function $object12375(a0:f64,a1:f64,a2:f64):Record1891{const r=new Record1891();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object12376(a0:f64,a1:f64,a2:f64):Record1903{const r=new Record1903();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object12380(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12381(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12382(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12383(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12384(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12385(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12386(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12387(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12388(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12389(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12390(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12391(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12392(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12393(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12394(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12395(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12396(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12397(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12398(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12399(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12400(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12401(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12402(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12403(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12404(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12405(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12406(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12407(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12408(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12409(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12410(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12411(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12412(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12413(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12414(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12415(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12416(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12417(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12418(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12419(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12420(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12421(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12422(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12423(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12424(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12425(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12426(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12427(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12428(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12429(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12430(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12431(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12432(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12433(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12434(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12379(a0:Record8670|null,a1:Record8670|null,a2:Record8670|null,a3:Record8670|null,a4:Record8670|null,a5:Record8670|null,a6:Record8670|null,a7:Record8670|null,a8:Record8670|null,a9:Record8670|null,a10:Record8670|null,a11:Record8670|null,a12:Record8670|null,a13:Record8670|null,a14:Record8670|null,a15:Record8670|null,a16:Record8670|null,a17:Record8670|null,a18:Record8670|null,a19:Record8670|null,a20:Record8670|null,a21:Record8670|null,a22:Record8670|null,a23:Record8670|null,a24:Record8670|null,a25:Record8670|null,a26:Record8670|null,a27:Record8670|null,a28:Record8670|null,a29:Record8670|null,a30:Record8670|null,a31:Record8670|null,a32:Record8670|null,a33:Record8670|null,a34:Record8670|null,a35:Record8670|null,a36:Record8670|null,a37:Record8670|null,a38:Record8670|null,a39:Record8670|null,a40:Record8670|null,a41:Record8670|null,a42:Record8670|null,a43:Record8670|null,a44:Record8670|null,a45:Record8670|null,a46:Record8670|null,a47:Record8670|null,a48:Record8670|null,a49:Record8670|null,a50:Record8670|null,a51:Record8670|null,a52:Record8670|null,a53:Record8670|null,a54:Record8670|null):Record3146{const r=new Record3146();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u2b_=a36;r.v__u2d_=a37;r.v__u21_=a38;r.v__u3f_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u28_=a48;r.v__u29_=a49;r.v__u3c_=a50;r.v__u3e_=a51;r.v__u3d_=a52;r.v__=a53;r.v__u23_=a54;return r;}
function $object12378(a0:f64,a1:f64,a2:f64,a3:Record3146):Record3137{const r=new Record3137();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object12437(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12438(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12439(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12440(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12441(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12442(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12443(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12444(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12445(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12446(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12447(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12448(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12449(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12450(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12451(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12452(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12453(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12454(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12455(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12456(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12457(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12458(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12459(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12460(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12461(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12462(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12463(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12464(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12465(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12466(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12467(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12468(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12469(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12470(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12471(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12472(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12473(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12474(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12475(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12476(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12477(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12478(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12479(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12480(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12481(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12482(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12483(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12484(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12485(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12486(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12487(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12488(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12489(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12490(a0:f64,a1:Array<Array<bool>|null>):Record8670|null{const r=new Record8670();r.v_w=a0;r.v_rows=a1;return r;}
function $object12436(a0:Record8670|null,a1:Record8670|null,a2:Record8670|null,a3:Record8670|null,a4:Record8670|null,a5:Record8670|null,a6:Record8670|null,a7:Record8670|null,a8:Record8670|null,a9:Record8670|null,a10:Record8670|null,a11:Record8670|null,a12:Record8670|null,a13:Record8670|null,a14:Record8670|null,a15:Record8670|null,a16:Record8670|null,a17:Record8670|null,a18:Record8670|null,a19:Record8670|null,a20:Record8670|null,a21:Record8670|null,a22:Record8670|null,a23:Record8670|null,a24:Record8670|null,a25:Record8670|null,a26:Record8670|null,a27:Record8670|null,a28:Record8670|null,a29:Record8670|null,a30:Record8670|null,a31:Record8670|null,a32:Record8670|null,a33:Record8670|null,a34:Record8670|null,a35:Record8670|null,a36:Record8670|null,a37:Record8670|null,a38:Record8670|null,a39:Record8670|null,a40:Record8670|null,a41:Record8670|null,a42:Record8670|null,a43:Record8670|null,a44:Record8670|null,a45:Record8670|null,a46:Record8670|null,a47:Record8670|null,a48:Record8670|null,a49:Record8670|null,a50:Record8670|null,a51:Record8670|null,a52:Record8670|null,a53:Record8670|null):Record3146{const r=new Record3146();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u21_=a36;r.v__u3f_=a37;r.v__u2b_=a38;r.v__u2d_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u3c_=a48;r.v__u3e_=a49;r.v__u3d_=a50;r.v__u28_=a51;r.v__u29_=a52;r.v__u23_=a53;return r;}
function $object12435(a0:f64,a1:f64,a2:f64,a3:Record3146):Record3137{const r=new Record3137();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object12377(a0:Record3137,a1:Record3137):Record3134{const r=new Record3134();r.v_mini=a0;r.v_big=a1;return r;}
function $object12492(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1948|null,a12:f64,a13:f64):Record1948|null{const r=new Record1948();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get12494(a:Array<Record1948|null>,i:f64):Record1948|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1948>(0);}
function $array12501(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12503(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12504(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12505(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12506(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12507(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12508():Record1913{const r=new Record1913();return r;}
let savedFx:Record10214=changetype<Record10214>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1321();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_go=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31])))];o.v_from=PARAM[6];o.v_word=parameterText(0);o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1009(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
