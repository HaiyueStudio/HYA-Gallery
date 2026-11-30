// Native port of nature/quake; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1701{v_length:f64=NaN;}
class Record2621{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1209{v_palette:Array<f64>=changetype<Array<f64>>(0);v_glow:Array<f64>=changetype<Array<f64>>(0);v_reach:f64=NaN;v_seed:f64=NaN;}
class Record3867{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3895{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record3963{v_x:f64=NaN;v_y:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_s:f64=NaN;v_side:f64=NaN;v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);}
class Record4178{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record1835{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);v_pts:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_dusted:bool=false;has_v_dusted:bool=false;}
class support_Class619{v_list:Array<Record1835|null>=changetype<Array<Record1835|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record3895=$object5896()){(this.v_list = []);
(this.v_ground = ($nullish5897=support_opts_625.v_ground,($nullish5897==null?(support_fn628):$nullish5897)));}
add(support_b_635:Record1835|null=changetype<Record1835>(0)):void{let support_life_637:f64=($nullish5879=support_b_635!.v_life,(isNaN($nullish5879)?1.0:$nullish5879));
this.v_list.push($object5880(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1835|null=$get5882(this.v_list,support_i_649);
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
if(($logical5884=($logical5883=(support_b_651!.v_g <= f64(0.0)),$logical5883?true:(support_b_651!.v_y < f64(support_floor_653))),$logical5884?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical5885=(support_b_651!.v_bounce > f64(0.0)),$logical5885?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items5886=this.v_list;for(let $i5887:i32=0;$i5887<$items5886.length;$i5887++){let support_b_663:Record1835|null=$items5886[$i5887];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array5889(((($nullish5890=support_b_663!.v_ramp,($nullish5890==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5890))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get5891(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get5892(support_R_673,(f64(support_n_675) - f64(1.0))):$get5893(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get5894(support_R_673,(f64(support_n_675) - f64(3.0))):$get5895(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1778{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1790{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical5706:bool=false;
let $logical5715:f64=NaN;
let $logical5716:f64=NaN;
let $logical5735:bool=false;
let $nullish5743:f64=NaN;
let $nullish5744:f64=NaN;
let $logical5745:bool=false;
let $logical5746:bool=false;
let $logical5747:bool=false;
let $logical5748:bool=false;
let $logical5750:bool=false;
let $logical5752:bool=false;
let $logical5753:bool=false;
let $logical5759:bool=false;
let $logical5770:bool=false;
let $logical5771:bool=false;
let $logical5772:bool=false;
let $logical5776:bool=false;
let $logical5777:bool=false;
let $logical5778:bool=false;
let $logical5790:f64=NaN;
let $logical5791:bool=false;
let $logical5792:bool=false;
let $logical5793:bool=false;
let $logical5795:bool=false;
let $logical5819:bool=false;
let $logical5823:bool=false;
let $logical5838:bool=false;
let $logical5839:bool=false;
let $logical5849:bool=false;
let $logical5852:bool=false;
let $logical5860:bool=false;
let $logical5861:bool=false;
let $logical5864:bool=false;
let $logical5868:bool=false;
let $logical5872:bool=false;
let $logical5873:bool=false;
let $logical5874:bool=false;
let $nullish5879:f64=NaN;
let $logical5883:bool=false;
let $logical5884:bool=false;
let $logical5885:bool=false;
let $nullish5888:Array<f64>=changetype<Array<f64>>(0);
let $nullish5890:Array<f64>=changetype<Array<f64>>(0);
let $nullish5897:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_shake_1093:(()=>f64)=changetype<(()=>f64)>(0);
let scene_heat_1088:(()=>f64)=changetype<(()=>f64)>(0);
let scene_gap_1081:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_open_1076:(()=>f64)=changetype<(()=>f64)>(0);
let scene_j_1074:f64=NaN;
let scene_t_1072:f64=NaN;
let scene_slabs_1068:Array<Record3963>=changetype<Array<Record3963>>(0);
let scene_rift_1064:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let scene_lights_1062:Lights=changetype<Lights>(0);
let scene_bits_1060:support_Class619=changetype<support_Class619>(0);
let scene_ps_1058:Particles=changetype<Particles>(0);
let scene_DUST2_1056:f64=NaN;
let scene_DUST_1054:f64=NaN;
let scene_REACH_1052:f64=NaN;
let scene_R_1045:Rng=changetype<Rng>(0);
let scene_G_1043:Array<f64>=changetype<Array<f64>>(0);
let scene_S_1041:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical5706=(numbers_t_415 <= f64(numbers_t0_416)),$logical5706?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5707((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object5708()):Array<Array<f64>|null>{const $bind5709:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind5709.v_jag)?0.22:$bind5709.v_jag);let shape_depth_485:f64=(isNaN($bind5709.v_depth)?5.0:$bind5709.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get5710(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind5712:Array<f64>|null=$get5711(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind5712![0];let shape_ay_498:f64=$bind5712![1];const $bind5714:Array<f64>|null=$get5713(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind5714![0];let shape_by_503:f64=$bind5714![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push5718(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical5715=shape_L_509,truth($logical5715)?$logical5715:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical5716=shape_L_509,truth($logical5716)?$logical5716:1.0)))))) * f64(shape_off_511))))],$get5717(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object5719()):Array<Array<Array<f64>|null>>{const $bind5720:Record514=$arg2;let shape_count_521:f64=(isNaN($bind5720.v_count)?3.0:$bind5720.v_count);let shape_len_523:f64=(isNaN($bind5720.v_len)?20.0:$bind5720.v_len);let shape_jag_525:f64=(isNaN($bind5720.v_jag)?0.3:$bind5720.v_jag);let shape_spread_527:f64=(isNaN($bind5720.v_spread)?0.9:$bind5720.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind5722:Array<f64>|null=$get5721(shape_path_519,shape_i_533);let shape_x_536:f64=$bind5722![0];let shape_y_538:f64=$bind5722![1];const $bind5724:Array<f64>|null=$get5723(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind5724![0];let shape_py_543:f64=$bind5724![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object5725(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from5730(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array5732((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get5733(support_R_707,(f64(support_n_709) - f64(2.0))):$get5734(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical5735=(support_r_739 <= f64(0.0)),$logical5735?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array5736((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get5737(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get5738(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get5739(support_R_750,(f64(support_n_752) - f64(3.0))):$get5740(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2621=$object5741()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array5742((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish5743=support_opts_786.v_a,(isNaN($nullish5743)?1.0:$nullish5743));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish5744=support_opts_786.v_glint,(isNaN($nullish5744)?-(1.0):$nullish5744));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical5748=($logical5746=($logical5745=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical5745?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical5746?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical5748?true:(($logical5747=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical5747?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get5749(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical5750=(support_glint_805 >= f64(0.0)),$logical5750?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get5751(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical5753=($logical5752=(support_u_816 >= f64(0.0)),$logical5752?(support_u_816 <= f64(1.0)):false),$logical5753?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_stoneShape_836(shared_R_844:Rng=changetype<Rng>(0),shared_n_845:f64=shared_R_844.int(5.0,7.0)):Array<Array<f64>>{let shared_pts_847:Array<Array<f64>>=[];let shared_a0_849:f64=shared_R_844.range(0.0,TAU);let shared_squash_851:f64=shared_R_844.range(0.7,1.0);
{let shared_i_853:f64=0.0;for(;(shared_i_853 < f64(shared_n_845));shared_i_853++){let shared_a_855:f64=(f64(shared_a0_849) + f64((f64(((f64(((f64(shared_i_853) + f64(shared_R_844.range(-(0.28),0.28))))) * f64(TAU)))) / f64(shared_n_845))));let shared_r_857:f64=shared_R_844.range(0.72,1.12);
shared_pts_847.push([(f64(cos(shared_a_855)) * f64(shared_r_857)),(f64((f64(sin(shared_a_855)) * f64(shared_r_857))) * f64(shared_squash_851))]);}}
return shared_pts_847;
return changetype<Array<Array<f64>>>(0);}
function shared_fn869(shared_V_870:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_x_871:f64=NaN,shared_y_872:f64=NaN):bool{let shared_inside_874:bool=false;
{let shared_i_876:f64=0.0;let shared_j_878:f64=(f64(shared_V_870.length) - f64(1.0));for(;(shared_i_876 < f64(shared_V_870.length));(shared_j_878 = shared_i_876++)){const $bind5756:Array<f64>|null=$get5755(shared_V_870,shared_i_876);let shared_xi_881:f64=$bind5756![0];let shared_yi_883:f64=$bind5756![1];const $bind5758:Array<f64>|null=$get5757(shared_V_870,shared_j_878);let shared_xj_886:f64=$bind5758![0];let shared_yj_888:f64=$bind5758![1];
if(($logical5759=((shared_yi_883 > f64(shared_y_872)) != (shared_yj_888 > f64(shared_y_872))),$logical5759?(shared_x_871 < f64((f64((f64(((f64(((f64(shared_xj_886) - f64(shared_xi_881)))) * f64(((f64(shared_y_872) - f64(shared_yi_883))))))) / f64(((f64(shared_yj_888) - f64(shared_yi_883)))))) + f64(shared_xi_881)))):false))(shared_inside_874 = !(shared_inside_874));}}
return shared_inside_874;
return false;}
function shared_drawRock_838(shared_p_912:Writer=changetype<Writer>(0),shared_x_913:f64=NaN,shared_y_914:f64=NaN,$arg3:f64=NaN,shared_a_916:f64=NaN,shared_pts_917:Array<Array<f64>>=changetype<Array<Array<f64>>>(0),shared_S_918:Array<f64>=changetype<Array<f64>>(0),shared_alpha_919:f64=1.0,shared_white_920:bool=false):void{shared_s_915=$arg3;let shared_n_922:f64=shared_S_918.length;let shared_top_924:f64=(f64(shared_n_922) - f64(2.0));shared_ca_926=cos(shared_a_916);shared_sa_928=sin(shared_a_916);
if((shared_s_915 < f64(1.4))){shared_p_912.dot(shared_x_913,shared_y_914,$get5760(shared_S_918,(f64(shared_top_924) - f64(1.0))),shared_alpha_919);
shared_p_912.dot((f64(shared_x_913) + f64(1.0)),shared_y_914,$get5761(shared_S_918,(f64(shared_top_924) - f64(3.0))),shared_alpha_919);
return;}
shared_V_930=$array5762((shared_pts_917)!,shared_fn934);
let shared_ang_940:Array<f64>=$array5763((shared_V_930)!,shared_fn944);
let shared_lit_950:Array<f64>=$array5764((shared_V_930)!,shared_fn955);
let shared_X0_977:f64=(f64((f64(Math.floor(shared_x_913)) - f64(Math.ceil((f64(shared_s_915) * f64(1.25)))))) - f64(1.0));let shared_Y0_979:f64=(f64((f64(Math.floor(shared_y_914)) - f64(Math.ceil((f64(shared_s_915) * f64(1.25)))))) - f64(1.0));shared_N_981=Math.min(62.0,(f64((f64(2.0) * f64(Math.ceil((f64(shared_s_915) * f64(1.25)))))) + f64(3.0)));
{let shared_j_983:f64=0.0;for(;(shared_j_983 < f64(shared_N_981));shared_j_983++){let shared_i_985:f64=0.0;for(;(shared_i_985 < f64(shared_N_981));shared_i_985++){let shared_dx_987:f64=(f64((f64((f64(shared_X0_977) + f64(shared_i_985))) + f64(0.5))) - f64(shared_x_913));let shared_dy_989:f64=(f64((f64((f64(shared_Y0_979) + f64(shared_j_983))) + f64(0.5))) - f64(shared_y_914));let shared_k_991:f64=(f64((f64(shared_j_983) * f64(64.0))) + f64(shared_i_985));
$store5765(shared_MASK_890,shared_k_991,(shared_inPoly_863(shared_V_930,shared_dx_987,shared_dy_989)?1.0:0.0));
if(!(truth($get5766(shared_MASK_890,shared_k_991))))continue;
let shared_g_993:f64=atan2(shared_dy_989,shared_dx_987);
let shared_f_995:f64=0.0;
{let shared_q_997:f64=0.0;for(;(shared_q_997 < f64(shared_ang_940.length));shared_q_997++){let shared_a0_999:f64=$get5767(shared_ang_940,shared_q_997);let shared_a1_1001:f64=$get5768(shared_ang_940,(f64(((f64(shared_q_997) + f64(1.0)))) % f64(shared_ang_940.length)));
let shared_d_1003:f64=(f64(((f64(shared_g_993) - f64(shared_a0_999)))) % f64(TAU));let shared_span_1005:f64=(f64(((f64(shared_a1_1001) - f64(shared_a0_999)))) % f64(TAU));
if((shared_d_1003 < f64(0.0)))(shared_d_1003 += TAU);
if((shared_span_1005 < f64(0.0)))(shared_span_1005 += TAU);
if((shared_d_1003 <= f64(shared_span_1005))){(shared_f_995 = shared_q_997);
break;}}}
$store5769(shared_FACE_892,shared_k_991,shared_f_995);}}}
let shared_at_1007:((a0:f64,a1:f64)=>bool)=shared_fn1012;
{let shared_j_1016:f64=-(1.0);for(;(shared_j_1016 <= f64(shared_N_981));shared_j_1016++){let shared_i_1018:f64=-(1.0);for(;(shared_i_1018 <= f64(shared_N_981));shared_i_1018++){let shared_X_1020:f64=(f64(shared_X0_977) + f64(shared_i_1018));let shared_Y_1022:f64=(f64(shared_Y0_979) + f64(shared_j_1016));
if(!(shared_at_1007(shared_i_1018,shared_j_1016))){if(($logical5772=($logical5771=($logical5770=shared_at_1007((f64(shared_i_1018) - f64(1.0)),shared_j_1016),$logical5770?true:shared_at_1007((f64(shared_i_1018) + f64(1.0)),shared_j_1016)),$logical5771?true:shared_at_1007(shared_i_1018,(f64(shared_j_1016) - f64(1.0)))),$logical5772?true:shared_at_1007(shared_i_1018,(f64(shared_j_1016) + f64(1.0)))))shared_p_912.dot(shared_X_1020,shared_Y_1022,$get5773(shared_S_918,0.0),shared_alpha_919);
continue;}
if(shared_white_920){shared_p_912.dot(shared_X_1020,shared_Y_1022,WHITE,shared_alpha_919);
continue;}
let shared_L_1024:f64=$get5774(shared_lit_950,$get5775(shared_FACE_892,(f64((f64(shared_j_1016) * f64(64.0))) + f64(shared_i_1018))));let shared_edge_1026:bool=($logical5778=($logical5777=($logical5776=!(shared_at_1007((f64(shared_i_1018) - f64(1.0)),shared_j_1016)),$logical5776?true:!(shared_at_1007((f64(shared_i_1018) + f64(1.0)),shared_j_1016))),$logical5777?true:!(shared_at_1007(shared_i_1018,(f64(shared_j_1016) - f64(1.0))))),$logical5778?true:!(shared_at_1007(shared_i_1018,(f64(shared_j_1016) + f64(1.0)))));
let shared_c_1028:f64=((shared_L_1024 > f64(0.55))?$get5779(shared_S_918,shared_top_924):((shared_L_1024 > f64(0.15))?$get5780(shared_S_918,(f64(shared_top_924) - f64(1.0))):((shared_L_1024 > f64(-(0.3)))?$get5781(shared_S_918,(f64(shared_top_924) - f64(2.0))):$get5782(shared_S_918,(f64(shared_top_924) - f64(3.0))))));
if(shared_edge_1026)(shared_c_1028 = ((shared_L_1024 > f64(0.3))?$get5783(shared_S_918,(f64(shared_top_924) + f64(1.0))):((shared_L_1024 < f64(-(0.2)))?$get5784(shared_S_918,Math.max(1.0,(f64(shared_top_924) - f64(4.0)))):shared_c_1028)));
shared_p_912.dot(shared_X_1020,shared_Y_1022,shared_c_1028,shared_alpha_919);}}}}
function shared_fn934($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{const $bind5785:Array<f64>=$arg0;let shared_u_936:f64=$bind5785[0];let shared_v_938:f64=$bind5785[1];return [(f64(((f64((f64(shared_u_936) * f64(shared_ca_926))) - f64((f64(shared_v_938) * f64(shared_sa_928)))))) * f64(shared_s_915)),(f64(((f64((f64(shared_u_936) * f64(shared_sa_928))) + f64((f64(shared_v_938) * f64(shared_ca_926)))))) * f64(shared_s_915))];
return changetype<Array<f64>>(0);}
function shared_fn944($arg0:Array<f64>|null=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind5786:Array<f64>|null=$arg0;let shared_vx_946:f64=$bind5786![0];let shared_vy_948:f64=$bind5786![1];return atan2(shared_vy_948,shared_vx_946);
return NaN;}
function shared_fn955($arg0:Array<f64>|null=changetype<Array<f64>>(0),shared_i_960:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind5787:Array<f64>|null=$arg0;let shared_ax_957:f64=$bind5787![0];let shared_ay_959:f64=$bind5787![1];const $bind5789:Array<f64>|null=$get5788(shared_V_930,(f64(((f64(shared_i_960) + f64(1.0)))) % f64(shared_V_930.length)));let shared_bx_963:f64=$bind5789![0];let shared_by_965:f64=$bind5789![1];let shared_ex_967:f64=(f64(shared_bx_963) - f64(shared_ax_957));let shared_ey_969:f64=(f64(shared_by_965) - f64(shared_ay_959));let shared_l_971:f64=($logical5790=hypot(shared_ex_967,shared_ey_969),truth($logical5790)?$logical5790:1.0);
let shared_nx_973:f64=(f64(shared_ey_969) / f64(shared_l_971));let shared_ny_975:f64=(f64(-(shared_ex_967)) / f64(shared_l_971));
if(((f64((f64(shared_nx_973) * f64(((f64(shared_ax_957) + f64(shared_bx_963)))))) + f64((f64(shared_ny_975) * f64(((f64(shared_ay_959) + f64(shared_by_965))))))) < f64(0.0)))(((shared_nx_973 = -(shared_nx_973))) , ((shared_ny_975 = -(shared_ny_975))));
return (f64((f64(shared_nx_973) * f64(shared_LX_859))) + f64((f64(shared_ny_975) * f64(shared_LY_861))));
return NaN;}
function shared_fn1012(shared_i_1013:f64=NaN,shared_j_1014:f64=NaN):bool{return ($logical5795=($logical5793=($logical5792=($logical5791=(shared_i_1013 >= f64(0.0)),$logical5791?(shared_j_1014 >= f64(0.0)):false),$logical5792?(shared_i_1013 < f64(shared_N_981)):false),$logical5793?(shared_j_1014 < f64(shared_N_981)):false),$logical5795?($get5794(shared_MASK_890,(f64((f64(shared_j_1014) * f64(64.0))) + f64(shared_i_1013))) == 1.0):false);
return false;}
function scene_create_1030(scene_o_1039:Record1209=changetype<Record1209>(0)):Record4178{scene_S_1041=fit(scene_o_1039.v_palette,8.0);scene_G_1043=fit(scene_o_1039.v_glow,5.0);scene_R_1045=new Rng(scene_o_1039.v_seed);let scene_floor_1047:((a0:f64)=>f64)=scene_fn1050;scene_REACH_1052=scene_o_1039.v_reach;
scene_DUST_1054=mix($get5796(scene_S_1041,6.0),hex(-7043956.0),0.4);scene_DUST2_1056=mix($get5797(scene_S_1041,5.0),hex(-9149332.0),0.35);
scene_ps_1058=new Particles(scene_R_1045,scene_floor_1047,[$get5803(scene_G_1043,4.0),$get5804(scene_G_1043,3.0),$get5805(scene_G_1043,2.0),$get5806(scene_G_1043,1.0)],0);
scene_bits_1060=new support_Class619($object5807(scene_floor_1047));scene_lights_1062=new Lights();
scene_rift_1064=[];
{let scene_x_1066:f64=-(scene_REACH_1052);for(;(scene_x_1066 <= f64(scene_REACH_1052));(scene_x_1066 += scene_R_1045.range(2.5,5.0)))scene_rift_1064.push([scene_x_1066,scene_R_1045.int(0.0,2.0)]);}
scene_slabs_1068=[];
{let scene_x_1070:f64=(f64(-(scene_REACH_1052)) + f64(8.0));for(;(scene_x_1070 < f64((f64(scene_REACH_1052) - f64(6.0))));(scene_x_1070 += scene_R_1045.range(12.0,17.0)))scene_slabs_1068.push($object5809((f64(scene_x_1070) + f64(scene_R_1045.range(-(2.0),2.0))),0.0,0.0,0.0,0.0,true,scene_R_1045.range(4.5,6.0),scene_R_1045.sign(),[[-(1.0),-(0.38)],[1.0,-(0.42)],[1.02,0.4],[-(0.98),0.38]]));}
scene_t_1072=0.0;scene_j_1074=0.0;
scene_open_1076=scene_fn1079;
scene_gap_1081=scene_fn1085;
scene_heat_1088=scene_fn1091;
scene_shake_1093=scene_fn1096;
return $object5811(scene_fn1109,scene_fn1159,scene_fn1199);
return changetype<Record4178>(0);}
function scene_fn1050($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1079():f64{return (f64((f64(ease_outCubic(clamp((f64(((f64(scene_t_1072) - f64($get5812(scene_JOLTS_1032,0.0))))) / f64(0.45))))) * f64(scene_REACH_1052))) * f64(((f64(0.55) + f64((f64(0.45) * f64(smooth($get5813(scene_JOLTS_1032,1.0),(f64($get5814(scene_JOLTS_1032,1.0)) + f64(0.3)),scene_t_1072))))))));
return NaN;}
function scene_fn1085(scene_x_1086:f64=NaN):f64{return (f64((f64(((f64(1.0) - f64(smooth(scene_CLOSE_1034,(f64(scene_CLOSE_1034) + f64(0.5)),scene_t_1072))))) * f64(((f64(1.0) + f64((f64(2.6) * f64(((f64(1.0) - f64((f64(Math.abs(scene_x_1086)) / f64(scene_REACH_1052))))))))))))) * f64(((f64(0.6) + f64((f64(0.4) * f64(smooth($get5815(scene_JOLTS_1032,1.0),(f64($get5816(scene_JOLTS_1032,2.0)) + f64(0.2)),scene_t_1072))))))));
return NaN;}
function scene_fn1091():f64{return (f64((f64(smooth(0.0,0.3,scene_t_1072)) * f64(((f64(1.0) - f64(smooth(1.4,(f64(scene_CLOSE_1034) + f64(0.3)),scene_t_1072))))))) * f64(((f64(0.8) + f64((f64(0.2) * f64(sin((f64(scene_t_1072) * f64(17.0))))))))));
return NaN;}
function scene_fn1096():f64{return $reduce5817(scene_JOLTS_1032,scene_fn1102,0.0);
return NaN;}
function scene_fn1102(scene_s_1103:f64=NaN,scene_tj_1104:f64=NaN,scene_i_1105:f64=NaN,$arg3:Array<f64>=changetype<Array<f64>>(0)):f64{return (((scene_t_1072 > f64(scene_tj_1104))?(f64(scene_s_1103) + f64((f64((f64(exp((f64(-(((f64(scene_t_1072) - f64(scene_tj_1104))))) * f64(9.0)))) * f64(sin((f64(((f64(scene_t_1072) - f64(scene_tj_1104)))) * f64(80.0)))))) * f64(((f64(1.6) - f64((f64(scene_i_1105) * f64(0.3))))))))):scene_s_1103));
return NaN;}
function scene_fn1109(scene_dt_1110:f64=NaN):void{(scene_t_1072 += scene_dt_1110);
let scene_f_1112:f64=Math.min(1.0,(f64(scene_dt_1110) * f64(120.0)));
while(($logical5819=(scene_j_1074 < f64(scene_JOLTS_1032.length)),$logical5819?(scene_t_1072 >= f64($get5818(scene_JOLTS_1032,scene_j_1074))):false)){let scene_k_1114:f64=(f64(1.0) - f64((f64(scene_j_1074) * f64(0.2))));let scene_L_1116:f64=(f64(scene_open_1076()) + f64(10.0));
scene_j_1074++;
scene_lights_1062.add(0.0,-(2.0),60.0,$get5820(scene_G_1043,2.0),(f64(0.5) * f64(scene_k_1114)),0.5);
scene_lights_1062.add(0.0,-(2.0),26.0,WHITE,(f64(0.4) * f64(scene_k_1114)),0.07);
{const $items5821=scene_slabs_1068;for(let $i5822:i32=0;$i5822<$items5821.length;$i5822++){let scene_s_1118:Record3963=$items5821[$i5822];{let scene_d_1120:f64=(f64(Math.abs(scene_s_1118.v_x)) / f64(scene_REACH_1052));
if(($logical5823=(Math.abs(scene_s_1118.v_x) > f64(scene_L_1116)),$logical5823?true:scene_R_1045.chance((f64(0.25) + f64((f64(scene_d_1120) * f64(0.3)))))))continue;
((((scene_s_1118.v_rest = false)) , ((scene_s_1118.v_vy = (f64((f64(-(scene_R_1045.range(70.0,170.0))) * f64(scene_k_1114))) * f64(((f64(1.0) - f64((f64(scene_d_1120) * f64(0.5)))))))))) , ((scene_s_1118.v_va = (f64(scene_s_1118.v_side) * f64(scene_R_1045.range(3.0,8.0))))));}}}
{let scene_i_1122:f64=0.0;for(;(scene_i_1122 < f64((f64(70.0) * f64(scene_k_1114))));scene_i_1122++){let scene_x_1124:f64=scene_R_1045.range(-(scene_L_1116),scene_L_1116);let scene_a_1126:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1045.range(-(0.6),0.6)));let scene_sp_1128:f64=(f64(scene_R_1045.range(40.0,200.0)) * f64(scene_k_1114));
scene_ps_1058.spawn(11.0,scene_x_1124,-(1.0),(f64(cos(scene_a_1126)) * f64(scene_sp_1128)),(f64(sin(scene_a_1126)) * f64(scene_sp_1128)),scene_R_1045.range(0.6,1.2),[$get5828(scene_S_1041,7.0),$get5829(scene_S_1041,6.0),$get5830(scene_S_1041,5.0),$get5831(scene_S_1041,4.0)][i32(Math.floor(scene_R_1045.next()*[$get5832(scene_S_1041,7.0),$get5833(scene_S_1041,6.0),$get5834(scene_S_1041,5.0),$get5835(scene_S_1041,4.0)].length))],(scene_R_1045.chance(0.35)?2.0:1.0));}}
{let scene_i_1130:f64=0.0;for(;(scene_i_1130 < f64((f64(8.0) * f64(scene_k_1114))));scene_i_1130++){let scene_x_1132:f64=(f64(scene_R_1045.range(-(scene_L_1116),scene_L_1116)) * f64(0.8));let scene_a_1134:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1045.range(-(0.9),0.9)));let scene_sp_1136:f64=(f64(scene_R_1045.range(100.0,230.0)) * f64(scene_k_1114));
scene_bits_1060.add($object5836(support_B_617.v_CHUNK,scene_x_1132,-(2.0),(f64(cos(scene_a_1134)) * f64(scene_sp_1136)),(f64(sin(scene_a_1134)) * f64(scene_sp_1136)),1.0,0.5,0.3,Math.min(scene_R_1045.range(1.1,1.6),(f64((f64(3.1) - f64(0.1))) - f64(scene_t_1072))),scene_R_1045.range(0.0,TAU),scene_R_1045.range(-(14.0),14.0),scene_R_1045.range(1.6,3.2),shared_stoneShape_836(scene_R_1045)));}}
{let scene_i_1138:f64=0.0;for(;(scene_i_1138 < f64((f64(14.0) * f64(scene_k_1114))));scene_i_1138++){let scene_x_1140:f64=(f64(scene_R_1045.range(-(scene_L_1116),scene_L_1116)) * f64(0.9));
scene_ps_1058.spawn(8.0,scene_x_1140,-(scene_R_1045.range(1.0,4.0)),scene_R_1045.range(-(40.0),40.0),(f64(-(scene_R_1045.range(15.0,55.0))) * f64(scene_k_1114)),scene_R_1045.range(1.0,1.7),(scene_R_1045.chance(0.5)?scene_DUST_1054:scene_DUST2_1056),(f64(scene_R_1045.range(4.0,7.0)) * f64(scene_k_1114)),scene_R_1045.range(0.0,0.15),support_PF_615.v_BIG);}}
{let scene_i_1142:f64=0.0;for(;(scene_i_1142 < f64((f64(10.0) * f64(scene_k_1114))));scene_i_1142++){let scene_x_1144:f64=(f64(scene_R_1045.range(-(scene_L_1116),scene_L_1116)) * f64(0.7));let scene_a_1146:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1045.range(-(1.0),1.0)));let scene_sp_1148:f64=scene_R_1045.range(120.0,300.0);
scene_ps_1058.spawn(0.0,scene_x_1144,-(1.0),(f64(cos(scene_a_1146)) * f64(scene_sp_1148)),(f64(sin(scene_a_1146)) * f64(scene_sp_1148)),scene_R_1045.range(0.12,0.3));}}}
if(($logical5839=($logical5838=(scene_t_1072 > f64($get5837(scene_JOLTS_1032,0.0))),$logical5838?(scene_t_1072 < f64(scene_CLOSE_1034)):false),$logical5839?scene_R_1045.chance((f64(0.3) * f64(scene_f_1112))):false)){let scene_x_1150:f64=(f64(scene_R_1045.range(-(1.0),1.0)) * f64(scene_open_1076()));
scene_ps_1058.spawn(11.0,scene_x_1150,-(1.0),scene_R_1045.range(-(20.0),20.0),-(scene_R_1045.range(20.0,70.0)),scene_R_1045.range(0.5,0.8),[$get5842(scene_S_1041,6.0),$get5843(scene_S_1041,5.0)][i32(Math.floor(scene_R_1045.next()*[$get5844(scene_S_1041,6.0),$get5845(scene_S_1041,5.0)].length))],1.0);
if(scene_R_1045.chance(0.3))scene_ps_1058.spawn(7.0,scene_x_1150,-(1.0),scene_R_1045.range(-(10.0),10.0),-(scene_R_1045.range(20.0,45.0)),Math.min(scene_R_1045.range(0.6,1.2),(f64((f64(3.1) - f64(0.1))) - f64(scene_t_1072))),$get5846(scene_G_1043,3.0),1.0);
if(scene_R_1045.chance(0.25))scene_ps_1058.spawn(5.0,scene_x_1150,-(1.0),scene_R_1045.range(-(15.0),15.0),-(scene_R_1045.range(4.0,14.0)),scene_R_1045.range(0.5,0.8),scene_DUST2_1056,scene_R_1045.range(2.0,3.5));}
{const $items5847=scene_slabs_1068;for(let $i5848:i32=0;$i5848<$items5847.length;$i5848++){let scene_s_1152:Record3963=$items5847[$i5848];{if(scene_s_1152.v_rest)continue;
(scene_s_1152.v_vy += (f64(950.0) * f64(scene_dt_1110)));
(scene_s_1152.v_y += (f64(scene_s_1152.v_vy) * f64(scene_dt_1110)));
(scene_s_1152.v_a += (f64(scene_s_1152.v_va) * f64(scene_dt_1110)));
if(($logical5849=(scene_s_1152.v_y >= f64(0.0)),$logical5849?(scene_s_1152.v_vy > f64(0.0)):false)){(scene_s_1152.v_y = 0.0);
(scene_s_1152.v_a = clamp(scene_s_1152.v_a,-(0.45),0.45));
if((scene_s_1152.v_vy > f64(160.0)))(((scene_s_1152.v_vy *= -(0.25))) , ((scene_s_1152.v_va *= -(0.4))));else {(scene_s_1152.v_rest = true);
{let scene_i_1154:f64=0.0;for(;(scene_i_1154 < f64(3.0));scene_i_1154++)scene_ps_1058.spawn(5.0,(f64(scene_s_1152.v_x) + f64(scene_R_1045.range(-(5.0),5.0))),-(0.5),(f64(scene_R_1045.sign()) * f64(scene_R_1045.range(10.0,40.0))),-(scene_R_1045.range(2.0,12.0)),scene_R_1045.range(0.4,0.7),scene_DUST2_1056,scene_R_1045.range(1.5,3.0));}}}}}}
scene_bits_1060.update(scene_dt_1110);
{const $items5850=scene_bits_1060.v_list;for(let $i5851:i32=0;$i5851<$items5850.length;$i5851++){let scene_b_1156:Record1835|null=$items5850[$i5851];if(($logical5852=scene_b_1156!.v_rest,$logical5852?!(scene_b_1156!.v_dusted):false)){(scene_b_1156!.v_dusted = true);
scene_ps_1058.spawn(5.0,scene_b_1156!.v_x,-(0.5),(f64(scene_R_1045.sign()) * f64(scene_R_1045.range(8.0,30.0))),-(scene_R_1045.range(2.0,10.0)),Math.min(scene_R_1045.range(0.3,0.6),(f64((f64(3.1) - f64(0.1))) - f64(scene_t_1072))),scene_DUST2_1056,scene_R_1045.range(1.3,2.4));}}}
scene_ps_1058.update(scene_dt_1110);
scene_lights_1062.update(scene_dt_1110);}
function scene_fn1159(scene_p_1160:Writer=changetype<Writer>(0)):void{let scene_L_1162:f64=scene_open_1076();let scene_hk_1164:f64=scene_heat_1088();let scene_jx_1166:f64=scene_shake_1093();let scene_fade_1168:f64=(f64(1.0) - f64(smooth((f64(scene_CLOSE_1034) + f64(0.3)),(f64(scene_CLOSE_1034) + f64(0.7)),scene_t_1072)));
if((scene_t_1072 > f64($get5853(scene_JOLTS_1032,0.0)))){let scene_i_1170:f64=1.0;for(;(scene_i_1170 < f64(scene_rift_1064.length));scene_i_1170++){const $bind5855:Array<f64>|null=$get5854(scene_rift_1064,(f64(scene_i_1170) - f64(1.0)));let scene_x0_1173:f64=$bind5855![0];let scene_d0_1175:f64=$bind5855![1];const $bind5857:Array<f64>|null=$get5856(scene_rift_1064,scene_i_1170);let scene_x1_1178:f64=$bind5857![0];let scene_d1_1180:f64=$bind5857![1];
if((Math.abs(scene_x0_1173) > f64(scene_L_1162)))continue;
{let scene_x_1182:f64=Math.ceil(scene_x0_1173);for(;(scene_x_1182 < f64(scene_x1_1178));scene_x_1182++){let scene_u_1184:f64=(f64(((f64(scene_x_1182) - f64(scene_x0_1173)))) / f64(((f64(scene_x1_1178) - f64(scene_x0_1173)))));let scene_d_1186:f64=round((f64(scene_d0_1175) + f64((f64(((f64(scene_d1_1180) - f64(scene_d0_1175)))) * f64(scene_u_1184)))));let scene_w_1188:f64=scene_gap_1081(scene_x_1182);let scene_X_1190:f64=(f64(scene_x_1182) + f64(scene_jx_1166));
if((scene_w_1188 < f64(0.4))){scene_p_1160.dot(scene_X_1190,scene_d_1186,$get5858(scene_S_1041,1.0),scene_fade_1168);
continue;}
scene_p_1160.dot(scene_X_1190,(f64(scene_d_1186) - f64(1.0)),$get5859(scene_S_1041,6.0),scene_fade_1168);
let scene_deep_1192:f64=(f64(rand(Math.floor((f64(scene_x_1182) / f64(3.0))),41.0)) + f64((f64(((f64(scene_w_1188) - f64(1.5)))) * f64(0.35))));let scene_hot_1194:f64=(f64((f64(scene_hk_1164) * f64(clamp((f64(scene_deep_1192) - f64(0.35)),0.0,1.0)))) * f64(1.6));
{let scene_y_1196:f64=0.0;for(;(scene_y_1196 < f64(scene_w_1188));scene_y_1196++)scene_p_1160.dot(scene_X_1190,(f64(scene_d_1186) + f64(scene_y_1196)),(($logical5860=(scene_y_1196 > f64((f64((f64(scene_w_1188) / f64(2.0))) - f64(1.0)))),$logical5860?(scene_hot_1194 > f64(0.25)):false)?((($logical5861=(scene_hot_1194 > f64(0.9)),$logical5861?(rand(scene_x_1182,Math.floor((f64(scene_t_1072) * f64(12.0)))) < f64(0.6)):false)?$get5862(scene_G_1043,3.0):$get5863(scene_G_1043,2.0))):(($logical5864=(scene_y_1196 > f64((f64((f64(scene_w_1188) / f64(2.0))) - f64(1.0)))),$logical5864?(scene_hot_1194 > f64(0.08)):false)?$get5865(scene_G_1043,1.0):$get5866(scene_S_1041,0.0))),scene_fade_1168);}
scene_p_1160.dot(scene_X_1190,(f64(scene_d_1186) + f64(Math.ceil(scene_w_1188))),$get5867(scene_S_1041,2.0),scene_fade_1168);}}
if(($logical5868=((f64(scene_i_1170) % f64(3.0)) == 0.0),$logical5868?(scene_hk_1164 > f64(0.0)):false))scene_p_1160.glow((f64(scene_x1_1178) + f64(scene_jx_1166)),(f64(scene_d1_1180) + f64(1.0)),9.0,$get5869(scene_G_1043,2.0),(f64((f64(0.35) * f64(scene_hk_1164))) * f64(((f64(1.0) - f64((f64(Math.abs(scene_x1_1178)) / f64(((f64(scene_REACH_1052) * f64(1.2)))))))))));}}
scene_ps_1058.draw(1);}
function scene_fn1199(scene_p_1200:Writer=changetype<Writer>(0)):void{let scene_jx_1202:f64=scene_shake_1093();let scene_sink_1204:f64=smooth(scene_CLOSE_1034,(f64(scene_CLOSE_1034) + f64(0.6)),scene_t_1072);
{const $items5870=scene_slabs_1068;for(let $i5871:i32=0;$i5871<$items5870.length;$i5871++){let scene_s_1206:Record3963=$items5870[$i5871];if(($logical5874=!((($logical5873=($logical5872=scene_s_1206.v_rest,$logical5872?(scene_s_1206.v_a == 0.0):false),$logical5873?(scene_s_1206.v_y == 0.0):false))),$logical5874?(scene_sink_1204 < f64(1.0)):false))shared_drawRock_838(scene_p_1200,(f64(scene_s_1206.v_x) + f64(scene_jx_1202)),(f64((f64(scene_s_1206.v_y) - f64(1.5))) + f64((f64(scene_sink_1204) * f64(4.0)))),scene_s_1206.v_s,scene_s_1206.v_a,scene_s_1206.v_pts,scene_S_1041,(f64(1.0) - f64(scene_sink_1204)));}}
{const $items5875=scene_bits_1060.v_list;for(let $i5876:i32=0;$i5876<$items5875.length;$i5876++){let scene_b_1208:Record1835|null=$items5875[$i5876];shared_drawRock_838(scene_p_1200,scene_b_1208!.v_x,scene_b_1208!.v_y,scene_b_1208!.v_s,scene_b_1208!.v_a,scene_b_1208!.v_pts,scene_S_1041,Math.min(1.0,(f64(scene_b_1208!.v_life) / f64(0.4))));}}
scene_ps_1058.draw(0);
scene_lights_1062.draw();}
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
let support_PF_615:Record1778=$object5877(1.0,2.0,4.0);
let support_B_617:Record1790=$object5878(0.0,1.0,2.0);
let shared_LX_859:f64=-(0.6);let shared_LY_861:f64=-(0.8);
let shared_inPoly_863:((a0:Array<Array<f64>|null>,a1:f64,a2:f64)=>bool)=shared_fn869;
let shared_MASK_890:Uint8Array=new Uint8Array(i32((f64(64.0) * f64(64.0))));let shared_FACE_892:Int8Array=new Int8Array(i32((f64(64.0) * f64(64.0))));let shared_ROWS_894:f64=400.0;let shared_RL_896:Float32Array=new Float32Array(i32(shared_ROWS_894));let shared_RR_898:Float32Array=new Float32Array(i32(shared_ROWS_894));let shared_RU_900:Float32Array=new Float32Array(i32(shared_ROWS_894));
let scene_JOLTS_1032:Array<f64>=[0.06,0.5,0.92];let scene_CLOSE_1034:f64=2.2;
function $array5707(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5708():Record473{const r=new Record473();return r;}
function $get5710(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5711(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5713(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5717(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push5718(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5719():Record514{const r=new Record514();return r;}
function $get5721(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5723(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5725(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5728(a0:f64):Record1701{const r=new Record1701();r.v_length=a0;return r;}
function $from5730(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5732(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5733(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5734(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5736(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5737(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5738(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5739(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5740(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5741():Record2621{const r=new Record2621();return r;}
function $array5742(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5749(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5751(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5755(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5757(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5760(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5761(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5762(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array5763(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array5764(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $store5765(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get5766(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5767(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5768(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store5769(a:Int8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i8(r);return r;}
function $get5773(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5774(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5775(a:Int8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5779(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5780(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5781(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5782(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5783(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5784(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5788(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5794(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5796(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5797(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5799(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5800(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5801(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5802(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5798(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3867{const r=new Record3867();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get5803(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5804(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5805(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5806(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5807(a0:((a0:f64)=>f64)):Record3895{const r=new Record3895();r.v_ground=a0;return r;}
function $object5809(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool,a6:f64,a7:f64,a8:Array<Array<f64>>):Record3963{const r=new Record3963();r.v_x=a0;r.v_y=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_rest=a5;r.has_v_rest=true;r.v_s=a6;r.v_side=a7;r.v_pts=a8;return r;}
function $object5811(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4178{const r=new Record4178();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get5812(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5813(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5814(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5815(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5816(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $reduce5817(a:Array<f64>,cb:((a0:f64,a1:f64,a2:f64,a3:Array<f64>)=>f64),v:f64):f64{for(let i:i32=0;i<a!.length;i++)v=cb(v,a![i],f64(i),a);return v;}
function $get5818(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5820(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5824(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5825(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5828(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5829(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5830(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5831(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5832(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5833(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5834(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5835(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5836(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Array<Array<f64>>):Record1835|null{const r=new Record1835();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;r.v_pts=a12;return r;}
function $get5837(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5840(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5841(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5842(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5843(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5844(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5845(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5846(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5853(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5854(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5856(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5858(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5859(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5862(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5863(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5865(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5866(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5867(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5869(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5877(a0:f64,a1:f64,a2:f64):Record1778{const r=new Record1778();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5878(a0:f64,a1:f64,a2:f64):Record1790{const r=new Record1790();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5880(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1835|null,a12:f64,a13:f64):Record1835|null{const r=new Record1835();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}if(a11!.v_pts!=null){r.v_pts=a11!.v_pts;}if(a11!.has_v_dusted){r.v_dusted=a11!.v_dusted;r.has_v_dusted=true;}r.v_life=a12;r.v_max=a13;return r;}
function $get5882(a:Array<Record1835|null>,i:f64):Record1835|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1835>(0);}
function $array5889(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5891(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5892(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5893(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5894(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5895(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5896():Record3895{const r=new Record3895();return r;}
let savedFx:Record4178=changetype<Record4178>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1209();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_glow=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28])))];o.v_reach=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1030(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
