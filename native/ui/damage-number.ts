// Native port of ui/damage-number; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1578{v_length:f64=NaN;}
class Record2498{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record2898{v_mini:Record2901=changetype<Record2901>(0);v_big:Record2901=changetype<Record2901>(0);}
class Record2901{v_h:f64=NaN;v_space:f64=NaN;v_gap:f64=NaN;v_glyphs:Record2910=changetype<Record2910>(0);}
class Record8357{v_ch:string="";v_g:Record8434|null=changetype<Record8434>(0);v_x:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;}
class Record2910{v_0:Record8434|null=changetype<Record8434>(0);v_1:Record8434|null=changetype<Record8434>(0);v_2:Record8434|null=changetype<Record8434>(0);v_3:Record8434|null=changetype<Record8434>(0);v_4:Record8434|null=changetype<Record8434>(0);v_5:Record8434|null=changetype<Record8434>(0);v_6:Record8434|null=changetype<Record8434>(0);v_7:Record8434|null=changetype<Record8434>(0);v_8:Record8434|null=changetype<Record8434>(0);v_9:Record8434|null=changetype<Record8434>(0);v_A:Record8434|null=changetype<Record8434>(0);v_B:Record8434|null=changetype<Record8434>(0);v_C:Record8434|null=changetype<Record8434>(0);v_D:Record8434|null=changetype<Record8434>(0);v_E:Record8434|null=changetype<Record8434>(0);v_F:Record8434|null=changetype<Record8434>(0);v_G:Record8434|null=changetype<Record8434>(0);v_H:Record8434|null=changetype<Record8434>(0);v_I:Record8434|null=changetype<Record8434>(0);v_J:Record8434|null=changetype<Record8434>(0);v_K:Record8434|null=changetype<Record8434>(0);v_L:Record8434|null=changetype<Record8434>(0);v_M:Record8434|null=changetype<Record8434>(0);v_N:Record8434|null=changetype<Record8434>(0);v_O:Record8434|null=changetype<Record8434>(0);v_P:Record8434|null=changetype<Record8434>(0);v_Q:Record8434|null=changetype<Record8434>(0);v_R:Record8434|null=changetype<Record8434>(0);v_S:Record8434|null=changetype<Record8434>(0);v_T:Record8434|null=changetype<Record8434>(0);v_U:Record8434|null=changetype<Record8434>(0);v_V:Record8434|null=changetype<Record8434>(0);v_W:Record8434|null=changetype<Record8434>(0);v_X:Record8434|null=changetype<Record8434>(0);v_Y:Record8434|null=changetype<Record8434>(0);v_Z:Record8434|null=changetype<Record8434>(0);v__u2b_:Record8434|null=changetype<Record8434>(0);v__u2d_:Record8434|null=changetype<Record8434>(0);v__u21_:Record8434|null=changetype<Record8434>(0);v__u3f_:Record8434|null=changetype<Record8434>(0);v__u2e_:Record8434|null=changetype<Record8434>(0);v__u2c_:Record8434|null=changetype<Record8434>(0);v__u3a_:Record8434|null=changetype<Record8434>(0);v__u2f_:Record8434|null=changetype<Record8434>(0);v__u25_:Record8434|null=changetype<Record8434>(0);v_x:Record8434|null=changetype<Record8434>(0);v__u2a_:Record8434|null=changetype<Record8434>(0);v__u27_:Record8434|null=changetype<Record8434>(0);v__u28_:Record8434|null=changetype<Record8434>(0);v__u29_:Record8434|null=changetype<Record8434>(0);v__u3c_:Record8434|null=changetype<Record8434>(0);v__u3e_:Record8434|null=changetype<Record8434>(0);v__u3d_:Record8434|null=changetype<Record8434>(0);v__:Record8434|null=changetype<Record8434>(0);v__u23_:Record8434|null=changetype<Record8434>(0);}
class Record8434{v_rows:Array<Array<bool>|null>=changetype<Array<Array<bool>|null>>(0);v_w:f64=NaN;}
class Record8379{v_letters:Array<Record8357>=changetype<Array<Record8357>>(0);v_w:f64=NaN;v_h:f64=NaN;}
class Record8423{v_g:Record8434|null=changetype<Record8434>(0);v_sy:f64=NaN;v_sx:f64=NaN;v_slant:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_flash:f64=NaN;v_a:f64=NaN;}
class Record865{v_ow:f64=NaN;v_fill:Array<f64>=changetype<Array<f64>>(0);v_shine:f64=NaN;v_glint:f64=NaN;v_shineY:f64=NaN;v_edge:f64=NaN;v_under:f64=NaN;v_outline:f64=NaN;v_shadow:f64=NaN;}
class Record1090{v_palette:Array<f64>=changetype<Array<f64>>(0);v_text:string="";v_seed:f64=NaN;}
class Record9348{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record9375{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_sq:f64=NaN;v_hops:f64=NaN;}
class Record9394{v_length:f64=NaN;}
class Record9429{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1712|null>=changetype<Array<Record1712|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1677=$object10821()){(this.v_list = []);
(this.v_ground = ($nullish10822=support_opts_625.v_ground,($nullish10822==null?(support_fn628):$nullish10822)));}
add(support_b_635:Record1712|null=changetype<Record1712>(0)):void{let support_life_637:f64=($nullish10804=support_b_635!.v_life,(isNaN($nullish10804)?1.0:$nullish10804));
this.v_list.push($object10805(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1712|null=$get10807(this.v_list,support_i_649);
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
if(($logical10809=($logical10808=(support_b_651!.v_g <= f64(0.0)),$logical10808?true:(support_b_651!.v_y < f64(support_floor_653))),$logical10809?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical10810=(support_b_651!.v_bounce > f64(0.0)),$logical10810?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items10811=this.v_list;for(let $i10812:i32=0;$i10812<$items10811.length;$i10812++){let support_b_663:Record1712|null=$items10811[$i10812];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array10814(((($nullish10815=support_b_663!.v_ramp,($nullish10815==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish10815))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get10816(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get10817(support_R_673,(f64(support_n_675) - f64(1.0))):$get10818(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get10819(support_R_673,(f64(support_n_675) - f64(3.0))):$get10820(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1655{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1667{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1712{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1677{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical10532:bool=false;
let $logical10541:f64=NaN;
let $logical10542:f64=NaN;
let $logical10561:bool=false;
let $nullish10569:f64=NaN;
let $nullish10570:f64=NaN;
let $logical10571:bool=false;
let $logical10572:bool=false;
let $logical10573:bool=false;
let $logical10574:bool=false;
let $logical10576:bool=false;
let $logical10578:bool=false;
let $logical10579:bool=false;
let $nullish10585:Record8434|null=changetype<Record8434>(0);
let $nullish10586:Record8434|null=changetype<Record8434>(0);
let $nullish10592:f64=NaN;
let $nullish10593:f64=NaN;
let $nullish10595:f64=NaN;
let $nullish10596:f64=NaN;
let $nullish10601:f64=NaN;
let $nullish10603:f64=NaN;
let $logical10604:f64=NaN;
let $logical10606:bool=false;
let $logical10607:bool=false;
let $logical10608:bool=false;
let $nullish10609:f64=NaN;
let $logical10610:bool=false;
let $logical10611:bool=false;
let $logical10612:bool=false;
let $nullish10614:f64=NaN;
let $logical10615:f64=NaN;
let $logical10616:f64=NaN;
let $logical10617:f64=NaN;
let $nullish10619:f64=NaN;
let $nullish10620:f64=NaN;
let $logical10621:bool=false;
let $logical10623:bool=false;
let $logical10625:bool=false;
let $logical10626:bool=false;
let $logical10630:bool=false;
let $logical10631:bool=false;
let $logical10633:bool=false;
let $logical10634:bool=false;
let $logical10638:bool=false;
let $logical10640:bool=false;
let $logical10641:bool=false;
let $logical10642:bool=false;
let $logical10643:bool=false;
let $logical10644:bool=false;
let $logical10661:bool=false;
let $logical10668:bool=false;
let $nullish10804:f64=NaN;
let $logical10808:bool=false;
let $logical10809:bool=false;
let $logical10810:bool=false;
let $nullish10813:Array<f64>=changetype<Array<f64>>(0);
let $nullish10815:Array<f64>=changetype<Array<f64>>(0);
let $nullish10822:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_flash_1077:f64=NaN;
let scene_y0_1075:f64=NaN;
let scene_x0_1073:f64=NaN;
let scene_sy_1067:f64=NaN;
let scene_sx_1065:f64=NaN;
let scene_big_1041:bool=false;
let scene_out_1061:f64=NaN;
let scene_p_1039:Writer=changetype<Writer>(0);
let scene_hit_1022:bool=false;
let scene_t_1020:f64=NaN;
let scene_spikes_1011:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);
let scene_n_1009:Record9375=changetype<Record9375>(0);
let scene_lights_1007:Lights=changetype<Lights>(0);
let scene_ps_1005:Particles=changetype<Particles>(0);
let scene_word_1003:Record8379=changetype<Record8379>(0);
let scene_R_1001:Rng=changetype<Rng>(0);
let scene_C_999:Array<f64>=changetype<Array<f64>>(0);
let shared_gx_926:f64=NaN;
let shared_H_893:f64=NaN;
let shared_W_891:f64=NaN;
let shared_y1_879:f64=NaN;
let shared_x1_877:f64=NaN;
let shared_y0_875:f64=NaN;
let shared_x0_873:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical10532=(numbers_t_415 <= f64(numbers_t0_416)),$logical10532?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array10533((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object10534()):Array<Array<f64>|null>{const $bind10535:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind10535.v_jag)?0.22:$bind10535.v_jag);let shape_depth_485:f64=(isNaN($bind10535.v_depth)?5.0:$bind10535.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get10536(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind10538:Array<f64>|null=$get10537(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind10538![0];let shape_ay_498:f64=$bind10538![1];const $bind10540:Array<f64>|null=$get10539(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind10540![0];let shape_by_503:f64=$bind10540![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push10544(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical10541=shape_L_509,truth($logical10541)?$logical10541:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical10542=shape_L_509,truth($logical10542)?$logical10542:1.0)))))) * f64(shape_off_511))))],$get10543(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object10545()):Array<Array<Array<f64>|null>>{const $bind10546:Record514=$arg2;let shape_count_521:f64=(isNaN($bind10546.v_count)?3.0:$bind10546.v_count);let shape_len_523:f64=(isNaN($bind10546.v_len)?20.0:$bind10546.v_len);let shape_jag_525:f64=(isNaN($bind10546.v_jag)?0.3:$bind10546.v_jag);let shape_spread_527:f64=(isNaN($bind10546.v_spread)?0.9:$bind10546.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind10548:Array<f64>|null=$get10547(shape_path_519,shape_i_533);let shape_x_536:f64=$bind10548![0];let shape_y_538:f64=$bind10548![1];const $bind10550:Array<f64>|null=$get10549(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind10550![0];let shape_py_543:f64=$bind10550![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object10551(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from10556(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array10558((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get10559(support_R_707,(f64(support_n_709) - f64(2.0))):$get10560(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical10561=(support_r_739 <= f64(0.0)),$logical10561?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array10562((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get10563(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get10564(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get10565(support_R_750,(f64(support_n_752) - f64(3.0))):$get10566(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2498=$object10567()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array10568((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish10569=support_opts_786.v_a,(isNaN($nullish10569)?1.0:$nullish10569));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish10570=support_opts_786.v_glint,(isNaN($nullish10570)?-(1.0):$nullish10570));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical10574=($logical10572=($logical10571=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical10571?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical10572?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical10574?true:(($logical10573=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical10573?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get10575(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical10576=(support_glint_805 >= f64(0.0)),$logical10576?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get10577(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical10579=($logical10578=(support_u_816 >= f64(0.0)),$logical10578?(support_u_816 <= f64(1.0)):false),$logical10579?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_spell_836(shared_str_846:string="",shared_font_847:string="big"):Record8379{let shared_F_849:Record2901=$key10580(shared_FONTS_840,shared_font_847);let shared_letters_851:Array<Record8357>=[];
let shared_x_853:f64=0.0;
{const $str10581=shared_str_846;for(let $ch10582:i32=0;$ch10582<$str10581.length;$ch10582++){let shared_ch_855:string=$str10581.charAt($ch10582);{let shared_g_857:Record8434|null=($nullish10586=($nullish10585=$key10583(shared_F_849.v_glyphs,shared_ch_855),($nullish10585==null?$key10584(shared_F_849.v_glyphs,shared_ch_855.toUpperCase()):$nullish10585)),($nullish10586==null?null:$nullish10586));
let shared_w_859:f64=((shared_g_857!=null)?shared_g_857!.v_w:shared_F_849.v_space);
shared_letters_851.push($object10587(shared_ch_855,shared_g_857,shared_x_853,shared_w_859,shared_F_849.v_h));
(shared_x_853 += (f64(shared_w_859) + f64(shared_F_849.v_gap)));}}}
return $object10589(shared_letters_851,Math.max(0.0,(f64(shared_x_853) - f64(shared_F_849.v_gap))),shared_F_849.v_h);
return changetype<Record8379>(0);}
function shared_drawWord_838(shared_p_869:Writer=changetype<Writer>(0),shared_items_870:Array<Record8423|null>=changetype<Array<Record8423|null>>(0),shared_st_871:Record865=changetype<Record865>(0)):void{if(!(truth(shared_items_870.length)))return;
shared_x0_873=Infinity;shared_y0_875=Infinity;shared_x1_877=-(Infinity);shared_y1_879=-(Infinity);
{const $items10590=shared_items_870;for(let $i10591:i32=0;$i10591<$items10590.length;$i10591++){let shared_it_881:Record8423|null=$items10590[$i10591];{let shared_h_883:f64=(f64(shared_it_881!.v_g!.v_rows.length) * f64(shared_it_881!.v_sy));let shared_w_885:f64=(f64(shared_it_881!.v_g!.v_w) * f64(shared_it_881!.v_sx));let shared_sl_887:f64=(f64(Math.abs(($nullish10592=shared_it_881!.v_slant,(isNaN($nullish10592)?0.0:$nullish10592)))) * f64(shared_it_881!.v_g!.v_rows.length));
(shared_x0_873 = Math.min(shared_x0_873,(f64(shared_it_881!.v_x) - f64(shared_sl_887))));
(shared_x1_877 = Math.max(shared_x1_877,(f64((f64(shared_it_881!.v_x) + f64(shared_w_885))) + f64(shared_sl_887))));
(shared_y0_875 = Math.min(shared_y0_875,shared_it_881!.v_y));
(shared_y1_879 = Math.max(shared_y1_879,(f64(shared_it_881!.v_y) + f64(shared_h_883))));}}}
let shared_ow_889:f64=($nullish10593=shared_st_871.v_ow,(isNaN($nullish10593)?1.0:$nullish10593));
(shared_x0_873 = (f64((f64(Math.floor(shared_x0_873)) - f64(1.0))) - f64(shared_ow_889)));
(shared_y0_875 = (f64((f64(Math.floor(shared_y0_875)) - f64(1.0))) - f64(shared_ow_889)));
(shared_x1_877 = (f64((f64(Math.ceil(shared_x1_877)) + f64(2.0))) + f64(shared_ow_889)));
(shared_y1_879 = (f64((f64(Math.ceil(shared_y1_879)) + f64(3.0))) + f64(shared_ow_889)));
shared_W_891=(f64(shared_x1_877) - f64(shared_x0_873));shared_H_893=(f64(shared_y1_879) - f64(shared_y0_875));
if(((f64(shared_W_891) * f64(shared_H_893)) > f64(shared_ids_861.length)))(((shared_ids_861 = new Int16Array(i32((f64((f64(shared_W_891) * f64(shared_H_893))) * f64(2.0)))))) , ((shared_edges_863 = new Uint8Array(i32((f64((f64(shared_W_891) * f64(shared_H_893))) * f64(2.0)))))));
shared_ids_861.fill(i32(0.0));
$array10594((shared_items_870)!,shared_fn898);
let shared_at_943:((a0:f64,a1:f64)=>f64)=shared_fn948;
let shared_F_952:Array<f64>=shared_st_871.v_fill;let shared_nF_954:f64=shared_F_952.length;let shared_shine_956:f64=shared_st_871.v_shine;let shared_glint_958:f64=($nullish10595=shared_st_871.v_glint,(isNaN($nullish10595)?WHITE:$nullish10595));let shared_sy0_960:f64=($nullish10596=shared_st_871.v_shineY,(isNaN($nullish10596)?shared_y0_875:$nullish10596));
{let shared_y_962:f64=shared_y0_875;for(;(shared_y_962 < f64(shared_y1_879));shared_y_962++){let shared_x_964:f64=shared_x0_873;for(;(shared_x_964 < f64(shared_x1_877));shared_x_964++){let shared_id_966:f64=shared_at_943(shared_x_964,shared_y_962);
if(truth(shared_id_966)){let shared_it_968:Record8423|null=$get10597(shared_items_870,(f64(shared_id_966) - f64(1.0)));let shared_v_970:f64=(f64(((f64((f64(shared_y_962) + f64(0.5))) - f64(shared_it_968!.v_y)))) / f64(((f64(shared_it_968!.v_g!.v_rows.length) * f64(shared_it_968!.v_sy)))));
let shared_i_972:f64=Math.min((f64(shared_nF_954) - f64(1.0)),Math.max(0.0,Math.floor((f64(((f64(1.0) - f64(shared_v_970)))) * f64(shared_nF_954)))));
let shared_c_974:f64=$get10598(shared_F_952,shared_i_972);
let shared_e_976:f64=$get10599(shared_edges_863,(f64((f64(((f64(shared_y_962) - f64(shared_y0_875)))) * f64(shared_W_891))) + f64(((f64(shared_x_964) - f64(shared_x0_873))))));
if(truth(f64(i32(i64(shared_e_976))&i32(i64(1.0)))))(shared_c_974 = ($nullish10601=shared_st_871.v_edge,(isNaN($nullish10601)?$get10600(shared_F_952,(f64(shared_nF_954) - f64(1.0))):$nullish10601)));else if(truth(f64(i32(i64(shared_e_976))&i32(i64(2.0)))))(shared_c_974 = ($nullish10603=shared_st_871.v_under,(isNaN($nullish10603)?$get10602(shared_F_952,0.0):$nullish10603)));else if(($logical10604=f64(i32(i64(shared_e_976))&i32(i64(4.0))),truth($logical10604)?(shared_i_972 < f64((f64(shared_nF_954) - f64(1.0)))):false))(shared_c_974 = $get10605(shared_F_952,(f64(shared_i_972) + f64(1.0))));
if(($logical10606=!isNaN(shared_shine_956),$logical10606?(shared_shine_956 != null):false)){let shared_d_978:f64=Math.abs((f64((f64((f64(shared_x_964) + f64(0.5))) - f64((f64(((f64((f64(shared_y_962) + f64(0.5))) - f64(shared_sy0_960)))) * f64(0.6))))) - f64(shared_shine_956)));
if((shared_d_978 < f64(1.1)))(shared_c_974 = WHITE);else if((shared_d_978 < f64(2.4)))(shared_c_974 = shared_glint_958);}
if(($logical10608=(shared_it_968!.v_flash > f64(0.6)),$logical10608?true:(($logical10607=(shared_it_968!.v_flash > f64(0.25)),$logical10607?(shared_v_970 < f64(0.5)):false))))(shared_c_974 = WHITE);
shared_p_869.dot(shared_x_964,shared_y_962,shared_c_974,($nullish10609=shared_it_968!.v_a,(isNaN($nullish10609)?1.0:$nullish10609)));
continue;}
let shared_n_980:f64=0.0;
{let shared_dy_982:f64=-(shared_ow_889);for(;($logical10610=(shared_dy_982 <= f64(shared_ow_889)),$logical10610?!(truth(shared_n_980)):false);shared_dy_982++){let shared_dx_984:f64=-(shared_ow_889);for(;($logical10611=(shared_dx_984 <= f64(shared_ow_889)),$logical10611?!(truth(shared_n_980)):false);shared_dx_984++)if(($logical10612=(shared_ow_889 < f64(2.0)),$logical10612?true:((f64(Math.abs(shared_dx_984)) + f64(Math.abs(shared_dy_982))) < f64(4.0))))(shared_n_980 = shared_at_943((f64(shared_x_964) + f64(shared_dx_984)),(f64(shared_y_962) + f64(shared_dy_982))));}}
if(truth(shared_n_980)){shared_p_869.dot(shared_x_964,shared_y_962,shared_st_871.v_outline,($nullish10614=$get10613(shared_items_870,(f64(shared_n_980) - f64(1.0)))!.v_a,(isNaN($nullish10614)?1.0:$nullish10614)));
continue;}
let shared_s_986:f64=($logical10616=($logical10615=shared_at_943((f64(shared_x_964) - f64(shared_ow_889)),(f64((f64(shared_y_962) - f64(1.0))) - f64(shared_ow_889))),truth($logical10615)?$logical10615:shared_at_943((f64((f64(shared_x_964) + f64(1.0))) - f64(shared_ow_889)),(f64((f64(shared_y_962) - f64(1.0))) - f64(shared_ow_889)))),truth($logical10616)?$logical10616:shared_at_943((f64(shared_x_964) - f64(shared_ow_889)),(f64(shared_y_962) - f64(shared_ow_889))));
if(truth(($logical10617=shared_s_986,truth($logical10617)?shared_st_871.v_shadow:$logical10617)))shared_p_869.dot(shared_x_964,shared_y_962,shared_st_871.v_shadow,(f64((($nullish10619=$get10618(shared_items_870,(f64(shared_s_986) - f64(1.0)))!.v_a,(isNaN($nullish10619)?1.0:$nullish10619)))) * f64(0.9)));}}}}
function shared_fn898(shared_it_899:Record8423|null=changetype<Record8423>(0),shared_k_900:f64=NaN,$arg2:Array<Record8423|null>=changetype<Array<Record8423|null>>(0)):void{let shared_g_902:Record8434|null=shared_it_899!.v_g;let shared_gh_904:f64=shared_g_902!.v_rows.length;let shared_h_906:f64=(f64(shared_gh_904) * f64(shared_it_899!.v_sy));let shared_bot_908:f64=(f64(shared_it_899!.v_y) + f64(shared_h_906));let shared_sl_910:f64=($nullish10620=shared_it_899!.v_slant,(isNaN($nullish10620)?0.0:$nullish10620));
{let shared_py_912:f64=Math.floor(shared_it_899!.v_y);for(;(shared_py_912 < f64(Math.ceil(shared_bot_908)));shared_py_912++){let shared_gy_914:f64=Math.floor((f64(((f64((f64(shared_py_912) + f64(0.5))) - f64(shared_it_899!.v_y)))) / f64(shared_it_899!.v_sy)));
if(($logical10621=(shared_gy_914 < f64(0.0)),$logical10621?true:(shared_gy_914 >= f64(shared_gh_904))))continue;
let shared_shift_916:f64=round((f64(((f64(((f64((f64(shared_bot_908) - f64(shared_py_912))) - f64(0.5)))) / f64(shared_it_899!.v_sy)))) * f64(shared_sl_910)));
let shared_ry_918:f64=(f64((f64((f64(shared_py_912) + f64(0.5))) - f64(shared_it_899!.v_y))) - f64((f64(shared_gy_914) * f64(shared_it_899!.v_sy))));let shared_row_920:Array<bool>|null=$get10622(shared_g_902!.v_rows,shared_gy_914);
{let shared_px_922:f64=(f64(Math.floor((f64(shared_it_899!.v_x) + f64(shared_shift_916)))) - f64(1.0));for(;(shared_px_922 <= f64(Math.ceil((f64((f64(shared_it_899!.v_x) + f64(shared_shift_916))) + f64((f64(shared_g_902!.v_w) * f64(shared_it_899!.v_sx)))))));shared_px_922++){let shared_fx_924:f64=(f64((f64((f64(shared_px_922) + f64(0.5))) - f64(shared_it_899!.v_x))) - f64(shared_shift_916));shared_gx_926=Math.floor((f64(shared_fx_924) / f64(shared_it_899!.v_sx)));
if(($logical10625=($logical10623=(shared_gx_926 < f64(0.0)),$logical10623?true:(shared_gx_926 >= f64(shared_g_902!.v_w))),$logical10625?true:!($get10624(shared_row_920,shared_gx_926))))continue;
let shared_i_928:f64=(f64((f64(((f64(shared_py_912) - f64(shared_y0_875)))) * f64(shared_W_891))) + f64(((f64(shared_px_922) - f64(shared_x0_873)))));
if(($logical10626=(shared_i_928 < f64(0.0)),$logical10626?true:(shared_i_928 >= f64((f64(shared_W_891) * f64(shared_H_893))))))continue;
$store10627(shared_ids_861,shared_i_928,(f64(shared_k_900) + f64(1.0)));
let shared_rx_930:f64=(f64(shared_fx_924) - f64((f64(shared_gx_926) * f64(shared_it_899!.v_sx))));let shared_up_932:Array<bool>|null=((shared_gy_914 > f64(0.0))?$get10628(shared_g_902!.v_rows,(f64(shared_gy_914) - f64(1.0))):null);let shared_dn_934:Array<bool>|null=((shared_gy_914 < f64((f64(shared_gh_904) - f64(1.0))))?$get10629(shared_g_902!.v_rows,(f64(shared_gy_914) + f64(1.0))):null);
let shared_open_936:((a0:Array<bool>|null)=>bool)=shared_fn940;
$store10635(shared_edges_863,shared_i_928,f64(i32(i64(f64(i32(i64(((($logical10630=(shared_ry_918 < f64(1.0)),$logical10630?shared_open_936(shared_up_932):false)?1.0:0.0))))|i32(i64(((($logical10631=(shared_ry_918 >= f64((f64(shared_it_899!.v_sy) - f64(1.0)))),$logical10631?shared_open_936(shared_dn_934):false)?2.0:0.0)))))))|i32(i64(((($logical10634=(shared_rx_930 < f64(1.0)),$logical10634?!((($logical10633=(shared_gx_926 > f64(0.0)),$logical10633?$get10632(shared_row_920,(f64(shared_gx_926) - f64(1.0))):false))):false)?4.0:0.0))))));}}}}}
function shared_fn940(shared_r_941:Array<bool>|null=changetype<Array<bool>>(0)):bool{return ($logical10641=!((shared_r_941!=null)),$logical10641?true:(($logical10640=($logical10638=!($get10636(shared_r_941,shared_gx_926)),$logical10638?!($get10637(shared_r_941,(f64(shared_gx_926) - f64(1.0)))):false),$logical10640?!($get10639(shared_r_941,(f64(shared_gx_926) + f64(1.0)))):false)));
return false;}
function shared_fn948(shared_x_949:f64=NaN,shared_y_950:f64=NaN):f64{return ((($logical10644=($logical10643=($logical10642=(shared_x_949 < f64(shared_x0_873)),$logical10642?true:(shared_y_950 < f64(shared_y0_875))),$logical10643?true:(shared_x_949 >= f64(shared_x1_877))),$logical10644?true:(shared_y_950 >= f64(shared_y1_879)))?0.0:$get10645(shared_ids_861,(f64((f64(((f64(shared_y_950) - f64(shared_y0_875)))) * f64(shared_W_891))) + f64(((f64(shared_x_949) - f64(shared_x0_873))))))));
return NaN;}
function scene_create_988(scene_o_997:Record1090=changetype<Record1090>(0)):Record9429{scene_C_999=fit(scene_o_997.v_palette,8.0);scene_R_1001=new Rng(scene_o_997.v_seed);scene_word_1003=shared_spell_836(scene_o_997.v_text);
scene_ps_1005=new Particles(scene_R_1001,null,[$get10651(scene_C_999,7.0),$get10652(scene_C_999,6.0),$get10653(scene_C_999,4.0),$get10654(scene_C_999,2.0)],0);scene_lights_1007=new Lights();
scene_n_1009=$object10655(0.0,scene_LAND_990,34.0,-(175.0),0.0,0.0);
scene_spikes_1011=$from10658(9.0,scene_fn1016);
scene_t_1020=0.0;scene_hit_1022=false;
return $object10659(scene_fn1026,scene_fn1038);
return changetype<Record9429>(0);}
function scene_fn1016(scene___1017:f64=NaN,scene_i_1018:f64=NaN):Array<f64>{return [(f64((f64(((f64(scene_i_1018) / f64(9.0)))) * f64(TAU))) + f64(scene_R_1001.range(-(0.2),0.2))),scene_R_1001.range(8.0,14.0)];
return changetype<Array<f64>>(0);}
function scene_fn1026(scene_dt_1027:f64=NaN):void{(scene_t_1020 += scene_dt_1027);
if(!(scene_hit_1022)){(scene_hit_1022 = true);
scene_lights_1007.add(0.0,-(4.0),30.0,$get10660(scene_C_999,5.0),0.7,0.25);
scene_lights_1007.add(0.0,-(4.0),14.0,WHITE,0.6,0.08);
{let scene_i_1029:f64=0.0;for(;(scene_i_1029 < f64(9.0));scene_i_1029++){let scene_an_1031:f64=(f64(scene_R_1001.range((f64(-(Math.PI)) * f64(0.95)),-(0.05))) + f64(((truth((f64(scene_i_1029) % f64(2.0)))?(f64(Math.PI) * f64(0.08)):0.0))));let scene_sp_1033:f64=scene_R_1001.range(90.0,200.0);
scene_ps_1005.spawn(0.0,0.0,-(4.0),(f64(cos(scene_an_1031)) * f64(scene_sp_1033)),(f64(sin(scene_an_1031)) * f64(scene_sp_1033)),scene_R_1001.range(0.1,0.25));}}}
if((scene_n_1009.v_hops < f64(2.0))){(scene_n_1009.v_vy += (f64(900.0) * f64(scene_dt_1027)));
(scene_n_1009.v_vx -= (f64((f64(scene_n_1009.v_vx) * f64(2.0))) * f64(scene_dt_1027)));
(scene_n_1009.v_x += (f64(scene_n_1009.v_vx) * f64(scene_dt_1027)));
(scene_n_1009.v_y += (f64(scene_n_1009.v_vy) * f64(scene_dt_1027)));
if(($logical10661=(scene_n_1009.v_y >= f64(scene_LAND_990)),$logical10661?(scene_n_1009.v_vy > f64(0.0)):false)){(scene_n_1009.v_y = scene_LAND_990);
(scene_n_1009.v_sq = 1.0);
scene_n_1009.v_hops++;
(scene_n_1009.v_vy = ((scene_n_1009.v_hops < f64(2.0))?(f64(-(scene_n_1009.v_vy)) * f64(0.36)):0.0));
if((scene_n_1009.v_hops == 1.0)){const $items10662=[-(1.0),1.0];for(let $i10663:i32=0;$i10663<$items10662.length;$i10663++){let scene_s_1035:f64=$items10662[$i10663];scene_ps_1005.spawn(6.0,(f64(scene_n_1009.v_x) + f64((f64(scene_s_1035) * f64(14.0)))),(f64(scene_LAND_990) + f64(scene_R_1001.range(-(2.0),1.0))),(f64(scene_s_1035) * f64(scene_R_1001.range(15.0,35.0))),-(scene_R_1001.range(5.0,20.0)),scene_R_1001.range(0.2,0.35),$get10664(scene_C_999,6.0),scene_R_1001.range(0.5,1.2));}}}}
(scene_n_1009.v_sq = Math.max(0.0,(f64(scene_n_1009.v_sq) - f64((f64(scene_dt_1027) / f64(0.09))))));
scene_ps_1005.update(scene_dt_1027);
scene_lights_1007.update(scene_dt_1027);}
function scene_fn1038($arg0:Writer=changetype<Writer>(0)):void{scene_p_1039=$arg0;if((scene_t_1020 < f64(0.07))){scene_big_1041=(scene_t_1020 < f64(0.035));
$array10665((scene_spikes_1011)!,scene_fn1046);
if(scene_big_1041)scene_p_1039.circle(0.0,-(4.0),3.2,WHITE);}else if((scene_t_1020 < f64(0.16)))sparkle(scene_p_1039,0.0,-(4.0),(f64(5.0) * f64(((f64(1.0) - f64((f64(((f64(scene_t_1020) - f64(0.07)))) / f64(0.09))))))),WHITE,$get10666(scene_C_999,5.0),0.6);
let scene_rk_1059:f64=(f64(scene_t_1020) / f64(0.22));
if((scene_rk_1059 < f64(1.0)))scene_p_1039.ring(0.0,-(4.0),(f64(3.0) + f64((f64(10.0) * f64(ease_outCubic(scene_rk_1059))))),Math.max(1.0,(f64(2.0) * f64(((f64(1.0) - f64(scene_rk_1059)))))),((scene_rk_1059 < f64(0.4))?WHITE:$get10667(scene_C_999,5.0)),(f64(1.2) - f64(scene_rk_1059)));
scene_ps_1005.draw();
scene_out_1061=numbers_seg_397(scene_t_1020,scene_FADE_992,(f64(1.05) - f64(0.04)));
if((scene_out_1061 < f64(1.0))){let scene_s_1063:f64=(f64(2.0) + f64((f64((f64(1.4) * f64(exp((f64(-(scene_t_1020)) * f64(22.0)))))) * f64(cos((f64(scene_t_1020) * f64(30.0)))))));scene_sx_1065=scene_s_1063;scene_sy_1067=scene_s_1063;
if((scene_n_1009.v_sq > f64(0.0)))(((scene_sx_1065 = (f64(scene_s_1063) * f64(((f64(1.0) + f64((f64(0.18) * f64(scene_n_1009.v_sq))))))))) , ((scene_sy_1067 = (f64(scene_s_1063) * f64(((f64(1.0) - f64((f64(0.2) * f64(scene_n_1009.v_sq))))))))));else if(($logical10668=(scene_n_1009.v_hops < f64(2.0)),$logical10668?(Math.abs(scene_n_1009.v_vy) > f64(120.0)):false))(((scene_sx_1065 = (f64(scene_s_1063) * f64(0.92)))) , ((scene_sy_1067 = (f64(scene_s_1063) * f64(1.1)))));
let scene_W_1069:f64=(f64(scene_word_1003.v_w) * f64(scene_sx_1065));let scene_H_1071:f64=(f64(7.0) * f64(scene_sy_1067));scene_x0_1073=(f64(scene_n_1009.v_x) - f64((f64(scene_W_1069) / f64(2.0))));scene_y0_1075=(f64((f64(scene_n_1009.v_y) - f64(scene_H_1071))) - f64((f64(6.0) * f64(ease_inQuad(scene_out_1061)))));
scene_flash_1077=((scene_t_1020 < f64(0.035))?1.0:((scene_t_1020 < f64(0.07))?0.4:0.0));
let scene_items_1079:Array<Record8423|null>=$array10670(($array10671((scene_word_1003.v_letters)!,scene_fn1083))!,scene_fn1088);
shared_drawWord_838(scene_p_1039,scene_items_1079,$object10672([$get10673(scene_C_999,3.0),$get10674(scene_C_999,3.0),$get10675(scene_C_999,4.0),$get10676(scene_C_999,5.0)],$get10677(scene_C_999,6.0),$get10678(scene_C_999,2.0),$get10679(scene_C_999,0.0),scale($get10680(scene_C_999,0.0),0.5)));
scene_p_1039.glow(scene_n_1009.v_x,(f64(scene_y0_1075) + f64((f64(scene_H_1071) / f64(2.0)))),18.0,$get10681(scene_C_999,4.0),(f64((f64(0.3) * f64(((f64(1.0) - f64(scene_out_1061)))))) + f64((((scene_t_1020 < f64(0.1))?(f64(0.4) * f64(((f64(1.0) - f64((f64(scene_t_1020) / f64(0.1))))))):0.0)))));}
scene_lights_1007.draw();}
function scene_fn1046($arg0:Array<f64>=changetype<Array<f64>>(0),scene_i_1051:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):void{const $bind10682:Array<f64>=$arg0;let scene_an_1048:f64=$bind10682[0];let scene_L_1050:f64=$bind10682[1];let scene_l_1053:f64=(f64(scene_L_1050) * f64(((scene_big_1041?1.0:1.3))));let scene_ca_1055:f64=cos(scene_an_1048);let scene_sa_1057:f64=sin(scene_an_1048);
if(scene_big_1041){scene_p_1039.line(-(scene_sa_1057),(f64(-(4.0)) + f64(scene_ca_1055)),(f64((f64((f64(scene_ca_1055) * f64(scene_l_1053))) * f64(0.7))) - f64(scene_sa_1057)),(f64((f64(-(4.0)) + f64((f64((f64(scene_sa_1057) * f64(scene_l_1053))) * f64(0.7))))) + f64(scene_ca_1055)),$get10683(scene_C_999,4.0));
scene_p_1039.line(scene_sa_1057,(f64(-(4.0)) - f64(scene_ca_1055)),(f64((f64((f64(scene_ca_1055) * f64(scene_l_1053))) * f64(0.7))) + f64(scene_sa_1057)),(f64((f64(-(4.0)) + f64((f64((f64(scene_sa_1057) * f64(scene_l_1053))) * f64(0.7))))) - f64(scene_ca_1055)),$get10684(scene_C_999,4.0));}
scene_p_1039.line((f64(scene_ca_1055) * f64(((scene_big_1041?0.0:(f64(scene_l_1053) * f64(0.45)))))),(f64(-(4.0)) + f64((f64(scene_sa_1057) * f64(((scene_big_1041?0.0:(f64(scene_l_1053) * f64(0.45)))))))),(f64(scene_ca_1055) * f64(scene_l_1053)),(f64(-(4.0)) + f64((f64(scene_sa_1057) * f64(scene_l_1053)))),(scene_big_1041?WHITE:(truth((f64(scene_i_1051) % f64(2.0)))?$get10685(scene_C_999,6.0):$get10686(scene_C_999,5.0))));}
function scene_fn1083(scene_L_1084:Record8357=changetype<Record8357>(0),$arg1:f64=NaN,$arg2:Array<Record8357>=changetype<Array<Record8357>>(0)):Record8434|null{return scene_L_1084.v_g;
return changetype<Record8434>(0);}
function scene_fn1088(scene_L_1089:Record8357=changetype<Record8357>(0),$arg1:f64=NaN,$arg2:Array<Record8357>=changetype<Array<Record8357>>(0)):Record8423|null{return ($object10687(scene_L_1089.v_g,(f64(scene_x0_1073) + f64((f64(scene_L_1089.v_x) * f64(scene_sx_1065)))),scene_y0_1075,scene_sx_1065,scene_sy_1067,scene_flash_1077,(f64(1.0) - f64(scene_out_1061))));
return changetype<Record8423>(0);}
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
let support_PF_615:Record1655=$object10688(1.0,2.0,4.0);
let support_B_617:Record1667=$object10689(0.0,1.0,2.0);
let shared_FONTS_840:Record2898=$object10690($object10691(5.0,2.0,1.0,$object10692($object10693(3.0,[[true,true,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object10694(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object10695(3.0,[[true,true,false],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object10696(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,true],[true,true,false]]),$object10697(3.0,[[true,false,true],[true,false,true],[true,true,true],[false,false,true],[false,false,true]]),$object10698(3.0,[[true,true,true],[true,false,false],[true,true,false],[false,false,true],[true,true,false]]),$object10699(3.0,[[false,true,true],[true,false,false],[true,true,true],[true,false,true],[true,true,true]]),$object10700(3.0,[[true,true,true],[false,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object10701(3.0,[[true,true,true],[true,false,true],[true,true,true],[true,false,true],[true,true,true]]),$object10702(3.0,[[true,true,true],[true,false,true],[true,true,true],[false,false,true],[true,true,false]]),$object10703(3.0,[[false,true,false],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object10704(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,true,false]]),$object10705(3.0,[[false,true,true],[true,false,false],[true,false,false],[true,false,false],[false,true,true]]),$object10706(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,true,false]]),$object10707(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,true,true]]),$object10708(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,false,false]]),$object10709(3.0,[[false,true,true],[true,false,false],[true,false,true],[true,false,true],[false,true,true]]),$object10710(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object10711(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object10712(3.0,[[false,false,true],[false,false,true],[false,false,true],[true,false,true],[false,true,false]]),$object10713(3.0,[[true,false,true],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object10714(3.0,[[true,false,false],[true,false,false],[true,false,false],[true,false,false],[true,true,true]]),$object10715(3.0,[[true,false,true],[true,true,true],[true,true,true],[true,false,true],[true,false,true]]),$object10716(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,false,true]]),$object10717(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object10718(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,false],[true,false,false]]),$object10719(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,true,false],[false,true,true]]),$object10720(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object10721(3.0,[[false,true,true],[true,false,false],[false,true,false],[false,false,true],[true,true,false]]),$object10722(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false]]),$object10723(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object10724(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object10725(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,true,true],[true,false,true]]),$object10726(3.0,[[true,false,true],[true,false,true],[false,true,false],[true,false,true],[true,false,true]]),$object10727(3.0,[[true,false,true],[true,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object10728(3.0,[[true,true,true],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object10729(3.0,[[false,false,false],[false,true,false],[true,true,true],[false,true,false],[false,false,false]]),$object10730(3.0,[[false,false,false],[false,false,false],[true,true,true],[false,false,false],[false,false,false]]),$object10731(1.0,[[true],[true],[true],[false],[true]]),$object10732(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,false],[false,true,false]]),$object10733(1.0,[[false],[false],[false],[false],[true]]),$object10734(2.0,[[false,false],[false,false],[false,false],[false,true],[true,false]]),$object10735(1.0,[[false],[true],[false],[true],[false]]),$object10736(3.0,[[false,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,false]]),$object10737(3.0,[[true,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,true]]),$object10738(3.0,[[false,false,false],[true,false,true],[false,true,false],[true,false,true],[false,false,false]]),$object10739(3.0,[[true,false,true],[false,true,false],[true,false,true],[false,false,false],[false,false,false]]),$object10740(1.0,[[true],[true],[false],[false],[false]]),$object10741(2.0,[[false,true],[true,false],[true,false],[true,false],[false,true]]),$object10742(2.0,[[true,false],[false,true],[false,true],[false,true],[true,false]]),$object10743(3.0,[[false,false,true],[false,true,false],[true,false,false],[false,true,false],[false,false,true]]),$object10744(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,true,false],[true,false,false]]),$object10745(3.0,[[false,false,false],[true,true,true],[false,false,false],[true,true,true],[false,false,false]]),$object10746(3.0,[[false,false,false],[false,false,false],[false,false,false],[false,false,false],[true,true,true]]),$object10747(3.0,[[true,false,true],[true,true,true],[true,false,true],[true,true,true],[true,false,true]]))),$object10748(7.0,3.0,1.0,$object10749($object10750(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,true,true],[true,false,true,false,true],[true,true,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object10751(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object10752(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,true,true,true,true]]),$object10753(5.0,[[true,true,true,true,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,true,false],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object10754(5.0,[[false,false,false,true,false],[false,false,true,true,false],[false,true,false,true,false],[true,false,false,true,false],[true,true,true,true,true],[false,false,false,true,false],[false,false,false,true,false]]),$object10755(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object10756(5.0,[[false,false,true,true,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object10757(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[false,true,false,false,false],[false,true,false,false,false]]),$object10758(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object10759(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,true,true,false,false]]),$object10760(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object10761(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object10762(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,true],[false,true,true,true,false]]),$object10763(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object10764(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object10765(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object10766(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true]]),$object10767(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object10768(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object10769(5.0,[[false,false,true,true,true],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[true,false,false,true,false],[false,true,true,false,false]]),$object10770(5.0,[[true,false,false,false,true],[true,false,false,true,false],[true,false,true,false,false],[true,true,false,false,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object10771(5.0,[[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object10772(5.0,[[true,false,false,false,true],[true,true,false,true,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object10773(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,true,false,false,true],[true,false,true,false,true],[true,false,false,true,true],[true,false,false,false,true],[true,false,false,false,true]]),$object10774(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object10775(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object10776(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,false,true,false],[false,true,true,false,true]]),$object10777(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object10778(5.0,[[false,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[false,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,true,true,true,false]]),$object10779(5.0,[[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object10780(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object10781(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false]]),$object10782(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,true,false,true],[false,true,false,true,false]]),$object10783(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true],[true,false,false,false,true]]),$object10784(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object10785(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object10786(1.0,[[true],[true],[true],[true],[true],[false],[true]]),$object10787(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,false,false],[false,false,true,false,false]]),$object10788(5.0,[[false,false,false,false,false],[false,false,true,false,false],[false,false,true,false,false],[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,false,false,false]]),$object10789(4.0,[[false,false,false,false],[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false],[false,false,false,false]]),$object10790(1.0,[[false],[false],[false],[false],[false],[false],[true]]),$object10791(2.0,[[false,false],[false,false],[false,false],[false,false],[false,false],[false,true],[true,false]]),$object10792(1.0,[[false],[false],[true],[false],[false],[true],[false]]),$object10793(5.0,[[false,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object10794(5.0,[[true,true,false,false,false],[true,true,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,true,true],[false,false,false,true,true]]),$object10795(5.0,[[false,false,false,false,false],[false,false,false,false,false],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true]]),$object10796(5.0,[[false,false,false,false,false],[false,false,true,false,false],[true,false,true,false,true],[false,true,true,true,false],[true,false,true,false,true],[false,false,true,false,false],[false,false,false,false,false]]),$object10797(1.0,[[true],[true],[false],[false],[false],[false],[false]]),$object10798(4.0,[[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true]]),$object10799(4.0,[[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false]]),$object10800(4.0,[[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false]]),$object10801(3.0,[[false,false,true],[false,true,false],[true,false,false],[true,false,false],[true,false,false],[false,true,false],[false,false,true]]),$object10802(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,false,true],[false,false,true],[false,true,false],[true,false,false]]),$object10803(5.0,[[false,true,false,true,false],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[false,true,false,true,false]]))));
let shared_ids_861:Int16Array=new Int16Array(i32(4096.0));let shared_edges_863:Uint8Array=new Uint8Array(i32(4096.0));
let scene_LAND_990:f64=-(8.0);let scene_FADE_992:f64=0.84;
function $array10533(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object10534():Record473{const r=new Record473();return r;}
function $get10536(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10537(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10539(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10543(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push10544(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object10545():Record514{const r=new Record514();return r;}
function $get10547(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10549(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object10551(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object10554(a0:f64):Record1578{const r=new Record1578();r.v_length=a0;return r;}
function $from10556(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array10558(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10559(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10560(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array10562(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10563(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10564(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10565(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10566(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10567():Record2498{const r=new Record2498();return r;}
function $array10568(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10575(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10577(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $key10580(a:Record2898,k:string):Record2901{if(k=="mini")return a.v_mini;if(k=="big")return a.v_big;return changetype<Record2901>(0);}
function $key10583(a:Record2910,k:string):Record8434|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8434>(0);}
function $key10584(a:Record2910,k:string):Record8434|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8434>(0);}
function $object10587(a0:string,a1:Record8434|null,a2:f64,a3:f64,a4:f64):Record8357{const r=new Record8357();r.v_ch=a0;r.v_g=a1;r.v_x=a2;r.v_w=a3;r.v_h=a4;return r;}
function $object10589(a0:Array<Record8357>,a1:f64,a2:f64):Record8379{const r=new Record8379();r.v_letters=a0;r.v_w=a1;r.v_h=a2;return r;}
function $array10594(a:Array<Record8423|null>,cb:((a0:Record8423|null,a1:f64,a2:Array<Record8423|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get10597(a:Array<Record8423|null>,i:f64):Record8423|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8423>(0);}
function $get10598(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10599(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10600(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10602(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10605(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10613(a:Array<Record8423|null>,i:f64):Record8423|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8423>(0);}
function $get10618(a:Array<Record8423|null>,i:f64):Record8423|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8423>(0);}
function $get10622(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get10624(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store10627(a:Int16Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i32(r);return r;}
function $get10628(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get10629(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get10632(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store10635(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get10636(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get10637(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get10639(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get10645(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10647(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10648(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10649(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10650(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10646(a0:Rng,a1:Array<f64>):Record9348{const r=new Record9348();r.v_rng=a0;r.v_sparks=a1;return r;}
function $get10651(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10652(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10653(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10654(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10655(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record9375{const r=new Record9375();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_sq=a4;r.v_hops=a5;return r;}
function $object10656(a0:f64):Record9394{const r=new Record9394();r.v_length=a0;return r;}
function $from10658(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object10659(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record9429{const r=new Record9429();r.v_update=a0;r.v_draw=a1;return r;}
function $get10660(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10664(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array10665(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get10666(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10667(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array10669(a:Array<Record8357>,cb:((a0:Record8357,a1:f64,a2:Array<Record8357>)=>Record8434|null)):Array<Record8357>{const out=new Array<Record8357>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array10670(a:Array<Record8357>,cb:((a0:Record8357,a1:f64,a2:Array<Record8357>)=>Record8423|null)):Array<Record8423|null>{const out=new Array<Record8423|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array10671(a:Array<Record8357>,cb:((a0:Record8357,a1:f64,a2:Array<Record8357>)=>Record8434|null)):Array<Record8357>{const out=new Array<Record8357>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get10673(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10674(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10675(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10676(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10677(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10678(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10679(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10680(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10672(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64):Record865{const r=new Record865();r.v_fill=a0;r.v_edge=a1;r.v_under=a2;r.v_outline=a3;r.v_shadow=a4;return r;}
function $get10681(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10683(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10684(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10685(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10686(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10687(a0:Record8434|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record8423|null{const r=new Record8423();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_sx=a3;r.v_sy=a4;r.v_flash=a5;r.v_a=a6;return r;}
function $object10688(a0:f64,a1:f64,a2:f64):Record1655{const r=new Record1655();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object10689(a0:f64,a1:f64,a2:f64):Record1667{const r=new Record1667();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object10693(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10694(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10695(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10696(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10697(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10698(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10699(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10700(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10701(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10702(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10703(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10704(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10705(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10706(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10707(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10708(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10709(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10710(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10711(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10712(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10713(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10714(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10715(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10716(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10717(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10718(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10719(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10720(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10721(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10722(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10723(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10724(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10725(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10726(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10727(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10728(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10729(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10730(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10731(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10732(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10733(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10734(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10735(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10736(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10737(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10738(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10739(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10740(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10741(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10742(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10743(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10744(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10745(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10746(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10747(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10692(a0:Record8434|null,a1:Record8434|null,a2:Record8434|null,a3:Record8434|null,a4:Record8434|null,a5:Record8434|null,a6:Record8434|null,a7:Record8434|null,a8:Record8434|null,a9:Record8434|null,a10:Record8434|null,a11:Record8434|null,a12:Record8434|null,a13:Record8434|null,a14:Record8434|null,a15:Record8434|null,a16:Record8434|null,a17:Record8434|null,a18:Record8434|null,a19:Record8434|null,a20:Record8434|null,a21:Record8434|null,a22:Record8434|null,a23:Record8434|null,a24:Record8434|null,a25:Record8434|null,a26:Record8434|null,a27:Record8434|null,a28:Record8434|null,a29:Record8434|null,a30:Record8434|null,a31:Record8434|null,a32:Record8434|null,a33:Record8434|null,a34:Record8434|null,a35:Record8434|null,a36:Record8434|null,a37:Record8434|null,a38:Record8434|null,a39:Record8434|null,a40:Record8434|null,a41:Record8434|null,a42:Record8434|null,a43:Record8434|null,a44:Record8434|null,a45:Record8434|null,a46:Record8434|null,a47:Record8434|null,a48:Record8434|null,a49:Record8434|null,a50:Record8434|null,a51:Record8434|null,a52:Record8434|null,a53:Record8434|null,a54:Record8434|null):Record2910{const r=new Record2910();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u2b_=a36;r.v__u2d_=a37;r.v__u21_=a38;r.v__u3f_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u28_=a48;r.v__u29_=a49;r.v__u3c_=a50;r.v__u3e_=a51;r.v__u3d_=a52;r.v__=a53;r.v__u23_=a54;return r;}
function $object10691(a0:f64,a1:f64,a2:f64,a3:Record2910):Record2901{const r=new Record2901();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object10750(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10751(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10752(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10753(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10754(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10755(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10756(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10757(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10758(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10759(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10760(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10761(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10762(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10763(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10764(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10765(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10766(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10767(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10768(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10769(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10770(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10771(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10772(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10773(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10774(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10775(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10776(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10777(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10778(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10779(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10780(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10781(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10782(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10783(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10784(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10785(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10786(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10787(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10788(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10789(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10790(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10791(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10792(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10793(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10794(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10795(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10796(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10797(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10798(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10799(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10800(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10801(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10802(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10803(a0:f64,a1:Array<Array<bool>|null>):Record8434|null{const r=new Record8434();r.v_w=a0;r.v_rows=a1;return r;}
function $object10749(a0:Record8434|null,a1:Record8434|null,a2:Record8434|null,a3:Record8434|null,a4:Record8434|null,a5:Record8434|null,a6:Record8434|null,a7:Record8434|null,a8:Record8434|null,a9:Record8434|null,a10:Record8434|null,a11:Record8434|null,a12:Record8434|null,a13:Record8434|null,a14:Record8434|null,a15:Record8434|null,a16:Record8434|null,a17:Record8434|null,a18:Record8434|null,a19:Record8434|null,a20:Record8434|null,a21:Record8434|null,a22:Record8434|null,a23:Record8434|null,a24:Record8434|null,a25:Record8434|null,a26:Record8434|null,a27:Record8434|null,a28:Record8434|null,a29:Record8434|null,a30:Record8434|null,a31:Record8434|null,a32:Record8434|null,a33:Record8434|null,a34:Record8434|null,a35:Record8434|null,a36:Record8434|null,a37:Record8434|null,a38:Record8434|null,a39:Record8434|null,a40:Record8434|null,a41:Record8434|null,a42:Record8434|null,a43:Record8434|null,a44:Record8434|null,a45:Record8434|null,a46:Record8434|null,a47:Record8434|null,a48:Record8434|null,a49:Record8434|null,a50:Record8434|null,a51:Record8434|null,a52:Record8434|null,a53:Record8434|null):Record2910{const r=new Record2910();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u21_=a36;r.v__u3f_=a37;r.v__u2b_=a38;r.v__u2d_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u3c_=a48;r.v__u3e_=a49;r.v__u3d_=a50;r.v__u28_=a51;r.v__u29_=a52;r.v__u23_=a53;return r;}
function $object10748(a0:f64,a1:f64,a2:f64,a3:Record2910):Record2901{const r=new Record2901();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object10690(a0:Record2901,a1:Record2901):Record2898{const r=new Record2898();r.v_mini=a0;r.v_big=a1;return r;}
function $object10805(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1712|null,a12:f64,a13:f64):Record1712|null{const r=new Record1712();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get10807(a:Array<Record1712|null>,i:f64):Record1712|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1712>(0);}
function $array10814(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10816(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10817(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10818(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10819(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10820(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10821():Record1677{const r=new Record1677();return r;}
let savedFx:Record9429=changetype<Record9429>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1090();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_text=parameterText(0);o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_988(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
