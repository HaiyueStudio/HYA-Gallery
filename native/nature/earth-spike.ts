// Native port of nature/earth-spike; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2037{v_length:f64=NaN;}
class Record2957{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1042{v_notches:Array<Record4204>=changetype<Array<Record4204>>(0);v_strata:Array<f64>=changetype<Array<f64>>(0);v_slope:f64=NaN;v_seed:f64=NaN;}
class Record4140{v_a:f64=NaN;v_white:bool=false;has_v_white:bool=false;v_glint:f64=NaN;v_clip:f64=NaN;v_floor:f64=NaN;v_half:f64=NaN;v_cracks:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);v_crack:f64=NaN;v_heat:f64=NaN;v_glowRamp:Array<f64>|null=changetype<Array<f64>>(0);}
class Record4204{v_side:f64=NaN;v_u:f64=NaN;v_d:f64=NaN;}
class Record1545{v_palette:Array<f64>=changetype<Array<f64>>(0);v_glow:Array<f64>=changetype<Array<f64>>(0);v_height:f64=NaN;v_seed:f64=NaN;}
class Record5411{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record5439{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record1326{v_split:f64=NaN;v_H:f64=NaN;v_main:bool=false;has_v_main:bool=false;v_lean:f64=NaN;v_w:f64=NaN;v_x:f64=NaN;v_cut:f64=NaN;v_at:f64=NaN;v_look:Record1042=changetype<Record1042>(0);v_cracks:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);v_back:bool=false;has_v_back:bool=false;v_up:bool=false;has_v_up:bool=false;v_split0:bool=false;has_v_split0:bool=false;v_top:f64=NaN;}
class Record5695{v_sd:f64=NaN;v_x:f64=NaN;v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_s:f64=NaN;v_a:f64=NaN;}
class Record7134{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record2171{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_dusted:bool=false;has_v_dusted:bool=false;}
class support_Class619{v_list:Array<Record2171|null>=changetype<Array<Record2171|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record5439=$object9237()){(this.v_list = []);
(this.v_ground = ($nullish9238=support_opts_625.v_ground,($nullish9238==null?(support_fn628):$nullish9238)));}
add(support_b_635:Record2171|null=changetype<Record2171>(0)):void{let support_life_637:f64=($nullish9220=support_b_635!.v_life,(isNaN($nullish9220)?1.0:$nullish9220));
this.v_list.push($object9221(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2171|null=$get9223(this.v_list,support_i_649);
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
if(($logical9225=($logical9224=(support_b_651!.v_g <= f64(0.0)),$logical9224?true:(support_b_651!.v_y < f64(support_floor_653))),$logical9225?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical9226=(support_b_651!.v_bounce > f64(0.0)),$logical9226?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items9227=this.v_list;for(let $i9228:i32=0;$i9228<$items9227.length;$i9228++){let support_b_663:Record2171|null=$items9227[$i9228];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array9230(((($nullish9231=support_b_663!.v_ramp,($nullish9231==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish9231))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get9232(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get9233(support_R_673,(f64(support_n_675) - f64(1.0))):$get9234(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get9235(support_R_673,(f64(support_n_675) - f64(3.0))):$get9236(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2114{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2126{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical8907:bool=false;
let $logical8916:f64=NaN;
let $logical8917:f64=NaN;
let $logical8936:bool=false;
let $nullish8944:f64=NaN;
let $nullish8945:f64=NaN;
let $logical8946:bool=false;
let $logical8947:bool=false;
let $logical8948:bool=false;
let $logical8949:bool=false;
let $logical8951:bool=false;
let $logical8953:bool=false;
let $logical8954:bool=false;
let $logical8960:bool=false;
let $logical8971:bool=false;
let $logical8972:bool=false;
let $logical8973:bool=false;
let $logical8977:bool=false;
let $logical8978:bool=false;
let $logical8979:bool=false;
let $logical8991:f64=NaN;
let $logical8992:bool=false;
let $logical8993:bool=false;
let $logical8994:bool=false;
let $logical8996:bool=false;
let $nullish8998:f64=NaN;
let $nullish8999:f64=NaN;
let $nullish9000:f64=NaN;
let $nullish9001:f64=NaN;
let $nullish9002:f64=NaN;
let $logical9004:bool=false;
let $logical9005:bool=false;
let $logical9010:bool=false;
let $logical9011:bool=false;
let $logical9012:bool=false;
let $logical9013:bool=false;
let $logical9014:bool=false;
let $logical9021:bool=false;
let $logical9022:bool=false;
let $logical9024:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);
let $logical9033:bool=false;
let $nullish9034:f64=NaN;
let $logical9035:bool=false;
let $logical9046:bool=false;
let $logical9047:bool=false;
let $logical9048:bool=false;
let $logical9050:bool=false;
let $logical9052:bool=false;
let $logical9054:bool=false;
let $logical9063:bool=false;
let $logical9116:bool=false;
let $logical9130:bool=false;
let $logical9131:bool=false;
let $logical9147:bool=false;
let $logical9150:bool=false;
let $logical9151:bool=false;
let $logical9153:bool=false;
let $logical9154:bool=false;
let $logical9155:bool=false;
let $logical9156:bool=false;
let $logical9163:bool=false;
let $logical9164:bool=false;
let $logical9165:bool=false;
let $logical9172:bool=false;
let $logical9173:bool=false;
let $logical9174:bool=false;
let $logical9175:bool=false;
let $logical9178:bool=false;
let $logical9179:bool=false;
let $logical9182:bool=false;
let $logical9208:bool=false;
let $logical9212:bool=false;
let $nullish9220:f64=NaN;
let $logical9224:bool=false;
let $logical9225:bool=false;
let $logical9226:bool=false;
let $nullish9229:Array<f64>=changetype<Array<f64>>(0);
let $nullish9231:Array<f64>=changetype<Array<f64>>(0);
let $nullish9238:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_jx_1507:f64=NaN;
let scene_hm_1505:f64=NaN;
let scene_drawShard_1411:((a0:Writer,a1:Record1326|null)=>void)=changetype<((a0:Writer,a1:Record1326|null)=>void)>(0);
let scene_crumble_1382:((a0:Record1326|null,a1:f64,a2:f64)=>void)=changetype<((a0:Record1326|null,a1:f64,a2:f64)=>void)>(0);
let scene_erupt_1339:((a0:Record1326|null)=>void)=changetype<((a0:Record1326|null)=>void)>(0);
let scene_topAt_1332:((a0:Record1326|null)=>f64)=changetype<((a0:Record1326|null)=>f64)>(0);
let scene_tip_1325:((a0:Record1326|null)=>f64)=changetype<((a0:Record1326|null)=>f64)>(0);
let scene_gap_1318:((a0:Record1326|null)=>f64)=changetype<((a0:Record1326|null)=>f64)>(0);
let scene_heat_1313:(()=>f64)=changetype<(()=>f64)>(0);
let scene_open_1308:(()=>f64)=changetype<(()=>f64)>(0);
let scene_grown_1301:((a0:Record1326|null)=>f64)=changetype<((a0:Record1326|null)=>f64)>(0);
let scene_t_1299:f64=NaN;
let scene_rock_1292:((a0:Record2171|null)=>void)=changetype<((a0:Record2171|null)=>void)>(0);
let scene_slabs_1285:Array<Record5695>=changetype<Array<Record5695>>(0);
let scene_cracks_1283:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);
let scene_spikes_1279:Array<Record1326|null>=changetype<Array<Record1326|null>>(0);
let scene_lights_1277:Lights=changetype<Lights>(0);
let scene_bits_1275:support_Class619=changetype<support_Class619>(0);
let scene_ps_1273:Particles=changetype<Particles>(0);
let scene_DUST2_1271:f64=NaN;
let scene_DUST_1269:f64=NaN;
let scene_H_1267:f64=NaN;
let scene_floor_1262:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_R_1260:Rng=changetype<Rng>(0);
let scene_G_1258:Array<f64>|null=changetype<Array<f64>>(0);
let scene_S_1256:Array<f64>|null=changetype<Array<f64>>(0);
let shared_NR_1085:f64=NaN;
let shared_Y0_1083:f64=NaN;
let shared_half_1081:f64=NaN;
let shared_hw_1068:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_clip_1064:f64=NaN;
let shared_sp_1054:Record1042=changetype<Record1042>(0);
let shared_lean_1053:f64=NaN;
let shared_w_1052:f64=NaN;
let shared_h_1051:f64=NaN;
let shared_base_1050:f64=NaN;
let shared_x_1049:f64=NaN;
let shared_N_989:f64=NaN;
let shared_V_938:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_sa_936:f64=NaN;
let shared_ca_934:f64=NaN;
let shared_s_923:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical8907=(numbers_t_415 <= f64(numbers_t0_416)),$logical8907?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array8908((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object8909()):Array<Array<f64>|null>{const $bind8910:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind8910.v_jag)?0.22:$bind8910.v_jag);let shape_depth_485:f64=(isNaN($bind8910.v_depth)?5.0:$bind8910.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get8911(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind8913:Array<f64>|null=$get8912(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind8913![0];let shape_ay_498:f64=$bind8913![1];const $bind8915:Array<f64>|null=$get8914(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind8915![0];let shape_by_503:f64=$bind8915![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push8919(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical8916=shape_L_509,truth($logical8916)?$logical8916:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical8917=shape_L_509,truth($logical8917)?$logical8917:1.0)))))) * f64(shape_off_511))))],$get8918(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object8920()):Array<Array<Array<f64>|null>>{const $bind8921:Record514=$arg2;let shape_count_521:f64=(isNaN($bind8921.v_count)?3.0:$bind8921.v_count);let shape_len_523:f64=(isNaN($bind8921.v_len)?20.0:$bind8921.v_len);let shape_jag_525:f64=(isNaN($bind8921.v_jag)?0.3:$bind8921.v_jag);let shape_spread_527:f64=(isNaN($bind8921.v_spread)?0.9:$bind8921.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind8923:Array<f64>|null=$get8922(shape_path_519,shape_i_533);let shape_x_536:f64=$bind8923![0];let shape_y_538:f64=$bind8923![1];const $bind8925:Array<f64>|null=$get8924(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind8925![0];let shape_py_543:f64=$bind8925![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object8926(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from8931(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array8933((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get8934(support_R_707,(f64(support_n_709) - f64(2.0))):$get8935(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical8936=(support_r_739 <= f64(0.0)),$logical8936?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array8937((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get8938(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get8939(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get8940(support_R_750,(f64(support_n_752) - f64(3.0))):$get8941(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2957=$object8942()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array8943((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish8944=support_opts_786.v_a,(isNaN($nullish8944)?1.0:$nullish8944));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish8945=support_opts_786.v_glint,(isNaN($nullish8945)?-(1.0):$nullish8945));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical8949=($logical8947=($logical8946=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical8946?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical8947?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical8949?true:(($logical8948=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical8948?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get8950(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical8951=(support_glint_805 >= f64(0.0)),$logical8951?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get8952(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical8954=($logical8953=(support_u_816 >= f64(0.0)),$logical8953?(support_u_816 <= f64(1.0)):false),$logical8954?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_stoneShape_836(shared_R_852:Rng=changetype<Rng>(0),shared_n_853:f64=shared_R_852.int(5.0,7.0)):Array<Array<f64>>{let shared_pts_855:Array<Array<f64>>=[];let shared_a0_857:f64=shared_R_852.range(0.0,TAU);let shared_squash_859:f64=shared_R_852.range(0.7,1.0);
{let shared_i_861:f64=0.0;for(;(shared_i_861 < f64(shared_n_853));shared_i_861++){let shared_a_863:f64=(f64(shared_a0_857) + f64((f64(((f64(((f64(shared_i_861) + f64(shared_R_852.range(-(0.28),0.28))))) * f64(TAU)))) / f64(shared_n_853))));let shared_r_865:f64=shared_R_852.range(0.72,1.12);
shared_pts_855.push([(f64(cos(shared_a_863)) * f64(shared_r_865)),(f64((f64(sin(shared_a_863)) * f64(shared_r_865))) * f64(shared_squash_859))]);}}
return shared_pts_855;
return changetype<Array<Array<f64>>>(0);}
function shared_fn877(shared_V_878:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_x_879:f64=NaN,shared_y_880:f64=NaN):bool{let shared_inside_882:bool=false;
{let shared_i_884:f64=0.0;let shared_j_886:f64=(f64(shared_V_878.length) - f64(1.0));for(;(shared_i_884 < f64(shared_V_878.length));(shared_j_886 = shared_i_884++)){const $bind8957:Array<f64>|null=$get8956(shared_V_878,shared_i_884);let shared_xi_889:f64=$bind8957![0];let shared_yi_891:f64=$bind8957![1];const $bind8959:Array<f64>|null=$get8958(shared_V_878,shared_j_886);let shared_xj_894:f64=$bind8959![0];let shared_yj_896:f64=$bind8959![1];
if(($logical8960=((shared_yi_891 > f64(shared_y_880)) != (shared_yj_896 > f64(shared_y_880))),$logical8960?(shared_x_879 < f64((f64((f64(((f64(((f64(shared_xj_894) - f64(shared_xi_889)))) * f64(((f64(shared_y_880) - f64(shared_yi_891))))))) / f64(((f64(shared_yj_896) - f64(shared_yi_891)))))) + f64(shared_xi_889)))):false))(shared_inside_882 = !(shared_inside_882));}}
return shared_inside_882;
return false;}
function shared_drawRock_838(shared_p_920:Writer=changetype<Writer>(0),shared_x_921:f64=NaN,shared_y_922:f64=NaN,$arg3:f64=NaN,shared_a_924:f64=NaN,shared_pts_925:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),shared_S_926:Array<f64>|null=changetype<Array<f64>>(0),shared_alpha_927:f64=1.0,shared_white_928:bool=false):void{shared_s_923=$arg3;let shared_n_930:f64=shared_S_926!.length;let shared_top_932:f64=(f64(shared_n_930) - f64(2.0));shared_ca_934=cos(shared_a_924);shared_sa_936=sin(shared_a_924);
if((shared_s_923 < f64(1.4))){shared_p_920.dot(shared_x_921,shared_y_922,$get8961(shared_S_926,(f64(shared_top_932) - f64(1.0))),shared_alpha_927);
shared_p_920.dot((f64(shared_x_921) + f64(1.0)),shared_y_922,$get8962(shared_S_926,(f64(shared_top_932) - f64(3.0))),shared_alpha_927);
return;}
shared_V_938=$array8963((shared_pts_925)!,shared_fn942);
let shared_ang_948:Array<f64>=$array8964((shared_V_938)!,shared_fn952);
let shared_lit_958:Array<f64>=$array8965((shared_V_938)!,shared_fn963);
let shared_X0_985:f64=(f64((f64(Math.floor(shared_x_921)) - f64(Math.ceil((f64(shared_s_923) * f64(1.25)))))) - f64(1.0));let shared_Y0_987:f64=(f64((f64(Math.floor(shared_y_922)) - f64(Math.ceil((f64(shared_s_923) * f64(1.25)))))) - f64(1.0));shared_N_989=Math.min(62.0,(f64((f64(2.0) * f64(Math.ceil((f64(shared_s_923) * f64(1.25)))))) + f64(3.0)));
{let shared_j_991:f64=0.0;for(;(shared_j_991 < f64(shared_N_989));shared_j_991++){let shared_i_993:f64=0.0;for(;(shared_i_993 < f64(shared_N_989));shared_i_993++){let shared_dx_995:f64=(f64((f64((f64(shared_X0_985) + f64(shared_i_993))) + f64(0.5))) - f64(shared_x_921));let shared_dy_997:f64=(f64((f64((f64(shared_Y0_987) + f64(shared_j_991))) + f64(0.5))) - f64(shared_y_922));let shared_k_999:f64=(f64((f64(shared_j_991) * f64(64.0))) + f64(shared_i_993));
$store8966(shared_MASK_898,shared_k_999,(shared_inPoly_871(shared_V_938,shared_dx_995,shared_dy_997)?1.0:0.0));
if(!(truth($get8967(shared_MASK_898,shared_k_999))))continue;
let shared_g_1001:f64=atan2(shared_dy_997,shared_dx_995);
let shared_f_1003:f64=0.0;
{let shared_q_1005:f64=0.0;for(;(shared_q_1005 < f64(shared_ang_948.length));shared_q_1005++){let shared_a0_1007:f64=$get8968(shared_ang_948,shared_q_1005);let shared_a1_1009:f64=$get8969(shared_ang_948,(f64(((f64(shared_q_1005) + f64(1.0)))) % f64(shared_ang_948.length)));
let shared_d_1011:f64=(f64(((f64(shared_g_1001) - f64(shared_a0_1007)))) % f64(TAU));let shared_span_1013:f64=(f64(((f64(shared_a1_1009) - f64(shared_a0_1007)))) % f64(TAU));
if((shared_d_1011 < f64(0.0)))(shared_d_1011 += TAU);
if((shared_span_1013 < f64(0.0)))(shared_span_1013 += TAU);
if((shared_d_1011 <= f64(shared_span_1013))){(shared_f_1003 = shared_q_1005);
break;}}}
$store8970(shared_FACE_900,shared_k_999,shared_f_1003);}}}
let shared_at_1015:((a0:f64,a1:f64)=>bool)=shared_fn1020;
{let shared_j_1024:f64=-(1.0);for(;(shared_j_1024 <= f64(shared_N_989));shared_j_1024++){let shared_i_1026:f64=-(1.0);for(;(shared_i_1026 <= f64(shared_N_989));shared_i_1026++){let shared_X_1028:f64=(f64(shared_X0_985) + f64(shared_i_1026));let shared_Y_1030:f64=(f64(shared_Y0_987) + f64(shared_j_1024));
if(!(shared_at_1015(shared_i_1026,shared_j_1024))){if(($logical8973=($logical8972=($logical8971=shared_at_1015((f64(shared_i_1026) - f64(1.0)),shared_j_1024),$logical8971?true:shared_at_1015((f64(shared_i_1026) + f64(1.0)),shared_j_1024)),$logical8972?true:shared_at_1015(shared_i_1026,(f64(shared_j_1024) - f64(1.0)))),$logical8973?true:shared_at_1015(shared_i_1026,(f64(shared_j_1024) + f64(1.0)))))shared_p_920.dot(shared_X_1028,shared_Y_1030,$get8974(shared_S_926,0.0),shared_alpha_927);
continue;}
if(shared_white_928){shared_p_920.dot(shared_X_1028,shared_Y_1030,WHITE,shared_alpha_927);
continue;}
let shared_L_1032:f64=$get8975(shared_lit_958,$get8976(shared_FACE_900,(f64((f64(shared_j_1024) * f64(64.0))) + f64(shared_i_1026))));let shared_edge_1034:bool=($logical8979=($logical8978=($logical8977=!(shared_at_1015((f64(shared_i_1026) - f64(1.0)),shared_j_1024)),$logical8977?true:!(shared_at_1015((f64(shared_i_1026) + f64(1.0)),shared_j_1024))),$logical8978?true:!(shared_at_1015(shared_i_1026,(f64(shared_j_1024) - f64(1.0))))),$logical8979?true:!(shared_at_1015(shared_i_1026,(f64(shared_j_1024) + f64(1.0)))));
let shared_c_1036:f64=((shared_L_1032 > f64(0.55))?$get8980(shared_S_926,shared_top_932):((shared_L_1032 > f64(0.15))?$get8981(shared_S_926,(f64(shared_top_932) - f64(1.0))):((shared_L_1032 > f64(-(0.3)))?$get8982(shared_S_926,(f64(shared_top_932) - f64(2.0))):$get8983(shared_S_926,(f64(shared_top_932) - f64(3.0))))));
if(shared_edge_1034)(shared_c_1036 = ((shared_L_1032 > f64(0.3))?$get8984(shared_S_926,(f64(shared_top_932) + f64(1.0))):((shared_L_1032 < f64(-(0.2)))?$get8985(shared_S_926,Math.max(1.0,(f64(shared_top_932) - f64(4.0)))):shared_c_1036)));
shared_p_920.dot(shared_X_1028,shared_Y_1030,shared_c_1036,shared_alpha_927);}}}}
function shared_fn942($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{const $bind8986:Array<f64>=$arg0;let shared_u_944:f64=$bind8986[0];let shared_v_946:f64=$bind8986[1];return [(f64(((f64((f64(shared_u_944) * f64(shared_ca_934))) - f64((f64(shared_v_946) * f64(shared_sa_936)))))) * f64(shared_s_923)),(f64(((f64((f64(shared_u_944) * f64(shared_sa_936))) + f64((f64(shared_v_946) * f64(shared_ca_934)))))) * f64(shared_s_923))];
return changetype<Array<f64>>(0);}
function shared_fn952($arg0:Array<f64>|null=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind8987:Array<f64>|null=$arg0;let shared_vx_954:f64=$bind8987![0];let shared_vy_956:f64=$bind8987![1];return atan2(shared_vy_956,shared_vx_954);
return NaN;}
function shared_fn963($arg0:Array<f64>|null=changetype<Array<f64>>(0),shared_i_968:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind8988:Array<f64>|null=$arg0;let shared_ax_965:f64=$bind8988![0];let shared_ay_967:f64=$bind8988![1];const $bind8990:Array<f64>|null=$get8989(shared_V_938,(f64(((f64(shared_i_968) + f64(1.0)))) % f64(shared_V_938.length)));let shared_bx_971:f64=$bind8990![0];let shared_by_973:f64=$bind8990![1];let shared_ex_975:f64=(f64(shared_bx_971) - f64(shared_ax_965));let shared_ey_977:f64=(f64(shared_by_973) - f64(shared_ay_967));let shared_l_979:f64=($logical8991=hypot(shared_ex_975,shared_ey_977),truth($logical8991)?$logical8991:1.0);
let shared_nx_981:f64=(f64(shared_ey_977) / f64(shared_l_979));let shared_ny_983:f64=(f64(-(shared_ex_975)) / f64(shared_l_979));
if(((f64((f64(shared_nx_981) * f64(((f64(shared_ax_965) + f64(shared_bx_971)))))) + f64((f64(shared_ny_983) * f64(((f64(shared_ay_967) + f64(shared_by_973))))))) < f64(0.0)))(((shared_nx_981 = -(shared_nx_981))) , ((shared_ny_983 = -(shared_ny_983))));
return (f64((f64(shared_nx_981) * f64(shared_LX_867))) + f64((f64(shared_ny_983) * f64(shared_LY_869))));
return NaN;}
function shared_fn1020(shared_i_1021:f64=NaN,shared_j_1022:f64=NaN):bool{return ($logical8996=($logical8994=($logical8993=($logical8992=(shared_i_1021 >= f64(0.0)),$logical8992?(shared_j_1022 >= f64(0.0)):false),$logical8993?(shared_i_1021 < f64(shared_N_989)):false),$logical8994?(shared_j_1022 < f64(shared_N_989)):false),$logical8996?($get8995(shared_MASK_898,(f64((f64(shared_j_1022) * f64(64.0))) + f64(shared_i_1021))) == 1.0):false);
return false;}
function shared_drawSpike_840(shared_p_1048:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,$arg6:Record1042=changetype<Record1042>(0),shared_S_1055:Array<f64>|null=changetype<Array<f64>>(0),shared_opts_1056:Record4140=$object8997()):void{shared_x_1049=$arg1;shared_base_1050=$arg2;shared_h_1051=$arg3;shared_w_1052=$arg4;shared_lean_1053=$arg5;shared_sp_1054=$arg6;if((shared_h_1051 < f64(1.5)))return;
let shared_a_1058:f64=($nullish8998=shared_opts_1056.v_a,(isNaN($nullish8998)?1.0:$nullish8998));let shared_white_1060:bool=shared_opts_1056.v_white;let shared_glint_1062:f64=($nullish8999=shared_opts_1056.v_glint,(isNaN($nullish8999)?-(1.0):$nullish8999));shared_clip_1064=($nullish9000=shared_opts_1056.v_clip,(isNaN($nullish9000)?1.0:$nullish9000));let shared_floorY_1066:f64=($nullish9001=shared_opts_1056.v_floor,(isNaN($nullish9001)?Infinity:$nullish9001));
shared_hw_1068=shared_fn1073;
shared_half_1081=($nullish9002=shared_opts_1056.v_half,(isNaN($nullish9002)?0.0:$nullish9002));shared_Y0_1083=(f64(Math.floor((f64(shared_base_1050) - f64(shared_h_1051)))) - f64(2.0));shared_NR_1085=Math.min(shared_ROWS_902,(f64((f64(Math.ceil(shared_base_1050)) - f64(shared_Y0_1083))) + f64(2.0)));
{let shared_k_1087:f64=0.0;for(;(shared_k_1087 < f64(shared_NR_1085));shared_k_1087++){let shared_u_1089:f64=(f64(((f64(shared_base_1050) - f64(((f64((f64(shared_Y0_1083) + f64(shared_k_1087))) + f64(0.5))))))) / f64(shared_h_1051));
$store9003(shared_RU_908,shared_k_1087,shared_u_1089);
if(($logical9005=($logical9004=(shared_u_1089 < f64(0.0)),$logical9004?true:(shared_u_1089 > f64(1.0))),$logical9005?true:((f64((f64(shared_Y0_1083) + f64(shared_k_1087))) + f64(0.5)) > f64(shared_floorY_1066))))(($store9006(shared_RL_904,shared_k_1087,Infinity)) , ($store9007(shared_RR_906,shared_k_1087,-(Infinity))));else (($store9008(shared_RL_904,shared_k_1087,(f64((f64(shared_x_1049) + f64((f64(shared_lean_1053) * f64(shared_u_1089))))) - f64(shared_hw_1068(shared_u_1089,-(1.0)))))) , ($store9009(shared_RR_906,shared_k_1087,(f64((f64(shared_x_1049) + f64((f64(shared_lean_1053) * f64(shared_u_1089))))) + f64(shared_hw_1068(shared_u_1089,1.0))))));}}
let shared_inside_1091:((a0:f64,a1:f64)=>bool)=shared_fn1096;
let shared_X0_1106:f64=Math.floor((f64((f64((f64(shared_x_1049) - f64((f64(shared_w_1052) / f64(2.0))))) - f64(Math.abs(shared_lean_1053)))) - f64(2.0)));let shared_X1_1108:f64=Math.ceil((f64((f64((f64(shared_x_1049) + f64((f64(shared_w_1052) / f64(2.0))))) + f64(Math.abs(shared_lean_1053)))) + f64(2.0)));
{let shared_py_1110:f64=(f64(Math.floor((f64(shared_base_1050) - f64(shared_h_1051)))) - f64(1.0));for(;(shared_py_1110 < f64(Math.ceil(shared_base_1050)));shared_py_1110++){let shared_px_1112:f64=shared_X0_1106;for(;(shared_px_1112 <= f64(shared_X1_1108));shared_px_1112++){if(!(shared_inside_1091(shared_px_1112,shared_py_1110))){if(($logical9014=((f64(shared_py_1110) + f64(0.5)) <= f64(shared_floorY_1066)),$logical9014?(($logical9013=($logical9011=($logical9010=shared_inside_1091((f64(shared_px_1112) - f64(1.0)),shared_py_1110),$logical9010?true:shared_inside_1091((f64(shared_px_1112) + f64(1.0)),shared_py_1110)),$logical9011?true:shared_inside_1091(shared_px_1112,(f64(shared_py_1110) + f64(1.0)))),$logical9013?true:(($logical9012=shared_inside_1091(shared_px_1112,(f64(shared_py_1110) - f64(1.0))),$logical9012?(shared_py_1110 < f64((f64(shared_base_1050) - f64(1.0)))):false)))):false))shared_p_1048.dot(shared_px_1112,shared_py_1110,$get9015(shared_S_1055,0.0),shared_a_1058);
continue;}
if(shared_white_1060){shared_p_1048.dot(shared_px_1112,shared_py_1110,WHITE,shared_a_1058);
continue;}
let shared_k0_1114:f64=(f64(shared_py_1110) - f64(shared_Y0_1083));let shared_u_1116:f64=$get9016(shared_RU_908,shared_k0_1114);let shared_c_1118:f64=(f64(shared_x_1049) + f64((f64(shared_lean_1053) * f64(shared_u_1116))));let shared_l_1120:f64=$get9017(shared_RL_904,shared_k0_1114);let shared_r_1122:f64=$get9018(shared_RR_906,shared_k0_1114);let shared_fx_1124:f64=(f64(shared_px_1112) + f64(0.5));
let shared_band_1126:f64=0.0;let shared_st_1128:bool=false;
{const $items9019=shared_sp_1054.v_strata;for(let $i9020:i32=0;$i9020<$items9019.length;$i9020++){let shared_s_1130:f64=$items9019[$i9020];{let shared_d_1132:f64=(f64((f64((f64(shared_u_1116) * f64(shared_h_1051))) - f64((f64(shared_s_1130) * f64(shared_h_1051))))) - f64((f64(shared_sp_1054.v_slope) * f64(((f64(shared_fx_1124) - f64(shared_c_1118)))))));
if((shared_d_1132 > f64(0.0)))shared_band_1126++;
if((Math.abs(shared_d_1132) < f64(0.5)))(shared_st_1128 = true);}}}
let shared_jog_1134:f64=(f64(((f64(rand(shared_band_1126,shared_sp_1054.v_seed)) - f64(0.5)))) * f64(0.3));let shared_q_1136:f64=(f64((f64(((f64(((f64(shared_fx_1124) - f64(shared_l_1120)))) / f64(Math.max(0.5,(f64(shared_r_1122) - f64(shared_l_1120))))))) * f64(2.0))) - f64(1.0));let shared_qr_1138:f64=(f64(-(0.18)) + f64(shared_jog_1134));
let shared_i_1140:f64=NaN;
if((shared_u_1116 > f64(0.93)))(shared_i_1140 = ((shared_q_1136 < f64((f64(shared_qr_1138) + f64(0.3))))?7.0:5.0));else if((Math.abs((f64(shared_q_1136) - f64(shared_qr_1138))) < f64(Math.max(0.09,(f64(0.55) / f64(Math.max(1.0,(f64(shared_r_1122) - f64(shared_l_1120)))))))))(shared_i_1140 = 7.0);else if((shared_q_1136 < f64(shared_qr_1138)))(shared_i_1140 = (((f64(shared_fx_1124) - f64(shared_l_1120)) < f64(1.0))?7.0:((shared_q_1136 < f64((f64(-(0.5)) + f64(shared_jog_1134))))?6.0:5.0)));else (shared_i_1140 = (((f64(shared_r_1122) - f64(shared_fx_1124)) < f64(1.0))?3.0:((shared_q_1136 < f64((f64(0.38) + f64(shared_jog_1134))))?4.0:2.0)));
if(($logical9021=shared_st_1128,$logical9021?(shared_i_1140 < f64(7.0)):false))(shared_i_1140 -= 1.0);
let shared_fleck_1142:f64=rand((f64((f64(shared_px_1112) * f64(7.0))) + f64(3.0)),(f64((f64(shared_py_1110) * f64(13.0))) + f64(5.0)));
if((shared_fleck_1142 < f64(0.035)))(shared_i_1140 = ((shared_q_1136 < f64(shared_qr_1138))?7.0:(f64(shared_i_1140) - f64(1.0))));else if((shared_fleck_1142 > f64(0.965)))(shared_i_1140 -= 1.0);
if(($logical9022=(shared_glint_1062 >= f64(0.0)),$logical9022?(shared_q_1136 < f64((f64(shared_qr_1138) + f64(0.1)))):false)){let shared_g_1144:f64=Math.abs((f64(shared_u_1116) - f64(shared_glint_1062)));
if((shared_g_1144 < f64(0.035)))(shared_i_1140 = 8.0);else if((shared_g_1144 < f64(0.07)))(shared_i_1140 = Math.max(shared_i_1140,7.0));}
shared_p_1048.dot(shared_px_1112,shared_py_1110,((shared_i_1140 >= f64(8.0))?WHITE:$get9023(shared_S_1055,clamp(shared_i_1140,0.0,(f64(shared_S_1055!.length) - f64(1.0))))),shared_a_1058);}}}
if(($logical9024=shared_opts_1056.v_cracks,(changetype<usize>($logical9024)!=0)?(shared_opts_1056.v_crack > f64(0.0)):false)){const $items9025=shared_opts_1056.v_cracks;for(let $i9026:i32=0;$i9026<$items9025.length;$i9026++){let shared_path_1146:Array<Array<f64>|null>=$items9025[$i9026];{let shared_m_1148:f64=Math.max(1.0,Math.floor((f64(shared_path_1146.length) * f64(shared_opts_1056.v_crack))));
{let shared_k_1150:f64=1.0;for(;(shared_k_1150 < f64(shared_m_1148));shared_k_1150++){const $bind9028:Array<f64>|null=$get9027(shared_path_1146,(f64(shared_k_1150) - f64(1.0)));let shared_u0_1153:f64=$bind9028![0];let shared_v0_1155:f64=$bind9028![1];const $bind9030:Array<f64>|null=$get9029(shared_path_1146,shared_k_1150);let shared_u1_1158:f64=$bind9030![0];let shared_v1_1160:f64=$bind9030![1];
let shared_P_1162:((a0:Array<f64>)=>Array<f64>)=shared_fn1166;
const $bind9031:Array<f64>=shared_P_1162([shared_u0_1153,shared_v0_1155]);let shared_ax_1173:f64=$bind9031[0];let shared_ay_1175:f64=$bind9031[1];const $bind9032:Array<f64>=shared_P_1162([shared_u1_1158,shared_v1_1160]);let shared_bx_1178:f64=$bind9032[0];let shared_by_1180:f64=$bind9032[1];
if((shared_u1_1158 > f64(shared_clip_1064)))break;
if(($logical9033=!(shared_inside_1091(Math.floor(shared_ax_1173),Math.floor(shared_ay_1175))),$logical9033?true:!(shared_inside_1091(Math.floor(shared_bx_1178),Math.floor(shared_by_1180)))))continue;
let shared_hot_1182:f64=($nullish9034=shared_opts_1056.v_heat,(isNaN($nullish9034)?0.0:$nullish9034));let shared_Gl_1184:Array<f64>|null=shared_opts_1056.v_glowRamp;
if((($logical9035=(shared_hot_1182 > f64(0.05)),$logical9035?shared_Gl_1184:changetype<Array<f64>>(0))!=null)){shared_p_1048.line((f64(shared_ax_1173) + f64(1.0)),shared_ay_1175,(f64(shared_bx_1178) + f64(1.0)),shared_by_1180,$get9036(shared_S_1055,0.0),shared_a_1058);
shared_p_1048.line(shared_ax_1173,shared_ay_1175,shared_bx_1178,shared_by_1180,((shared_hot_1182 > f64(0.7))?$get9037(shared_Gl_1184,4.0):((shared_hot_1182 > f64(0.4))?$get9038(shared_Gl_1184,3.0):((shared_hot_1182 > f64(0.2))?$get9039(shared_Gl_1184,2.0):$get9040(shared_Gl_1184,1.0)))),shared_a_1058);
if(((f64(shared_k_1150) % f64(2.0)) == 0.0))shared_p_1048.glow(shared_bx_1178,shared_by_1180,7.0,$get9041(shared_Gl_1184,2.0),(f64(0.35) * f64(shared_hot_1182)));}else {shared_p_1048.line(shared_ax_1173,shared_ay_1175,shared_bx_1178,shared_by_1180,$get9042(shared_S_1055,0.0),shared_a_1058);
shared_p_1048.dot((f64(shared_bx_1178) + f64(1.0)),(f64(shared_by_1180) - f64(1.0)),$get9043(shared_S_1055,6.0),(f64(shared_a_1058) * f64(0.7)));}}}}}}}
function shared_fn1073(shared_u_1074:f64=NaN,shared_side_1075:f64=NaN):f64{let shared_v_1077:f64=(f64((f64(((f64(shared_w_1052) / f64(2.0)))) * f64(pow(Math.max(0.0,(f64(1.0) - f64(shared_u_1074))),0.85)))) + f64(0.3));
{const $items9044=shared_sp_1054.v_notches;for(let $i9045:i32=0;$i9045<$items9044.length;$i9045++){let shared_n_1079:Record4204=$items9044[$i9045];if(($logical9047=($logical9046=(shared_n_1079.v_side == shared_side_1075),$logical9046?(shared_u_1074 > f64(shared_n_1079.v_u)):false),$logical9047?(shared_u_1074 < f64((f64(shared_n_1079.v_u) + f64(0.07)))):false))(shared_v_1077 -= (f64(shared_n_1079.v_d) * f64(((f64(1.0) - f64((f64(shared_u_1074) * f64(0.5))))))));}}
return Math.max(0.0,shared_v_1077);
return NaN;}
function shared_fn1096(shared_px_1097:f64=NaN,shared_py_1098:f64=NaN):bool{let shared_k_1100:f64=(f64(shared_py_1098) - f64(shared_Y0_1083));let shared_fx_1102:f64=(f64(shared_px_1097) + f64(0.5));
if(($logical9052=($logical9050=($logical9048=(shared_k_1100 < f64(0.0)),$logical9048?true:(shared_k_1100 >= f64(shared_NR_1085))),$logical9050?true:(shared_fx_1102 < f64($get9049(shared_RL_904,shared_k_1100)))),$logical9052?true:(shared_fx_1102 > f64($get9051(shared_RR_906,shared_k_1100)))))return false;
if(($logical9054=(shared_clip_1064 < f64(1.0)),$logical9054?($get9053(shared_RU_908,shared_k_1100) > f64((f64(shared_clip_1064) + f64((f64(((f64(rand(shared_px_1097,77.0)) - f64(0.5)))) * f64(0.07)))))):false))return false;
if(!(truth(shared_half_1081)))return true;
let shared_q_1104:f64=(f64((f64(((f64(((f64(shared_fx_1102) - f64($get9055(shared_RL_904,shared_k_1100))))) / f64(Math.max(0.5,(f64($get9056(shared_RR_906,shared_k_1100)) - f64($get9057(shared_RL_904,shared_k_1100)))))))) * f64(2.0))) - f64(1.0));
return ((shared_half_1081 < f64(0.0))?(shared_q_1104 < f64(-(0.18))):(shared_q_1104 >= f64(-(0.18))));
return false;}
function shared_fn1166($arg0:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{const $bind9058:Array<f64>=$arg0;let shared_u_1168:f64=$bind9058[0];let shared_v_1170:f64=$bind9058[1];return [(f64((f64(shared_x_1049) + f64((f64(shared_lean_1053) * f64(shared_u_1168))))) + f64((f64(shared_v_1170) * f64(shared_hw_1068(shared_u_1168,((shared_v_1170 < f64(0.0))?-(1.0):1.0)))))),(f64(shared_base_1050) - f64((f64(shared_u_1168) * f64(shared_h_1051))))];
return changetype<Array<f64>>(0);}
function shared_spikeLook_842(shared_R_1189:Rng=changetype<Rng>(0)):Record1042{let shared_notches_1191:Array<Record4204>=[];let shared_strata_1193:Array<f64>=[];
{let shared_i_1195:f64=0.0;let shared_n_1197:f64=shared_R_1189.int(3.0,5.0);for(;(shared_i_1195 < f64(shared_n_1197));shared_i_1195++)shared_notches_1191.push($object9059(shared_R_1189.range(0.1,0.8),shared_R_1189.sign(),shared_R_1189.range(0.8,1.8)));}
{let shared_i_1199:f64=0.0;let shared_n_1201:f64=shared_R_1189.int(2.0,4.0);for(;(shared_i_1199 < f64(shared_n_1201));shared_i_1199++)shared_strata_1193.push(shared_R_1189.range(0.12,0.8));}
return $object9062(shared_notches_1191,shared_strata_1193,shared_R_1189.range(-(0.25),0.25),shared_R_1189.int(1.0,9999.0));
return changetype<Record1042>(0);}
function shared_spikeCrack_844(shared_R_1209:Rng=changetype<Rng>(0),shared_u0_1210:f64=NaN,shared_v0_1211:f64=NaN,shared_dir_1212:f64=NaN):Array<Array<f64>|null>{let shared_pts_1214:Array<Array<f64>|null>=[[shared_u0_1210,shared_v0_1211]];
let shared_u_1216:f64=shared_u0_1210;let shared_v_1218:f64=shared_v0_1211;
{let shared_i_1220:f64=0.0;for(;(shared_i_1220 < f64(9.0));shared_i_1220++){(shared_u_1216 += shared_R_1209.range(0.03,0.08));
(shared_v_1218 += (f64((f64(shared_dir_1212) * f64(shared_R_1209.range(0.05,0.28)))) + f64(shared_R_1209.range(-(0.12),0.12))));
if(($logical9063=(shared_u_1216 > f64(0.95)),$logical9063?true:(Math.abs(shared_v_1218) > f64(1.0))))break;
shared_pts_1214.push([shared_u_1216,shared_v_1218]);}}
return shared_pts_1214;
return changetype<Array<Array<f64>|null>>(0);}
function shared_floorCrack_846(shared_R_1227:Rng=changetype<Rng>(0),shared_side_1228:f64=NaN,shared_len_1229:f64=NaN):Array<Array<f64>|null>{let shared_pts_1231:Array<Array<f64>|null>=[[0.0,0.0]];
{let shared_x_1233:f64=0.0;for(;(Math.abs(shared_x_1233) < f64(shared_len_1229));){(shared_x_1233 += (f64(shared_side_1228) * f64(shared_R_1227.range(2.0,5.0))));
shared_pts_1231.push([shared_x_1233,shared_R_1227.int(0.0,2.0)]);}}
return shared_pts_1231;
return changetype<Array<Array<f64>|null>>(0);}
function scene_create_1235(scene_o_1254:Record1545=changetype<Record1545>(0)):Record7134{scene_S_1256=fit(scene_o_1254.v_palette,8.0);scene_G_1258=fit(scene_o_1254.v_glow,5.0);scene_R_1260=new Rng(scene_o_1254.v_seed);scene_floor_1262=scene_fn1265;scene_H_1267=scene_o_1254.v_height;
scene_DUST_1269=mix($get9066(scene_S_1256,6.0),hex(-7043956.0),0.45);scene_DUST2_1271=mix($get9067(scene_S_1256,5.0),hex(-9149332.0),0.4);
scene_ps_1273=new Particles(scene_R_1260,scene_floor_1262,[$get9073(scene_G_1258,4.0),$get9074(scene_G_1258,3.0),$get9075(scene_G_1258,2.0),$get9076(scene_G_1258,1.0)],0);
scene_bits_1275=new support_Class619($object9077(scene_floor_1262));scene_lights_1277=new Lights();
scene_spikes_1279=[$object9078((f64(-(scene_H_1267)) * f64(0.17)),(f64(scene_H_1267) * f64(0.52)),(f64(scene_H_1267) * f64(0.22)),(f64(-(scene_H_1267)) * f64(scene_R_1260.range(0.13,0.18))),(f64(scene_UP_1237) + f64(0.045)),(f64(scene_SPLIT_1243) - f64(0.1)),true),$object9079((f64(scene_H_1267) * f64(0.18)),(f64(scene_H_1267) * f64(0.4)),(f64(scene_H_1267) * f64(0.2)),(f64(scene_H_1267) * f64(scene_R_1260.range(0.11,0.15))),(f64(scene_UP_1237) + f64(0.085)),(f64(scene_SPLIT_1243) + f64(0.08)),false),$object9080(0.0,scene_H_1267,(f64(scene_H_1267) * f64(0.36)),scene_R_1260.range(-(2.0),2.0),scene_UP_1237,scene_SPLIT_1243,false,true)];
{const $items9081=scene_spikes_1279;for(let $i9082:i32=0;$i9082<$items9081.length;$i9082++){let scene_s_1281:Record1326|null=$items9081[$i9082];{(scene_s_1281!.v_look = shared_spikeLook_842(scene_R_1260));
(scene_s_1281!.v_cracks = [shared_spikeCrack_844(scene_R_1260,scene_R_1260.range(0.04,0.16),scene_R_1260.range(-(0.6),-(0.1)),1.0),shared_spikeCrack_844(scene_R_1260,scene_R_1260.range(0.22,0.4),scene_R_1260.range(0.1,0.6),-(1.0)),shared_spikeCrack_844(scene_R_1260,scene_R_1260.range(0.42,0.58),scene_R_1260.range(-(0.4),0.4),scene_R_1260.sign())]);
(scene_s_1281!.v_up = (scene_s_1281!.v_split0 = false));
(scene_s_1281!.v_cut = scene_R_1260.range(0.24,0.32));
(scene_s_1281!.v_top = 1.0);}}}
scene_cracks_1283=[shared_floorCrack_846(scene_R_1260,-(1.0),scene_R_1260.range(34.0,44.0)),shared_floorCrack_846(scene_R_1260,1.0,scene_R_1260.range(34.0,44.0)),shared_floorCrack_846(scene_R_1260,-(1.0),scene_R_1260.range(14.0,20.0)),shared_floorCrack_846(scene_R_1260,1.0,scene_R_1260.range(14.0,20.0))];
scene_slabs_1285=$array9083(([-(1.0),1.0])!,scene_fn1289);
scene_rock_1292=scene_fn1296;
scene_t_1299=0.0;
scene_grown_1301=scene_fn1305;
scene_open_1308=scene_fn1311;
scene_heat_1313=scene_fn1316;
scene_gap_1318=scene_fn1322;
scene_tip_1325=scene_fn1329;
scene_topAt_1332=scene_fn1336;
scene_erupt_1339=scene_fn1343;
scene_crumble_1382=scene_fn1388;
scene_drawShard_1411=scene_fn1416;
return $object9084(scene_fn1442,scene_fn1472,scene_fn1500);
return changetype<Record7134>(0);}
function scene_fn1265($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1289(scene_sd_1290:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Record5695{return ($object9085(scene_sd_1290,(f64(scene_sd_1290) * f64(scene_R_1260.range(13.0,16.0))),[[-(1.2),-(0.32)],[1.1,-(0.42)],[1.2,0.36],[-(1.1),0.4]],scene_R_1260.range(5.5,7.0),(f64(scene_sd_1290) * f64(scene_R_1260.range(0.45,0.65)))));
return changetype<Record5695>(0);}
function scene_fn1296(scene_b_1297:Record2171|null=changetype<Record2171>(0)):void{return scene_bits_1275.add($object9086(scene_b_1297,shared_stoneShape_836(scene_R_1260)));}
function scene_fn1305(scene_s_1306:Record1326|null=changetype<Record1326>(0)):f64{return (((scene_t_1299 < f64(scene_s_1306!.v_at))?0.0:ease_outBack(clamp((f64(((f64(scene_t_1299) - f64(scene_s_1306!.v_at)))) / f64(scene_RISE_1239))),2.2)));
return NaN;}
function scene_fn1311():f64{return ease_outCubic(clamp((f64(((f64(scene_t_1299) - f64(0.02)))) / f64(0.24))));
return NaN;}
function scene_fn1316():f64{return (((scene_t_1299 < f64(scene_UP_1237))?smooth(0.0,scene_UP_1237,scene_t_1299):(f64(1.0) - f64(smooth(scene_UP_1237,(f64(scene_UP_1237) + f64(0.9)),scene_t_1299)))));
return NaN;}
function scene_fn1322(scene_s_1323:Record1326|null=changetype<Record1326>(0)):f64{return (f64(smooth(scene_s_1323!.v_split,(f64(scene_s_1323!.v_split) + f64(scene_PART_1245)),scene_t_1299)) * f64(((scene_s_1323!.v_main?3.0:2.0))));
return NaN;}
function scene_fn1329(scene_s_1330:Record1326|null=changetype<Record1326>(0)):f64{return (f64((f64(smooth(scene_s_1330!.v_split,(f64((f64(scene_s_1330!.v_split) + f64(scene_PART_1245))) + f64(scene_FALL_1247)),scene_t_1299)) * f64(0.12))) * f64(scene_s_1330!.v_H));
return NaN;}
function scene_fn1336(scene_s_1337:Record1326|null=changetype<Record1326>(0)):f64{return lerp(1.0,scene_s_1337!.v_cut,ease_inQuad(clamp((f64(((f64((f64(scene_t_1299) - f64(scene_s_1337!.v_split))) - f64(0.04)))) / f64(scene_FALL_1247)))));
return NaN;}
function scene_fn1343(scene_s_1344:Record1326|null=changetype<Record1326>(0)):void{let scene_k_1346:f64=(f64(scene_s_1344!.v_H) / f64(scene_H_1267));
scene_lights_1277.add(scene_s_1344!.v_x,(f64(-(scene_s_1344!.v_H)) * f64(0.4)),(f64((f64(30.0) * f64(scene_k_1346))) + f64(14.0)),WHITE,(f64((f64(0.5) * f64(scene_k_1346))) + f64(0.1)),0.1);
scene_lights_1277.add(scene_s_1344!.v_x,-(10.0),(f64((f64(60.0) * f64(scene_k_1346))) + f64(20.0)),$get9087(scene_G_1258,2.0),(f64(0.34) * f64(scene_k_1346)),0.5);
{let scene_i_1348:f64=0.0;for(;(scene_i_1348 < f64((f64(round((f64(16.0) * f64(scene_k_1346)))) + f64(3.0))));scene_i_1348++){let scene_a_1350:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1260.range(-(1.1),1.1)));let scene_sp_1352:f64=(f64(scene_R_1260.range(140.0,360.0)) * f64(((f64(0.6) + f64((f64(0.4) * f64(scene_k_1346)))))));
scene_rock_1292($object9088(support_B_617.v_CHUNK,(f64(scene_s_1344!.v_x) + f64(scene_R_1260.range((f64(-(scene_s_1344!.v_w)) / f64(3.0)),(f64(scene_s_1344!.v_w) / f64(3.0))))),-(scene_R_1260.range(1.0,6.0)),(f64(cos(scene_a_1350)) * f64(scene_sp_1352)),(f64(sin(scene_a_1350)) * f64(scene_sp_1352)),1.0,0.35,0.32,scene_R_1260.range(1.4,2.4),scene_R_1260.range(0.0,TAU),scene_R_1260.range(-(14.0),14.0),(f64(scene_R_1260.range(1.6,3.8)) * f64(((f64(0.6) + f64((f64(0.4) * f64(scene_k_1346)))))))));}}
{let scene_i_1354:f64=0.0;for(;(scene_i_1354 < f64((f64(round((f64(55.0) * f64(scene_k_1346)))) + f64(10.0))));scene_i_1354++){let scene_u_1356:f64=scene_R_1260.range(-(1.0),1.0);let scene_a_1358:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_u_1356) * f64(0.9))));let scene_sp_1360:f64=(f64(scene_R_1260.range(90.0,330.0)) * f64(((f64(1.0) - f64((f64(0.35) * f64(Math.abs(scene_u_1356))))))));
scene_ps_1273.spawn(11.0,(f64(scene_s_1344!.v_x) + f64((f64((f64(scene_u_1356) * f64(scene_s_1344!.v_w))) * f64(0.4)))),-(1.0),(f64(cos(scene_a_1358)) * f64(scene_sp_1360)),(f64(sin(scene_a_1358)) * f64(scene_sp_1360)),scene_R_1260.range(1.0,2.0),[$get9094(scene_S_1256,6.0),$get9095(scene_S_1256,5.0),$get9096(scene_S_1256,4.0),$get9097(scene_S_1256,4.0),$get9098(scene_S_1256,3.0)][i32(Math.floor(scene_R_1260.next()*[$get9099(scene_S_1256,6.0),$get9100(scene_S_1256,5.0),$get9101(scene_S_1256,4.0),$get9102(scene_S_1256,4.0),$get9103(scene_S_1256,3.0)].length))],(scene_R_1260.chance(0.4)?2.0:1.0));}}
{let scene_i_1362:f64=0.0;for(;(scene_i_1362 < f64((f64(round((f64(9.0) * f64(scene_k_1346)))) + f64(2.0))));scene_i_1362++){let scene_a_1364:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1260.range(-(1.2),1.2)));let scene_sp_1366:f64=scene_R_1260.range(160.0,380.0);
scene_ps_1273.spawn(0.0,scene_s_1344!.v_x,-(scene_R_1260.range(2.0,10.0)),(f64(cos(scene_a_1364)) * f64(scene_sp_1366)),(f64(sin(scene_a_1364)) * f64(scene_sp_1366)),scene_R_1260.range(0.15,0.4));}}
{let scene_i_1368:f64=0.0;for(;(scene_i_1368 < f64((f64(round((f64(10.0) * f64(scene_k_1346)))) + f64(3.0))));scene_i_1368++){let scene_sd_1370:f64=scene_R_1260.sign();
scene_ps_1273.spawn(8.0,(f64(scene_s_1344!.v_x) + f64((f64(scene_sd_1370) * f64(scene_R_1260.range(2.0,10.0))))),-(scene_R_1260.range(1.0,4.0)),(f64((f64(scene_sd_1370) * f64(scene_R_1260.range(50.0,170.0)))) * f64(((f64(0.5) + f64((f64(0.5) * f64(scene_k_1346))))))),-(scene_R_1260.range(3.0,16.0)),scene_R_1260.range(0.9,1.6),(scene_R_1260.chance(0.5)?scene_DUST_1269:scene_DUST2_1271),(f64(scene_R_1260.range(3.0,5.5)) * f64(((f64(0.6) + f64((f64(0.4) * f64(scene_k_1346))))))),scene_R_1260.range(0.0,0.05),support_PF_615.v_BIG);}}
{let scene_i_1372:f64=0.0;for(;(scene_i_1372 < f64((f64(round((f64(14.0) * f64(scene_k_1346)))) + f64(4.0))));scene_i_1372++){let scene_sd_1374:f64=scene_R_1260.sign();
scene_ps_1273.spawn(5.0,(f64(scene_s_1344!.v_x) + f64((f64(scene_sd_1374) * f64(scene_R_1260.range(0.0,8.0))))),-(scene_R_1260.range(0.0,3.0)),(f64(scene_sd_1374) * f64(scene_R_1260.range(40.0,160.0))),-(scene_R_1260.range(2.0,20.0)),scene_R_1260.range(0.5,1.0),(scene_R_1260.chance(0.5)?scene_DUST_1269:scene_DUST2_1271),scene_R_1260.range(1.5,3.2));}}
{let scene_i_1376:f64=0.0;for(;(scene_i_1376 < f64((f64(round((f64(3.0) * f64(scene_k_1346)))) + f64(1.0))));scene_i_1376++)scene_ps_1273.spawn(8.0,(f64(scene_s_1344!.v_x) + f64(scene_R_1260.range(-(6.0),6.0))),-(scene_R_1260.range(2.0,12.0)),scene_R_1260.range(-(20.0),20.0),-(scene_R_1260.range(15.0,45.0)),scene_R_1260.range(1.0,1.6),scene_DUST_1269,(f64((f64(scene_R_1260.range(4.0,6.0)) * f64(scene_k_1346))) + f64(2.0)),scene_R_1260.range(0.02,0.12),support_PF_615.v_BIG);}
if(scene_s_1344!.v_main){{let scene_i_1378:f64=0.0;for(;(scene_i_1378 < f64(3.0));scene_i_1378++)scene_ps_1273.spawn(6.0,(f64(scene_s_1344!.v_x) + f64(scene_R_1260.range(-(5.0),5.0))),-(scene_R_1260.range(10.0,(f64(scene_s_1344!.v_H) * f64(0.9)))),0.0,-(3.0),scene_R_1260.range(0.25,0.5),$get9104(scene_S_1256,7.0),scene_R_1260.range(1.0,2.2),scene_R_1260.range(0.1,0.4));}
{let scene_i_1380:f64=0.0;for(;(scene_i_1380 < f64(14.0));scene_i_1380++)scene_ps_1273.spawn(11.0,scene_R_1260.range(-(60.0),60.0),-(scene_R_1260.range(110.0,125.0)),scene_R_1260.range(-(15.0),15.0),scene_R_1260.range(10.0,60.0),scene_R_1260.range(1.2,1.8),[$get9108(scene_S_1256,5.0),$get9109(scene_S_1256,4.0),$get9110(scene_S_1256,3.0)][i32(Math.floor(scene_R_1260.next()*[$get9111(scene_S_1256,5.0),$get9112(scene_S_1256,4.0),$get9113(scene_S_1256,3.0)].length))],(scene_R_1260.chance(0.35)?2.0:1.0),scene_R_1260.range(0.25,0.9));}}}
function scene_fn1388(scene_s_1389:Record1326|null=changetype<Record1326>(0),scene_u0_1390:f64=NaN,scene_u1_1391:f64=NaN):void{let scene_g_1393:f64=scene_gap_1318(scene_s_1389);let scene_lean_1395:f64=scene_s_1389!.v_lean;let scene_tp_1397:f64=scene_tip_1325(scene_s_1389);
{const $items9114=[-(1.0),1.0];for(let $i9115:i32=0;$i9115<$items9114.length;$i9115++){let scene_half_1399:f64=$items9114[$i9115];{let scene_u_1401:f64=(f64(((f64(scene_u0_1390) + f64(scene_u1_1391)))) / f64(2.0));let scene_hw_1403:f64=(f64(((f64(scene_s_1389!.v_w) / f64(2.0)))) * f64(pow((f64(1.0) - f64(scene_u_1401)),0.85)));let scene_x_1405:f64=(f64((f64(scene_s_1389!.v_x) + f64((f64(scene_lean_1395) * f64(scene_u_1401))))) + f64((f64(scene_half_1399) * f64(((f64((f64((f64(scene_g_1393) / f64(2.0))) + f64((f64(scene_hw_1403) * f64(0.45))))) + f64((f64(scene_tp_1397) * f64(scene_u_1401)))))))));let scene_y_1407:f64=(f64(-(scene_u_1401)) * f64(scene_s_1389!.v_H));
if(($logical9116=(scene_hw_1403 < f64(0.8)),$logical9116?(scene_half_1399 > f64(0.0)):false))continue;
scene_rock_1292($object9117(support_B_617.v_CHUNK,scene_x_1405,scene_y_1407,(f64((f64(scene_half_1399) * f64(scene_R_1260.range(8.0,40.0)))) + f64((f64(scene_lean_1395) * f64(0.6)))),-(scene_R_1260.range(0.0,50.0)),1.0,0.3,0.3,Math.min(scene_R_1260.range(1.1,1.6),(f64((f64(3.4) - f64(0.15))) - f64(scene_t_1299))),scene_R_1260.range(0.0,TAU),scene_R_1260.range(-(8.0),8.0),clamp((f64(scene_hw_1403) * f64(0.62)),1.6,4.8)));
{let scene_i_1409:f64=0.0;for(;(scene_i_1409 < f64(3.0));scene_i_1409++)scene_ps_1273.spawn(11.0,(f64(scene_x_1405) + f64(scene_R_1260.range(-(2.0),2.0))),(f64(scene_y_1407) + f64(scene_R_1260.range(-(2.0),2.0))),(f64(scene_half_1399) * f64(scene_R_1260.range(5.0,45.0))),-(scene_R_1260.range(10.0,70.0)),scene_R_1260.range(0.9,1.6),[$get9122(scene_S_1256,6.0),$get9123(scene_S_1256,5.0),$get9124(scene_S_1256,4.0),$get9125(scene_S_1256,3.0)][i32(Math.floor(scene_R_1260.next()*[$get9126(scene_S_1256,6.0),$get9127(scene_S_1256,5.0),$get9128(scene_S_1256,4.0),$get9129(scene_S_1256,3.0)].length))],(scene_R_1260.chance(0.35)?2.0:1.0));}}}}
if(scene_R_1260.chance(0.5))scene_ps_1273.spawn(5.0,(f64((f64(scene_s_1389!.v_x) + f64((f64(scene_lean_1395) * f64(scene_u1_1391))))) + f64(scene_R_1260.range(-(4.0),4.0))),(f64(-(scene_u1_1391)) * f64(scene_s_1389!.v_H)),(f64(scene_R_1260.sign()) * f64(scene_R_1260.range(15.0,45.0))),scene_R_1260.range(20.0,60.0),scene_R_1260.range(0.35,0.6),scene_DUST_1269,scene_R_1260.range(2.0,3.5));}
function scene_fn1416(scene_p_1417:Writer=changetype<Writer>(0),scene_s_1418:Record1326|null=changetype<Record1326>(0)):void{let scene_g_1420:f64=scene_grown_1301(scene_s_1418);
if((scene_g_1420 <= f64(0.0)))return;
if((scene_t_1299 < f64(scene_s_1418!.v_split))){let scene_white_1422:bool=($logical9130=((f64(scene_t_1299) - f64(scene_s_1418!.v_at)) < f64(0.04)),$logical9130?true:(scene_t_1299 > f64((f64(scene_s_1418!.v_split) - f64(0.045)))));let scene_crack_1424:f64=smooth((f64(scene_CRACK_1241) + f64(((scene_s_1418!.v_main?0.0:0.05)))),(f64(scene_s_1418!.v_split) - f64(0.03)),scene_t_1299);
let scene_sw_1426:f64=(f64((f64(((f64(scene_t_1299) - f64(scene_s_1418!.v_at)))) * f64(0.9))) - f64(0.15));let scene_glint_1428:f64=(($logical9131=(scene_sw_1426 > f64(0.0)),$logical9131?((f64(scene_sw_1426) % f64(1.2)) < f64(0.55)):false)?(f64(((f64(scene_sw_1426) % f64(1.2)))) / f64(0.55)):-(1.0));
shared_drawSpike_840(scene_p_1417,scene_s_1418!.v_x,0.0,(f64(scene_s_1418!.v_H) * f64(scene_g_1420)),scene_s_1418!.v_w,(f64(scene_s_1418!.v_lean) * f64(Math.min(1.0,scene_g_1420))),scene_s_1418!.v_look,scene_S_1256,$object9132(scene_white_1422,scene_glint_1428,scene_s_1418!.v_cracks,scene_crack_1424,smooth(scene_CRACK_1241,scene_s_1418!.v_split,scene_t_1299),scene_G_1258));
return;}
let scene_top_1430:f64=scene_topAt_1332(scene_s_1418);let scene_gp_1432:f64=scene_gap_1318(scene_s_1418);let scene_tp_1434:f64=scene_tip_1325(scene_s_1418);let scene_sink_1436:f64=(f64((f64(smooth((f64(scene_s_1418!.v_split) + f64(scene_FALL_1247)),(f64((f64(scene_s_1418!.v_split) + f64(scene_FALL_1247))) + f64(scene_SINK_1249)),scene_t_1299)) * f64(scene_s_1418!.v_H))) * f64(((f64(scene_s_1418!.v_cut) + f64(0.06)))));
if((scene_sink_1436 >= f64((f64(scene_s_1418!.v_H) * f64(((f64(scene_s_1418!.v_cut) + f64(0.05))))))))return;
{const $items9133=[-(1.0),1.0];for(let $i9134:i32=0;$i9134<$items9133.length;$i9134++){let scene_half_1438:f64=$items9133[$i9134];shared_drawSpike_840(scene_p_1417,(f64(scene_s_1418!.v_x) + f64((f64(((f64(scene_half_1438) * f64(scene_gp_1432)))) / f64(2.0)))),scene_sink_1436,scene_s_1418!.v_H,scene_s_1418!.v_w,(f64(scene_s_1418!.v_lean) + f64((f64(scene_half_1438) * f64(scene_tp_1434)))),scene_s_1418!.v_look,scene_S_1256,$object9135(scene_half_1438,scene_top_1430,0.0,scene_s_1418!.v_cracks,1.0,(f64(1.0) - f64(smooth(scene_s_1418!.v_split,(f64(scene_s_1418!.v_split) + f64(0.45)),scene_t_1299))),scene_G_1258));}}}
function scene_fn1442(scene_dt_1443:f64=NaN):void{(scene_t_1299 += scene_dt_1443);
let scene_f_1445:f64=Math.min(1.0,(f64(scene_dt_1443) * f64(120.0)));
if((scene_t_1299 < f64(scene_UP_1237))){let scene_L_1447:f64=scene_open_1308();
{const $items9136=scene_cracks_1283;for(let $i9137:i32=0;$i9137<$items9136.length;$i9137++){let scene_c_1449:Array<Array<f64>|null>=$items9136[$i9137];if(scene_R_1260.chance((f64(0.35) * f64(scene_f_1445)))){let scene_q_1451:Array<f64>|null=$get9138(scene_c_1449,Math.min((f64(scene_c_1449.length) - f64(1.0)),Math.floor((f64(scene_R_1260.range(0.0,scene_L_1447)) * f64(scene_c_1449.length)))));
scene_ps_1273.spawn(11.0,$get9139(scene_q_1451,0.0),-(1.0),scene_R_1260.range(-(20.0),20.0),-(scene_R_1260.range(30.0,110.0)),scene_R_1260.range(0.5,1.0),[$get9142(scene_S_1256,5.0),$get9143(scene_S_1256,4.0)][i32(Math.floor(scene_R_1260.next()*[$get9144(scene_S_1256,5.0),$get9145(scene_S_1256,4.0)].length))],1.0);
if(scene_R_1260.chance(0.25))scene_ps_1273.spawn(5.0,$get9146(scene_q_1451,0.0),-(1.0),scene_R_1260.range(-(15.0),15.0),-(scene_R_1260.range(4.0,14.0)),scene_R_1260.range(0.3,0.6),scene_DUST2_1271,scene_R_1260.range(1.5,3.0));}}}
if(($logical9147=(scene_t_1299 > f64(0.12)),$logical9147?scene_R_1260.chance((f64(0.2) * f64(scene_f_1445))):false))scene_ps_1273.spawn(5.0,(f64(scene_R_1260.sign()) * f64(scene_R_1260.range(10.0,16.0))),-(scene_R_1260.range(1.0,4.0)),(f64(scene_R_1260.sign()) * f64(scene_R_1260.range(10.0,30.0))),-(scene_R_1260.range(4.0,12.0)),scene_R_1260.range(0.4,0.7),scene_DUST2_1271,scene_R_1260.range(2.0,3.5));}
{const $items9148=scene_spikes_1279;for(let $i9149:i32=0;$i9149<$items9148.length;$i9149++){let scene_s_1453:Record1326|null=$items9148[$i9149];{if(($logical9150=!(scene_s_1453!.v_up),$logical9150?(scene_t_1299 >= f64(scene_s_1453!.v_at)):false))(((scene_s_1453!.v_up = true)) , scene_erupt_1339(scene_s_1453));
if(($logical9151=!(scene_s_1453!.v_split0),$logical9151?(scene_t_1299 >= f64(scene_s_1453!.v_split)):false)){(scene_s_1453!.v_split0 = true);
scene_lights_1277.add(scene_s_1453!.v_x,(f64(-(scene_s_1453!.v_H)) * f64(0.5)),30.0,WHITE,0.3,0.08);
scene_ps_1273.spawn(6.0,(f64(scene_s_1453!.v_x) + f64((f64(scene_s_1453!.v_lean) * f64(0.5)))),(f64(-(scene_s_1453!.v_H)) * f64(0.55)),0.0,-(2.0),0.3,$get9152(scene_S_1256,7.0),2.5);}
if((scene_t_1299 >= f64(scene_s_1453!.v_split))){let scene_top_1455:f64=scene_topAt_1332(scene_s_1453);
while(($logical9154=((f64(scene_s_1453!.v_top) - f64(scene_top_1455)) > f64(0.045)),$logical9154?true:(($logical9153=(scene_top_1455 <= f64((f64(scene_s_1453!.v_cut) + f64(0.000001)))),$logical9153?(scene_s_1453!.v_top > f64((f64(scene_s_1453!.v_cut) + f64(0.000001)))):false)))){let scene_u1_1457:f64=scene_s_1453!.v_top;let scene_u0_1459:f64=Math.max(scene_top_1455,(f64(scene_s_1453!.v_top) - f64(0.11)));
scene_crumble_1382(scene_s_1453,scene_u0_1459,scene_u1_1457);
(scene_s_1453!.v_top = scene_u0_1459);
if((scene_u0_1459 <= f64((f64(scene_s_1453!.v_cut) + f64(0.000001)))))break;}}
if(($logical9156=($logical9155=(scene_t_1299 < f64(scene_s_1453!.v_split)),$logical9155?(scene_t_1299 > f64(scene_CRACK_1241)):false),$logical9156?scene_R_1260.chance((f64(0.12) * f64(scene_f_1445))):false)){let scene_u_1461:f64=scene_R_1260.range(0.1,0.7);
scene_ps_1273.spawn(11.0,(f64((f64(scene_s_1453!.v_x) + f64((f64(scene_s_1453!.v_lean) * f64(scene_u_1461))))) + f64(scene_R_1260.range(-(2.0),2.0))),(f64(-(scene_u_1461)) * f64(scene_s_1453!.v_H)),scene_R_1260.range(-(15.0),15.0),-(scene_R_1260.range(0.0,20.0)),scene_R_1260.range(0.6,1.1),[$get9159(scene_S_1256,5.0),$get9160(scene_S_1256,4.0)][i32(Math.floor(scene_R_1260.next()*[$get9161(scene_S_1256,5.0),$get9162(scene_S_1256,4.0)].length))],1.0);
if(scene_R_1260.chance(0.3))scene_ps_1273.spawn(5.0,(f64(scene_s_1453!.v_x) + f64((f64(scene_s_1453!.v_lean) * f64(scene_u_1461)))),(f64(-(scene_u_1461)) * f64(scene_s_1453!.v_H)),scene_R_1260.range(-(10.0),10.0),-(scene_R_1260.range(2.0,8.0)),scene_R_1260.range(0.4,0.7),scene_DUST_1269,scene_R_1260.range(1.5,2.5));}
if(($logical9165=($logical9164=($logical9163=scene_s_1453!.v_up,$logical9163?(scene_t_1299 < f64(scene_s_1453!.v_split)):false),$logical9164?(scene_t_1299 > f64((f64(scene_s_1453!.v_at) + f64(0.2)))):false),$logical9165?scene_R_1260.chance((f64(0.05) * f64(scene_f_1445))):false)){let scene_u_1463:f64=scene_R_1260.range(0.2,0.8);let scene_sd_1465:f64=scene_R_1260.sign();
scene_ps_1273.spawn(11.0,(f64((f64(scene_s_1453!.v_x) + f64((f64(scene_s_1453!.v_lean) * f64(scene_u_1463))))) + f64((f64((f64(scene_sd_1465) * f64(((f64(scene_s_1453!.v_w) / f64(2.0)))))) * f64(((f64(1.0) - f64(scene_u_1463))))))),(f64(-(scene_u_1463)) * f64(scene_s_1453!.v_H)),(f64(scene_sd_1465) * f64(scene_R_1260.range(10.0,30.0))),-(scene_R_1260.range(0.0,15.0)),scene_R_1260.range(0.7,1.2),[$get9168(scene_S_1256,6.0),$get9169(scene_S_1256,5.0)][i32(Math.floor(scene_R_1260.next()*[$get9170(scene_S_1256,6.0),$get9171(scene_S_1256,5.0)].length))],1.0);}
if(($logical9175=($logical9174=($logical9173=($logical9172=scene_s_1453!.v_main,$logical9172?scene_s_1453!.v_up:false),$logical9173?(scene_t_1299 < f64(scene_s_1453!.v_split)):false),$logical9174?(scene_t_1299 > f64((f64(scene_s_1453!.v_at) + f64(0.25)))):false),$logical9175?scene_R_1260.chance((f64(0.03) * f64(scene_f_1445))):false))scene_ps_1273.spawn(6.0,(f64(scene_s_1453!.v_x) + f64(scene_R_1260.range(-(4.0),2.0))),-(scene_R_1260.range(8.0,(f64(scene_s_1453!.v_H) * f64(0.85)))),0.0,-(2.0),scene_R_1260.range(0.25,0.45),(scene_R_1260.chance(0.5)?$get9176(scene_S_1256,7.0):$get9177(scene_G_1258,3.0)),scene_R_1260.range(0.8,2.0));
if(($logical9179=($logical9178=(scene_t_1299 > f64((f64(scene_s_1453!.v_split) + f64(scene_FALL_1247)))),$logical9178?(scene_t_1299 < f64((f64((f64(scene_s_1453!.v_split) + f64(scene_FALL_1247))) + f64((f64(scene_SINK_1249) * f64(0.8)))))):false),$logical9179?scene_R_1260.chance((f64(0.15) * f64(scene_f_1445))):false))scene_ps_1273.spawn(5.0,(f64(scene_s_1453!.v_x) + f64(scene_R_1260.range((f64(-(scene_s_1453!.v_w)) / f64(2.0)),(f64(scene_s_1453!.v_w) / f64(2.0))))),-(scene_R_1260.range(0.0,2.0)),(f64(scene_R_1260.sign()) * f64(scene_R_1260.range(20.0,60.0))),-(scene_R_1260.range(0.0,5.0)),scene_R_1260.range(0.4,0.7),scene_DUST2_1271,scene_R_1260.range(1.5,3.0));}}}
scene_bits_1275.update(scene_dt_1443);
{const $items9180=scene_bits_1275.v_list;for(let $i9181:i32=0;$i9181<$items9180.length;$i9181++){let scene_b_1467:Record2171|null=$items9180[$i9181];if(($logical9182=scene_b_1467!.v_rest,$logical9182?!(scene_b_1467!.v_dusted):false)){(scene_b_1467!.v_dusted = true);
{let scene_i_1469:f64=0.0;for(;(scene_i_1469 < f64(2.0));scene_i_1469++)scene_ps_1273.spawn(5.0,(f64(scene_b_1467!.v_x) + f64(scene_R_1260.range(-(1.5),1.5))),-(0.5),(f64(scene_R_1260.sign()) * f64(scene_R_1260.range(8.0,35.0))),-(scene_R_1260.range(2.0,14.0)),scene_R_1260.range(0.3,0.6),scene_DUST2_1271,scene_R_1260.range(1.3,2.6));}}}}
scene_ps_1273.update(scene_dt_1443);
scene_lights_1277.update(scene_dt_1443);}
function scene_fn1472(scene_p_1473:Writer=changetype<Writer>(0)):void{let scene_L_1475:f64=scene_open_1308();let scene_hk_1477:f64=scene_heat_1313();let scene_fade_1479:f64=(f64(1.0) - f64(smooth((f64(3.4) - f64(1.1)),(f64(3.4) - f64(0.3)),scene_t_1299)));
{const $items9183=scene_cracks_1283;for(let $i9184:i32=0;$i9184<$items9183.length;$i9184++){let scene_c_1481:Array<Array<f64>|null>=$items9183[$i9184];{let scene_m_1483:f64=Math.max(2.0,Math.ceil((f64(scene_c_1481.length) * f64(scene_L_1475))));
{let scene_k_1485:f64=1.0;for(;(scene_k_1485 < f64(scene_m_1483));scene_k_1485++){const $bind9186:Array<f64>|null=$get9185(scene_c_1481,(f64(scene_k_1485) - f64(1.0)));let scene_x0_1488:f64=$bind9186![0];let scene_y0_1490:f64=$bind9186![1];const $bind9188:Array<f64>|null=$get9187(scene_c_1481,scene_k_1485);let scene_x1_1493:f64=$bind9188![0];let scene_y1_1495:f64=$bind9188![1];
scene_p_1473.line(scene_x0_1488,(f64(scene_y0_1490) + f64(1.0)),scene_x1_1493,(f64(scene_y1_1495) + f64(1.0)),$get9189(scene_S_1256,0.0),scene_fade_1479);
scene_p_1473.line(scene_x0_1488,scene_y0_1490,scene_x1_1493,scene_y1_1495,((scene_hk_1477 > f64(0.65))?$get9190(scene_G_1258,4.0):((scene_hk_1477 > f64(0.35))?$get9191(scene_G_1258,3.0):((scene_hk_1477 > f64(0.12))?$get9192(scene_G_1258,2.0):((scene_hk_1477 > f64(0.03))?$get9193(scene_G_1258,1.0):$get9194(scene_S_1256,1.0))))),scene_fade_1479);
if(((f64(scene_k_1485) % f64(2.0)) == 0.0))scene_p_1473.glow(scene_x1_1493,scene_y1_1495,6.0,$get9195(scene_G_1258,2.0),(f64(0.3) * f64(scene_hk_1477)));}}}}}
if((scene_hk_1477 > f64(0.0)))scene_p_1473.glow(0.0,-(3.0),26.0,$get9196(scene_G_1258,2.0),(f64(0.35) * f64(scene_hk_1477)));
scene_ps_1273.draw(1);
{const $items9197=scene_spikes_1279;for(let $i9198:i32=0;$i9198<$items9197.length;$i9198++){let scene_s_1497:Record1326|null=$items9197[$i9198];if(scene_s_1497!.v_back)scene_drawShard_1411(scene_p_1473,scene_s_1497);}}}
function scene_fn1500(scene_p_1501:Writer=changetype<Writer>(0)):void{if((scene_t_1299 < f64((f64(scene_UP_1237) + f64(0.02))))){let scene_k_1503:f64=smooth(0.06,scene_UP_1237,scene_t_1299);scene_hm_1505=(f64(8.0) * f64(scene_k_1503));scene_jx_1507=(f64((f64(sin((f64(scene_t_1299) * f64(95.0)))) * f64(0.8))) * f64(scene_k_1503));
if((scene_hm_1505 > f64(0.6)))scene_p_1501.shade(-(16.0),(f64(-(scene_hm_1505)) - f64(1.0)),16.0,1.0,scene_fn1513);}
if((scene_t_1299 >= f64(scene_UP_1237))){let scene_sink_1524:f64=(f64(smooth((f64(scene_SPLIT_1243) + f64(scene_FALL_1247)),(f64((f64(scene_SPLIT_1243) + f64(scene_FALL_1247))) + f64(scene_SINK_1249)),scene_t_1299)) * f64(7.0));let scene_a_1526:f64=(f64(1.0) - f64(smooth((f64(scene_SPLIT_1243) + f64(scene_FALL_1247)),(f64((f64(scene_SPLIT_1243) + f64(scene_FALL_1247))) + f64(scene_SINK_1249)),scene_t_1299)));
{const $items9199=scene_slabs_1285;for(let $i9200:i32=0;$i9200<$items9199.length;$i9200++){let scene_sl_1528:Record5695=$items9199[$i9200];{let scene_g_1530:f64=ease_outBack(clamp((f64(((f64(scene_t_1299) - f64(scene_UP_1237)))) / f64(0.1))),2.0);
if((scene_a_1526 > f64(0.0)))shared_drawRock_838(scene_p_1501,scene_sl_1528.v_x,(f64(-(1.5)) + f64(scene_sink_1524)),(f64(scene_sl_1528.v_s) * f64(Math.min(1.0,scene_g_1530))),(f64(scene_sl_1528.v_a) * f64(scene_g_1530)),scene_sl_1528.v_pts,scene_S_1256,scene_a_1526,((f64(scene_t_1299) - f64(scene_UP_1237)) < f64(0.04)));}}}}
{const $items9201=scene_spikes_1279;for(let $i9202:i32=0;$i9202<$items9201.length;$i9202++){let scene_s_1532:Record1326|null=$items9201[$i9202];if(!(scene_s_1532!.v_back))scene_drawShard_1411(scene_p_1501,scene_s_1532);}}
let scene_m0_1534:Record1326|null=$get9203(scene_spikes_1279,2.0);let scene_leak_1536:f64=(f64(smooth(scene_CRACK_1241,scene_SPLIT_1243,scene_t_1299)) * f64(((f64(1.0) - f64(smooth(scene_SPLIT_1243,(f64(scene_SPLIT_1243) + f64(0.5)),scene_t_1299))))));
if((scene_leak_1536 > f64(0.0)))scene_p_1501.glowLine(scene_m0_1534!.v_x,-(4.0),(f64(scene_m0_1534!.v_x) + f64((f64(scene_m0_1534!.v_lean) * f64(0.6)))),(f64(-(scene_m0_1534!.v_H)) * f64(0.6)),20.0,$get9204(scene_G_1258,2.0),(f64(0.22) * f64(scene_leak_1536)));
{const $items9205=scene_bits_1275.v_list;for(let $i9206:i32=0;$i9206<$items9205.length;$i9206++){let scene_b_1538:Record2171|null=$items9205[$i9206];shared_drawRock_838(scene_p_1501,scene_b_1538!.v_x,scene_b_1538!.v_y,scene_b_1538!.v_s,scene_b_1538!.v_a,scene_b_1538!.v_pts,scene_S_1256,Math.min(1.0,(f64(scene_b_1538!.v_life) / f64(0.4))));}}
scene_ps_1273.draw(0);
let scene_m_1540:Record1326|null=$get9207(scene_spikes_1279,2.0);let scene_e_1542:f64=(f64(scene_t_1299) - f64(scene_m_1540!.v_at));
if(($logical9208=(scene_e_1542 > f64(0.0)),$logical9208?(scene_e_1542 < f64(0.2)):false)){let scene_g_1544:f64=ease_outBack(clamp((f64(scene_e_1542) / f64(scene_RISE_1239))),2.2);
sparkle(scene_p_1501,(f64(scene_m_1540!.v_x) + f64(scene_m_1540!.v_lean)),(f64(-(scene_m_1540!.v_H)) * f64(scene_g_1544)),(f64(10.0) * f64(((f64(1.0) - f64((f64(scene_e_1542) / f64(0.2))))))),$get9209(scene_S_1256,7.0),$get9210(scene_G_1258,3.0),0.5);
scene_p_1501.glowLine(scene_m_1540!.v_x,0.0,(f64(scene_m_1540!.v_x) + f64(scene_m_1540!.v_lean)),(f64(-(scene_m_1540!.v_H)) * f64(scene_g_1544)),10.0,$get9211(scene_G_1258,3.0),(f64(0.3) * f64(((f64(1.0) - f64((f64(scene_e_1542) / f64(0.2))))))));}
scene_lights_1277.draw();}
function scene_fn1513(scene_x_1514:f64=NaN,scene_y_1515:f64=NaN,scene_out_1516:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1518:f64=(f64(((f64(scene_x_1514) - f64(scene_jx_1507)))) / f64(15.0));let scene_dy_1520:f64=(f64(scene_y_1515) / f64(scene_hm_1505));let scene_d_1522:f64=(f64((f64(scene_dx_1518) * f64(scene_dx_1518))) + f64((f64(scene_dy_1520) * f64(scene_dy_1520))));
if(($logical9212=(scene_y_1515 > f64(0.5)),$logical9212?true:(scene_d_1522 > f64(1.18))))return NaN;
(scene_out_1516.c = ((scene_d_1522 > f64(1.0))?$get9213(scene_S_1256,0.0):((scene_dy_1520 < f64(-(0.72)))?$get9214(scene_S_1256,6.0):((scene_dx_1518 < f64(-(0.3)))?$get9215(scene_S_1256,5.0):((scene_dx_1518 > f64(0.35))?$get9216(scene_S_1256,3.0):$get9217(scene_S_1256,4.0))))));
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
let support_PF_615:Record2114=$object9218(1.0,2.0,4.0);
let support_B_617:Record2126=$object9219(0.0,1.0,2.0);
let shared_LX_867:f64=-(0.6);let shared_LY_869:f64=-(0.8);
let shared_inPoly_871:((a0:Array<Array<f64>|null>,a1:f64,a2:f64)=>bool)=shared_fn877;
let shared_MASK_898:Uint8Array=new Uint8Array(i32((f64(64.0) * f64(64.0))));let shared_FACE_900:Int8Array=new Int8Array(i32((f64(64.0) * f64(64.0))));let shared_ROWS_902:f64=400.0;let shared_RL_904:Float32Array=new Float32Array(i32(shared_ROWS_902));let shared_RR_906:Float32Array=new Float32Array(i32(shared_ROWS_902));let shared_RU_908:Float32Array=new Float32Array(i32(shared_ROWS_902));
let scene_UP_1237:f64=0.34;let scene_RISE_1239:f64=0.09;let scene_CRACK_1241:f64=1.18;let scene_SPLIT_1243:f64=1.5;let scene_PART_1245:f64=0.1;let scene_FALL_1247:f64=0.42;let scene_SINK_1249:f64=0.55;
function $array8908(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object8909():Record473{const r=new Record473();return r;}
function $get8911(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8912(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8914(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8918(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push8919(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object8920():Record514{const r=new Record514();return r;}
function $get8922(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8924(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8926(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object8929(a0:f64):Record2037{const r=new Record2037();r.v_length=a0;return r;}
function $from8931(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array8933(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8934(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8935(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array8937(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8938(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8939(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8940(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8941(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8942():Record2957{const r=new Record2957();return r;}
function $array8943(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8950(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8952(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8956(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8958(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8961(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8962(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array8963(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array8964(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array8965(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $store8966(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8967(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8968(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8969(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8970(a:Int8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i8(r);return r;}
function $get8974(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8975(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8976(a:Int8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8980(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8981(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8982(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8983(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8984(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8985(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8989(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8995(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8997():Record4140{const r=new Record4140();return r;}
function $store9003(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store9006(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store9007(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store9008(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store9009(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $get9015(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9016(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9017(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9018(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9023(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9027(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9029(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9036(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9037(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9038(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9039(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9040(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9041(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9042(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9043(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9049(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9051(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9053(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9055(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9056(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9057(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9059(a0:f64,a1:f64,a2:f64):Record4204{const r=new Record4204();r.v_u=a0;r.v_side=a1;r.v_d=a2;return r;}
function $object9062(a0:Array<Record4204>,a1:Array<f64>,a2:f64,a3:f64):Record1042{const r=new Record1042();r.v_notches=a0;r.v_strata=a1;r.v_slope=a2;r.v_seed=a3;return r;}
function $get9066(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9067(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9069(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9070(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9071(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9072(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9068(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record5411{const r=new Record5411();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get9073(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9074(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9075(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9076(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9077(a0:((a0:f64)=>f64)):Record5439{const r=new Record5439();r.v_ground=a0;return r;}
function $object9078(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool):Record1326|null{const r=new Record1326();r.v_x=a0;r.v_H=a1;r.v_w=a2;r.v_lean=a3;r.v_at=a4;r.v_split=a5;r.v_back=a6;r.has_v_back=true;return r;}
function $object9079(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool):Record1326|null{const r=new Record1326();r.v_x=a0;r.v_H=a1;r.v_w=a2;r.v_lean=a3;r.v_at=a4;r.v_split=a5;r.v_back=a6;r.has_v_back=true;return r;}
function $object9080(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool,a7:bool):Record1326|null{const r=new Record1326();r.v_x=a0;r.v_H=a1;r.v_w=a2;r.v_lean=a3;r.v_at=a4;r.v_split=a5;r.v_back=a6;r.has_v_back=true;r.v_main=a7;r.has_v_main=true;return r;}
function $array9083(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Record5695)):Array<Record5695>{const out=new Array<Record5695>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object9084(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record7134{const r=new Record7134();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object9085(a0:f64,a1:f64,a2:Array<Array<f64>>,a3:f64,a4:f64):Record5695{const r=new Record5695();r.v_sd=a0;r.v_x=a1;r.v_pts=a2;r.v_s=a3;r.v_a=a4;return r;}
function $object9086(a0:Record2171|null,a1:Array<Array<f64>>):Record2171|null{const r=new Record2171();if(!isNaN(a0!.v_kind)){r.v_kind=a0!.v_kind;}if(!isNaN(a0!.v_vx)){r.v_vx=a0!.v_vx;}if(!isNaN(a0!.v_vy)){r.v_vy=a0!.v_vy;}if(!isNaN(a0!.v_a)){r.v_a=a0!.v_a;}if(!isNaN(a0!.v_va)){r.v_va=a0!.v_va;}if(!isNaN(a0!.v_s)){r.v_s=a0!.v_s;}if(!isNaN(a0!.v_c)){r.v_c=a0!.v_c;}if(!isNaN(a0!.v_g)){r.v_g=a0!.v_g;}if(!isNaN(a0!.v_drag)){r.v_drag=a0!.v_drag;}if(!isNaN(a0!.v_bounce)){r.v_bounce=a0!.v_bounce;}if(a0!.has_v_rest){r.v_rest=a0!.v_rest;r.has_v_rest=true;}if(!isNaN(a0!.v_life)){r.v_life=a0!.v_life;}if(!isNaN(a0!.v_max)){r.v_max=a0!.v_max;}if(!isNaN(a0!.v_x)){r.v_x=a0!.v_x;}if(!isNaN(a0!.v_y)){r.v_y=a0!.v_y;}if(a0!.v_ramp!=null){r.v_ramp=a0!.v_ramp;}if(a0!.v_pts!=null){r.v_pts=a0!.v_pts;}if(a0!.has_v_dusted){r.v_dusted=a0!.v_dusted;r.has_v_dusted=true;}r.v_pts=a1;return r;}
function $get9087(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9088(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record2171|null{const r=new Record2171();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;return r;}
function $get9089(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9090(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9091(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9092(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9093(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9094(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9095(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9096(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9097(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9098(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9099(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9100(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9101(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9102(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9103(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9104(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9105(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9106(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9107(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9108(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9109(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9110(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9111(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9112(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9113(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9117(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record2171|null{const r=new Record2171();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;return r;}
function $get9118(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9119(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9120(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9121(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9122(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9123(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9124(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9125(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9126(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9127(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9128(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9129(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9132(a0:bool,a1:f64,a2:Array<Array<Array<f64>|null>>,a3:f64,a4:f64,a5:Array<f64>|null):Record4140{const r=new Record4140();r.v_white=a0;r.has_v_white=true;r.v_glint=a1;r.v_cracks=a2;r.v_crack=a3;r.v_heat=a4;r.v_glowRamp=a5;return r;}
function $object9135(a0:f64,a1:f64,a2:f64,a3:Array<Array<Array<f64>|null>>,a4:f64,a5:f64,a6:Array<f64>|null):Record4140{const r=new Record4140();r.v_half=a0;r.v_clip=a1;r.v_floor=a2;r.v_cracks=a3;r.v_crack=a4;r.v_heat=a5;r.v_glowRamp=a6;return r;}
function $get9138(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9139(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9140(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9141(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9142(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9143(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9144(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9145(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9146(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9152(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9157(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9158(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9159(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9160(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9161(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9162(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9166(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9167(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9168(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9169(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9170(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9171(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9176(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9177(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9185(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9187(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9189(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9190(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9191(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9192(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9193(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9194(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9195(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9196(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9203(a:Array<Record1326|null>,i:f64):Record1326|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1326>(0);}
function $get9204(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9207(a:Array<Record1326|null>,i:f64):Record1326|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1326>(0);}
function $get9209(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9210(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9211(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9213(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9214(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9215(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9216(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9217(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9218(a0:f64,a1:f64,a2:f64):Record2114{const r=new Record2114();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object9219(a0:f64,a1:f64,a2:f64):Record2126{const r=new Record2126();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object9221(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2171|null,a12:f64,a13:f64):Record2171|null{const r=new Record2171();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}if(a11!.v_pts!=null){r.v_pts=a11!.v_pts;}if(a11!.has_v_dusted){r.v_dusted=a11!.v_dusted;r.has_v_dusted=true;}r.v_life=a12;r.v_max=a13;return r;}
function $get9223(a:Array<Record2171|null>,i:f64):Record2171|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2171>(0);}
function $array9230(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9232(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9233(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9234(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9235(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9236(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9237():Record5439{const r=new Record5439();return r;}
let savedFx:Record7134=changetype<Record7134>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1545();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_glow=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28])))];o.v_height=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1235(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
