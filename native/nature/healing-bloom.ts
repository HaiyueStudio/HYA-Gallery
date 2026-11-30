// Native port of nature/healing-bloom; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1681{v_length:f64=NaN;}
class Record2601{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1188{v_palette:Array<f64>=changetype<Array<f64>>(0);v_petal:Array<f64>=changetype<Array<f64>>(0);v_heart:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3519{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3560{v_length:f64=NaN;}
class Record3566{v_az:f64=NaN;v_off:f64=NaN;v_gone:bool=false;has_v_gone:bool=false;v_at:f64=NaN;}
class Record3730{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record4142{v_x:f64=NaN;v_y:f64=NaN;v_t0:f64=NaN;v_life:f64=NaN;v_L:f64=NaN;v_seed:f64=NaN;}
class Record4330{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_fl:f64=NaN;v_vf:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;}
class support_Class619{v_list:Array<Record1815|null>=changetype<Array<Record1815|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1780=$object6088()){(this.v_list = []);
(this.v_ground = ($nullish6089=support_opts_625.v_ground,($nullish6089==null?(support_fn628):$nullish6089)));}
add(support_b_635:Record1815|null=changetype<Record1815>(0)):void{let support_life_637:f64=($nullish6071=support_b_635!.v_life,(isNaN($nullish6071)?1.0:$nullish6071));
this.v_list.push($object6072(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1815|null=$get6074(this.v_list,support_i_649);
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
if(($logical6076=($logical6075=(support_b_651!.v_g <= f64(0.0)),$logical6075?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6076?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6077=(support_b_651!.v_bounce > f64(0.0)),$logical6077?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6078=this.v_list;for(let $i6079:i32=0;$i6079<$items6078.length;$i6079++){let support_b_663:Record1815|null=$items6078[$i6079];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6081(((($nullish6082=support_b_663!.v_ramp,($nullish6082==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6082))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6083(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6084(support_R_673,(f64(support_n_675) - f64(1.0))):$get6085(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6086(support_R_673,(f64(support_n_675) - f64(3.0))):$get6087(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1758{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1770{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1815{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1780{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5851:bool=false;
let $logical5860:f64=NaN;
let $logical5861:f64=NaN;
let $logical5880:bool=false;
let $nullish5888:f64=NaN;
let $nullish5889:f64=NaN;
let $logical5890:bool=false;
let $logical5891:bool=false;
let $logical5892:bool=false;
let $logical5893:bool=false;
let $logical5895:bool=false;
let $logical5897:bool=false;
let $logical5898:bool=false;
let $logical5899:f64=NaN;
let $logical5900:f64=NaN;
let $logical5901:f64=NaN;
let $logical5903:bool=false;
let $logical5904:bool=false;
let $logical5905:bool=false;
let $logical5910:bool=false;
let $logical5911:bool=false;
let $logical5912:bool=false;
let $logical5913:bool=false;
let $logical5916:bool=false;
let $logical5917:bool=false;
let $logical5918:bool=false;
let $logical5919:bool=false;
let $logical5922:bool=false;
let $logical5923:bool=false;
let $logical5924:bool=false;
let $logical5948:bool=false;
let $logical5949:bool=false;
let $logical5956:bool=false;
let $logical5969:bool=false;
let $logical5970:bool=false;
let $logical5973:bool=false;
let $logical5974:bool=false;
let $logical5981:bool=false;
let $logical5992:bool=false;
let $logical6003:bool=false;
let $logical6016:bool=false;
let $logical6021:bool=false;
let $logical6029:bool=false;
let $logical6030:bool=false;
let $logical6031:bool=false;
let $logical6043:bool=false;
let $nullish6071:f64=NaN;
let $logical6075:bool=false;
let $logical6076:bool=false;
let $logical6077:bool=false;
let $nullish6080:Array<f64>=changetype<Array<f64>>(0);
let $nullish6082:Array<f64>=changetype<Array<f64>>(0);
let $nullish6089:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_open_1016:(()=>f64)=changetype<(()=>f64)>(0);
let scene_stem_1003:(()=>Array<Array<f64>|null>)=changetype<(()=>Array<Array<f64>|null>)>(0);
let scene_sway_998:(()=>f64)=changetype<(()=>f64)>(0);
let scene_grow_993:(()=>f64)=changetype<(()=>f64)>(0);
let scene_sprouted_991:bool=false;
let scene_popped_989:bool=false;
let scene_t_987:f64=NaN;
let scene_petals_978:Array<Record3566>=changetype<Array<Record3566>>(0);
let scene_glyphs_976:Array<Record4142|null>=changetype<Array<Record4142|null>>(0);
let scene_flying_974:Array<Record4330|null>=changetype<Array<Record4330|null>>(0);
let scene_lights_972:Lights=changetype<Lights>(0);
let scene_ps_970:Particles=changetype<Particles>(0);
let scene_R_963:Rng=changetype<Rng>(0);
let scene_Ht_961:Array<f64>=changetype<Array<f64>>(0);
let scene_Pt_959:Array<f64>=changetype<Array<f64>>(0);
let scene_C_957:Array<f64>=changetype<Array<f64>>(0);
let scene_L_930:f64=NaN;
let shared_w_864:f64=NaN;
let shared_sa_860:f64=NaN;
let shared_ca_858:f64=NaN;
let shared_len_851:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical5851=(numbers_t_415 <= f64(numbers_t0_416)),$logical5851?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5852((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object5853()):Array<Array<f64>|null>{const $bind5854:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind5854.v_jag)?0.22:$bind5854.v_jag);let shape_depth_485:f64=(isNaN($bind5854.v_depth)?5.0:$bind5854.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get5855(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind5857:Array<f64>|null=$get5856(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind5857![0];let shape_ay_498:f64=$bind5857![1];const $bind5859:Array<f64>|null=$get5858(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind5859![0];let shape_by_503:f64=$bind5859![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push5863(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical5860=shape_L_509,truth($logical5860)?$logical5860:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical5861=shape_L_509,truth($logical5861)?$logical5861:1.0)))))) * f64(shape_off_511))))],$get5862(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object5864()):Array<Array<Array<f64>|null>>{const $bind5865:Record514=$arg2;let shape_count_521:f64=(isNaN($bind5865.v_count)?3.0:$bind5865.v_count);let shape_len_523:f64=(isNaN($bind5865.v_len)?20.0:$bind5865.v_len);let shape_jag_525:f64=(isNaN($bind5865.v_jag)?0.3:$bind5865.v_jag);let shape_spread_527:f64=(isNaN($bind5865.v_spread)?0.9:$bind5865.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind5867:Array<f64>|null=$get5866(shape_path_519,shape_i_533);let shape_x_536:f64=$bind5867![0];let shape_y_538:f64=$bind5867![1];const $bind5869:Array<f64>|null=$get5868(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind5869![0];let shape_py_543:f64=$bind5869![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object5870(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from5875(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array5877((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get5878(support_R_707,(f64(support_n_709) - f64(2.0))):$get5879(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical5880=(support_r_739 <= f64(0.0)),$logical5880?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array5881((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get5882(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get5883(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get5884(support_R_750,(f64(support_n_752) - f64(3.0))):$get5885(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2601=$object5886()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array5887((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish5888=support_opts_786.v_a,(isNaN($nullish5888)?1.0:$nullish5888));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish5889=support_opts_786.v_glint,(isNaN($nullish5889)?-(1.0):$nullish5889));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical5893=($logical5891=($logical5890=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical5890?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical5891?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical5893?true:(($logical5892=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical5892?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get5894(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical5895=(support_glint_805 >= f64(0.0)),$logical5895?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get5896(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical5898=($logical5897=(support_u_816 >= f64(0.0)),$logical5897?(support_u_816 <= f64(1.0)):false),$logical5898?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_drawLeaf_836(shared_p_848:Writer=changetype<Writer>(0),shared_x_849:f64=NaN,shared_y_850:f64=NaN,$arg3:f64=NaN,shared_wid_852:f64=NaN,shared_ang_853:f64=NaN,shared_fl_854:f64=NaN,shared_pal_855:Array<f64>=changetype<Array<f64>>(0),shared_alpha_856:f64=1.0):void{shared_len_851=$arg3;shared_ca_858=cos(shared_ang_853);shared_sa_860=sin(shared_ang_853);let shared_sq_862:f64=cos(shared_fl_854);shared_w_864=Math.max(0.55,(f64(Math.abs(shared_sq_862)) * f64(shared_wid_852)));let shared_under_866:bool=(shared_sq_862 < f64(0.0));
let shared_R_868:f64=Math.ceil((f64((f64(shared_len_851) / f64(2.0))) + f64(2.0)));let shared_X_870:f64=round(shared_x_849);let shared_Y_872:f64=round(shared_y_850);
let shared_inside_874:((a0:f64,a1:f64)=>f64)=shared_fn879;
{let shared_j_889:f64=-(shared_R_868);for(;(shared_j_889 <= f64(shared_R_868));shared_j_889++){let shared_i_891:f64=-(shared_R_868);for(;(shared_i_891 <= f64(shared_R_868));shared_i_891++){let shared_s_893:f64=shared_inside_874(shared_i_891,shared_j_889);
if(!(truth(shared_s_893))){if(truth(($logical5901=($logical5900=($logical5899=shared_inside_874((f64(shared_i_891) - f64(1.0)),shared_j_889),truth($logical5899)?$logical5899:shared_inside_874((f64(shared_i_891) + f64(1.0)),shared_j_889)),truth($logical5900)?$logical5900:shared_inside_874(shared_i_891,(f64(shared_j_889) - f64(1.0)))),truth($logical5901)?$logical5901:shared_inside_874(shared_i_891,(f64(shared_j_889) + f64(1.0))))))shared_p_848.dot((f64(shared_X_870) + f64(shared_i_891)),(f64(shared_Y_872) + f64(shared_j_889)),$get5902(shared_pal_855,0.0),shared_alpha_856);
continue;}
let shared_u_895:f64=(f64((f64((f64(((f64(shared_i_891) + f64(0.5)))) * f64(shared_ca_858))) + f64((f64(((f64(shared_j_889) + f64(0.5)))) * f64(shared_sa_860))))) + f64((f64(shared_len_851) / f64(2.0))));let shared_v_897:f64=(f64((f64(-(((f64(shared_i_891) + f64(0.5))))) * f64(shared_sa_860))) + f64((f64(((f64(shared_j_889) + f64(0.5)))) * f64(shared_ca_858))));
let shared_rib_899:bool=($logical5905=($logical5904=($logical5903=(Math.abs(shared_v_897) < f64(0.5)),$logical5903?(shared_u_895 > f64((f64(shared_len_851) * f64(0.12)))):false),$logical5904?(shared_u_895 < f64((f64(shared_len_851) * f64(0.88)))):false),$logical5905?(shared_w_864 > f64(1.2)):false);
shared_p_848.dot((f64(shared_X_870) + f64(shared_i_891)),(f64(shared_Y_872) + f64(shared_j_889)),(shared_rib_899?$get5906(shared_pal_855,1.0):((((shared_s_893 == 1.0)) != shared_under_866)?$get5907(shared_pal_855,3.0):$get5908(shared_pal_855,2.0))),shared_alpha_856);}}}
shared_p_848.dot((f64(shared_X_870) - f64((f64(shared_ca_858) * f64(((f64((f64(shared_len_851) / f64(2.0))) + f64(1.0))))))),(f64(shared_Y_872) - f64((f64(shared_sa_860) * f64(((f64((f64(shared_len_851) / f64(2.0))) + f64(1.0))))))),$get5909(shared_pal_855,1.0),shared_alpha_856);}
function shared_fn879(shared_i_880:f64=NaN,shared_j_881:f64=NaN):f64{let shared_u_883:f64=(f64((f64((f64(((f64(shared_i_880) + f64(0.5)))) * f64(shared_ca_858))) + f64((f64(((f64(shared_j_881) + f64(0.5)))) * f64(shared_sa_860))))) + f64((f64(shared_len_851) / f64(2.0))));let shared_v_885:f64=(f64((f64(-(((f64(shared_i_880) + f64(0.5))))) * f64(shared_sa_860))) + f64((f64(((f64(shared_j_881) + f64(0.5)))) * f64(shared_ca_858))));
if(($logical5910=(shared_u_883 < f64(0.0)),$logical5910?true:(shared_u_883 > f64(shared_len_851))))return 0.0;
let shared_half_887:f64=(f64(shared_w_864) * f64(pow(sin((f64(((f64(Math.PI) * f64(shared_u_883)))) / f64(shared_len_851))),0.75)));
return ((Math.abs(shared_v_885) <= f64(shared_half_887))?(((shared_v_885 < f64(0.0))?1.0:2.0)):0.0);
return NaN;}
function scene_cross_901(scene_p_927:Writer=changetype<Writer>(0),scene_x_928:f64=NaN,scene_y_929:f64=NaN,$arg3:f64=NaN,scene_C_931:Array<f64>=changetype<Array<f64>>(0),scene_a_932:f64=NaN,scene_glint_933:bool=false):void{scene_L_930=$arg3;let scene_X_935:f64=round(scene_x_928);let scene_Y_937:f64=round(scene_y_929);let scene_ins_939:((a0:f64,a1:f64)=>bool)=scene_fn944;
{let scene_dy_948:f64=(f64(-(scene_L_930)) - f64(1.0));for(;(scene_dy_948 <= f64((f64(scene_L_930) + f64(1.0))));scene_dy_948++){let scene_dx_950:f64=(f64(-(scene_L_930)) - f64(1.0));for(;(scene_dx_950 <= f64((f64(scene_L_930) + f64(1.0))));scene_dx_950++){if(scene_ins_939(scene_dx_950,scene_dy_948))scene_p_927.dot((f64(scene_X_935) + f64(scene_dx_950)),(f64(scene_Y_937) + f64(scene_dy_948)),(($logical5912=($logical5911=scene_glint_933,$logical5911?!(truth(scene_dx_950)):false),$logical5912?!(truth(scene_dy_948)):false)?WHITE:(($logical5913=(scene_dy_948 < f64(0.0)),$logical5913?true:(scene_dx_950 < f64(0.0)))?$get5914(scene_C_931,6.0):$get5915(scene_C_931,5.0))),scene_a_932);else if(($logical5919=(scene_L_930 > f64(1.0)),$logical5919?(($logical5918=($logical5917=($logical5916=scene_ins_939((f64(scene_dx_950) - f64(1.0)),scene_dy_948),$logical5916?true:scene_ins_939((f64(scene_dx_950) + f64(1.0)),scene_dy_948)),$logical5917?true:scene_ins_939(scene_dx_950,(f64(scene_dy_948) - f64(1.0)))),$logical5918?true:scene_ins_939(scene_dx_950,(f64(scene_dy_948) + f64(1.0))))):false))scene_p_927.dot((f64(scene_X_935) + f64(scene_dx_950)),(f64(scene_Y_937) + f64(scene_dy_948)),$get5920(scene_C_931,2.0),(f64(scene_a_932) * f64(0.8)));}}}
scene_p_927.glow(scene_x_928,scene_y_929,(f64(5.0) + f64((f64(scene_L_930) * f64(2.0)))),$get5921(scene_C_931,6.0),(f64(0.35) * f64(scene_a_932)));}
function scene_fn944(scene_dx_945:f64=NaN,scene_dy_946:f64=NaN):bool{return ($logical5924=(($logical5922=(scene_dx_945 == 0.0),$logical5922?(Math.abs(scene_dy_946) <= f64(scene_L_930)):false)),$logical5924?true:(($logical5923=(scene_dy_946 == 0.0),$logical5923?(Math.abs(scene_dx_945) <= f64(scene_L_930)):false)));
return false;}
function scene_create_903(scene_o_955:Record1188=changetype<Record1188>(0)):Record3730{scene_C_957=fit(scene_o_955.v_palette,8.0);scene_Pt_959=fit(scene_o_955.v_petal,4.0);scene_Ht_961=fit(scene_o_955.v_heart,4.0);scene_R_963=new Rng(scene_o_955.v_seed);let scene_floor_965:((a0:f64)=>f64)=scene_fn968;
scene_ps_970=new Particles(scene_R_963,scene_floor_965,[$get5930(scene_Ht_961,3.0),$get5931(scene_Ht_961,2.0),$get5932(scene_Ht_961,1.0),$get5933(scene_Ht_961,0.0)],0);
scene_lights_972=new Lights();scene_flying_974=[];scene_glyphs_976=[];
scene_petals_978=$from5936(scene_NPET_917,scene_fn983);
scene_t_987=0.0;scene_popped_989=false;scene_sprouted_991=false;
scene_grow_993=scene_fn996;
scene_sway_998=scene_fn1001;
scene_stem_1003=scene_fn1006;
scene_open_1016=scene_fn1019;
return $object5937(scene_fn1023,scene_fn1065,scene_fn1092);
scene_petal_1158
return changetype<Record3730>(0);}
function scene_fn968($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn983(scene___984:f64=NaN,scene_i_985:f64=NaN):Record3566{return ($object5938((f64((f64(((f64(scene_i_985) / f64(scene_NPET_917)))) * f64(TAU))) + f64(0.3)),(f64(((f64(scene_i_985) * f64(0.7)))) % f64(1.0)),false,(f64(scene_LIFT_911) + f64((f64(((f64(((f64(scene_i_985) * f64(0.37)))) % f64(1.0)))) * f64(0.55))))));
return changetype<Record3566>(0);}
function scene_fn996():f64{return (f64(ease_outCubic(clamp((f64(scene_t_987) / f64(scene_STEM_905))))) * f64(((f64(1.0) - f64(ease_inCubic(clamp((f64(((f64(scene_t_987) - f64(scene_WILT_913)))) / f64(0.6)))))))));
return NaN;}
function scene_fn1001():f64{return (f64((f64(sin((f64(scene_t_987) * f64(2.6)))) * f64(1.4))) * f64(smooth(0.2,0.6,scene_t_987)));
return NaN;}
function scene_fn1006():Array<Array<f64>|null>{let scene_g_1008:f64=scene_grow_993();let scene_pts_1010:Array<Array<f64>|null>=[];
{let scene_i_1012:f64=0.0;for(;(scene_i_1012 <= f64(12.0));scene_i_1012++){let scene_s_1014:f64=(f64(scene_i_1012) / f64(12.0));
scene_pts_1010.push([(f64((f64((f64(sin((f64(scene_s_1014) * f64(3.2)))) * f64(2.2))) * f64(scene_s_1014))) + f64((f64((f64(scene_sway_998()) * f64(scene_s_1014))) * f64(scene_s_1014)))),(f64((f64((f64(((f64(1.0) - f64(scene_g_1008)))) * f64(scene_H_915))) * f64(1.1))) - f64((f64(scene_s_1014) * f64(scene_H_915))))]);}}
return scene_pts_1010;
return changetype<Array<Array<f64>|null>>(0);}
function scene_fn1019():f64{return ease_outBack(clamp((f64(((f64(scene_t_987) - f64(scene_BUD_907)))) / f64(((f64(scene_OPEN_909) - f64(scene_BUD_907)))))),1.4);
return NaN;}
function scene_fn1023(scene_dt_1024:f64=NaN):void{(scene_t_987 += scene_dt_1024);
let scene_f_1026:f64=Math.min(1.0,(f64(scene_dt_1024) * f64(120.0)));let scene_top_1028:Array<f64>|null=$get5940(scene_stem_1003(),12.0);
if(!(scene_sprouted_991)){(scene_sprouted_991 = true);
{let scene_i_1030:f64=0.0;for(;(scene_i_1030 < f64(8.0));scene_i_1030++)scene_ps_970.spawn(11.0,scene_R_963.range(-(3.0),3.0),-(1.0),scene_R_963.range(-(40.0),40.0),-(scene_R_963.range(40.0,100.0)),scene_R_963.range(0.5,0.8),[$get5943(scene_C_957,2.0),$get5944(scene_C_957,3.0)][i32(Math.floor(scene_R_963.next()*[$get5945(scene_C_957,2.0),$get5946(scene_C_957,3.0)].length))],1.0);}
{let scene_i_1032:f64=0.0;for(;(scene_i_1032 < f64(3.0));scene_i_1032++)scene_ps_970.spawn(5.0,scene_R_963.range(-(3.0),3.0),-(1.0),(f64(scene_R_963.sign()) * f64(scene_R_963.range(10.0,30.0))),-(scene_R_963.range(4.0,10.0)),scene_R_963.range(0.4,0.6),$get5947(scene_C_957,3.0),scene_R_963.range(1.5,2.5));}}
if(($logical5949=($logical5948=(scene_t_987 > f64(scene_STEM_905)),$logical5948?(scene_t_987 < f64(scene_BUD_907)):false),$logical5949?scene_R_963.chance((f64(0.3) * f64(scene_f_1026))):false)){let scene_a_1034:f64=scene_R_963.range(0.0,TAU);let scene_d_1036:f64=scene_R_963.range(14.0,26.0);let scene_x_1038:f64=(f64($get5950(scene_top_1028,0.0)) + f64((f64(cos(scene_a_1034)) * f64(scene_d_1036))));let scene_y_1040:f64=(f64((f64($get5951(scene_top_1028,1.0)) - f64(3.0))) + f64((f64((f64(sin(scene_a_1034)) * f64(scene_d_1036))) * f64(0.8))));
scene_ps_970.spawn(2.0,scene_x_1038,scene_y_1040,(f64(((f64($get5952(scene_top_1028,0.0)) - f64(scene_x_1038)))) * f64(3.4)),(f64(((f64((f64($get5953(scene_top_1028,1.0)) - f64(3.0))) - f64(scene_y_1040)))) * f64(3.4)),scene_R_963.range(0.18,0.26),(scene_R_963.chance(0.5)?$get5954(scene_Ht_961,2.0):$get5955(scene_C_957,6.0)));}
if(($logical5956=!(scene_popped_989),$logical5956?(scene_t_987 >= f64((f64(scene_OPEN_909) - f64(0.12)))):false)){(scene_popped_989 = true);
scene_lights_972.add($get5957(scene_top_1028,0.0),(f64($get5958(scene_top_1028,1.0)) - f64(3.0)),22.0,WHITE,0.45,0.08);
scene_lights_972.add($get5959(scene_top_1028,0.0),(f64($get5960(scene_top_1028,1.0)) - f64(3.0)),70.0,$get5961(scene_Ht_961,2.0),0.5,0.8);
{let scene_i_1042:f64=0.0;for(;(scene_i_1042 < f64(16.0));scene_i_1042++){let scene_a_1044:f64=scene_R_963.range(0.0,TAU);let scene_sp_1046:f64=scene_R_963.range(40.0,120.0);
scene_ps_970.spawn(1.0,$get5962(scene_top_1028,0.0),(f64($get5963(scene_top_1028,1.0)) - f64(3.0)),(f64(cos(scene_a_1044)) * f64(scene_sp_1046)),(f64((f64(sin(scene_a_1044)) * f64(scene_sp_1046))) - f64(20.0)),scene_R_963.range(0.4,0.8),(scene_R_963.chance(0.5)?$get5964(scene_Ht_961,3.0):$get5965(scene_C_957,7.0)),0.7);}}
{let scene_i_1048:f64=0.0;for(;(scene_i_1048 < f64(5.0));scene_i_1048++)scene_ps_970.spawn(6.0,(f64($get5966(scene_top_1028,0.0)) + f64(scene_R_963.range(-(10.0),10.0))),(f64($get5967(scene_top_1028,1.0)) - f64(scene_R_963.range(0.0,14.0))),0.0,-(6.0),scene_R_963.range(0.3,0.6),$get5968(scene_Ht_961,3.0),scene_R_963.range(1.0,2.4),scene_R_963.range(0.0,0.3));}}
if(($logical5970=($logical5969=(scene_t_987 > f64(scene_OPEN_909)),$logical5969?(scene_t_987 < f64(scene_WILT_913)):false),$logical5970?scene_R_963.chance((f64(0.13) * f64(scene_f_1026))):false))scene_glyphs_976.push($object5971(scene_R_963.range(-(22.0),22.0),-(scene_R_963.range(2.0,36.0)),scene_t_987,Math.min(scene_R_963.range(0.7,1.1),(f64((f64(3.3) - f64(0.05))) - f64(scene_t_987))),(scene_R_963.chance(0.35)?3.0:2.0),(f64(scene_R_963.next()) * f64(9.0))));
if(($logical5974=($logical5973=(scene_t_987 > f64((f64(scene_OPEN_909) - f64(0.1)))),$logical5973?(scene_t_987 < f64(scene_WILT_913)):false),$logical5974?scene_R_963.chance((f64(0.35) * f64(scene_f_1026))):false))scene_ps_970.spawn(7.0,scene_R_963.range(-(20.0),20.0),-(scene_R_963.range(0.0,8.0)),scene_R_963.range(-(6.0),6.0),-(scene_R_963.range(25.0,55.0)),Math.min(scene_R_963.range(0.6,1.1),(f64((f64(3.3) - f64(0.05))) - f64(scene_t_987))),(scene_R_963.chance(0.6)?$get5975(scene_C_957,6.0):$get5976(scene_Ht_961,2.0)),(scene_R_963.chance(0.3)?2.0:1.0));
{let scene_i_1050:f64=(f64(scene_glyphs_976.length) - f64(1.0));for(;(scene_i_1050 >= f64(0.0));scene_i_1050--)if(((f64(scene_t_987) - f64($get5977(scene_glyphs_976,scene_i_1050)!.v_t0)) > f64($get5978(scene_glyphs_976,scene_i_1050)!.v_life)))scene_glyphs_976.splice(i32(scene_i_1050),i32(1.0));}
{const $items5979=scene_petals_978;for(let $i5980:i32=0;$i5980<$items5979.length;$i5980++){let scene_q_1052:Record3566=$items5979[$i5980];if(($logical5981=!(scene_q_1052.v_gone),$logical5981?(scene_t_987 >= f64(scene_q_1052.v_at)):false)){(scene_q_1052.v_gone = true);
let scene_e_1054:f64=(f64((f64(Math.PI) / f64(2.0))) - f64(0.15));let scene_dx_1056:f64=(f64(sin(scene_e_1054)) * f64(cos(scene_q_1052.v_az)));let scene_L_1058:f64=10.0;
scene_flying_974.push($object5982((f64($get5983(scene_top_1028,0.0)) + f64((f64((f64(scene_dx_1056) * f64(scene_L_1058))) * f64(0.6)))),(f64((f64($get5984(scene_top_1028,1.0)) - f64(3.0))) - f64((f64((f64(cos(scene_e_1054)) * f64(scene_L_1058))) * f64(0.6)))),(f64((f64(scene_dx_1056) * f64(30.0))) + f64(scene_R_963.range(-(10.0),10.0))),-(scene_R_963.range(25.0,45.0)),atan2(-(cos(scene_e_1054)),scene_dx_1056),scene_R_963.range(-(5.0),5.0),0.0,scene_R_963.range(5.0,9.0),Math.min(scene_R_963.range(0.75,1.0),(f64((f64(3.3) - f64(0.45))) - f64(scene_t_987))),0.0));
($get5986(scene_flying_974,(f64(scene_flying_974.length) - f64(1.0)))!.v_max = $get5987(scene_flying_974,(f64(scene_flying_974.length) - f64(1.0)))!.v_life);}}}
{let scene_i_1060:f64=(f64(scene_flying_974.length) - f64(1.0));for(;(scene_i_1060 >= f64(0.0));scene_i_1060--){let scene_q_1062:Record4330|null=$get5988(scene_flying_974,scene_i_1060);
if((((scene_q_1062!.v_life -= scene_dt_1024)) <= f64(0.0))){scene_ps_970.spawn(6.0,scene_q_1062!.v_x,scene_q_1062!.v_y,0.0,-(8.0),Math.min(0.35,(f64((f64(3.3) - f64(0.05))) - f64(scene_t_987))),$get5989(scene_Pt_959,3.0),1.8);
scene_flying_974.splice(i32(scene_i_1060),i32(1.0));
continue;}
(scene_q_1062!.v_vx -= (f64((f64(scene_q_1062!.v_vx) * f64(1.5))) * f64(scene_dt_1024)));
(scene_q_1062!.v_vy -= (f64((f64((f64(scene_q_1062!.v_vy) * f64(0.8))) * f64(scene_dt_1024))) + f64((f64(10.0) * f64(scene_dt_1024)))));
(scene_q_1062!.v_x += (f64((f64(scene_q_1062!.v_vx) * f64(scene_dt_1024))) + f64((f64((f64(sin(scene_q_1062!.v_fl)) * f64(12.0))) * f64(scene_dt_1024)))));
(scene_q_1062!.v_y += (f64(scene_q_1062!.v_vy) * f64(scene_dt_1024)));
(scene_q_1062!.v_a += (f64(scene_q_1062!.v_va) * f64(scene_dt_1024)));
(scene_q_1062!.v_fl += (f64(scene_q_1062!.v_vf) * f64(scene_dt_1024)));}}
scene_ps_970.update(scene_dt_1024);
scene_lights_972.update(scene_dt_1024);}
function scene_fn1065(scene_p_1066:Writer=changetype<Writer>(0)):void{let scene_bloom_1068:f64=(f64(smooth((f64(scene_OPEN_909) - f64(0.15)),(f64(scene_OPEN_909) + f64(0.2)),scene_t_987)) * f64(((f64(1.0) - f64(smooth((f64(scene_WILT_913) - f64(0.2)),(f64(scene_WILT_913) + f64(0.5)),scene_t_987))))));let scene_top_1070:Array<f64>|null=$get5990(scene_stem_1003(),12.0);
{let scene_h_1072:f64=0.0;for(;(scene_h_1072 < f64(70.0));(scene_h_1072 += 7.0))scene_p_1066.glow(0.0,-(scene_h_1072),22.0,$get5991(scene_C_957,5.0),(f64((f64(0.12) * f64(scene_bloom_1068))) * f64(((f64(1.0) - f64((f64(scene_h_1072) / f64(80.0))))))));}
let scene_k_1074:f64=clamp((f64(((f64((f64(scene_t_987) - f64(scene_OPEN_909))) + f64(0.12)))) / f64(0.6)));
if(($logical5992=(scene_k_1074 > f64(0.0)),$logical5992?(scene_k_1074 < f64(1.0)):false))support_band_609(scene_p_1066,0.0,0.5,(f64(6.0) + f64((f64(30.0) * f64(ease_outCubic(scene_k_1074))))),0.18,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_k_1074)))))),(f64(1.1) - f64(scene_k_1074)),[$get5993(scene_C_957,3.0),$get5994(scene_C_957,5.0),$get5995(scene_Ht_961,2.0),$get5996(scene_Ht_961,3.0)],scene_fn1078);
let scene_fw_1081:f64=(f64(6.0) + f64((f64(16.0) * f64(smooth(0.0,0.8,scene_t_987)))));
{let scene_x_1083:f64=Math.floor(-(scene_fw_1081));for(;(scene_x_1083 <= f64(scene_fw_1081));scene_x_1083++){let scene_u_1085:f64=(f64(Math.abs(scene_x_1083)) / f64(scene_fw_1081));let scene_a_1087:f64=(f64((f64(Math.sqrt((f64(1.0) - f64(scene_u_1085)))) * f64(smooth(0.0,0.4,scene_t_987)))) * f64(((f64(1.0) - f64(smooth(scene_WILT_913,(f64(scene_WILT_913) + f64(0.6)),scene_t_987))))));
scene_p_1066.dot(scene_x_1083,0.0,((scene_u_1085 < f64(0.3))?$get5997(scene_C_957,6.0):((scene_u_1085 < f64(0.65))?$get5998(scene_C_957,5.0):$get5999(scene_C_957,4.0))),scene_a_1087);
if((((f64(scene_x_1083) % f64(5.0))) == 0.0))scene_p_1066.glow(scene_x_1083,0.0,8.0,$get6000(scene_C_957,5.0),(f64((f64(0.2) * f64(scene_a_1087))) * f64(((f64(1.0) - f64(scene_u_1085))))));}}
if((scene_t_987 > f64((f64(scene_BUD_907) - f64(0.05))))){const $items6001=scene_petals_978;for(let $i6002:i32=0;$i6002<$items6001.length;$i6002++){let scene_q_1089:Record3566=$items6001[$i6002];if(($logical6003=(sin(scene_q_1089.v_az) < f64(0.0)),$logical6003?!(scene_q_1089.v_gone):false))scene_petal_1158(scene_p_1066,scene_q_1089,scene_top_1070);}}
scene_ps_970.draw(1);}
function scene_fn1078(scene_g_1079:f64=NaN):bool{return (sin(scene_g_1079) < f64(0.0));
return false;}
function scene_fn1092(scene_p_1093:Writer=changetype<Writer>(0)):void{let scene_pts_1095:Array<Array<f64>|null>=scene_stem_1003();let scene_top_1097:Array<f64>|null=$get6004(scene_pts_1095,12.0);let scene_g_1099:f64=scene_grow_993();
if((scene_g_1099 > f64(0.02))){{let scene_i_1101:f64=1.0;for(;(scene_i_1101 < f64(scene_pts_1095.length));scene_i_1101++){const $bind6006:Array<f64>|null=$get6005(scene_pts_1095,(f64(scene_i_1101) - f64(1.0)));let scene_x0_1104:f64=$bind6006![0];let scene_y0_1106:f64=$bind6006![1];const $bind6008:Array<f64>|null=$get6007(scene_pts_1095,scene_i_1101);let scene_x1_1109:f64=$bind6008![0];let scene_y1_1111:f64=$bind6008![1];
if((scene_y1_1111 > f64(0.0)))continue;
scene_p_1093.line(scene_x0_1104,scene_y0_1106,scene_x1_1109,scene_y1_1111,$get6009(scene_C_957,5.0));
scene_p_1093.line((f64(scene_x0_1104) + f64(1.0)),scene_y0_1106,(f64(scene_x1_1109) + f64(1.0)),scene_y1_1111,$get6010(scene_C_957,3.0));}}
{const $items6011=[[4.0,-(1.0),0.1],[7.0,1.0,0.22]];for(let $i6012:i32=0;$i6012<$items6011.length;$i6012++){const $bind6013:Array<f64>=$items6011[$i6012];let scene_i_1114:f64=$bind6013[0];let scene_sd_1116:f64=$bind6013[1];let scene_d_1118:f64=$bind6013[2];{let scene_lk_1120:f64=(f64(ease_outBack(clamp((f64(((f64((f64(scene_t_987) - f64(scene_d_1118))) - f64(0.12)))) / f64(0.3))),1.6)) * f64(((f64(1.0) - f64((f64(smooth(scene_WILT_913,(f64(scene_WILT_913) + f64(0.5)),scene_t_987)) * f64(0.4)))))));const $bind6015:Array<f64>|null=$get6014(scene_pts_1095,scene_i_1114);let scene_x_1123:f64=$bind6015![0];let scene_y_1125:f64=$bind6015![1];
if(($logical6016=(scene_lk_1120 <= f64(0.0)),$logical6016?true:(scene_y_1125 > f64(-(1.0)))))continue;
let scene_la_1127:f64=((scene_sd_1116 < f64(0.0))?(f64(-(2.6)) + f64((f64(0.4) * f64(((f64(1.0) - f64(scene_lk_1120))))))):(f64(-(0.55)) - f64((f64(0.4) * f64(((f64(1.0) - f64(scene_lk_1120))))))));
shared_drawLeaf_836(scene_p_1093,(f64(scene_x_1123) + f64((f64((f64(cos(scene_la_1127)) * f64(6.0))) * f64(scene_lk_1120)))),(f64(scene_y_1125) + f64((f64((f64(sin(scene_la_1127)) * f64(6.0))) * f64(scene_lk_1120)))),(f64(12.0) * f64(scene_lk_1120)),3.4,scene_la_1127,0.25,[$get6017(scene_C_957,1.0),$get6018(scene_C_957,3.0),$get6019(scene_C_957,5.0),$get6020(scene_C_957,6.0)]);}}}
if(($logical6021=(scene_t_987 > f64((f64(scene_STEM_905) - f64(0.1)))),$logical6021?(scene_t_987 < f64((f64(scene_OPEN_909) - f64(0.1)))):false)){let scene_b_1129:f64=clamp((f64(((f64((f64(scene_t_987) - f64(scene_STEM_905))) + f64(0.1)))) / f64(((f64(scene_BUD_907) - f64(scene_STEM_905))))));let scene_w_1131:f64=(f64(2.0) + f64((f64(2.5) * f64(scene_b_1129))));let scene_h_1133:f64=(f64(3.5) + f64((f64(5.0) * f64(scene_b_1129))));
scene_p_1093.ellipseColor($get6022(scene_top_1097,0.0),(f64($get6023(scene_top_1097,1.0)) - f64((f64(scene_h_1133) * f64(0.6)))),scene_w_1131,scene_h_1133,scene_fn1138);
scene_p_1093.glow($get6024(scene_top_1097,0.0),(f64($get6025(scene_top_1097,1.0)) - f64((f64(scene_h_1133) * f64(0.6)))),(f64(8.0) + f64((f64(8.0) * f64(scene_b_1129)))),$get6026(scene_Ht_961,2.0),(f64(0.25) * f64(scene_b_1129)));}}
{const $items6027=scene_petals_978;for(let $i6028:i32=0;$i6028<$items6027.length;$i6028++){let scene_q_1142:Record3566=$items6027[$i6028];if(($logical6030=($logical6029=(sin(scene_q_1142.v_az) >= f64(0.0)),$logical6029?!(scene_q_1142.v_gone):false),$logical6030?(scene_t_987 > f64((f64(scene_BUD_907) - f64(0.05)))):false))scene_petal_1158(scene_p_1093,scene_q_1142,scene_top_1097);}}
if(($logical6031=(scene_t_987 > f64((f64(scene_OPEN_909) - f64(0.12)))),$logical6031?(scene_t_987 < f64((f64(scene_WILT_913) + f64(0.3)))):false)){let scene_pulse_1144:f64=(f64(0.85) + f64((f64(0.15) * f64(sin((f64(scene_t_987) * f64(9.0)))))));let scene_k_1146:f64=(f64(1.0) - f64(smooth((f64(scene_WILT_913) - f64(0.3)),(f64(scene_WILT_913) + f64(0.3)),scene_t_987)));let scene_cy_1148:f64=(f64($get6032(scene_top_1097,1.0)) - f64(4.0));
scene_p_1093.circle($get6033(scene_top_1097,0.0),scene_cy_1148,(f64(3.3) * f64(scene_k_1146)),$get6034(scene_Ht_961,1.0));
scene_p_1093.circle((f64($get6035(scene_top_1097,0.0)) - f64(0.5)),(f64(scene_cy_1148) - f64(0.5)),(f64(2.2) * f64(scene_k_1146)),$get6036(scene_Ht_961,2.0));
scene_p_1093.px((f64($get6037(scene_top_1097,0.0)) - f64(1.0)),(f64(scene_cy_1148) - f64(1.0)),$get6038(scene_Ht_961,3.0));
scene_p_1093.glow($get6039(scene_top_1097,0.0),scene_cy_1148,(f64(16.0) * f64(scene_pulse_1144)),$get6040(scene_Ht_961,2.0),(f64(0.5) * f64(scene_k_1146)));
scene_p_1093.glow($get6041(scene_top_1097,0.0),scene_cy_1148,34.0,$get6042(scene_C_957,5.0),(f64(0.2) * f64(scene_k_1146)));}
let scene_e_1150:f64=(f64((f64(scene_t_987) - f64(scene_OPEN_909))) + f64(0.12));
if(($logical6043=(scene_e_1150 > f64(0.0)),$logical6043?(scene_e_1150 < f64(0.16)):false))sparkle(scene_p_1093,$get6044(scene_top_1097,0.0),(f64($get6045(scene_top_1097,1.0)) - f64(3.0)),(f64(10.0) * f64(((f64(1.0) - f64((f64(scene_e_1150) / f64(0.16))))))),$get6046(scene_Ht_961,3.0),$get6047(scene_Ht_961,2.0),0.6);
{const $items6048=scene_flying_974;for(let $i6049:i32=0;$i6049<$items6048.length;$i6049++){let scene_q_1152:Record4330|null=$items6048[$i6049];shared_drawLeaf_836(scene_p_1093,scene_q_1152!.v_x,scene_q_1152!.v_y,6.0,2.2,scene_q_1152!.v_a,scene_q_1152!.v_fl,[$get6050(scene_Pt_959,0.0),$get6051(scene_Pt_959,1.0),$get6052(scene_Pt_959,2.0),$get6053(scene_Pt_959,3.0)],Math.min(1.0,(f64(scene_q_1152!.v_life) / f64(0.3))));}}
{const $items6054=scene_glyphs_976;for(let $i6055:i32=0;$i6055<$items6054.length;$i6055++){let scene_q_1154:Record4142|null=$items6054[$i6055];{let scene_k_1156:f64=(f64(((f64(scene_t_987) - f64(scene_q_1154!.v_t0)))) / f64(scene_q_1154!.v_life));
scene_cross_901(scene_p_1093,(f64(scene_q_1154!.v_x) + f64((f64(sin((f64((f64(scene_k_1156) * f64(5.0))) + f64(scene_q_1154!.v_seed)))) * f64(2.0)))),(f64(scene_q_1154!.v_y) - f64((f64(scene_k_1156) * f64(24.0)))),scene_q_1154!.v_L,scene_C_957,sin((f64(Math.PI) * f64(scene_k_1156))),(sin((f64((f64(scene_k_1156) * f64(14.0))) + f64(scene_q_1154!.v_seed))) > f64(0.8)));}}}
scene_ps_970.draw(0);
scene_lights_972.draw();}
function scene_fn1138(scene_d_1139:f64=NaN,scene_a_1140:f64=NaN):f64{return (((cos(scene_a_1140) < f64(-(0.2)))?$get6056(scene_Pt_959,2.0):((scene_d_1139 > f64(0.7))?$get6057(scene_Pt_959,0.0):$get6058(scene_Pt_959,1.0))));
return NaN;}
function scene_petal_1158(scene_p_1165:Writer=changetype<Writer>(0),scene_q_1166:Record3566=changetype<Record3566>(0),scene_top_1167:Array<f64>|null=changetype<Array<f64>>(0)):void{let scene_op_1169:f64=scene_open_1016();let scene_e_1171:f64=lerp(0.15,(f64((f64(Math.PI) / f64(2.0))) - f64(0.2)),scene_op_1169);let scene_dx_1173:f64=(f64(sin(scene_e_1171)) * f64(cos(scene_q_1166.v_az)));let scene_dz_1175:f64=(f64(sin(scene_e_1171)) * f64(sin(scene_q_1166.v_az)));let scene_dy_1177:f64=-(cos(scene_e_1171));
let scene_L_1179:f64=lerp(8.0,12.0,scene_op_1169);let scene_len_1181:f64=(f64(scene_L_1179) * f64(hypot(scene_dx_1173,scene_dy_1177)));let scene_ang_1183:f64=atan2(scene_dy_1177,scene_dx_1173);let scene_back_1185:bool=(scene_dz_1175 < f64(0.0));let scene_cy_1187:f64=(f64($get6059(scene_top_1167,1.0)) - f64(3.0));
if((scene_len_1181 < f64(1.5)))return;
shared_drawLeaf_836(scene_p_1165,(f64($get6060(scene_top_1167,0.0)) + f64((f64((f64(scene_dx_1173) * f64(scene_L_1179))) * f64(0.5)))),(f64(scene_cy_1187) + f64((f64((f64(scene_dy_1177) * f64(scene_L_1179))) * f64(0.5)))),(f64(scene_len_1181) + f64(1.0)),(f64(3.0) + f64((f64(((f64(1.0) - f64(Math.abs(scene_dz_1175))))) * f64(0.8)))),scene_ang_1183,(scene_back_1185?0.9:0.2),(scene_back_1185?[$get6061(scene_Pt_959,0.0),$get6062(scene_Pt_959,0.0),$get6063(scene_Pt_959,1.0),$get6064(scene_Pt_959,2.0)]:[$get6065(scene_Pt_959,0.0),$get6066(scene_Pt_959,1.0),$get6067(scene_Pt_959,2.0),$get6068(scene_Pt_959,3.0)]));}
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
let support_PF_615:Record1758=$object6069(1.0,2.0,4.0);
let support_B_617:Record1770=$object6070(0.0,1.0,2.0);
let scene_STEM_905:f64=0.42;let scene_BUD_907:f64=0.75;let scene_OPEN_909:f64=1.05;let scene_LIFT_911:f64=1.7;let scene_WILT_913:f64=2.4;let scene_H_915:f64=36.0;let scene_NPET_917:f64=6.0;
function $array5852(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5853():Record473{const r=new Record473();return r;}
function $get5855(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5856(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5858(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5862(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push5863(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5864():Record514{const r=new Record514();return r;}
function $get5866(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5868(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5870(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5873(a0:f64):Record1681{const r=new Record1681();r.v_length=a0;return r;}
function $from5875(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5877(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5878(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5879(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5881(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5882(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5883(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5884(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5885(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5886():Record2601{const r=new Record2601();return r;}
function $array5887(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5894(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5896(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5902(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5906(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5907(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5908(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5909(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5914(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5915(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5920(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5921(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5926(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5927(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5928(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5929(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5925(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3519{const r=new Record3519();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get5930(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5931(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5932(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5933(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5934(a0:f64):Record3560{const r=new Record3560();r.v_length=a0;return r;}
function $from5936(n:f64,cb:((a0:f64,a1:f64)=>Record3566)):Array<Record3566>{const out=new Array<Record3566>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object5937(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3730{const r=new Record3730();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object5938(a0:f64,a1:f64,a2:bool,a3:f64):Record3566{const r=new Record3566();r.v_az=a0;r.v_off=a1;r.v_gone=a2;r.has_v_gone=true;r.v_at=a3;return r;}
function $get5940(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5941(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5942(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5943(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5944(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5945(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5946(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5947(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5950(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5951(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5952(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5953(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5954(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5955(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5957(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5958(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5959(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5960(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5961(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5962(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5963(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5964(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5965(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5966(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5967(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5968(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5971(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record4142|null{const r=new Record4142();r.v_x=a0;r.v_y=a1;r.v_t0=a2;r.v_life=a3;r.v_L=a4;r.v_seed=a5;return r;}
function $get5975(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5976(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5977(a:Array<Record4142|null>,i:f64):Record4142|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4142>(0);}
function $get5978(a:Array<Record4142|null>,i:f64):Record4142|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4142>(0);}
function $get5983(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5984(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5982(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64):Record4330|null{const r=new Record4330();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_a=a4;r.v_va=a5;r.v_fl=a6;r.v_vf=a7;r.v_life=a8;r.v_max=a9;return r;}
function $get5986(a:Array<Record4330|null>,i:f64):Record4330|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4330>(0);}
function $get5987(a:Array<Record4330|null>,i:f64):Record4330|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4330>(0);}
function $get5988(a:Array<Record4330|null>,i:f64):Record4330|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4330>(0);}
function $get5989(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5990(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5991(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5993(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5994(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5995(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5996(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5997(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5998(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5999(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6000(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6004(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6005(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6007(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6009(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6010(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6014(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6017(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6018(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6019(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6020(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6022(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6023(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6024(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6025(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6026(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6032(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6033(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6034(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6035(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6036(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6037(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6038(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6039(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6040(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6041(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6042(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6044(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6045(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6046(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6047(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6050(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6051(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6052(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6053(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6056(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6057(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6058(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6059(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6060(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6061(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6062(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6063(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6064(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6065(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6066(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6067(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6068(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6069(a0:f64,a1:f64,a2:f64):Record1758{const r=new Record1758();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6070(a0:f64,a1:f64,a2:f64):Record1770{const r=new Record1770();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6072(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1815|null,a12:f64,a13:f64):Record1815|null{const r=new Record1815();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6074(a:Array<Record1815|null>,i:f64):Record1815|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1815>(0);}
function $array6081(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6083(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6084(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6085(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6086(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6087(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6088():Record1780{const r=new Record1780();return r;}
let savedFx:Record3730=changetype<Record3730>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1188();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_petal=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_heart=[f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_903(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
