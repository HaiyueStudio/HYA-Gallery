// Native port of scifi/emp-blast; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1593{v_length:f64=NaN;}
class Record2513{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1102{v_palette:Array<f64>=changetype<Array<f64>>(0);v_fringe:f64=NaN;v_radius:f64=NaN;v_seed:f64=NaN;}
class Record3109{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3979{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record4486{v_t:f64=NaN;v_pts:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_life:f64=NaN;}
class Record4630{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_life:f64=NaN;v_max:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_ph:f64=NaN;}
class support_Class619{v_list:Array<Record1727|null>=changetype<Array<Record1727|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1692=$object5667()){(this.v_list = []);
(this.v_ground = ($nullish5668=support_opts_625.v_ground,($nullish5668==null?(support_fn628):$nullish5668)));}
add(support_b_635:Record1727|null=changetype<Record1727>(0)):void{let support_life_637:f64=($nullish5650=support_b_635!.v_life,(isNaN($nullish5650)?1.0:$nullish5650));
this.v_list.push($object5651(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1727|null=$get5653(this.v_list,support_i_649);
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
if(($logical5655=($logical5654=(support_b_651!.v_g <= f64(0.0)),$logical5654?true:(support_b_651!.v_y < f64(support_floor_653))),$logical5655?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical5656=(support_b_651!.v_bounce > f64(0.0)),$logical5656?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items5657=this.v_list;for(let $i5658:i32=0;$i5658<$items5657.length;$i5658++){let support_b_663:Record1727|null=$items5657[$i5658];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array5660(((($nullish5661=support_b_663!.v_ramp,($nullish5661==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5661))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get5662(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get5663(support_R_673,(f64(support_n_675) - f64(1.0))):$get5664(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get5665(support_R_673,(f64(support_n_675) - f64(3.0))):$get5666(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1670{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1682{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1727{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1692{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5484:bool=false;
let $logical5493:f64=NaN;
let $logical5494:f64=NaN;
let $logical5513:bool=false;
let $nullish5521:f64=NaN;
let $nullish5522:f64=NaN;
let $logical5523:bool=false;
let $logical5524:bool=false;
let $logical5525:bool=false;
let $logical5526:bool=false;
let $logical5528:bool=false;
let $logical5530:bool=false;
let $logical5531:bool=false;
let $logical5539:bool=false;
let $logical5550:bool=false;
let $logical5551:bool=false;
let $logical5559:bool=false;
let $logical5560:bool=false;
let $nullish5562:f64=NaN;
let $logical5563:bool=false;
let $logical5564:bool=false;
let $logical5565:bool=false;
let $logical5566:bool=false;
let $logical5567:bool=false;
let $logical5570:bool=false;
let $logical5575:bool=false;
let $logical5580:f64=NaN;
let $logical5584:bool=false;
let $logical5587:bool=false;
let $logical5588:bool=false;
let $logical5591:bool=false;
let $logical5599:bool=false;
let $logical5600:bool=false;
let $logical5604:bool=false;
let $logical5620:bool=false;
let $logical5621:bool=false;
let $logical5625:bool=false;
let $logical5627:bool=false;
let $logical5631:bool=false;
let $logical5646:bool=false;
let $nullish5650:f64=NaN;
let $logical5654:bool=false;
let $logical5655:bool=false;
let $logical5656:bool=false;
let $nullish5659:Array<f64>=changetype<Array<f64>>(0);
let $nullish5661:Array<f64>=changetype<Array<f64>>(0);
let $nullish5668:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_bubble_957:((a0:Writer,a1:bool)=>void)=changetype<((a0:Writer,a1:bool)=>void)>(0);
let scene_charge_935:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);
let scene_off_930:(()=>bool)=changetype<(()=>bool)>(0);
let scene_radius_925:(()=>f64)=changetype<(()=>f64)>(0);
let scene_starAt_923:f64=NaN;
let scene_star_921:Array<Array<Array<f64>|null>>=changetype<Array<Array<Array<f64>|null>>>(0);
let scene_nextArc_919:f64=NaN;
let scene_broke_917:bool=false;
let scene_popped_915:bool=false;
let scene_t_913:f64=NaN;
let scene_dead_911:Array<Record4630|null>=changetype<Array<Record4630|null>>(0);
let scene_arcs_909:Array<Record4486|null>=changetype<Array<Record4486|null>>(0);
let scene_lights_907:Lights=changetype<Lights>(0);
let scene_ps_902:Particles=changetype<Particles>(0);
let scene_R_900:Rng=changetype<Rng>(0);
let scene_RM_898:f64=NaN;
let scene_F_896:f64=NaN;
let scene_C_894:Array<f64>=changetype<Array<f64>>(0);
let scene_o_892:Record1102=changetype<Record1102>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical5484=(numbers_t_415 <= f64(numbers_t0_416)),$logical5484?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5485((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Rng=changetype<Rng>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object5486()):Array<Array<f64>|null>{const $bind5487:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind5487.v_jag)?0.22:$bind5487.v_jag);let shape_depth_485:f64=(isNaN($bind5487.v_depth)?5.0:$bind5487.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get5488(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind5490:Array<f64>|null=$get5489(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind5490![0];let shape_ay_498:f64=$bind5490![1];const $bind5492:Array<f64>|null=$get5491(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind5492![0];let shape_by_503:f64=$bind5492![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push5496(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical5493=shape_L_509,truth($logical5493)?$logical5493:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical5494=shape_L_509,truth($logical5494)?$logical5494:1.0)))))) * f64(shape_off_511))))],$get5495(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Rng=changetype<Rng>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object5497()):Array<Array<Array<f64>|null>>{const $bind5498:Record514=$arg2;let shape_count_521:f64=(isNaN($bind5498.v_count)?3.0:$bind5498.v_count);let shape_len_523:f64=(isNaN($bind5498.v_len)?20.0:$bind5498.v_len);let shape_jag_525:f64=(isNaN($bind5498.v_jag)?0.3:$bind5498.v_jag);let shape_spread_527:f64=(isNaN($bind5498.v_spread)?0.9:$bind5498.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind5500:Array<f64>|null=$get5499(shape_path_519,shape_i_533);let shape_x_536:f64=$bind5500![0];let shape_y_538:f64=$bind5500![1];const $bind5502:Array<f64>|null=$get5501(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind5502![0];let shape_py_543:f64=$bind5502![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.next() < f64(0.5))?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object5503(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from5508(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array5510((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get5511(support_R_707,(f64(support_n_709) - f64(2.0))):$get5512(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical5513=(support_r_739 <= f64(0.0)),$logical5513?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array5514((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get5515(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get5516(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get5517(support_R_750,(f64(support_n_752) - f64(3.0))):$get5518(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2513=$object5519()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array5520((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish5521=support_opts_786.v_a,(isNaN($nullish5521)?1.0:$nullish5521));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish5522=support_opts_786.v_glint,(isNaN($nullish5522)?-(1.0):$nullish5522));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical5526=($logical5524=($logical5523=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical5523?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical5524?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical5526?true:(($logical5525=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical5525?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get5527(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical5528=(support_glint_805 >= f64(0.0)),$logical5528?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get5529(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical5531=($logical5530=(support_u_816 >= f64(0.0)),$logical5530?(support_u_816 <= f64(1.0)):false),$logical5531?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_strokeArc_836(shared_p_844:Writer=changetype<Writer>(0),shared_pts_845:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_C_846:Array<f64>=changetype<Array<f64>>(0),shared_k_847:f64=1.0,shared_w_848:f64=1.0):void{const $bind5532:Array<f64>=shared_C_846;let shared_halo_851:f64=$bind5532[0];let shared_body_853:f64=$bind5532[1];let shared_glow_855:f64=$bind5532[2];
{const $items5533=[0.0,1.0,2.0];for(let $i5534:i32=0;$i5534<$items5533.length;$i5534++){let shared_pass_857:f64=$items5533[$i5534];{let shared_i_859:f64=1.0;for(;(shared_i_859 < f64(shared_pts_845.length));shared_i_859++){const $bind5536:Array<f64>|null=$get5535(shared_pts_845,(f64(shared_i_859) - f64(1.0)));let shared_ax_862:f64=$bind5536![0];let shared_ay_864:f64=$bind5536![1];const $bind5538:Array<f64>|null=$get5537(shared_pts_845,shared_i_859);let shared_bx_867:f64=$bind5538![0];let shared_by_869:f64=$bind5538![1];let shared_L_871:f64=Math.max(1.0,hypot((f64(shared_bx_867) - f64(shared_ax_862)),(f64(shared_by_869) - f64(shared_ay_864))));
{let shared_d_873:f64=0.0;for(;(shared_d_873 <= f64(shared_L_871));(shared_d_873 += 0.5)){let shared_x_875:f64=(f64(shared_ax_862) + f64((f64(((f64(((f64(shared_bx_867) - f64(shared_ax_862)))) * f64(shared_d_873)))) / f64(shared_L_871))));let shared_y_877:f64=(f64(shared_ay_864) + f64((f64(((f64(((f64(shared_by_869) - f64(shared_ay_864)))) * f64(shared_d_873)))) / f64(shared_L_871))));
if((shared_pass_857 == 0.0))shared_p_844.circle(shared_x_875,shared_y_877,(f64((((shared_k_847 > f64(0.6))?1.6:1.1))) * f64(shared_w_848)),shared_halo_851);else if((shared_pass_857 == 1.0))shared_p_844.circle(shared_x_875,shared_y_877,(f64((((shared_k_847 > f64(0.6))?0.9:0.6))) * f64(shared_w_848)),shared_body_853);else if((shared_k_847 > f64(0.3)))shared_p_844.px(shared_x_875,shared_y_877,WHITE);}}
if(($logical5539=(shared_pass_857 == 0.0),$logical5539?((f64(shared_i_859) % f64(3.0)) == 0.0):false))shared_p_844.glow(shared_ax_862,shared_ay_864,(f64(9.0) * f64(shared_w_848)),shared_glow_855,(f64(0.45) * f64(shared_k_847)));}}}}}
function scene_create_879($arg0:Record1102=changetype<Record1102>(0)):Record3979{scene_o_892=$arg0;scene_C_894=fit(scene_o_892.v_palette,8.0);scene_F_896=hex(scene_o_892.v_fringe);scene_RM_898=scene_o_892.v_radius;scene_R_900=new Rng(scene_o_892.v_seed);
scene_ps_902=new Particles(scene_R_900,scene_fn905,[WHITE,$get5545(scene_C_894,6.0),$get5546(scene_C_894,5.0),$get5547(scene_C_894,4.0)],$get5548(scene_C_894,5.0));scene_lights_907=new Lights();
scene_arcs_909=[];scene_dead_911=[];
scene_t_913=0.0;scene_popped_915=false;scene_broke_917=false;scene_nextArc_919=0.0;scene_star_921=[];scene_starAt_923=-(1.0);
scene_radius_925=scene_fn928;
scene_off_930=scene_fn933;
scene_charge_935=scene_fn938;
scene_bubble_957=scene_fn961;
return $object5549(scene_fn1013,scene_fn1081,scene_fn1085);
return changetype<Record3979>(0);}
function scene_fn905($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn928():f64{return (((scene_t_913 < f64(scene_POP_881))?0.0:(f64((f64(scene_RM_898) * f64(((f64(0.12) + f64((f64(0.88) * f64(ease_outExpo(clamp((f64(((f64(scene_t_913) - f64(scene_POP_881)))) / f64(scene_GROW_883)))))))))))) * f64(((f64(1.0) + f64((f64(0.04) * f64(clamp((f64(((f64((f64(scene_t_913) - f64(scene_POP_881))) - f64(scene_GROW_883)))) / f64(0.8))))))))))));
return NaN;}
function scene_fn933():bool{return ($logical5551=($logical5550=(scene_t_913 > f64(scene_STROBE_885)),$logical5550?(scene_t_913 < f64(scene_BREAK_887)):false),$logical5551?(rand(scene_o_892.v_seed,Math.floor((f64(scene_t_913) * f64(30.0)))) < f64((f64(0.2) + f64((f64(0.5) * f64(((f64(((f64(scene_t_913) - f64(scene_STROBE_885)))) / f64(((f64(scene_BREAK_887) - f64(scene_STROBE_885)))))))))))):false);
return false;}
function scene_fn938(scene_p_939:Writer=changetype<Writer>(0)):void{if((scene_t_913 >= f64(scene_POP_881)))return;
let scene_k_941:f64=(f64(scene_t_913) / f64(scene_POP_881));let scene_r_943:f64=(f64(1.0) + f64((f64((f64(3.2) * f64(scene_k_941))) * f64(scene_k_941))));let scene_tick_945:bool=(sin((f64(TAU) * f64(((f64((f64(2.0) * f64(scene_t_913))) + f64((f64((f64(10.0) * f64(scene_t_913))) * f64(scene_t_913)))))))) > f64(0.0));
scene_p_939.circle(0.0,-(7.0),(f64(scene_r_943) + f64(1.0)),$get5552(scene_C_894,4.0));
scene_p_939.circle(0.0,-(7.0),scene_r_943,(scene_tick_945?WHITE:$get5553(scene_C_894,6.0)));
let scene_f_947:f64=Math.floor((f64(scene_t_913) * f64(30.0)));let scene_rr_949:Rng=new Rng((f64((f64(scene_o_892.v_seed) * f64(97.0))) + f64(scene_f_947)));
{let scene_i_951:f64=0.0;for(;(scene_i_951 < f64((f64(1.0) + f64(Math.floor((f64(scene_k_941) * f64(3.0)))))));scene_i_951++){let scene_a_953:f64=scene_rr_949.range(0.0,TAU);let scene_l_955:f64=(f64((f64(scene_r_943) + f64(2.0))) + f64((f64(scene_rr_949.range(2.0,6.0)) * f64(scene_k_941))));
shared_strokeArc_836(scene_p_939,shape_bolt_459(scene_rr_949,(f64(cos(scene_a_953)) * f64(scene_r_943)),(f64(-(7.0)) + f64((f64(sin(scene_a_953)) * f64(scene_r_943)))),(f64(cos(scene_a_953)) * f64(scene_l_955)),(f64(-(7.0)) + f64((f64(sin(scene_a_953)) * f64(scene_l_955)))),$object5554(0.4,2.0)),[$get5555(scene_C_894,2.0),$get5556(scene_C_894,5.0),$get5557(scene_C_894,4.0)],0.7,0.5);}}
scene_p_939.glow(0.0,-(7.0),(f64(8.0) + f64((f64(16.0) * f64(scene_k_941)))),$get5558(scene_C_894,4.0),(f64(0.4) + f64((f64((f64(0.5) * f64(scene_k_941))) * f64(((scene_tick_945?1.0:0.6)))))));}
function scene_fn961(scene_p_962:Writer=changetype<Writer>(0),scene_near_963:bool=false):void{let scene_r_965:f64=scene_radius_925();
if(($logical5560=($logical5559=(scene_r_965 <= f64(1.0)),$logical5559?true:(scene_t_913 >= f64(scene_BREAK_887))),$logical5560?true:scene_off_930()))return;
let scene_age_967:f64=(f64(scene_t_913) - f64(scene_POP_881));let scene_slot_969:f64=Math.floor((f64(scene_t_913) * f64(30.0)));let scene_roll_971:f64=(f64(scene_age_967) * f64(40.0));let scene_ry_973:f64=(f64(scene_r_965) * f64(0.16));
let scene_tears_975:Map<f64,f64>=new Map<f64,f64>();
{let scene_i_977:f64=0.0;for(;(scene_i_977 < f64((f64(2.0) + f64((((scene_t_913 > f64(scene_STROBE_885))?4.0:0.0))))));scene_i_977++)scene_tears_975.set(Math.floor((f64(-(rand(scene_o_892.v_seed,scene_slot_969,scene_i_977))) * f64(scene_r_965))),(f64((((rand(scene_o_892.v_seed,scene_slot_969,scene_i_977,1.0) < f64(0.5))?-(1.0):1.0))) * f64(((f64(2.0) + f64(Math.floor((f64(rand(scene_o_892.v_seed,scene_slot_969,scene_i_977,2.0)) * f64(4.0)))))))));}
{let scene_y_979:f64=Math.floor(-(scene_r_965));for(;(scene_y_979 <= f64(Math.ceil(scene_ry_973)));scene_y_979++){let scene_shift_981:f64=($nullish5562=(scene_tears_975.has(scene_y_979)?scene_tears_975.get(scene_y_979):NaN),(isNaN($nullish5562)?0.0:$nullish5562));
{let scene_x_983:f64=Math.floor(-(scene_r_965));for(;(scene_x_983 <= f64(Math.ceil(scene_r_965)));scene_x_983++){let scene_sx_985:f64=(f64(scene_x_983) - f64(scene_shift_981));let scene_d_987:f64=(f64(hypot((f64(scene_sx_985) + f64(0.5)),((scene_y_979 < f64(0.0))?(f64(scene_y_979) + f64(0.5)):0.0))) / f64(scene_r_965));
if((scene_d_987 > f64(1.0))){if(($logical5565=($logical5564=($logical5563=scene_near_963,$logical5563?(scene_y_979 < f64(0.0)):false),$logical5564?(scene_d_987 < f64((f64(1.0) + f64((f64(1.4) / f64(scene_r_965)))))):false),$logical5565?((f64(((f64(scene_x_983) + f64(scene_y_979)))) % f64(2.0)) == 0.0):false))scene_p_962.px(scene_x_983,scene_y_979,scene_F_896);
continue;}
if((scene_y_979 >= f64(0.0))){let scene_e_989:f64=hypot((f64(((f64(scene_sx_985) + f64(0.5)))) / f64(scene_r_965)),(f64(((f64(scene_y_979) + f64(0.5)))) / f64(scene_ry_973)));
if(($logical5567=($logical5566=(scene_e_989 > f64(1.0)),$logical5566?true:(scene_e_989 < f64(0.92))),$logical5567?true:(((scene_y_979 > f64(0.0))) != scene_near_963)))continue;
scene_p_962.px(scene_x_983,scene_y_979,((scene_e_989 > f64(0.97))?$get5568(scene_C_894,6.0):$get5569(scene_C_894,4.0)));
continue;}
if(!(scene_near_963))continue;
let scene_rim_991:f64=pow(scene_d_987,6.0);let scene_line_993:bool=(((f64(((f64(((f64(((f64(scene_y_979) - f64(scene_roll_971)))) % f64(4.0)))) + f64(4.0)))) % f64(4.0))) < f64(1.0));let scene_band_995:bool=(((f64(((f64(((f64(((f64(scene_y_979) - f64((f64(scene_roll_971) * f64(0.5)))))) % f64(22.0)))) + f64(22.0)))) % f64(22.0))) < f64(4.0));
if((scene_d_987 > f64(0.965)))scene_p_962.px(scene_x_983,scene_y_979,(truth(scene_shift_981)?WHITE:(($logical5570=(-(scene_y_979) > f64((f64(scene_r_965) * f64(0.55)))),$logical5570?(scene_sx_985 < f64(0.0)):false)?WHITE:$get5571(scene_C_894,6.0))));else if((scene_d_987 > f64(0.93)))scene_p_962.px(scene_x_983,scene_y_979,$get5572(scene_C_894,4.0));else if(truth(scene_shift_981))scene_p_962.px(scene_x_983,scene_y_979,((Math.abs(scene_sx_985) > f64((f64(scene_r_965) * f64(0.8))))?scene_F_896:(truth((f64(i32(i64(scene_x_983))&i32(i64(1.0)))))?$get5573(scene_C_894,6.0):$get5574(scene_C_894,5.0))));else scene_p_962.blend((f64(scene_x_983) + f64(0.5)),(f64(scene_y_979) + f64(0.5)),(($logical5575=scene_line_993,$logical5575?scene_band_995:false)?$get5576(scene_C_894,6.0):(scene_line_993?$get5577(scene_C_894,5.0):(scene_band_995?$get5578(scene_C_894,4.0):$get5579(scene_C_894,3.0)))),(f64((f64((f64(0.06) + f64((f64(0.42) * f64(scene_rim_991))))) + f64(((scene_line_993?(f64(0.14) + f64((f64(0.24) * f64(scene_rim_991)))):0.0))))) + f64(((scene_band_995?0.16:0.0)))));}}
if(($logical5580=scene_shift_981,truth($logical5580)?scene_near_963:false))scene_p_962.glowLine(-(scene_r_965),scene_y_979,scene_r_965,scene_y_979,4.0,$get5581(scene_C_894,5.0),0.3);}}
if(scene_near_963){{let scene_a_997:f64=0.15;for(;(scene_a_997 < f64((f64(Math.PI) - f64(0.1))));(scene_a_997 += 0.35))scene_p_962.glow((f64(cos(scene_a_997)) * f64(scene_r_965)),(f64(-(sin(scene_a_997))) * f64(scene_r_965)),8.0,$get5582(scene_C_894,4.0),0.12);}
{let scene_i_999:f64=0.0;for(;(scene_i_999 < f64(3.0));scene_i_999++){let scene_k_1001:f64=rand(scene_o_892.v_seed,scene_slot_969,scene_i_999,7.0);
if((scene_k_1001 > f64(0.5)))continue;
let scene_a_1003:f64=(f64(rand(scene_o_892.v_seed,scene_slot_969,scene_i_999,8.0)) * f64(Math.PI));let scene_d_1005:f64=(f64((f64(rand(scene_o_892.v_seed,scene_slot_969,scene_i_999,9.0)) * f64(scene_r_965))) * f64(0.85));let scene_bx_1007:f64=round((f64(cos(scene_a_1003)) * f64(scene_d_1005)));let scene_by_1009:f64=round((f64(-(sin(scene_a_1003))) * f64(scene_d_1005)));
scene_p_962.rect(scene_bx_1007,scene_by_1009,(f64(2.0) + f64(Math.floor((f64(scene_k_1001) * f64(8.0))))),(f64(1.0) + f64(Math.floor((f64(scene_k_1001) * f64(4.0))))),((scene_k_1001 < f64(0.2))?WHITE:$get5583(scene_C_894,5.0)));}}}}
function scene_fn1013(scene_dt_1014:f64=NaN):void{(scene_t_913 += scene_dt_1014);
if(($logical5584=(scene_t_913 < f64((f64(scene_POP_881) - f64(0.05)))),$logical5584?scene_R_900.chance(0.6):false)){let scene_a_1016:f64=scene_R_900.range(-(Math.PI),0.0);let scene_D_1018:f64=scene_R_900.range(16.0,40.0);let scene_T_1020:f64=scene_R_900.range(0.14,0.22);let scene_v_1022:f64=(f64(((f64(scene_D_1018) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_1020)))) - f64(1.0)))));
scene_ps_902.spawn(2.0,(f64(cos(scene_a_1016)) * f64(scene_D_1018)),(f64(-(5.0)) + f64((f64((f64(sin(scene_a_1016)) * f64(scene_D_1018))) * f64(0.7)))),(f64(-(cos(scene_a_1016))) * f64(scene_v_1022)),(f64((f64(-(sin(scene_a_1016))) * f64(scene_v_1022))) * f64(0.7)),scene_T_1020,(scene_R_900.chance(0.5)?$get5585(scene_C_894,6.0):$get5586(scene_C_894,5.0)));}
let scene_sa_1024:f64=(f64(scene_t_913) - f64(scene_POP_881));let scene_sf_1026:f64=Math.floor((f64(scene_t_913) * f64(30.0)));
if(($logical5588=($logical5587=(scene_sa_1024 >= f64(0.0)),$logical5587?(scene_sa_1024 < f64(0.26)):false),$logical5588?(scene_sf_1026 != scene_starAt_923):false)){(scene_starAt_923 = scene_sf_1026);
let scene_len_1028:f64=((scene_sa_1024 < f64(0.05))?ease_outBack((f64(scene_sa_1024) / f64(0.05)),2.0):(f64(1.0) - f64((f64(((f64(scene_sa_1024) - f64(0.05)))) / f64(0.26)))));
(scene_star_921 = []);
{let scene_i_1030:f64=0.0;for(;(scene_i_1030 < f64(7.0));scene_i_1030++){let scene_a_1032:f64=(f64((f64((f64((f64(-(Math.PI)) + f64((f64(((f64(scene_i_1030) / f64(6.0)))) * f64(Math.PI))))) + f64((f64(rand(scene_o_892.v_seed,scene_i_1030,3.0)) * f64(0.3))))) - f64(0.15))) + f64(scene_R_900.range(-(0.1),0.1)));let scene_L_1034:f64=(f64(((f64(20.0) + f64((f64(16.0) * f64(rand(scene_o_892.v_seed,scene_i_1030,5.0))))))) * f64(Math.max(0.15,scene_len_1028)));
scene_star_921.push(shape_bolt_459(scene_R_900,0.0,-(7.0),(f64(cos(scene_a_1032)) * f64(scene_L_1034)),Math.min(-(1.0),(f64(-(7.0)) + f64((f64(sin(scene_a_1032)) * f64(scene_L_1034))))),$object5589(0.28,4.0)));}}}
if((scene_sa_1024 >= f64(0.26)))(scene_star_921 = []);
if(($logical5591=(scene_t_913 >= f64(scene_POP_881)),$logical5591?!(scene_popped_915):false)){(scene_popped_915 = true);
{let scene_i_1036:f64=0.0;for(;(scene_i_1036 < f64(16.0));scene_i_1036++){let scene_a_1038:f64=scene_R_900.range(-(Math.PI),0.0);let scene_sp_1040:f64=scene_R_900.range(50.0,150.0);
scene_ps_902.spawn(1.0,0.0,-(7.0),(f64(cos(scene_a_1038)) * f64(scene_sp_1040)),(f64(sin(scene_a_1038)) * f64(scene_sp_1040)),scene_R_900.range(0.3,0.6),[WHITE,$get5594(scene_C_894,6.0),$get5595(scene_C_894,5.0)][i32(Math.floor(scene_R_900.next()*[WHITE,$get5596(scene_C_894,6.0),$get5597(scene_C_894,5.0)].length))],0.8);}}
scene_lights_907.add(0.0,-(20.0),72.0,$get5598(scene_C_894,4.0),0.9,0.5);
scene_lights_907.add(0.0,-(7.0),30.0,WHITE,0.9,0.12);
{let scene_i_1042:f64=0.0;for(;(scene_i_1042 < f64(60.0));scene_i_1042++){let scene_a_1044:f64=scene_R_900.range(-(Math.PI),0.0);let scene_sp_1046:f64=scene_R_900.range(90.0,220.0);
scene_ps_902.spawn(0.0,0.0,-(7.0),(f64(cos(scene_a_1044)) * f64(scene_sp_1046)),(f64(sin(scene_a_1044)) * f64(scene_sp_1046)),scene_R_900.range(0.2,0.6));}}
{let scene_i_1048:f64=0.0;for(;(scene_i_1048 < f64(6.0));scene_i_1048++)scene_ps_902.spawn(8.0,scene_R_900.range(-(3.0),3.0),-(4.0),scene_R_900.range(-(12.0),12.0),-(scene_R_900.range(10.0,24.0)),scene_R_900.range(1.0,1.6),hex(-11388356.0),scene_R_900.range(2.5,4.0),scene_R_900.range(0.05,0.3));}}
if(($logical5600=($logical5599=scene_popped_915,$logical5599?!(scene_broke_917):false),$logical5600?(scene_t_913 >= f64(scene_nextArc_919)):false)){(scene_nextArc_919 = (f64(scene_t_913) + f64((((scene_t_913 > f64(scene_STROBE_885))?scene_R_900.range(0.02,0.05):scene_R_900.range(0.05,0.11))))));
let scene_r_1050:f64=scene_radius_925();let scene_a0_1052:f64=scene_R_900.range(0.1,(f64(Math.PI) - f64(0.1)));let scene_a1_1054:f64=(f64(scene_a0_1052) + f64((f64(scene_R_900.sign()) * f64(scene_R_900.range(0.25,0.6)))));let scene_rr_1056:f64=(f64(scene_r_1050) * f64(scene_R_900.range(0.92,1.0)));
scene_arcs_909.push($object5601(scene_t_913,shape_bolt_459(scene_R_900,(f64(cos(scene_a0_1052)) * f64(scene_rr_1056)),(f64(-(sin(scene_a0_1052))) * f64(scene_rr_1056)),(f64(cos(scene_a1_1054)) * f64(scene_rr_1056)),(f64(-(Math.max(0.05,sin(scene_a1_1054)))) * f64(scene_rr_1056)),$object5602(0.3,4.0)),scene_R_900.range(0.05,0.1)));
if(scene_R_900.chance(0.35))scene_ps_902.spawn(0.0,(f64(cos(scene_a1_1054)) * f64(scene_rr_1056)),(f64(-(Math.max(0.05,sin(scene_a1_1054)))) * f64(scene_rr_1056)),scene_R_900.range(-(80.0),80.0),scene_R_900.range(-(90.0),10.0),scene_R_900.range(0.15,0.3));}
if(($logical5604=(scene_t_913 >= f64(scene_BREAK_887)),$logical5604?!(scene_broke_917):false)){(scene_broke_917 = true);
let scene_r_1058:f64=scene_radius_925();
scene_lights_907.add(0.0,(f64(-(scene_r_1058)) * f64(0.4)),(f64(scene_r_1058) * f64(1.3)),$get5605(scene_C_894,5.0),0.8,0.3);
{let scene_i_1060:f64=0.0;for(;(scene_i_1060 < f64(70.0));scene_i_1060++){let scene_a_1062:f64=scene_R_900.range(0.05,(f64(Math.PI) - f64(0.05)));let scene_d_1064:f64=(f64(scene_r_1058) * f64(scene_R_900.range(0.6,1.0)));
scene_dead_911.push($object5606((f64(cos(scene_a_1062)) * f64(scene_d_1064)),(f64(-(sin(scene_a_1062))) * f64(scene_d_1064)),(f64(cos(scene_a_1062)) * f64(scene_R_900.range(5.0,25.0))),-(scene_R_900.range(0.0,20.0)),scene_R_900.range(0.4,1.0),1.0,(scene_R_900.chance(0.3)?2.0:1.0),[WHITE,$get5610(scene_C_894,6.0),$get5611(scene_C_894,5.0),$get5612(scene_C_894,4.0)][i32(Math.floor(scene_R_900.next()*[WHITE,$get5613(scene_C_894,6.0),$get5614(scene_C_894,5.0),$get5615(scene_C_894,4.0)].length))],scene_R_900.range(0.0,9.0)));}}
{let scene_i_1066:f64=0.0;for(;(scene_i_1066 < f64(6.0));scene_i_1066++){let scene_a0_1068:f64=scene_R_900.range(0.1,(f64(Math.PI) - f64(0.1)));let scene_a1_1070:f64=(f64(scene_a0_1068) + f64(scene_R_900.range(-(0.5),0.5)));
scene_arcs_909.push($object5617(scene_t_913,shape_bolt_459(scene_R_900,(f64(cos(scene_a0_1068)) * f64(scene_r_1058)),(f64(-(sin(scene_a0_1068))) * f64(scene_r_1058)),(f64((f64(cos(scene_a1_1070)) * f64(scene_r_1058))) * f64(0.6)),(f64((f64(-(Math.max(0.05,sin(scene_a1_1070)))) * f64(scene_r_1058))) * f64(0.6)),$object5618(0.35,4.0)),0.1));}}
{let scene_i_1072:f64=0.0;for(;(scene_i_1072 < f64(8.0));scene_i_1072++)scene_ps_902.spawn(8.0,scene_R_900.range(-(3.0),3.0),-(4.0),scene_R_900.range(-(6.0),6.0),-(scene_R_900.range(8.0,18.0)),scene_R_900.range(0.8,1.2),hex(-12833745.0),scene_R_900.range(2.0,3.4),scene_R_900.range(0.0,0.35));}}
if(($logical5621=($logical5620=scene_broke_917,$logical5620?(scene_t_913 < f64((f64(3.2) - f64(0.8)))):false),$logical5621?scene_R_900.chance(0.05):false))scene_ps_902.spawn(0.0,scene_R_900.range(-(3.0),3.0),-(3.0),scene_R_900.range(-(60.0),60.0),-(scene_R_900.range(40.0,120.0)),scene_R_900.range(0.15,0.3));
{let scene_i_1074:f64=(f64(scene_arcs_909.length) - f64(1.0));for(;(scene_i_1074 >= f64(0.0));scene_i_1074--)if(((f64(scene_t_913) - f64($get5622(scene_arcs_909,scene_i_1074)!.v_t)) > f64($get5623(scene_arcs_909,scene_i_1074)!.v_life)))scene_arcs_909.splice(i32(scene_i_1074),i32(1.0));}
{let scene_i_1076:f64=(f64(scene_dead_911.length) - f64(1.0));for(;(scene_i_1076 >= f64(0.0));scene_i_1076--){let scene_d_1078:Record4630|null=$get5624(scene_dead_911,scene_i_1076);
if((((scene_d_1078!.v_life -= scene_dt_1014)) <= f64(0.0)))scene_dead_911.splice(i32(scene_i_1076),i32(1.0));
(scene_d_1078!.v_vy += (f64(60.0) * f64(scene_dt_1014)));
(scene_d_1078!.v_x += (f64(scene_d_1078!.v_vx) * f64(scene_dt_1014)));
(scene_d_1078!.v_y = Math.min(-(1.0),(f64(scene_d_1078!.v_y) + f64((f64(scene_d_1078!.v_vy) * f64(scene_dt_1014))))));}}
scene_ps_902.update(scene_dt_1014);
scene_lights_907.update(scene_dt_1014);}
function scene_fn1081(scene_p_1082:Writer=changetype<Writer>(0)):void{scene_bubble_957(scene_p_1082,false);
scene_ps_902.draw(1);}
function scene_fn1085(scene_p_1086:Writer=changetype<Writer>(0)):void{scene_charge_935(scene_p_1086);
scene_bubble_957(scene_p_1086,true);
let scene_a_1088:f64=(f64(scene_t_913) - f64(scene_POP_881));
if(($logical5625=(scene_a_1088 >= f64(0.0)),$logical5625?(scene_a_1088 < f64(0.06)):false)){scene_p_1086.circle(0.0,-(7.0),(f64((f64(12.0) * f64(((f64(1.0) - f64((f64(scene_a_1088) / f64(0.06)))))))) + f64(3.0)),$get5626(scene_C_894,6.0));
scene_p_1086.circle(0.0,-(7.0),(f64((f64(9.0) * f64(((f64(1.0) - f64((f64(scene_a_1088) / f64(0.06)))))))) + f64(1.0)),WHITE);}
if(($logical5627=(scene_a_1088 >= f64(0.0)),$logical5627?(scene_a_1088 < f64(0.4)):false)){let scene_k_1090:f64=(f64(scene_a_1088) / f64(0.4));let scene_rr_1092:f64=(f64(6.0) + f64((f64(((f64(scene_RM_898) + f64(14.0)))) * f64(ease_outCubic(scene_k_1090)))));
support_band_609(scene_p_1086,0.0,0.0,scene_rr_1092,0.16,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_k_1090)))))),(f64(1.2) - f64(scene_k_1090)),[$get5628(scene_C_894,3.0),$get5629(scene_C_894,5.0),$get5630(scene_C_894,6.0),WHITE],scene_fn1095,(scene_k_1090 < f64(0.3)));}
if(($logical5631=(scene_a_1088 >= f64(0.0)),$logical5631?(scene_a_1088 < f64(0.16)):false))sparkle(scene_p_1086,0.0,-(7.0),(f64(10.0) * f64(((f64(1.0) - f64((f64(scene_a_1088) / f64(0.16))))))),$get5632(scene_C_894,6.0),$get5633(scene_C_894,5.0),0.6);
{const $items5634=scene_star_921;for(let $i5635:i32=0;$i5635<$items5634.length;$i5635++){let scene_b_1097:Array<Array<f64>|null>=$items5634[$i5635];shared_strokeArc_836(scene_p_1086,scene_b_1097,[$get5636(scene_C_894,3.0),$get5637(scene_C_894,6.0),$get5638(scene_C_894,5.0)],(f64(1.0) - f64((f64(((f64(scene_t_913) - f64(scene_POP_881)))) / f64(0.3)))),1.3);}}
{const $items5639=scene_arcs_909;for(let $i5640:i32=0;$i5640<$items5639.length;$i5640++){let scene_c_1099:Record4486|null=$items5639[$i5640];shared_strokeArc_836(scene_p_1086,scene_c_1099!.v_pts,[$get5641(scene_C_894,2.0),$get5642(scene_C_894,5.0),$get5643(scene_C_894,4.0)],(f64(1.0) - f64((f64(((f64(scene_t_913) - f64(scene_c_1099!.v_t)))) / f64(((f64(scene_c_1099!.v_life) + f64(0.03))))))),0.8);}}
{const $items5644=scene_dead_911;for(let $i5645:i32=0;$i5645<$items5644.length;$i5645++){let scene_d_1101:Record4630|null=$items5644[$i5645];{if(($logical5646=(sin((f64((f64(scene_t_913) * f64(40.0))) + f64(scene_d_1101!.v_ph))) < f64(-(0.3))),$logical5646?(scene_d_1101!.v_life < f64(0.6)):false))continue;
scene_p_1086.rect(scene_d_1101!.v_x,scene_d_1101!.v_y,scene_d_1101!.v_s,scene_d_1101!.v_s,((scene_d_1101!.v_life > f64(0.5))?scene_d_1101!.v_c:$get5647(scene_C_894,3.0)));}}}
scene_ps_902.draw(0);
scene_lights_907.draw();}
function scene_fn1095($arg0:f64=NaN):bool{return true;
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
let support_PF_615:Record1670=$object5648(1.0,2.0,4.0);
let support_B_617:Record1682=$object5649(0.0,1.0,2.0);
let scene_POP_881:f64=0.42;let scene_GROW_883:f64=0.32;let scene_STROBE_885:f64=1.25;let scene_BREAK_887:f64=1.58;
function $array5485(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5486():Record473{const r=new Record473();return r;}
function $get5488(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5489(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5491(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5495(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push5496(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5497():Record514{const r=new Record514();return r;}
function $get5499(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5501(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5503(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5506(a0:f64):Record1593{const r=new Record1593();r.v_length=a0;return r;}
function $from5508(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5510(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5511(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5512(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5514(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5515(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5516(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5517(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5518(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5519():Record2513{const r=new Record2513();return r;}
function $array5520(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5527(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5529(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5535(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5537(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5541(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5542(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5543(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5544(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5540(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>,a3:f64):Record3109{const r=new Record3109();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;r.v_haze=a3;return r;}
function $get5545(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5546(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5547(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5548(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5549(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record3979{const r=new Record3979();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get5552(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5553(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5554(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $get5555(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5556(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5557(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5558(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5568(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5569(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5571(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5572(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5573(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5574(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5576(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5577(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5578(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5579(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5581(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5582(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5583(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5585(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5586(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5589(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $get5592(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5593(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5594(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5595(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5596(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5597(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5598(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5602(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5601(a0:f64,a1:Array<Array<f64>|null>,a2:f64):Record4486|null{const r=new Record4486();r.v_t=a0;r.v_pts=a1;r.v_life=a2;return r;}
function $get5605(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5607(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5608(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5609(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5610(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5611(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5612(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5613(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5614(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5615(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5606(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64):Record4630|null{const r=new Record4630();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_life=a4;r.v_max=a5;r.v_s=a6;r.v_c=a7;r.v_ph=a8;return r;}
function $object5618(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5617(a0:f64,a1:Array<Array<f64>|null>,a2:f64):Record4486|null{const r=new Record4486();r.v_t=a0;r.v_pts=a1;r.v_life=a2;return r;}
function $get5622(a:Array<Record4486|null>,i:f64):Record4486|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4486>(0);}
function $get5623(a:Array<Record4486|null>,i:f64):Record4486|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4486>(0);}
function $get5624(a:Array<Record4630|null>,i:f64):Record4630|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record4630>(0);}
function $get5626(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5628(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5629(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5630(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5632(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5633(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5636(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5637(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5638(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5641(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5642(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5643(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5647(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5648(a0:f64,a1:f64,a2:f64):Record1670{const r=new Record1670();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5649(a0:f64,a1:f64,a2:f64):Record1682{const r=new Record1682();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5651(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1727|null,a12:f64,a13:f64):Record1727|null{const r=new Record1727();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5653(a:Array<Record1727|null>,i:f64):Record1727|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1727>(0);}
function $array5660(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5662(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5663(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5664(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5665(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5666(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5667():Record1692{const r=new Record1692();return r;}
let savedFx:Record3979=changetype<Record3979>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1102();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_fringe=PARAM[24];o.v_radius=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_879(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
