// Native port of projectiles/rocket; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from "./../../complete/runtime";
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1875{v_length:f64=NaN;}
class Record2795{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3337{v_x:f64=NaN;v_r:f64=NaN;v_y:f64=NaN;v_a:f64=NaN;v_b:f64=NaN;v_w:f64=NaN;}
class Record896{v_dens:f64=NaN;v_max:f64=NaN;v_clip:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);v_lit:f64=NaN;}
class Record4087{v_length:f64=NaN;}
class Record4248{v_rows:Array<string>=changetype<Array<string>>(0);v_x0:f64=NaN;v_y0:f64=NaN;}
class Record4294{v__u2d_3:string="";v__u2d_2:string="";v__u2d_1:string="";v_0:string="";v_1:string="";v_2:string="";v_3:string="";}
class Record4313{v__u2d_3:string="";v__u2d_2:string="";v__u2d_1:string="";v_0:string="";v_1:string="";v_2:string="";v_3:string="";}
class Record4332{v__u2d_3:string="";v__u2d_2:string="";v__u2d_1:string="";v_0:string="";v_1:string="";v_2:string="";v_3:string="";}
class Record4417{v_6:f64=NaN;v_7:f64=NaN;v_8:f64=NaN;v_9:f64=NaN;v_10:f64=NaN;v_11:f64=NaN;v_12:f64=NaN;v_13:f64=NaN;}
class Record4438{v0:string="";v1:f64=NaN;}
class Record1377{v_palette:Array<f64>=changetype<Array<f64>>(0);v_metal:Array<f64>=changetype<Array<f64>>(0);v_paint:Array<f64>=changetype<Array<f64>>(0);v_smoke:Array<f64>=changetype<Array<f64>>(0);v_speed:f64=NaN;v_seed:f64=NaN;}
class Record5794{v_o:f64=NaN;v_1:f64=NaN;v_2:f64=NaN;v_3:f64=NaN;v_4:f64=NaN;v_5:f64=NaN;v_6:f64=NaN;v_a:f64=NaN;v_b:f64=NaN;v_c:f64=NaN;v_d:f64=NaN;v_e:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_x:f64=NaN;}
class support_Class619{v_list:Array<Record2009|null>=changetype<Array<Record2009|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1974=$object6563()){(this.v_list = []);
(this.v_ground = ($nullish6564=support_opts_625.v_ground,($nullish6564==null?(support_fn628):$nullish6564)));}
add(support_b_635:Record2009|null=changetype<Record2009>(0)):void{let support_life_637:f64=($nullish6546=support_b_635!.v_life,(isNaN($nullish6546)?1.0:$nullish6546));
this.v_list.push($object6547(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2009|null=$get6549(this.v_list,support_i_649);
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
if(($logical6551=($logical6550=(support_b_651!.v_g <= f64(0.0)),$logical6550?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6551?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6552=(support_b_651!.v_bounce > f64(0.0)),$logical6552?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6553=this.v_list;for(let $i6554:i32=0;$i6554<$items6553.length;$i6554++){let support_b_663:Record2009|null=$items6553[$i6554];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6556(((($nullish6557=support_b_663!.v_ramp,($nullish6557==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6557))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6558(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6559(support_R_673,(f64(support_n_675) - f64(1.0))):$get6560(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6561(support_R_673,(f64(support_n_675) - f64(3.0))):$get6562(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1952{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1964{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2009{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1974{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6340:bool=false;
let $logical6349:f64=NaN;
let $logical6350:f64=NaN;
let $logical6369:bool=false;
let $nullish6377:f64=NaN;
let $nullish6378:f64=NaN;
let $logical6379:bool=false;
let $logical6380:bool=false;
let $logical6381:bool=false;
let $logical6382:bool=false;
let $logical6384:bool=false;
let $logical6386:bool=false;
let $logical6387:bool=false;
let $logical6397:bool=false;
let $logical6398:bool=false;
let $logical6399:bool=false;
let $logical6401:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let $logical6402:bool=false;
let $logical6413:bool=false;
let $logical6418:f64=NaN;
let $logical6428:bool=false;
let $logical6429:bool=false;
let $logical6430:bool=false;
let $logical6431:bool=false;
let $logical6436:bool=false;
let $logical6437:bool=false;
let $logical6438:bool=false;
let $logical6440:bool=false;
let $logical6441:bool=false;
let $logical6442:bool=false;
let $logical6445:bool=false;
let $logical6448:bool=false;
let $logical6469:bool=false;
let $logical6472:bool=false;
let $logical6533:bool=false;
let $logical6534:bool=false;
let $nullish6546:f64=NaN;
let $logical6550:bool=false;
let $logical6551:bool=false;
let $logical6552:bool=false;
let $nullish6555:Array<f64>=changetype<Array<f64>>(0);
let $nullish6557:Array<f64>=changetype<Array<f64>>(0);
let $nullish6564:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_list_1253:Array<Record3337>=changetype<Array<Record3337>>(0);
let scene_SP_1251:Array<f64>=changetype<Array<f64>>(0);
let scene_left_1249:f64=NaN;
let scene_bob_1234:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_fr_1232:f64=NaN;
let scene_V_1230:f64=NaN;
let scene_D_1228:f64=NaN;
let scene_F_1218:Array<f64>=changetype<Array<f64>>(0);
let scene_t_1215:f64=NaN;
let scene_p_1214:Writer=changetype<Writer>(0);
let scene_dia_1178:Array<f64>=changetype<Array<f64>>(0);
let scene_fr_1176:f64=NaN;
let scene_wob_1175:f64=NaN;
let scene_J_1174:f64=NaN;
let scene_y0_1173:f64=NaN;
let scene_x0_1172:f64=NaN;
let scene_F_1171:Array<f64>=changetype<Array<f64>>(0);
let scene_set_1121:((a0:f64,a1:f64,a2:string)=>void)=changetype<((a0:f64,a1:f64,a2:string)=>void)>(0);
let shared_g_1068:Array<Array<string>|null>=changetype<Array<Array<string>|null>>(0);
let shared_h_1065:f64=NaN;
let shared_w_1064:f64=NaN;
let shared_y0_1063:f64=NaN;
let shared_x0_1062:f64=NaN;
let shared_n_955:f64=NaN;
let shared_B_953:Float32Array=changetype<Float32Array>(0);
let shared_F_931:Float32Array=changetype<Float32Array>(0);
let shared_L_929:Float32Array=changetype<Float32Array>(0);
let shared_D_927:Float32Array=changetype<Float32Array>(0);
let shared_H_925:f64=NaN;
let shared_W_923:f64=NaN;
let shared_Y0_915:f64=NaN;
let shared_X0_913:f64=NaN;
let shared_lit_911:f64=NaN;
let shared_clip_909:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_max_907:f64=NaN;
let shared_dens_905:f64=NaN;
let shared_WR_903:Array<f64>=changetype<Array<f64>>(0);
let shared_R_902:Array<f64>=changetype<Array<f64>>(0);
let shared_p_900:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical6340=(numbers_t_415 <= f64(numbers_t0_416)),$logical6340?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6341((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object6342()):Array<Array<f64>|null>{const $bind6343:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind6343.v_jag)?0.22:$bind6343.v_jag);let shape_depth_485:f64=(isNaN($bind6343.v_depth)?5.0:$bind6343.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get6344(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind6346:Array<f64>|null=$get6345(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind6346![0];let shape_ay_498:f64=$bind6346![1];const $bind6348:Array<f64>|null=$get6347(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind6348![0];let shape_by_503:f64=$bind6348![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push6352(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical6349=shape_L_509,truth($logical6349)?$logical6349:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical6350=shape_L_509,truth($logical6350)?$logical6350:1.0)))))) * f64(shape_off_511))))],$get6351(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object6353()):Array<Array<Array<f64>|null>>{const $bind6354:Record514=$arg2;let shape_count_521:f64=(isNaN($bind6354.v_count)?3.0:$bind6354.v_count);let shape_len_523:f64=(isNaN($bind6354.v_len)?20.0:$bind6354.v_len);let shape_jag_525:f64=(isNaN($bind6354.v_jag)?0.3:$bind6354.v_jag);let shape_spread_527:f64=(isNaN($bind6354.v_spread)?0.9:$bind6354.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind6356:Array<f64>|null=$get6355(shape_path_519,shape_i_533);let shape_x_536:f64=$bind6356![0];let shape_y_538:f64=$bind6356![1];const $bind6358:Array<f64>|null=$get6357(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind6358![0];let shape_py_543:f64=$bind6358![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object6359(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from6364(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array6366((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get6367(support_R_707,(f64(support_n_709) - f64(2.0))):$get6368(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical6369=(support_r_739 <= f64(0.0)),$logical6369?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array6370((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get6371(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get6372(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get6373(support_R_750,(f64(support_n_752) - f64(3.0))):$get6374(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2795=$object6375()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array6376((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish6377=support_opts_786.v_a,(isNaN($nullish6377)?1.0:$nullish6377));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish6378=support_opts_786.v_glint,(isNaN($nullish6378)?-(1.0):$nullish6378));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical6382=($logical6380=($logical6379=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical6379?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical6380?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical6382?true:(($logical6381=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical6381?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get6383(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical6384=(support_glint_805 >= f64(0.0)),$logical6384?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get6385(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical6387=($logical6386=(support_u_816 >= f64(0.0)),$logical6386?(support_u_816 <= f64(1.0)):false),$logical6387?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_beat_F_836(shared_t_856:f64=NaN,shared_period_857:f64=NaN,shared_n_858:f64=NaN,shared_seed_859:f64=NaN,shared_life_860:((a0:Rng)=>f64)=changetype<((a0:Rng)=>f64)>(0),shared_fn_861:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)=changetype<((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)>(0)):void{{let shared_i_863:f64=0.0;for(;(shared_i_863 < f64(shared_n_858));shared_i_863++){let shared_L_865:f64=shared_life_860(rng(shared_seed_859,shared_i_863,911.0));
{let shared_age_867:f64=wrap((f64((f64(shared_t_856) - f64((f64(((f64(shared_i_863) * f64(shared_period_857)))) / f64(shared_n_858))))) + f64(1e-7)),shared_period_857);for(;(shared_age_867 < f64(shared_L_865));(shared_age_867 += shared_period_857))shared_fn_861(shared_age_867,shared_L_865,rng(shared_seed_859,shared_i_863),shared_i_863);}}}}
function shared_wake_838(shared_x_879:f64=NaN,shared_y_880:f64=NaN,shared_vx_881:f64=NaN,shared_vy_882:f64=NaN,shared_age_883:f64=NaN,shared_V_884:f64=NaN,shared_k_885:f64=NaN,shared_g_886:f64=0.0):Array<f64>{let shared_e_888:f64=exp((f64(-(shared_k_885)) * f64(shared_age_883)));let shared_f_890:f64=(f64(((f64(1.0) - f64(shared_e_888)))) / f64(shared_k_885));let shared_vt_892:f64=(f64(shared_g_886) / f64(shared_k_885));
return [(f64((f64(shared_x_879) + f64((f64(shared_vx_881) * f64(shared_f_890))))) - f64((f64(shared_V_884) * f64(shared_age_883)))),(f64((f64(shared_y_880) + f64((f64(shared_vt_892) * f64(shared_age_883))))) + f64((f64(((f64(shared_vy_882) - f64(shared_vt_892)))) * f64(shared_f_890)))),(f64((f64(shared_vx_881) * f64(shared_e_888))) - f64(shared_V_884)),(f64(shared_vt_892) + f64((f64(((f64(shared_vy_882) - f64(shared_vt_892)))) * f64(shared_e_888))))];
return changetype<Array<f64>>(0);}
function shared_cloud_840($arg0:Writer=changetype<Writer>(0),shared_list_901:Array<Record3337>=changetype<Array<Record3337>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:Array<f64>=changetype<Array<f64>>(0),$arg4:Record896=$object6388()):void{shared_p_900=$arg0;shared_R_902=$arg2;shared_WR_903=$arg3;const $bind6389:Record896=$arg4;shared_dens_905=(isNaN($bind6389.v_dens)?1.5:$bind6389.v_dens);shared_max_907=(isNaN($bind6389.v_max)?0.86:$bind6389.v_max);shared_clip_909=$bind6389.v_clip;shared_lit_911=(isNaN($bind6389.v_lit)?1.0:$bind6389.v_lit);if(!(truth(shared_list_901.length)))return;
shared_X0_913=Infinity;shared_Y0_915=Infinity;let shared_X1_917:f64=-(Infinity);let shared_Y1_919:f64=-(Infinity);
{const $items6390=shared_list_901;for(let $i6391:i32=0;$i6391<$items6390.length;$i6391++){let shared_q_921:Record3337=$items6390[$i6391];{(shared_X0_913 = Math.min(shared_X0_913,Math.floor((f64(shared_q_921.v_x) - f64(shared_q_921.v_r)))));
(shared_X1_917 = Math.max(shared_X1_917,Math.ceil((f64(shared_q_921.v_x) + f64(shared_q_921.v_r)))));
(shared_Y0_915 = Math.min(shared_Y0_915,Math.floor((f64(shared_q_921.v_y) - f64(shared_q_921.v_r)))));
(shared_Y1_919 = Math.max(shared_Y1_919,Math.ceil((f64(shared_q_921.v_y) + f64(shared_q_921.v_r)))));}}}
shared_W_923=(f64((f64(shared_X1_917) - f64(shared_X0_913))) + f64(3.0));shared_H_925=(f64((f64(shared_Y1_919) - f64(shared_Y0_915))) + f64(3.0));shared_D_927=new Float32Array(i32((f64(shared_W_923) * f64(shared_H_925))));shared_L_929=new Float32Array(i32((f64(shared_W_923) * f64(shared_H_925))));shared_F_931=new Float32Array(i32((f64(shared_W_923) * f64(shared_H_925))));
(shared_X0_913-- , shared_Y0_915--);
{const $items6392=shared_list_901;for(let $i6393:i32=0;$i6393<$items6392.length;$i6393++){let shared_q_933:Record3337=$items6392[$i6393];{let shared_r_935:f64=shared_q_933.v_r;let shared_r2_937:f64=(f64(shared_r_935) * f64(shared_r_935));
{let shared_y_939:f64=Math.floor((f64(shared_q_933.v_y) - f64(shared_r_935)));for(;(shared_y_939 <= f64(Math.ceil((f64(shared_q_933.v_y) + f64(shared_r_935)))));shared_y_939++){let shared_dy_941:f64=(f64((f64(shared_y_939) + f64(0.5))) - f64(shared_q_933.v_y));
{let shared_x_943:f64=Math.floor((f64(shared_q_933.v_x) - f64(shared_r_935)));for(;(shared_x_943 <= f64(Math.ceil((f64(shared_q_933.v_x) + f64(shared_r_935)))));shared_x_943++){let shared_dx_945:f64=(f64((f64(shared_x_943) + f64(0.5))) - f64(shared_q_933.v_x));let shared_d2_947:f64=(f64(((f64((f64(shared_dx_945) * f64(shared_dx_945))) + f64((f64(shared_dy_941) * f64(shared_dy_941)))))) / f64(shared_r2_937));
if((shared_d2_947 >= f64(1.0)))continue;
let shared_k_949:f64=(f64(Math.sqrt((f64(1.0) - f64(shared_d2_947)))) * f64(shared_q_933.v_a));let shared_i_951:f64=(f64((f64(((f64(shared_y_939) - f64(shared_Y0_915)))) * f64(shared_W_923))) + f64(((f64(shared_x_943) - f64(shared_X0_913)))));
$store6394(shared_D_927,shared_i_951,shared_k_949);
$store6395(shared_L_929,shared_i_951,(f64(shared_k_949) * f64(shared_q_933.v_b)));
$store6396(shared_F_931,shared_i_951,(f64((f64(shared_k_949) * f64(shared_q_933.v_w))) * f64(((f64(0.5) + f64((f64(0.5) * f64(clamp((f64(0.5) + f64((f64(shared_dx_945) / f64(shared_r_935)))))))))))));}}}}}}}
shared_B_953=shared_blur_842(shared_blur_842(shared_D_927,shared_W_923,shared_H_925,1.0,2.0),shared_W_923,shared_H_925,shared_W_923,2.0);shared_n_955=shared_R_902.length;
shared_p_900.each((f64(shared_X0_913) + f64(1.0)),(f64(shared_Y0_915) + f64(1.0)),(f64(shared_X1_917) + f64(1.0)),(f64(shared_Y1_919) + f64(1.0)),shared_fn962);}
function shared_fn962(shared_lx_963:f64=NaN,shared_ly_964:f64=NaN,shared_sx_965:f64=NaN,shared_sy_966:f64=NaN):void{let shared_cx_968:f64=(f64(Math.floor(shared_lx_963)) - f64(shared_X0_913));let shared_cy_970:f64=(f64(Math.floor(shared_ly_964)) - f64(shared_Y0_915));
if(($logical6399=($logical6398=($logical6397=(shared_cx_968 < f64(1.0)),$logical6397?true:(shared_cy_970 < f64(1.0))),$logical6398?true:(shared_cx_968 >= f64((f64(shared_W_923) - f64(1.0))))),$logical6399?true:(shared_cy_970 >= f64((f64(shared_H_925) - f64(1.0))))))return;
let shared_i_972:f64=(f64((f64(shared_cy_970) * f64(shared_W_923))) + f64(shared_cx_968));let shared_d_974:f64=$get6400(shared_D_927,shared_i_972);
if(($logical6402=(shared_d_974 < f64(0.05)),$logical6402?true:(($logical6401=shared_clip_909,(changetype<usize>($logical6401)!=0)?!(truth(shared_clip_909(shared_lx_963,shared_ly_964))):false))))return;
let shared_a_976:f64=Math.min(shared_max_907,(f64(Math.ceil((f64(((f64(1.0) - f64(exp((f64(-(shared_d_974)) * f64(shared_dens_905))))))) * f64(6.0)))) / f64(6.0)));
if((shared_a_976 < f64(0.15)))return;
let shared_gy_978:f64=(f64($get6403(shared_B_953,(f64(shared_i_972) + f64(shared_W_923)))) - f64($get6404(shared_B_953,(f64(shared_i_972) - f64(shared_W_923)))));let shared_gx_980:f64=(f64($get6405(shared_B_953,(f64(shared_i_972) + f64(1.0)))) - f64($get6406(shared_B_953,(f64(shared_i_972) - f64(1.0)))));let shared_up_982:f64=clamp((f64(0.5) + f64((f64((f64(Math.atan((f64(((f64((f64(shared_gy_978) * f64(0.9))) + f64((f64(shared_gx_980) * f64(0.35)))))) / f64(((f64((f64($get6407(shared_B_953,shared_i_972)) * f64(0.16))) + f64(0.03))))))) * f64(0.42))) * f64(shared_lit_911)))));
let shared_w_984:f64=(f64($get6408(shared_F_931,shared_i_972)) / f64(shared_d_974));let shared_j_986:f64=clamp(round((f64((f64((f64((f64(((f64($get6409(shared_L_929,shared_i_972)) / f64(shared_d_974)))) * f64(((f64(0.3) + f64((f64(0.7) * f64(shared_up_982)))))))) * f64(((f64(shared_n_955) - f64(1.0)))))) + f64(0.25))) + f64((f64(shared_w_984) * f64(1.5))))),0.0,(f64(shared_n_955) - f64(1.0)));
shared_p_900.blendPx(shared_sx_965,shared_sy_966,((shared_w_984 > f64(0.03))?mix($get6410(shared_R_902,shared_j_986),$get6411(shared_WR_903,shared_j_986),Math.min(0.9,(f64(Math.ceil((f64(shared_w_984) * f64(10.0)))) / f64(10.0)))):$get6412(shared_R_902,shared_j_986)),shared_a_976);}
function shared_blur_842(shared_src_995:Float32Array=changetype<Float32Array>(0),shared_w_996:f64=NaN,shared_h_997:f64=NaN,shared_step_998:f64=NaN,shared_r_999:f64=NaN):Float32Array{let shared_out_1001:Float32Array=new Float32Array(i32(shared_src_995.length));let shared_n_1003:f64=((shared_step_998 == 1.0)?shared_w_996:shared_h_997);let shared_lines_1005:f64=((shared_step_998 == 1.0)?shared_h_997:shared_w_996);let shared_k_1007:f64=(f64(1.0) / f64(((f64((f64(2.0) * f64(shared_r_999))) + f64(1.0)))));
{let shared_l_1009:f64=0.0;for(;(shared_l_1009 < f64(shared_lines_1005));shared_l_1009++){let shared_base_1011:f64=((shared_step_998 == 1.0)?(f64(shared_l_1009) * f64(shared_w_996)):shared_l_1009);
let shared_acc_1013:f64=0.0;
{let shared_j_1015:f64=-(shared_r_999);for(;(shared_j_1015 <= f64(shared_r_999));shared_j_1015++)(shared_acc_1013 += (($logical6413=(shared_j_1015 >= f64(0.0)),$logical6413?(shared_j_1015 < f64(shared_n_1003)):false)?$get6414(shared_src_995,(f64(shared_base_1011) + f64((f64(shared_j_1015) * f64(shared_step_998))))):0.0));}
{let shared_j_1017:f64=0.0;for(;(shared_j_1017 < f64(shared_n_1003));shared_j_1017++){$store6415(shared_out_1001,(f64(shared_base_1011) + f64((f64(shared_j_1017) * f64(shared_step_998)))),(f64(shared_acc_1013) * f64(shared_k_1007)));
let shared_a_1019:f64=(f64(shared_j_1017) - f64(shared_r_999));let shared_b_1021:f64=(f64((f64(shared_j_1017) + f64(shared_r_999))) + f64(1.0));
if((shared_a_1019 >= f64(0.0)))(shared_acc_1013 -= $get6416(shared_src_995,(f64(shared_base_1011) + f64((f64(shared_a_1019) * f64(shared_step_998))))));
if((shared_b_1021 < f64(shared_n_1003)))(shared_acc_1013 += $get6417(shared_src_995,(f64(shared_base_1011) + f64((f64(shared_b_1021) * f64(shared_step_998))))));}}}}
return shared_out_1001;
return changetype<Float32Array>(0);}
function shared_spark_844(shared_p_1034:Writer=changetype<Writer>(0),shared_x_1035:f64=NaN,shared_y_1036:f64=NaN,shared_vx_1037:f64=NaN,shared_vy_1038:f64=NaN,shared_k_1039:f64=NaN,shared_S_1040:Array<f64>=changetype<Array<f64>>(0),shared_glow_1041:f64=0.45,shared_stretch_1042:f64=0.022,shared_max_1043:f64=9.0):void{let shared_sp_1045:f64=($logical6418=hypot(shared_vx_1037,shared_vy_1038),truth($logical6418)?$logical6418:1.0);let shared_ux_1047:f64=(f64(shared_vx_1037) / f64(shared_sp_1045));let shared_uy_1049:f64=(f64(shared_vy_1038) / f64(shared_sp_1045));let shared_len_1051:f64=Math.min(shared_max_1043,(f64(1.0) + f64((f64(shared_sp_1045) * f64(shared_stretch_1042)))));
let shared_head_1053:f64=((shared_k_1039 > f64(0.6))?$get6419(shared_S_1040,0.0):((shared_k_1039 > f64(0.3))?$get6420(shared_S_1040,1.0):$get6421(shared_S_1040,2.0)));
shared_p_1034.line((f64(shared_x_1035) - f64((f64(shared_ux_1047) * f64(shared_len_1051)))),(f64(shared_y_1036) - f64((f64(shared_uy_1049) * f64(shared_len_1051)))),(f64(shared_x_1035) - f64((f64((f64(shared_ux_1047) * f64(shared_len_1051))) * f64(0.4)))),(f64(shared_y_1036) - f64((f64((f64(shared_uy_1049) * f64(shared_len_1051))) * f64(0.4)))),((shared_k_1039 > f64(0.5))?shared_head_1053:$get6422(shared_S_1040,3.0)));
shared_p_1034.line((f64(shared_x_1035) - f64((f64((f64(shared_ux_1047) * f64(shared_len_1051))) * f64(0.45)))),(f64(shared_y_1036) - f64((f64((f64(shared_uy_1049) * f64(shared_len_1051))) * f64(0.45)))),shared_x_1035,shared_y_1036,shared_head_1053);
shared_p_1034.glow(shared_x_1035,shared_y_1036,3.0,shared_head_1053,(f64(shared_glow_1041) * f64(shared_k_1039)));}
function shared_pixelShape_846($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,shared_build_1066:((a0:((a0:f64,a1:f64,a2:string)=>void))=>void)=changetype<((a0:((a0:f64,a1:f64,a2:string)=>void))=>void)>(0)):Record4248{shared_x0_1062=$arg0;shared_y0_1063=$arg1;shared_w_1064=$arg2;shared_h_1065=$arg3;shared_g_1068=$from6425(shared_h_1065,shared_fn1071);
let shared_set_1073:((a0:f64,a1:f64,a2:string)=>void)=shared_fn1079;
shared_build_1066(shared_set_1073);
let shared_solid_1088:((a0:f64,a1:f64)=>bool)=shared_fn1093;
{let shared_j_1097:f64=0.0;for(;(shared_j_1097 < f64(shared_h_1065));shared_j_1097++){let shared_i_1099:f64=0.0;for(;(shared_i_1099 < f64(shared_w_1064));shared_i_1099++)if(($logical6431=($get6426($get6427(shared_g_1068,shared_j_1097),shared_i_1099) == "."),$logical6431?(($logical6430=($logical6429=($logical6428=shared_solid_1088((f64(shared_i_1099) - f64(1.0)),shared_j_1097),$logical6428?true:shared_solid_1088((f64(shared_i_1099) + f64(1.0)),shared_j_1097)),$logical6429?true:shared_solid_1088(shared_i_1099,(f64(shared_j_1097) - f64(1.0)))),$logical6430?true:shared_solid_1088(shared_i_1099,(f64(shared_j_1097) + f64(1.0))))):false))($get6432(shared_g_1068,shared_j_1097)![i32(shared_i_1099)] = "o");}}
return $object6433($array6434((shared_g_1068)!,shared_fn1103),shared_x0_1062,shared_y0_1063);
return changetype<Record4248>(0);}
function shared_fn1071():Array<string>|null{return new Array<string>(i32(shared_w_1064))!.fill(".");
return changetype<Array<string>>(0);}
function shared_fn1079(shared_px_1080:f64=NaN,shared_py_1081:f64=NaN,shared_ch_1082:string=""):void{let shared_i_1084:f64=(f64(shared_px_1080) - f64(shared_x0_1062));let shared_j_1086:f64=(f64(shared_py_1081) - f64(shared_y0_1063));
if(($logical6438=($logical6437=($logical6436=(shared_i_1084 >= f64(0.0)),$logical6436?(shared_j_1086 >= f64(0.0)):false),$logical6437?(shared_i_1084 < f64(shared_w_1064)):false),$logical6438?(shared_j_1086 < f64(shared_h_1065)):false))($get6439(shared_g_1068,shared_j_1086)![i32(shared_i_1084)] = shared_ch_1082);}
function shared_fn1093(shared_i_1094:f64=NaN,shared_j_1095:f64=NaN):bool{return ($logical6448=($logical6445=($logical6442=($logical6441=($logical6440=(shared_i_1094 >= f64(0.0)),$logical6440?(shared_j_1095 >= f64(0.0)):false),$logical6441?(shared_i_1094 < f64(shared_w_1064)):false),$logical6442?(shared_j_1095 < f64(shared_h_1065)):false),$logical6445?($get6443($get6444(shared_g_1068,shared_j_1095),shared_i_1094) != "."):false),$logical6448?($get6446($get6447(shared_g_1068,shared_j_1095),shared_i_1094) != "o"):false);
return false;}
function shared_fn1103(shared_r_1104:Array<string>|null=changetype<Array<string>>(0),$arg1:f64=NaN,$arg2:Array<Array<string>|null>=changetype<Array<Array<string>|null>>(0)):string{return shared_r_1104!.join("");
return "";}
function scene_fn1120($arg0:((a0:f64,a1:f64,a2:string)=>void)=changetype<((a0:f64,a1:f64,a2:string)=>void)>(0)):void{scene_set_1121=$arg0;let scene_body_1123:Record4294=$object6450("4","6","5","4","3","2","1");
let scene_seam_1125:Record4313=$object6451("3","4","4","3","2","1","1");
let scene_paint_1127:Record4332=$object6452("d","e","e","d","c","b","a");
{let scene_y_1129:f64=-(3.0);for(;(scene_y_1129 <= f64(3.0));scene_y_1129++){let scene_x_1131:f64=-(11.0);for(;(scene_x_1131 <= f64(5.0));scene_x_1131++)scene_set_1121(scene_x_1131,scene_y_1129,$key6453(scene_body_1123,jsString(scene_y_1129)));}}
{let scene_y_1133:f64=-(3.0);for(;(scene_y_1133 <= f64(3.0));scene_y_1133++)((scene_set_1121(-(3.0),scene_y_1133,$key6454(scene_seam_1125,jsString(scene_y_1133))) , scene_set_1121(-(9.0),scene_y_1133,$key6455(scene_paint_1127,jsString(scene_y_1133)))) , scene_set_1121(-(8.0),scene_y_1133,$key6456(scene_paint_1127,jsString(scene_y_1133))));}
let scene_nose_1135:Record4417=$object6457(3.0,3.0,2.0,2.0,1.0,1.0,0.0,0.0);
{const $items6458=$entries6461(scene_nose_1135);for(let $i6459:i32=0;$i6459<$items6458.length;$i6459++){const $bind6460:Record4438=$items6458[$i6459];let scene_xs_1138:string=$bind6460.v0;let scene_h_1140:f64=$bind6460.v1;{let scene_y_1142:f64=-(scene_h_1140);for(;(scene_y_1142 <= f64(scene_h_1140));scene_y_1142++)scene_set_1121(parseNumber(scene_xs_1138),scene_y_1142,$key6462(scene_paint_1127,jsString(scene_y_1142)));}}}
(((scene_set_1121(7.0,-(2.0),"w") , scene_set_1121(8.0,-(2.0),"w")) , scene_set_1121(9.0,-(1.0),"e")) , scene_set_1121(13.0,0.0,"e"));
$array6463(([[-(13.0),-(8.0)],[-(13.0),-(9.0)],[-(13.0),-(10.0)],[-(13.0),-(11.0)]])!,scene_fn1147);
{let scene_y_1156:f64=-(2.0);for(;(scene_y_1156 <= f64(2.0));scene_y_1156++)scene_set_1121(-(12.0),scene_y_1156,((scene_y_1156 < f64(0.0))?"3":"2"));}
{let scene_y_1158:f64=-(3.0);for(;(scene_y_1158 <= f64(3.0));scene_y_1158++)scene_set_1121(-(13.0),scene_y_1158,((scene_y_1158 < f64(-(1.0)))?"2":"1"));}
(scene_set_1121(-(14.0),-(3.0),"h") , scene_set_1121(-(14.0),3.0,"h"));
{let scene_y_1160:f64=-(2.0);for(;(scene_y_1160 <= f64(2.0));scene_y_1160++)scene_set_1121(-(14.0),scene_y_1160,((Math.abs(scene_y_1160) < f64(2.0))?"x":"h"));}}
function scene_fn1147($arg0:Array<f64>=changetype<Array<f64>>(0),scene_i_1152:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):void{const $bind6464:Array<f64>=$arg0;let scene_a_1149:f64=$bind6464[0];let scene_b_1151:f64=$bind6464[1];{let scene_x_1154:f64=scene_a_1149;for(;(scene_x_1154 <= f64(scene_b_1151));scene_x_1154++)(scene_set_1121(scene_x_1154,(f64(-(4.0)) - f64(scene_i_1152)),((scene_x_1154 == scene_b_1151)?"5":((scene_i_1152 > f64(1.0))?"4":"3"))) , scene_set_1121(scene_x_1154,(f64(4.0) + f64(scene_i_1152)),((scene_x_1154 == scene_b_1151)?"3":((scene_i_1152 > f64(1.0))?"1":"2"))));}}
function scene_jet_1106(scene_p_1170:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,$arg6:f64=NaN):void{scene_F_1171=$arg1;scene_x0_1172=$arg2;scene_y0_1173=$arg3;scene_J_1174=$arg4;scene_wob_1175=$arg5;scene_fr_1176=$arg6;scene_dia_1178=$array6465(([0.0,1.0,2.0,3.0])!,scene_fn1182);
scene_p_1170.shade((f64((f64(scene_x0_1172) - f64(scene_J_1174))) - f64(2.0)),(f64(scene_y0_1173) - f64(6.0)),scene_x0_1172,(f64(scene_y0_1173) + f64(6.0)),scene_fn1188);}
function scene_fn1182(scene_i_1183:f64=NaN,$arg1:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return (f64((f64(3.6) + f64((f64(scene_i_1183) * f64(4.3))))) + f64((f64(((f64(rand(scene_fr_1176,scene_i_1183,41.0)) - f64(0.5)))) * f64(0.7))));
return NaN;}
function scene_fn1188(scene_x_1189:f64=NaN,scene_y_1190:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let scene_u_1192:f64=(f64(scene_x0_1172) - f64(scene_x_1189));
if((scene_u_1192 < f64(0.0)))return NaN;
let scene_q_1194:f64=(f64(scene_u_1192) / f64(scene_J_1174));
if((scene_q_1194 > f64(1.05)))return NaN;
let scene_ady_1196:f64=Math.abs((f64(scene_y_1190) - f64(scene_y0_1173)));let scene_qq_1198:f64=Math.min(scene_q_1194,1.0);let scene_w_1200:f64=(f64((f64(((f64(2.6) + f64((f64(2.4) * f64(pow(scene_qq_1198,0.7))))))) * f64(((f64(1.0) - f64((f64(scene_qq_1198) * f64(scene_qq_1198)))))))) * f64(scene_wob_1175));
let scene_m_1202:f64=(f64((f64(scene_w_1200) - f64(scene_ady_1196))) + f64((f64((f64(((f64(rand((f64((f64(Math.floor(scene_x_1189)) * f64(7.0))) + f64((f64(Math.floor(scene_y_1190)) * f64(131.0)))),scene_fr_1176)) - f64(0.5)))) * f64(0.9))) * f64(Math.min(1.0,(f64(0.25) + f64((f64(scene_q_1194) * f64(2.0)))))))));
if((scene_m_1202 < f64(-(0.5))))return NaN;
if((scene_m_1202 < f64(0.5)))return $get6466(scene_F_1171,((scene_q_1194 < f64(0.45))?3.0:2.0));
{let scene_i_1204:f64=0.0;for(;(scene_i_1204 < f64(scene_dia_1178.length));scene_i_1204++){if(($get6467(scene_dia_1178,scene_i_1204) > f64((f64(scene_J_1174) * f64(0.72)))))break;
let scene_d_1206:f64=(f64((f64(Math.abs((f64(scene_u_1192) - f64($get6468(scene_dia_1178,scene_i_1204))))) / f64(((f64(1.9) - f64((f64(scene_i_1204) * f64(0.15)))))))) + f64((f64(scene_ady_1196) / f64(((f64(1.7) - f64((f64(scene_i_1204) * f64(0.25)))))))));
if((scene_d_1206 < f64(1.0)))return (($logical6469=(scene_d_1206 < f64(0.55)),$logical6469?(scene_i_1204 < f64(3.0)):false)?$get6470(scene_F_1171,8.0):$get6471(scene_F_1171,7.0));}}
if(($logical6472=(scene_u_1192 < f64(1.6)),$logical6472?(scene_ady_1196 < f64(1.6)):false))return $get6473(scene_F_1171,8.0);
let scene_lvl_1208:f64=(f64(((f64(1.0) - f64((f64(scene_ady_1196) / f64(Math.max(0.6,scene_w_1200))))))) * f64(((f64(1.0) - f64(pow(scene_qq_1198,1.5))))));
return ((scene_lvl_1208 > f64(0.62))?(((scene_u_1192 < f64(3.0))?$get6474(scene_F_1171,7.0):$get6475(scene_F_1171,5.0))):((scene_lvl_1208 > f64(0.38))?$get6476(scene_F_1171,5.0):((scene_lvl_1208 > f64(0.16))?$get6477(scene_F_1171,4.0):$get6478(scene_F_1171,3.0))));
return NaN;}
function scene_draw_1108($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,scene_o_1216:Record1377=changetype<Record1377>(0)):void{scene_p_1214=$arg0;scene_t_1215=$arg1;scene_F_1218=fit(scene_o_1216.v_palette,9.0);let scene_M_1220:Array<f64>=fit(scene_o_1216.v_metal,7.0);let scene_A_1222:Array<f64>=fit(scene_o_1216.v_paint,5.0);let scene_SM_1224:Array<f64>=fit(scene_o_1216.v_smoke,7.0);let scene_S_1226:f64=scene_o_1216.v_seed;scene_D_1228=1.2;
scene_V_1230=scene_o_1216.v_speed;scene_fr_1232=Math.floor((f64((f64(scene_t_1215) * f64(30.0))) + f64(0.000001)));
scene_bob_1234=scene_fn1238;let scene_by_1241:f64=scene_bob_1234(scene_t_1215);
let scene_J_1243:f64=(f64(scene_J0_1114) * f64(((f64(0.84) + f64((f64(0.32) * f64(rand(scene_fr_1232,scene_S_1226,1.0))))))));let scene_wob_1245:f64=(f64(0.92) + f64((f64(0.16) * f64(rand(scene_fr_1232,scene_S_1226,2.0)))));let scene_fl_1247:f64=(f64(scene_J_1243) / f64(scene_J0_1114));
scene_left_1249=(f64(-($get6479([252.0,42.0],0.0))) + f64(2.0));scene_SP_1251=[$get6480(scene_F_1218,7.0),$get6481(scene_F_1218,6.0),$get6482(scene_F_1218,4.0),$get6483(scene_F_1218,3.0)];
scene_list_1253=[];
shared_beat_F_836(scene_t_1215,scene_D_1228,66.0,(f64(scene_S_1226) + f64(1.0)),scene_fn1257,scene_fn1264);
shared_cloud_840(scene_p_1214,scene_list_1253,scene_SM_1224,[mix($get6484(scene_F_1218,0.0),$get6485(scene_SM_1224,0.0),0.5),mix($get6486(scene_F_1218,1.0),$get6487(scene_SM_1224,1.0),0.45),mix($get6488(scene_F_1218,2.0),$get6489(scene_SM_1224,2.0),0.35),$get6490(scene_F_1218,3.0),$get6491(scene_F_1218,4.0),$get6492(scene_F_1218,6.0),$get6493(scene_F_1218,7.0)],$object6494(1.3,1.5));
scene_p_1214.glow((f64((f64(scene_NOZZLE_1112) - f64(scene_J0_1114))) - f64(6.0)),scene_by_1241,26.0,$get6495(scene_F_1218,4.0),(f64(0.24) * f64(scene_fl_1247)));
shared_beat_F_836(scene_t_1215,scene_D_1228,9.0,(f64(scene_S_1226) + f64(4.0)),scene_fn1286,scene_fn1293);
shared_beat_F_836(scene_t_1215,scene_D_1228,30.0,(f64(scene_S_1226) + f64(3.0)),scene_fn1309,scene_fn1316);
shared_beat_F_836(scene_t_1215,scene_D_1228,30.0,(f64(scene_S_1226) + f64(2.0)),scene_fn1334,scene_fn1341);
shared_beat_F_836(scene_t_1215,scene_D_1228,8.0,(f64(scene_S_1226) + f64(6.0)),scene_fn1357,scene_fn1364);
scene_jet_1106(scene_p_1214,scene_F_1218,scene_NOZZLE_1112,(f64(scene_by_1241) + f64(0.5)),scene_J_1243,scene_wob_1245,(f64(scene_fr_1232) + f64((f64(scene_S_1226) * f64(31.0)))));
$sprite6510(scene_p_1214,scene_SHIP_1116.v_rows,$object6511(scene_OUTLINE_1110,$get6512(scene_M_1220,1.0),$get6513(scene_M_1220,2.0),$get6514(scene_M_1220,3.0),$get6515(scene_M_1220,4.0),$get6516(scene_M_1220,5.0),$get6517(scene_M_1220,6.0),$get6518(scene_A_1222,0.0),$get6519(scene_A_1222,1.0),$get6520(scene_A_1222,2.0),$get6521(scene_A_1222,3.0),$get6522(scene_A_1222,4.0),WHITE,$get6523(scene_F_1218,5.0),$get6524(scene_F_1218,8.0)),scene_SHIP_1116.v_x0,(f64(scene_SHIP_1116.v_y0) + f64(scene_by_1241)));
scene_p_1214.glow((f64(scene_NOZZLE_1112) - f64(10.0)),scene_by_1241,60.0,$get6525(scene_F_1218,4.0),(f64(0.28) * f64(scene_fl_1247)));
scene_p_1214.glowLine((f64(scene_NOZZLE_1112) - f64(3.0)),(f64(scene_by_1241) + f64(0.5)),(f64(scene_NOZZLE_1112) - f64((f64(scene_J_1243) * f64(0.9)))),(f64(scene_by_1241) + f64(0.5)),11.0,$get6526(scene_F_1218,4.0),0.2);
scene_p_1214.glow((f64(scene_NOZZLE_1112) - f64(1.0)),(f64(scene_by_1241) + f64(0.5)),8.0,$get6527(scene_F_1218,7.0),0.45);
scene_p_1214.glow((f64(scene_NOZZLE_1112) + f64(3.0)),(f64(scene_by_1241) + f64(5.0)),12.0,$get6528(scene_F_1218,4.0),(f64(0.22) * f64(scene_fl_1247)));}
function scene_fn1238(scene_tt_1239:f64=NaN):f64{return round((f64(sin((f64(((f64(scene_tt_1239) / f64(scene_D_1228)))) * f64(TAU)))) * f64(0.62)));
return NaN;}
function scene_fn1257(scene_r_1258:Rng=changetype<Rng>(0)):f64{return scene_r_1258.range(1.1,1.45);
return NaN;}
function scene_fn1264(scene_age_1265:f64=NaN,scene_life_1266:f64=NaN,scene_r_1267:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{const $bind6529:Array<f64>=shared_wake_838((f64(scene_NOZZLE_1112) - f64((f64(scene_J0_1114) * f64(scene_r_1267.range(0.62,0.8))))),(f64(scene_bob_1234((f64(scene_t_1215) - f64(scene_age_1265)))) + f64(scene_r_1267.range(-(1.0),1.0))),-(scene_r_1267.range(75.0,105.0)),scene_r_1267.range(-(20.0),20.0),scene_age_1265,scene_V_1230,3.0,0.0);let scene_x_1270:f64=$bind6529[0];let scene_y_1272:f64=$bind6529[1];
let scene_k_1274:f64=(f64(scene_age_1265) / f64(scene_life_1266));let scene_rise_1276:f64=(f64((f64((f64(0.5) * f64(scene_r_1267.range(6.0,16.0)))) * f64(scene_age_1265))) * f64(scene_age_1265));let scene_sway_1278:f64=(f64((f64(sin((f64((f64(scene_age_1265) * f64(2.3))) + f64(scene_r_1267.range(0.0,TAU))))) * f64(scene_age_1265))) * f64(2.0));
let scene_rad_1280:f64=(f64(scene_r_1267.range(2.2,3.0)) + f64((f64(((f64(((scene_r_1267.chance(0.25)?scene_r_1267.range(14.0,19.0):scene_r_1267.range(8.0,13.0)))) - f64(2.6)))) * f64(((f64(1.0) - f64(exp((f64(-(2.2)) * f64(scene_age_1265))))))))));
if(((f64(scene_x_1270) - f64(scene_rad_1280)) < f64((f64(scene_left_1249) + f64(1.0)))))return;
let scene_a_1282:f64=(f64((f64((f64(Math.min(1.0,(f64(scene_age_1265) * f64(16.0)))) * f64(pow((f64(1.0) - f64(scene_k_1274)),1.25)))) * f64(0.68))) * f64(smooth(scene_left_1249,(f64(scene_left_1249) + f64(40.0)),(f64(scene_x_1270) - f64(scene_rad_1280)))));
scene_list_1253.push($object6530(scene_x_1270,(f64((f64(scene_y_1272) - f64(scene_rise_1276))) + f64(scene_sway_1278)),scene_rad_1280,scene_a_1282,clamp((f64((f64(0.95) - f64((f64(scene_k_1274) * f64(0.75))))) + f64(scene_r_1267.range(-(0.08),0.08)))),exp((f64(-(scene_age_1265)) * f64(scene_r_1267.range(3.5,6.0))))));}
function scene_fn1286(scene_r_1287:Rng=changetype<Rng>(0)):f64{return scene_r_1287.range(0.6,1.1);
return NaN;}
function scene_fn1293(scene_age_1294:f64=NaN,scene_life_1295:f64=NaN,scene_r_1296:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_1298:f64=(f64(1.0) - f64((f64(scene_age_1294) / f64(scene_life_1295))));
const $bind6532:Array<f64>=shared_wake_838((f64(scene_NOZZLE_1112) - f64((f64(scene_J0_1114) * f64(0.6)))),scene_bob_1234((f64(scene_t_1215) - f64(scene_age_1294))),-(scene_r_1296.range(40.0,120.0)),scene_r_1296.range(-(40.0),30.0),scene_age_1294,scene_V_1230,2.5,-(8.0));let scene_x_1301:f64=$bind6532[0];let scene_y_1303:f64=$bind6532[1];
if(($logical6534=(scene_x_1301 < f64((f64(scene_left_1249) + f64(2.0)))),$logical6534?true:(($logical6533=(scene_k_1298 < f64(0.3)),$logical6533?(rand(scene_fr_1232,scene_r_1296.int(0.0,999.0)) < f64(0.5)):false))))return;
let scene_c_1305:f64=((scene_k_1298 > f64(0.6))?$get6535(scene_F_1218,6.0):((scene_k_1298 > f64(0.3))?$get6536(scene_F_1218,4.0):$get6537(scene_F_1218,2.0)));
scene_p_1214.px(scene_x_1301,scene_y_1303,scene_c_1305);
scene_p_1214.glow(scene_x_1301,scene_y_1303,3.0,scene_c_1305,(f64(0.35) * f64(scene_k_1298)));}
function scene_fn1309(scene_r_1310:Rng=changetype<Rng>(0)):f64{return scene_r_1310.range(0.08,0.16);
return NaN;}
function scene_fn1316(scene_age_1317:f64=NaN,scene_life_1318:f64=NaN,scene_r_1319:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_1321:f64=(f64(scene_age_1317) / f64(scene_life_1318));const $bind6538:Array<f64>=shared_wake_838((f64(scene_NOZZLE_1112) - f64((f64(scene_J0_1114) * f64(scene_r_1319.range(0.6,0.9))))),(f64(scene_bob_1234((f64(scene_t_1215) - f64(scene_age_1317)))) + f64(scene_r_1319.range(-(1.5),1.5))),-(scene_r_1319.range(10.0,50.0)),scene_r_1319.range(-(12.0),12.0),scene_age_1317,scene_V_1230,4.0,-(30.0));let scene_x_1324:f64=$bind6538[0];let scene_y_1326:f64=$bind6538[1];
let scene_idx_1328:f64=(f64(7.0) - f64(Math.floor((f64(pow(scene_k_1321,0.7)) * f64(4.0)))));let scene_rad_1330:f64=(f64(scene_r_1319.range(1.2,2.2)) * f64(((f64(1.0) - f64((f64(scene_k_1321) * f64(0.6)))))));
scene_p_1214.circle(scene_x_1324,scene_y_1326,scene_rad_1330,$get6539(scene_F_1218,(f64(scene_idx_1328) - f64(2.0))));
scene_p_1214.circle((f64(scene_x_1324) + f64((f64(scene_rad_1330) * f64(0.25)))),(f64(scene_y_1326) - f64((f64(scene_rad_1330) * f64(0.1)))),(f64(scene_rad_1330) * f64(0.65)),$get6540(scene_F_1218,scene_idx_1328));
scene_p_1214.glow(scene_x_1324,scene_y_1326,(f64((f64(scene_rad_1330) * f64(2.4))) + f64(2.0)),$get6541(scene_F_1218,scene_idx_1328),(f64(0.2) * f64(((f64(1.0) - f64(scene_k_1321))))));}
function scene_fn1334(scene_r_1335:Rng=changetype<Rng>(0)):f64{return scene_r_1335.range(0.18,0.45);
return NaN;}
function scene_fn1341(scene_age_1342:f64=NaN,scene_life_1343:f64=NaN,scene_r_1344:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{const $bind6542:Array<f64>=shared_wake_838((f64(scene_NOZZLE_1112) - f64(scene_r_1344.range(2.0,(f64(scene_J0_1114) * f64(0.7))))),(f64(scene_bob_1234((f64(scene_t_1215) - f64(scene_age_1342)))) + f64(scene_r_1344.range(-(1.5),1.5))),-(scene_r_1344.range(20.0,190.0)),scene_r_1344.range(-(80.0),50.0),scene_age_1342,scene_V_1230,2.6,160.0);let scene_x_1347:f64=$bind6542[0];let scene_y_1349:f64=$bind6542[1];let scene_vx_1351:f64=$bind6542[2];let scene_vy_1353:f64=$bind6542[3];
if((scene_x_1347 > f64((f64(scene_left_1249) + f64(10.0)))))shared_spark_844(scene_p_1214,scene_x_1347,scene_y_1349,scene_vx_1351,scene_vy_1353,(f64(1.0) - f64((f64(scene_age_1342) / f64(scene_life_1343)))),scene_SP_1251);}
function scene_fn1357(scene_r_1358:Rng=changetype<Rng>(0)):f64{return scene_r_1358.range(0.5,0.8);
return NaN;}
function scene_fn1364(scene_age_1365:f64=NaN,scene_life_1366:f64=NaN,scene_r_1367:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{const $bind6543:Array<f64>=shared_wake_838((f64(scene_NOZZLE_1112) - f64(scene_r_1367.range(4.0,(f64(scene_J0_1114) * f64(0.8))))),(f64(scene_bob_1234((f64(scene_t_1215) - f64(scene_age_1365)))) + f64(scene_r_1367.range(-(1.0),1.0))),-(scene_r_1367.range(10.0,80.0)),scene_r_1367.range(-(60.0),10.0),scene_age_1365,scene_V_1230,1.8,170.0);let scene_x_1370:f64=$bind6543[0];let scene_y_1372:f64=$bind6543[1];let scene_vx_1374:f64=$bind6543[2];let scene_vy_1376:f64=$bind6543[3];
if((scene_x_1370 > f64((f64(scene_left_1249) + f64(10.0)))))shared_spark_844(scene_p_1214,scene_x_1370,scene_y_1372,scene_vx_1374,scene_vy_1376,(f64(1.0) - f64((f64(scene_age_1365) / f64(scene_life_1366)))),scene_SP_1251,0.5);}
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
let support_PF_615:Record1952=$object6544(1.0,2.0,4.0);
let support_B_617:Record1964=$object6545(0.0,1.0,2.0);
let scene_OUTLINE_1110:f64=hex(-15266544.0);
let scene_NOZZLE_1112:f64=-(14.0);
let scene_J0_1114:f64=22.0;
let scene_SHIP_1116:Record4248=shared_pixelShape_846(-(15.0),-(9.0),30.0,19.0,scene_fn1120);
function $array6341(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6342():Record473{const r=new Record473();return r;}
function $get6344(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6345(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6347(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6351(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push6352(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6353():Record514{const r=new Record514();return r;}
function $get6355(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6357(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object6359(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6362(a0:f64):Record1875{const r=new Record1875();r.v_length=a0;return r;}
function $from6364(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6366(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6367(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6370(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6372(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6375():Record2795{const r=new Record2795();return r;}
function $array6376(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6383(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6385(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6388():Record896{const r=new Record896();return r;}
function $store6394(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store6395(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store6396(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $get6400(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6403(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6404(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6405(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6406(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6407(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6408(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6409(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6410(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6411(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6412(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6414(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store6415(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $get6416(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6417(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6419(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6420(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6421(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6422(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6423(a0:f64):Record4087{const r=new Record4087();r.v_length=a0;return r;}
function $from6425(n:f64,cb:(()=>Array<string>|null)):Array<Array<string>|null>{const out=new Array<Array<string>|null>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $get6426(a:Array<string>|null,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6427(a:Array<Array<string>|null>,i:f64):Array<string>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<string>>(0);}
function $get6432(a:Array<Array<string>|null>,i:f64):Array<string>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<string>>(0);}
function $array6434(a:Array<Array<string>|null>,cb:((a0:Array<string>|null,a1:f64,a2:Array<Array<string>|null>)=>string)):Array<string>{const out=new Array<string>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object6433(a0:Array<string>,a1:f64,a2:f64):Record4248{const r=new Record4248();r.v_rows=a0;r.v_x0=a1;r.v_y0=a2;return r;}
function $get6439(a:Array<Array<string>|null>,i:f64):Array<string>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<string>>(0);}
function $get6443(a:Array<string>|null,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6444(a:Array<Array<string>|null>,i:f64):Array<string>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<string>>(0);}
function $get6446(a:Array<string>|null,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get6447(a:Array<Array<string>|null>,i:f64):Array<string>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<string>>(0);}
function $object6450(a0:string,a1:string,a2:string,a3:string,a4:string,a5:string,a6:string):Record4294{const r=new Record4294();r.v__u2d_3=a0;r.v__u2d_2=a1;r.v__u2d_1=a2;r.v_0=a3;r.v_1=a4;r.v_2=a5;r.v_3=a6;return r;}
function $object6451(a0:string,a1:string,a2:string,a3:string,a4:string,a5:string,a6:string):Record4313{const r=new Record4313();r.v__u2d_3=a0;r.v__u2d_2=a1;r.v__u2d_1=a2;r.v_0=a3;r.v_1=a4;r.v_2=a5;r.v_3=a6;return r;}
function $object6452(a0:string,a1:string,a2:string,a3:string,a4:string,a5:string,a6:string):Record4332{const r=new Record4332();r.v__u2d_3=a0;r.v__u2d_2=a1;r.v__u2d_1=a2;r.v_0=a3;r.v_1=a4;r.v_2=a5;r.v_3=a6;return r;}
function $key6453(a:Record4294,k:string):string{if(k=="-3")return a.v__u2d_3;if(k=="-2")return a.v__u2d_2;if(k=="-1")return a.v__u2d_1;if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;return "";}
function $key6454(a:Record4313,k:string):string{if(k=="-3")return a.v__u2d_3;if(k=="-2")return a.v__u2d_2;if(k=="-1")return a.v__u2d_1;if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;return "";}
function $key6455(a:Record4332,k:string):string{if(k=="-3")return a.v__u2d_3;if(k=="-2")return a.v__u2d_2;if(k=="-1")return a.v__u2d_1;if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;return "";}
function $key6456(a:Record4332,k:string):string{if(k=="-3")return a.v__u2d_3;if(k=="-2")return a.v__u2d_2;if(k=="-1")return a.v__u2d_1;if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;return "";}
function $object6457(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record4417{const r=new Record4417();r.v_6=a0;r.v_7=a1;r.v_8=a2;r.v_9=a3;r.v_10=a4;r.v_11=a5;r.v_12=a6;r.v_13=a7;return r;}
function $entries6461(a:Record4417):Array<Record4438>{const r=new Array<Record4438>();{const p=new Record4438();p.v0="6";p.v1=a.v_6;r.push(p);}{const p=new Record4438();p.v0="7";p.v1=a.v_7;r.push(p);}{const p=new Record4438();p.v0="8";p.v1=a.v_8;r.push(p);}{const p=new Record4438();p.v0="9";p.v1=a.v_9;r.push(p);}{const p=new Record4438();p.v0="10";p.v1=a.v_10;r.push(p);}{const p=new Record4438();p.v0="11";p.v1=a.v_11;r.push(p);}{const p=new Record4438();p.v0="12";p.v1=a.v_12;r.push(p);}{const p=new Record4438();p.v0="13";p.v1=a.v_13;r.push(p);}return r;}
function $key6462(a:Record4332,k:string):string{if(k=="-3")return a.v__u2d_3;if(k=="-2")return a.v__u2d_2;if(k=="-1")return a.v__u2d_1;if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;return "";}
function $array6463(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $array6465(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get6466(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6467(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6468(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6470(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6471(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6473(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6474(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6475(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6476(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6477(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6478(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6479(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6480(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6481(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6482(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6483(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6484(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6485(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6486(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6487(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6488(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6489(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6490(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6491(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6492(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6493(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6494(a0:f64,a1:f64):Record896{const r=new Record896();r.v_dens=a0;r.v_lit=a1;return r;}
function $get6495(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6497(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6498(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6499(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6500(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6501(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6502(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6503(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6504(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6505(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6506(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6507(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6508(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6509(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6496(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64,a14:f64):Record5794{const r=new Record5794();r.v_o=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_a=a7;r.v_b=a8;r.v_c=a9;r.v_d=a10;r.v_e=a11;r.v_w=a12;r.v_h=a13;r.v_x=a14;return r;}
function $sprite6510(p:Writer,rows:Array<string>,pal:Record5794,x:f64,y:f64):void{p.sprite(rows!,[111.0,pal.v_o,49.0,pal.v_1,50.0,pal.v_2,51.0,pal.v_3,52.0,pal.v_4,53.0,pal.v_5,54.0,pal.v_6,97.0,pal.v_a,98.0,pal.v_b,99.0,pal.v_c,100.0,pal.v_d,101.0,pal.v_e,119.0,pal.v_w,104.0,pal.v_h,120.0,pal.v_x],x,y,NaN,1.0,1.0,false,false);}
function $get6512(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6513(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6514(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6515(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6516(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6517(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6518(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6519(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6520(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6521(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6522(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6523(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6524(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6511(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64,a14:f64):Record5794{const r=new Record5794();r.v_o=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_a=a7;r.v_b=a8;r.v_c=a9;r.v_d=a10;r.v_e=a11;r.v_w=a12;r.v_h=a13;r.v_x=a14;return r;}
function $get6525(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6526(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6527(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6528(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6530(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3337{const r=new Record3337();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_a=a3;r.v_b=a4;r.v_w=a5;return r;}
function $get6535(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6536(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6537(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6539(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6540(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6541(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6544(a0:f64,a1:f64,a2:f64):Record1952{const r=new Record1952();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6545(a0:f64,a1:f64,a2:f64):Record1964{const r=new Record1964();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6547(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2009|null,a12:f64,a13:f64):Record2009|null{const r=new Record2009();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6549(a:Array<Record2009|null>,i:f64):Record2009|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2009>(0);}
function $array6556(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6558(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6559(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6560(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6561(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6562(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6563():Record1974{const r=new Record1974();return r;}

export function drawLayer(time:f64,layer:i32,steps:i32,dt:f64):void{const o=new Record1377();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24])))];o.v_metal=[f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31])))];o.v_paint=[f64(i32(u32(PARAM[32]))),f64(i32(u32(PARAM[33]))),f64(i32(u32(PARAM[34]))),f64(i32(u32(PARAM[35]))),f64(i32(u32(PARAM[36])))];o.v_smoke=[f64(i32(u32(PARAM[37]))),f64(i32(u32(PARAM[38]))),f64(i32(u32(PARAM[39]))),f64(i32(u32(PARAM[40]))),f64(i32(u32(PARAM[41]))),f64(i32(u32(PARAM[42]))),f64(i32(u32(PARAM[43])))];o.v_speed=PARAM[6];o.v_seed=PARAM[1];if(layer==0)scene_draw_1108(canvas,time%1.2,o);}
