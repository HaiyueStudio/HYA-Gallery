// Native port of impacts/heavy-landing; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1771{v_length:f64=NaN;}
class Record2691{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1069{v_light:f64=NaN;v_body:f64=NaN;v_shade:f64=NaN;v_lip:f64=NaN;v_dust:f64=NaN;}
class Record863{v_jit:f64=NaN;v_steer:f64=NaN;v_step:Array<f64>=changetype<Array<f64>>(0);v_maxY:f64=NaN;v_d0:f64=NaN;}
class Record892{v_len:Array<f64>=changetype<Array<f64>>(0);v_dive:f64=NaN;v_maxY:f64=NaN;v_forks:f64=NaN;v_x0:Array<f64>=changetype<Array<f64>>(0);}
class Record3554{v_pts:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_kids:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);v_len:f64=NaN;v_t0:f64=NaN;}
class Record1007{v_sy:f64=NaN;v_ph:f64=NaN;v_brk:f64=NaN;v_lit:f64=NaN;v_maxY:f64=NaN;v_half:f64=NaN;}
class Record4028{v_length:f64=NaN;}
class Record1068{v_s:f64=NaN;v_pts:Array<f64>=changetype<Array<f64>>(0);v_life:f64=NaN;v_a:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_va:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_max:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_pvy:f64=NaN;}
class Record1281{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_stone:f64=NaN;v_seed:f64=NaN;}
class Record4388{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record4399{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record5006{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1068|null>=changetype<Array<Record1068|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record4399=$object5592()){(this.v_list = []);
(this.v_ground = ($nullish5593=support_opts_625.v_ground,($nullish5593==null?(support_fn628):$nullish5593)));}
add(support_b_635:Record1068|null=changetype<Record1068>(0)):void{let support_life_637:f64=($nullish5575=support_b_635!.v_life,(isNaN($nullish5575)?1.0:$nullish5575));
this.v_list.push($object5576(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1068|null=$get5578(this.v_list,support_i_649);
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
if(($logical5580=($logical5579=(support_b_651!.v_g <= f64(0.0)),$logical5579?true:(support_b_651!.v_y < f64(support_floor_653))),$logical5580?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical5581=(support_b_651!.v_bounce > f64(0.0)),$logical5581?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items5582=this.v_list;for(let $i5583:i32=0;$i5583<$items5582.length;$i5583++){let support_b_663:Record1068|null=$items5582[$i5583];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array5585(((($nullish5586=support_b_663!.v_ramp,($nullish5586==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5586))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get5587(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get5588(support_R_673,(f64(support_n_675) - f64(1.0))):$get5589(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get5590(support_R_673,(f64(support_n_675) - f64(3.0))):$get5591(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1848{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1860{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical5455:bool=false;
let $logical5464:f64=NaN;
let $logical5465:f64=NaN;
let $logical5484:bool=false;
let $nullish5492:f64=NaN;
let $nullish5493:f64=NaN;
let $logical5494:bool=false;
let $logical5495:bool=false;
let $logical5496:bool=false;
let $logical5497:bool=false;
let $logical5499:bool=false;
let $logical5501:bool=false;
let $logical5502:bool=false;
let $logical5538:bool=false;
let $logical5539:bool=false;
let $logical5540:bool=false;
let $logical5541:bool=false;
let $logical5542:bool=false;
let $logical5560:bool=false;
let $logical5562:f64=NaN;
let $logical5567:bool=false;
let $nullish5575:f64=NaN;
let $logical5579:bool=false;
let $logical5580:bool=false;
let $logical5581:bool=false;
let $nullish5584:Array<f64>=changetype<Array<f64>>(0);
let $nullish5586:Array<f64>=changetype<Array<f64>>(0);
let $nullish5593:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_far_1222:bool=false;
let scene_rings_1215:((a0:Writer,a1:bool)=>void)=changetype<((a0:Writer,a1:bool)=>void)>(0);
let scene_t_1213:f64=NaN;
let scene_PH_1168:f64=NaN;
let scene_LIT_1166:f64=NaN;
let scene_DUST_1164:f64=NaN;
let scene_cracks_1162:Array<Record3554>=changetype<Array<Record3554>>(0);
let scene_bits_1160:support_Class619=changetype<support_Class619>(0);
let scene_front_1158:Particles=changetype<Particles>(0);
let scene_back_1156:Particles=changetype<Particles>(0);
let scene_D_1154:f64=NaN;
let scene_R_1147:Rng=changetype<Rng>(0);
let scene_st_1145:Record1069=changetype<Record1069>(0);
let scene_C_1143:Array<f64>=changetype<Array<f64>>(0);
let shared_sa_1085:f64=NaN;
let shared_ca_1083:f64=NaN;
let shared_fade_1081:f64=NaN;
let shared_n_1079:f64=NaN;
let shared_r_1077:f64=NaN;
let shared_st_1075:Record1069=changetype<Record1069>(0);
let shared_b_1074:Record1068|null=changetype<Record1068>(0);
let shared_R_1063:Rng=changetype<Rng>(0);
let shared_ey_987:f64=NaN;
let shared_ex_985:f64=NaN;
let shared_f_983:f64=NaN;
let shared_d1_981:f64=NaN;
let shared_d0_974:f64=NaN;
let shared_y0_972:f64=NaN;
let shared_x0_970:f64=NaN;
let shared_col_952:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let shared_k_950:f64=NaN;
let shared_dark_948:f64=NaN;
let shared_hot_947:Array<f64>=changetype<Array<f64>>(0);
let shared_heat_946:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical5455=(numbers_t_415 <= f64(numbers_t0_416)),$logical5455?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5456((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object5457()):Array<Array<f64>|null>{const $bind5458:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind5458.v_jag)?0.22:$bind5458.v_jag);let shape_depth_485:f64=(isNaN($bind5458.v_depth)?5.0:$bind5458.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get5459(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind5461:Array<f64>|null=$get5460(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind5461![0];let shape_ay_498:f64=$bind5461![1];const $bind5463:Array<f64>|null=$get5462(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind5463![0];let shape_by_503:f64=$bind5463![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push5467(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical5464=shape_L_509,truth($logical5464)?$logical5464:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical5465=shape_L_509,truth($logical5465)?$logical5465:1.0)))))) * f64(shape_off_511))))],$get5466(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object5468()):Array<Array<Array<f64>|null>>{const $bind5469:Record514=$arg2;let shape_count_521:f64=(isNaN($bind5469.v_count)?3.0:$bind5469.v_count);let shape_len_523:f64=(isNaN($bind5469.v_len)?20.0:$bind5469.v_len);let shape_jag_525:f64=(isNaN($bind5469.v_jag)?0.3:$bind5469.v_jag);let shape_spread_527:f64=(isNaN($bind5469.v_spread)?0.9:$bind5469.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind5471:Array<f64>|null=$get5470(shape_path_519,shape_i_533);let shape_x_536:f64=$bind5471![0];let shape_y_538:f64=$bind5471![1];const $bind5473:Array<f64>|null=$get5472(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind5473![0];let shape_py_543:f64=$bind5473![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object5474(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from5479(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array5481((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get5482(support_R_707,(f64(support_n_709) - f64(2.0))):$get5483(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical5484=(support_r_739 <= f64(0.0)),$logical5484?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array5485((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get5486(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get5487(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get5488(support_R_750,(f64(support_n_752) - f64(3.0))):$get5489(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2691=$object5490()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array5491((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish5492=support_opts_786.v_a,(isNaN($nullish5492)?1.0:$nullish5492));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish5493=support_opts_786.v_glint,(isNaN($nullish5493)?-(1.0):$nullish5493));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical5497=($logical5495=($logical5494=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical5494?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical5495?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical5497?true:(($logical5496=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical5496?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get5498(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical5499=(support_glint_805 >= f64(0.0)),$logical5499?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get5500(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical5502=($logical5501=(support_u_816 >= f64(0.0)),$logical5501?(support_u_816 <= f64(1.0)):false),$logical5502?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_stone_836(shared_c_857:f64=NaN):Record1069{(shared_c_857 = hex(shared_c_857));
return $object5503(mix(scale(shared_c_857,1.35),WHITE,0.08),shared_c_857,scale(shared_c_857,0.64),mix(scale(shared_c_857,1.2),rgb(150.0,140.0,150.0),0.3),mix(scale(shared_c_857,1.55),WHITE,0.12));
return changetype<Record1069>(0);}
function shared_walk_838(shared_R_867:Rng=changetype<Rng>(0),shared_x_868:f64=NaN,shared_y_869:f64=NaN,shared_a_870:f64=NaN,shared_L_871:f64=NaN,$arg5:Record863=$object5504()):Array<Array<f64>|null>{const $bind5505:Record863=$arg5;let shared_jit_873:f64=(isNaN($bind5505.v_jit)?0.55:$bind5505.v_jit);let shared_steer_875:f64=(isNaN($bind5505.v_steer)?0.45:$bind5505.v_steer);let shared_step_877:Array<f64>=($bind5505.v_step==null?[2.0,4.0]:$bind5505.v_step);let shared_maxY_879:f64=(isNaN($bind5505.v_maxY)?Infinity:$bind5505.v_maxY);let shared_d0_881:f64=(isNaN($bind5505.v_d0)?0.0:$bind5505.v_d0);let shared_pts_883:Array<Array<f64>|null>=[[shared_x_868,shared_y_869,shared_d0_881]];
let shared_d_885:f64=0.0;let shared_cur_887:f64=shared_a_870;
while((shared_d_885 < f64((f64(shared_L_871) - f64(0.01))))){let shared_s_889:f64=Math.min((f64(shared_L_871) - f64(shared_d_885)),shared_R_867.range($get5506(shared_step_877,0.0),$get5507(shared_step_877,1.0)));
(shared_cur_887 += (f64(shared_R_867.range(-(shared_jit_873),shared_jit_873)) + f64((f64(((f64(shared_a_870) - f64(shared_cur_887)))) * f64(shared_steer_875)))));
(shared_x_868 += (f64(cos(shared_cur_887)) * f64(shared_s_889)));
(shared_y_869 = clamp((f64(shared_y_869) + f64((f64(sin(shared_cur_887)) * f64(shared_s_889)))),0.5,shared_maxY_879));
(shared_d_885 += shared_s_889);
shared_pts_883.push([shared_x_868,shared_y_869,(f64(shared_d0_881) + f64(shared_d_885))]);}
return shared_pts_883;
return changetype<Array<Array<f64>|null>>(0);}
function shared_makeCracks_840(shared_R_896:Rng=changetype<Rng>(0),shared_n_897:f64=NaN,$arg2:Record892=$object5509()):Array<Record3554>{const $bind5510:Record892=$arg2;let shared_len_899:Array<f64>=($bind5510.v_len==null?[14.0,40.0]:$bind5510.v_len);let shared_dive_901:f64=(isNaN($bind5510.v_dive)?0.85:$bind5510.v_dive);let shared_maxY_903:f64=(isNaN($bind5510.v_maxY)?22.0:$bind5510.v_maxY);let shared_forks_905:f64=(isNaN($bind5510.v_forks)?0.5:$bind5510.v_forks);let shared_x0_907:Array<f64>=($bind5510.v_x0==null?[1.0,5.0]:$bind5510.v_x0);let shared_out_909:Array<Record3554>=[];
{let shared_i_911:f64=0.0;for(;(shared_i_911 < f64(shared_n_897));shared_i_911++){let shared_side_913:f64=(truth((f64(shared_i_911) % f64(2.0)))?1.0:-(1.0));let shared_dip_915:f64=(f64(0.06) + f64((f64(pow(shared_R_896.next(),1.7)) * f64(shared_dive_901))));let shared_L_917:f64=(f64(shared_R_896.range($get5511(shared_len_899,0.0),$get5512(shared_len_899,1.0))) * f64(((f64(1.0) - f64((f64(((f64(0.5) * f64(shared_dip_915)))) / f64(((f64(shared_dive_901) + f64(0.06))))))))));
let shared_a_919:f64=((shared_side_913 > f64(0.0))?shared_dip_915:(f64(Math.PI) - f64(shared_dip_915)));let shared_pts_921:Array<Array<f64>|null>=shared_walk_838(shared_R_896,(f64(shared_side_913) * f64(shared_R_896.range($get5513(shared_x0_907,0.0),$get5514(shared_x0_907,1.0)))),shared_R_896.range(0.5,1.5),shared_a_919,shared_L_917,$object5515(shared_maxY_903));
let shared_c_923:Record3554=$object5516(shared_pts_921,shared_L_917,shared_R_896.range(0.0,0.035),[]);
{let shared_j_925:f64=2.0;for(;(shared_j_925 < f64((f64(shared_pts_921.length) - f64(1.0))));shared_j_925++)if(shared_R_896.chance((f64(shared_forks_905) * f64(0.4)))){const $bind5518:Array<f64>|null=$get5517(shared_pts_921,shared_j_925);let shared_fx_928:f64=$bind5518![0];let shared_fy_930:f64=$bind5518![1];let shared_fd_932:f64=$bind5518![2];
shared_c_923.v_kids.push(shared_walk_838(shared_R_896,shared_fx_928,shared_fy_930,(f64(shared_a_919) + f64((f64(shared_R_896.sign()) * f64(shared_R_896.range(0.45,1.0))))),(f64(shared_R_896.range(3.0,9.0)) * f64(((f64(1.0) - f64((f64(((f64(0.5) * f64(shared_j_925)))) / f64(shared_pts_921.length))))))),$object5519(shared_maxY_903,shared_fd_932,0.7,[1.5,3.0])));}}
shared_out_909.push(shared_c_923);}}
return shared_out_909;
return changetype<Array<Record3554>>(0);}
function shared_drawCracks_842(shared_p_943:Writer=changetype<Writer>(0),shared_cracks_944:Array<Record3554>=changetype<Array<Record3554>>(0),shared_g_945:((a0:Record3554)=>f64)=changetype<((a0:Record3554)=>f64)>(0),$arg3:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg4:Array<f64>=changetype<Array<f64>>(0),$arg5:f64=NaN,shared_lip_949:f64=NaN,$arg7:f64=1.0):void{shared_heat_946=$arg3;shared_hot_947=$arg4;shared_dark_948=$arg5;shared_k_950=$arg7;if((shared_k_950 <= f64(0.0)))return;
shared_col_952=shared_fn956;
{const $items5522=shared_cracks_944;for(let $i5523:i32=0;$i5523<$items5522.length;$i5523++){let shared_c_961:Record3554=$items5522[$i5523];{let shared_G_963:f64=shared_g_945(shared_c_961);
if((shared_G_963 <= f64(0.0)))continue;
{const $items5524=$spread5526(shared_c_961.v_pts,shared_c_961.v_kids);for(let $i5525:i32=0;$i5525<$items5524.length;$i5525++){let shared_path_965:Array<Array<f64>|null>=$items5524[$i5525];{{let shared_i_967:f64=1.0;for(;(shared_i_967 < f64(shared_path_965.length));shared_i_967++){const $bind5528:Array<f64>|null=$get5527(shared_path_965,(f64(shared_i_967) - f64(1.0)));shared_x0_970=$bind5528![0];shared_y0_972=$bind5528![1];shared_d0_974=$bind5528![2];const $bind5530:Array<f64>|null=$get5529(shared_path_965,shared_i_967);let shared_x1_977:f64=$bind5530![0];let shared_y1_979:f64=$bind5530![1];shared_d1_981=$bind5530![2];
if((shared_d0_974 >= f64(shared_G_963)))break;
shared_f_983=((shared_d1_981 > f64(shared_G_963))?(f64(((f64(shared_G_963) - f64(shared_d0_974)))) / f64(((f64(shared_d1_981) - f64(shared_d0_974))))):1.0);shared_ex_985=(f64(shared_x0_970) + f64((f64(((f64(shared_x1_977) - f64(shared_x0_970)))) * f64(shared_f_983))));shared_ey_987=(f64(shared_y0_972) + f64((f64(((f64(shared_y1_979) - f64(shared_y0_972)))) * f64(shared_f_983))));
shared_p_943.lineAlpha(shared_x0_970,(f64(shared_y0_972) + f64(1.0)),shared_ex_985,(f64(shared_ey_987) + f64(1.0)),shared_lip_949,shared_fn991);
shared_p_943.lineFn(shared_x0_970,shared_y0_972,shared_ex_985,shared_ey_987,shared_fn996,shared_k_950);
let shared_h_999:f64=shared_heat_946(shared_d0_974);
if((shared_h_999 > f64(0.12)))shared_p_943.glow((f64(((f64(shared_x0_970) + f64(shared_ex_985)))) / f64(2.0)),(f64(((f64(shared_y0_972) + f64(shared_ey_987)))) / f64(2.0)),(f64(4.0) + f64((f64(shared_h_999) * f64(4.0)))),$get5531(shared_hot_947,2.0),(f64((f64(0.22) * f64(shared_h_999))) * f64(shared_k_950)));}}}}}}}}}
function shared_fn956(shared_d_957:f64=NaN):f64{let shared_h_959:f64=shared_heat_946(shared_d_957);
return ((shared_h_959 > f64(0.75))?$get5532(shared_hot_947,0.0):((shared_h_959 > f64(0.5))?$get5533(shared_hot_947,1.0):((shared_h_959 > f64(0.3))?$get5534(shared_hot_947,2.0):((shared_h_959 > f64(0.12))?$get5535(shared_hot_947,3.0):shared_dark_948))));
return NaN;}
function shared_fn991(shared_u_992:f64=NaN):f64{return (((rand(round((f64(shared_x0_970) + f64((f64(((f64(shared_ex_985) - f64(shared_x0_970)))) * f64(shared_u_992))))),round((f64(shared_y0_972) + f64((f64(((f64(shared_ey_987) - f64(shared_y0_972)))) * f64(shared_u_992))))),5.0) < f64(0.3))?(f64(shared_k_950) * f64(0.8)):0.0));
return NaN;}
function shared_fn996(shared_u_997:f64=NaN):f64{return shared_col_952((f64(shared_d0_974) + f64((f64((f64(((f64(shared_d1_981) - f64(shared_d0_974)))) * f64(shared_f_983))) * f64(shared_u_997)))));
return NaN;}
function shared_dustRing_844(shared_p_1011:Writer=changetype<Writer>(0),shared_cx_1012:f64=NaN,shared_cy_1013:f64=NaN,shared_r_1014:f64=NaN,shared_w_1015:f64=NaN,shared_k_1016:f64=NaN,shared_c_1017:f64=NaN,$arg7:Record1007=$object5536()):void{const $bind5537:Record1007=$arg7;let shared_sy_1019:f64=(isNaN($bind5537.v_sy)?1.0:$bind5537.v_sy);let shared_ph_1021:f64=(isNaN($bind5537.v_ph)?0.0:$bind5537.v_ph);let shared_brk_1023:f64=(isNaN($bind5537.v_brk)?0.0:$bind5537.v_brk);let shared_lit_1025:f64=(isNaN($bind5537.v_lit)?0.35:$bind5537.v_lit);let shared_maxY_1027:f64=(isNaN($bind5537.v_maxY)?Infinity:$bind5537.v_maxY);let shared_half_1029:f64=(isNaN($bind5537.v_half)?0.0:$bind5537.v_half);if(($logical5538=(shared_k_1016 <= f64(0.01)),$logical5538?true:(shared_r_1014 <= f64(0.0))))return;
let shared_W_1031:f64=(f64(shared_w_1015) * f64(1.6));let shared_lite_1033:f64=mix(shared_c_1017,WHITE,shared_lit_1025);
{let shared_y_1035:f64=(f64(Math.floor((f64(shared_cy_1013) - f64((f64(((f64(shared_r_1014) + f64(shared_W_1031)))) * f64(shared_sy_1019)))))) - f64(1.0));for(;(shared_y_1035 <= f64(Math.min((f64(shared_maxY_1027) - f64(1.0)),(f64(Math.ceil((f64(shared_cy_1013) + f64((f64(((f64(shared_r_1014) + f64(shared_W_1031)))) * f64(shared_sy_1019)))))) + f64(1.0)))));shared_y_1035++){let shared_x_1037:f64=(f64(Math.floor((f64((f64(shared_cx_1012) - f64(shared_r_1014))) - f64(shared_W_1031)))) - f64(1.0));for(;(shared_x_1037 <= f64((f64(Math.ceil((f64((f64(shared_cx_1012) + f64(shared_r_1014))) + f64(shared_W_1031)))) + f64(1.0))));shared_x_1037++){let shared_dx_1039:f64=(f64((f64(shared_x_1037) + f64(0.5))) - f64(shared_cx_1012));let shared_dy_1041:f64=(f64(((f64((f64(shared_y_1035) + f64(0.5))) - f64(shared_cy_1013)))) / f64(shared_sy_1019));let shared_d_1043:f64=hypot(shared_dx_1039,shared_dy_1041);let shared_g_1045:f64=atan2(shared_dy_1041,shared_dx_1039);
if(($logical5541=(($logical5539=(shared_half_1029 < f64(0.0)),$logical5539?(shared_dy_1041 >= f64(0.0)):false)),$logical5541?true:(($logical5540=(shared_half_1029 > f64(0.0)),$logical5540?(shared_dy_1041 < f64(0.0)):false))))continue;
let shared_lumpy_1047:f64=(f64((f64((f64(0.6) + f64((f64(0.3) * f64(sin((f64((f64(5.0) * f64(shared_g_1045))) + f64(shared_ph_1021)))))))) + f64((f64(0.18) * f64(sin((f64((f64(11.0) * f64(shared_g_1045))) + f64((f64(shared_ph_1021) * f64(2.1)))))))))) + f64((f64(0.12) * f64(sin((f64((f64(17.0) * f64(shared_g_1045))) + f64((f64(shared_ph_1021) * f64(0.7)))))))));
let shared_wt_1049:f64=(f64(shared_w_1015) * f64(shared_lumpy_1047));let shared_off_1051:f64=Math.abs((f64((f64(shared_d_1043) - f64(shared_r_1014))) - f64((f64((f64(shared_w_1015) * f64(0.25))) * f64(sin((f64((f64(7.0) * f64(shared_g_1045))) + f64(shared_ph_1021))))))));
if((shared_off_1051 >= f64(shared_wt_1049)))continue;
let shared_tear_1053:f64=((shared_brk_1023 > f64(0.0))?clamp((f64(((f64((f64(0.55) + f64((f64(0.45) * f64(sin((f64((f64(6.0) * f64(shared_g_1045))) + f64((f64(shared_ph_1021) * f64(1.7)))))))))) - f64(shared_brk_1023)))) / f64(0.25))):1.0);
let shared_a_1055:f64=(f64((f64(shared_k_1016) * f64(((f64(1.0) - f64(pow((f64(shared_off_1051) / f64(shared_wt_1049)),2.0))))))) * f64(shared_tear_1053));
if((shared_a_1055 > f64(0.01)))shared_p_1011.blend(shared_x_1037,shared_y_1035,(($logical5542=(shared_dy_1041 < f64(0.0)),$logical5542?(shared_d_1043 > f64((f64(shared_r_1014) - f64((f64(shared_wt_1049) * f64(0.3)))))):false)?shared_lite_1033:shared_c_1017),shared_a_1055);}}}}
function shared_fn1062($arg0:Rng=changetype<Rng>(0),shared_n_1064:f64=6.0):Array<f64>{shared_R_1063=$arg0;return $from5545(shared_n_1064,shared_fn1067);
return changetype<Array<f64>>(0);}
function shared_fn1067():f64{return shared_R_1063.range(0.7,1.12);
return NaN;}
function shared_rock_846(shared_p_1073:Writer=changetype<Writer>(0),$arg1:Record1068|null=changetype<Record1068>(0),$arg2:Record1069=changetype<Record1069>(0)):void{shared_b_1074=$arg1;shared_st_1075=$arg2;shared_r_1077=(f64(0.75) + f64((f64(shared_b_1074!.v_s) * f64(0.8))));shared_n_1079=shared_b_1074!.v_pts.length;shared_fade_1081=Math.min(1.0,(f64(shared_b_1074!.v_life) / f64(0.5)));shared_ca_1083=cos(shared_b_1074!.v_a);shared_sa_1085=sin(shared_b_1074!.v_a);
shared_p_1073.shade((f64((f64(shared_b_1074!.v_x) - f64(shared_r_1077))) - f64(2.0)),(f64((f64(shared_b_1074!.v_y) - f64(shared_r_1077))) - f64(2.0)),(f64((f64(shared_b_1074!.v_x) + f64(shared_r_1077))) + f64(2.0)),(f64((f64(shared_b_1074!.v_y) + f64(shared_r_1077))) + f64(2.0)),shared_fn1091);}
function shared_fn1091(shared_x_1092:f64=NaN,shared_y_1093:f64=NaN,shared_out_1094:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_1096:f64=(f64(shared_x_1092) - f64(shared_b_1074!.v_x));let shared_dy_1098:f64=(f64(shared_y_1093) - f64(shared_b_1074!.v_y));let shared_u_1100:f64=(f64((f64(shared_dx_1096) * f64(shared_ca_1083))) + f64((f64(shared_dy_1098) * f64(shared_sa_1085))));let shared_v_1102:f64=(f64((f64(-(shared_dx_1096)) * f64(shared_sa_1085))) + f64((f64(shared_dy_1098) * f64(shared_ca_1083))));let shared_d_1104:f64=hypot(shared_u_1100,shared_v_1102);
let shared_ang_1106:f64=atan2(shared_v_1102,shared_u_1100);
if((shared_ang_1106 < f64(0.0)))(shared_ang_1106 += TAU);
let shared_f_1108:f64=(f64(((f64(shared_ang_1106) / f64(TAU)))) * f64(shared_n_1079));let shared_i_1110:f64=(f64(Math.floor(shared_f_1108)) % f64(shared_n_1079));let shared_w_1112:f64=(f64(shared_f_1108) - f64(Math.floor(shared_f_1108)));let shared_edge_1114:f64=(f64(shared_r_1077) * f64(((f64((f64($get5546(shared_b_1074!.v_pts,shared_i_1110)) * f64(((f64(1.0) - f64(shared_w_1112)))))) + f64((f64($get5547(shared_b_1074!.v_pts,(f64(((f64(shared_i_1110) + f64(1.0)))) % f64(shared_n_1079)))) * f64(shared_w_1112)))))));
if((shared_d_1104 > f64((f64(shared_edge_1114) + f64(0.85)))))return NaN;
(shared_out_1094.a = shared_fade_1081);
if((shared_d_1104 > f64(shared_edge_1114)))return shared_OUTLINE_850;
let shared_lit_1116:f64=cos((f64((f64((f64(((f64(((f64(shared_i_1110) + f64(0.5)))) / f64(shared_n_1079)))) * f64(TAU))) + f64(shared_b_1074!.v_a))) - f64(shared_LIGHT_852)));
if((shared_d_1104 < f64((f64(shared_edge_1114) * f64(0.42)))))return ((shared_lit_1116 > f64(0.55))?shared_st_1075.v_light:shared_st_1075.v_body);
return ((shared_lit_1116 > f64(0.35))?shared_st_1075.v_light:((shared_lit_1116 < f64(-(0.4)))?shared_st_1075.v_shade:shared_st_1075.v_body));
return NaN;}
function scene_dent_1118(scene_p_1126:Writer=changetype<Writer>(0),scene_st_1127:Record1069=changetype<Record1069>(0),scene_k_1128:f64=NaN):void{{let scene_x_1130:f64=-(10.0);for(;(scene_x_1130 <= f64(9.0));scene_x_1130++){let scene_q_1132:f64=(f64(Math.abs((f64(scene_x_1130) + f64(0.5)))) / f64(10.0));let scene_dep_1134:f64=round((f64(1.8) * f64(((f64(1.0) - f64((f64(scene_q_1132) * f64(scene_q_1132))))))));
if((scene_q_1132 < f64(0.82))){{let scene_y_1136:f64=0.0;for(;(scene_y_1136 < f64(scene_dep_1134));scene_y_1136++)scene_p_1126.dot(scene_x_1130,scene_y_1136,shared_SOOT_848,scene_k_1128);}
scene_p_1126.dot(scene_x_1130,scene_dep_1134,scene_st_1127.v_lip,scene_k_1128);}else scene_p_1126.dot(scene_x_1130,-(1.0),((scene_q_1132 > f64(0.92))?scene_st_1127.v_light:scene_st_1127.v_lip),scene_k_1128);}}}
function scene_create_1120(scene_o_1141:Record1281=changetype<Record1281>(0)):Record5006{scene_C_1143=fit(scene_o_1141.v_palette,7.0);scene_st_1145=shared_stone_836(scene_o_1141.v_stone);scene_R_1147=new Rng(scene_o_1141.v_seed);let scene_floor_1149:((a0:f64)=>f64)=scene_fn1152;scene_D_1154=1.6;
scene_back_1156=new Particles(scene_R_1147,scene_floor_1149,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],0);scene_front_1158=new Particles(scene_R_1147,scene_floor_1149,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],0);
scene_bits_1160=new support_Class619($object5550(scene_floor_1149));scene_cracks_1162=shared_makeCracks_840(scene_R_1147,6.0,$object5551([8.0,20.0],0.7,12.0,0.4,[2.0,6.0]));
scene_DUST_1164=mix(scene_st_1145.v_dust,$get5552(scene_C_1143,5.0),0.4);scene_LIT_1166=mix(scene_DUST_1164,WHITE,0.3);scene_PH_1168=scene_R_1147.range(0.0,TAU);
let scene_ring_1170:((a0:f64,a1:f64,a2:f64,a3:Array<f64>,a4:f64)=>void)=scene_fn1178;
scene_ring_1170(20.0,140.0,190.0,[2.2,3.4],0.01);
scene_ring_1170(18.0,70.0,110.0,[3.4,5.4],0.12);
{let scene_i_1193:f64=0.0;for(;(scene_i_1193 < f64(12.0));scene_i_1193++){let scene_s_1195:f64=scene_R_1147.sign();let scene_up_1197:bool=(scene_i_1193 < f64(6.0));
((truth((f64(scene_i_1193) % f64(2.0)))?scene_front_1158:scene_back_1156)).spawn(5.0,(f64(scene_s_1195) * f64(scene_R_1147.range(2.0,10.0))),-(scene_R_1147.range(1.0,4.0)),(f64((f64(scene_s_1195) * f64(scene_R_1147.range(10.0,35.0)))) * f64(((scene_up_1197?0.6:1.0)))),-(((scene_up_1197?scene_R_1147.range(25.0,60.0):scene_R_1147.range(4.0,12.0)))),scene_R_1147.range(0.55,0.9),(scene_R_1147.chance(0.5)?scene_LIT_1166:scene_DUST_1164),scene_R_1147.range(3.0,5.0),scene_R_1147.range(0.02,0.1));}}
{let scene_i_1199:f64=0.0;for(;(scene_i_1199 < f64(12.0));scene_i_1199++){let scene_s_1201:f64=scene_R_1147.sign();let scene_v_1203:f64=scene_R_1147.range(50.0,130.0);
scene_bits_1160.add($object5553(support_B_617.v_CHUNK,(f64(scene_s_1201) * f64(scene_R_1147.range(3.0,8.0))),-(1.0),(f64(scene_s_1201) * f64(scene_v_1203)),-(scene_R_1147.range(140.0,230.0)),1.0,0.5,0.55,scene_R_1147.range(1.0,1.45),scene_R_1147.range(0.0,TAU),(f64(scene_s_1201) * f64(scene_R_1147.range(8.0,16.0))),(scene_R_1147.chance(0.3)?2.0:1.0),shared_rockShape_1057(scene_R_1147,6.0)));}}
{let scene_i_1205:f64=0.0;for(;(scene_i_1205 < f64(24.0));scene_i_1205++){let scene_s_1207:f64=scene_R_1147.sign();let scene_a_1209:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_s_1207) * f64(scene_R_1147.range(0.3,1.2)))));let scene_v_1211:f64=scene_R_1147.range(60.0,170.0);
scene_front_1158.spawn(11.0,(f64(scene_s_1207) * f64(scene_R_1147.range(2.0,7.0))),-(1.0),(f64(cos(scene_a_1209)) * f64(scene_v_1211)),(f64(sin(scene_a_1209)) * f64(scene_v_1211)),scene_R_1147.range(0.6,1.1),[scene_st_1145.v_light,scene_st_1145.v_body,scene_st_1145.v_lip][i32(Math.floor(scene_R_1147.next()*[scene_st_1145.v_light,scene_st_1145.v_body,scene_st_1145.v_lip].length))],(scene_R_1147.chance(0.3)?2.0:1.0));}}
scene_t_1213=0.0;
scene_rings_1215=scene_fn1220;
return $object5554(scene_fn1248,scene_fn1256,scene_fn1270);
return changetype<Record5006>(0);}
function scene_fn1152($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1178(scene_n_1179:f64=NaN,scene_v0_1180:f64=NaN,scene_v1_1181:f64=NaN,scene_size_1182:Array<f64>=changetype<Array<f64>>(0),scene_delay_1183:f64=NaN):void{{let scene_i_1185:f64=0.0;for(;(scene_i_1185 < f64(scene_n_1179));scene_i_1185++){let scene_g_1187:f64=(f64((f64(((f64(scene_i_1185) / f64(scene_n_1179)))) * f64(TAU))) + f64(scene_R_1147.range(-(0.1),0.1)));let scene_v_1189:f64=scene_R_1147.range(scene_v0_1180,scene_v1_1181);let scene_far_1191:bool=(sin(scene_g_1187) < f64(0.0));
((scene_far_1191?scene_back_1156:scene_front_1158)).spawn(5.0,(f64(cos(scene_g_1187)) * f64(4.0)),(f64((f64(sin(scene_g_1187)) * f64(0.7))) - f64(1.0)),(f64(cos(scene_g_1187)) * f64(scene_v_1189)),(f64((f64((f64(sin(scene_g_1187)) * f64(scene_v_1189))) * f64(0.16))) - f64(scene_R_1147.range(2.0,10.0))),scene_R_1147.range(0.45,0.8),(scene_R_1147.chance(0.45)?scene_LIT_1166:scene_DUST_1164),scene_R_1147.range($get5555(scene_size_1182,0.0),$get5556(scene_size_1182,1.0)),(f64(scene_delay_1183) + f64(scene_R_1147.range(0.0,0.03))));}}}
function scene_fn1220(scene_p_1221:Writer=changetype<Writer>(0),$arg1:bool=false):void{scene_far_1222=$arg1;{const $items5557=[[0.01,0.45,58.0,4.5,0.75,1.0],[0.12,0.85,42.0,6.0,0.8,0.0]];for(let $i5558:i32=0;$i5558<$items5557.length;$i5558++){const $bind5559:Array<f64>=$items5557[$i5558];let scene_t0_1225:f64=$bind5559[0];let scene_dur_1227:f64=$bind5559[1];let scene_r1_1229:f64=$bind5559[2];let scene_w_1231:f64=$bind5559[3];let scene_k0_1233:f64=$bind5559[4];let scene_edge_1235:f64=$bind5559[5];{let scene_g_1237:f64=(f64(((f64(scene_t_1213) - f64(scene_t0_1225)))) / f64(scene_dur_1227));
if(($logical5560=(scene_g_1237 <= f64(0.0)),$logical5560?true:(scene_g_1237 >= f64(1.0))))continue;
let scene_r_1239:f64=(f64(6.0) + f64((f64(scene_r1_1229) * f64(ease_outCubic(scene_g_1237)))));
shared_dustRing_844(scene_p_1221,0.0,0.0,scene_r_1239,(f64(scene_w_1231) * f64(((f64(1.0) + f64(scene_g_1237))))),(f64((f64(scene_k0_1233) * f64(pow((f64(1.0) - f64(scene_g_1237)),1.2)))) * f64(Math.min(1.0,(f64(scene_g_1237) / f64(0.06))))),scene_DUST_1164,$object5561(0.2,(f64(scene_PH_1168) + f64((f64(scene_t0_1225) * f64(10.0)))),(f64(scene_g_1237) * f64(0.8)),(scene_far_1222?-(1.0):1.0)));
if(($logical5562=scene_edge_1235,truth($logical5562)?(scene_g_1237 < f64(0.75)):false))support_band_609(scene_p_1221,0.0,0.5,(f64(scene_r_1239) + f64(2.0)),0.2,Math.max(1.0,(f64(2.5) * f64(((f64(1.0) - f64(scene_g_1237)))))),(f64(1.1) - f64((f64(scene_g_1237) / f64(0.75)))),[scene_st_1145.v_body,scene_st_1145.v_light,scene_LIT_1166,WHITE],scene_fn1243);}}}}
function scene_fn1243(scene_a_1244:f64=NaN):bool{return ((sin(scene_a_1244) < f64(0.0)) == scene_far_1222);
return false;}
function scene_fn1248(scene_dt_1249:f64=NaN):void{(scene_t_1213 += scene_dt_1249);
{const $items5563=scene_bits_1160.v_list;for(let $i5564:i32=0;$i5564<$items5563.length;$i5564++){let scene_b_1251:Record1068|null=$items5563[$i5564];(scene_b_1251!.v_pvy = scene_b_1251!.v_vy);}}
scene_bits_1160.update(scene_dt_1249);
{const $items5565=scene_bits_1160.v_list;for(let $i5566:i32=0;$i5566<$items5565.length;$i5566++){let scene_b_1253:Record1068|null=$items5565[$i5566];if(($logical5567=(scene_b_1253!.v_pvy > f64(80.0)),$logical5567?(scene_b_1253!.v_vy <= f64(0.0)):false)){scene_front_1158.spawn(5.0,scene_b_1253!.v_x,-(0.5),(f64(scene_R_1147.sign()) * f64(scene_R_1147.range(6.0,20.0))),-(scene_R_1147.range(2.0,10.0)),scene_R_1147.range(0.25,0.45),scene_DUST_1164,scene_R_1147.range(1.0,1.8));
(scene_b_1253!.v_pvy = 0.0);}}}
scene_back_1156.update(scene_dt_1249);
scene_front_1158.update(scene_dt_1249);}
function scene_fn1256(scene_p_1257:Writer=changetype<Writer>(0)):void{let scene_fade_1259:f64=(f64(1.0) - f64(smooth((f64(scene_D_1154) - f64(0.5)),(f64(scene_D_1154) - f64(0.1)),scene_t_1213)));
scene_dent_1118(scene_p_1257,scene_st_1145,scene_fade_1259);
shared_drawCracks_842(scene_p_1257,scene_cracks_1162,scene_fn1263,scene_fn1267,[WHITE,WHITE,WHITE,WHITE],shared_SOOT_848,scene_st_1145.v_light,scene_fade_1259);
scene_rings_1215(scene_p_1257,true);
scene_back_1156.draw();}
function scene_fn1263(scene_c_1264:Record3554=changetype<Record3554>(0)):f64{return (f64(scene_c_1264.v_len) * f64(ease_outCubic(clamp((f64(((f64(scene_t_1213) - f64(scene_c_1264.v_t0)))) / f64(0.08))))));
return NaN;}
function scene_fn1267($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1270(scene_p_1271:Writer=changetype<Writer>(0)):void{scene_rings_1215(scene_p_1271,false);
scene_front_1158.draw();
{const $items5568=scene_bits_1160.v_list;for(let $i5569:i32=0;$i5569<$items5568.length;$i5569++){let scene_b_1273:Record1068|null=$items5568[$i5569];shared_rock_846(scene_p_1271,scene_b_1273,scene_st_1145);}}
if((scene_t_1213 < f64(0.035)))scene_p_1271.ellipseColor(0.0,0.0,15.0,2.5,scene_fn1277);else if((scene_t_1213 < f64(0.07))){let scene_x_1280:f64=-(22.0);for(;(scene_x_1280 <= f64(22.0));scene_x_1280++)scene_p_1271.dot(scene_x_1280,0.0,((Math.abs(scene_x_1280) < f64(10.0))?WHITE:$get5570(scene_C_1143,5.0)),(f64(1.0) - f64((f64(Math.abs(scene_x_1280)) / f64(24.0)))));}
if((scene_t_1213 < f64(0.12)))scene_p_1271.glowLine(-(20.0),0.0,20.0,0.0,8.0,$get5571(scene_C_1143,6.0),(f64(0.45) * f64(((f64(1.0) - f64((f64(scene_t_1213) / f64(0.12))))))));}
function scene_fn1277(scene_d_1278:f64=NaN,$arg1:f64=NaN):f64{return (((scene_d_1278 < f64(0.55))?WHITE:$get5572(scene_C_1143,6.0)));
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
let support_PF_615:Record1848=$object5573(1.0,2.0,4.0);
let support_B_617:Record1860=$object5574(0.0,1.0,2.0);
let shared_SOOT_848:f64=hex(-15594995.0);
let shared_OUTLINE_850:f64=hex(-14543846.0);
let shared_LIGHT_852:f64=atan2(-(1.0),-(1.0));
let shared_rockShape_1057:((a0:Rng,a1:f64)=>Array<f64>)=shared_fn1062;
function $array5456(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5457():Record473{const r=new Record473();return r;}
function $get5459(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5460(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5462(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5466(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push5467(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5468():Record514{const r=new Record514();return r;}
function $get5470(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5472(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5474(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5477(a0:f64):Record1771{const r=new Record1771();r.v_length=a0;return r;}
function $from5479(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5481(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5482(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5483(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5485(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5486(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5487(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5488(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5489(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5490():Record2691{const r=new Record2691();return r;}
function $array5491(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5498(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5500(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5503(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1069{const r=new Record1069();r.v_light=a0;r.v_body=a1;r.v_shade=a2;r.v_dust=a3;r.v_lip=a4;return r;}
function $object5504():Record863{const r=new Record863();return r;}
function $get5506(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5507(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5509():Record892{const r=new Record892();return r;}
function $get5511(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5512(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5513(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5514(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5515(a0:f64):Record863{const r=new Record863();r.v_maxY=a0;return r;}
function $object5516(a0:Array<Array<f64>|null>,a1:f64,a2:f64,a3:Array<Array<Array<f64>|null>>):Record3554{const r=new Record3554();r.v_pts=a0;r.v_len=a1;r.v_t0=a2;r.v_kids=a3;return r;}
function $get5517(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5519(a0:f64,a1:f64,a2:f64,a3:Array<f64>):Record863{const r=new Record863();r.v_maxY=a0;r.v_d0=a1;r.v_jit=a2;r.v_step=a3;return r;}
function $spread5526(a0:Array<Array<f64>|null>,a1:Array<Array<Array<f64>|null>>):Array<Array<Array<f64>|null>>{const r=new Array<Array<Array<f64>|null>>();r.push(a0);for(let i:i32=0;i<a1.length;i++)r.push(a1[i]);return r;}
function $get5527(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5529(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5531(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5532(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5533(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5534(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5535(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5536():Record1007{const r=new Record1007();return r;}
function $object5543(a0:f64):Record4028{const r=new Record4028();r.v_length=a0;return r;}
function $from5545(n:f64,cb:(()=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $get5546(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5547(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5548(a0:Rng,a1:((a0:f64)=>f64)):Record4388{const r=new Record4388();r.v_rng=a0;r.v_ground=a1;return r;}
function $object5549(a0:Rng,a1:((a0:f64)=>f64)):Record4388{const r=new Record4388();r.v_rng=a0;r.v_ground=a1;return r;}
function $object5550(a0:((a0:f64)=>f64)):Record4399{const r=new Record4399();r.v_ground=a0;return r;}
function $object5551(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:Array<f64>):Record892{const r=new Record892();r.v_len=a0;r.v_dive=a1;r.v_maxY=a2;r.v_forks=a3;r.v_x0=a4;return r;}
function $get5552(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5553(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Array<f64>):Record1068|null{const r=new Record1068();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_pts=a12;return r;}
function $object5554(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record5006{const r=new Record5006();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get5555(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5556(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5561(a0:f64,a1:f64,a2:f64,a3:f64):Record1007{const r=new Record1007();r.v_sy=a0;r.v_ph=a1;r.v_brk=a2;r.v_half=a3;return r;}
function $get5570(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5571(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5572(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5573(a0:f64,a1:f64,a2:f64):Record1848{const r=new Record1848();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5574(a0:f64,a1:f64,a2:f64):Record1860{const r=new Record1860();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5576(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1068|null,a12:f64,a13:f64):Record1068|null{const r=new Record1068();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(a11!.v_pts!=null){r.v_pts=a11!.v_pts;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}if(!isNaN(a11!.v_pvy)){r.v_pvy=a11!.v_pvy;}r.v_life=a12;r.v_max=a13;return r;}
function $get5578(a:Array<Record1068|null>,i:f64):Record1068|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1068>(0);}
function $array5585(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5587(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5588(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5589(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5590(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5591(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5592():Record4399{const r=new Record4399();return r;}
let savedFx:Record5006=changetype<Record5006>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1281();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_stone=PARAM[23];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1120(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
