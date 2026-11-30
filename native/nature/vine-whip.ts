// Native port of nature/vine-whip; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2077{v_length:f64=NaN;}
class Record2997{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1584{v_palette:Array<f64>=changetype<Array<f64>>(0);v_thorn:Array<f64>=changetype<Array<f64>>(0);v_soil:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record5863{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record6165{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record5957{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_life:f64=NaN;}
class Record6334{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_fl:f64=NaN;v_vf:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;}
class Record4511{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_s:f64=NaN;v_delay:f64=NaN;}
class Record6486{v_x:f64=NaN;v_t0:f64=NaN;v_w:f64=NaN;}
class support_Class619{v_list:Array<Record2211|null>=changetype<Array<Record2211|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2176=$object8575()){(this.v_list = []);
(this.v_ground = ($nullish8576=support_opts_625.v_ground,($nullish8576==null?(support_fn628):$nullish8576)));}
add(support_b_635:Record2211|null=changetype<Record2211>(0)):void{let support_life_637:f64=($nullish8558=support_b_635!.v_life,(isNaN($nullish8558)?1.0:$nullish8558));
this.v_list.push($object8559(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2211|null=$get8561(this.v_list,support_i_649);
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
if(($logical8563=($logical8562=(support_b_651!.v_g <= f64(0.0)),$logical8562?true:(support_b_651!.v_y < f64(support_floor_653))),$logical8563?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical8564=(support_b_651!.v_bounce > f64(0.0)),$logical8564?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items8565=this.v_list;for(let $i8566:i32=0;$i8566<$items8565.length;$i8566++){let support_b_663:Record2211|null=$items8565[$i8566];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array8568(((($nullish8569=support_b_663!.v_ramp,($nullish8569==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish8569))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get8570(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get8571(support_R_673,(f64(support_n_675) - f64(1.0))):$get8572(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get8573(support_R_673,(f64(support_n_675) - f64(3.0))):$get8574(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class shared_Class1095{v_list:Array<Record4511|null>=changetype<Array<Record4511|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(shared_ground_1101:((a0:f64)=>f64)=shared_fn1104){(this.v_list = []);
(this.v_ground = shared_ground_1101);}
add(shared_x_1116:f64=NaN,shared_y_1117:f64=NaN,shared_vx_1118:f64=NaN,shared_vy_1119:f64=NaN,shared_s_1120:f64=1.0,shared_delay_1121:f64=0.0):void{this.v_list.push($object8577(shared_x_1116,shared_y_1117,shared_vx_1118,shared_vy_1119,shared_s_1120,shared_delay_1121));}
update(shared_dt_1129:f64=NaN,shared_onLand_1130:((a0:Record4511|null,a1:f64)=>f64)=changetype<((a0:Record4511|null,a1:f64)=>f64)>(0)):void{{let shared_i_1132:f64=(f64(this.v_list.length) - f64(1.0));for(;(shared_i_1132 >= f64(0.0));shared_i_1132--){let shared_d_1134:Record4511|null=$get8579(this.v_list,shared_i_1132);
if((shared_d_1134!.v_delay > f64(0.0))){(shared_d_1134!.v_delay -= shared_dt_1129);
continue;}
let shared_drag_1136:f64=(f64(0.6) / f64(shared_d_1134!.v_s));let shared_py_1138:f64=shared_d_1134!.v_y;
(shared_d_1134!.v_vy += (f64(support_GRAVITY_613) * f64(shared_dt_1129)));
(shared_d_1134!.v_vx -= (f64((f64(shared_d_1134!.v_vx) * f64(shared_drag_1136))) * f64(shared_dt_1129)));
(shared_d_1134!.v_vy -= (f64((f64((f64(shared_d_1134!.v_vy) * f64(shared_drag_1136))) * f64(0.5))) * f64(shared_dt_1129)));
(shared_d_1134!.v_x += (f64(shared_d_1134!.v_vx) * f64(shared_dt_1129)));
(shared_d_1134!.v_y += (f64(shared_d_1134!.v_vy) * f64(shared_dt_1129)));
let shared_g_1140:f64=this.v_ground(shared_d_1134!.v_x);
if(($logical8581=($logical8580=(shared_d_1134!.v_vy > f64(0.0)),$logical8580?(shared_py_1138 <= f64(shared_g_1140)):false),$logical8581?(shared_d_1134!.v_y >= f64(shared_g_1140)):false)){(shared_onLand_1130!=null?shared_onLand_1130(shared_d_1134,shared_g_1140):NaN);
this.v_list.splice(i32(shared_i_1132),i32(1.0));}}}}
draw(shared_p_1147:Writer=changetype<Writer>(0),shared_C_1148:Array<f64>=changetype<Array<f64>>(0)):void{let shared_n_1150:f64=shared_C_1148.length;
{const $items8582=this.v_list;for(let $i8583:i32=0;$i8583<$items8582.length;$i8583++){let shared_d_1152:Record4511|null=$items8582[$i8583];{if((shared_d_1152!.v_delay > f64(0.0)))continue;
let shared_sp_1154:f64=($logical8584=hypot(shared_d_1152!.v_vx,shared_d_1152!.v_vy),truth($logical8584)?$logical8584:1.0);let shared_ux_1156:f64=(f64(shared_d_1152!.v_vx) / f64(shared_sp_1154));let shared_uy_1158:f64=(f64(shared_d_1152!.v_vy) / f64(shared_sp_1154));let shared_len_1160:f64=Math.min(5.0,(f64(0.5) + f64((f64(shared_sp_1154) * f64(0.012)))));
shared_p_1147.line((f64(shared_d_1152!.v_x) - f64((f64(shared_ux_1156) * f64(shared_len_1160)))),(f64(shared_d_1152!.v_y) - f64((f64(shared_uy_1158) * f64(shared_len_1160)))),(f64(shared_d_1152!.v_x) - f64(shared_ux_1156)),(f64(shared_d_1152!.v_y) - f64(shared_uy_1158)),$get8585(shared_C_1148,(f64(shared_n_1150) - f64(4.0))));
shared_p_1147.px(shared_d_1152!.v_x,shared_d_1152!.v_y,$get8586(shared_C_1148,(f64(shared_n_1150) - f64(1.0))));
if((shared_d_1152!.v_s > f64(1.0)))(shared_p_1147.px((f64(shared_d_1152!.v_x) - f64(shared_ux_1156)),(f64(shared_d_1152!.v_y) - f64(shared_uy_1158)),$get8587(shared_C_1148,(f64(shared_n_1150) - f64(2.0)))) , shared_p_1147.px((f64(shared_d_1152!.v_x) + f64(1.0)),shared_d_1152!.v_y,$get8588(shared_C_1148,(f64(shared_n_1150) - f64(3.0)))));
shared_p_1147.glow(shared_d_1152!.v_x,shared_d_1152!.v_y,(f64(3.0) + f64((f64(shared_d_1152!.v_s) * f64(1.5)))),$get8589(shared_C_1148,(f64(shared_n_1150) - f64(2.0))),0.3);}}}}}
class Record2154{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2166{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2211{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2176{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical8301:bool=false;
let $logical8310:f64=NaN;
let $logical8311:f64=NaN;
let $logical8330:bool=false;
let $nullish8338:f64=NaN;
let $nullish8339:f64=NaN;
let $logical8340:bool=false;
let $logical8341:bool=false;
let $logical8342:bool=false;
let $logical8343:bool=false;
let $logical8345:bool=false;
let $logical8347:bool=false;
let $logical8348:bool=false;
let $logical8354:bool=false;
let $logical8365:bool=false;
let $logical8366:bool=false;
let $logical8367:bool=false;
let $logical8371:bool=false;
let $logical8372:bool=false;
let $logical8373:bool=false;
let $logical8385:f64=NaN;
let $logical8386:bool=false;
let $logical8387:bool=false;
let $logical8388:bool=false;
let $logical8390:bool=false;
let $logical8391:f64=NaN;
let $logical8392:f64=NaN;
let $logical8393:f64=NaN;
let $logical8395:bool=false;
let $logical8396:bool=false;
let $logical8397:bool=false;
let $logical8402:bool=false;
let $logical8413:bool=false;
let $logical8418:f64=NaN;
let $logical8419:bool=false;
let $logical8426:bool=false;
let $logical8427:bool=false;
let $logical8433:f64=NaN;
let $logical8469:bool=false;
let $logical8476:f64=NaN;
let $logical8483:bool=false;
let $logical8494:bool=false;
let $logical8522:bool=false;
let $logical8541:bool=false;
let $nullish8558:f64=NaN;
let $logical8562:bool=false;
let $logical8563:bool=false;
let $logical8564:bool=false;
let $nullish8567:Array<f64>=changetype<Array<f64>>(0);
let $nullish8569:Array<f64>=changetype<Array<f64>>(0);
let $nullish8576:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical8580:bool=false;
let $logical8581:bool=false;
let $logical8584:f64=NaN;
let scene_dirt_1454:((a0:f64,a1:f64)=>void)=changetype<((a0:f64,a1:f64)=>void)>(0);
let scene_sunk_1452:bool=false;
let scene_cracked_1450:bool=false;
let scene_burst_1448:bool=false;
let scene_t_1446:f64=NaN;
let scene_spots_1444:Array<Record6486>=changetype<Array<Record6486>>(0);
let scene_torn_1442:Array<Record6334|null>=changetype<Array<Record6334|null>>(0);
let scene_chips_1440:Array<Record5957|null>=changetype<Array<Record5957|null>>(0);
let scene_lights_1438:Lights=changetype<Lights>(0);
let scene_drops_1436:shared_Class1095=changetype<shared_Class1095>(0);
let scene_ps_1434:Particles=changetype<Particles>(0);
let scene_R_1427:Rng=changetype<Rng>(0);
let scene_S_1425:Array<f64>=changetype<Array<f64>>(0);
let scene_T_1423:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1421:Array<f64>=changetype<Array<f64>>(0);
let shared_w_1058:f64=NaN;
let shared_sa_1054:f64=NaN;
let shared_ca_1052:f64=NaN;
let shared_len_1045:f64=NaN;
let shared_N_983:f64=NaN;
let shared_V_932:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_sa_930:f64=NaN;
let shared_ca_928:f64=NaN;
let shared_s_917:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical8301=(numbers_t_415 <= f64(numbers_t0_416)),$logical8301?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array8302((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object8303()):Array<Array<f64>|null>{const $bind8304:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind8304.v_jag)?0.22:$bind8304.v_jag);let shape_depth_485:f64=(isNaN($bind8304.v_depth)?5.0:$bind8304.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get8305(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind8307:Array<f64>|null=$get8306(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind8307![0];let shape_ay_498:f64=$bind8307![1];const $bind8309:Array<f64>|null=$get8308(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind8309![0];let shape_by_503:f64=$bind8309![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push8313(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical8310=shape_L_509,truth($logical8310)?$logical8310:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical8311=shape_L_509,truth($logical8311)?$logical8311:1.0)))))) * f64(shape_off_511))))],$get8312(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object8314()):Array<Array<Array<f64>|null>>{const $bind8315:Record514=$arg2;let shape_count_521:f64=(isNaN($bind8315.v_count)?3.0:$bind8315.v_count);let shape_len_523:f64=(isNaN($bind8315.v_len)?20.0:$bind8315.v_len);let shape_jag_525:f64=(isNaN($bind8315.v_jag)?0.3:$bind8315.v_jag);let shape_spread_527:f64=(isNaN($bind8315.v_spread)?0.9:$bind8315.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind8317:Array<f64>|null=$get8316(shape_path_519,shape_i_533);let shape_x_536:f64=$bind8317![0];let shape_y_538:f64=$bind8317![1];const $bind8319:Array<f64>|null=$get8318(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind8319![0];let shape_py_543:f64=$bind8319![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object8320(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from8325(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array8327((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get8328(support_R_707,(f64(support_n_709) - f64(2.0))):$get8329(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical8330=(support_r_739 <= f64(0.0)),$logical8330?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array8331((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get8332(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get8333(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get8334(support_R_750,(f64(support_n_752) - f64(3.0))):$get8335(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2997=$object8336()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array8337((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish8338=support_opts_786.v_a,(isNaN($nullish8338)?1.0:$nullish8338));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish8339=support_opts_786.v_glint,(isNaN($nullish8339)?-(1.0):$nullish8339));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical8343=($logical8341=($logical8340=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical8340?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical8341?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical8343?true:(($logical8342=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical8342?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get8344(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical8345=(support_glint_805 >= f64(0.0)),$logical8345?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get8346(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical8348=($logical8347=(support_u_816 >= f64(0.0)),$logical8347?(support_u_816 <= f64(1.0)):false),$logical8348?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_stoneShape_836(shared_R_846:Rng=changetype<Rng>(0),shared_n_847:f64=shared_R_846.int(5.0,7.0)):Array<Array<f64>>{let shared_pts_849:Array<Array<f64>>=[];let shared_a0_851:f64=shared_R_846.range(0.0,TAU);let shared_squash_853:f64=shared_R_846.range(0.7,1.0);
{let shared_i_855:f64=0.0;for(;(shared_i_855 < f64(shared_n_847));shared_i_855++){let shared_a_857:f64=(f64(shared_a0_851) + f64((f64(((f64(((f64(shared_i_855) + f64(shared_R_846.range(-(0.28),0.28))))) * f64(TAU)))) / f64(shared_n_847))));let shared_r_859:f64=shared_R_846.range(0.72,1.12);
shared_pts_849.push([(f64(cos(shared_a_857)) * f64(shared_r_859)),(f64((f64(sin(shared_a_857)) * f64(shared_r_859))) * f64(shared_squash_853))]);}}
return shared_pts_849;
return changetype<Array<Array<f64>>>(0);}
function shared_fn871(shared_V_872:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_x_873:f64=NaN,shared_y_874:f64=NaN):bool{let shared_inside_876:bool=false;
{let shared_i_878:f64=0.0;let shared_j_880:f64=(f64(shared_V_872.length) - f64(1.0));for(;(shared_i_878 < f64(shared_V_872.length));(shared_j_880 = shared_i_878++)){const $bind8351:Array<f64>|null=$get8350(shared_V_872,shared_i_878);let shared_xi_883:f64=$bind8351![0];let shared_yi_885:f64=$bind8351![1];const $bind8353:Array<f64>|null=$get8352(shared_V_872,shared_j_880);let shared_xj_888:f64=$bind8353![0];let shared_yj_890:f64=$bind8353![1];
if(($logical8354=((shared_yi_885 > f64(shared_y_874)) != (shared_yj_890 > f64(shared_y_874))),$logical8354?(shared_x_873 < f64((f64((f64(((f64(((f64(shared_xj_888) - f64(shared_xi_883)))) * f64(((f64(shared_y_874) - f64(shared_yi_885))))))) / f64(((f64(shared_yj_890) - f64(shared_yi_885)))))) + f64(shared_xi_883)))):false))(shared_inside_876 = !(shared_inside_876));}}
return shared_inside_876;
return false;}
function shared_drawRock_838(shared_p_914:Writer=changetype<Writer>(0),shared_x_915:f64=NaN,shared_y_916:f64=NaN,$arg3:f64=NaN,shared_a_918:f64=NaN,shared_pts_919:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),shared_S_920:Array<f64>=changetype<Array<f64>>(0),shared_alpha_921:f64=1.0,shared_white_922:bool=false):void{shared_s_917=$arg3;let shared_n_924:f64=shared_S_920.length;let shared_top_926:f64=(f64(shared_n_924) - f64(2.0));shared_ca_928=cos(shared_a_918);shared_sa_930=sin(shared_a_918);
if((shared_s_917 < f64(1.4))){shared_p_914.dot(shared_x_915,shared_y_916,$get8355(shared_S_920,(f64(shared_top_926) - f64(1.0))),shared_alpha_921);
shared_p_914.dot((f64(shared_x_915) + f64(1.0)),shared_y_916,$get8356(shared_S_920,(f64(shared_top_926) - f64(3.0))),shared_alpha_921);
return;}
shared_V_932=$array8357((shared_pts_919)!,shared_fn936);
let shared_ang_942:Array<f64>=$array8358((shared_V_932)!,shared_fn946);
let shared_lit_952:Array<f64>=$array8359((shared_V_932)!,shared_fn957);
let shared_X0_979:f64=(f64((f64(Math.floor(shared_x_915)) - f64(Math.ceil((f64(shared_s_917) * f64(1.25)))))) - f64(1.0));let shared_Y0_981:f64=(f64((f64(Math.floor(shared_y_916)) - f64(Math.ceil((f64(shared_s_917) * f64(1.25)))))) - f64(1.0));shared_N_983=Math.min(62.0,(f64((f64(2.0) * f64(Math.ceil((f64(shared_s_917) * f64(1.25)))))) + f64(3.0)));
{let shared_j_985:f64=0.0;for(;(shared_j_985 < f64(shared_N_983));shared_j_985++){let shared_i_987:f64=0.0;for(;(shared_i_987 < f64(shared_N_983));shared_i_987++){let shared_dx_989:f64=(f64((f64((f64(shared_X0_979) + f64(shared_i_987))) + f64(0.5))) - f64(shared_x_915));let shared_dy_991:f64=(f64((f64((f64(shared_Y0_981) + f64(shared_j_985))) + f64(0.5))) - f64(shared_y_916));let shared_k_993:f64=(f64((f64(shared_j_985) * f64(64.0))) + f64(shared_i_987));
$store8360(shared_MASK_892,shared_k_993,(shared_inPoly_865(shared_V_932,shared_dx_989,shared_dy_991)?1.0:0.0));
if(!(truth($get8361(shared_MASK_892,shared_k_993))))continue;
let shared_g_995:f64=atan2(shared_dy_991,shared_dx_989);
let shared_f_997:f64=0.0;
{let shared_q_999:f64=0.0;for(;(shared_q_999 < f64(shared_ang_942.length));shared_q_999++){let shared_a0_1001:f64=$get8362(shared_ang_942,shared_q_999);let shared_a1_1003:f64=$get8363(shared_ang_942,(f64(((f64(shared_q_999) + f64(1.0)))) % f64(shared_ang_942.length)));
let shared_d_1005:f64=(f64(((f64(shared_g_995) - f64(shared_a0_1001)))) % f64(TAU));let shared_span_1007:f64=(f64(((f64(shared_a1_1003) - f64(shared_a0_1001)))) % f64(TAU));
if((shared_d_1005 < f64(0.0)))(shared_d_1005 += TAU);
if((shared_span_1007 < f64(0.0)))(shared_span_1007 += TAU);
if((shared_d_1005 <= f64(shared_span_1007))){(shared_f_997 = shared_q_999);
break;}}}
$store8364(shared_FACE_894,shared_k_993,shared_f_997);}}}
let shared_at_1009:((a0:f64,a1:f64)=>bool)=shared_fn1014;
{let shared_j_1018:f64=-(1.0);for(;(shared_j_1018 <= f64(shared_N_983));shared_j_1018++){let shared_i_1020:f64=-(1.0);for(;(shared_i_1020 <= f64(shared_N_983));shared_i_1020++){let shared_X_1022:f64=(f64(shared_X0_979) + f64(shared_i_1020));let shared_Y_1024:f64=(f64(shared_Y0_981) + f64(shared_j_1018));
if(!(shared_at_1009(shared_i_1020,shared_j_1018))){if(($logical8367=($logical8366=($logical8365=shared_at_1009((f64(shared_i_1020) - f64(1.0)),shared_j_1018),$logical8365?true:shared_at_1009((f64(shared_i_1020) + f64(1.0)),shared_j_1018)),$logical8366?true:shared_at_1009(shared_i_1020,(f64(shared_j_1018) - f64(1.0)))),$logical8367?true:shared_at_1009(shared_i_1020,(f64(shared_j_1018) + f64(1.0)))))shared_p_914.dot(shared_X_1022,shared_Y_1024,$get8368(shared_S_920,0.0),shared_alpha_921);
continue;}
if(shared_white_922){shared_p_914.dot(shared_X_1022,shared_Y_1024,WHITE,shared_alpha_921);
continue;}
let shared_L_1026:f64=$get8369(shared_lit_952,$get8370(shared_FACE_894,(f64((f64(shared_j_1018) * f64(64.0))) + f64(shared_i_1020))));let shared_edge_1028:bool=($logical8373=($logical8372=($logical8371=!(shared_at_1009((f64(shared_i_1020) - f64(1.0)),shared_j_1018)),$logical8371?true:!(shared_at_1009((f64(shared_i_1020) + f64(1.0)),shared_j_1018))),$logical8372?true:!(shared_at_1009(shared_i_1020,(f64(shared_j_1018) - f64(1.0))))),$logical8373?true:!(shared_at_1009(shared_i_1020,(f64(shared_j_1018) + f64(1.0)))));
let shared_c_1030:f64=((shared_L_1026 > f64(0.55))?$get8374(shared_S_920,shared_top_926):((shared_L_1026 > f64(0.15))?$get8375(shared_S_920,(f64(shared_top_926) - f64(1.0))):((shared_L_1026 > f64(-(0.3)))?$get8376(shared_S_920,(f64(shared_top_926) - f64(2.0))):$get8377(shared_S_920,(f64(shared_top_926) - f64(3.0))))));
if(shared_edge_1028)(shared_c_1030 = ((shared_L_1026 > f64(0.3))?$get8378(shared_S_920,(f64(shared_top_926) + f64(1.0))):((shared_L_1026 < f64(-(0.2)))?$get8379(shared_S_920,Math.max(1.0,(f64(shared_top_926) - f64(4.0)))):shared_c_1030)));
shared_p_914.dot(shared_X_1022,shared_Y_1024,shared_c_1030,shared_alpha_921);}}}}
function shared_fn936($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{const $bind8380:Array<f64>=$arg0;let shared_u_938:f64=$bind8380[0];let shared_v_940:f64=$bind8380[1];return [(f64(((f64((f64(shared_u_938) * f64(shared_ca_928))) - f64((f64(shared_v_940) * f64(shared_sa_930)))))) * f64(shared_s_917)),(f64(((f64((f64(shared_u_938) * f64(shared_sa_930))) + f64((f64(shared_v_940) * f64(shared_ca_928)))))) * f64(shared_s_917))];
return changetype<Array<f64>>(0);}
function shared_fn946($arg0:Array<f64>|null=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind8381:Array<f64>|null=$arg0;let shared_vx_948:f64=$bind8381![0];let shared_vy_950:f64=$bind8381![1];return atan2(shared_vy_950,shared_vx_948);
return NaN;}
function shared_fn957($arg0:Array<f64>|null=changetype<Array<f64>>(0),shared_i_962:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind8382:Array<f64>|null=$arg0;let shared_ax_959:f64=$bind8382![0];let shared_ay_961:f64=$bind8382![1];const $bind8384:Array<f64>|null=$get8383(shared_V_932,(f64(((f64(shared_i_962) + f64(1.0)))) % f64(shared_V_932.length)));let shared_bx_965:f64=$bind8384![0];let shared_by_967:f64=$bind8384![1];let shared_ex_969:f64=(f64(shared_bx_965) - f64(shared_ax_959));let shared_ey_971:f64=(f64(shared_by_967) - f64(shared_ay_961));let shared_l_973:f64=($logical8385=hypot(shared_ex_969,shared_ey_971),truth($logical8385)?$logical8385:1.0);
let shared_nx_975:f64=(f64(shared_ey_971) / f64(shared_l_973));let shared_ny_977:f64=(f64(-(shared_ex_969)) / f64(shared_l_973));
if(((f64((f64(shared_nx_975) * f64(((f64(shared_ax_959) + f64(shared_bx_965)))))) + f64((f64(shared_ny_977) * f64(((f64(shared_ay_961) + f64(shared_by_967))))))) < f64(0.0)))(((shared_nx_975 = -(shared_nx_975))) , ((shared_ny_977 = -(shared_ny_977))));
return (f64((f64(shared_nx_975) * f64(shared_LX_861))) + f64((f64(shared_ny_977) * f64(shared_LY_863))));
return NaN;}
function shared_fn1014(shared_i_1015:f64=NaN,shared_j_1016:f64=NaN):bool{return ($logical8390=($logical8388=($logical8387=($logical8386=(shared_i_1015 >= f64(0.0)),$logical8386?(shared_j_1016 >= f64(0.0)):false),$logical8387?(shared_i_1015 < f64(shared_N_983)):false),$logical8388?(shared_j_1016 < f64(shared_N_983)):false),$logical8390?($get8389(shared_MASK_892,(f64((f64(shared_j_1016) * f64(64.0))) + f64(shared_i_1015))) == 1.0):false);
return false;}
function shared_drawLeaf_840(shared_p_1042:Writer=changetype<Writer>(0),shared_x_1043:f64=NaN,shared_y_1044:f64=NaN,$arg3:f64=NaN,shared_wid_1046:f64=NaN,shared_ang_1047:f64=NaN,shared_fl_1048:f64=NaN,shared_pal_1049:Array<f64>=changetype<Array<f64>>(0),shared_alpha_1050:f64=1.0):void{shared_len_1045=$arg3;shared_ca_1052=cos(shared_ang_1047);shared_sa_1054=sin(shared_ang_1047);let shared_sq_1056:f64=cos(shared_fl_1048);shared_w_1058=Math.max(0.55,(f64(Math.abs(shared_sq_1056)) * f64(shared_wid_1046)));let shared_under_1060:bool=(shared_sq_1056 < f64(0.0));
let shared_R_1062:f64=Math.ceil((f64((f64(shared_len_1045) / f64(2.0))) + f64(2.0)));let shared_X_1064:f64=round(shared_x_1043);let shared_Y_1066:f64=round(shared_y_1044);
let shared_inside_1068:((a0:f64,a1:f64)=>f64)=shared_fn1073;
{let shared_j_1083:f64=-(shared_R_1062);for(;(shared_j_1083 <= f64(shared_R_1062));shared_j_1083++){let shared_i_1085:f64=-(shared_R_1062);for(;(shared_i_1085 <= f64(shared_R_1062));shared_i_1085++){let shared_s_1087:f64=shared_inside_1068(shared_i_1085,shared_j_1083);
if(!(truth(shared_s_1087))){if(truth(($logical8393=($logical8392=($logical8391=shared_inside_1068((f64(shared_i_1085) - f64(1.0)),shared_j_1083),truth($logical8391)?$logical8391:shared_inside_1068((f64(shared_i_1085) + f64(1.0)),shared_j_1083)),truth($logical8392)?$logical8392:shared_inside_1068(shared_i_1085,(f64(shared_j_1083) - f64(1.0)))),truth($logical8393)?$logical8393:shared_inside_1068(shared_i_1085,(f64(shared_j_1083) + f64(1.0))))))shared_p_1042.dot((f64(shared_X_1064) + f64(shared_i_1085)),(f64(shared_Y_1066) + f64(shared_j_1083)),$get8394(shared_pal_1049,0.0),shared_alpha_1050);
continue;}
let shared_u_1089:f64=(f64((f64((f64(((f64(shared_i_1085) + f64(0.5)))) * f64(shared_ca_1052))) + f64((f64(((f64(shared_j_1083) + f64(0.5)))) * f64(shared_sa_1054))))) + f64((f64(shared_len_1045) / f64(2.0))));let shared_v_1091:f64=(f64((f64(-(((f64(shared_i_1085) + f64(0.5))))) * f64(shared_sa_1054))) + f64((f64(((f64(shared_j_1083) + f64(0.5)))) * f64(shared_ca_1052))));
let shared_rib_1093:bool=($logical8397=($logical8396=($logical8395=(Math.abs(shared_v_1091) < f64(0.5)),$logical8395?(shared_u_1089 > f64((f64(shared_len_1045) * f64(0.12)))):false),$logical8396?(shared_u_1089 < f64((f64(shared_len_1045) * f64(0.88)))):false),$logical8397?(shared_w_1058 > f64(1.2)):false);
shared_p_1042.dot((f64(shared_X_1064) + f64(shared_i_1085)),(f64(shared_Y_1066) + f64(shared_j_1083)),(shared_rib_1093?$get8398(shared_pal_1049,1.0):((((shared_s_1087 == 1.0)) != shared_under_1060)?$get8399(shared_pal_1049,3.0):$get8400(shared_pal_1049,2.0))),shared_alpha_1050);}}}
shared_p_1042.dot((f64(shared_X_1064) - f64((f64(shared_ca_1052) * f64(((f64((f64(shared_len_1045) / f64(2.0))) + f64(1.0))))))),(f64(shared_Y_1066) - f64((f64(shared_sa_1054) * f64(((f64((f64(shared_len_1045) / f64(2.0))) + f64(1.0))))))),$get8401(shared_pal_1049,1.0),shared_alpha_1050);}
function shared_fn1073(shared_i_1074:f64=NaN,shared_j_1075:f64=NaN):f64{let shared_u_1077:f64=(f64((f64((f64(((f64(shared_i_1074) + f64(0.5)))) * f64(shared_ca_1052))) + f64((f64(((f64(shared_j_1075) + f64(0.5)))) * f64(shared_sa_1054))))) + f64((f64(shared_len_1045) / f64(2.0))));let shared_v_1079:f64=(f64((f64(-(((f64(shared_i_1074) + f64(0.5))))) * f64(shared_sa_1054))) + f64((f64(((f64(shared_j_1075) + f64(0.5)))) * f64(shared_ca_1052))));
if(($logical8402=(shared_u_1077 < f64(0.0)),$logical8402?true:(shared_u_1077 > f64(shared_len_1045))))return 0.0;
let shared_half_1081:f64=(f64(shared_w_1058) * f64(pow(sin((f64(((f64(Math.PI) * f64(shared_u_1077)))) / f64(shared_len_1045))),0.75)));
return ((Math.abs(shared_v_1079) <= f64(shared_half_1081))?(((shared_v_1079 < f64(0.0))?1.0:2.0)):0.0);
return NaN;}
function shared_fn1104($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1190(scene_u_1191:f64=NaN):f64{return (((scene_u_1191 <= f64(0.0))?0.0:(f64(1.0) - f64((f64(exp((f64(-(scene_u_1191)) / f64(scene_TAU_S_1180)))) * f64(((f64(cos((f64(scene_OMEGA_1182) * f64(scene_u_1191)))) + f64((f64(sin((f64(scene_OMEGA_1182) * f64(scene_u_1191)))) / f64(((f64(scene_OMEGA_1182) * f64(scene_TAU_S_1180))))))))))))));
return NaN;}
function scene_pose_1162(scene_t_1196:f64=NaN):Array<Array<f64>|null>|null{let scene_grow_1198:f64=(f64(ease_outCubic(clamp((f64(scene_t_1196) / f64(0.14))))) * f64(((f64(1.0) - f64(ease_inCubic(clamp((f64(((f64(scene_t_1196) - f64(1.0)))) / f64(0.3)))))))));let scene_rear_1200:f64=smooth(0.1,scene_LASH_1176,scene_t_1196);let scene_relax_1202:f64=smooth(0.82,1.0,scene_t_1196);
let scene_pts_1204:Array<Array<f64>|null>|null=[[0.0,(f64(((f64(1.0) - f64(scene_grow_1198)))) * f64(((f64((f64(scene_N_1172) * f64(scene_LS_1174))) + f64(6.0)))))]];
{let scene_i_1206:f64=0.0;for(;(scene_i_1206 < f64(scene_N_1172));scene_i_1206++){let scene_s_1208:f64=(f64(scene_i_1206) / f64(scene_N_1172));let scene_stand_1210:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64((f64(0.25) * f64(sin((f64((f64(scene_s_1208) * f64(3.0))) + f64((f64(scene_t_1196) * f64(7.0)))))))) * f64(scene_s_1208))));
let scene_back_1212:f64=(f64((f64((f64(-(Math.PI)) / f64(2.0))) - f64(0.3))) - f64((f64(1.65) * f64(pow(scene_s_1208,1.3)))));let scene_out_1214:f64=(f64(-(1.0)) + f64((f64(0.9) * f64(pow(scene_s_1208,0.6)))));
let scene_a_1216:f64=lerp(scene_stand_1210,scene_back_1212,scene_rear_1200);
(scene_a_1216 = lerp(scene_a_1216,scene_out_1214,scene_spring_1186((f64((f64(scene_t_1196) - f64(scene_LASH_1176))) - f64((f64(scene_LAG_1178) * f64(scene_i_1206)))))));
(scene_a_1216 = lerp(scene_a_1216,scene_stand_1210,scene_relax_1202));
const $bind8404:Array<f64>|null=$get8403(scene_pts_1204,scene_i_1206);let scene_x_1219:f64=$bind8404![0];let scene_y_1221:f64=$bind8404![1];
scene_pts_1204!.push([(f64(scene_x_1219) + f64((f64(cos(scene_a_1216)) * f64(scene_LS_1174)))),(f64(scene_y_1221) + f64((f64(sin(scene_a_1216)) * f64(scene_LS_1174))))]);}}
return scene_pts_1204;
return changetype<Array<Array<f64>|null>>(0);}
function scene_haze_1164(scene_p_1229:Writer=changetype<Writer>(0),scene_pts_1230:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),scene_c_1231:f64=NaN,scene_a_1232:f64=NaN):void{let scene_x0_1234:f64=Infinity;let scene_y0_1236:f64=Infinity;let scene_x1_1238:f64=-(Infinity);let scene_y1_1240:f64=-(Infinity);
{const $items8406=scene_pts_1230;for(let $i8407:i32=0;$i8407<$items8406.length;$i8407++){const $bind8408:Array<f64>|null=$items8406[$i8407];let scene_x_1243:f64=$bind8408![0];let scene_y_1245:f64=$bind8408![1];(((((scene_x0_1234 = Math.min(scene_x0_1234,scene_x_1243))) , ((scene_x1_1238 = Math.max(scene_x1_1238,scene_x_1243)))) , ((scene_y0_1236 = Math.min(scene_y0_1236,scene_y_1245)))) , ((scene_y1_1240 = Math.max(scene_y1_1240,scene_y_1245))));}}
{let scene_y_1247:f64=Math.floor(scene_y0_1236);for(;(scene_y_1247 <= f64(Math.ceil(scene_y1_1240)));scene_y_1247++){let scene_x_1249:f64=Math.floor(scene_x0_1234);for(;(scene_x_1249 <= f64(Math.ceil(scene_x1_1238)));scene_x_1249++){let scene_inside_1251:bool=false;
{let scene_i_1253:f64=0.0;let scene_j_1255:f64=(f64(scene_pts_1230.length) - f64(1.0));for(;(scene_i_1253 < f64(scene_pts_1230.length));(scene_j_1255 = scene_i_1253++)){const $bind8410:Array<f64>|null=$get8409(scene_pts_1230,scene_i_1253);let scene_xi_1258:f64=$bind8410![0];let scene_yi_1260:f64=$bind8410![1];const $bind8412:Array<f64>|null=$get8411(scene_pts_1230,scene_j_1255);let scene_xj_1263:f64=$bind8412![0];let scene_yj_1265:f64=$bind8412![1];
if(($logical8413=((scene_yi_1260 > f64((f64(scene_y_1247) + f64(0.5)))) != (scene_yj_1265 > f64((f64(scene_y_1247) + f64(0.5))))),$logical8413?((f64(scene_x_1249) + f64(0.5)) < f64((f64((f64(((f64(((f64(scene_xj_1263) - f64(scene_xi_1258)))) * f64(((f64((f64(scene_y_1247) + f64(0.5))) - f64(scene_yi_1260))))))) / f64(((f64(scene_yj_1265) - f64(scene_yi_1260)))))) + f64(scene_xi_1258)))):false))(scene_inside_1251 = !(scene_inside_1251));}}
if(scene_inside_1251)scene_p_1229.blend(scene_x_1249,scene_y_1247,scene_c_1231,scene_a_1232);}}}}
function scene_fn1271(scene_s_1272:f64=NaN):f64{return (f64(1.2) + f64((f64(4.8) * f64(pow((f64(1.0) - f64(scene_s_1272)),0.7)))));
return NaN;}
function scene_vine_1166(scene_p_1278:Writer=changetype<Writer>(0),scene_pts_1279:Array<Array<f64>|null>|null=changetype<Array<Array<f64>|null>>(0),scene_C_1280:Array<f64>=changetype<Array<f64>>(0)):void{{let scene_i_1282:f64=0.0;for(;(scene_i_1282 < f64(scene_N_1172));scene_i_1282++){const $bind8415:Array<f64>|null=$get8414(scene_pts_1279,scene_i_1282);let scene_ax_1285:f64=$bind8415![0];let scene_ay_1287:f64=$bind8415![1];const $bind8417:Array<f64>|null=$get8416(scene_pts_1279,(f64(scene_i_1282) + f64(1.0)));let scene_bx_1290:f64=$bind8417![0];let scene_by_1292:f64=$bind8417![1];let scene_dx_1294:f64=(f64(scene_bx_1290) - f64(scene_ax_1285));let scene_dy_1296:f64=(f64(scene_by_1292) - f64(scene_ay_1287));let scene_L_1298:f64=($logical8418=hypot(scene_dx_1294,scene_dy_1296),truth($logical8418)?$logical8418:1.0);let scene_nx_1300:f64=(f64(-(scene_dy_1296)) / f64(scene_L_1298));let scene_ny_1302:f64=(f64(scene_dx_1294) / f64(scene_L_1298));
let scene_w0_1304:f64=(f64(scene_width_1267((f64(scene_i_1282) / f64(scene_N_1172)))) / f64(2.0));let scene_w1_1306:f64=(f64(scene_width_1267((f64(((f64(scene_i_1282) + f64(1.0)))) / f64(scene_N_1172)))) / f64(2.0));let scene_up_1308:f64=(((f64((f64(scene_nx_1300) * f64(-(0.6)))) + f64((f64(scene_ny_1302) * f64(-(0.8))))) > f64(0.0))?1.0:-(1.0));
let scene_X0_1310:f64=Math.floor((f64(Math.min(scene_ax_1285,scene_bx_1290)) - f64(4.0)));let scene_X1_1312:f64=Math.ceil((f64(Math.max(scene_ax_1285,scene_bx_1290)) + f64(4.0)));let scene_Y0_1314:f64=Math.floor((f64(Math.min(scene_ay_1287,scene_by_1292)) - f64(4.0)));let scene_Y1_1316:f64=Math.ceil((f64(Math.max(scene_ay_1287,scene_by_1292)) + f64(4.0)));
{let scene_y_1318:f64=scene_Y0_1314;for(;(scene_y_1318 <= f64(scene_Y1_1316));scene_y_1318++){let scene_x_1320:f64=scene_X0_1310;for(;(scene_x_1320 <= f64(scene_X1_1312));scene_x_1320++){if((scene_y_1318 > f64(0.0)))continue;
let scene_px_1322:f64=(f64((f64(scene_x_1320) + f64(0.5))) - f64(scene_ax_1285));let scene_py_1324:f64=(f64((f64(scene_y_1318) + f64(0.5))) - f64(scene_ay_1287));let scene_u_1326:f64=(f64(((f64((f64(scene_px_1322) * f64(scene_dx_1294))) + f64((f64(scene_py_1324) * f64(scene_dy_1296)))))) / f64(((f64(scene_L_1298) * f64(scene_L_1298)))));
if(($logical8419=(scene_u_1326 < f64(-(0.15))),$logical8419?true:(scene_u_1326 > f64(1.15))))continue;
let scene_d_1328:f64=(f64((f64(scene_px_1322) * f64(scene_nx_1300))) + f64((f64(scene_py_1324) * f64(scene_ny_1302))));let scene_w_1330:f64=(f64(lerp(scene_w0_1304,scene_w1_1306,clamp(scene_u_1326))) + f64(0.35));
if((Math.abs(scene_d_1328) > f64(scene_w_1330)))continue;
let scene_side_1332:f64=(f64(Math.sign(scene_d_1328)) * f64(scene_up_1308));let scene_q_1334:f64=(f64(Math.abs(scene_d_1328)) / f64(scene_w_1330));let scene_arc_1336:f64=(f64(((f64(scene_i_1282) + f64(scene_u_1326)))) * f64(scene_LS_1174));
let scene_c_1338:f64=((scene_q_1334 > f64(0.8))?(((scene_side_1332 > f64(0.0))?$get8420(scene_C_1280,5.0):$get8421(scene_C_1280,1.0))):((scene_side_1332 > f64(0.0))?(((scene_q_1334 > f64(0.35))?$get8422(scene_C_1280,4.0):$get8423(scene_C_1280,3.0))):((scene_q_1334 > f64(0.4))?$get8424(scene_C_1280,2.0):$get8425(scene_C_1280,3.0))));
if(($logical8427=($logical8426=(scene_w_1330 > f64(1.6)),$logical8426?(Math.abs((f64(((f64(((f64(scene_arc_1336) + f64((f64(scene_d_1328) * f64(0.8)))))) % f64(5.0)))) - f64(2.5))) < f64(0.45)):false),$logical8427?(scene_q_1334 < f64(0.8)):false))(scene_c_1338 = $get8428(scene_C_1280,2.0));
scene_p_1278.px(scene_x_1320,scene_y_1318,scene_c_1338);}}}}}}
function scene_thorns_1168(scene_p_1347:Writer=changetype<Writer>(0),scene_pts_1348:Array<Array<f64>|null>|null=changetype<Array<Array<f64>|null>>(0),scene_T_1349:Array<f64>=changetype<Array<f64>>(0),scene_C_1350:Array<f64>=changetype<Array<f64>>(0),scene_t_1351:f64=NaN,scene_R_1352:f64=NaN):void{{let scene_i_1354:f64=2.0;for(;(scene_i_1354 < f64((f64(scene_N_1172) - f64(1.0))));(scene_i_1354 += 2.0)){const $bind8430:Array<f64>|null=$get8429(scene_pts_1348,scene_i_1354);let scene_ax_1357:f64=$bind8430![0];let scene_ay_1359:f64=$bind8430![1];const $bind8432:Array<f64>|null=$get8431(scene_pts_1348,(f64(scene_i_1354) + f64(1.0)));let scene_bx_1362:f64=$bind8432![0];let scene_by_1364:f64=$bind8432![1];let scene_dx_1366:f64=(f64(scene_bx_1362) - f64(scene_ax_1357));let scene_dy_1368:f64=(f64(scene_by_1364) - f64(scene_ay_1359));let scene_L_1370:f64=($logical8433=hypot(scene_dx_1366,scene_dy_1368),truth($logical8433)?$logical8433:1.0);let scene_side_1372:f64=(truth((f64(((f64(scene_i_1354) / f64(2.0)))) % f64(2.0)))?1.0:-(1.0));
let scene_nx_1374:f64=(f64(((f64(-(scene_dy_1368)) / f64(scene_L_1370)))) * f64(scene_side_1372));let scene_ny_1376:f64=(f64(((f64(scene_dx_1366) / f64(scene_L_1370)))) * f64(scene_side_1372));let scene_w_1378:f64=(f64(scene_width_1267((f64(scene_i_1354) / f64(scene_N_1172)))) / f64(2.0));let scene_len_1380:f64=(f64(1.8) + f64((f64(2.4) * f64(((f64(1.0) - f64((f64(scene_i_1354) / f64(scene_N_1172)))))))));let scene_tx0_1382:f64=(f64(scene_dx_1366) / f64(scene_L_1370));let scene_ty0_1384:f64=(f64(scene_dy_1368) / f64(scene_L_1370));
let scene_x0_1386:f64=(f64(scene_ax_1357) + f64((f64(scene_nx_1374) * f64(((f64(scene_w_1378) - f64(0.5)))))));let scene_y0_1388:f64=(f64(scene_ay_1359) + f64((f64(scene_ny_1376) * f64(((f64(scene_w_1378) - f64(0.5)))))));let scene_tx_1390:f64=(f64((f64(scene_x0_1386) + f64((f64(scene_nx_1374) * f64(scene_len_1380))))) - f64((f64((f64(scene_tx0_1382) * f64(scene_len_1380))) * f64(0.7))));let scene_ty_1392:f64=(f64((f64(scene_y0_1388) + f64((f64(scene_ny_1376) * f64(scene_len_1380))))) - f64((f64((f64(scene_ty0_1384) * f64(scene_len_1380))) * f64(0.7))));
if((scene_y0_1388 > f64(0.0)))continue;
scene_p_1347.tri((f64(scene_x0_1386) - f64((f64(scene_tx0_1382) * f64(1.6)))),(f64(scene_y0_1388) - f64((f64(scene_ty0_1384) * f64(1.6)))),(f64(scene_x0_1386) + f64((f64(scene_tx0_1382) * f64(1.4)))),(f64(scene_y0_1388) + f64((f64(scene_ty0_1384) * f64(1.4)))),scene_tx_1390,scene_ty_1392,$get8434(scene_T_1349,1.0));
scene_p_1347.line((f64(scene_x0_1386) + f64((f64(scene_tx0_1382) * f64(0.8)))),(f64(scene_y0_1388) + f64((f64(scene_ty0_1384) * f64(0.8)))),scene_tx_1390,scene_ty_1392,$get8435(scene_T_1349,2.0));
scene_p_1347.px(scene_tx_1390,scene_ty_1392,$get8436(scene_T_1349,3.0));}}
{const $items8437=[7.0,13.0,18.0];for(let $i8438:i32=0;$i8438<$items8437.length;$i8438++){let scene_k_1394:f64=$items8437[$i8438];{const $bind8440:Array<f64>|null=$get8439(scene_pts_1348,scene_k_1394);let scene_ax_1397:f64=$bind8440![0];let scene_ay_1399:f64=$bind8440![1];const $bind8442:Array<f64>|null=$get8441(scene_pts_1348,(f64(scene_k_1394) + f64(1.0)));let scene_bx_1402:f64=$bind8442![0];let scene_by_1404:f64=$bind8442![1];let scene_a_1406:f64=atan2((f64(scene_by_1404) - f64(scene_ay_1399)),(f64(scene_bx_1402) - f64(scene_ax_1397)));let scene_side_1408:f64=(truth((f64(scene_k_1394) % f64(2.0)))?1.0:-(1.0));
if((scene_ay_1399 > f64(-(2.0))))continue;
let scene_la_1410:f64=(f64((f64(scene_a_1406) + f64((f64(scene_side_1408) * f64(1.1))))) + f64((f64(sin((f64((f64(scene_t_1351) * f64(9.0))) + f64(scene_k_1394)))) * f64(0.2))));let scene_lx_1412:f64=(f64(scene_ax_1397) + f64((f64(cos(scene_la_1410)) * f64(4.0))));let scene_ly_1414:f64=(f64(scene_ay_1399) + f64((f64(sin(scene_la_1410)) * f64(4.0))));
shared_drawLeaf_840(scene_p_1347,scene_lx_1412,scene_ly_1414,7.0,2.2,scene_la_1410,(f64(0.3) + f64((f64(sin((f64((f64(scene_t_1351) * f64(5.0))) + f64(scene_k_1394)))) * f64(0.4)))),[$get8443(scene_C_1350,1.0),$get8444(scene_C_1350,3.0),$get8445(scene_C_1350,5.0),$get8446(scene_C_1350,6.0)]);}}}}
function scene_create_1170(scene_o_1419:Record1584=changetype<Record1584>(0)):Record6165{scene_C_1421=fit(scene_o_1419.v_palette,8.0);scene_T_1423=fit(scene_o_1419.v_thorn,4.0);scene_S_1425=fit(scene_o_1419.v_soil,8.0);scene_R_1427=new Rng(scene_o_1419.v_seed);let scene_floor_1429:((a0:f64)=>f64)=scene_fn1432;
scene_ps_1434=new Particles(scene_R_1427,scene_floor_1429,[$get8452(scene_C_1421,7.0),$get8453(scene_C_1421,6.0),$get8454(scene_C_1421,5.0),$get8455(scene_C_1421,4.0)],0);
scene_drops_1436=new shared_Class1095(scene_floor_1429);scene_lights_1438=new Lights();scene_chips_1440=[];scene_torn_1442=[];scene_spots_1444=[];
scene_t_1446=0.0;scene_burst_1448=false;scene_cracked_1450=false;scene_sunk_1452=false;
scene_dirt_1454=scene_fn1459;
return $object8456(scene_fn1479,scene_fn1523,scene_fn1537);
return changetype<Record6165>(0);}
function scene_fn1432($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1459(scene_n_1460:f64=NaN,scene_sp_1461:f64=NaN):void{{let scene_i_1463:f64=0.0;for(;(scene_i_1463 < f64(scene_n_1460));scene_i_1463++){let scene_a_1465:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1427.range(-(1.2),1.2)));let scene_v_1467:f64=(f64(scene_R_1427.range(60.0,200.0)) * f64(scene_sp_1461));
scene_chips_1440.push($object8457(scene_R_1427.range(-(3.0),3.0),-(1.0),(f64(cos(scene_a_1465)) * f64(scene_v_1467)),(f64(sin(scene_a_1465)) * f64(scene_v_1467)),scene_R_1427.range(0.0,TAU),scene_R_1427.range(-(15.0),15.0),scene_R_1427.range(1.4,2.6),shared_stoneShape_836(scene_R_1427),Math.min(scene_R_1427.range(0.6,0.9),(f64((f64(1.4) - f64(0.05))) - f64(scene_t_1446)))));}}
{let scene_i_1469:f64=0.0;for(;(scene_i_1469 < f64((f64(scene_n_1460) * f64(3.0))));scene_i_1469++){let scene_a_1471:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1427.range(-(1.0),1.0)));let scene_v_1473:f64=(f64(scene_R_1427.range(50.0,200.0)) * f64(scene_sp_1461));
scene_ps_1434.spawn(11.0,scene_R_1427.range(-(3.0),3.0),-(1.0),(f64(cos(scene_a_1471)) * f64(scene_v_1473)),(f64(sin(scene_a_1471)) * f64(scene_v_1473)),Math.min(scene_R_1427.range(0.5,0.9),(f64((f64(1.4) - f64(0.05))) - f64(scene_t_1446))),[$get8462(scene_S_1425,5.0),$get8463(scene_S_1425,4.0),$get8464(scene_S_1425,3.0)][i32(Math.floor(scene_R_1427.next()*[$get8465(scene_S_1425,5.0),$get8466(scene_S_1425,4.0),$get8467(scene_S_1425,3.0)].length))],(scene_R_1427.chance(0.3)?2.0:1.0));}}
{let scene_i_1475:f64=0.0;for(;(scene_i_1475 < f64(scene_n_1460));scene_i_1475++)scene_ps_1434.spawn(5.0,scene_R_1427.range(-(4.0),4.0),-(scene_R_1427.range(0.0,3.0)),(f64(scene_R_1427.sign()) * f64(scene_R_1427.range(15.0,60.0))),-(scene_R_1427.range(4.0,20.0)),Math.min(scene_R_1427.range(0.4,0.8),(f64((f64(1.4) - f64(0.05))) - f64(scene_t_1446))),$get8468(scene_S_1425,5.0),scene_R_1427.range(2.0,4.0));}}
function scene_fn1479(scene_dt_1480:f64=NaN):void{(scene_t_1446 += scene_dt_1480);
if(!(scene_burst_1448))(((scene_burst_1448 = true)) , scene_dirt_1454(6.0,1.0));
if(($logical8469=!(scene_cracked_1450),$logical8469?(scene_t_1446 >= f64(scene_CRACK_1184)):false)){(scene_cracked_1450 = true);
let scene_a_1482:Array<Array<f64>|null>|null=scene_pose_1162(scene_t_1446);let scene_b_1484:Array<Array<f64>|null>|null=scene_pose_1162((f64(scene_t_1446) - f64(0.01)));const $bind8471:Array<f64>|null=$get8470(scene_a_1482,scene_N_1172);let scene_x_1487:f64=$bind8471![0];let scene_y_1489:f64=$bind8471![1];let scene_vx_1491:f64=(f64(((f64(scene_x_1487) - f64($get8472($get8473(scene_b_1484,scene_N_1172),0.0))))) / f64(0.01));let scene_vy_1493:f64=(f64(((f64(scene_y_1489) - f64($get8474($get8475(scene_b_1484,scene_N_1172),1.0))))) / f64(0.01));let scene_sp_1495:f64=($logical8476=hypot(scene_vx_1491,scene_vy_1493),truth($logical8476)?$logical8476:1.0);
scene_lights_1438.add(scene_x_1487,scene_y_1489,22.0,WHITE,0.5,0.08);
scene_lights_1438.add(scene_x_1487,scene_y_1489,50.0,$get8477(scene_C_1421,5.0),0.35,0.4);
{let scene_i_1497:f64=0.0;for(;(scene_i_1497 < f64(18.0));scene_i_1497++){let scene_ang_1499:f64=(f64(atan2(scene_vy_1493,scene_vx_1491)) + f64(scene_R_1427.range(-(0.7),0.7)));let scene_v_1501:f64=scene_R_1427.range(80.0,260.0);
scene_drops_1436.add(scene_x_1487,scene_y_1489,(f64(cos(scene_ang_1499)) * f64(scene_v_1501)),(f64((f64(sin(scene_ang_1499)) * f64(scene_v_1501))) - f64(scene_R_1427.range(0.0,60.0))),(scene_R_1427.chance(0.3)?2.0:1.0));}}
{let scene_i_1503:f64=0.0;for(;(scene_i_1503 < f64(4.0));scene_i_1503++)scene_torn_1442.push($object8478(scene_x_1487,scene_y_1489,(f64((f64(((f64(scene_vx_1491) / f64(scene_sp_1495)))) * f64(scene_R_1427.range(40.0,120.0)))) + f64(scene_R_1427.range(-(30.0),30.0))),scene_R_1427.range(-(90.0),-(20.0)),scene_R_1427.range(0.0,TAU),scene_R_1427.range(-(12.0),12.0),scene_R_1427.range(0.0,TAU),scene_R_1427.range(8.0,16.0),scene_R_1427.range(0.65,0.8),0.0));}
{const $items8480=scene_torn_1442;for(let $i8481:i32=0;$i8481<$items8480.length;$i8481++){let scene_l_1505:Record6334|null=$items8480[$i8481];(scene_l_1505!.v_max = scene_l_1505!.v_life);}}
{let scene_i_1507:f64=0.0;for(;(scene_i_1507 < f64(8.0));scene_i_1507++)scene_ps_1434.spawn(6.0,(f64(scene_x_1487) + f64(scene_R_1427.range(-(6.0),6.0))),(f64(scene_y_1489) + f64(scene_R_1427.range(-(6.0),6.0))),scene_R_1427.range(-(20.0),20.0),scene_R_1427.range(-(20.0),20.0),scene_R_1427.range(0.15,0.35),$get8482(scene_C_1421,7.0),scene_R_1427.range(0.6,1.6));}}
if(($logical8483=!(scene_sunk_1452),$logical8483?(scene_t_1446 >= f64(1.08)):false))(((scene_sunk_1452 = true)) , scene_dirt_1454(3.0,0.5));
scene_drops_1436.update(scene_dt_1480,scene_fn1511);
{let scene_i_1514:f64=(f64(scene_chips_1440.length) - f64(1.0));for(;(scene_i_1514 >= f64(0.0));scene_i_1514--){let scene_c_1516:Record5957|null=$get8484(scene_chips_1440,scene_i_1514);
if((((scene_c_1516!.v_life -= scene_dt_1480)) <= f64(0.0)))scene_chips_1440.splice(i32(scene_i_1514),i32(1.0));
(scene_c_1516!.v_vy += (f64(950.0) * f64(scene_dt_1480)));
(scene_c_1516!.v_x += (f64(scene_c_1516!.v_vx) * f64(scene_dt_1480)));
(scene_c_1516!.v_y += (f64(scene_c_1516!.v_vy) * f64(scene_dt_1480)));
(scene_c_1516!.v_a += (f64(scene_c_1516!.v_va) * f64(scene_dt_1480)));
if((scene_c_1516!.v_y > f64(0.0)))((((scene_c_1516!.v_y = 0.0)) , ((scene_c_1516!.v_vy *= -(0.3)))) , ((scene_c_1516!.v_vx *= 0.6)));}}
{let scene_i_1518:f64=(f64(scene_torn_1442.length) - f64(1.0));for(;(scene_i_1518 >= f64(0.0));scene_i_1518--){let scene_l_1520:Record6334|null=$get8485(scene_torn_1442,scene_i_1518);
if((((scene_l_1520!.v_life -= scene_dt_1480)) <= f64(0.0)))scene_torn_1442.splice(i32(scene_i_1518),i32(1.0));
(scene_l_1520!.v_vy += (f64(160.0) * f64(scene_dt_1480)));
(scene_l_1520!.v_vx -= (f64((f64(scene_l_1520!.v_vx) * f64(2.5))) * f64(scene_dt_1480)));
(scene_l_1520!.v_vy -= (f64((f64(scene_l_1520!.v_vy) * f64(2.0))) * f64(scene_dt_1480)));
(scene_l_1520!.v_x += (f64((f64(scene_l_1520!.v_vx) * f64(scene_dt_1480))) + f64((f64((f64(sin(scene_l_1520!.v_fl)) * f64(20.0))) * f64(scene_dt_1480)))));
(scene_l_1520!.v_y += (f64(scene_l_1520!.v_vy) * f64(scene_dt_1480)));
(scene_l_1520!.v_a += (f64(scene_l_1520!.v_va) * f64(scene_dt_1480)));
(scene_l_1520!.v_fl += (f64(scene_l_1520!.v_vf) * f64(scene_dt_1480)));}}
scene_ps_1434.update(scene_dt_1480);
scene_lights_1438.update(scene_dt_1480);}
function scene_fn1511(scene_d_1512:Record4511|null=changetype<Record4511>(0),$arg1:f64=NaN):f64{return scene_spots_1444.push($object8486(scene_d_1512!.v_x,scene_t_1446,(f64((f64(scene_d_1512!.v_s) * f64(0.7))) + f64(scene_R_1427.range(0.2,1.0)))));
return NaN;}
function scene_fn1523(scene_p_1524:Writer=changetype<Writer>(0)):void{let scene_k_1526:f64=(f64(1.0) - f64(smooth(1.15,1.35,scene_t_1446)));
{let scene_x_1528:f64=-(5.0);for(;(scene_x_1528 <= f64(5.0));scene_x_1528++)scene_p_1524.dot(scene_x_1528,0.0,((Math.abs(scene_x_1528) < f64(3.0))?$get8488(scene_S_1425,0.0):$get8489(scene_S_1425,1.0)),(f64(scene_k_1526) * f64(((f64(1.0) - f64((f64(Math.abs(scene_x_1528)) / f64(7.0))))))));}
{const $items8490=scene_spots_1444;for(let $i8491:i32=0;$i8491<$items8490.length;$i8491++){let scene_s_1530:Record6486=$items8490[$i8491];{let scene_a_1532:f64=(f64(((f64(1.0) - f64(smooth(0.25,0.6,(f64(scene_t_1446) - f64(scene_s_1530.v_t0))))))) * f64(((f64(1.0) - f64(smooth(1.2,1.35,scene_t_1446))))));
{let scene_x_1534:f64=Math.floor((f64(scene_s_1530.v_x) - f64(scene_s_1530.v_w)));for(;(scene_x_1534 <= f64(Math.ceil((f64(scene_s_1530.v_x) + f64(scene_s_1530.v_w)))));scene_x_1534++)scene_p_1524.dot(scene_x_1534,0.0,(((f64(scene_t_1446) - f64(scene_s_1530.v_t0)) < f64(0.1))?$get8492(scene_C_1421,6.0):$get8493(scene_C_1421,4.0)),scene_a_1532);}}}}
scene_ps_1434.draw(1);}
function scene_fn1537(scene_p_1538:Writer=changetype<Writer>(0)):void{let scene_pts_1540:Array<Array<f64>|null>|null=scene_pose_1162(scene_t_1446);
if(($logical8494=(scene_t_1446 > f64((f64(scene_LASH_1176) + f64(0.04)))),$logical8494?(scene_t_1446 < f64((f64(scene_CRACK_1184) + f64(0.1)))):false)){let scene_age_1542:f64=clamp((f64(((f64((f64(scene_t_1446) - f64(scene_CRACK_1184))) + f64(0.02)))) / f64(0.12)));let scene_hist_1544:Array<Array<Array<f64>|null>|null>=[];
{let scene_k_1546:f64=0.0;for(;(scene_k_1546 < f64(12.0));scene_k_1546++)scene_hist_1544.push(scene_pose_1162((f64(scene_t_1446) - f64((f64(scene_k_1546) * f64(0.0045))))));}
{let scene_k_1548:f64=0.0;for(;(scene_k_1548 < f64(6.0));scene_k_1548++)scene_haze_1164(scene_p_1538,[$get8496($get8497(scene_hist_1544,scene_k_1548),scene_N_1172),$get8498($get8499(scene_hist_1544,(f64(scene_k_1548) + f64(1.0))),scene_N_1172),$get8500($get8501(scene_hist_1544,(f64(scene_k_1548) + f64(1.0))),(f64(scene_N_1172) - f64(12.0))),$get8502($get8503(scene_hist_1544,scene_k_1548),(f64(scene_N_1172) - f64(12.0)))],((scene_k_1548 < f64(2.0))?$get8504(scene_C_1421,6.0):$get8505(scene_C_1421,5.0)),(f64((f64(0.4) * f64(((f64(1.0) - f64((f64(scene_k_1548) / f64(6.0)))))))) * f64(((f64(1.0) - f64(scene_age_1542))))));}
{let scene_i_1550:f64=(f64(scene_N_1172) - f64(12.0));for(;(scene_i_1550 <= f64(scene_N_1172));(scene_i_1550 += 2.0)){let scene_q_1552:f64=(f64(((f64(scene_N_1172) - f64(scene_i_1550)))) / f64(12.0));let scene_col_1554:f64=((scene_q_1552 < f64(0.1))?WHITE:((scene_q_1552 < f64(0.3))?$get8506(scene_C_1421,7.0):((scene_q_1552 < f64(0.55))?$get8507(scene_C_1421,6.0):((scene_q_1552 < f64(0.8))?$get8508(scene_C_1421,5.0):$get8509(scene_C_1421,4.0)))));let scene_len_1556:f64=round((f64(11.0) * f64(((f64(1.0) - f64((f64(scene_q_1552) * f64(0.6))))))));
{let scene_k_1558:f64=0.0;for(;(scene_k_1558 < f64(scene_len_1556));scene_k_1558++)scene_p_1538.line($get8510($get8511($get8512(scene_hist_1544,scene_k_1558),scene_i_1550),0.0),$get8513($get8514($get8515(scene_hist_1544,scene_k_1558),scene_i_1550),1.0),$get8516($get8517($get8518(scene_hist_1544,(f64(scene_k_1558) + f64(1.0))),scene_i_1550),0.0),$get8519($get8520($get8521(scene_hist_1544,(f64(scene_k_1558) + f64(1.0))),scene_i_1550),1.0),(($logical8522=(scene_k_1558 < f64(2.0)),$logical8522?(scene_q_1552 < f64(0.1)):false)?WHITE:scene_col_1554),(f64(((f64(1.0) - f64(scene_age_1542)))) * f64((((scene_k_1558 < f64((f64(scene_len_1556) * f64(0.5))))?1.0:(f64(2.0) * f64(((f64(1.0) - f64((f64(scene_k_1558) / f64(scene_len_1556))))))))))));}}}
scene_p_1538.glowLine($get8523($get8524($get8525(scene_hist_1544,0.0),scene_N_1172),0.0),$get8526($get8527($get8528(scene_hist_1544,0.0),scene_N_1172),1.0),$get8529($get8530($get8531(scene_hist_1544,6.0),scene_N_1172),0.0),$get8532($get8533($get8534(scene_hist_1544,6.0),scene_N_1172),1.0),14.0,$get8535(scene_C_1421,5.0),(f64(0.35) * f64(((f64(1.0) - f64(scene_age_1542))))));}
scene_vine_1166(scene_p_1538,scene_pts_1540,scene_C_1421);
scene_thorns_1168(scene_p_1538,scene_pts_1540,scene_T_1423,scene_C_1421,scene_t_1446,0.0);
let scene_lk_1560:f64=(f64(smooth(scene_LASH_1176,scene_CRACK_1184,scene_t_1446)) * f64(((f64(1.0) - f64(smooth(scene_CRACK_1184,(f64(scene_CRACK_1184) + f64(0.35)),scene_t_1446))))));
if((scene_lk_1560 > f64(0.0))){let scene_i_1562:f64=6.0;for(;(scene_i_1562 <= f64(scene_N_1172));(scene_i_1562 += 6.0))scene_p_1538.glow($get8536($get8537(scene_pts_1540,scene_i_1562),0.0),$get8538($get8539(scene_pts_1540,scene_i_1562),1.0),12.0,$get8540(scene_C_1421,5.0),(f64(0.18) * f64(scene_lk_1560)));}
let scene_e_1564:f64=(f64(scene_t_1446) - f64(scene_CRACK_1184));
if(($logical8541=(scene_e_1564 >= f64(0.0)),$logical8541?(scene_e_1564 < f64(0.12)):false)){const $bind8543:Array<f64>|null=$get8542(scene_pts_1540,scene_N_1172);let scene_x_1567:f64=$bind8543![0];let scene_y_1569:f64=$bind8543![1];let scene_k_1571:f64=(f64(1.0) - f64((f64(scene_e_1564) / f64(0.12))));
{let scene_j_1573:f64=0.0;for(;(scene_j_1573 < f64(7.0));scene_j_1573++){let scene_a_1575:f64=(f64((f64(((f64(scene_j_1573) / f64(7.0)))) * f64(TAU))) + f64(0.3));let scene_r0_1577:f64=(f64(4.0) + f64((f64(10.0) * f64(((f64(1.0) - f64(scene_k_1571)))))));let scene_r1_1579:f64=(f64(scene_r0_1577) + f64((f64(5.0) * f64(scene_k_1571))));
scene_p_1538.line((f64(scene_x_1567) + f64((f64(cos(scene_a_1575)) * f64(scene_r0_1577)))),(f64(scene_y_1569) + f64((f64(sin(scene_a_1575)) * f64(scene_r0_1577)))),(f64(scene_x_1567) + f64((f64(cos(scene_a_1575)) * f64(scene_r1_1579)))),(f64(scene_y_1569) + f64((f64(sin(scene_a_1575)) * f64(scene_r1_1579)))),((scene_k_1571 > f64(0.5))?WHITE:$get8544(scene_C_1421,6.0)));}}
scene_p_1538.ring(scene_x_1567,scene_y_1569,(f64(3.0) + f64((f64(8.0) * f64(((f64(1.0) - f64(scene_k_1571))))))),1.0,$get8545(scene_C_1421,7.0),scene_k_1571);
sparkle(scene_p_1538,scene_x_1567,scene_y_1569,(f64(7.0) * f64(scene_k_1571)),$get8546(scene_C_1421,7.0),$get8547(scene_C_1421,5.0),0.4);}
{const $items8548=scene_chips_1440;for(let $i8549:i32=0;$i8549<$items8548.length;$i8549++){let scene_c_1581:Record5957|null=$items8548[$i8549];shared_drawRock_838(scene_p_1538,scene_c_1581!.v_x,scene_c_1581!.v_y,scene_c_1581!.v_s,scene_c_1581!.v_a,scene_c_1581!.v_pts,scene_S_1425,Math.min(1.0,(f64(scene_c_1581!.v_life) / f64(0.25))));}}
{const $items8550=scene_torn_1442;for(let $i8551:i32=0;$i8551<$items8550.length;$i8551++){let scene_l_1583:Record6334|null=$items8550[$i8551];shared_drawLeaf_840(scene_p_1538,scene_l_1583!.v_x,scene_l_1583!.v_y,6.0,2.0,scene_l_1583!.v_a,scene_l_1583!.v_fl,[$get8552(scene_C_1421,1.0),$get8553(scene_C_1421,3.0),$get8554(scene_C_1421,5.0),$get8555(scene_C_1421,6.0)],Math.min(1.0,(f64(scene_l_1583!.v_life) / f64(0.3))));}}
scene_drops_1436.draw(scene_p_1538,scene_C_1421);
scene_ps_1434.draw(0);
scene_lights_1438.draw();}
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
let support_PF_615:Record2154=$object8556(1.0,2.0,4.0);
let support_B_617:Record2166=$object8557(0.0,1.0,2.0);
let shared_LX_861:f64=-(0.6);let shared_LY_863:f64=-(0.8);
let shared_inPoly_865:((a0:Array<Array<f64>|null>,a1:f64,a2:f64)=>bool)=shared_fn871;
let shared_MASK_892:Uint8Array=new Uint8Array(i32((f64(64.0) * f64(64.0))));let shared_FACE_894:Int8Array=new Int8Array(i32((f64(64.0) * f64(64.0))));let shared_ROWS_896:f64=400.0;let shared_RL_898:Float32Array=new Float32Array(i32(shared_ROWS_896));let shared_RR_900:Float32Array=new Float32Array(i32(shared_ROWS_896));let shared_RU_902:Float32Array=new Float32Array(i32(shared_ROWS_896));
let scene_N_1172:f64=24.0;let scene_LS_1174:f64=3.3;let scene_LASH_1176:f64=0.36;let scene_LAG_1178:f64=0.0052;let scene_TAU_S_1180:f64=0.055;let scene_OMEGA_1182:f64=(f64(TAU) / f64(0.21));
let scene_CRACK_1184:f64=(f64((f64(scene_LASH_1176) + f64((f64(scene_LAG_1178) * f64(scene_N_1172))))) + f64((f64(((f64(Math.PI) - f64(Math.atan((f64(scene_OMEGA_1182) * f64(scene_TAU_S_1180))))))) / f64(scene_OMEGA_1182))));
let scene_spring_1186:((a0:f64)=>f64)=scene_fn1190;
let scene_width_1267:((a0:f64)=>f64)=scene_fn1271;
function $array8302(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object8303():Record473{const r=new Record473();return r;}
function $get8305(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8306(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8308(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8312(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push8313(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object8314():Record514{const r=new Record514();return r;}
function $get8316(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8318(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8320(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object8323(a0:f64):Record2077{const r=new Record2077();r.v_length=a0;return r;}
function $from8325(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array8327(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8328(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8329(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array8331(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8332(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8333(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8334(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8335(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8336():Record2997{const r=new Record2997();return r;}
function $array8337(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8344(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8346(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8350(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8352(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8355(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8356(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array8357(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array8358(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array8359(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $store8360(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8361(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8364(a:Int8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i8(r);return r;}
function $get8368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8370(a:Int8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8375(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8376(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8377(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8378(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8383(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8389(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8398(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8399(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8400(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8401(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8403(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8409(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8411(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8414(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8416(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8420(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8422(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8423(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8424(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8425(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8428(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8429(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8431(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8435(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8436(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8439(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8441(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8443(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8444(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8445(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8446(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8448(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8449(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8450(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8451(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8447(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record5863{const r=new Record5863();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get8452(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8453(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8454(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8455(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8456(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record6165{const r=new Record6165();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object8457(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:Array<Array<f64>>,a8:f64):Record5957|null{const r=new Record5957();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_a=a4;r.v_va=a5;r.v_s=a6;r.v_pts=a7;r.v_life=a8;return r;}
function $get8459(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8460(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8461(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8462(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8463(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8464(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8465(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8466(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8467(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8468(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8470(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8472(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8473(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8474(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8475(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8477(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8478(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64):Record6334|null{const r=new Record6334();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_a=a4;r.v_va=a5;r.v_fl=a6;r.v_vf=a7;r.v_life=a8;r.v_max=a9;return r;}
function $get8482(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8484(a:Array<Record5957|null>,i:f64):Record5957|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record5957>(0);}
function $get8485(a:Array<Record6334|null>,i:f64):Record6334|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record6334>(0);}
function $object8486(a0:f64,a1:f64,a2:f64):Record6486{const r=new Record6486();r.v_x=a0;r.v_t0=a1;r.v_w=a2;return r;}
function $get8488(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8489(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8492(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8493(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8496(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8497(a:Array<Array<Array<f64>|null>|null>,i:f64):Array<Array<f64>|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Array<f64>|null>>(0);}
function $get8498(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8499(a:Array<Array<Array<f64>|null>|null>,i:f64):Array<Array<f64>|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Array<f64>|null>>(0);}
function $get8500(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8501(a:Array<Array<Array<f64>|null>|null>,i:f64):Array<Array<f64>|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Array<f64>|null>>(0);}
function $get8502(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8503(a:Array<Array<Array<f64>|null>|null>,i:f64):Array<Array<f64>|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Array<f64>|null>>(0);}
function $get8504(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8505(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8506(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8507(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8508(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8509(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8510(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8511(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8512(a:Array<Array<Array<f64>|null>|null>,i:f64):Array<Array<f64>|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Array<f64>|null>>(0);}
function $get8513(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8514(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8515(a:Array<Array<Array<f64>|null>|null>,i:f64):Array<Array<f64>|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Array<f64>|null>>(0);}
function $get8516(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8517(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8518(a:Array<Array<Array<f64>|null>|null>,i:f64):Array<Array<f64>|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Array<f64>|null>>(0);}
function $get8519(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8520(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8521(a:Array<Array<Array<f64>|null>|null>,i:f64):Array<Array<f64>|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Array<f64>|null>>(0);}
function $get8523(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8524(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8525(a:Array<Array<Array<f64>|null>|null>,i:f64):Array<Array<f64>|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Array<f64>|null>>(0);}
function $get8526(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8527(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8528(a:Array<Array<Array<f64>|null>|null>,i:f64):Array<Array<f64>|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Array<f64>|null>>(0);}
function $get8529(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8530(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8531(a:Array<Array<Array<f64>|null>|null>,i:f64):Array<Array<f64>|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Array<f64>|null>>(0);}
function $get8532(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8533(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8534(a:Array<Array<Array<f64>|null>|null>,i:f64):Array<Array<f64>|null>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<Array<f64>|null>>(0);}
function $get8535(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8536(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8537(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8538(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8539(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8540(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8542(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8544(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8545(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8546(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8547(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8552(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8553(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8554(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8555(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8556(a0:f64,a1:f64,a2:f64):Record2154{const r=new Record2154();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object8557(a0:f64,a1:f64,a2:f64):Record2166{const r=new Record2166();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object8559(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2211|null,a12:f64,a13:f64):Record2211|null{const r=new Record2211();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get8561(a:Array<Record2211|null>,i:f64):Record2211|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2211>(0);}
function $array8568(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8570(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8571(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8572(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8573(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8574(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8575():Record2176{const r=new Record2176();return r;}
function $object8577(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record4511|null{const r=new Record4511();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_s=a4;r.v_delay=a5;return r;}
function $get8579(a:Array<Record4511|null>,i:f64):Record4511|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4511>(0);}
function $get8585(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8586(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8587(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8588(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8589(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
let savedFx:Record6165=changetype<Record6165>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1584();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_thorn=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_soil=[f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31]))),f64(i32(u32(PARAM[32]))),f64(i32(u32(PARAM[33]))),f64(i32(u32(PARAM[34]))),f64(i32(u32(PARAM[35])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1170(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
