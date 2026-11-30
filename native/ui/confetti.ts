// Native port of ui/confetti; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1551{v_length:f64=NaN;}
class Record2471{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1064{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record3089{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3523{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record915{v_t:f64=NaN;v_x:f64=NaN;v_a:f64=NaN;v_y:f64=NaN;}
class Record3333{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_c:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_ang:f64=NaN;v_spin:f64=NaN;v_flip:f64=NaN;v_fs:f64=NaN;v_ph:f64=NaN;v_amp:f64=NaN;v_fw:f64=NaN;v_x0:f64=NaN;v_mode:f64=NaN;v_rest:f64=NaN;v_fall:f64=NaN;}
class Record3457{v_length:f64=NaN;}
class Record3453{v_pts:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_vx:f64=NaN;v_vy:f64=NaN;v_c:f64=NaN;v_ph:f64=NaN;v_amp:f64=NaN;v_fw:f64=NaN;v_mode:f64=NaN;v_x0:f64=NaN;v_curl:f64=NaN;v_fall:f64=NaN;}
class support_Class619{v_list:Array<Record1685|null>=changetype<Array<Record1685|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1650=$object4819()){(this.v_list = []);
(this.v_ground = ($nullish4820=support_opts_625.v_ground,($nullish4820==null?(support_fn628):$nullish4820)));}
add(support_b_635:Record1685|null=changetype<Record1685>(0)):void{let support_life_637:f64=($nullish4802=support_b_635!.v_life,(isNaN($nullish4802)?1.0:$nullish4802));
this.v_list.push($object4803(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1685|null=$get4805(this.v_list,support_i_649);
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
if(($logical4807=($logical4806=(support_b_651!.v_g <= f64(0.0)),$logical4806?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4807?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4808=(support_b_651!.v_bounce > f64(0.0)),$logical4808?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4809=this.v_list;for(let $i4810:i32=0;$i4810<$items4809.length;$i4810++){let support_b_663:Record1685|null=$items4809[$i4810];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4812(((($nullish4813=support_b_663!.v_ramp,($nullish4813==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4813))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4814(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4815(support_R_673,(f64(support_n_675) - f64(1.0))):$get4816(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4817(support_R_673,(f64(support_n_675) - f64(3.0))):$get4818(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1628{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1640{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1685{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1650{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4698:bool=false;
let $logical4707:f64=NaN;
let $logical4708:f64=NaN;
let $logical4727:bool=false;
let $nullish4735:f64=NaN;
let $nullish4736:f64=NaN;
let $logical4737:bool=false;
let $logical4738:bool=false;
let $logical4739:bool=false;
let $logical4740:bool=false;
let $logical4742:bool=false;
let $logical4744:bool=false;
let $logical4745:bool=false;
let $logical4746:bool=false;
let $logical4747:bool=false;
let $logical4748:bool=false;
let $logical4776:f64=NaN;
let $logical4780:bool=false;
let $logical4781:bool=false;
let $logical4784:bool=false;
let $logical4796:bool=false;
let $logical4797:bool=false;
let $nullish4802:f64=NaN;
let $logical4806:bool=false;
let $logical4807:bool=false;
let $logical4808:bool=false;
let $nullish4811:Array<f64>=changetype<Array<f64>>(0);
let $nullish4813:Array<f64>=changetype<Array<f64>>(0);
let $nullish4820:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_a_1046:f64=NaN;
let scene_c_1044:f64=NaN;
let scene_sa_1042:f64=NaN;
let scene_ca_1040:f64=NaN;
let scene_w_1038:f64=NaN;
let scene_fw_1036:f64=NaN;
let scene_b_1034:Record3333=changetype<Record3333>(0);
let scene_r_1006:Record3453=changetype<Record3453>(0);
let scene_my_931:f64=NaN;
let scene_mx_929:f64=NaN;
let scene_t_958:f64=NaN;
let scene_kick_913:((a0:f64,a1:Record915)=>f64)=changetype<((a0:f64,a1:Record915)=>f64)>(0);
let scene_end_911:f64=NaN;
let scene_fired_909:Array<bool>=changetype<Array<bool>>(0);
let scene_ribbons_907:Array<Record3453>=changetype<Array<Record3453>>(0);
let scene_bits_905:Array<Record3333>=changetype<Array<Record3333>>(0);
let scene_lights_903:Lights=changetype<Lights>(0);
let scene_ps_898:Particles=changetype<Particles>(0);
let scene_R_896:Rng=changetype<Rng>(0);
let scene_C_894:Array<f64>=changetype<Array<f64>>(0);
let scene_by_866:f64=NaN;
let scene_bx_864:f64=NaN;
let scene_sa_862:f64=NaN;
let scene_ca_860:f64=NaN;
let scene_alpha_858:f64=NaN;
let scene_C_857:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4698=(numbers_t_415 <= f64(numbers_t0_416)),$logical4698?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4699((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4700()):Array<Array<f64>|null>{const $bind4701:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4701.v_jag)?0.22:$bind4701.v_jag);let shape_depth_485:f64=(isNaN($bind4701.v_depth)?5.0:$bind4701.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4702(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4704:Array<f64>|null=$get4703(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4704![0];let shape_ay_498:f64=$bind4704![1];const $bind4706:Array<f64>|null=$get4705(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4706![0];let shape_by_503:f64=$bind4706![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4710(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4707=shape_L_509,truth($logical4707)?$logical4707:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4708=shape_L_509,truth($logical4708)?$logical4708:1.0)))))) * f64(shape_off_511))))],$get4709(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4711()):Array<Array<Array<f64>|null>>{const $bind4712:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4712.v_count)?3.0:$bind4712.v_count);let shape_len_523:f64=(isNaN($bind4712.v_len)?20.0:$bind4712.v_len);let shape_jag_525:f64=(isNaN($bind4712.v_jag)?0.3:$bind4712.v_jag);let shape_spread_527:f64=(isNaN($bind4712.v_spread)?0.9:$bind4712.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4714:Array<f64>|null=$get4713(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4714![0];let shape_y_538:f64=$bind4714![1];const $bind4716:Array<f64>|null=$get4715(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4716![0];let shape_py_543:f64=$bind4716![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4717(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4722(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4724((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4725(support_R_707,(f64(support_n_709) - f64(2.0))):$get4726(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4727=(support_r_739 <= f64(0.0)),$logical4727?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4728((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4729(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4730(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4731(support_R_750,(f64(support_n_752) - f64(3.0))):$get4732(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2471=$object4733()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4734((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4735=support_opts_786.v_a,(isNaN($nullish4735)?1.0:$nullish4735));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4736=support_opts_786.v_glint,(isNaN($nullish4736)?-(1.0):$nullish4736));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4740=($logical4738=($logical4737=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4737?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4738?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4740?true:(($logical4739=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4739?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4741(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4742=(support_glint_805 >= f64(0.0)),$logical4742?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4743(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4745=($logical4744=(support_u_816 >= f64(0.0)),$logical4744?(support_u_816 <= f64(1.0)):false),$logical4745?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function scene_popper_836(scene_p_852:Writer=changetype<Writer>(0),scene_x_853:f64=NaN,scene_y_854:f64=NaN,scene_a_855:f64=NaN,scene_k_856:f64=NaN,$arg5:Array<f64>=changetype<Array<f64>>(0),$arg6:f64=NaN):void{scene_C_857=$arg5;scene_alpha_858=$arg6;scene_ca_860=cos(scene_a_855);scene_sa_862=sin(scene_a_855);scene_bx_864=(f64(scene_x_853) - f64((f64(scene_ca_860) * f64(scene_k_856))));scene_by_866=(f64(scene_y_854) - f64((f64(scene_sa_862) * f64(scene_k_856))));
scene_p_852.shade((f64(scene_bx_864) - f64(12.0)),(f64(scene_by_866) - f64(12.0)),(f64(scene_bx_864) + f64(12.0)),(f64(scene_by_866) + f64(12.0)),scene_fn872);}
function scene_fn872(scene_px_873:f64=NaN,scene_py_874:f64=NaN,scene_o_875:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_877:f64=(f64(scene_px_873) - f64(scene_bx_864));let scene_dy_879:f64=(f64(scene_py_874) - f64(scene_by_866));let scene_u_881:f64=(f64((f64(scene_dx_877) * f64(scene_ca_860))) + f64((f64(scene_dy_879) * f64(scene_sa_862))));let scene_v_883:f64=(f64((f64(-(scene_dx_877)) * f64(scene_sa_862))) + f64((f64(scene_dy_879) * f64(scene_ca_860))));
if(($logical4746=(scene_u_881 < f64(0.0)),$logical4746?true:(scene_u_881 > f64(11.0))))return NaN;
let scene_hw_885:f64=(f64(0.8) + f64((f64(scene_u_881) * f64(0.32))));
if((Math.abs(scene_v_883) > f64((f64(scene_hw_885) + f64(0.6)))))return NaN;
(scene_o_875.a = scene_alpha_858);
if(($logical4748=($logical4747=(Math.abs(scene_v_883) > f64((f64(scene_hw_885) - f64(0.4)))),$logical4747?true:(scene_u_881 > f64(10.2))),$logical4748?true:(scene_u_881 < f64(0.8))))return scene_INK_842;
let scene_stripe_887:bool=((f64(Math.floor((f64(((f64(scene_u_881) + f64((f64(scene_v_883) * f64(0.6)))))) / f64(2.2)))) % f64(2.0)) == 0.0);
return (scene_stripe_887?(((scene_v_883 < f64(0.0))?$get4749(scene_C_857,2.0):scale($get4750(scene_C_857,2.0),0.75))):((scene_v_883 < f64(0.0))?WHITE:hex(-2572088.0)));
return NaN;}
function scene_create_838(scene_o_892:Record1064=changetype<Record1064>(0)):Record3523{scene_C_894=fit(scene_o_892.v_palette,7.0);scene_R_896=new Rng(scene_o_892.v_seed);
scene_ps_898=new Particles(scene_R_896,scene_fn901,[-1.0,-5835777.0,-12729601.0,-13989121.0],0);scene_lights_903=new Lights();
scene_bits_905=[];scene_ribbons_907=[];scene_fired_909=[false,false];scene_end_911=(f64(3.4) - f64(0.05));
scene_kick_913=scene_fn918;
scene_fire_922
scene_t_958=0.0;
return $object4752(scene_fn962,scene_fn991,scene_fn995);
return changetype<Record3523>(0);}
function scene_fn901($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn918(scene_t_919:f64=NaN,scene_pp_920:Record915=changetype<Record915>(0)):f64{return (((scene_t_919 < f64(scene_pp_920.v_t))?0.0:(f64(3.0) * f64(exp((f64(-(((f64(scene_t_919) - f64(scene_pp_920.v_t))))) * f64(14.0)))))));
return NaN;}
function scene_fire_922(scene_pp_927:Record915=changetype<Record915>(0)):void{scene_mx_929=(f64(scene_pp_927.v_x) + f64((f64(cos(scene_pp_927.v_a)) * f64(11.0))));scene_my_931=(f64(scene_pp_927.v_y) + f64((f64(sin(scene_pp_927.v_a)) * f64(11.0))));
scene_lights_903.add(scene_mx_929,scene_my_931,34.0,WHITE,0.6,0.12);
scene_lights_903.add(scene_mx_929,scene_my_931,50.0,$get4753(scene_C_894,2.0),0.4,0.4);
{let scene_i_933:f64=0.0;for(;(scene_i_933 < f64(6.0));scene_i_933++)scene_ps_898.spawn(8.0,scene_mx_929,scene_my_931,(f64((f64(cos(scene_pp_927.v_a)) * f64(scene_R_896.range(20.0,60.0)))) + f64(scene_R_896.range(-(10.0),10.0))),(f64(sin(scene_pp_927.v_a)) * f64(scene_R_896.range(20.0,60.0))),scene_R_896.range(0.6,1.0),hex(-10463651.0),scene_R_896.range(2.5,4.0));}
{let scene_i_935:f64=0.0;for(;(scene_i_935 < f64(12.0));scene_i_935++){let scene_an_937:f64=(f64(scene_pp_927.v_a) + f64(scene_R_896.range(-(0.5),0.5)));let scene_sp_939:f64=scene_R_896.range(120.0,260.0);
scene_ps_898.spawn(0.0,scene_mx_929,scene_my_931,(f64(cos(scene_an_937)) * f64(scene_sp_939)),(f64(sin(scene_an_937)) * f64(scene_sp_939)),scene_R_896.range(0.1,0.25));}}
{let scene_i_941:f64=0.0;for(;(scene_i_941 < f64(46.0));scene_i_941++){let scene_an_943:f64=(f64(scene_pp_927.v_a) + f64(scene_R_896.range(-(0.38),0.38)));let scene_sp_945:f64=scene_R_896.range(200.0,380.0);
scene_bits_905.push($object4754(scene_mx_929,scene_my_931,(f64(cos(scene_an_943)) * f64(scene_sp_945)),(f64(sin(scene_an_943)) * f64(scene_sp_945)),scene_C_894[i32(Math.floor(scene_R_896.next()*scene_C_894.length))],scene_R_896.range(2.0,3.0),scene_R_896.range(3.0,4.6),scene_R_896.range(0.0,TAU),scene_R_896.range(-(14.0),14.0),scene_R_896.range(0.0,TAU),scene_R_896.range(5.0,13.0),scene_R_896.range(0.0,TAU),scene_R_896.range(5.0,12.0),scene_R_896.range(2.0,3.4),0.0,0.0,0.0,scene_R_896.range(26.0,40.0)));}}
{let scene_i_947:f64=0.0;for(;(scene_i_947 < f64(4.0));scene_i_947++){let scene_an_949:f64=(f64(scene_pp_927.v_a) + f64(scene_R_896.range(-(0.25),0.25)));let scene_sp_951:f64=scene_R_896.range(220.0,330.0);let scene_n_953:f64=11.0;
scene_ribbons_907.push($object4756($from4759(scene_n_953,scene_fn956),(f64(cos(scene_an_949)) * f64(scene_sp_951)),(f64(sin(scene_an_949)) * f64(scene_sp_951)),scene_C_894[i32(Math.floor(scene_R_896.next()*scene_C_894.length))],scene_R_896.range(0.0,TAU),scene_R_896.range(6.0,12.0),scene_R_896.range(1.5,2.4),0.0,0.0,scene_R_896.range(0.7,1.1),scene_R_896.range(22.0,32.0)));}}}
function scene_fn956():Array<f64>|null{return [scene_mx_929,scene_my_931];
return changetype<Array<f64>>(0);}
function scene_fn962(scene_dt_963:f64=NaN):void{(scene_t_958 += scene_dt_963);
$array4761((scene_POPPERS_840)!,scene_fn968);
{const $items4762=scene_bits_905;for(let $i4763:i32=0;$i4763<$items4762.length;$i4763++){let scene_b_972:Record3333=$items4762[$i4763];{if((scene_b_972.v_mode == 2.0)){(scene_b_972.v_rest += scene_dt_963);
continue;}
(scene_b_972.v_flip += (f64(scene_b_972.v_fs) * f64(scene_dt_963)));
if((scene_b_972.v_mode == 0.0)){(scene_b_972.v_vx -= (f64((f64(scene_b_972.v_vx) * f64(3.4))) * f64(scene_dt_963)));
(scene_b_972.v_vy -= (f64((f64((f64(scene_b_972.v_vy) * f64(3.4))) * f64(scene_dt_963))) - f64((f64(140.0) * f64(scene_dt_963)))));
(scene_b_972.v_x += (f64(scene_b_972.v_vx) * f64(scene_dt_963)));
(scene_b_972.v_y += (f64(scene_b_972.v_vy) * f64(scene_dt_963)));
(scene_b_972.v_ang += (f64(scene_b_972.v_spin) * f64(scene_dt_963)));
if((hypot(scene_b_972.v_vx,scene_b_972.v_vy) < f64(40.0)))(((scene_b_972.v_mode = 1.0)) , ((scene_b_972.v_x0 = (f64(scene_b_972.v_x) - f64((f64(sin(scene_b_972.v_ph)) * f64(scene_b_972.v_amp)))))));}else {(scene_b_972.v_ph += (f64(scene_b_972.v_fw) * f64(scene_dt_963)));
(scene_b_972.v_x0 += (f64(scene_b_972.v_vx) * f64(scene_dt_963)));
(scene_b_972.v_vx -= (f64((f64(scene_b_972.v_vx) * f64(2.0))) * f64(scene_dt_963)));
(scene_b_972.v_x = (f64(scene_b_972.v_x0) + f64((f64(sin(scene_b_972.v_ph)) * f64(scene_b_972.v_amp)))));
(scene_b_972.v_y += (f64((f64(scene_b_972.v_fall) * f64(((f64(0.4) + f64((f64(0.9) * f64(Math.abs(cos(scene_b_972.v_ph)))))))))) * f64(scene_dt_963)));
(scene_b_972.v_ang = (f64(cos(scene_b_972.v_ph)) * f64(0.9)));
if((scene_b_972.v_y >= f64(-(1.0))))(((((scene_b_972.v_y = -(0.5))) , ((scene_b_972.v_mode = 2.0))) , ((scene_b_972.v_ang = scene_R_896.range(-(0.3),0.3)))) , ((scene_b_972.v_flip = 0.0)));}}}}
{const $items4764=scene_ribbons_907;for(let $i4765:i32=0;$i4765<$items4764.length;$i4765++){let scene_r_974:Record3453=$items4764[$i4765];{let scene_h_976:Array<f64>|null=$get4766(scene_r_974.v_pts,0.0);
if((scene_r_974.v_mode == 0.0)){(scene_r_974.v_vx -= (f64((f64(scene_r_974.v_vx) * f64(3.0))) * f64(scene_dt_963)));
(scene_r_974.v_vy -= (f64((f64((f64(scene_r_974.v_vy) * f64(3.0))) * f64(scene_dt_963))) - f64((f64(120.0) * f64(scene_dt_963)))));
(scene_h_976![i32(0.0)] += (f64(scene_r_974.v_vx) * f64(scene_dt_963)));
(scene_h_976![i32(1.0)] += (f64(scene_r_974.v_vy) * f64(scene_dt_963)));
if((hypot(scene_r_974.v_vx,scene_r_974.v_vy) < f64(35.0)))(((scene_r_974.v_mode = 1.0)) , ((scene_r_974.v_x0 = (f64($get4767(scene_h_976,0.0)) - f64((f64(sin(scene_r_974.v_ph)) * f64(scene_r_974.v_amp)))))));}else if(($get4768(scene_h_976,1.0) < f64(-(1.0)))){(scene_r_974.v_ph += (f64(scene_r_974.v_fw) * f64(scene_dt_963)));
(scene_r_974.v_x0 += (f64(scene_r_974.v_vx) * f64(scene_dt_963)));
(scene_r_974.v_vx -= (f64((f64(scene_r_974.v_vx) * f64(2.0))) * f64(scene_dt_963)));
(scene_h_976![i32(0.0)] = (f64(scene_r_974.v_x0) + f64((f64(sin(scene_r_974.v_ph)) * f64(scene_r_974.v_amp)))));
(scene_h_976![i32(1.0)] += (f64((f64(scene_r_974.v_fall) * f64(((f64(0.5) + f64((f64(0.7) * f64(Math.abs(cos(scene_r_974.v_ph)))))))))) * f64(scene_dt_963)));}
{let scene_i_978:f64=1.0;for(;(scene_i_978 < f64(scene_r_974.v_pts.length));scene_i_978++){let scene_a_980:Array<f64>|null=$get4769(scene_r_974.v_pts,(f64(scene_i_978) - f64(1.0)));let scene_b_982:Array<f64>|null=$get4770(scene_r_974.v_pts,scene_i_978);
(scene_b_982![i32(1.0)] = Math.min(-(0.5),(f64($get4771(scene_b_982,1.0)) + f64((f64(20.0) * f64(scene_dt_963))))));
let scene_dx_984:f64=(f64($get4772(scene_b_982,0.0)) - f64($get4773(scene_a_980,0.0)));let scene_dy_986:f64=(f64($get4774(scene_b_982,1.0)) - f64($get4775(scene_a_980,1.0)));let scene_d_988:f64=($logical4776=hypot(scene_dx_984,scene_dy_986),truth($logical4776)?$logical4776:1.0);
if((scene_d_988 > f64(2.6)))(((scene_b_982![i32(0.0)] = (f64($get4777(scene_a_980,0.0)) + f64((f64(((f64(scene_dx_984) / f64(scene_d_988)))) * f64(2.6)))))) , ((scene_b_982![i32(1.0)] = (f64($get4778(scene_a_980,1.0)) + f64((f64(((f64(scene_dy_986) / f64(scene_d_988)))) * f64(2.6)))))));}}}}}
scene_ps_898.update(scene_dt_963);
scene_lights_903.update(scene_dt_963);}
function scene_fn968(scene_pp_969:Record915=changetype<Record915>(0),scene_i_970:f64=NaN,$arg2:Array<Record915>=changetype<Array<Record915>>(0)):void{return ($logical4781=($logical4780=!($get4779(scene_fired_909,scene_i_970)),$logical4780?(scene_t_958 >= f64(scene_pp_969.v_t)):false),$logical4781?((((scene_fired_909[i32(scene_i_970)] = true)) , scene_fire_922(scene_pp_969))):noop());}
function scene_fn991(scene_p_992:Writer=changetype<Writer>(0)):void{scene_ps_898.draw(1);}
function scene_fn995(scene_p_996:Writer=changetype<Writer>(0)):void{let scene_fade_998:f64=(f64(1.0) - f64(numbers_seg_397(scene_t_958,(f64(scene_end_911) - f64(0.45)),(f64(scene_end_911) - f64(0.05)))));
{const $items4782=scene_POPPERS_840;for(let $i4783:i32=0;$i4783<$items4782.length;$i4783++){let scene_pp_1000:Record915=$items4782[$i4783];{let scene_k_1002:f64=scene_kick_913(scene_t_958,scene_pp_1000);
scene_popper_836(scene_p_996,scene_pp_1000.v_x,scene_pp_1000.v_y,scene_pp_1000.v_a,scene_k_1002,scene_C_894,(f64(1.0) - f64(numbers_seg_397(scene_t_958,2.5,2.9))));
let scene_ft_1004:f64=(f64(scene_t_958) - f64(scene_pp_1000.v_t));
if(($logical4784=(scene_ft_1004 > f64(0.0)),$logical4784?(scene_ft_1004 < f64(0.12)):false))sparkle(scene_p_996,(f64(scene_pp_1000.v_x) + f64((f64(cos(scene_pp_1000.v_a)) * f64(13.0)))),(f64(scene_pp_1000.v_y) + f64((f64(sin(scene_pp_1000.v_a)) * f64(13.0)))),(f64(7.0) * f64(((f64(1.0) - f64((f64(scene_ft_1004) / f64(0.12))))))),WHITE,$get4785(scene_C_894,2.0),0.7);}}}
{const $items4786=scene_ribbons_907;for(let $i4787:i32=0;$i4787<$items4786.length;$i4787++){scene_r_1006=$items4786[$i4787];{let scene_pts_1008:Array<Array<f64>|null>=$array4788((scene_r_1006.v_pts)!,scene_fn1013);
{let scene_i_1020:f64=1.0;for(;(scene_i_1020 < f64(scene_pts_1008.length));scene_i_1020++){const $bind4790:Array<f64>|null=$get4789(scene_pts_1008,(f64(scene_i_1020) - f64(1.0)));let scene_x0_1023:f64=$bind4790![0];let scene_y0_1025:f64=$bind4790![1];const $bind4792:Array<f64>|null=$get4791(scene_pts_1008,scene_i_1020);let scene_x1_1028:f64=$bind4792![0];let scene_y1_1030:f64=$bind4792![1];let scene_front_1032:bool=(sin((f64((f64((f64(scene_i_1020) * f64(scene_r_1006.v_curl))) + f64((f64(scene_t_958) * f64(9.0))))) + f64(scene_r_1006.v_ph))) > f64(0.0));
scene_p_996.line(scene_x0_1023,scene_y0_1025,scene_x1_1028,scene_y1_1030,(scene_front_1032?scene_r_1006.v_c:scale(scene_r_1006.v_c,0.6)),scene_fade_998);
scene_p_996.line((f64(scene_x0_1023) + f64(1.0)),scene_y0_1025,(f64(scene_x1_1028) + f64(1.0)),scene_y1_1030,(scene_front_1032?mix(scene_r_1006.v_c,WHITE,0.35):scale(scene_r_1006.v_c,0.45)),scene_fade_998);}}}}}
{const $items4793=scene_bits_905;for(let $i4794:i32=0;$i4794<$items4793.length;$i4794++){scene_b_1034=$items4793[$i4794];{if((scene_b_1034.v_y > f64(1.0)))continue;
scene_fw_1036=((scene_b_1034.v_mode == 2.0)?1.0:cos(scene_b_1034.v_flip));scene_w_1038=Math.max(0.5,(f64(Math.abs(scene_fw_1036)) * f64(scene_b_1034.v_w)));scene_ca_1040=cos(scene_b_1034.v_ang);scene_sa_1042=sin(scene_b_1034.v_ang);
scene_c_1044=((scene_fw_1036 >= f64(0.0))?scene_b_1034.v_c:scale(scene_b_1034.v_c,0.62));scene_a_1046=scene_fade_998;
if((scene_b_1034.v_mode == 2.0)){scene_p_996.dot(scene_b_1034.v_x,scene_b_1034.v_y,scale(scene_b_1034.v_c,0.8),scene_a_1046);
scene_p_996.dot((f64(scene_b_1034.v_x) + f64(1.0)),scene_b_1034.v_y,scale(scene_b_1034.v_c,0.6),scene_a_1046);
continue;}
scene_p_996.shade((f64(scene_b_1034.v_x) - f64(4.0)),(f64(scene_b_1034.v_y) - f64(4.0)),(f64(scene_b_1034.v_x) + f64(4.0)),(f64(scene_b_1034.v_y) + f64(4.0)),scene_fn1052);
if((Math.abs(scene_fw_1036) > f64(0.97)))scene_p_996.glow(scene_b_1034.v_x,scene_b_1034.v_y,5.0,mix(scene_b_1034.v_c,WHITE,0.5),(f64(0.35) * f64(scene_fade_998)));}}}
scene_ps_898.draw(0);
scene_lights_903.draw();}
function scene_fn1013($arg0:Array<f64>|null=changetype<Array<f64>>(0),scene_i_1018:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):Array<f64>|null{const $bind4795:Array<f64>|null=$arg0;let scene_x_1015:f64=$bind4795![0];let scene_y_1017:f64=$bind4795![1];return [(f64(scene_x_1015) + f64((f64(sin((f64((f64((f64(scene_i_1018) * f64(scene_r_1006.v_curl))) + f64((f64(scene_t_958) * f64(9.0))))) + f64(scene_r_1006.v_ph)))) * f64(((truth(scene_i_1018)?1.6:0.0)))))),scene_y_1017];
return changetype<Array<f64>>(0);}
function scene_fn1052(scene_x_1053:f64=NaN,scene_y_1054:f64=NaN,scene_out_1055:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1057:f64=(f64(scene_x_1053) - f64(scene_b_1034.v_x));let scene_dy_1059:f64=(f64(scene_y_1054) - f64(scene_b_1034.v_y));let scene_u_1061:f64=(f64((f64(scene_dx_1057) * f64(scene_ca_1040))) + f64((f64(scene_dy_1059) * f64(scene_sa_1042))));let scene_v_1063:f64=(f64((f64(-(scene_dx_1057)) * f64(scene_sa_1042))) + f64((f64(scene_dy_1059) * f64(scene_ca_1040))));
if(($logical4796=(Math.abs(scene_u_1061) > f64((f64((f64(scene_w_1038) / f64(2.0))) + f64(0.2)))),$logical4796?true:(Math.abs(scene_v_1063) > f64((f64(scene_b_1034.v_h) / f64(2.0))))))return NaN;
(scene_out_1055.a = scene_a_1046);
return (($logical4797=(Math.abs(scene_fw_1036) > f64(0.92)),$logical4797?(scene_v_1063 < f64((f64((f64(-(scene_b_1034.v_h)) / f64(2.0))) + f64(1.0)))):false)?WHITE:scene_c_1044);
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
let support_PF_615:Record1628=$object4798(1.0,2.0,4.0);
let support_B_617:Record1640=$object4799(0.0,1.0,2.0);
let scene_POPPERS_840:Array<Record915>=[$object4800(-(74.0),-(1.0),(f64((f64(-(Math.PI)) / f64(2.0))) + f64(0.62)),0.1),$object4801(74.0,-(1.0),(f64((f64(-(Math.PI)) / f64(2.0))) - f64(0.62)),0.26)];
let scene_INK_842:f64=hex(-15134700.0);
function $array4699(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4700():Record473{const r=new Record473();return r;}
function $get4702(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4703(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4705(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4709(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4710(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4711():Record514{const r=new Record514();return r;}
function $get4713(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4715(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4717(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4720(a0:f64):Record1551{const r=new Record1551();r.v_length=a0;return r;}
function $from4722(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4724(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4725(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4726(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4728(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4729(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4730(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4731(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4732(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4733():Record2471{const r=new Record2471();return r;}
function $array4734(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4741(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4743(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4749(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4750(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4751(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3089{const r=new Record3089();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $object4752(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3523{const r=new Record3523();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get4753(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4754(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64,a14:f64,a15:f64,a16:f64,a17:f64):Record3333{const r=new Record3333();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_c=a4;r.v_w=a5;r.v_h=a6;r.v_ang=a7;r.v_spin=a8;r.v_flip=a9;r.v_fs=a10;r.v_ph=a11;r.v_amp=a12;r.v_fw=a13;r.v_x0=a14;r.v_mode=a15;r.v_rest=a16;r.v_fall=a17;return r;}
function $object4757(a0:f64):Record3457{const r=new Record3457();r.v_length=a0;return r;}
function $from4759(n:f64,cb:(()=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $object4756(a0:Array<Array<f64>|null>,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64):Record3453{const r=new Record3453();r.v_pts=a0;r.v_vx=a1;r.v_vy=a2;r.v_c=a3;r.v_ph=a4;r.v_amp=a5;r.v_fw=a6;r.v_mode=a7;r.v_x0=a8;r.v_curl=a9;r.v_fall=a10;return r;}
function $array4761(a:Array<Record915>,cb:((a0:Record915,a1:f64,a2:Array<Record915>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get4766(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4767(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4768(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4769(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4770(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4771(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4772(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4773(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4774(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4775(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4777(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4778(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4779(a:Array<bool>,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get4785(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4788(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get4789(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4791(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4798(a0:f64,a1:f64,a2:f64):Record1628{const r=new Record1628();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4799(a0:f64,a1:f64,a2:f64):Record1640{const r=new Record1640();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4800(a0:f64,a1:f64,a2:f64,a3:f64):Record915{const r=new Record915();r.v_x=a0;r.v_y=a1;r.v_a=a2;r.v_t=a3;return r;}
function $object4801(a0:f64,a1:f64,a2:f64,a3:f64):Record915{const r=new Record915();r.v_x=a0;r.v_y=a1;r.v_a=a2;r.v_t=a3;return r;}
function $object4803(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1685|null,a12:f64,a13:f64):Record1685|null{const r=new Record1685();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4805(a:Array<Record1685|null>,i:f64):Record1685|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1685>(0);}
function $array4812(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4814(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4815(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4816(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4817(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4818(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4819():Record1650{const r=new Record1650();return r;}
let savedFx:Record3523=changetype<Record3523>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1064();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_838(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
