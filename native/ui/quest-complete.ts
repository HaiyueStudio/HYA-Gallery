// Native port of ui/quest-complete; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1777{v_length:f64=NaN;}
class Record2697{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3097{v_mini:Record3100=changetype<Record3100>(0);v_big:Record3100=changetype<Record3100>(0);}
class Record3100{v_h:f64=NaN;v_space:f64=NaN;v_gap:f64=NaN;v_glyphs:Record3109=changetype<Record3109>(0);}
class Record8556{v_ch:string="";v_g:Record8633|null=changetype<Record8633>(0);v_x:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;}
class Record3109{v_0:Record8633|null=changetype<Record8633>(0);v_1:Record8633|null=changetype<Record8633>(0);v_2:Record8633|null=changetype<Record8633>(0);v_3:Record8633|null=changetype<Record8633>(0);v_4:Record8633|null=changetype<Record8633>(0);v_5:Record8633|null=changetype<Record8633>(0);v_6:Record8633|null=changetype<Record8633>(0);v_7:Record8633|null=changetype<Record8633>(0);v_8:Record8633|null=changetype<Record8633>(0);v_9:Record8633|null=changetype<Record8633>(0);v_A:Record8633|null=changetype<Record8633>(0);v_B:Record8633|null=changetype<Record8633>(0);v_C:Record8633|null=changetype<Record8633>(0);v_D:Record8633|null=changetype<Record8633>(0);v_E:Record8633|null=changetype<Record8633>(0);v_F:Record8633|null=changetype<Record8633>(0);v_G:Record8633|null=changetype<Record8633>(0);v_H:Record8633|null=changetype<Record8633>(0);v_I:Record8633|null=changetype<Record8633>(0);v_J:Record8633|null=changetype<Record8633>(0);v_K:Record8633|null=changetype<Record8633>(0);v_L:Record8633|null=changetype<Record8633>(0);v_M:Record8633|null=changetype<Record8633>(0);v_N:Record8633|null=changetype<Record8633>(0);v_O:Record8633|null=changetype<Record8633>(0);v_P:Record8633|null=changetype<Record8633>(0);v_Q:Record8633|null=changetype<Record8633>(0);v_R:Record8633|null=changetype<Record8633>(0);v_S:Record8633|null=changetype<Record8633>(0);v_T:Record8633|null=changetype<Record8633>(0);v_U:Record8633|null=changetype<Record8633>(0);v_V:Record8633|null=changetype<Record8633>(0);v_W:Record8633|null=changetype<Record8633>(0);v_X:Record8633|null=changetype<Record8633>(0);v_Y:Record8633|null=changetype<Record8633>(0);v_Z:Record8633|null=changetype<Record8633>(0);v__u2b_:Record8633|null=changetype<Record8633>(0);v__u2d_:Record8633|null=changetype<Record8633>(0);v__u21_:Record8633|null=changetype<Record8633>(0);v__u3f_:Record8633|null=changetype<Record8633>(0);v__u2e_:Record8633|null=changetype<Record8633>(0);v__u2c_:Record8633|null=changetype<Record8633>(0);v__u3a_:Record8633|null=changetype<Record8633>(0);v__u2f_:Record8633|null=changetype<Record8633>(0);v__u25_:Record8633|null=changetype<Record8633>(0);v_x:Record8633|null=changetype<Record8633>(0);v__u2a_:Record8633|null=changetype<Record8633>(0);v__u27_:Record8633|null=changetype<Record8633>(0);v__u28_:Record8633|null=changetype<Record8633>(0);v__u29_:Record8633|null=changetype<Record8633>(0);v__u3c_:Record8633|null=changetype<Record8633>(0);v__u3e_:Record8633|null=changetype<Record8633>(0);v__u3d_:Record8633|null=changetype<Record8633>(0);v__:Record8633|null=changetype<Record8633>(0);v__u23_:Record8633|null=changetype<Record8633>(0);}
class Record8633{v_rows:Array<Array<bool>|null>=changetype<Array<Array<bool>|null>>(0);v_w:f64=NaN;}
class Record8578{v_letters:Array<Record8556>=changetype<Array<Record8556>>(0);v_w:f64=NaN;v_h:f64=NaN;}
class Record8622{v_g:Record8633|null=changetype<Record8633>(0);v_sy:f64=NaN;v_sx:f64=NaN;v_slant:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_flash:f64=NaN;v_a:f64=NaN;}
class Record867{v_ow:f64=NaN;v_fill:Array<f64>=changetype<Array<f64>>(0);v_shine:f64=NaN;v_glint:f64=NaN;v_shineY:f64=NaN;v_edge:f64=NaN;v_under:f64=NaN;v_outline:f64=NaN;v_shadow:f64=NaN;}
class Record10337{v0:Array<f64>|null=changetype<Array<f64>>(0);v1:Array<f64>|null=changetype<Array<f64>>(0);v2:f64=NaN;}
class Record1286{v_palette:Array<f64>=changetype<Array<f64>>(0);v_ribbon:Array<f64>=changetype<Array<f64>>(0);v_text:string="";v_seed:f64=NaN;}
class Record10445{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record10509{v_length:f64=NaN;}
class Record10515{v_x:f64=NaN;v_y:f64=NaN;v_t0:f64=NaN;v_dur:f64=NaN;v_L:f64=NaN;}
class Record10591{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1911|null>=changetype<Array<Record1911|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1876=$object12463()){(this.v_list = []);
(this.v_ground = ($nullish12464=support_opts_625.v_ground,($nullish12464==null?(support_fn628):$nullish12464)));}
add(support_b_635:Record1911|null=changetype<Record1911>(0)):void{let support_life_637:f64=($nullish12446=support_b_635!.v_life,(isNaN($nullish12446)?1.0:$nullish12446));
this.v_list.push($object12447(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1911|null=$get12449(this.v_list,support_i_649);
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
if(($logical12451=($logical12450=(support_b_651!.v_g <= f64(0.0)),$logical12450?true:(support_b_651!.v_y < f64(support_floor_653))),$logical12451?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical12452=(support_b_651!.v_bounce > f64(0.0)),$logical12452?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items12453=this.v_list;for(let $i12454:i32=0;$i12454<$items12453.length;$i12454++){let support_b_663:Record1911|null=$items12453[$i12454];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array12456(((($nullish12457=support_b_663!.v_ramp,($nullish12457==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish12457))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get12458(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get12459(support_R_673,(f64(support_n_675) - f64(1.0))):$get12460(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get12461(support_R_673,(f64(support_n_675) - f64(3.0))):$get12462(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1854{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1866{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1911{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1876{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical12067:bool=false;
let $logical12076:f64=NaN;
let $logical12077:f64=NaN;
let $logical12096:bool=false;
let $nullish12104:f64=NaN;
let $nullish12105:f64=NaN;
let $logical12106:bool=false;
let $logical12107:bool=false;
let $logical12108:bool=false;
let $logical12109:bool=false;
let $logical12111:bool=false;
let $logical12113:bool=false;
let $logical12114:bool=false;
let $nullish12120:Record8633|null=changetype<Record8633>(0);
let $nullish12121:Record8633|null=changetype<Record8633>(0);
let $nullish12127:f64=NaN;
let $nullish12128:f64=NaN;
let $nullish12130:f64=NaN;
let $nullish12131:f64=NaN;
let $nullish12136:f64=NaN;
let $nullish12138:f64=NaN;
let $logical12139:f64=NaN;
let $logical12141:bool=false;
let $logical12142:bool=false;
let $logical12143:bool=false;
let $nullish12144:f64=NaN;
let $logical12145:bool=false;
let $logical12146:bool=false;
let $logical12147:bool=false;
let $nullish12149:f64=NaN;
let $logical12150:f64=NaN;
let $logical12151:f64=NaN;
let $logical12152:f64=NaN;
let $nullish12154:f64=NaN;
let $nullish12155:f64=NaN;
let $logical12156:bool=false;
let $logical12158:bool=false;
let $logical12160:bool=false;
let $logical12161:bool=false;
let $logical12165:bool=false;
let $logical12166:bool=false;
let $logical12168:bool=false;
let $logical12169:bool=false;
let $logical12173:bool=false;
let $logical12175:bool=false;
let $logical12176:bool=false;
let $logical12177:bool=false;
let $logical12178:bool=false;
let $logical12179:bool=false;
let $logical12181:bool=false;
let $logical12191:bool=false;
let $logical12192:bool=false;
let $logical12193:bool=false;
let $logical12198:bool=false;
let $logical12202:bool=false;
let $logical12203:bool=false;
let $logical12204:bool=false;
let $logical12208:bool=false;
let $logical12274:bool=false;
let $logical12285:bool=false;
let $logical12286:bool=false;
let $logical12293:bool=false;
let $logical12302:bool=false;
let $logical12314:bool=false;
let $logical12315:bool=false;
let $logical12316:bool=false;
let $logical12319:bool=false;
let $logical12323:bool=false;
let $logical12327:bool=false;
let $nullish12446:f64=NaN;
let $logical12450:bool=false;
let $logical12451:bool=false;
let $logical12452:bool=false;
let $nullish12455:Array<f64>=changetype<Array<f64>>(0);
let $nullish12457:Array<f64>=changetype<Array<f64>>(0);
let $nullish12464:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_rr_1276:f64=NaN;
let scene_rk_1274:f64=NaN;
let scene_items_1243:Array<Record8622|null>=changetype<Array<Record8622|null>>(0);
let scene_l_1231:f64=NaN;
let scene_jy_1229:f64=NaN;
let scene_jx_1227:f64=NaN;
let scene_end_1203:f64=NaN;
let scene_popped_1201:bool=false;
let scene_stamped_1199:bool=false;
let scene_t_1197:f64=NaN;
let scene_sats_1188:Array<Record10515>=changetype<Array<Record10515>>(0);
let scene_glyphs_1181:Array<Record8556>=changetype<Array<Record8556>>(0);
let scene_TY_1179:f64=NaN;
let scene_TX_1177:f64=NaN;
let scene_TS_1173:f64=NaN;
let scene_lights_1169:Lights=changetype<Lights>(0);
let scene_ps_1167:Particles=changetype<Particles>(0);
let scene_R_1165:Rng=changetype<Rng>(0);
let scene_Rb_1163:Array<f64>=changetype<Array<f64>>(0);
let scene_G_1161:Array<f64>=changetype<Array<f64>>(0);
let scene_o_1159:Record1286=changetype<Record1286>(0);
let scene_white_1102:bool=false;
let scene_sy_1101:f64=NaN;
let scene_sx_1100:f64=NaN;
let scene_r_1099:f64=NaN;
let scene_y_1098:f64=NaN;
let scene_x_1097:f64=NaN;
let scene_G_1096:Array<f64>=changetype<Array<f64>>(0);
let scene_x1_1053:f64=NaN;
let scene_x0_1051:f64=NaN;
let scene_drop_1049:f64=NaN;
let scene_s_1047:f64=NaN;
let scene_l_1043:f64=NaN;
let scene_G_1042:Array<f64>=changetype<Array<f64>>(0);
let scene_Rb_1041:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical12067=(numbers_t_415 <= f64(numbers_t0_416)),$logical12067?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array12068((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object12069()):Array<Array<f64>|null>{const $bind12070:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind12070.v_jag)?0.22:$bind12070.v_jag);let shape_depth_485:f64=(isNaN($bind12070.v_depth)?5.0:$bind12070.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get12071(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind12073:Array<f64>|null=$get12072(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind12073![0];let shape_ay_498:f64=$bind12073![1];const $bind12075:Array<f64>|null=$get12074(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind12075![0];let shape_by_503:f64=$bind12075![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push12079(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical12076=shape_L_509,truth($logical12076)?$logical12076:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical12077=shape_L_509,truth($logical12077)?$logical12077:1.0)))))) * f64(shape_off_511))))],$get12078(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object12080()):Array<Array<Array<f64>|null>>{const $bind12081:Record514=$arg2;let shape_count_521:f64=(isNaN($bind12081.v_count)?3.0:$bind12081.v_count);let shape_len_523:f64=(isNaN($bind12081.v_len)?20.0:$bind12081.v_len);let shape_jag_525:f64=(isNaN($bind12081.v_jag)?0.3:$bind12081.v_jag);let shape_spread_527:f64=(isNaN($bind12081.v_spread)?0.9:$bind12081.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind12083:Array<f64>|null=$get12082(shape_path_519,shape_i_533);let shape_x_536:f64=$bind12083![0];let shape_y_538:f64=$bind12083![1];const $bind12085:Array<f64>|null=$get12084(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind12085![0];let shape_py_543:f64=$bind12085![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object12086(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from12091(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array12093((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get12094(support_R_707,(f64(support_n_709) - f64(2.0))):$get12095(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical12096=(support_r_739 <= f64(0.0)),$logical12096?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array12097((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get12098(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get12099(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get12100(support_R_750,(f64(support_n_752) - f64(3.0))):$get12101(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2697=$object12102()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array12103((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish12104=support_opts_786.v_a,(isNaN($nullish12104)?1.0:$nullish12104));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish12105=support_opts_786.v_glint,(isNaN($nullish12105)?-(1.0):$nullish12105));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical12109=($logical12107=($logical12106=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical12106?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical12107?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical12109?true:(($logical12108=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical12108?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get12110(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical12111=(support_glint_805 >= f64(0.0)),$logical12111?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get12112(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical12114=($logical12113=(support_u_816 >= f64(0.0)),$logical12113?(support_u_816 <= f64(1.0)):false),$logical12114?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_spell_836(shared_str_848:string="",shared_font_849:string="big"):Record8578{let shared_F_851:Record3100=$key12115(shared_FONTS_842,shared_font_849);let shared_letters_853:Array<Record8556>=[];
let shared_x_855:f64=0.0;
{const $str12116=shared_str_848;for(let $ch12117:i32=0;$ch12117<$str12116.length;$ch12117++){let shared_ch_857:string=$str12116.charAt($ch12117);{let shared_g_859:Record8633|null=($nullish12121=($nullish12120=$key12118(shared_F_851.v_glyphs,shared_ch_857),($nullish12120==null?$key12119(shared_F_851.v_glyphs,shared_ch_857.toUpperCase()):$nullish12120)),($nullish12121==null?null:$nullish12121));
let shared_w_861:f64=((shared_g_859!=null)?shared_g_859!.v_w:shared_F_851.v_space);
shared_letters_853.push($object12122(shared_ch_857,shared_g_859,shared_x_855,shared_w_861,shared_F_851.v_h));
(shared_x_855 += (f64(shared_w_861) + f64(shared_F_851.v_gap)));}}}
return $object12124(shared_letters_853,Math.max(0.0,(f64(shared_x_855) - f64(shared_F_851.v_gap))),shared_F_851.v_h);
return changetype<Record8578>(0);}
function shared_drawWord_838(shared_p_871:Writer=changetype<Writer>(0),shared_items_872:Array<Record8622|null>=changetype<Array<Record8622|null>>(0),shared_st_873:Record867=changetype<Record867>(0)):void{if(!(truth(shared_items_872.length)))return;
shared_x0_875=Infinity;shared_y0_877=Infinity;shared_x1_879=-(Infinity);shared_y1_881=-(Infinity);
{const $items12125=shared_items_872;for(let $i12126:i32=0;$i12126<$items12125.length;$i12126++){let shared_it_883:Record8622|null=$items12125[$i12126];{let shared_h_885:f64=(f64(shared_it_883!.v_g!.v_rows.length) * f64(shared_it_883!.v_sy));let shared_w_887:f64=(f64(shared_it_883!.v_g!.v_w) * f64(shared_it_883!.v_sx));let shared_sl_889:f64=(f64(Math.abs(($nullish12127=shared_it_883!.v_slant,(isNaN($nullish12127)?0.0:$nullish12127)))) * f64(shared_it_883!.v_g!.v_rows.length));
(shared_x0_875 = Math.min(shared_x0_875,(f64(shared_it_883!.v_x) - f64(shared_sl_889))));
(shared_x1_879 = Math.max(shared_x1_879,(f64((f64(shared_it_883!.v_x) + f64(shared_w_887))) + f64(shared_sl_889))));
(shared_y0_877 = Math.min(shared_y0_877,shared_it_883!.v_y));
(shared_y1_881 = Math.max(shared_y1_881,(f64(shared_it_883!.v_y) + f64(shared_h_885))));}}}
let shared_ow_891:f64=($nullish12128=shared_st_873.v_ow,(isNaN($nullish12128)?1.0:$nullish12128));
(shared_x0_875 = (f64((f64(Math.floor(shared_x0_875)) - f64(1.0))) - f64(shared_ow_891)));
(shared_y0_877 = (f64((f64(Math.floor(shared_y0_877)) - f64(1.0))) - f64(shared_ow_891)));
(shared_x1_879 = (f64((f64(Math.ceil(shared_x1_879)) + f64(2.0))) + f64(shared_ow_891)));
(shared_y1_881 = (f64((f64(Math.ceil(shared_y1_881)) + f64(3.0))) + f64(shared_ow_891)));
shared_W_893=(f64(shared_x1_879) - f64(shared_x0_875));shared_H_895=(f64(shared_y1_881) - f64(shared_y0_877));
if(((f64(shared_W_893) * f64(shared_H_895)) > f64(shared_ids_863.length)))(((shared_ids_863 = new Int16Array(i32((f64((f64(shared_W_893) * f64(shared_H_895))) * f64(2.0)))))) , ((shared_edges_865 = new Uint8Array(i32((f64((f64(shared_W_893) * f64(shared_H_895))) * f64(2.0)))))));
shared_ids_863.fill(i32(0.0));
$array12129((shared_items_872)!,shared_fn900);
let shared_at_945:((a0:f64,a1:f64)=>f64)=shared_fn950;
let shared_F_954:Array<f64>=shared_st_873.v_fill;let shared_nF_956:f64=shared_F_954.length;let shared_shine_958:f64=shared_st_873.v_shine;let shared_glint_960:f64=($nullish12130=shared_st_873.v_glint,(isNaN($nullish12130)?WHITE:$nullish12130));let shared_sy0_962:f64=($nullish12131=shared_st_873.v_shineY,(isNaN($nullish12131)?shared_y0_877:$nullish12131));
{let shared_y_964:f64=shared_y0_877;for(;(shared_y_964 < f64(shared_y1_881));shared_y_964++){let shared_x_966:f64=shared_x0_875;for(;(shared_x_966 < f64(shared_x1_879));shared_x_966++){let shared_id_968:f64=shared_at_945(shared_x_966,shared_y_964);
if(truth(shared_id_968)){let shared_it_970:Record8622|null=$get12132(shared_items_872,(f64(shared_id_968) - f64(1.0)));let shared_v_972:f64=(f64(((f64((f64(shared_y_964) + f64(0.5))) - f64(shared_it_970!.v_y)))) / f64(((f64(shared_it_970!.v_g!.v_rows.length) * f64(shared_it_970!.v_sy)))));
let shared_i_974:f64=Math.min((f64(shared_nF_956) - f64(1.0)),Math.max(0.0,Math.floor((f64(((f64(1.0) - f64(shared_v_972)))) * f64(shared_nF_956)))));
let shared_c_976:f64=$get12133(shared_F_954,shared_i_974);
let shared_e_978:f64=$get12134(shared_edges_865,(f64((f64(((f64(shared_y_964) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_x_966) - f64(shared_x0_875))))));
if(truth(f64(i32(i64(shared_e_978))&i32(i64(1.0)))))(shared_c_976 = ($nullish12136=shared_st_873.v_edge,(isNaN($nullish12136)?$get12135(shared_F_954,(f64(shared_nF_956) - f64(1.0))):$nullish12136)));else if(truth(f64(i32(i64(shared_e_978))&i32(i64(2.0)))))(shared_c_976 = ($nullish12138=shared_st_873.v_under,(isNaN($nullish12138)?$get12137(shared_F_954,0.0):$nullish12138)));else if(($logical12139=f64(i32(i64(shared_e_978))&i32(i64(4.0))),truth($logical12139)?(shared_i_974 < f64((f64(shared_nF_956) - f64(1.0)))):false))(shared_c_976 = $get12140(shared_F_954,(f64(shared_i_974) + f64(1.0))));
if(($logical12141=!isNaN(shared_shine_958),$logical12141?(shared_shine_958 != null):false)){let shared_d_980:f64=Math.abs((f64((f64((f64(shared_x_966) + f64(0.5))) - f64((f64(((f64((f64(shared_y_964) + f64(0.5))) - f64(shared_sy0_962)))) * f64(0.6))))) - f64(shared_shine_958)));
if((shared_d_980 < f64(1.1)))(shared_c_976 = WHITE);else if((shared_d_980 < f64(2.4)))(shared_c_976 = shared_glint_960);}
if(($logical12143=(shared_it_970!.v_flash > f64(0.6)),$logical12143?true:(($logical12142=(shared_it_970!.v_flash > f64(0.25)),$logical12142?(shared_v_972 < f64(0.5)):false))))(shared_c_976 = WHITE);
shared_p_871.dot(shared_x_966,shared_y_964,shared_c_976,($nullish12144=shared_it_970!.v_a,(isNaN($nullish12144)?1.0:$nullish12144)));
continue;}
let shared_n_982:f64=0.0;
{let shared_dy_984:f64=-(shared_ow_891);for(;($logical12145=(shared_dy_984 <= f64(shared_ow_891)),$logical12145?!(truth(shared_n_982)):false);shared_dy_984++){let shared_dx_986:f64=-(shared_ow_891);for(;($logical12146=(shared_dx_986 <= f64(shared_ow_891)),$logical12146?!(truth(shared_n_982)):false);shared_dx_986++)if(($logical12147=(shared_ow_891 < f64(2.0)),$logical12147?true:((f64(Math.abs(shared_dx_986)) + f64(Math.abs(shared_dy_984))) < f64(4.0))))(shared_n_982 = shared_at_945((f64(shared_x_966) + f64(shared_dx_986)),(f64(shared_y_964) + f64(shared_dy_984))));}}
if(truth(shared_n_982)){shared_p_871.dot(shared_x_966,shared_y_964,shared_st_873.v_outline,($nullish12149=$get12148(shared_items_872,(f64(shared_n_982) - f64(1.0)))!.v_a,(isNaN($nullish12149)?1.0:$nullish12149)));
continue;}
let shared_s_988:f64=($logical12151=($logical12150=shared_at_945((f64(shared_x_966) - f64(shared_ow_891)),(f64((f64(shared_y_964) - f64(1.0))) - f64(shared_ow_891))),truth($logical12150)?$logical12150:shared_at_945((f64((f64(shared_x_966) + f64(1.0))) - f64(shared_ow_891)),(f64((f64(shared_y_964) - f64(1.0))) - f64(shared_ow_891)))),truth($logical12151)?$logical12151:shared_at_945((f64(shared_x_966) - f64(shared_ow_891)),(f64(shared_y_964) - f64(shared_ow_891))));
if(truth(($logical12152=shared_s_988,truth($logical12152)?shared_st_873.v_shadow:$logical12152)))shared_p_871.dot(shared_x_966,shared_y_964,shared_st_873.v_shadow,(f64((($nullish12154=$get12153(shared_items_872,(f64(shared_s_988) - f64(1.0)))!.v_a,(isNaN($nullish12154)?1.0:$nullish12154)))) * f64(0.9)));}}}}
function shared_fn900(shared_it_901:Record8622|null=changetype<Record8622>(0),shared_k_902:f64=NaN,$arg2:Array<Record8622|null>=changetype<Array<Record8622|null>>(0)):void{let shared_g_904:Record8633|null=shared_it_901!.v_g;let shared_gh_906:f64=shared_g_904!.v_rows.length;let shared_h_908:f64=(f64(shared_gh_906) * f64(shared_it_901!.v_sy));let shared_bot_910:f64=(f64(shared_it_901!.v_y) + f64(shared_h_908));let shared_sl_912:f64=($nullish12155=shared_it_901!.v_slant,(isNaN($nullish12155)?0.0:$nullish12155));
{let shared_py_914:f64=Math.floor(shared_it_901!.v_y);for(;(shared_py_914 < f64(Math.ceil(shared_bot_910)));shared_py_914++){let shared_gy_916:f64=Math.floor((f64(((f64((f64(shared_py_914) + f64(0.5))) - f64(shared_it_901!.v_y)))) / f64(shared_it_901!.v_sy)));
if(($logical12156=(shared_gy_916 < f64(0.0)),$logical12156?true:(shared_gy_916 >= f64(shared_gh_906))))continue;
let shared_shift_918:f64=round((f64(((f64(((f64((f64(shared_bot_910) - f64(shared_py_914))) - f64(0.5)))) / f64(shared_it_901!.v_sy)))) * f64(shared_sl_912)));
let shared_ry_920:f64=(f64((f64((f64(shared_py_914) + f64(0.5))) - f64(shared_it_901!.v_y))) - f64((f64(shared_gy_916) * f64(shared_it_901!.v_sy))));let shared_row_922:Array<bool>|null=$get12157(shared_g_904!.v_rows,shared_gy_916);
{let shared_px_924:f64=(f64(Math.floor((f64(shared_it_901!.v_x) + f64(shared_shift_918)))) - f64(1.0));for(;(shared_px_924 <= f64(Math.ceil((f64((f64(shared_it_901!.v_x) + f64(shared_shift_918))) + f64((f64(shared_g_904!.v_w) * f64(shared_it_901!.v_sx)))))));shared_px_924++){let shared_fx_926:f64=(f64((f64((f64(shared_px_924) + f64(0.5))) - f64(shared_it_901!.v_x))) - f64(shared_shift_918));shared_gx_928=Math.floor((f64(shared_fx_926) / f64(shared_it_901!.v_sx)));
if(($logical12160=($logical12158=(shared_gx_928 < f64(0.0)),$logical12158?true:(shared_gx_928 >= f64(shared_g_904!.v_w))),$logical12160?true:!($get12159(shared_row_922,shared_gx_928))))continue;
let shared_i_930:f64=(f64((f64(((f64(shared_py_914) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_px_924) - f64(shared_x0_875)))));
if(($logical12161=(shared_i_930 < f64(0.0)),$logical12161?true:(shared_i_930 >= f64((f64(shared_W_893) * f64(shared_H_895))))))continue;
$store12162(shared_ids_863,shared_i_930,(f64(shared_k_902) + f64(1.0)));
let shared_rx_932:f64=(f64(shared_fx_926) - f64((f64(shared_gx_928) * f64(shared_it_901!.v_sx))));let shared_up_934:Array<bool>|null=((shared_gy_916 > f64(0.0))?$get12163(shared_g_904!.v_rows,(f64(shared_gy_916) - f64(1.0))):null);let shared_dn_936:Array<bool>|null=((shared_gy_916 < f64((f64(shared_gh_906) - f64(1.0))))?$get12164(shared_g_904!.v_rows,(f64(shared_gy_916) + f64(1.0))):null);
let shared_open_938:((a0:Array<bool>|null)=>bool)=shared_fn942;
$store12170(shared_edges_865,shared_i_930,f64(i32(i64(f64(i32(i64(((($logical12165=(shared_ry_920 < f64(1.0)),$logical12165?shared_open_938(shared_up_934):false)?1.0:0.0))))|i32(i64(((($logical12166=(shared_ry_920 >= f64((f64(shared_it_901!.v_sy) - f64(1.0)))),$logical12166?shared_open_938(shared_dn_936):false)?2.0:0.0)))))))|i32(i64(((($logical12169=(shared_rx_932 < f64(1.0)),$logical12169?!((($logical12168=(shared_gx_928 > f64(0.0)),$logical12168?$get12167(shared_row_922,(f64(shared_gx_928) - f64(1.0))):false))):false)?4.0:0.0))))));}}}}}
function shared_fn942(shared_r_943:Array<bool>|null=changetype<Array<bool>>(0)):bool{return ($logical12176=!((shared_r_943!=null)),$logical12176?true:(($logical12175=($logical12173=!($get12171(shared_r_943,shared_gx_928)),$logical12173?!($get12172(shared_r_943,(f64(shared_gx_928) - f64(1.0)))):false),$logical12175?!($get12174(shared_r_943,(f64(shared_gx_928) + f64(1.0)))):false)));
return false;}
function shared_fn950(shared_x_951:f64=NaN,shared_y_952:f64=NaN):f64{return ((($logical12179=($logical12178=($logical12177=(shared_x_951 < f64(shared_x0_875)),$logical12177?true:(shared_y_952 < f64(shared_y0_877))),$logical12178?true:(shared_x_951 >= f64(shared_x1_879))),$logical12179?true:(shared_y_952 >= f64(shared_y1_881)))?0.0:$get12180(shared_ids_863,(f64((f64(((f64(shared_y_952) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_x_951) - f64(shared_x0_875))))))));
return NaN;}
function shared_shake_840(shared_t_998:f64=NaN,shared_amp_999:f64=NaN,shared_t0_1000:f64=0.0,shared_len_1001:f64=0.3,shared_seed_1002:f64=1.0,shared_hz_1003:f64=32.0):Array<f64>{if(($logical12181=(shared_t_998 < f64(shared_t0_1000)),$logical12181?true:(shared_t_998 > f64((f64(shared_t0_1000) + f64(shared_len_1001))))))return [0.0,0.0];
let shared_k_1005:f64=(f64(1.0) - f64((f64(((f64(shared_t_998) - f64(shared_t0_1000)))) / f64(shared_len_1001))));
return [round((f64((f64((f64(noise((f64(shared_t_998) * f64(shared_hz_1003)),shared_seed_1002)) * f64(shared_amp_999))) * f64(shared_k_1005))) * f64(1.7))),round((f64((f64((f64(noise((f64(shared_t_998) * f64(shared_hz_1003)),(f64(shared_seed_1002) + f64(7.0)))) * f64(shared_amp_999))) * f64(shared_k_1005))) * f64(1.3)))];
return changetype<Array<f64>>(0);}
function scene_ribbon_1007(scene_p_1040:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:f64=NaN,scene_tails_1044:f64=NaN,scene_t_1045:f64=NaN):void{scene_Rb_1041=$arg1;scene_G_1042=$arg2;scene_l_1043=$arg3;if((scene_l_1043 < f64(1.0)))return;
if((scene_tails_1044 > f64(0.02))){const $items12182=[-(1.0),1.0];for(let $i12183:i32=0;$i12183<$items12182.length;$i12183++){scene_s_1047=$items12182[$i12183];{scene_drop_1049=(f64(6.0) * f64(scene_tails_1044));scene_x0_1051=(f64(scene_s_1047) * f64(((f64(scene_l_1043) - f64(8.0)))));scene_x1_1053=(f64(scene_s_1047) * f64(((f64(scene_l_1043) + f64((f64(16.0) * f64(scene_tails_1044)))))));
scene_p_1040.shade((f64(Math.min(scene_x0_1051,scene_x1_1053)) - f64(1.0)),(f64((f64(-(scene_BH_1015)) + f64(scene_drop_1049))) - f64(1.0)),(f64(Math.max(scene_x0_1051,scene_x1_1053)) + f64(1.0)),(f64((f64(scene_BH_1015) + f64(scene_drop_1049))) + f64(1.0)),scene_fn1058);
scene_p_1040.tri((f64(scene_s_1047) * f64(((f64(scene_l_1043) - f64(8.0))))),scene_BH_1015,(f64(scene_s_1047) * f64(((f64(scene_l_1043) - f64(1.0))))),scene_BH_1015,(f64(scene_s_1047) * f64(((f64(scene_l_1043) - f64(8.0))))),(f64(scene_BH_1015) + f64(scene_drop_1049)),$get12184(scene_Rb_1041,0.0));}}}
scene_p_1040.shade((f64(-(scene_l_1043)) - f64(1.0)),(f64(-(scene_BH_1015)) - f64(1.0)),(f64(scene_l_1043) + f64(1.0)),(f64(scene_BH_1015) + f64(1.0)),scene_fn1071);
if((scene_tails_1044 < f64(0.02))){const $items12185=[-(1.0),1.0];for(let $i12186:i32=0;$i12186<$items12185.length;$i12186++){let scene_s_1081:f64=$items12185[$i12186];{let scene_x_1083:f64=(f64(scene_s_1081) * f64(scene_l_1043));
scene_p_1040.rect((f64(round(scene_x_1083)) - f64(2.0)),(f64(-(scene_BH_1015)) - f64(2.0)),4.0,(f64((f64(scene_BH_1015) * f64(2.0))) + f64(4.0)),$get12187(scene_Rb_1041,0.0));
scene_p_1040.rect((f64(round(scene_x_1083)) - f64(1.0)),(f64(-(scene_BH_1015)) - f64(1.0)),1.0,(f64((f64(scene_BH_1015) * f64(2.0))) + f64(2.0)),$get12188(scene_Rb_1041,4.0));
scene_p_1040.rect(round(scene_x_1083),(f64(-(scene_BH_1015)) - f64(1.0)),1.0,(f64((f64(scene_BH_1015) * f64(2.0))) + f64(2.0)),$get12189(scene_Rb_1041,2.0));
scene_p_1040.px((f64(round(scene_x_1083)) - f64(1.0)),(f64(-(scene_BH_1015)) - f64(1.0)),$get12190(scene_Rb_1041,6.0));}}}}
function scene_fn1058(scene_x_1059:f64=NaN,scene_y_1060:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_u_1062:f64=(f64(((f64(scene_x_1059) - f64(scene_x0_1051)))) / f64(((f64(scene_x1_1053) - f64(scene_x0_1051)))));let scene_v_1064:f64=(f64(scene_y_1060) - f64(scene_drop_1049));
if(($logical12192=($logical12191=(scene_u_1062 < f64(0.0)),$logical12191?true:(scene_u_1062 > f64(1.0))),$logical12192?true:(Math.abs(scene_v_1064) > f64(scene_BH_1015))))return NaN;
if((scene_u_1062 > f64((f64(1.0) - f64((f64(((f64(0.3) * f64(((f64(scene_BH_1015) - f64(Math.abs(scene_v_1064)))))))) / f64(scene_BH_1015)))))))return NaN;
let scene_e_1066:f64=Math.min((f64(scene_BH_1015) - f64(Math.abs(scene_v_1064))),(f64((f64(((f64(1.0) - f64(scene_u_1062)))) * f64(((f64(scene_x1_1053) - f64(scene_x0_1051)))))) * f64(scene_s_1047)));
if(($logical12193=(scene_e_1066 < f64(1.0)),$logical12193?true:(scene_u_1062 < f64(0.02))))return $get12194(scene_Rb_1041,0.0);
return ((scene_v_1064 < f64((f64(-(scene_BH_1015)) + f64(2.0))))?$get12195(scene_Rb_1041,3.0):((scene_v_1064 < f64(0.0))?$get12196(scene_Rb_1041,2.0):$get12197(scene_Rb_1041,1.0)));
return NaN;}
function scene_fn1071(scene_x_1072:f64=NaN,scene_y_1073:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_ax_1075:f64=Math.abs(scene_x_1072);let scene_v_1077:f64=scene_y_1073;
if(($logical12198=(scene_ax_1075 > f64(scene_l_1043)),$logical12198?true:(Math.abs(scene_v_1077) > f64(scene_BH_1015))))return NaN;
let scene_e_1079:f64=Math.min((f64(scene_l_1043) - f64(scene_ax_1075)),(f64(scene_BH_1015) - f64(Math.abs(scene_v_1077))));
if((scene_e_1079 < f64(1.0)))return $get12199(scene_Rb_1041,0.0);
if((scene_v_1077 < f64((f64(-(scene_BH_1015)) + f64(2.0)))))return $get12200(scene_Rb_1041,5.0);
if((scene_v_1077 > f64((f64(scene_BH_1015) - f64(2.0)))))return $get12201(scene_Rb_1041,1.0);
if(($logical12204=($logical12203=(($logical12202=(Math.abs((f64((f64(scene_v_1077) + f64(scene_BH_1015))) - f64(2.5))) < f64(0.5)),$logical12202?true:(Math.abs((f64((f64(scene_v_1077) - f64(scene_BH_1015))) + f64(3.5))) < f64(0.5)))),$logical12203?((f64(Math.floor((f64(scene_x_1072) + f64(0.5)))) % f64(3.0)) != 0.0):false),$logical12204?(scene_ax_1075 < f64((f64(scene_l_1043) - f64(3.0)))):false))return $get12205(scene_G_1042,3.0);
return ((scene_v_1077 < f64(-(1.0)))?$get12206(scene_Rb_1041,4.0):$get12207(scene_Rb_1041,3.0));
return NaN;}
function scene_seal_1009(scene_p_1095:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,$arg6:f64=NaN,$arg7:bool=false,scene_k_1103:f64=NaN):void{scene_G_1096=$arg1;scene_x_1097=$arg2;scene_y_1098=$arg3;scene_r_1099=$arg4;scene_sx_1100=$arg5;scene_sy_1101=$arg6;scene_white_1102=$arg7;let scene_M_1105:f64=(f64((f64(scene_r_1099) * f64(1.25))) + f64(2.0));
scene_p_1095.shade((f64(scene_x_1097) - f64((f64(scene_M_1105) * f64(scene_sx_1100)))),(f64(scene_y_1098) - f64((f64(scene_M_1105) * f64(scene_sy_1101)))),(f64(scene_x_1097) + f64((f64(scene_M_1105) * f64(scene_sx_1100)))),(f64(scene_y_1098) + f64((f64(scene_M_1105) * f64(scene_sy_1101)))),scene_fn1110);
if(($logical12208=scene_white_1102,$logical12208?true:(scene_k_1103 <= f64(0.0))))return;
let scene_pts_1126:Array<Array<f64>|null>=$array12209(([[-(5.0),0.0],[-(1.5),3.5],[5.5,-(4.5)]])!,scene_fn1130);
let scene_len1_1136:f64=hypot((f64($get12210($get12211(scene_pts_1126,1.0),0.0)) - f64($get12212($get12213(scene_pts_1126,0.0),0.0))),(f64($get12214($get12215(scene_pts_1126,1.0),1.0)) - f64($get12216($get12217(scene_pts_1126,0.0),1.0))));let scene_len2_1138:f64=hypot((f64($get12218($get12219(scene_pts_1126,2.0),0.0)) - f64($get12220($get12221(scene_pts_1126,1.0),0.0))),(f64($get12222($get12223(scene_pts_1126,2.0),1.0)) - f64($get12224($get12225(scene_pts_1126,1.0),1.0))));
let scene_done_1140:f64=(f64(scene_k_1103) * f64(((f64(scene_len1_1136) + f64(scene_len2_1138)))));let scene_segs_1142:Array<Record10337>=[$tuple12226($get12227(scene_pts_1126,0.0),$get12228(scene_pts_1126,1.0),Math.min(1.0,(f64(scene_done_1140) / f64(scene_len1_1136)))),$tuple12229($get12230(scene_pts_1126,1.0),$get12231(scene_pts_1126,2.0),clamp((f64(((f64(scene_done_1140) - f64(scene_len1_1136)))) / f64(scene_len2_1138))))];
{const $items12232=[[4.2,$get12235(scene_G_1096,0.0)],[2.4,WHITE]];for(let $i12233:i32=0;$i12233<$items12232.length;$i12233++){const $bind12234:Array<f64>=$items12232[$i12233];let scene_w_1145:f64=$bind12234[0];let scene_c_1147:f64=$bind12234[1];{const $items12236=scene_segs_1142;for(let $i12237:i32=0;$i12237<$items12236.length;$i12237++){const $bind12238:Record10337=$items12236[$i12237];let scene_a_1150:Array<f64>|null=$bind12238.v0;let scene_b_1152:Array<f64>|null=$bind12238.v1;let scene_u_1154:f64=$bind12238.v2;if((scene_u_1154 > f64(0.0)))scene_p_1095.beam($get12239(scene_a_1150,0.0),$get12240(scene_a_1150,1.0),(f64($get12241(scene_a_1150,0.0)) + f64((f64(((f64($get12242(scene_b_1152,0.0)) - f64($get12243(scene_a_1150,0.0))))) * f64(scene_u_1154)))),(f64($get12244(scene_a_1150,1.0)) + f64((f64(((f64($get12245(scene_b_1152,1.0)) - f64($get12246(scene_a_1150,1.0))))) * f64(scene_u_1154)))),scene_w_1145,scene_c_1147);}}}}}
function scene_fn1110(scene_px_1111:f64=NaN,scene_py_1112:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1114:f64=(f64(((f64(scene_px_1111) - f64(scene_x_1097)))) / f64(scene_sx_1100));let scene_dy_1116:f64=(f64(((f64(scene_py_1112) - f64(scene_y_1098)))) / f64(scene_sy_1101));let scene_d_1118:f64=hypot(scene_dx_1114,scene_dy_1116);let scene_an_1120:f64=atan2(scene_dy_1116,scene_dx_1114);let scene_edge_1122:f64=(f64(scene_r_1099) * f64(((f64(1.0) + f64((f64(0.09) * f64(cos((f64(scene_an_1120) * f64(14.0))))))))));
if((scene_d_1118 > f64(scene_edge_1122)))return NaN;
if(scene_white_1102)return (((f64(scene_edge_1122) - f64(scene_d_1118)) < f64(1.0))?$get12247(scene_G_1096,5.0):WHITE);
if(((f64(scene_edge_1122) - f64(scene_d_1118)) < f64(1.0)))return $get12248(scene_G_1096,0.0);
let scene_l_1124:f64=(f64(-(((f64((f64(scene_dx_1114) * f64(0.6))) + f64((f64(scene_dy_1116) * f64(0.8))))))) / f64(scene_r_1099));
if(((f64(scene_edge_1122) - f64(scene_d_1118)) < f64(3.0)))return ((scene_l_1124 > f64(0.3))?$get12249(scene_G_1096,6.0):((scene_l_1124 > f64(-(0.3)))?$get12250(scene_G_1096,5.0):$get12251(scene_G_1096,3.0)));
if((Math.abs((f64(scene_d_1118) - f64((f64(scene_r_1099) * f64(0.66))))) < f64(0.5)))return ((scene_l_1124 > f64(0.0))?$get12252(scene_G_1096,3.0):$get12253(scene_G_1096,2.0));
return ((scene_l_1124 > f64(0.45))?$get12254(scene_G_1096,7.0):((scene_l_1124 > f64(0.1))?$get12255(scene_G_1096,6.0):((scene_l_1124 > f64(-(0.35)))?$get12256(scene_G_1096,5.0):$get12257(scene_G_1096,4.0))));
return NaN;}
function scene_fn1130($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{const $bind12258:Array<f64>=$arg0;let scene_a_1132:f64=$bind12258[0];let scene_b_1134:f64=$bind12258[1];return [(f64(scene_x_1097) + f64((f64(scene_a_1132) * f64(scene_sx_1100)))),(f64(scene_y_1098) + f64((f64(scene_b_1134) * f64(scene_sy_1101))))];
return changetype<Array<f64>>(0);}
function scene_create_1011($arg0:Record1286=changetype<Record1286>(0)):Record10591{scene_o_1159=$arg0;scene_G_1161=fit(scene_o_1159.v_palette,8.0);scene_Rb_1163=fit(scene_o_1159.v_ribbon,7.0);scene_R_1165=new Rng(scene_o_1159.v_seed);
scene_ps_1167=new Particles(scene_R_1165,null,[$get12264(scene_G_1161,7.0),$get12265(scene_G_1161,6.0),$get12266(scene_G_1161,5.0),$get12267(scene_G_1161,3.0)],0);scene_lights_1169=new Lights();
let scene_word_1171:Record8578=shared_spell_836(scene_o_1159.v_text,"mini");scene_TS_1173=2.0;let scene_TW_1175:f64=(f64(scene_word_1171.v_w) * f64(scene_TS_1173));scene_TX_1177=(f64((f64(-(scene_TW_1175)) / f64(2.0))) - f64(4.0));scene_TY_1179=-(5.0);
scene_glyphs_1181=$array12268((scene_word_1171.v_letters)!,scene_fn1185);
scene_sats_1188=$from12271(7.0,scene_fn1193);
scene_t_1197=0.0;scene_stamped_1199=false;scene_popped_1201=false;
scene_end_1203=(f64(2.6) - f64(0.05));
return $object12272(scene_fn1207,scene_fn1223);
return changetype<Record10591>(0);}
function scene_fn1185(scene_Lt_1186:Record8556=changetype<Record8556>(0),$arg1:f64=NaN,$arg2:Array<Record8556>=changetype<Array<Record8556>>(0)):Record8633|null{return scene_Lt_1186.v_g;
return changetype<Record8633>(0);}
function scene_fn1193(scene___1194:f64=NaN,scene_i_1195:f64=NaN):Record10515{return ($object12273((f64((f64(((f64((f64(scene_i_1195) / f64(6.0))) - f64(0.5)))) * f64(140.0))) + f64(scene_R_1165.range(-(6.0),6.0))),(f64(((truth((f64(scene_i_1195) % f64(2.0)))?1.0:-(1.0)))) * f64(scene_R_1165.range(15.0,22.0))),(f64((f64((f64(scene_STAMP_1023) + f64(0.12))) + f64((f64(scene_i_1195) * f64(0.12))))) + f64(scene_R_1165.range(0.0,0.04))),scene_R_1165.range(0.3,0.45),scene_R_1165.range(3.0,6.0)));
return changetype<Record10515>(0);}
function scene_fn1207(scene_dt_1208:f64=NaN):void{(scene_t_1197 += scene_dt_1208);
if(($logical12274=!(scene_stamped_1199),$logical12274?(scene_t_1197 >= f64(scene_STAMP_1023)):false)){(scene_stamped_1199 = true);
scene_lights_1169.add(scene_SX_1025,scene_SY_1027,40.0,$get12275(scene_G_1161,5.0),0.7,0.35);
scene_lights_1169.add(scene_SX_1025,scene_SY_1027,18.0,WHITE,0.7,0.1);
{let scene_i_1210:f64=0.0;for(;(scene_i_1210 < f64(12.0));scene_i_1210++){let scene_an_1212:f64=(f64((f64(((f64(scene_i_1210) / f64(12.0)))) * f64(TAU))) + f64(scene_R_1165.range(-(0.2),0.2)));let scene_sp_1214:f64=(f64(scene_R_1165.range(40.0,80.0)) * f64((((cos(scene_an_1212) > f64(0.0))?0.6:1.0))));
scene_ps_1167.spawn(6.0,(f64(scene_SX_1025) + f64((f64(cos(scene_an_1212)) * f64(11.0)))),(f64(scene_SY_1027) + f64((f64(sin(scene_an_1212)) * f64(11.0)))),(f64(cos(scene_an_1212)) * f64(scene_sp_1214)),(f64((f64(sin(scene_an_1212)) * f64(scene_sp_1214))) * f64(0.7)),scene_R_1165.range(0.25,0.45),[$get12279(scene_G_1161,7.0),$get12280(scene_G_1161,6.0),$get12281(scene_G_1161,5.0)][i32(Math.floor(scene_R_1165.next()*[$get12282(scene_G_1161,7.0),$get12283(scene_G_1161,6.0),$get12284(scene_G_1161,5.0)].length))],(truth((f64(scene_i_1210) % f64(3.0)))?0.6:scene_R_1165.range(1.2,1.8)));}}}
if(($logical12286=($logical12285=(scene_t_1197 > f64(scene_STAMP_1023)),$logical12285?(scene_t_1197 < f64(scene_POPSEAL_1029)):false),$logical12286?scene_R_1165.chance(0.08):false))scene_ps_1167.spawn(6.0,scene_R_1165.range(-(scene_L_1013),scene_L_1013),scene_R_1165.range(-(scene_BH_1015),scene_BH_1015),scene_R_1165.range(-(5.0),5.0),-(scene_R_1165.range(8.0,20.0)),Math.min(scene_R_1165.range(0.4,0.8),(f64(scene_end_1203) - f64(scene_t_1197))),[$get12289(scene_G_1161,6.0),$get12290(scene_G_1161,5.0)][i32(Math.floor(scene_R_1165.next()*[$get12291(scene_G_1161,6.0),$get12292(scene_G_1161,5.0)].length))],0.6);
if(($logical12293=!(scene_popped_1201),$logical12293?(scene_t_1197 >= f64((f64(scene_POPSEAL_1029) + f64(0.05)))):false)){(scene_popped_1201 = true);
scene_lights_1169.add(scene_SX_1025,scene_SY_1027,30.0,$get12294(scene_G_1161,6.0),0.6,0.2);
{let scene_i_1216:f64=0.0;for(;(scene_i_1216 < f64(8.0));scene_i_1216++){let scene_an_1218:f64=scene_R_1165.range(0.0,TAU);let scene_sp_1220:f64=scene_R_1165.range(40.0,90.0);
scene_ps_1167.spawn(6.0,(f64(scene_SX_1025) + f64((f64(cos(scene_an_1218)) * f64(6.0)))),(f64(scene_SY_1027) + f64((f64(sin(scene_an_1218)) * f64(6.0)))),(f64(cos(scene_an_1218)) * f64(scene_sp_1220)),(f64(sin(scene_an_1218)) * f64(scene_sp_1220)),Math.min(scene_R_1165.range(0.25,0.4),(f64(scene_end_1203) - f64(scene_t_1197))),[$get12297(scene_G_1161,7.0),$get12298(scene_G_1161,6.0)][i32(Math.floor(scene_R_1165.next()*[$get12299(scene_G_1161,7.0),$get12300(scene_G_1161,6.0)].length))],(truth((f64(scene_i_1216) % f64(2.0)))?0.6:1.5));}}}
scene_ps_1167.update(scene_dt_1208);
scene_lights_1169.update(scene_dt_1208);}
function scene_fn1223(scene_p_1224:Writer=changetype<Writer>(0)):void{const $bind12301:Array<f64>=shared_shake_840(scene_t_1197,2.0,scene_STAMP_1023,0.18,scene_o_1159.v_seed);scene_jx_1227=$bind12301[0];scene_jy_1229=$bind12301[1];
scene_l_1231=(f64(scene_L_1013) * f64((((scene_t_1197 < f64(scene_ROLL_1031))?ease_outCubic(numbers_seg_397(scene_t_1197,0.0,scene_OPEN_1017)):(f64(1.0) - f64(ease_inCubic(numbers_seg_397(scene_t_1197,scene_ROLL_1031,(f64(scene_ROLL_1031) + f64(0.26))))))))));
let scene_tails_1233:f64=(f64(numbers_seg_397(scene_t_1197,(f64(scene_OPEN_1017) - f64(0.02)),(f64(scene_OPEN_1017) + f64(0.12)))) * f64((((scene_t_1197 < f64(scene_ROLL_1031))?1.0:0.0))));
let scene_sh_1235:f64=numbers_seg_397(scene_t_1197,1.2,1.5);let scene_shine_1237:f64=(($logical12302=(scene_sh_1235 > f64(0.0)),$logical12302?(scene_sh_1235 < f64(1.0)):false)?(f64((f64(-(scene_L_1013)) - f64(10.0))) + f64((f64(((f64((f64(2.0) * f64(scene_L_1013))) + f64(20.0)))) * f64(scene_sh_1235)))):0.0);
scene_ribbon_1007(scene_p_1224,scene_Rb_1163,scene_G_1161,scene_l_1231,ease_outBack(scene_tails_1233,2.0),scene_t_1197);
if((scene_shine_1237 != null)){let scene_y_1239:f64=(f64(-(scene_BH_1015)) + f64(1.0));for(;(scene_y_1239 < f64(scene_BH_1015));scene_y_1239++){let scene_x_1241:f64=(f64(scene_shine_1237) + f64((f64(((f64(scene_y_1239) + f64(scene_BH_1015)))) * f64(0.6))));
if((Math.abs(scene_x_1241) < f64((f64(scene_l_1231) - f64(2.0)))))((scene_p_1224.px(scene_x_1241,scene_y_1239,$get12303(scene_Rb_1163,6.0)) , scene_p_1224.px((f64(scene_x_1241) + f64(1.0)),scene_y_1239,$get12304(scene_Rb_1163,5.0))));}}
scene_items_1243=[];
$array12305((scene_glyphs_1181)!,scene_fn1248);
shared_drawWord_838(scene_p_1224,scene_items_1243,$object12306([$get12307(scene_G_1161,4.0),$get12308(scene_G_1161,5.0),$get12309(scene_G_1161,6.0),$get12310(scene_G_1161,7.0)],WHITE,$get12311(scene_G_1161,3.0),$get12312(scene_Rb_1163,0.0),$get12313(scene_Rb_1163,1.0)));
let scene_dk_1258:f64=numbers_seg_397(scene_t_1197,(f64(scene_STAMP_1023) - f64(0.12)),scene_STAMP_1023);let scene_pk_1260:f64=(f64(scene_t_1197) - f64(scene_POPSEAL_1029));
if(($logical12314=(scene_dk_1258 > f64(0.0)),$logical12314?(scene_pk_1260 < f64(0.08)):false)){let scene_fall_1262:f64=(f64(1.0) - f64(ease_inQuad(scene_dk_1258)));let scene_sq_1264:f64=(f64(exp((f64(-(((f64(scene_t_1197) - f64(scene_STAMP_1023))))) * f64(30.0)))) * f64((((scene_t_1197 >= f64(scene_STAMP_1023))?1.0:0.0))));
let scene_s_1266:f64=(f64(1.0) + f64((f64(0.8) * f64(scene_fall_1262))));let scene_sx_1268:f64=(f64(scene_s_1266) * f64(((f64(1.0) + f64((f64(0.2) * f64(scene_sq_1264)))))));let scene_sy_1270:f64=(f64(scene_s_1266) * f64(((f64(1.0) - f64((f64(0.2) * f64(scene_sq_1264)))))));
if((scene_pk_1260 > f64(0.0)))((scene_sx_1268 = (scene_sy_1270 = (f64(1.0) + f64((f64(0.3) * f64(((f64(scene_pk_1260) / f64(0.08))))))))));
let scene_white_1272:bool=($logical12316=(($logical12315=(scene_t_1197 >= f64(scene_STAMP_1023)),$logical12315?(scene_t_1197 < f64((f64(scene_STAMP_1023) + f64(0.05)))):false)),$logical12316?true:(scene_pk_1260 > f64(0.0)));
if((scene_dk_1258 < f64(1.0)))scene_p_1224.ellipse(scene_SX_1025,(f64(scene_SY_1027) + f64(12.0)),(f64(10.0) * f64(((f64(1.0) - f64((f64(0.3) * f64(scene_fall_1262))))))),2.0,$get12317(scene_Rb_1163,0.0),(f64(0.5) * f64(scene_dk_1258)));
scene_seal_1009(scene_p_1224,scene_G_1161,(f64(scene_SX_1025) + f64(scene_jx_1227)),(f64((f64(scene_SY_1027) - f64((f64(14.0) * f64(scene_fall_1262))))) + f64(scene_jy_1229)),11.0,scene_sx_1268,scene_sy_1270,scene_white_1272,numbers_seg_397(scene_t_1197,(f64(scene_STAMP_1023) + f64(0.08)),(f64(scene_STAMP_1023) + f64(0.24))));
scene_p_1224.glow(scene_SX_1025,scene_SY_1027,22.0,$get12318(scene_G_1161,5.0),(f64(0.3) + f64(((scene_white_1272?0.4:0.0)))));}
scene_rk_1274=(f64(((f64(scene_t_1197) - f64(scene_STAMP_1023)))) / f64(0.3));
scene_rr_1276=(f64(12.0) + f64((f64(13.0) * f64(ease_outCubic(scene_rk_1274)))));
if(($logical12319=(scene_rk_1274 > f64(0.0)),$logical12319?(scene_rk_1274 < f64(1.0)):false))scene_p_1224.ellipseAlpha(scene_SX_1025,scene_SY_1027,(f64(scene_rr_1276) * f64(1.15)),scene_rr_1276,((scene_rk_1274 < f64(0.3))?WHITE:$get12320(scene_G_1161,5.0)),scene_fn1280);
{const $items12321=scene_sats_1188;for(let $i12322:i32=0;$i12322<$items12321.length;$i12322++){let scene_s_1283:Record10515=$items12321[$i12322];{let scene_u_1285:f64=(f64(((f64(scene_t_1197) - f64(scene_s_1283.v_t0)))) / f64(scene_s_1283.v_dur));
if(($logical12323=(scene_u_1285 > f64(0.0)),$logical12323?(scene_u_1285 < f64(1.0)):false))sparkle(scene_p_1224,scene_s_1283.v_x,scene_s_1283.v_y,(f64(scene_s_1283.v_L) * f64(pow(sin((f64(scene_u_1285) * f64(Math.PI))),0.7))),$get12324(scene_G_1161,6.0),$get12325(scene_G_1161,5.0),0.5);}}}
scene_ps_1167.draw();
scene_p_1224.glow(0.0,0.0,76.0,$get12326(scene_G_1161,4.0),(f64((f64(0.2) * f64(numbers_seg_397(scene_t_1197,0.2,0.5)))) * f64(((f64(1.0) - f64(numbers_seg_397(scene_t_1197,scene_ROLL_1031,(f64(scene_ROLL_1031) + f64(0.2)))))))));
scene_lights_1169.draw();}
function scene_fn1248(scene_Lt_1249:Record8556=changetype<Record8556>(0),scene_i_1250:f64=NaN,$arg2:Array<Record8556>=changetype<Array<Record8556>>(0)):void{let scene_u_1252:f64=(f64(scene_t_1197) - f64(((f64(scene_TYPE_1019) + f64((f64(scene_i_1250) * f64(scene_STEP_1021)))))));let scene_x_1254:f64=(f64((f64(scene_TX_1177) + f64((f64(scene_Lt_1249.v_x) * f64(scene_TS_1173))))) + f64(scene_jx_1227));
if(($logical12327=(scene_u_1252 < f64(0.0)),$logical12327?true:(Math.abs((f64(scene_x_1254) + f64(scene_Lt_1249.v_w))) > f64((f64(scene_l_1231) - f64(3.0))))))return;
let scene_s_1256:f64=((scene_u_1252 < f64(0.035))?2.6:scene_TS_1173);
scene_items_1243.push($object12328(scene_Lt_1249.v_g,(f64(scene_x_1254) - f64((f64(((f64(((f64(scene_s_1256) - f64(scene_TS_1173)))) * f64(scene_Lt_1249.v_w)))) / f64(2.0)))),(f64((f64(scene_TY_1179) + f64(scene_jy_1229))) - f64((f64(((f64(((f64(scene_s_1256) - f64(scene_TS_1173)))) * f64(5.0)))) / f64(2.0)))),scene_s_1256,scene_s_1256,((scene_u_1252 < f64(0.07))?1.0:0.0)));}
function scene_fn1280(scene_d_1281:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_1281 > f64((f64(1.0) - f64((f64(1.4) / f64(scene_rr_1276))))))?(f64(1.2) - f64(scene_rk_1274)):0.0));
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
let support_PF_615:Record1854=$object12330(1.0,2.0,4.0);
let support_B_617:Record1866=$object12331(0.0,1.0,2.0);
let shared_FONTS_842:Record3097=$object12332($object12333(5.0,2.0,1.0,$object12334($object12335(3.0,[[true,true,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object12336(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12337(3.0,[[true,true,false],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object12338(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,true],[true,true,false]]),$object12339(3.0,[[true,false,true],[true,false,true],[true,true,true],[false,false,true],[false,false,true]]),$object12340(3.0,[[true,true,true],[true,false,false],[true,true,false],[false,false,true],[true,true,false]]),$object12341(3.0,[[false,true,true],[true,false,false],[true,true,true],[true,false,true],[true,true,true]]),$object12342(3.0,[[true,true,true],[false,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object12343(3.0,[[true,true,true],[true,false,true],[true,true,true],[true,false,true],[true,true,true]]),$object12344(3.0,[[true,true,true],[true,false,true],[true,true,true],[false,false,true],[true,true,false]]),$object12345(3.0,[[false,true,false],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object12346(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,true,false]]),$object12347(3.0,[[false,true,true],[true,false,false],[true,false,false],[true,false,false],[false,true,true]]),$object12348(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,true,false]]),$object12349(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,true,true]]),$object12350(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,false,false]]),$object12351(3.0,[[false,true,true],[true,false,false],[true,false,true],[true,false,true],[false,true,true]]),$object12352(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object12353(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12354(3.0,[[false,false,true],[false,false,true],[false,false,true],[true,false,true],[false,true,false]]),$object12355(3.0,[[true,false,true],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object12356(3.0,[[true,false,false],[true,false,false],[true,false,false],[true,false,false],[true,true,true]]),$object12357(3.0,[[true,false,true],[true,true,true],[true,true,true],[true,false,true],[true,false,true]]),$object12358(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,false,true]]),$object12359(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object12360(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,false],[true,false,false]]),$object12361(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,true,false],[false,true,true]]),$object12362(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object12363(3.0,[[false,true,true],[true,false,false],[false,true,false],[false,false,true],[true,true,false]]),$object12364(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false]]),$object12365(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object12366(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object12367(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,true,true],[true,false,true]]),$object12368(3.0,[[true,false,true],[true,false,true],[false,true,false],[true,false,true],[true,false,true]]),$object12369(3.0,[[true,false,true],[true,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object12370(3.0,[[true,true,true],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object12371(3.0,[[false,false,false],[false,true,false],[true,true,true],[false,true,false],[false,false,false]]),$object12372(3.0,[[false,false,false],[false,false,false],[true,true,true],[false,false,false],[false,false,false]]),$object12373(1.0,[[true],[true],[true],[false],[true]]),$object12374(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,false],[false,true,false]]),$object12375(1.0,[[false],[false],[false],[false],[true]]),$object12376(2.0,[[false,false],[false,false],[false,false],[false,true],[true,false]]),$object12377(1.0,[[false],[true],[false],[true],[false]]),$object12378(3.0,[[false,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,false]]),$object12379(3.0,[[true,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,true]]),$object12380(3.0,[[false,false,false],[true,false,true],[false,true,false],[true,false,true],[false,false,false]]),$object12381(3.0,[[true,false,true],[false,true,false],[true,false,true],[false,false,false],[false,false,false]]),$object12382(1.0,[[true],[true],[false],[false],[false]]),$object12383(2.0,[[false,true],[true,false],[true,false],[true,false],[false,true]]),$object12384(2.0,[[true,false],[false,true],[false,true],[false,true],[true,false]]),$object12385(3.0,[[false,false,true],[false,true,false],[true,false,false],[false,true,false],[false,false,true]]),$object12386(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,true,false],[true,false,false]]),$object12387(3.0,[[false,false,false],[true,true,true],[false,false,false],[true,true,true],[false,false,false]]),$object12388(3.0,[[false,false,false],[false,false,false],[false,false,false],[false,false,false],[true,true,true]]),$object12389(3.0,[[true,false,true],[true,true,true],[true,false,true],[true,true,true],[true,false,true]]))),$object12390(7.0,3.0,1.0,$object12391($object12392(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,true,true],[true,false,true,false,true],[true,true,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12393(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12394(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,true,true,true,true]]),$object12395(5.0,[[true,true,true,true,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,true,false],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12396(5.0,[[false,false,false,true,false],[false,false,true,true,false],[false,true,false,true,false],[true,false,false,true,false],[true,true,true,true,true],[false,false,false,true,false],[false,false,false,true,false]]),$object12397(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12398(5.0,[[false,false,true,true,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12399(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[false,true,false,false,false],[false,true,false,false,false]]),$object12400(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12401(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,true,true,false,false]]),$object12402(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12403(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object12404(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,true],[false,true,true,true,false]]),$object12405(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object12406(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object12407(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object12408(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true]]),$object12409(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12410(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12411(5.0,[[false,false,true,true,true],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[true,false,false,true,false],[false,true,true,false,false]]),$object12412(5.0,[[true,false,false,false,true],[true,false,false,true,false],[true,false,true,false,false],[true,true,false,false,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object12413(5.0,[[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object12414(5.0,[[true,false,false,false,true],[true,true,false,true,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12415(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,true,false,false,true],[true,false,true,false,true],[true,false,false,true,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12416(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12417(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object12418(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,false,true,false],[false,true,true,false,true]]),$object12419(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object12420(5.0,[[false,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[false,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,true,true,true,false]]),$object12421(5.0,[[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object12422(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12423(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false]]),$object12424(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,true,false,true],[false,true,false,true,false]]),$object12425(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true],[true,false,false,false,true]]),$object12426(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object12427(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object12428(1.0,[[true],[true],[true],[true],[true],[false],[true]]),$object12429(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,false,false],[false,false,true,false,false]]),$object12430(5.0,[[false,false,false,false,false],[false,false,true,false,false],[false,false,true,false,false],[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,false,false,false]]),$object12431(4.0,[[false,false,false,false],[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false],[false,false,false,false]]),$object12432(1.0,[[false],[false],[false],[false],[false],[false],[true]]),$object12433(2.0,[[false,false],[false,false],[false,false],[false,false],[false,false],[false,true],[true,false]]),$object12434(1.0,[[false],[false],[true],[false],[false],[true],[false]]),$object12435(5.0,[[false,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object12436(5.0,[[true,true,false,false,false],[true,true,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,true,true],[false,false,false,true,true]]),$object12437(5.0,[[false,false,false,false,false],[false,false,false,false,false],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true]]),$object12438(5.0,[[false,false,false,false,false],[false,false,true,false,false],[true,false,true,false,true],[false,true,true,true,false],[true,false,true,false,true],[false,false,true,false,false],[false,false,false,false,false]]),$object12439(1.0,[[true],[true],[false],[false],[false],[false],[false]]),$object12440(4.0,[[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true]]),$object12441(4.0,[[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false]]),$object12442(4.0,[[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false]]),$object12443(3.0,[[false,false,true],[false,true,false],[true,false,false],[true,false,false],[true,false,false],[false,true,false],[false,false,true]]),$object12444(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,false,true],[false,false,true],[false,true,false],[true,false,false]]),$object12445(5.0,[[false,true,false,true,false],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[false,true,false,true,false]]))));
let shared_ids_863:Int16Array=new Int16Array(i32(4096.0));let shared_edges_865:Uint8Array=new Uint8Array(i32(4096.0));
let scene_L_1013:f64=66.0;let scene_BH_1015:f64=8.0;let scene_OPEN_1017:f64=0.32;let scene_TYPE_1019:f64=0.2;let scene_STEP_1021:f64=0.036;let scene_STAMP_1023:f64=0.95;let scene_SX_1025:f64=64.0;let scene_SY_1027:f64=4.0;let scene_POPSEAL_1029:f64=2.0;let scene_ROLL_1031:f64=2.08;
function $array12068(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object12069():Record473{const r=new Record473();return r;}
function $get12071(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12072(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12074(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12078(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push12079(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object12080():Record514{const r=new Record514();return r;}
function $get12082(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12084(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object12086(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object12089(a0:f64):Record1777{const r=new Record1777();r.v_length=a0;return r;}
function $from12091(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array12093(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12094(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12095(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array12097(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12098(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12099(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12100(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12101(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12102():Record2697{const r=new Record2697();return r;}
function $array12103(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12110(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12112(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $key12115(a:Record3097,k:string):Record3100{if(k=="mini")return a.v_mini;if(k=="big")return a.v_big;return changetype<Record3100>(0);}
function $key12118(a:Record3109,k:string):Record8633|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8633>(0);}
function $key12119(a:Record3109,k:string):Record8633|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8633>(0);}
function $object12122(a0:string,a1:Record8633|null,a2:f64,a3:f64,a4:f64):Record8556{const r=new Record8556();r.v_ch=a0;r.v_g=a1;r.v_x=a2;r.v_w=a3;r.v_h=a4;return r;}
function $object12124(a0:Array<Record8556>,a1:f64,a2:f64):Record8578{const r=new Record8578();r.v_letters=a0;r.v_w=a1;r.v_h=a2;return r;}
function $array12129(a:Array<Record8622|null>,cb:((a0:Record8622|null,a1:f64,a2:Array<Record8622|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get12132(a:Array<Record8622|null>,i:f64):Record8622|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8622>(0);}
function $get12133(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12134(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12135(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12137(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12140(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12148(a:Array<Record8622|null>,i:f64):Record8622|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8622>(0);}
function $get12153(a:Array<Record8622|null>,i:f64):Record8622|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8622>(0);}
function $get12157(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get12159(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store12162(a:Int16Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i32(r);return r;}
function $get12163(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get12164(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get12167(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store12170(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get12171(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get12172(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get12174(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get12180(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12184(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12187(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12188(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12189(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12190(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12194(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12195(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12196(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12197(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12199(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12200(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12201(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12205(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12206(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12207(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array12209(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get12210(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12211(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12212(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12213(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12214(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12215(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12216(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12217(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12218(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12219(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12220(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12221(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12222(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12223(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12224(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12225(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $tuple12226(a0:Array<f64>|null,a1:Array<f64>|null,a2:f64):Record10337{const r=new Record10337();r.v0=a0;r.v1=a1;r.v2=a2;return r;}
function $get12227(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12228(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $tuple12229(a0:Array<f64>|null,a1:Array<f64>|null,a2:f64):Record10337{const r=new Record10337();r.v0=a0;r.v1=a1;r.v2=a2;return r;}
function $get12230(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12231(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12235(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12239(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12240(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12241(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12242(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12243(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12244(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12245(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12246(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12247(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12248(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12249(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12250(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12251(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12252(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12253(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12254(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12255(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12256(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12257(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12260(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12261(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12262(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12263(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12259(a0:Rng,a1:Array<f64>):Record10445{const r=new Record10445();r.v_rng=a0;r.v_sparks=a1;return r;}
function $get12264(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12265(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12266(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12267(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array12268(a:Array<Record8556>,cb:((a0:Record8556,a1:f64,a2:Array<Record8556>)=>Record8633|null)):Array<Record8556>{const out=new Array<Record8556>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $object12269(a0:f64):Record10509{const r=new Record10509();r.v_length=a0;return r;}
function $from12271(n:f64,cb:((a0:f64,a1:f64)=>Record10515)):Array<Record10515>{const out=new Array<Record10515>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object12272(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record10591{const r=new Record10591();r.v_update=a0;r.v_draw=a1;return r;}
function $object12273(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record10515{const r=new Record10515();r.v_x=a0;r.v_y=a1;r.v_t0=a2;r.v_dur=a3;r.v_L=a4;return r;}
function $get12275(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12276(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12277(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12278(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12279(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12280(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12281(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12282(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12283(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12284(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12287(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12288(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12289(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12290(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12291(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12292(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12294(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12295(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12296(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12297(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12298(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12299(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12300(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12303(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12304(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array12305(a:Array<Record8556>,cb:((a0:Record8556,a1:f64,a2:Array<Record8556>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get12307(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12308(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12309(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12310(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12311(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12312(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12313(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12306(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64):Record867{const r=new Record867();r.v_fill=a0;r.v_edge=a1;r.v_under=a2;r.v_outline=a3;r.v_shadow=a4;return r;}
function $get12317(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12318(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12320(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12324(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12325(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12326(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12328(a0:Record8633|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record8622|null{const r=new Record8622();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_sx=a3;r.v_sy=a4;r.v_flash=a5;return r;}
function $object12330(a0:f64,a1:f64,a2:f64):Record1854{const r=new Record1854();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object12331(a0:f64,a1:f64,a2:f64):Record1866{const r=new Record1866();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object12335(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12336(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12337(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12338(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12339(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12340(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12341(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12342(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12343(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12344(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12345(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12346(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12347(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12348(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12349(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12350(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12351(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12352(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12353(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12354(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12355(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12356(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12357(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12358(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12359(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12360(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12361(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12362(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12363(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12364(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12365(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12366(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12367(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12368(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12369(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12370(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12371(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12372(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12373(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12374(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12375(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12376(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12377(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12378(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12379(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12380(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12381(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12382(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12383(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12384(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12385(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12386(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12387(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12388(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12389(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12334(a0:Record8633|null,a1:Record8633|null,a2:Record8633|null,a3:Record8633|null,a4:Record8633|null,a5:Record8633|null,a6:Record8633|null,a7:Record8633|null,a8:Record8633|null,a9:Record8633|null,a10:Record8633|null,a11:Record8633|null,a12:Record8633|null,a13:Record8633|null,a14:Record8633|null,a15:Record8633|null,a16:Record8633|null,a17:Record8633|null,a18:Record8633|null,a19:Record8633|null,a20:Record8633|null,a21:Record8633|null,a22:Record8633|null,a23:Record8633|null,a24:Record8633|null,a25:Record8633|null,a26:Record8633|null,a27:Record8633|null,a28:Record8633|null,a29:Record8633|null,a30:Record8633|null,a31:Record8633|null,a32:Record8633|null,a33:Record8633|null,a34:Record8633|null,a35:Record8633|null,a36:Record8633|null,a37:Record8633|null,a38:Record8633|null,a39:Record8633|null,a40:Record8633|null,a41:Record8633|null,a42:Record8633|null,a43:Record8633|null,a44:Record8633|null,a45:Record8633|null,a46:Record8633|null,a47:Record8633|null,a48:Record8633|null,a49:Record8633|null,a50:Record8633|null,a51:Record8633|null,a52:Record8633|null,a53:Record8633|null,a54:Record8633|null):Record3109{const r=new Record3109();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u2b_=a36;r.v__u2d_=a37;r.v__u21_=a38;r.v__u3f_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u28_=a48;r.v__u29_=a49;r.v__u3c_=a50;r.v__u3e_=a51;r.v__u3d_=a52;r.v__=a53;r.v__u23_=a54;return r;}
function $object12333(a0:f64,a1:f64,a2:f64,a3:Record3109):Record3100{const r=new Record3100();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object12392(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12393(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12394(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12395(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12396(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12397(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12398(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12399(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12400(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12401(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12402(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12403(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12404(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12405(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12406(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12407(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12408(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12409(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12410(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12411(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12412(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12413(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12414(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12415(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12416(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12417(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12418(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12419(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12420(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12421(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12422(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12423(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12424(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12425(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12426(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12427(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12428(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12429(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12430(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12431(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12432(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12433(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12434(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12435(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12436(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12437(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12438(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12439(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12440(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12441(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12442(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12443(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12444(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12445(a0:f64,a1:Array<Array<bool>|null>):Record8633|null{const r=new Record8633();r.v_w=a0;r.v_rows=a1;return r;}
function $object12391(a0:Record8633|null,a1:Record8633|null,a2:Record8633|null,a3:Record8633|null,a4:Record8633|null,a5:Record8633|null,a6:Record8633|null,a7:Record8633|null,a8:Record8633|null,a9:Record8633|null,a10:Record8633|null,a11:Record8633|null,a12:Record8633|null,a13:Record8633|null,a14:Record8633|null,a15:Record8633|null,a16:Record8633|null,a17:Record8633|null,a18:Record8633|null,a19:Record8633|null,a20:Record8633|null,a21:Record8633|null,a22:Record8633|null,a23:Record8633|null,a24:Record8633|null,a25:Record8633|null,a26:Record8633|null,a27:Record8633|null,a28:Record8633|null,a29:Record8633|null,a30:Record8633|null,a31:Record8633|null,a32:Record8633|null,a33:Record8633|null,a34:Record8633|null,a35:Record8633|null,a36:Record8633|null,a37:Record8633|null,a38:Record8633|null,a39:Record8633|null,a40:Record8633|null,a41:Record8633|null,a42:Record8633|null,a43:Record8633|null,a44:Record8633|null,a45:Record8633|null,a46:Record8633|null,a47:Record8633|null,a48:Record8633|null,a49:Record8633|null,a50:Record8633|null,a51:Record8633|null,a52:Record8633|null,a53:Record8633|null):Record3109{const r=new Record3109();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u21_=a36;r.v__u3f_=a37;r.v__u2b_=a38;r.v__u2d_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u3c_=a48;r.v__u3e_=a49;r.v__u3d_=a50;r.v__u28_=a51;r.v__u29_=a52;r.v__u23_=a53;return r;}
function $object12390(a0:f64,a1:f64,a2:f64,a3:Record3109):Record3100{const r=new Record3100();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object12332(a0:Record3100,a1:Record3100):Record3097{const r=new Record3097();r.v_mini=a0;r.v_big=a1;return r;}
function $object12447(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1911|null,a12:f64,a13:f64):Record1911|null{const r=new Record1911();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get12449(a:Array<Record1911|null>,i:f64):Record1911|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1911>(0);}
function $array12456(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12458(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12459(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12460(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12461(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12462(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12463():Record1876{const r=new Record1876();return r;}
let savedFx:Record10591=changetype<Record10591>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1286();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_ribbon=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30])))];o.v_text=parameterText(0);o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1011(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
