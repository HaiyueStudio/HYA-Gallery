// Native port of ui/coin-collect; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1767{v_length:f64=NaN;}
class Record2687{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3087{v_mini:Record3090=changetype<Record3090>(0);v_big:Record3090=changetype<Record3090>(0);}
class Record3090{v_h:f64=NaN;v_space:f64=NaN;v_gap:f64=NaN;v_glyphs:Record3099=changetype<Record3099>(0);}
class Record8546{v_ch:string="";v_g:Record8623|null=changetype<Record8623>(0);v_x:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;}
class Record3099{v_0:Record8623|null=changetype<Record8623>(0);v_1:Record8623|null=changetype<Record8623>(0);v_2:Record8623|null=changetype<Record8623>(0);v_3:Record8623|null=changetype<Record8623>(0);v_4:Record8623|null=changetype<Record8623>(0);v_5:Record8623|null=changetype<Record8623>(0);v_6:Record8623|null=changetype<Record8623>(0);v_7:Record8623|null=changetype<Record8623>(0);v_8:Record8623|null=changetype<Record8623>(0);v_9:Record8623|null=changetype<Record8623>(0);v_A:Record8623|null=changetype<Record8623>(0);v_B:Record8623|null=changetype<Record8623>(0);v_C:Record8623|null=changetype<Record8623>(0);v_D:Record8623|null=changetype<Record8623>(0);v_E:Record8623|null=changetype<Record8623>(0);v_F:Record8623|null=changetype<Record8623>(0);v_G:Record8623|null=changetype<Record8623>(0);v_H:Record8623|null=changetype<Record8623>(0);v_I:Record8623|null=changetype<Record8623>(0);v_J:Record8623|null=changetype<Record8623>(0);v_K:Record8623|null=changetype<Record8623>(0);v_L:Record8623|null=changetype<Record8623>(0);v_M:Record8623|null=changetype<Record8623>(0);v_N:Record8623|null=changetype<Record8623>(0);v_O:Record8623|null=changetype<Record8623>(0);v_P:Record8623|null=changetype<Record8623>(0);v_Q:Record8623|null=changetype<Record8623>(0);v_R:Record8623|null=changetype<Record8623>(0);v_S:Record8623|null=changetype<Record8623>(0);v_T:Record8623|null=changetype<Record8623>(0);v_U:Record8623|null=changetype<Record8623>(0);v_V:Record8623|null=changetype<Record8623>(0);v_W:Record8623|null=changetype<Record8623>(0);v_X:Record8623|null=changetype<Record8623>(0);v_Y:Record8623|null=changetype<Record8623>(0);v_Z:Record8623|null=changetype<Record8623>(0);v__u2b_:Record8623|null=changetype<Record8623>(0);v__u2d_:Record8623|null=changetype<Record8623>(0);v__u21_:Record8623|null=changetype<Record8623>(0);v__u3f_:Record8623|null=changetype<Record8623>(0);v__u2e_:Record8623|null=changetype<Record8623>(0);v__u2c_:Record8623|null=changetype<Record8623>(0);v__u3a_:Record8623|null=changetype<Record8623>(0);v__u2f_:Record8623|null=changetype<Record8623>(0);v__u25_:Record8623|null=changetype<Record8623>(0);v_x:Record8623|null=changetype<Record8623>(0);v__u2a_:Record8623|null=changetype<Record8623>(0);v__u27_:Record8623|null=changetype<Record8623>(0);v__u28_:Record8623|null=changetype<Record8623>(0);v__u29_:Record8623|null=changetype<Record8623>(0);v__u3c_:Record8623|null=changetype<Record8623>(0);v__u3e_:Record8623|null=changetype<Record8623>(0);v__u3d_:Record8623|null=changetype<Record8623>(0);v__:Record8623|null=changetype<Record8623>(0);v__u23_:Record8623|null=changetype<Record8623>(0);}
class Record8623{v_rows:Array<Array<bool>|null>=changetype<Array<Array<bool>|null>>(0);v_w:f64=NaN;}
class Record8568{v_letters:Array<Record8546>=changetype<Array<Record8546>>(0);v_w:f64=NaN;v_h:f64=NaN;}
class Record8612{v_g:Record8623|null=changetype<Record8623>(0);v_sy:f64=NaN;v_sx:f64=NaN;v_slant:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_flash:f64=NaN;v_a:f64=NaN;}
class Record867{v_ow:f64=NaN;v_fill:Array<f64>=changetype<Array<f64>>(0);v_shine:f64=NaN;v_glint:f64=NaN;v_shineY:f64=NaN;v_edge:f64=NaN;v_under:f64=NaN;v_outline:f64=NaN;v_shadow:f64=NaN;}
class Record993{v_outline:f64=NaN;v_rim:f64=NaN;v_low:f64=NaN;v_top:f64=NaN;v_body:f64=NaN;}
class Record994{v_r:f64=NaN;v_a:f64=NaN;v_shine:f64=NaN;}
class Record1276{v_palette:Array<f64>=changetype<Array<f64>>(0);v_count:f64=NaN;v_from:f64=NaN;v_seed:f64=NaN;}
class Record9991{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record10029{v_length:f64=NaN;}
class Record10051{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_ph:f64=NaN;v_spin:f64=NaN;v_state:f64=NaN;v_t0:f64=NaN;v_fx:f64=NaN;v_fy:f64=NaN;v_trail:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_bob:f64=NaN;}
class Record10134{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1901|null>=changetype<Array<Record1901|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1866=$object12540()){(this.v_list = []);
(this.v_ground = ($nullish12541=support_opts_625.v_ground,($nullish12541==null?(support_fn628):$nullish12541)));}
add(support_b_635:Record1901|null=changetype<Record1901>(0)):void{let support_life_637:f64=($nullish12523=support_b_635!.v_life,(isNaN($nullish12523)?1.0:$nullish12523));
this.v_list.push($object12524(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1901|null=$get12526(this.v_list,support_i_649);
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
if(($logical12528=($logical12527=(support_b_651!.v_g <= f64(0.0)),$logical12527?true:(support_b_651!.v_y < f64(support_floor_653))),$logical12528?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical12529=(support_b_651!.v_bounce > f64(0.0)),$logical12529?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items12530=this.v_list;for(let $i12531:i32=0;$i12531<$items12530.length;$i12531++){let support_b_663:Record1901|null=$items12530[$i12531];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array12533(((($nullish12534=support_b_663!.v_ramp,($nullish12534==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish12534))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get12535(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get12536(support_R_673,(f64(support_n_675) - f64(1.0))):$get12537(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get12538(support_R_673,(f64(support_n_675) - f64(3.0))):$get12539(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1844{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1856{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1901{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1866{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical12183:bool=false;
let $logical12192:f64=NaN;
let $logical12193:f64=NaN;
let $logical12212:bool=false;
let $nullish12220:f64=NaN;
let $nullish12221:f64=NaN;
let $logical12222:bool=false;
let $logical12223:bool=false;
let $logical12224:bool=false;
let $logical12225:bool=false;
let $logical12227:bool=false;
let $logical12229:bool=false;
let $logical12230:bool=false;
let $nullish12236:Record8623|null=changetype<Record8623>(0);
let $nullish12237:Record8623|null=changetype<Record8623>(0);
let $nullish12243:f64=NaN;
let $nullish12244:f64=NaN;
let $nullish12246:f64=NaN;
let $nullish12247:f64=NaN;
let $nullish12252:f64=NaN;
let $nullish12254:f64=NaN;
let $logical12255:f64=NaN;
let $logical12257:bool=false;
let $logical12258:bool=false;
let $logical12259:bool=false;
let $nullish12260:f64=NaN;
let $logical12261:bool=false;
let $logical12262:bool=false;
let $logical12263:bool=false;
let $nullish12265:f64=NaN;
let $logical12266:f64=NaN;
let $logical12267:f64=NaN;
let $logical12268:f64=NaN;
let $nullish12270:f64=NaN;
let $nullish12271:f64=NaN;
let $logical12272:bool=false;
let $logical12274:bool=false;
let $logical12276:bool=false;
let $logical12277:bool=false;
let $logical12281:bool=false;
let $logical12282:bool=false;
let $logical12284:bool=false;
let $logical12285:bool=false;
let $logical12289:bool=false;
let $logical12291:bool=false;
let $logical12292:bool=false;
let $logical12293:bool=false;
let $logical12294:bool=false;
let $logical12295:bool=false;
let $logical12299:bool=false;
let $logical12300:bool=false;
let $logical12308:bool=false;
let $logical12310:bool=false;
let $logical12311:bool=false;
let $logical12331:bool=false;
let $logical12344:bool=false;
let $logical12360:bool=false;
let $logical12361:bool=false;
let $logical12366:bool=false;
let $logical12369:bool=false;
let $logical12371:bool=false;
let $logical12372:bool=false;
let $logical12376:bool=false;
let $logical12379:bool=false;
let $logical12380:bool=false;
let $logical12384:bool=false;
let $logical12404:bool=false;
let $nullish12523:f64=NaN;
let $logical12527:bool=false;
let $logical12528:bool=false;
let $logical12529:bool=false;
let $nullish12532:Array<f64>=changetype<Array<f64>>(0);
let $nullish12534:Array<f64>=changetype<Array<f64>>(0);
let $nullish12541:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_ty_1263:f64=NaN;
let scene_x0_1261:f64=NaN;
let scene_s_1251:f64=NaN;
let scene_c_1225:Record10051=changetype<Record10051>(0);
let scene_p_1190:Writer=changetype<Writer>(0);
let scene_flash_1138:f64=NaN;
let scene_bump_1136:f64=NaN;
let scene_count_1134:f64=NaN;
let scene_popped_1132:bool=false;
let scene_t_1130:f64=NaN;
let scene_coins_1119:Array<Record10051>=changetype<Array<Record10051>>(0);
let scene_end_1117:f64=NaN;
let scene_lights_1115:Lights=changetype<Lights>(0);
let scene_ps_1110:Particles=changetype<Particles>(0);
let scene_N_1108:f64=NaN;
let scene_R_1106:Rng=changetype<Rng>(0);
let scene_C_1104:Array<f64>=changetype<Array<f64>>(0);
let scene_ry_1080:f64=NaN;
let scene_rx_1078:f64=NaN;
let scene_white_1076:bool=false;
let scene_y_1073:f64=NaN;
let scene_x_1072:f64=NaN;
let scene_C_1071:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical12183=(numbers_t_415 <= f64(numbers_t0_416)),$logical12183?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array12184((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object12185()):Array<Array<f64>|null>{const $bind12186:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind12186.v_jag)?0.22:$bind12186.v_jag);let shape_depth_485:f64=(isNaN($bind12186.v_depth)?5.0:$bind12186.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get12187(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind12189:Array<f64>|null=$get12188(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind12189![0];let shape_ay_498:f64=$bind12189![1];const $bind12191:Array<f64>|null=$get12190(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind12191![0];let shape_by_503:f64=$bind12191![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push12195(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical12192=shape_L_509,truth($logical12192)?$logical12192:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical12193=shape_L_509,truth($logical12193)?$logical12193:1.0)))))) * f64(shape_off_511))))],$get12194(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object12196()):Array<Array<Array<f64>|null>>{const $bind12197:Record514=$arg2;let shape_count_521:f64=(isNaN($bind12197.v_count)?3.0:$bind12197.v_count);let shape_len_523:f64=(isNaN($bind12197.v_len)?20.0:$bind12197.v_len);let shape_jag_525:f64=(isNaN($bind12197.v_jag)?0.3:$bind12197.v_jag);let shape_spread_527:f64=(isNaN($bind12197.v_spread)?0.9:$bind12197.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind12199:Array<f64>|null=$get12198(shape_path_519,shape_i_533);let shape_x_536:f64=$bind12199![0];let shape_y_538:f64=$bind12199![1];const $bind12201:Array<f64>|null=$get12200(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind12201![0];let shape_py_543:f64=$bind12201![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object12202(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from12207(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array12209((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get12210(support_R_707,(f64(support_n_709) - f64(2.0))):$get12211(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical12212=(support_r_739 <= f64(0.0)),$logical12212?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array12213((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get12214(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get12215(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get12216(support_R_750,(f64(support_n_752) - f64(3.0))):$get12217(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2687=$object12218()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array12219((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish12220=support_opts_786.v_a,(isNaN($nullish12220)?1.0:$nullish12220));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish12221=support_opts_786.v_glint,(isNaN($nullish12221)?-(1.0):$nullish12221));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical12225=($logical12223=($logical12222=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical12222?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical12223?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical12225?true:(($logical12224=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical12224?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get12226(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical12227=(support_glint_805 >= f64(0.0)),$logical12227?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get12228(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical12230=($logical12229=(support_u_816 >= f64(0.0)),$logical12229?(support_u_816 <= f64(1.0)):false),$logical12230?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_spell_836(shared_str_848:string="",shared_font_849:string="big"):Record8568{let shared_F_851:Record3090=$key12231(shared_FONTS_842,shared_font_849);let shared_letters_853:Array<Record8546>=[];
let shared_x_855:f64=0.0;
{const $str12232=shared_str_848;for(let $ch12233:i32=0;$ch12233<$str12232.length;$ch12233++){let shared_ch_857:string=$str12232.charAt($ch12233);{let shared_g_859:Record8623|null=($nullish12237=($nullish12236=$key12234(shared_F_851.v_glyphs,shared_ch_857),($nullish12236==null?$key12235(shared_F_851.v_glyphs,shared_ch_857.toUpperCase()):$nullish12236)),($nullish12237==null?null:$nullish12237));
let shared_w_861:f64=((shared_g_859!=null)?shared_g_859!.v_w:shared_F_851.v_space);
shared_letters_853.push($object12238(shared_ch_857,shared_g_859,shared_x_855,shared_w_861,shared_F_851.v_h));
(shared_x_855 += (f64(shared_w_861) + f64(shared_F_851.v_gap)));}}}
return $object12240(shared_letters_853,Math.max(0.0,(f64(shared_x_855) - f64(shared_F_851.v_gap))),shared_F_851.v_h);
return changetype<Record8568>(0);}
function shared_drawWord_838(shared_p_871:Writer=changetype<Writer>(0),shared_items_872:Array<Record8612|null>=changetype<Array<Record8612|null>>(0),shared_st_873:Record867=changetype<Record867>(0)):void{if(!(truth(shared_items_872.length)))return;
shared_x0_875=Infinity;shared_y0_877=Infinity;shared_x1_879=-(Infinity);shared_y1_881=-(Infinity);
{const $items12241=shared_items_872;for(let $i12242:i32=0;$i12242<$items12241.length;$i12242++){let shared_it_883:Record8612|null=$items12241[$i12242];{let shared_h_885:f64=(f64(shared_it_883!.v_g!.v_rows.length) * f64(shared_it_883!.v_sy));let shared_w_887:f64=(f64(shared_it_883!.v_g!.v_w) * f64(shared_it_883!.v_sx));let shared_sl_889:f64=(f64(Math.abs(($nullish12243=shared_it_883!.v_slant,(isNaN($nullish12243)?0.0:$nullish12243)))) * f64(shared_it_883!.v_g!.v_rows.length));
(shared_x0_875 = Math.min(shared_x0_875,(f64(shared_it_883!.v_x) - f64(shared_sl_889))));
(shared_x1_879 = Math.max(shared_x1_879,(f64((f64(shared_it_883!.v_x) + f64(shared_w_887))) + f64(shared_sl_889))));
(shared_y0_877 = Math.min(shared_y0_877,shared_it_883!.v_y));
(shared_y1_881 = Math.max(shared_y1_881,(f64(shared_it_883!.v_y) + f64(shared_h_885))));}}}
let shared_ow_891:f64=($nullish12244=shared_st_873.v_ow,(isNaN($nullish12244)?1.0:$nullish12244));
(shared_x0_875 = (f64((f64(Math.floor(shared_x0_875)) - f64(1.0))) - f64(shared_ow_891)));
(shared_y0_877 = (f64((f64(Math.floor(shared_y0_877)) - f64(1.0))) - f64(shared_ow_891)));
(shared_x1_879 = (f64((f64(Math.ceil(shared_x1_879)) + f64(2.0))) + f64(shared_ow_891)));
(shared_y1_881 = (f64((f64(Math.ceil(shared_y1_881)) + f64(3.0))) + f64(shared_ow_891)));
shared_W_893=(f64(shared_x1_879) - f64(shared_x0_875));shared_H_895=(f64(shared_y1_881) - f64(shared_y0_877));
if(((f64(shared_W_893) * f64(shared_H_895)) > f64(shared_ids_863.length)))(((shared_ids_863 = new Int16Array(i32((f64((f64(shared_W_893) * f64(shared_H_895))) * f64(2.0)))))) , ((shared_edges_865 = new Uint8Array(i32((f64((f64(shared_W_893) * f64(shared_H_895))) * f64(2.0)))))));
shared_ids_863.fill(i32(0.0));
$array12245((shared_items_872)!,shared_fn900);
let shared_at_945:((a0:f64,a1:f64)=>f64)=shared_fn950;
let shared_F_954:Array<f64>=shared_st_873.v_fill;let shared_nF_956:f64=shared_F_954.length;let shared_shine_958:f64=shared_st_873.v_shine;let shared_glint_960:f64=($nullish12246=shared_st_873.v_glint,(isNaN($nullish12246)?WHITE:$nullish12246));let shared_sy0_962:f64=($nullish12247=shared_st_873.v_shineY,(isNaN($nullish12247)?shared_y0_877:$nullish12247));
{let shared_y_964:f64=shared_y0_877;for(;(shared_y_964 < f64(shared_y1_881));shared_y_964++){let shared_x_966:f64=shared_x0_875;for(;(shared_x_966 < f64(shared_x1_879));shared_x_966++){let shared_id_968:f64=shared_at_945(shared_x_966,shared_y_964);
if(truth(shared_id_968)){let shared_it_970:Record8612|null=$get12248(shared_items_872,(f64(shared_id_968) - f64(1.0)));let shared_v_972:f64=(f64(((f64((f64(shared_y_964) + f64(0.5))) - f64(shared_it_970!.v_y)))) / f64(((f64(shared_it_970!.v_g!.v_rows.length) * f64(shared_it_970!.v_sy)))));
let shared_i_974:f64=Math.min((f64(shared_nF_956) - f64(1.0)),Math.max(0.0,Math.floor((f64(((f64(1.0) - f64(shared_v_972)))) * f64(shared_nF_956)))));
let shared_c_976:f64=$get12249(shared_F_954,shared_i_974);
let shared_e_978:f64=$get12250(shared_edges_865,(f64((f64(((f64(shared_y_964) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_x_966) - f64(shared_x0_875))))));
if(truth(f64(i32(i64(shared_e_978))&i32(i64(1.0)))))(shared_c_976 = ($nullish12252=shared_st_873.v_edge,(isNaN($nullish12252)?$get12251(shared_F_954,(f64(shared_nF_956) - f64(1.0))):$nullish12252)));else if(truth(f64(i32(i64(shared_e_978))&i32(i64(2.0)))))(shared_c_976 = ($nullish12254=shared_st_873.v_under,(isNaN($nullish12254)?$get12253(shared_F_954,0.0):$nullish12254)));else if(($logical12255=f64(i32(i64(shared_e_978))&i32(i64(4.0))),truth($logical12255)?(shared_i_974 < f64((f64(shared_nF_956) - f64(1.0)))):false))(shared_c_976 = $get12256(shared_F_954,(f64(shared_i_974) + f64(1.0))));
if(($logical12257=!isNaN(shared_shine_958),$logical12257?(shared_shine_958 != null):false)){let shared_d_980:f64=Math.abs((f64((f64((f64(shared_x_966) + f64(0.5))) - f64((f64(((f64((f64(shared_y_964) + f64(0.5))) - f64(shared_sy0_962)))) * f64(0.6))))) - f64(shared_shine_958)));
if((shared_d_980 < f64(1.1)))(shared_c_976 = WHITE);else if((shared_d_980 < f64(2.4)))(shared_c_976 = shared_glint_960);}
if(($logical12259=(shared_it_970!.v_flash > f64(0.6)),$logical12259?true:(($logical12258=(shared_it_970!.v_flash > f64(0.25)),$logical12258?(shared_v_972 < f64(0.5)):false))))(shared_c_976 = WHITE);
shared_p_871.dot(shared_x_966,shared_y_964,shared_c_976,($nullish12260=shared_it_970!.v_a,(isNaN($nullish12260)?1.0:$nullish12260)));
continue;}
let shared_n_982:f64=0.0;
{let shared_dy_984:f64=-(shared_ow_891);for(;($logical12261=(shared_dy_984 <= f64(shared_ow_891)),$logical12261?!(truth(shared_n_982)):false);shared_dy_984++){let shared_dx_986:f64=-(shared_ow_891);for(;($logical12262=(shared_dx_986 <= f64(shared_ow_891)),$logical12262?!(truth(shared_n_982)):false);shared_dx_986++)if(($logical12263=(shared_ow_891 < f64(2.0)),$logical12263?true:((f64(Math.abs(shared_dx_986)) + f64(Math.abs(shared_dy_984))) < f64(4.0))))(shared_n_982 = shared_at_945((f64(shared_x_966) + f64(shared_dx_986)),(f64(shared_y_964) + f64(shared_dy_984))));}}
if(truth(shared_n_982)){shared_p_871.dot(shared_x_966,shared_y_964,shared_st_873.v_outline,($nullish12265=$get12264(shared_items_872,(f64(shared_n_982) - f64(1.0)))!.v_a,(isNaN($nullish12265)?1.0:$nullish12265)));
continue;}
let shared_s_988:f64=($logical12267=($logical12266=shared_at_945((f64(shared_x_966) - f64(shared_ow_891)),(f64((f64(shared_y_964) - f64(1.0))) - f64(shared_ow_891))),truth($logical12266)?$logical12266:shared_at_945((f64((f64(shared_x_966) + f64(1.0))) - f64(shared_ow_891)),(f64((f64(shared_y_964) - f64(1.0))) - f64(shared_ow_891)))),truth($logical12267)?$logical12267:shared_at_945((f64(shared_x_966) - f64(shared_ow_891)),(f64(shared_y_964) - f64(shared_ow_891))));
if(truth(($logical12268=shared_s_988,truth($logical12268)?shared_st_873.v_shadow:$logical12268)))shared_p_871.dot(shared_x_966,shared_y_964,shared_st_873.v_shadow,(f64((($nullish12270=$get12269(shared_items_872,(f64(shared_s_988) - f64(1.0)))!.v_a,(isNaN($nullish12270)?1.0:$nullish12270)))) * f64(0.9)));}}}}
function shared_fn900(shared_it_901:Record8612|null=changetype<Record8612>(0),shared_k_902:f64=NaN,$arg2:Array<Record8612|null>=changetype<Array<Record8612|null>>(0)):void{let shared_g_904:Record8623|null=shared_it_901!.v_g;let shared_gh_906:f64=shared_g_904!.v_rows.length;let shared_h_908:f64=(f64(shared_gh_906) * f64(shared_it_901!.v_sy));let shared_bot_910:f64=(f64(shared_it_901!.v_y) + f64(shared_h_908));let shared_sl_912:f64=($nullish12271=shared_it_901!.v_slant,(isNaN($nullish12271)?0.0:$nullish12271));
{let shared_py_914:f64=Math.floor(shared_it_901!.v_y);for(;(shared_py_914 < f64(Math.ceil(shared_bot_910)));shared_py_914++){let shared_gy_916:f64=Math.floor((f64(((f64((f64(shared_py_914) + f64(0.5))) - f64(shared_it_901!.v_y)))) / f64(shared_it_901!.v_sy)));
if(($logical12272=(shared_gy_916 < f64(0.0)),$logical12272?true:(shared_gy_916 >= f64(shared_gh_906))))continue;
let shared_shift_918:f64=round((f64(((f64(((f64((f64(shared_bot_910) - f64(shared_py_914))) - f64(0.5)))) / f64(shared_it_901!.v_sy)))) * f64(shared_sl_912)));
let shared_ry_920:f64=(f64((f64((f64(shared_py_914) + f64(0.5))) - f64(shared_it_901!.v_y))) - f64((f64(shared_gy_916) * f64(shared_it_901!.v_sy))));let shared_row_922:Array<bool>|null=$get12273(shared_g_904!.v_rows,shared_gy_916);
{let shared_px_924:f64=(f64(Math.floor((f64(shared_it_901!.v_x) + f64(shared_shift_918)))) - f64(1.0));for(;(shared_px_924 <= f64(Math.ceil((f64((f64(shared_it_901!.v_x) + f64(shared_shift_918))) + f64((f64(shared_g_904!.v_w) * f64(shared_it_901!.v_sx)))))));shared_px_924++){let shared_fx_926:f64=(f64((f64((f64(shared_px_924) + f64(0.5))) - f64(shared_it_901!.v_x))) - f64(shared_shift_918));shared_gx_928=Math.floor((f64(shared_fx_926) / f64(shared_it_901!.v_sx)));
if(($logical12276=($logical12274=(shared_gx_928 < f64(0.0)),$logical12274?true:(shared_gx_928 >= f64(shared_g_904!.v_w))),$logical12276?true:!($get12275(shared_row_922,shared_gx_928))))continue;
let shared_i_930:f64=(f64((f64(((f64(shared_py_914) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_px_924) - f64(shared_x0_875)))));
if(($logical12277=(shared_i_930 < f64(0.0)),$logical12277?true:(shared_i_930 >= f64((f64(shared_W_893) * f64(shared_H_895))))))continue;
$store12278(shared_ids_863,shared_i_930,(f64(shared_k_902) + f64(1.0)));
let shared_rx_932:f64=(f64(shared_fx_926) - f64((f64(shared_gx_928) * f64(shared_it_901!.v_sx))));let shared_up_934:Array<bool>|null=((shared_gy_916 > f64(0.0))?$get12279(shared_g_904!.v_rows,(f64(shared_gy_916) - f64(1.0))):null);let shared_dn_936:Array<bool>|null=((shared_gy_916 < f64((f64(shared_gh_906) - f64(1.0))))?$get12280(shared_g_904!.v_rows,(f64(shared_gy_916) + f64(1.0))):null);
let shared_open_938:((a0:Array<bool>|null)=>bool)=shared_fn942;
$store12286(shared_edges_865,shared_i_930,f64(i32(i64(f64(i32(i64(((($logical12281=(shared_ry_920 < f64(1.0)),$logical12281?shared_open_938(shared_up_934):false)?1.0:0.0))))|i32(i64(((($logical12282=(shared_ry_920 >= f64((f64(shared_it_901!.v_sy) - f64(1.0)))),$logical12282?shared_open_938(shared_dn_936):false)?2.0:0.0)))))))|i32(i64(((($logical12285=(shared_rx_932 < f64(1.0)),$logical12285?!((($logical12284=(shared_gx_928 > f64(0.0)),$logical12284?$get12283(shared_row_922,(f64(shared_gx_928) - f64(1.0))):false))):false)?4.0:0.0))))));}}}}}
function shared_fn942(shared_r_943:Array<bool>|null=changetype<Array<bool>>(0)):bool{return ($logical12292=!((shared_r_943!=null)),$logical12292?true:(($logical12291=($logical12289=!($get12287(shared_r_943,shared_gx_928)),$logical12289?!($get12288(shared_r_943,(f64(shared_gx_928) - f64(1.0)))):false),$logical12291?!($get12290(shared_r_943,(f64(shared_gx_928) + f64(1.0)))):false)));
return false;}
function shared_fn950(shared_x_951:f64=NaN,shared_y_952:f64=NaN):f64{return ((($logical12295=($logical12294=($logical12293=(shared_x_951 < f64(shared_x0_875)),$logical12293?true:(shared_y_952 < f64(shared_y0_877))),$logical12294?true:(shared_x_951 >= f64(shared_x1_879))),$logical12295?true:(shared_y_952 >= f64(shared_y1_881)))?0.0:$get12296(shared_ids_863,(f64((f64(((f64(shared_y_952) - f64(shared_y0_877)))) * f64(shared_W_893))) + f64(((f64(shared_x_951) - f64(shared_x0_875))))))));
return NaN;}
function shared_panel_840(shared_p_998:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,shared_w_1001:f64=NaN,$arg4:f64=NaN,$arg5:Record993=changetype<Record993>(0),$arg6:Record994=$object12297()):void{shared_x_999=$arg1;shared_y_1000=$arg2;shared_h_1002=$arg4;shared_col_1003=$arg5;const $bind12298:Record994=$arg6;shared_r_1005=(isNaN($bind12298.v_r)?3.0:$bind12298.v_r);shared_a_1007=(isNaN($bind12298.v_a)?1.0:$bind12298.v_a);shared_shine_1009=(isNaN($bind12298.v_shine)?0.0:$bind12298.v_shine);if(($logical12299=(shared_w_1001 < f64(2.0)),$logical12299?true:(shared_h_1002 < f64(2.0))))return;
shared_X1_1011=(f64(shared_x_999) + f64(shared_w_1001));shared_Y1_1013=(f64(shared_y_1000) + f64(shared_h_1002));
shared_p_998.shade(shared_x_999,shared_y_1000,shared_X1_1011,shared_Y1_1013,shared_fn1019);}
function shared_fn1019(shared_px_1020:f64=NaN,shared_py_1021:f64=NaN,shared_o_1022:PaintValue=changetype<PaintValue>(0)):f64{let shared_cx_1024:f64=Math.max(Math.max((f64((f64(shared_x_999) + f64(shared_r_1005))) - f64(shared_px_1020)),0.0),(f64(shared_px_1020) - f64(((f64(shared_X1_1011) - f64(shared_r_1005))))));let shared_cy_1026:f64=Math.max(Math.max((f64((f64(shared_y_1000) + f64(shared_r_1005))) - f64(shared_py_1021)),0.0),(f64(shared_py_1021) - f64(((f64(shared_Y1_1013) - f64(shared_r_1005))))));
let shared_e_1028:f64=(($logical12300=(shared_cx_1024 > f64(0.0)),$logical12300?(shared_cy_1026 > f64(0.0)):false)?(f64(shared_r_1005) - f64(hypot(shared_cx_1024,shared_cy_1026))):Math.min(Math.min(Math.min((f64(shared_px_1020) - f64(shared_x_999)),(f64(shared_X1_1011) - f64(shared_px_1020))),(f64(shared_py_1021) - f64(shared_y_1000))),(f64(shared_Y1_1013) - f64(shared_py_1021))));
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
function scene_coin_1032(scene_p_1070:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,scene_r_1074:f64=NaN,scene_w_1075:f64=NaN,$arg6:bool=false):void{scene_C_1071=$arg1;scene_x_1072=$arg2;scene_y_1073=$arg3;scene_white_1076=$arg6;scene_rx_1078=Math.max(0.7,(f64(scene_r_1074) * f64(scene_w_1075)));scene_ry_1080=scene_r_1074;
scene_p_1070.shade((f64((f64(scene_x_1072) - f64(scene_rx_1078))) - f64(1.0)),(f64((f64(scene_y_1073) - f64(scene_ry_1080))) - f64(1.0)),(f64((f64(scene_x_1072) + f64(scene_rx_1078))) + f64(1.0)),(f64((f64(scene_y_1073) + f64(scene_ry_1080))) + f64(1.0)),scene_fn1085);}
function scene_fn1085(scene_px_1086:f64=NaN,scene_py_1087:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_u_1089:f64=(f64(((f64(scene_px_1086) - f64(scene_x_1072)))) / f64(scene_rx_1078));let scene_v_1091:f64=(f64(((f64(scene_py_1087) - f64(scene_y_1073)))) / f64(scene_ry_1080));let scene_d_1093:f64=hypot(scene_u_1089,scene_v_1091);
if((scene_d_1093 > f64(1.0)))return NaN;
let scene_e_1095:f64=(f64(((f64(1.0) - f64(scene_d_1093)))) * f64(Math.min((f64(scene_rx_1078) * f64(1.6)),scene_ry_1080)));
if(scene_white_1076)return ((scene_e_1095 < f64(1.0))?$get12301(scene_C_1071,6.0):WHITE);
if((scene_e_1095 < f64(1.0)))return $get12302(scene_C_1071,1.0);
if((scene_rx_1078 < f64(2.0)))return ((scene_v_1091 < f64(-(0.2)))?$get12303(scene_C_1071,6.0):((scene_v_1091 < f64(0.4))?$get12304(scene_C_1071,4.0):$get12305(scene_C_1071,3.0)));
if((scene_e_1095 < f64(2.0)))return (((f64(scene_u_1089) + f64(scene_v_1091)) < f64(-(0.2)))?$get12306(scene_C_1071,6.0):$get12307(scene_C_1071,3.0));
if(($logical12308=(Math.abs((f64(scene_px_1086) - f64(scene_x_1072))) < f64(0.55)),$logical12308?(Math.abs(scene_v_1091) < f64(0.5)):false))return $get12309(scene_C_1071,3.0);
if(($logical12311=($logical12310=((f64(scene_px_1086) - f64(scene_x_1072)) >= f64(0.55)),$logical12310?((f64(scene_px_1086) - f64(scene_x_1072)) < f64(1.55)):false),$logical12311?(Math.abs(scene_v_1091) < f64(0.5)):false))return $get12312(scene_C_1071,7.0);
let scene_l_1097:f64=-(((f64((f64(scene_u_1089) * f64(0.6))) + f64((f64(scene_v_1091) * f64(0.8))))));
return ((scene_l_1097 > f64(0.4))?$get12313(scene_C_1071,7.0):((scene_l_1097 > f64(0.05))?$get12314(scene_C_1071,6.0):((scene_l_1097 > f64(-(0.35)))?$get12315(scene_C_1071,5.0):$get12316(scene_C_1071,4.0))));
return NaN;}
function scene_create_1034(scene_o_1102:Record1276=changetype<Record1276>(0)):Record10134{scene_C_1104=fit(scene_o_1102.v_palette,8.0);scene_R_1106=new Rng(scene_o_1102.v_seed);scene_N_1108=clamp(round(scene_o_1102.v_count),1.0,12.0);
scene_ps_1110=new Particles(scene_R_1106,scene_fn1113,[$get12322(scene_C_1104,7.0),$get12323(scene_C_1104,6.0),$get12324(scene_C_1104,5.0),$get12325(scene_C_1104,3.0)],0);scene_lights_1115=new Lights();
scene_end_1117=(f64(2.45) - f64(0.05));
scene_coins_1119=$from12328(scene_N_1108,scene_fn1124);
scene_t_1130=0.0;scene_popped_1132=false;scene_count_1134=round(scene_o_1102.v_from);scene_bump_1136=0.0;scene_flash_1138=0.0;
return $object12329(scene_fn1142,scene_fn1178,scene_fn1189);
return changetype<Record10134>(0);}
function scene_fn1113($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1124(scene___1125:f64=NaN,scene_i_1126:f64=NaN):Record10051{let scene_s_1128:f64=(f64((f64(((f64(scene_i_1126) / f64(Math.max(1.0,(f64(scene_N_1108) - f64(1.0))))))) * f64(2.0))) - f64(1.0));
return $object12330(0.0,scene_CY_1046,(f64((f64(scene_s_1128) * f64(scene_R_1106.range(55.0,90.0)))) + f64(scene_R_1106.range(-(12.0),12.0))),-(scene_R_1106.range(170.0,285.0)),scene_R_1106.range(0.0,TAU),(f64(scene_R_1106.range(9.0,14.0)) * f64(scene_R_1106.sign())),0.0,(f64(scene_FLY0_1038) + f64((f64(scene_i_1126) * f64(scene_GAP_1040)))),0.0,0.0,[],scene_R_1106.range(0.0,TAU));
return changetype<Record10051>(0);}
function scene_fn1142(scene_dt_1143:f64=NaN):void{(scene_t_1130 += scene_dt_1143);
if(($logical12331=!(scene_popped_1132),$logical12331?(scene_t_1130 >= f64(scene_POP_1036)):false)){(scene_popped_1132 = true);
scene_lights_1115.add(0.0,scene_CY_1046,46.0,WHITE,0.8,0.14);
scene_lights_1115.add(0.0,scene_CY_1046,48.0,$get12332(scene_C_1104,5.0),0.6,0.5);
{let scene_i_1145:f64=0.0;for(;(scene_i_1145 < f64(14.0));scene_i_1145++){let scene_an_1147:f64=(f64((f64(((f64(scene_i_1145) / f64(14.0)))) * f64(TAU))) + f64(scene_R_1106.range(-(0.2),0.2)));let scene_sp_1149:f64=scene_R_1106.range(80.0,170.0);
scene_ps_1110.spawn(0.0,(f64(cos(scene_an_1147)) * f64(3.0)),(f64(scene_CY_1046) + f64((f64(sin(scene_an_1147)) * f64(3.0)))),(f64(cos(scene_an_1147)) * f64(scene_sp_1149)),(f64((f64(sin(scene_an_1147)) * f64(scene_sp_1149))) - f64(30.0)),scene_R_1106.range(0.15,0.35));}}
{let scene_i_1151:f64=0.0;for(;(scene_i_1151 < f64(4.0));scene_i_1151++)scene_ps_1110.spawn(5.0,scene_R_1106.range(-(6.0),6.0),-(1.0),(f64(scene_R_1106.sign()) * f64(scene_R_1106.range(15.0,40.0))),-(scene_R_1106.range(2.0,8.0)),scene_R_1106.range(0.3,0.5),hex(-9547942.0),scene_R_1106.range(1.5,2.5));}
{let scene_i_1153:f64=0.0;for(;(scene_i_1153 < f64(10.0));scene_i_1153++){let scene_an_1155:f64=(f64((f64(((f64(scene_i_1153) / f64(10.0)))) * f64(TAU))) + f64(scene_R_1106.range(-(0.2),0.2)));let scene_sp_1157:f64=scene_R_1106.range(70.0,130.0);let scene_down_1159:f64=((sin(scene_an_1155) > f64(0.0))?0.25:1.0);
scene_ps_1110.spawn(6.0,(f64(cos(scene_an_1155)) * f64(6.0)),(f64(scene_CY_1046) + f64((f64(sin(scene_an_1155)) * f64(6.0)))),(f64(cos(scene_an_1155)) * f64(scene_sp_1157)),(f64((f64(sin(scene_an_1155)) * f64(scene_sp_1157))) * f64(scene_down_1159)),scene_R_1106.range(0.35,0.6),[$get12336(scene_C_1104,7.0),$get12337(scene_C_1104,6.0),$get12338(scene_C_1104,5.0)][i32(Math.floor(scene_R_1106.next()*[$get12339(scene_C_1104,7.0),$get12340(scene_C_1104,6.0),$get12341(scene_C_1104,5.0)].length))],(truth((f64(scene_i_1153) % f64(3.0)))?0.6:scene_R_1106.range(1.2,2.0)));}}}
{const $items12342=scene_coins_1119;for(let $i12343:i32=0;$i12343<$items12342.length;$i12343++){let scene_c_1161:Record10051=$items12342[$i12343];{if(($logical12344=!(scene_popped_1132),$logical12344?true:(scene_c_1161.v_state == 3.0)))continue;
(scene_c_1161.v_ph += (f64(scene_c_1161.v_spin) * f64(scene_dt_1143)));
if((scene_c_1161.v_state < f64(2.0))){if((scene_c_1161.v_state == 0.0)){(scene_c_1161.v_vy += (f64(640.0) * f64(scene_dt_1143)));
(scene_c_1161.v_vx -= (f64((f64(scene_c_1161.v_vx) * f64(2.2))) * f64(scene_dt_1143)));
if((scene_c_1161.v_vy > f64(0.0)))(scene_c_1161.v_state = 1.0);}else (((scene_c_1161.v_vy -= (f64((f64(scene_c_1161.v_vy) * f64(7.0))) * f64(scene_dt_1143)))) , ((scene_c_1161.v_vx -= (f64((f64(scene_c_1161.v_vx) * f64(4.0))) * f64(scene_dt_1143)))));
(scene_c_1161.v_x += (f64(scene_c_1161.v_vx) * f64(scene_dt_1143)));
(scene_c_1161.v_y += (f64(scene_c_1161.v_vy) * f64(scene_dt_1143)));
if((scene_t_1130 >= f64(scene_c_1161.v_t0)))((((scene_c_1161.v_state = 2.0)) , ((scene_c_1161.v_fx = scene_c_1161.v_x))) , ((scene_c_1161.v_fy = (f64(scene_c_1161.v_y) + f64((f64(sin((f64((f64(scene_t_1130) * f64(6.0))) + f64(scene_c_1161.v_bob)))) * f64(1.5)))))));}
if((scene_c_1161.v_state == 2.0)){let scene_u_1163:f64=clamp((f64(((f64(scene_t_1130) - f64(scene_c_1161.v_t0)))) / f64(scene_FLY_1042)));let scene_e_1165:f64=(f64(scene_u_1163) * f64(scene_u_1163));let scene_mx_1167:f64=(f64(scene_c_1161.v_fx) + f64((f64(((f64(scene_IX_1056) - f64(scene_c_1161.v_fx)))) * f64(0.35))));let scene_my_1169:f64=(f64(Math.min(scene_c_1161.v_fy,scene_IY_1058)) - f64(26.0));
(scene_c_1161.v_x = (f64((f64((f64((f64(((f64(1.0) - f64(scene_e_1165)))) * f64(((f64(1.0) - f64(scene_e_1165)))))) * f64(scene_c_1161.v_fx))) + f64((f64((f64((f64(2.0) * f64(((f64(1.0) - f64(scene_e_1165)))))) * f64(scene_e_1165))) * f64(scene_mx_1167))))) + f64((f64((f64(scene_e_1165) * f64(scene_e_1165))) * f64(scene_IX_1056)))));
(scene_c_1161.v_y = (f64((f64((f64((f64(((f64(1.0) - f64(scene_e_1165)))) * f64(((f64(1.0) - f64(scene_e_1165)))))) * f64(scene_c_1161.v_fy))) + f64((f64((f64((f64(2.0) * f64(((f64(1.0) - f64(scene_e_1165)))))) * f64(scene_e_1165))) * f64(scene_my_1169))))) + f64((f64((f64(scene_e_1165) * f64(scene_e_1165))) * f64(scene_IY_1058)))));
scene_c_1161.v_trail.unshift([scene_c_1161.v_x,scene_c_1161.v_y]);
if((scene_c_1161.v_trail.length > f64(7.0)))scene_c_1161.v_trail.pop();
if(scene_R_1106.chance(0.25))scene_ps_1110.spawn(6.0,(f64(scene_c_1161.v_x) + f64(scene_R_1106.range(-(2.0),2.0))),(f64(scene_c_1161.v_y) + f64(scene_R_1106.range(-(2.0),2.0))),scene_R_1106.range(-(8.0),8.0),scene_R_1106.range(-(4.0),10.0),scene_R_1106.range(0.2,0.4),[$get12349(scene_C_1104,7.0),$get12350(scene_C_1104,6.0)][i32(Math.floor(scene_R_1106.next()*[$get12351(scene_C_1104,7.0),$get12352(scene_C_1104,6.0)].length))],0.6);
if((scene_u_1163 >= f64(1.0))){(scene_c_1161.v_state = 3.0);
scene_count_1134++;
(scene_bump_1136 = 1.0);
(scene_flash_1138 = 1.0);
scene_lights_1115.add(scene_IX_1056,scene_IY_1058,26.0,$get12353(scene_C_1104,5.0),0.6,0.25);
{let scene_i_1171:f64=0.0;for(;(scene_i_1171 < f64(3.0));scene_i_1171++){let scene_an_1173:f64=scene_R_1106.range(0.0,TAU);let scene_sp_1175:f64=scene_R_1106.range(18.0,40.0);
scene_ps_1110.spawn(6.0,(f64(scene_IX_1056) + f64((f64(cos(scene_an_1173)) * f64(5.0)))),(f64(scene_IY_1058) + f64((f64(sin(scene_an_1173)) * f64(5.0)))),(f64(cos(scene_an_1173)) * f64(scene_sp_1175)),(f64(sin(scene_an_1173)) * f64(scene_sp_1175)),Math.min(scene_R_1106.range(0.25,0.45),(f64(scene_end_1117) - f64(scene_t_1130))),[$get12356(scene_C_1104,7.0),$get12357(scene_C_1104,6.0)][i32(Math.floor(scene_R_1106.next()*[$get12358(scene_C_1104,7.0),$get12359(scene_C_1104,6.0)].length))],(truth(scene_i_1171)?0.6:scene_R_1106.range(1.2,1.8)));}}}}}}}
(scene_bump_1136 = Math.max(0.0,(f64(scene_bump_1136) - f64((f64(scene_dt_1143) / f64(0.14))))));
(scene_flash_1138 = Math.max(0.0,(f64(scene_flash_1138) - f64((f64(scene_dt_1143) / f64(0.07))))));
scene_ps_1110.update(scene_dt_1143);
scene_lights_1115.update(scene_dt_1143);}
function scene_fn1178(scene_p_1179:Writer=changetype<Writer>(0)):void{let scene_k_1181:f64=(f64(((f64(scene_t_1130) - f64(scene_POP_1036)))) / f64(0.45));
if(($logical12360=(scene_k_1181 > f64(0.0)),$logical12360?(scene_k_1181 < f64(1.0)):false))support_band_609(scene_p_1179,0.0,0.0,(f64(4.0) + f64((f64(34.0) * f64(ease_outCubic(scene_k_1181))))),0.22,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_k_1181)))))),(f64(1.15) - f64(scene_k_1181)),scene_C_1104,scene_fn1185);
scene_ps_1110.draw(1);}
function scene_fn1185(scene_g_1186:f64=NaN):bool{return (sin(scene_g_1186) < f64(0.0));
return false;}
function scene_fn1189($arg0:Writer=changetype<Writer>(0)):void{scene_p_1190=$arg0;let scene_k_1192:f64=(f64(((f64(scene_t_1130) - f64(scene_POP_1036)))) / f64(0.45));
if(($logical12361=(scene_k_1192 > f64(0.0)),$logical12361?(scene_k_1192 < f64(1.0)):false))support_band_609(scene_p_1190,0.0,0.0,(f64(4.0) + f64((f64(34.0) * f64(ease_outCubic(scene_k_1192))))),0.22,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_k_1192)))))),(f64(1.15) - f64(scene_k_1192)),scene_C_1104,scene_fn1196);
if((scene_t_1130 < f64((f64(scene_POP_1036) + f64(0.02))))){let scene_y_1199:f64=(f64(scene_CY_1046) + f64((f64(sin((f64(scene_t_1130) * f64(9.0)))) * f64(1.5))));let scene_w_1201:f64=Math.abs(cos((f64(scene_t_1130) * f64(7.0))));
scene_p_1190.ellipse(0.0,0.5,(f64(6.0) - f64((f64(0.5) * f64(sin((f64(scene_t_1130) * f64(9.0))))))),1.3,hex(-15463923.0),0.6);
{let scene_i_1203:f64=0.0;for(;(scene_i_1203 < f64(2.0));scene_i_1203++){let scene_an_1205:f64=(f64((f64(scene_t_1130) * f64(7.0))) + f64((f64(scene_i_1203) * f64(Math.PI))));let scene_ox_1207:f64=(f64(cos(scene_an_1205)) * f64(11.0));let scene_oy_1209:f64=(f64(sin(scene_an_1205)) * f64(3.0));
if((sin(scene_an_1205) < f64(0.0)))scene_p_1190.px(scene_ox_1207,(f64(scene_y_1199) + f64(scene_oy_1209)),$get12362(scene_C_1104,4.0));}}
scene_coin_1032(scene_p_1190,scene_C_1104,0.0,scene_y_1199,7.0,Math.max(0.12,scene_w_1201),(scene_t_1130 > f64((f64(scene_POP_1036) - f64(0.04)))));
{let scene_i_1211:f64=0.0;for(;(scene_i_1211 < f64(2.0));scene_i_1211++){let scene_an_1213:f64=(f64((f64(scene_t_1130) * f64(7.0))) + f64((f64(scene_i_1211) * f64(Math.PI))));let scene_ox_1215:f64=(f64(cos(scene_an_1213)) * f64(11.0));let scene_oy_1217:f64=(f64(sin(scene_an_1213)) * f64(3.0));
if((sin(scene_an_1213) >= f64(0.0)))(scene_p_1190.px(scene_ox_1215,(f64(scene_y_1199) + f64(scene_oy_1217)),$get12363(scene_C_1104,7.0)) , scene_p_1190.glow(scene_ox_1215,(f64(scene_y_1199) + f64(scene_oy_1217)),4.0,$get12364(scene_C_1104,5.0),0.4));}}
scene_p_1190.glow(0.0,scene_y_1199,20.0,$get12365(scene_C_1104,5.0),(f64(0.45) + f64((f64(0.4) * f64(numbers_seg_397(scene_t_1130,(f64(scene_POP_1036) - f64(0.15)),scene_POP_1036))))));
if(($logical12366=(scene_t_1130 > f64(0.06)),$logical12366?(scene_t_1130 < f64(0.2)):false))sparkle(scene_p_1190,-(3.0),(f64(scene_y_1199) - f64(3.0)),(f64(3.5) * f64(sin((f64(((f64(((f64(scene_t_1130) - f64(0.06)))) / f64(0.14)))) * f64(Math.PI))))),$get12367(scene_C_1104,7.0),$get12368(scene_C_1104,6.0),0.4);}
let scene_pk_1219:f64=(f64(((f64(scene_t_1130) - f64(scene_POP_1036)))) / f64(0.1));
if(($logical12369=(scene_pk_1219 > f64(0.0)),$logical12369?(scene_pk_1219 < f64(1.0)):false))scene_p_1190.circle(0.0,scene_CY_1046,(f64((f64(13.0) * f64(((f64(1.0) - f64(scene_pk_1219)))))) + f64(1.0)),((scene_pk_1219 < f64(0.5))?WHITE:$get12370(scene_C_1104,6.0)));
let scene_fk_1221:f64=(f64(((f64(scene_t_1130) - f64(scene_POP_1036)))) / f64(0.2));
if(($logical12371=(scene_fk_1221 > f64(0.0)),$logical12371?(scene_fk_1221 < f64(1.0)):false))support_flare_607(scene_p_1190,0.0,scene_CY_1046,(f64(26.0) * f64(pow((f64(1.0) - f64(scene_fk_1221)),1.5))),(f64(1.0) - f64(scene_fk_1221)),scene_C_1104);
let scene_rk_1223:f64=(f64(((f64((f64(scene_t_1130) - f64(scene_POP_1036))) - f64(0.03)))) / f64(0.35));
if(($logical12372=(scene_rk_1223 > f64(0.0)),$logical12372?(scene_rk_1223 < f64(1.0)):false))scene_p_1190.ring(0.0,scene_CY_1046,(f64(6.0) + f64((f64(22.0) * f64(ease_outCubic(scene_rk_1223))))),Math.max(1.0,(f64(2.0) * f64(((f64(1.0) - f64(scene_rk_1223)))))),((scene_rk_1223 < f64(0.3))?WHITE:$get12373(scene_C_1104,6.0)),(f64(1.2) - f64(scene_rk_1223)));
{const $items12374=scene_coins_1119;for(let $i12375:i32=0;$i12375<$items12374.length;$i12375++){scene_c_1225=$items12374[$i12375];{if(($logical12376=!(scene_popped_1132),$logical12376?true:(scene_c_1225.v_state == 3.0)))continue;
$array12377((scene_c_1225.v_trail)!,scene_fn1230);
let scene_hover_1237:f64=((scene_c_1225.v_state == 1.0)?(f64(sin((f64((f64(scene_t_1130) * f64(6.0))) + f64(scene_c_1225.v_bob)))) * f64(1.5)):0.0);let scene_w_1239:f64=Math.abs(cos(scene_c_1225.v_ph));
scene_coin_1032(scene_p_1190,scene_C_1104,scene_c_1225.v_x,(f64(scene_c_1225.v_y) + f64(scene_hover_1237)),5.0,Math.max(0.15,scene_w_1239));
scene_p_1190.glow(scene_c_1225.v_x,(f64(scene_c_1225.v_y) + f64(scene_hover_1237)),10.0,$get12378(scene_C_1104,5.0),((scene_c_1225.v_state == 2.0)?0.5:0.32));
let scene_gl_1241:f64=(f64(((f64((f64(scene_t_1130) * f64(1.7))) + f64(scene_c_1225.v_bob)))) % f64(1.0));
if(($logical12380=($logical12379=(scene_c_1225.v_state == 1.0),$logical12379?(scene_gl_1241 < f64(0.12)):false),$logical12380?(scene_w_1239 > f64(0.5)):false))sparkle(scene_p_1190,(f64(scene_c_1225.v_x) - f64(1.0)),(f64((f64(scene_c_1225.v_y) + f64(scene_hover_1237))) - f64(2.0)),(f64(3.0) * f64(sin((f64(((f64(scene_gl_1241) / f64(0.12)))) * f64(Math.PI))))),$get12381(scene_C_1104,7.0),$get12382(scene_C_1104,6.0),0.4);}}}
let scene_open_1243:f64=(f64(ease_outBack(numbers_seg_397(scene_t_1130,0.06,0.26),2.2)) * f64(((f64(1.0) - f64(ease_inBack(numbers_seg_397(scene_t_1130,scene_FOLD_1044,(f64(scene_FOLD_1044) + f64(0.2))),2.0))))));
if((scene_open_1243 > f64(0.04))){let scene_h_1245:f64=(f64(scene_HH_1054) * f64(scene_open_1243));let scene_y0_1247:f64=(f64(scene_HY_1050) + f64((f64(((f64(scene_HH_1054) - f64(scene_h_1245)))) / f64(2.0))));let scene_sh_1249:f64=numbers_seg_397(scene_t_1130,1.5,1.76);
shared_panel_840(scene_p_1190,scene_HX_1048,scene_y0_1247,scene_HW_1052,scene_h_1245,scene_INK_1060,$object12383(Math.min(4.0,(f64(scene_h_1245) / f64(2.0))),(($logical12384=(scene_sh_1249 > f64(0.0)),$logical12384?(scene_sh_1249 < f64(1.0)):false)?(f64((f64(scene_HX_1048) - f64(6.0))) + f64((f64(((f64(scene_HW_1052) + f64(16.0)))) * f64(scene_sh_1249)))):0.0)));
if((scene_open_1243 > f64(0.7))){scene_coin_1032(scene_p_1190,scene_C_1104,scene_IX_1056,scene_IY_1058,(f64(5.5) * f64(((f64(1.0) + f64((f64(0.3) * f64(scene_bump_1136))))))),1.0,(scene_flash_1138 > f64(0.5)));
scene_p_1190.glow(scene_IX_1056,scene_IY_1058,14.0,$get12385(scene_C_1104,5.0),(f64(0.25) + f64((f64(0.4) * f64(scene_bump_1136)))));
if((scene_bump_1136 > f64(0.0)))scene_p_1190.ring(scene_IX_1056,scene_IY_1058,(f64(7.0) + f64((f64(8.0) * f64(((f64(1.0) - f64(scene_bump_1136))))))),1.0,((scene_bump_1136 > f64(0.6))?WHITE:$get12386(scene_C_1104,6.0)),(f64(scene_bump_1136) * f64(1.3)));
scene_s_1251=(f64(2.0) * f64(((f64(1.0) + f64((f64(0.22) * f64(scene_bump_1136)))))));let scene_str_1253:string=("x"+jsString(scene_count_1134));let scene_word_1255:Record8568=shared_spell_836(scene_str_1253);let scene_W_1257:f64=(f64(scene_word_1255.v_w) * f64(scene_s_1251));let scene_H_1259:f64=(f64(7.0) * f64(scene_s_1251));scene_x0_1261=(f64(scene_IX_1056) + f64(9.0));scene_ty_1263=(f64(scene_IY_1058) - f64((f64(scene_H_1259) / f64(2.0))));
let scene_items_1265:Array<Record8612|null>=$array12388(($array12389((scene_word_1255.v_letters)!,scene_fn1269))!,scene_fn1274);
shared_drawWord_838(scene_p_1190,scene_items_1265,$object12390([$get12391(scene_C_1104,4.0),$get12392(scene_C_1104,5.0),$get12393(scene_C_1104,6.0),$get12394(scene_C_1104,7.0)],WHITE,$get12395(scene_C_1104,3.0),scene_INK_1060.v_outline,0.0));
if((scene_bump_1136 > f64(0.0)))scene_p_1190.glow((f64(scene_x0_1261) + f64((f64(scene_W_1257) / f64(2.0)))),scene_IY_1058,16.0,$get12396(scene_C_1104,5.0),(f64(0.3) * f64(scene_bump_1136)));}}
scene_ps_1110.draw(0);
scene_lights_1115.draw();}
function scene_fn1196(scene_g_1197:f64=NaN):bool{return (sin(scene_g_1197) >= f64(0.0));
return false;}
function scene_fn1230($arg0:Array<f64>|null=changetype<Array<f64>>(0),scene_i_1235:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):void{const $bind12397:Array<f64>|null=$arg0;let scene_x_1232:f64=$bind12397![0];let scene_y_1234:f64=$bind12397![1];return ($logical12404=(scene_i_1235 > f64(0.0)),$logical12404?scene_p_1190.line($get12398($get12399(scene_c_1225.v_trail,(f64(scene_i_1235) - f64(1.0))),0.0),$get12400($get12401(scene_c_1225.v_trail,(f64(scene_i_1235) - f64(1.0))),1.0),scene_x_1232,scene_y_1234,((scene_i_1235 < f64(3.0))?$get12402(scene_C_1104,6.0):$get12403(scene_C_1104,4.0)),(f64(1.2) - f64((f64(scene_i_1235) / f64(7.0))))):noop());}
function scene_fn1269(scene_L_1270:Record8546=changetype<Record8546>(0),$arg1:f64=NaN,$arg2:Array<Record8546>=changetype<Array<Record8546>>(0)):Record8623|null{return scene_L_1270.v_g;
return changetype<Record8623>(0);}
function scene_fn1274(scene_L_1275:Record8546=changetype<Record8546>(0),$arg1:f64=NaN,$arg2:Array<Record8546>=changetype<Array<Record8546>>(0)):Record8612|null{return ($object12405(scene_L_1275.v_g,(f64(scene_x0_1261) + f64((f64(scene_L_1275.v_x) * f64(scene_s_1251)))),scene_ty_1263,scene_s_1251,scene_s_1251,((scene_flash_1138 > f64(0.5))?1.0:0.0)));
return changetype<Record8612>(0);}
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
let support_PF_615:Record1844=$object12406(1.0,2.0,4.0);
let support_B_617:Record1856=$object12407(0.0,1.0,2.0);
let shared_FONTS_842:Record3087=$object12408($object12409(5.0,2.0,1.0,$object12410($object12411(3.0,[[true,true,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object12412(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12413(3.0,[[true,true,false],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object12414(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,true],[true,true,false]]),$object12415(3.0,[[true,false,true],[true,false,true],[true,true,true],[false,false,true],[false,false,true]]),$object12416(3.0,[[true,true,true],[true,false,false],[true,true,false],[false,false,true],[true,true,false]]),$object12417(3.0,[[false,true,true],[true,false,false],[true,true,true],[true,false,true],[true,true,true]]),$object12418(3.0,[[true,true,true],[false,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object12419(3.0,[[true,true,true],[true,false,true],[true,true,true],[true,false,true],[true,true,true]]),$object12420(3.0,[[true,true,true],[true,false,true],[true,true,true],[false,false,true],[true,true,false]]),$object12421(3.0,[[false,true,false],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object12422(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,true,false]]),$object12423(3.0,[[false,true,true],[true,false,false],[true,false,false],[true,false,false],[false,true,true]]),$object12424(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,true,false]]),$object12425(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,true,true]]),$object12426(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,false,false]]),$object12427(3.0,[[false,true,true],[true,false,false],[true,false,true],[true,false,true],[false,true,true]]),$object12428(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object12429(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12430(3.0,[[false,false,true],[false,false,true],[false,false,true],[true,false,true],[false,true,false]]),$object12431(3.0,[[true,false,true],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object12432(3.0,[[true,false,false],[true,false,false],[true,false,false],[true,false,false],[true,true,true]]),$object12433(3.0,[[true,false,true],[true,true,true],[true,true,true],[true,false,true],[true,false,true]]),$object12434(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,false,true]]),$object12435(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object12436(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,false],[true,false,false]]),$object12437(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,true,false],[false,true,true]]),$object12438(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object12439(3.0,[[false,true,true],[true,false,false],[false,true,false],[false,false,true],[true,true,false]]),$object12440(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false]]),$object12441(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object12442(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object12443(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,true,true],[true,false,true]]),$object12444(3.0,[[true,false,true],[true,false,true],[false,true,false],[true,false,true],[true,false,true]]),$object12445(3.0,[[true,false,true],[true,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object12446(3.0,[[true,true,true],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object12447(3.0,[[false,false,false],[false,true,false],[true,true,true],[false,true,false],[false,false,false]]),$object12448(3.0,[[false,false,false],[false,false,false],[true,true,true],[false,false,false],[false,false,false]]),$object12449(1.0,[[true],[true],[true],[false],[true]]),$object12450(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,false],[false,true,false]]),$object12451(1.0,[[false],[false],[false],[false],[true]]),$object12452(2.0,[[false,false],[false,false],[false,false],[false,true],[true,false]]),$object12453(1.0,[[false],[true],[false],[true],[false]]),$object12454(3.0,[[false,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,false]]),$object12455(3.0,[[true,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,true]]),$object12456(3.0,[[false,false,false],[true,false,true],[false,true,false],[true,false,true],[false,false,false]]),$object12457(3.0,[[true,false,true],[false,true,false],[true,false,true],[false,false,false],[false,false,false]]),$object12458(1.0,[[true],[true],[false],[false],[false]]),$object12459(2.0,[[false,true],[true,false],[true,false],[true,false],[false,true]]),$object12460(2.0,[[true,false],[false,true],[false,true],[false,true],[true,false]]),$object12461(3.0,[[false,false,true],[false,true,false],[true,false,false],[false,true,false],[false,false,true]]),$object12462(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,true,false],[true,false,false]]),$object12463(3.0,[[false,false,false],[true,true,true],[false,false,false],[true,true,true],[false,false,false]]),$object12464(3.0,[[false,false,false],[false,false,false],[false,false,false],[false,false,false],[true,true,true]]),$object12465(3.0,[[true,false,true],[true,true,true],[true,false,true],[true,true,true],[true,false,true]]))),$object12466(7.0,3.0,1.0,$object12467($object12468(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,true,true],[true,false,true,false,true],[true,true,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12469(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12470(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,true,true,true,true]]),$object12471(5.0,[[true,true,true,true,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,true,false],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12472(5.0,[[false,false,false,true,false],[false,false,true,true,false],[false,true,false,true,false],[true,false,false,true,false],[true,true,true,true,true],[false,false,false,true,false],[false,false,false,true,false]]),$object12473(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12474(5.0,[[false,false,true,true,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12475(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[false,true,false,false,false],[false,true,false,false,false]]),$object12476(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12477(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,true,true,false,false]]),$object12478(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12479(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object12480(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,true],[false,true,true,true,false]]),$object12481(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object12482(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object12483(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object12484(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true]]),$object12485(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12486(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object12487(5.0,[[false,false,true,true,true],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[true,false,false,true,false],[false,true,true,false,false]]),$object12488(5.0,[[true,false,false,false,true],[true,false,false,true,false],[true,false,true,false,false],[true,true,false,false,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object12489(5.0,[[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object12490(5.0,[[true,false,false,false,true],[true,true,false,true,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12491(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,true,false,false,true],[true,false,true,false,true],[true,false,false,true,true],[true,false,false,false,true],[true,false,false,false,true]]),$object12492(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12493(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object12494(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,false,true,false],[false,true,true,false,true]]),$object12495(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object12496(5.0,[[false,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[false,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,true,true,true,false]]),$object12497(5.0,[[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object12498(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object12499(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false]]),$object12500(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,true,false,true],[false,true,false,true,false]]),$object12501(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true],[true,false,false,false,true]]),$object12502(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object12503(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object12504(1.0,[[true],[true],[true],[true],[true],[false],[true]]),$object12505(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,false,false],[false,false,true,false,false]]),$object12506(5.0,[[false,false,false,false,false],[false,false,true,false,false],[false,false,true,false,false],[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,false,false,false]]),$object12507(4.0,[[false,false,false,false],[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false],[false,false,false,false]]),$object12508(1.0,[[false],[false],[false],[false],[false],[false],[true]]),$object12509(2.0,[[false,false],[false,false],[false,false],[false,false],[false,false],[false,true],[true,false]]),$object12510(1.0,[[false],[false],[true],[false],[false],[true],[false]]),$object12511(5.0,[[false,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object12512(5.0,[[true,true,false,false,false],[true,true,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,true,true],[false,false,false,true,true]]),$object12513(5.0,[[false,false,false,false,false],[false,false,false,false,false],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true]]),$object12514(5.0,[[false,false,false,false,false],[false,false,true,false,false],[true,false,true,false,true],[false,true,true,true,false],[true,false,true,false,true],[false,false,true,false,false],[false,false,false,false,false]]),$object12515(1.0,[[true],[true],[false],[false],[false],[false],[false]]),$object12516(4.0,[[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true]]),$object12517(4.0,[[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false]]),$object12518(4.0,[[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false]]),$object12519(3.0,[[false,false,true],[false,true,false],[true,false,false],[true,false,false],[true,false,false],[false,true,false],[false,false,true]]),$object12520(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,false,true],[false,false,true],[false,true,false],[true,false,false]]),$object12521(5.0,[[false,true,false,true,false],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[false,true,false,true,false]]))));
let shared_ids_863:Int16Array=new Int16Array(i32(4096.0));let shared_edges_865:Uint8Array=new Uint8Array(i32(4096.0));
let scene_POP_1036:f64=0.3;let scene_FLY0_1038:f64=0.58;let scene_GAP_1040:f64=0.075;let scene_FLY_1042:f64=0.28;let scene_FOLD_1044:f64=2.0;let scene_CY_1046:f64=-(16.0);
let scene_HX_1048:f64=50.0;let scene_HY_1050:f64=-(88.0);let scene_HW_1052:f64=60.0;let scene_HH_1054:f64=22.0;let scene_IX_1056:f64=(f64(scene_HX_1048) + f64(12.0));let scene_IY_1058:f64=(f64(scene_HY_1050) + f64(11.0));
let scene_INK_1060:Record993=$object12522(hex(-15463923.0),hex(-10469302.0),hex(-13098198.0),hex(-14083810.0),hex(-15134700.0));
function $array12184(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object12185():Record473{const r=new Record473();return r;}
function $get12187(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12188(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12190(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12194(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push12195(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object12196():Record514{const r=new Record514();return r;}
function $get12198(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12200(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object12202(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object12205(a0:f64):Record1767{const r=new Record1767();r.v_length=a0;return r;}
function $from12207(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array12209(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12210(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12211(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array12213(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12214(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12215(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12216(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12217(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12218():Record2687{const r=new Record2687();return r;}
function $array12219(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12226(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12228(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $key12231(a:Record3087,k:string):Record3090{if(k=="mini")return a.v_mini;if(k=="big")return a.v_big;return changetype<Record3090>(0);}
function $key12234(a:Record3099,k:string):Record8623|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8623>(0);}
function $key12235(a:Record3099,k:string):Record8623|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8623>(0);}
function $object12238(a0:string,a1:Record8623|null,a2:f64,a3:f64,a4:f64):Record8546{const r=new Record8546();r.v_ch=a0;r.v_g=a1;r.v_x=a2;r.v_w=a3;r.v_h=a4;return r;}
function $object12240(a0:Array<Record8546>,a1:f64,a2:f64):Record8568{const r=new Record8568();r.v_letters=a0;r.v_w=a1;r.v_h=a2;return r;}
function $array12245(a:Array<Record8612|null>,cb:((a0:Record8612|null,a1:f64,a2:Array<Record8612|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get12248(a:Array<Record8612|null>,i:f64):Record8612|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8612>(0);}
function $get12249(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12250(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12251(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12253(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12256(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12264(a:Array<Record8612|null>,i:f64):Record8612|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8612>(0);}
function $get12269(a:Array<Record8612|null>,i:f64):Record8612|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8612>(0);}
function $get12273(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get12275(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store12278(a:Int16Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i32(r);return r;}
function $get12279(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get12280(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get12283(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store12286(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get12287(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get12288(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get12290(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get12296(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12297():Record994{const r=new Record994();return r;}
function $get12301(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12302(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12303(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12304(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12305(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12306(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12307(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12309(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12312(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12313(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12314(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12315(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12316(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12318(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12319(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12320(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12317(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record9991{const r=new Record9991();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get12322(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12324(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12325(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12326(a0:f64):Record10029{const r=new Record10029();r.v_length=a0;return r;}
function $from12328(n:f64,cb:((a0:f64,a1:f64)=>Record10051)):Array<Record10051>{const out=new Array<Record10051>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object12329(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record10134{const r=new Record10134();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object12330(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:Array<Array<f64>|null>,a11:f64):Record10051{const r=new Record10051();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_ph=a4;r.v_spin=a5;r.v_state=a6;r.v_t0=a7;r.v_fx=a8;r.v_fy=a9;r.v_trail=a10;r.v_bob=a11;return r;}
function $get12332(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12333(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12334(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12335(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12336(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12337(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12338(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12339(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12340(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12341(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12347(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12348(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12349(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12350(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12351(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12352(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12353(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12354(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12355(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12356(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12357(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12358(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12359(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12364(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12365(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12367(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array12377(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get12378(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12381(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12382(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12383(a0:f64,a1:f64):Record994{const r=new Record994();r.v_r=a0;r.v_shine=a1;return r;}
function $get12385(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12386(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array12387(a:Array<Record8546>,cb:((a0:Record8546,a1:f64,a2:Array<Record8546>)=>Record8623|null)):Array<Record8546>{const out=new Array<Record8546>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array12388(a:Array<Record8546>,cb:((a0:Record8546,a1:f64,a2:Array<Record8546>)=>Record8612|null)):Array<Record8612|null>{const out=new Array<Record8612|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array12389(a:Array<Record8546>,cb:((a0:Record8546,a1:f64,a2:Array<Record8546>)=>Record8623|null)):Array<Record8546>{const out=new Array<Record8546>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get12391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12392(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12395(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12390(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64):Record867{const r=new Record867();r.v_fill=a0;r.v_edge=a1;r.v_under=a2;r.v_outline=a3;r.v_shadow=a4;return r;}
function $get12396(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12398(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12399(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12400(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12401(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get12402(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12403(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12405(a0:Record8623|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record8612|null{const r=new Record8612();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_sx=a3;r.v_sy=a4;r.v_flash=a5;return r;}
function $object12406(a0:f64,a1:f64,a2:f64):Record1844{const r=new Record1844();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object12407(a0:f64,a1:f64,a2:f64):Record1856{const r=new Record1856();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object12411(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12412(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12413(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12414(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12415(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12416(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12417(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12418(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12419(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12420(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12421(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12422(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12423(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12424(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12425(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12426(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12427(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12428(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12429(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12430(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12431(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12432(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12433(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12434(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12435(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12436(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12437(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12438(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12439(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12440(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12441(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12442(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12443(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12444(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12445(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12446(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12447(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12448(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12449(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12450(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12451(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12452(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12453(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12454(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12455(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12456(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12457(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12458(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12459(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12460(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12461(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12462(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12463(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12464(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12465(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12410(a0:Record8623|null,a1:Record8623|null,a2:Record8623|null,a3:Record8623|null,a4:Record8623|null,a5:Record8623|null,a6:Record8623|null,a7:Record8623|null,a8:Record8623|null,a9:Record8623|null,a10:Record8623|null,a11:Record8623|null,a12:Record8623|null,a13:Record8623|null,a14:Record8623|null,a15:Record8623|null,a16:Record8623|null,a17:Record8623|null,a18:Record8623|null,a19:Record8623|null,a20:Record8623|null,a21:Record8623|null,a22:Record8623|null,a23:Record8623|null,a24:Record8623|null,a25:Record8623|null,a26:Record8623|null,a27:Record8623|null,a28:Record8623|null,a29:Record8623|null,a30:Record8623|null,a31:Record8623|null,a32:Record8623|null,a33:Record8623|null,a34:Record8623|null,a35:Record8623|null,a36:Record8623|null,a37:Record8623|null,a38:Record8623|null,a39:Record8623|null,a40:Record8623|null,a41:Record8623|null,a42:Record8623|null,a43:Record8623|null,a44:Record8623|null,a45:Record8623|null,a46:Record8623|null,a47:Record8623|null,a48:Record8623|null,a49:Record8623|null,a50:Record8623|null,a51:Record8623|null,a52:Record8623|null,a53:Record8623|null,a54:Record8623|null):Record3099{const r=new Record3099();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u2b_=a36;r.v__u2d_=a37;r.v__u21_=a38;r.v__u3f_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u28_=a48;r.v__u29_=a49;r.v__u3c_=a50;r.v__u3e_=a51;r.v__u3d_=a52;r.v__=a53;r.v__u23_=a54;return r;}
function $object12409(a0:f64,a1:f64,a2:f64,a3:Record3099):Record3090{const r=new Record3090();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object12468(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12469(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12470(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12471(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12472(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12473(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12474(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12475(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12476(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12477(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12478(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12479(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12480(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12481(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12482(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12483(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12484(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12485(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12486(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12487(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12488(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12489(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12490(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12491(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12492(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12493(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12494(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12495(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12496(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12497(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12498(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12499(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12500(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12501(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12502(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12503(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12504(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12505(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12506(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12507(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12508(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12509(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12510(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12511(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12512(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12513(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12514(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12515(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12516(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12517(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12518(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12519(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12520(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12521(a0:f64,a1:Array<Array<bool>|null>):Record8623|null{const r=new Record8623();r.v_w=a0;r.v_rows=a1;return r;}
function $object12467(a0:Record8623|null,a1:Record8623|null,a2:Record8623|null,a3:Record8623|null,a4:Record8623|null,a5:Record8623|null,a6:Record8623|null,a7:Record8623|null,a8:Record8623|null,a9:Record8623|null,a10:Record8623|null,a11:Record8623|null,a12:Record8623|null,a13:Record8623|null,a14:Record8623|null,a15:Record8623|null,a16:Record8623|null,a17:Record8623|null,a18:Record8623|null,a19:Record8623|null,a20:Record8623|null,a21:Record8623|null,a22:Record8623|null,a23:Record8623|null,a24:Record8623|null,a25:Record8623|null,a26:Record8623|null,a27:Record8623|null,a28:Record8623|null,a29:Record8623|null,a30:Record8623|null,a31:Record8623|null,a32:Record8623|null,a33:Record8623|null,a34:Record8623|null,a35:Record8623|null,a36:Record8623|null,a37:Record8623|null,a38:Record8623|null,a39:Record8623|null,a40:Record8623|null,a41:Record8623|null,a42:Record8623|null,a43:Record8623|null,a44:Record8623|null,a45:Record8623|null,a46:Record8623|null,a47:Record8623|null,a48:Record8623|null,a49:Record8623|null,a50:Record8623|null,a51:Record8623|null,a52:Record8623|null,a53:Record8623|null):Record3099{const r=new Record3099();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u21_=a36;r.v__u3f_=a37;r.v__u2b_=a38;r.v__u2d_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u3c_=a48;r.v__u3e_=a49;r.v__u3d_=a50;r.v__u28_=a51;r.v__u29_=a52;r.v__u23_=a53;return r;}
function $object12466(a0:f64,a1:f64,a2:f64,a3:Record3099):Record3090{const r=new Record3090();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object12408(a0:Record3090,a1:Record3090):Record3087{const r=new Record3087();r.v_mini=a0;r.v_big=a1;return r;}
function $object12522(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record993{const r=new Record993();r.v_outline=a0;r.v_rim=a1;r.v_top=a2;r.v_body=a3;r.v_low=a4;return r;}
function $object12524(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1901|null,a12:f64,a13:f64):Record1901|null{const r=new Record1901();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get12526(a:Array<Record1901|null>,i:f64):Record1901|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1901>(0);}
function $array12533(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get12535(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12536(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12537(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12538(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get12539(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object12540():Record1866{const r=new Record1866();return r;}
let savedFx:Record10134=changetype<Record10134>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1276();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_count=PARAM[6];o.v_from=PARAM[7];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1034(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
