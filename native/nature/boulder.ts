// Native port of nature/boulder; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1766{v_length:f64=NaN;}
class Record2686{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1274{v_palette:Array<f64>=changetype<Array<f64>>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_size:f64=NaN;v_seed:f64=NaN;}
class Record4064{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record4092{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record4183{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record1900{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_dusted:bool=false;has_v_dusted:bool=false;}
class support_Class619{v_list:Array<Record1900|null>=changetype<Array<Record1900|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record4092=$object6119()){(this.v_list = []);
(this.v_ground = ($nullish6120=support_opts_625.v_ground,($nullish6120==null?(support_fn628):$nullish6120)));}
add(support_b_635:Record1900|null=changetype<Record1900>(0)):void{let support_life_637:f64=($nullish6102=support_b_635!.v_life,(isNaN($nullish6102)?1.0:$nullish6102));
this.v_list.push($object6103(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1900|null=$get6105(this.v_list,support_i_649);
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
if(($logical6107=($logical6106=(support_b_651!.v_g <= f64(0.0)),$logical6106?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6107?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6108=(support_b_651!.v_bounce > f64(0.0)),$logical6108?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6109=this.v_list;for(let $i6110:i32=0;$i6110<$items6109.length;$i6110++){let support_b_663:Record1900|null=$items6109[$i6110];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6112(((($nullish6113=support_b_663!.v_ramp,($nullish6113==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6113))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6114(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6115(support_R_673,(f64(support_n_675) - f64(1.0))):$get6116(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6117(support_R_673,(f64(support_n_675) - f64(3.0))):$get6118(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1843{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1855{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical5949:bool=false;
let $logical5958:f64=NaN;
let $logical5959:f64=NaN;
let $logical5978:bool=false;
let $nullish5986:f64=NaN;
let $nullish5987:f64=NaN;
let $logical5988:bool=false;
let $logical5989:bool=false;
let $logical5990:bool=false;
let $logical5991:bool=false;
let $logical5993:bool=false;
let $logical5995:bool=false;
let $logical5996:bool=false;
let $logical6002:bool=false;
let $logical6013:bool=false;
let $logical6014:bool=false;
let $logical6015:bool=false;
let $logical6019:bool=false;
let $logical6020:bool=false;
let $logical6021:bool=false;
let $logical6033:f64=NaN;
let $logical6034:bool=false;
let $logical6035:bool=false;
let $logical6036:bool=false;
let $logical6038:bool=false;
let $logical6059:bool=false;
let $logical6080:bool=false;
let $logical6093:bool=false;
let $logical6094:bool=false;
let $nullish6102:f64=NaN;
let $logical6106:bool=false;
let $logical6107:bool=false;
let $logical6108:bool=false;
let $nullish6111:Array<f64>=changetype<Array<f64>>(0);
let $nullish6113:Array<f64>=changetype<Array<f64>>(0);
let $nullish6120:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_rock_1141:((a0:Record1900|null)=>void)=changetype<((a0:Record1900|null)=>void)>(0);
let scene_at_1134:((a0:f64)=>Array<f64>)=changetype<((a0:f64)=>Array<f64>)>(0);
let scene_thrown_1132:bool=false;
let scene_hit_1130:bool=false;
let scene_t_1128:f64=NaN;
let scene_xHit_1126:f64=NaN;
let scene_tHit_1124:f64=NaN;
let scene_shape_1122:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);
let scene_lights_1120:Lights=changetype<Lights>(0);
let scene_bits_1118:support_Class619=changetype<support_Class619>(0);
let scene_MOSSC_1116:Array<f64>=changetype<Array<f64>>(0);
let scene_ps_1114:Particles=changetype<Particles>(0);
let scene_DUST2_1112:f64=NaN;
let scene_DUST_1110:f64=NaN;
let scene_RAD_1108:f64=NaN;
let scene_R_1101:Rng=changetype<Rng>(0);
let scene_S_1099:Array<f64>=changetype<Array<f64>>(0);
let scene_s_1062:f64=NaN;
let scene_c_1060:f64=NaN;
let scene_r_1055:f64=NaN;
let scene_y_1054:f64=NaN;
let scene_x_1053:f64=NaN;
let shared_N_981:f64=NaN;
let shared_V_930:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_sa_928:f64=NaN;
let shared_ca_926:f64=NaN;
let shared_s_915:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical5949=(numbers_t_415 <= f64(numbers_t0_416)),$logical5949?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5950((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object5951()):Array<Array<f64>|null>{const $bind5952:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind5952.v_jag)?0.22:$bind5952.v_jag);let shape_depth_485:f64=(isNaN($bind5952.v_depth)?5.0:$bind5952.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get5953(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind5955:Array<f64>|null=$get5954(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind5955![0];let shape_ay_498:f64=$bind5955![1];const $bind5957:Array<f64>|null=$get5956(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind5957![0];let shape_by_503:f64=$bind5957![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push5961(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical5958=shape_L_509,truth($logical5958)?$logical5958:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical5959=shape_L_509,truth($logical5959)?$logical5959:1.0)))))) * f64(shape_off_511))))],$get5960(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object5962()):Array<Array<Array<f64>|null>>{const $bind5963:Record514=$arg2;let shape_count_521:f64=(isNaN($bind5963.v_count)?3.0:$bind5963.v_count);let shape_len_523:f64=(isNaN($bind5963.v_len)?20.0:$bind5963.v_len);let shape_jag_525:f64=(isNaN($bind5963.v_jag)?0.3:$bind5963.v_jag);let shape_spread_527:f64=(isNaN($bind5963.v_spread)?0.9:$bind5963.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind5965:Array<f64>|null=$get5964(shape_path_519,shape_i_533);let shape_x_536:f64=$bind5965![0];let shape_y_538:f64=$bind5965![1];const $bind5967:Array<f64>|null=$get5966(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind5967![0];let shape_py_543:f64=$bind5967![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object5968(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from5973(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array5975((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get5976(support_R_707,(f64(support_n_709) - f64(2.0))):$get5977(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical5978=(support_r_739 <= f64(0.0)),$logical5978?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array5979((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get5980(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get5981(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get5982(support_R_750,(f64(support_n_752) - f64(3.0))):$get5983(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2686=$object5984()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array5985((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish5986=support_opts_786.v_a,(isNaN($nullish5986)?1.0:$nullish5986));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish5987=support_opts_786.v_glint,(isNaN($nullish5987)?-(1.0):$nullish5987));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical5991=($logical5989=($logical5988=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical5988?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical5989?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical5991?true:(($logical5990=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical5990?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get5992(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical5993=(support_glint_805 >= f64(0.0)),$logical5993?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get5994(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical5996=($logical5995=(support_u_816 >= f64(0.0)),$logical5995?(support_u_816 <= f64(1.0)):false),$logical5996?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_stoneShape_836(shared_R_844:Rng=changetype<Rng>(0),shared_n_845:f64=shared_R_844.int(5.0,7.0)):Array<Array<f64>>{let shared_pts_847:Array<Array<f64>>=[];let shared_a0_849:f64=shared_R_844.range(0.0,TAU);let shared_squash_851:f64=shared_R_844.range(0.7,1.0);
{let shared_i_853:f64=0.0;for(;(shared_i_853 < f64(shared_n_845));shared_i_853++){let shared_a_855:f64=(f64(shared_a0_849) + f64((f64(((f64(((f64(shared_i_853) + f64(shared_R_844.range(-(0.28),0.28))))) * f64(TAU)))) / f64(shared_n_845))));let shared_r_857:f64=shared_R_844.range(0.72,1.12);
shared_pts_847.push([(f64(cos(shared_a_855)) * f64(shared_r_857)),(f64((f64(sin(shared_a_855)) * f64(shared_r_857))) * f64(shared_squash_851))]);}}
return shared_pts_847;
return changetype<Array<Array<f64>>>(0);}
function shared_fn869(shared_V_870:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_x_871:f64=NaN,shared_y_872:f64=NaN):bool{let shared_inside_874:bool=false;
{let shared_i_876:f64=0.0;let shared_j_878:f64=(f64(shared_V_870.length) - f64(1.0));for(;(shared_i_876 < f64(shared_V_870.length));(shared_j_878 = shared_i_876++)){const $bind5999:Array<f64>|null=$get5998(shared_V_870,shared_i_876);let shared_xi_881:f64=$bind5999![0];let shared_yi_883:f64=$bind5999![1];const $bind6001:Array<f64>|null=$get6000(shared_V_870,shared_j_878);let shared_xj_886:f64=$bind6001![0];let shared_yj_888:f64=$bind6001![1];
if(($logical6002=((shared_yi_883 > f64(shared_y_872)) != (shared_yj_888 > f64(shared_y_872))),$logical6002?(shared_x_871 < f64((f64((f64(((f64(((f64(shared_xj_886) - f64(shared_xi_881)))) * f64(((f64(shared_y_872) - f64(shared_yi_883))))))) / f64(((f64(shared_yj_888) - f64(shared_yi_883)))))) + f64(shared_xi_881)))):false))(shared_inside_874 = !(shared_inside_874));}}
return shared_inside_874;
return false;}
function shared_drawRock_838(shared_p_912:Writer=changetype<Writer>(0),shared_x_913:f64=NaN,shared_y_914:f64=NaN,$arg3:f64=NaN,shared_a_916:f64=NaN,shared_pts_917:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),shared_S_918:Array<f64>=changetype<Array<f64>>(0),shared_alpha_919:f64=1.0,shared_white_920:bool=false):void{shared_s_915=$arg3;let shared_n_922:f64=shared_S_918.length;let shared_top_924:f64=(f64(shared_n_922) - f64(2.0));shared_ca_926=cos(shared_a_916);shared_sa_928=sin(shared_a_916);
if((shared_s_915 < f64(1.4))){shared_p_912.dot(shared_x_913,shared_y_914,$get6003(shared_S_918,(f64(shared_top_924) - f64(1.0))),shared_alpha_919);
shared_p_912.dot((f64(shared_x_913) + f64(1.0)),shared_y_914,$get6004(shared_S_918,(f64(shared_top_924) - f64(3.0))),shared_alpha_919);
return;}
shared_V_930=$array6005((shared_pts_917)!,shared_fn934);
let shared_ang_940:Array<f64>=$array6006((shared_V_930)!,shared_fn944);
let shared_lit_950:Array<f64>=$array6007((shared_V_930)!,shared_fn955);
let shared_X0_977:f64=(f64((f64(Math.floor(shared_x_913)) - f64(Math.ceil((f64(shared_s_915) * f64(1.25)))))) - f64(1.0));let shared_Y0_979:f64=(f64((f64(Math.floor(shared_y_914)) - f64(Math.ceil((f64(shared_s_915) * f64(1.25)))))) - f64(1.0));shared_N_981=Math.min(62.0,(f64((f64(2.0) * f64(Math.ceil((f64(shared_s_915) * f64(1.25)))))) + f64(3.0)));
{let shared_j_983:f64=0.0;for(;(shared_j_983 < f64(shared_N_981));shared_j_983++){let shared_i_985:f64=0.0;for(;(shared_i_985 < f64(shared_N_981));shared_i_985++){let shared_dx_987:f64=(f64((f64((f64(shared_X0_977) + f64(shared_i_985))) + f64(0.5))) - f64(shared_x_913));let shared_dy_989:f64=(f64((f64((f64(shared_Y0_979) + f64(shared_j_983))) + f64(0.5))) - f64(shared_y_914));let shared_k_991:f64=(f64((f64(shared_j_983) * f64(64.0))) + f64(shared_i_985));
$store6008(shared_MASK_890,shared_k_991,(shared_inPoly_863(shared_V_930,shared_dx_987,shared_dy_989)?1.0:0.0));
if(!(truth($get6009(shared_MASK_890,shared_k_991))))continue;
let shared_g_993:f64=atan2(shared_dy_989,shared_dx_987);
let shared_f_995:f64=0.0;
{let shared_q_997:f64=0.0;for(;(shared_q_997 < f64(shared_ang_940.length));shared_q_997++){let shared_a0_999:f64=$get6010(shared_ang_940,shared_q_997);let shared_a1_1001:f64=$get6011(shared_ang_940,(f64(((f64(shared_q_997) + f64(1.0)))) % f64(shared_ang_940.length)));
let shared_d_1003:f64=(f64(((f64(shared_g_993) - f64(shared_a0_999)))) % f64(TAU));let shared_span_1005:f64=(f64(((f64(shared_a1_1001) - f64(shared_a0_999)))) % f64(TAU));
if((shared_d_1003 < f64(0.0)))(shared_d_1003 += TAU);
if((shared_span_1005 < f64(0.0)))(shared_span_1005 += TAU);
if((shared_d_1003 <= f64(shared_span_1005))){(shared_f_995 = shared_q_997);
break;}}}
$store6012(shared_FACE_892,shared_k_991,shared_f_995);}}}
let shared_at_1007:((a0:f64,a1:f64)=>bool)=shared_fn1012;
{let shared_j_1016:f64=-(1.0);for(;(shared_j_1016 <= f64(shared_N_981));shared_j_1016++){let shared_i_1018:f64=-(1.0);for(;(shared_i_1018 <= f64(shared_N_981));shared_i_1018++){let shared_X_1020:f64=(f64(shared_X0_977) + f64(shared_i_1018));let shared_Y_1022:f64=(f64(shared_Y0_979) + f64(shared_j_1016));
if(!(shared_at_1007(shared_i_1018,shared_j_1016))){if(($logical6015=($logical6014=($logical6013=shared_at_1007((f64(shared_i_1018) - f64(1.0)),shared_j_1016),$logical6013?true:shared_at_1007((f64(shared_i_1018) + f64(1.0)),shared_j_1016)),$logical6014?true:shared_at_1007(shared_i_1018,(f64(shared_j_1016) - f64(1.0)))),$logical6015?true:shared_at_1007(shared_i_1018,(f64(shared_j_1016) + f64(1.0)))))shared_p_912.dot(shared_X_1020,shared_Y_1022,$get6016(shared_S_918,0.0),shared_alpha_919);
continue;}
if(shared_white_920){shared_p_912.dot(shared_X_1020,shared_Y_1022,WHITE,shared_alpha_919);
continue;}
let shared_L_1024:f64=$get6017(shared_lit_950,$get6018(shared_FACE_892,(f64((f64(shared_j_1016) * f64(64.0))) + f64(shared_i_1018))));let shared_edge_1026:bool=($logical6021=($logical6020=($logical6019=!(shared_at_1007((f64(shared_i_1018) - f64(1.0)),shared_j_1016)),$logical6019?true:!(shared_at_1007((f64(shared_i_1018) + f64(1.0)),shared_j_1016))),$logical6020?true:!(shared_at_1007(shared_i_1018,(f64(shared_j_1016) - f64(1.0))))),$logical6021?true:!(shared_at_1007(shared_i_1018,(f64(shared_j_1016) + f64(1.0)))));
let shared_c_1028:f64=((shared_L_1024 > f64(0.55))?$get6022(shared_S_918,shared_top_924):((shared_L_1024 > f64(0.15))?$get6023(shared_S_918,(f64(shared_top_924) - f64(1.0))):((shared_L_1024 > f64(-(0.3)))?$get6024(shared_S_918,(f64(shared_top_924) - f64(2.0))):$get6025(shared_S_918,(f64(shared_top_924) - f64(3.0))))));
if(shared_edge_1026)(shared_c_1028 = ((shared_L_1024 > f64(0.3))?$get6026(shared_S_918,(f64(shared_top_924) + f64(1.0))):((shared_L_1024 < f64(-(0.2)))?$get6027(shared_S_918,Math.max(1.0,(f64(shared_top_924) - f64(4.0)))):shared_c_1028)));
shared_p_912.dot(shared_X_1020,shared_Y_1022,shared_c_1028,shared_alpha_919);}}}}
function shared_fn934($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{const $bind6028:Array<f64>=$arg0;let shared_u_936:f64=$bind6028[0];let shared_v_938:f64=$bind6028[1];return [(f64(((f64((f64(shared_u_936) * f64(shared_ca_926))) - f64((f64(shared_v_938) * f64(shared_sa_928)))))) * f64(shared_s_915)),(f64(((f64((f64(shared_u_936) * f64(shared_sa_928))) + f64((f64(shared_v_938) * f64(shared_ca_926)))))) * f64(shared_s_915))];
return changetype<Array<f64>>(0);}
function shared_fn944($arg0:Array<f64>|null=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind6029:Array<f64>|null=$arg0;let shared_vx_946:f64=$bind6029![0];let shared_vy_948:f64=$bind6029![1];return atan2(shared_vy_948,shared_vx_946);
return NaN;}
function shared_fn955($arg0:Array<f64>|null=changetype<Array<f64>>(0),shared_i_960:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind6030:Array<f64>|null=$arg0;let shared_ax_957:f64=$bind6030![0];let shared_ay_959:f64=$bind6030![1];const $bind6032:Array<f64>|null=$get6031(shared_V_930,(f64(((f64(shared_i_960) + f64(1.0)))) % f64(shared_V_930.length)));let shared_bx_963:f64=$bind6032![0];let shared_by_965:f64=$bind6032![1];let shared_ex_967:f64=(f64(shared_bx_963) - f64(shared_ax_957));let shared_ey_969:f64=(f64(shared_by_965) - f64(shared_ay_959));let shared_l_971:f64=($logical6033=hypot(shared_ex_967,shared_ey_969),truth($logical6033)?$logical6033:1.0);
let shared_nx_973:f64=(f64(shared_ey_969) / f64(shared_l_971));let shared_ny_975:f64=(f64(-(shared_ex_967)) / f64(shared_l_971));
if(((f64((f64(shared_nx_973) * f64(((f64(shared_ax_957) + f64(shared_bx_963)))))) + f64((f64(shared_ny_975) * f64(((f64(shared_ay_959) + f64(shared_by_965))))))) < f64(0.0)))(((shared_nx_973 = -(shared_nx_973))) , ((shared_ny_975 = -(shared_ny_975))));
return (f64((f64(shared_nx_973) * f64(shared_LX_859))) + f64((f64(shared_ny_975) * f64(shared_LY_861))));
return NaN;}
function shared_fn1012(shared_i_1013:f64=NaN,shared_j_1014:f64=NaN):bool{return ($logical6038=($logical6036=($logical6035=($logical6034=(shared_i_1013 >= f64(0.0)),$logical6034?(shared_j_1014 >= f64(0.0)):false),$logical6035?(shared_i_1013 < f64(shared_N_981)):false),$logical6036?(shared_j_1014 < f64(shared_N_981)):false),$logical6038?($get6037(shared_MASK_890,(f64((f64(shared_j_1014) * f64(64.0))) + f64(shared_i_1013))) == 1.0):false);
return false;}
function scene_surface_1030(scene_p_1052:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,scene_a_1056:f64=NaN,scene_S_1057:Array<f64>=changetype<Array<f64>>(0),scene_M_1058:Array<f64>=changetype<Array<f64>>(0)):void{scene_x_1053=$arg1;scene_y_1054=$arg2;scene_r_1055=$arg3;scene_c_1060=cos(scene_a_1056);scene_s_1062=sin(scene_a_1056);let scene_at_1064:((a0:f64,a1:f64)=>Array<f64>)=scene_fn1069;
{const $items6039=[[0.42,0.12],[-(0.3),0.38]];for(let $i6040:i32=0;$i6040<$items6039.length;$i6040++){const $bind6041:Array<f64>=$items6039[$i6040];let scene_u_1074:f64=$bind6041[0];let scene_v_1076:f64=$bind6041[1];{const $bind6042:Array<f64>=scene_at_1064(scene_u_1074,scene_v_1076);let scene_px_1079:f64=$bind6042[0];let scene_py_1081:f64=$bind6042[1];
scene_p_1052.px(scene_px_1079,scene_py_1081,$get6043(scene_S_1057,3.0));}}}
{let scene_k_1083:f64=0.0;for(;(scene_k_1083 < f64(9.0));scene_k_1083++){let scene_g_1085:f64=(f64(3.6) + f64((f64(((f64(scene_k_1083) / f64(8.0)))) * f64(1.3))));let scene_rr_1087:f64=(((f64(scene_k_1083) % f64(3.0)) == 1.0)?0.78:0.92);const $bind6044:Array<f64>=scene_at_1064((f64(cos(scene_g_1085)) * f64(scene_rr_1087)),(f64(sin(scene_g_1085)) * f64(scene_rr_1087)));let scene_px_1090:f64=$bind6044[0];let scene_py_1092:f64=$bind6044[1];
scene_p_1052.px(scene_px_1090,scene_py_1092,$get6045(scene_M_1058,(((f64(scene_k_1083) % f64(3.0)) == 1.0)?0.0:((scene_py_1092 < f64(scene_y_1054))?2.0:1.0))));}}}
function scene_fn1069(scene_u_1070:f64=NaN,scene_v_1071:f64=NaN):Array<f64>{return [(f64(scene_x_1053) + f64((f64(((f64((f64(scene_u_1070) * f64(scene_c_1060))) - f64((f64(scene_v_1071) * f64(scene_s_1062)))))) * f64(scene_r_1055)))),(f64(scene_y_1054) + f64((f64(((f64((f64(scene_u_1070) * f64(scene_s_1062))) + f64((f64(scene_v_1071) * f64(scene_c_1060)))))) * f64(scene_r_1055))))];
return changetype<Array<f64>>(0);}
function scene_create_1032(scene_o_1097:Record1274=changetype<Record1274>(0)):Record4183{scene_S_1099=fit(scene_o_1097.v_palette,8.0);scene_R_1101=new Rng(scene_o_1097.v_seed);let scene_floor_1103:((a0:f64)=>f64)=scene_fn1106;scene_RAD_1108=scene_o_1097.v_size;
scene_DUST_1110=mix($get6046(scene_S_1099,6.0),hex(-7958630.0),0.4);scene_DUST2_1112=mix($get6047(scene_S_1099,5.0),hex(-9932678.0),0.35);
scene_ps_1114=new Particles(scene_R_1101,scene_floor_1103,scene_o_1097.v_sparks,0);scene_MOSSC_1116=[hex(-14796257.0),hex(-13862337.0),hex(-12928900.0)];
scene_bits_1118=new support_Class619($object6049(scene_floor_1103));scene_lights_1120=new Lights();scene_shape_1122=shared_stoneShape_836(scene_R_1101,8.0);
scene_tHit_1124=(f64(((f64(-(scene_VY_1040)) + f64(Math.sqrt((f64((f64(scene_VY_1040) * f64(scene_VY_1040))) - f64((f64((f64(2.0) * f64(scene_G_1042))) * f64(((f64(scene_Y0_1036) + f64((f64(scene_RAD_1108) * f64(0.8)))))))))))))) / f64(scene_G_1042));scene_xHit_1126=(f64(scene_X0_1034) + f64((f64(scene_VX_1038) * f64(scene_tHit_1124))));
scene_t_1128=0.0;scene_hit_1130=false;scene_thrown_1132=false;
scene_at_1134=scene_fn1138;
scene_rock_1141=scene_fn1145;
return $object6050(scene_fn1150,scene_fn1205,scene_fn1230);
return changetype<Record4183>(0);}
function scene_fn1106($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1138(scene_tt_1139:f64=NaN):Array<f64>{return [(f64(scene_X0_1034) + f64((f64(scene_VX_1038) * f64(scene_tt_1139)))),(f64((f64(scene_Y0_1036) + f64((f64(scene_VY_1040) * f64(scene_tt_1139))))) + f64((f64((f64((f64(0.5) * f64(scene_G_1042))) * f64(scene_tt_1139))) * f64(scene_tt_1139))))];
return changetype<Array<f64>>(0);}
function scene_fn1145(scene_b_1146:Record1900|null=changetype<Record1900>(0)):void{return scene_bits_1118.add($object6051(scene_b_1146,shared_stoneShape_836(scene_R_1101)));}
function scene_fn1150(scene_dt_1151:f64=NaN):void{(scene_t_1128 += scene_dt_1151);
let scene_f_1153:f64=Math.min(1.0,(f64(scene_dt_1151) * f64(120.0)));
if(!(scene_thrown_1132)){(scene_thrown_1132 = true);
{let scene_i_1155:f64=0.0;for(;(scene_i_1155 < f64(6.0));scene_i_1155++)scene_ps_1114.spawn(5.0,(f64(scene_X0_1034) - f64(scene_R_1101.range(0.0,6.0))),(f64(scene_Y0_1036) + f64(scene_R_1101.range(-(4.0),4.0))),-(scene_R_1101.range(20.0,70.0)),scene_R_1101.range(-(20.0),20.0),scene_R_1101.range(0.4,0.7),scene_DUST_1110,scene_R_1101.range(2.5,4.5));}
scene_lights_1120.add(scene_X0_1034,scene_Y0_1036,30.0,WHITE,0.3,0.1);}
if((scene_t_1128 < f64(scene_tHit_1124))){const $bind6052:Array<f64>=scene_at_1134(scene_t_1128);let scene_x_1158:f64=$bind6052[0];let scene_y_1160:f64=$bind6052[1];
if(scene_R_1101.chance((f64(0.5) * f64(scene_f_1153))))scene_ps_1114.spawn(5.0,(f64(scene_x_1158) - f64(scene_R_1101.range(2.0,6.0))),(f64(scene_y_1160) + f64(scene_R_1101.range(-(4.0),4.0))),-(scene_R_1101.range(10.0,40.0)),scene_R_1101.range(-(10.0),10.0),scene_R_1101.range(0.3,0.6),scene_DUST_1110,scene_R_1101.range(2.0,3.5));
if(scene_R_1101.chance((f64(0.12) * f64(scene_f_1153))))scene_ps_1114.spawn(11.0,(f64(scene_x_1158) + f64(scene_R_1101.range(-(4.0),4.0))),(f64(scene_y_1160) + f64(scene_R_1101.range(-(2.0),4.0))),(f64(scene_VX_1038) * f64(0.3)),scene_R_1101.range(-(40.0),20.0),scene_R_1101.range(0.6,0.9),[$get6055(scene_S_1099,5.0),$get6056(scene_S_1099,4.0)][i32(Math.floor(scene_R_1101.next()*[$get6057(scene_S_1099,5.0),$get6058(scene_S_1099,4.0)].length))],(scene_R_1101.chance(0.3)?2.0:1.0));}
if(($logical6059=!(scene_hit_1130),$logical6059?(scene_t_1128 >= f64(scene_tHit_1124)):false)){(scene_hit_1130 = true);
let scene_x_1162:f64=scene_xHit_1126;let scene_y_1164:f64=(f64(-(scene_RAD_1108)) * f64(0.6));
scene_lights_1120.add(scene_x_1162,scene_y_1164,36.0,WHITE,0.75,0.1);
scene_lights_1120.add(scene_x_1162,scene_y_1164,60.0,hex(-10440449.0),0.45,0.5);
{let scene_i_1166:f64=0.0;for(;(scene_i_1166 < f64(9.0));scene_i_1166++){let scene_a_1168:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1101.range(-(1.2),1.1)));let scene_sp_1170:f64=scene_R_1101.range(100.0,240.0);
scene_rock_1141($object6060(support_B_617.v_CHUNK,(f64(scene_x_1162) + f64(scene_R_1101.range(-(5.0),5.0))),(f64(scene_y_1164) + f64(scene_R_1101.range(-(5.0),5.0))),(f64((f64(cos(scene_a_1168)) * f64(scene_sp_1170))) + f64(30.0)),(f64(sin(scene_a_1168)) * f64(scene_sp_1170)),1.0,0.7,0.35,scene_R_1101.range(1.3,1.7),scene_R_1101.range(0.0,TAU),scene_R_1101.range(-(14.0),14.0),scene_R_1101.range(2.8,5.2)));}}
{let scene_i_1172:f64=0.0;for(;(scene_i_1172 < f64(14.0));scene_i_1172++){let scene_a_1174:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1101.range(-(1.4),1.4)));let scene_sp_1176:f64=scene_R_1101.range(120.0,280.0);
scene_rock_1141($object6061(support_B_617.v_CHUNK,(f64(scene_x_1162) + f64(scene_R_1101.range(-(4.0),4.0))),scene_y_1164,(f64((f64(cos(scene_a_1174)) * f64(scene_sp_1176))) + f64(25.0)),(f64(sin(scene_a_1174)) * f64(scene_sp_1176)),1.0,0.8,0.3,scene_R_1101.range(1.1,1.5),scene_R_1101.range(0.0,TAU),scene_R_1101.range(-(18.0),18.0),scene_R_1101.range(1.4,2.6)));}}
{let scene_i_1178:f64=0.0;for(;(scene_i_1178 < f64(60.0));scene_i_1178++){let scene_u_1180:f64=scene_R_1101.range(-(1.0),1.0);let scene_a_1182:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_u_1180) * f64(1.1))));let scene_sp_1184:f64=(f64(scene_R_1101.range(80.0,300.0)) * f64(((f64(1.0) - f64((f64(0.3) * f64(Math.abs(scene_u_1180))))))));
scene_ps_1114.spawn(11.0,(f64(scene_x_1162) + f64((f64(scene_u_1180) * f64(6.0)))),-(1.0),(f64((f64(cos(scene_a_1182)) * f64(scene_sp_1184))) + f64(30.0)),(f64(sin(scene_a_1182)) * f64(scene_sp_1184)),scene_R_1101.range(1.0,1.8),[$get6067(scene_S_1099,6.0),$get6068(scene_S_1099,5.0),$get6069(scene_S_1099,4.0),$get6070(scene_S_1099,4.0),$get6071(scene_S_1099,3.0)][i32(Math.floor(scene_R_1101.next()*[$get6072(scene_S_1099,6.0),$get6073(scene_S_1099,5.0),$get6074(scene_S_1099,4.0),$get6075(scene_S_1099,4.0),$get6076(scene_S_1099,3.0)].length))],(scene_R_1101.chance(0.4)?2.0:1.0));}}
{let scene_i_1186:f64=0.0;for(;(scene_i_1186 < f64(12.0));scene_i_1186++){let scene_a_1188:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1101.range(-(1.3),1.3)));let scene_sp_1190:f64=scene_R_1101.range(150.0,380.0);
scene_ps_1114.spawn(0.0,scene_x_1162,scene_y_1164,(f64((f64(cos(scene_a_1188)) * f64(scene_sp_1190))) + f64(40.0)),(f64(sin(scene_a_1188)) * f64(scene_sp_1190)),scene_R_1101.range(0.15,0.4));}}
{let scene_i_1192:f64=0.0;for(;(scene_i_1192 < f64(14.0));scene_i_1192++){let scene_sd_1194:f64=scene_R_1101.sign();
scene_ps_1114.spawn(8.0,(f64(scene_x_1162) + f64((f64(scene_sd_1194) * f64(scene_R_1101.range(2.0,10.0))))),-(scene_R_1101.range(1.0,5.0)),(f64((f64(scene_sd_1194) * f64(scene_R_1101.range(40.0,140.0)))) + f64(10.0)),-(scene_R_1101.range(4.0,20.0)),scene_R_1101.range(1.1,1.8),(scene_R_1101.chance(0.5)?scene_DUST_1110:scene_DUST2_1112),scene_R_1101.range(4.5,8.0),scene_R_1101.range(0.0,0.05),support_PF_615.v_BIG);}}
{let scene_i_1196:f64=0.0;for(;(scene_i_1196 < f64(6.0));scene_i_1196++)scene_ps_1114.spawn(8.0,(f64(scene_x_1162) + f64(scene_R_1101.range(-(6.0),6.0))),-(scene_R_1101.range(4.0,14.0)),scene_R_1101.range(-(15.0),25.0),-(scene_R_1101.range(30.0,80.0)),scene_R_1101.range(1.2,1.8),scene_DUST_1110,scene_R_1101.range(6.0,9.0),scene_R_1101.range(0.0,0.1),support_PF_615.v_BIG);}
{let scene_i_1198:f64=0.0;for(;(scene_i_1198 < f64(3.0));scene_i_1198++)scene_ps_1114.spawn(6.0,(f64(scene_x_1162) + f64(scene_R_1101.range(-(8.0),8.0))),(f64(scene_y_1164) + f64(scene_R_1101.range(-(10.0),4.0))),0.0,-(4.0),scene_R_1101.range(0.2,0.4),$get6077(scene_S_1099,7.0),scene_R_1101.range(1.0,2.0));}}
scene_bits_1118.update(scene_dt_1151);
{const $items6078=scene_bits_1118.v_list;for(let $i6079:i32=0;$i6079<$items6078.length;$i6079++){let scene_b_1200:Record1900|null=$items6078[$i6079];if(($logical6080=scene_b_1200!.v_rest,$logical6080?!(scene_b_1200!.v_dusted):false)){(scene_b_1200!.v_dusted = true);
{let scene_i_1202:f64=0.0;for(;(scene_i_1202 < f64(2.0));scene_i_1202++)scene_ps_1114.spawn(5.0,(f64(scene_b_1200!.v_x) + f64(scene_R_1101.range(-(1.5),1.5))),-(0.5),(f64(scene_R_1101.sign()) * f64(scene_R_1101.range(8.0,35.0))),-(scene_R_1101.range(2.0,12.0)),Math.min(scene_R_1101.range(0.3,0.6),(f64((f64(2.3) - f64(0.05))) - f64(scene_t_1128))),scene_DUST2_1112,scene_R_1101.range(1.3,2.6));}}}}
scene_ps_1114.update(scene_dt_1151);
scene_lights_1120.update(scene_dt_1151);}
function scene_fn1205(scene_p_1206:Writer=changetype<Writer>(0)):void{let scene_e_1208:f64=(f64(scene_t_1128) - f64(scene_tHit_1124));
if((scene_e_1208 > f64(0.0))){let scene_fade_1210:f64=(f64(1.0) - f64(smooth((f64(2.3) - f64(0.6)),(f64(2.3) - f64(0.15)),scene_t_1128)));let scene_w_1212:f64=(f64(10.0) * f64(Math.min(1.0,(f64(scene_e_1208) / f64(0.05)))));
{let scene_x_1214:f64=Math.floor(-(scene_w_1212));for(;(scene_x_1214 <= f64(scene_w_1212));scene_x_1214++){let scene_d_1216:f64=(f64(Math.abs(scene_x_1214)) / f64(scene_w_1212));
scene_p_1206.dot((f64(scene_xHit_1126) + f64(scene_x_1214)),0.0,((scene_d_1216 < f64(0.6))?$get6081(scene_S_1099,0.0):$get6082(scene_S_1099,1.0)),scene_fade_1210);
if((scene_d_1216 < f64(0.5)))scene_p_1206.dot((f64(scene_xHit_1126) + f64(scene_x_1214)),1.0,$get6083(scene_S_1099,1.0),(f64(scene_fade_1210) * f64(0.8)));}}
{const $items6084=[-(1.0),1.0];for(let $i6085:i32=0;$i6085<$items6084.length;$i6085++){let scene_sd_1218:f64=$items6084[$i6085];{let scene_k_1220:f64=0.0;for(;(scene_k_1220 < f64(4.0));scene_k_1220++)scene_p_1206.dot((f64(scene_xHit_1126) + f64((f64(scene_sd_1218) * f64(((f64((f64(scene_w_1212) + f64(2.0))) + f64((f64(scene_k_1220) * f64(3.0))))))))),(truth((f64(i32(i64(scene_k_1220))&i32(i64(1.0)))))?1.0:0.0),$get6086(scene_S_1099,1.0),(f64(scene_fade_1210) * f64(((f64(1.0) - f64((f64(scene_k_1220) / f64(4.0))))))));}}}
let scene_k_1222:f64=(f64(scene_e_1208) / f64(0.45));
if((scene_k_1222 < f64(1.0)))support_band_609(scene_p_1206,scene_xHit_1126,0.5,(f64(46.0) * f64(ease_outCubic(scene_k_1222))),0.18,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_k_1222)))))),(f64(1.15) - f64(scene_k_1222)),[$get6087(scene_S_1099,4.0),$get6088(scene_S_1099,6.0),hex(-8727809.0),WHITE],scene_fn1226);}
scene_ps_1114.draw(1);}
function scene_fn1226(scene_g_1227:f64=NaN):bool{return (sin(scene_g_1227) < f64(0.0));
return false;}
function scene_fn1230(scene_p_1231:Writer=changetype<Writer>(0)):void{if((scene_t_1128 < f64(scene_tHit_1124))){const $bind6089:Array<f64>=scene_at_1134(scene_t_1128);let scene_x_1234:f64=$bind6089[0];let scene_y_1236:f64=$bind6089[1];let scene_sp_1238:f64=hypot(scene_VX_1038,(f64(scene_VY_1040) + f64((f64(scene_G_1042) * f64(scene_t_1128)))));let scene_ux_1240:f64=(f64(scene_VX_1038) / f64(scene_sp_1238));let scene_uy_1242:f64=(f64(((f64(scene_VY_1040) + f64((f64(scene_G_1042) * f64(scene_t_1128)))))) / f64(scene_sp_1238));
{let scene_i_1244:f64=0.0;for(;(scene_i_1244 < f64(4.0));scene_i_1244++){let scene_off_1246:f64=(f64((f64(((f64(scene_i_1244) - f64(1.5)))) * f64(scene_RAD_1108))) * f64(0.55));let scene_nx_1248:f64=(f64(-(scene_uy_1242)) * f64(scene_off_1246));let scene_ny_1250:f64=(f64(scene_ux_1240) * f64(scene_off_1246));let scene_L_1252:f64=(f64(10.0) + f64((f64(((f64(scene_i_1244) % f64(2.0)))) * f64(6.0))));
scene_p_1231.line((f64((f64(scene_x_1234) - f64((f64(scene_ux_1240) * f64(((f64(scene_RAD_1108) + f64(2.0)))))))) + f64(scene_nx_1248)),(f64((f64(scene_y_1236) - f64((f64(scene_uy_1242) * f64(((f64(scene_RAD_1108) + f64(2.0)))))))) + f64(scene_ny_1250)),(f64((f64(scene_x_1234) - f64((f64(scene_ux_1240) * f64(((f64((f64(scene_RAD_1108) + f64(2.0))) + f64(scene_L_1252)))))))) + f64(scene_nx_1248)),(f64((f64(scene_y_1236) - f64((f64(scene_uy_1242) * f64(((f64((f64(scene_RAD_1108) + f64(2.0))) + f64(scene_L_1252)))))))) + f64(scene_ny_1250)),(truth((f64(scene_i_1244) % f64(2.0)))?$get6090(scene_S_1099,5.0):$get6091(scene_S_1099,6.0)),0.8);}}
shared_drawRock_838(scene_p_1231,scene_x_1234,scene_y_1236,scene_RAD_1108,(f64(scene_t_1128) * f64(13.0)),scene_shape_1122,scene_S_1099);
scene_surface_1030(scene_p_1231,scene_x_1234,scene_y_1236,(f64(scene_RAD_1108) * f64(0.8)),(f64(scene_t_1128) * f64(13.0)),scene_S_1099,scene_MOSSC_1116);
scene_p_1231.glow(scene_x_1234,scene_y_1236,(f64(scene_RAD_1108) * f64(2.0)),$get6092(scene_S_1099,6.0),0.12);}
let scene_e_1254:f64=(f64(scene_t_1128) - f64(scene_tHit_1124));
if(($logical6093=(scene_e_1254 >= f64(0.0)),$logical6093?(scene_e_1254 < f64(0.07)):false)){shared_drawRock_838(scene_p_1231,scene_xHit_1126,(f64(-(scene_RAD_1108)) * f64(0.8)),scene_RAD_1108,(f64(scene_tHit_1124) * f64(13.0)),scene_shape_1122,scene_S_1099,1.0,true);
sparkle(scene_p_1231,scene_xHit_1126,(f64(-(scene_RAD_1108)) * f64(0.6)),(f64(12.0) * f64(((f64(1.0) - f64((f64(scene_e_1254) / f64(0.07))))))),WHITE,hex(-8727809.0),0.6);}
if(($logical6094=(scene_e_1254 >= f64(0.0)),$logical6094?(scene_e_1254 < f64(0.14)):false)){let scene_k_1256:f64=(f64(scene_e_1254) / f64(0.14));
{let scene_i_1258:f64=0.0;for(;(scene_i_1258 < f64(9.0));scene_i_1258++){let scene_a_1260:f64=(f64(-(Math.PI)) + f64((f64(((f64(scene_i_1258) / f64(8.0)))) * f64(Math.PI))));let scene_r0_1262:f64=(f64((f64(scene_RAD_1108) + f64(4.0))) + f64((f64(16.0) * f64(scene_k_1256))));let scene_r1_1264:f64=(f64(scene_r0_1262) + f64((f64(8.0) * f64(((f64(1.0) - f64(scene_k_1256)))))));
scene_p_1231.line((f64(scene_xHit_1126) + f64((f64(cos(scene_a_1260)) * f64(scene_r0_1262)))),(f64((f64(-(scene_RAD_1108)) * f64(0.6))) + f64((f64(sin(scene_a_1260)) * f64(scene_r0_1262)))),(f64(scene_xHit_1126) + f64((f64(cos(scene_a_1260)) * f64(scene_r1_1264)))),(f64((f64(-(scene_RAD_1108)) * f64(0.6))) + f64((f64(sin(scene_a_1260)) * f64(scene_r1_1264)))),((scene_k_1256 < f64(0.5))?WHITE:$get6095(scene_S_1099,6.0)));}}}
if((scene_e_1254 > f64(0.0))){let scene_k_1266:f64=(f64(scene_e_1254) / f64(0.45));
if((scene_k_1266 < f64(1.0)))support_band_609(scene_p_1231,scene_xHit_1126,0.5,(f64(46.0) * f64(ease_outCubic(scene_k_1266))),0.18,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_k_1266)))))),(f64(1.15) - f64(scene_k_1266)),[$get6096(scene_S_1099,4.0),$get6097(scene_S_1099,6.0),hex(-8727809.0),WHITE],scene_fn1270);}
{const $items6098=scene_bits_1118.v_list;for(let $i6099:i32=0;$i6099<$items6098.length;$i6099++){let scene_b_1273:Record1900|null=$items6098[$i6099];shared_drawRock_838(scene_p_1231,scene_b_1273!.v_x,scene_b_1273!.v_y,scene_b_1273!.v_s,scene_b_1273!.v_a,scene_b_1273!.v_pts,scene_S_1099,Math.min(1.0,(f64(scene_b_1273!.v_life) / f64(0.4))));}}
scene_ps_1114.draw(0);
scene_lights_1120.draw();}
function scene_fn1270(scene_g_1271:f64=NaN):bool{return (sin(scene_g_1271) >= f64(0.0));
return false;}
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
let support_PF_615:Record1843=$object6100(1.0,2.0,4.0);
let support_B_617:Record1855=$object6101(0.0,1.0,2.0);
let shared_LX_859:f64=-(0.6);let shared_LY_861:f64=-(0.8);
let shared_inPoly_863:((a0:Array<Array<f64>|null>,a1:f64,a2:f64)=>bool)=shared_fn869;
let shared_MASK_890:Uint8Array=new Uint8Array(i32((f64(64.0) * f64(64.0))));let shared_FACE_892:Int8Array=new Int8Array(i32((f64(64.0) * f64(64.0))));let shared_ROWS_894:f64=400.0;let shared_RL_896:Float32Array=new Float32Array(i32(shared_ROWS_894));let shared_RR_898:Float32Array=new Float32Array(i32(shared_ROWS_894));let shared_RU_900:Float32Array=new Float32Array(i32(shared_ROWS_894));
let scene_X0_1034:f64=6.0;let scene_Y0_1036:f64=-(26.0);let scene_VX_1038:f64=220.0;let scene_VY_1040:f64=-(170.0);let scene_G_1042:f64=860.0;
function $array5950(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5951():Record473{const r=new Record473();return r;}
function $get5953(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5954(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5956(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5960(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push5961(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5962():Record514{const r=new Record514();return r;}
function $get5964(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5966(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5968(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5971(a0:f64):Record1766{const r=new Record1766();r.v_length=a0;return r;}
function $from5973(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5975(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5976(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5977(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5979(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5980(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5981(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5982(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5983(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5984():Record2686{const r=new Record2686();return r;}
function $array5985(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5992(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5994(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5998(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6000(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6003(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6004(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6005(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6006(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array6007(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $store6008(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get6009(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6010(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6011(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store6012(a:Int8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i8(r);return r;}
function $get6016(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6017(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6018(a:Int8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6022(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6023(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6024(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6025(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6026(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6027(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6031(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6037(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6043(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6045(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6046(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6047(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6048(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record4064{const r=new Record4064();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $object6049(a0:((a0:f64)=>f64)):Record4092{const r=new Record4092();r.v_ground=a0;return r;}
function $object6050(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4183{const r=new Record4183();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object6051(a0:Record1900|null,a1:Array<Array<f64>>):Record1900|null{const r=new Record1900();if(!isNaN(a0!.v_kind)){r.v_kind=a0!.v_kind;}if(!isNaN(a0!.v_vx)){r.v_vx=a0!.v_vx;}if(!isNaN(a0!.v_vy)){r.v_vy=a0!.v_vy;}if(!isNaN(a0!.v_a)){r.v_a=a0!.v_a;}if(!isNaN(a0!.v_va)){r.v_va=a0!.v_va;}if(!isNaN(a0!.v_s)){r.v_s=a0!.v_s;}if(!isNaN(a0!.v_c)){r.v_c=a0!.v_c;}if(!isNaN(a0!.v_g)){r.v_g=a0!.v_g;}if(!isNaN(a0!.v_drag)){r.v_drag=a0!.v_drag;}if(!isNaN(a0!.v_bounce)){r.v_bounce=a0!.v_bounce;}if(a0!.has_v_rest){r.v_rest=a0!.v_rest;r.has_v_rest=true;}if(!isNaN(a0!.v_life)){r.v_life=a0!.v_life;}if(!isNaN(a0!.v_max)){r.v_max=a0!.v_max;}if(!isNaN(a0!.v_x)){r.v_x=a0!.v_x;}if(!isNaN(a0!.v_y)){r.v_y=a0!.v_y;}if(a0!.v_ramp!=null){r.v_ramp=a0!.v_ramp;}if(a0!.v_pts!=null){r.v_pts=a0!.v_pts;}if(a0!.has_v_dusted){r.v_dusted=a0!.v_dusted;r.has_v_dusted=true;}r.v_pts=a1;return r;}
function $get6053(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6054(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6055(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6056(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6057(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6058(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6060(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record1900|null{const r=new Record1900();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;return r;}
function $object6061(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record1900|null{const r=new Record1900();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;return r;}
function $get6062(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6063(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6064(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6065(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6066(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6067(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6068(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6069(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6070(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6071(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6072(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6073(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6074(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6075(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6076(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6077(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6081(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6082(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6083(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6086(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6087(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6088(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6090(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6091(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6092(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6095(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6096(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6097(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6100(a0:f64,a1:f64,a2:f64):Record1843{const r=new Record1843();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6101(a0:f64,a1:f64,a2:f64):Record1855{const r=new Record1855();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6103(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1900|null,a12:f64,a13:f64):Record1900|null{const r=new Record1900();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}if(a11!.v_pts!=null){r.v_pts=a11!.v_pts;}if(a11!.has_v_dusted){r.v_dusted=a11!.v_dusted;r.has_v_dusted=true;}r.v_life=a12;r.v_max=a13;return r;}
function $get6105(a:Array<Record1900|null>,i:f64):Record1900|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1900>(0);}
function $array6112(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6114(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6115(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6116(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6117(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6118(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6119():Record4092{const r=new Record4092();return r;}
let savedFx:Record4183=changetype<Record4183>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1274();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_sparks=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_size=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1032(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
