// Native port of nature/leaf-storm; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1588{v_length:f64=NaN;}
class Record2508{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1097{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_leaves:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record1722|null>=changetype<Array<Record1722|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1687=$object4345()){(this.v_list = []);
(this.v_ground = ($nullish4346=support_opts_625.v_ground,($nullish4346==null?(support_fn628):$nullish4346)));}
add(support_b_635:Record1722|null=changetype<Record1722>(0)):void{let support_life_637:f64=($nullish4328=support_b_635!.v_life,(isNaN($nullish4328)?1.0:$nullish4328));
this.v_list.push($object4329(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1722|null=$get4331(this.v_list,support_i_649);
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
if(($logical4333=($logical4332=(support_b_651!.v_g <= f64(0.0)),$logical4332?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4333?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4334=(support_b_651!.v_bounce > f64(0.0)),$logical4334?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4335=this.v_list;for(let $i4336:i32=0;$i4336<$items4335.length;$i4336++){let support_b_663:Record1722|null=$items4335[$i4336];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4338(((($nullish4339=support_b_663!.v_ramp,($nullish4339==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4339))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4340(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4341(support_R_673,(f64(support_n_675) - f64(1.0))):$get4342(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4343(support_R_673,(f64(support_n_675) - f64(3.0))):$get4344(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1665{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1677{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1722{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1687{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4240:bool=false;
let $logical4249:f64=NaN;
let $logical4250:f64=NaN;
let $logical4269:bool=false;
let $nullish4277:f64=NaN;
let $nullish4278:f64=NaN;
let $logical4279:bool=false;
let $logical4280:bool=false;
let $logical4281:bool=false;
let $logical4282:bool=false;
let $logical4284:bool=false;
let $logical4286:bool=false;
let $logical4287:bool=false;
let $logical4288:f64=NaN;
let $logical4289:f64=NaN;
let $logical4290:f64=NaN;
let $logical4292:bool=false;
let $logical4293:bool=false;
let $logical4294:bool=false;
let $logical4299:bool=false;
let $logical4309:bool=false;
let $logical4313:bool=false;
let $logical4317:bool=false;
let $nullish4328:f64=NaN;
let $logical4332:bool=false;
let $logical4333:bool=false;
let $logical4334:bool=false;
let $nullish4337:Array<f64>=changetype<Array<f64>>(0);
let $nullish4339:Array<f64>=changetype<Array<f64>>(0);
let $nullish4346:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_back_1030:bool=false;
let scene_C_1026:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1025:Writer=changetype<Writer>(0);
let scene_back_932:bool=false;
let scene_L_929:Array<f64>=changetype<Array<f64>>(0);
let scene_p_928:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4240=(numbers_t_415 <= f64(numbers_t0_416)),$logical4240?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4241((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4242()):Array<Array<f64>|null>{const $bind4243:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4243.v_jag)?0.22:$bind4243.v_jag);let shape_depth_485:f64=(isNaN($bind4243.v_depth)?5.0:$bind4243.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4244(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4246:Array<f64>|null=$get4245(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4246![0];let shape_ay_498:f64=$bind4246![1];const $bind4248:Array<f64>|null=$get4247(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4248![0];let shape_by_503:f64=$bind4248![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4252(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4249=shape_L_509,truth($logical4249)?$logical4249:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4250=shape_L_509,truth($logical4250)?$logical4250:1.0)))))) * f64(shape_off_511))))],$get4251(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4253()):Array<Array<Array<f64>|null>>{const $bind4254:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4254.v_count)?3.0:$bind4254.v_count);let shape_len_523:f64=(isNaN($bind4254.v_len)?20.0:$bind4254.v_len);let shape_jag_525:f64=(isNaN($bind4254.v_jag)?0.3:$bind4254.v_jag);let shape_spread_527:f64=(isNaN($bind4254.v_spread)?0.9:$bind4254.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4256:Array<f64>|null=$get4255(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4256![0];let shape_y_538:f64=$bind4256![1];const $bind4258:Array<f64>|null=$get4257(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4258![0];let shape_py_543:f64=$bind4258![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4259(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4264(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4266((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4267(support_R_707,(f64(support_n_709) - f64(2.0))):$get4268(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4269=(support_r_739 <= f64(0.0)),$logical4269?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4270((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4271(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4272(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4273(support_R_750,(f64(support_n_752) - f64(3.0))):$get4274(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2508=$object4275()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4276((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4277=support_opts_786.v_a,(isNaN($nullish4277)?1.0:$nullish4277));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4278=support_opts_786.v_glint,(isNaN($nullish4278)?-(1.0):$nullish4278));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4282=($logical4280=($logical4279=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4279?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4280?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4282?true:(($logical4281=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4281?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4283(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4284=(support_glint_805 >= f64(0.0)),$logical4284?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4285(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4287=($logical4286=(support_u_816 >= f64(0.0)),$logical4286?(support_u_816 <= f64(1.0)):false),$logical4287?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_drawLeaf_836(shared_p_848:Writer=changetype<Writer>(0),shared_x_849:f64=NaN,shared_y_850:f64=NaN,$arg3:f64=NaN,shared_wid_852:f64=NaN,shared_ang_853:f64=NaN,shared_fl_854:f64=NaN,shared_pal_855:Array<f64>=changetype<Array<f64>>(0),shared_alpha_856:f64=1.0):void{shared_len_851=$arg3;shared_ca_858=cos(shared_ang_853);shared_sa_860=sin(shared_ang_853);let shared_sq_862:f64=cos(shared_fl_854);shared_w_864=Math.max(0.55,(f64(Math.abs(shared_sq_862)) * f64(shared_wid_852)));let shared_under_866:bool=(shared_sq_862 < f64(0.0));
let shared_R_868:f64=Math.ceil((f64((f64(shared_len_851) / f64(2.0))) + f64(2.0)));let shared_X_870:f64=round(shared_x_849);let shared_Y_872:f64=round(shared_y_850);
let shared_inside_874:((a0:f64,a1:f64)=>f64)=shared_fn879;
{let shared_j_889:f64=-(shared_R_868);for(;(shared_j_889 <= f64(shared_R_868));shared_j_889++){let shared_i_891:f64=-(shared_R_868);for(;(shared_i_891 <= f64(shared_R_868));shared_i_891++){let shared_s_893:f64=shared_inside_874(shared_i_891,shared_j_889);
if(!(truth(shared_s_893))){if(truth(($logical4290=($logical4289=($logical4288=shared_inside_874((f64(shared_i_891) - f64(1.0)),shared_j_889),truth($logical4288)?$logical4288:shared_inside_874((f64(shared_i_891) + f64(1.0)),shared_j_889)),truth($logical4289)?$logical4289:shared_inside_874(shared_i_891,(f64(shared_j_889) - f64(1.0)))),truth($logical4290)?$logical4290:shared_inside_874(shared_i_891,(f64(shared_j_889) + f64(1.0))))))shared_p_848.dot((f64(shared_X_870) + f64(shared_i_891)),(f64(shared_Y_872) + f64(shared_j_889)),$get4291(shared_pal_855,0.0),shared_alpha_856);
continue;}
let shared_u_895:f64=(f64((f64((f64(((f64(shared_i_891) + f64(0.5)))) * f64(shared_ca_858))) + f64((f64(((f64(shared_j_889) + f64(0.5)))) * f64(shared_sa_860))))) + f64((f64(shared_len_851) / f64(2.0))));let shared_v_897:f64=(f64((f64(-(((f64(shared_i_891) + f64(0.5))))) * f64(shared_sa_860))) + f64((f64(((f64(shared_j_889) + f64(0.5)))) * f64(shared_ca_858))));
let shared_rib_899:bool=($logical4294=($logical4293=($logical4292=(Math.abs(shared_v_897) < f64(0.5)),$logical4292?(shared_u_895 > f64((f64(shared_len_851) * f64(0.12)))):false),$logical4293?(shared_u_895 < f64((f64(shared_len_851) * f64(0.88)))):false),$logical4294?(shared_w_864 > f64(1.2)):false);
shared_p_848.dot((f64(shared_X_870) + f64(shared_i_891)),(f64(shared_Y_872) + f64(shared_j_889)),(shared_rib_899?$get4295(shared_pal_855,1.0):((((shared_s_893 == 1.0)) != shared_under_866)?$get4296(shared_pal_855,3.0):$get4297(shared_pal_855,2.0))),shared_alpha_856);}}}
shared_p_848.dot((f64(shared_X_870) - f64((f64(shared_ca_858) * f64(((f64((f64(shared_len_851) / f64(2.0))) + f64(1.0))))))),(f64(shared_Y_872) - f64((f64(shared_sa_860) * f64(((f64((f64(shared_len_851) / f64(2.0))) + f64(1.0))))))),$get4298(shared_pal_855,1.0),shared_alpha_856);}
function shared_fn879(shared_i_880:f64=NaN,shared_j_881:f64=NaN):f64{let shared_u_883:f64=(f64((f64((f64(((f64(shared_i_880) + f64(0.5)))) * f64(shared_ca_858))) + f64((f64(((f64(shared_j_881) + f64(0.5)))) * f64(shared_sa_860))))) + f64((f64(shared_len_851) / f64(2.0))));let shared_v_885:f64=(f64((f64(-(((f64(shared_i_880) + f64(0.5))))) * f64(shared_sa_860))) + f64((f64(((f64(shared_j_881) + f64(0.5)))) * f64(shared_ca_858))));
if(($logical4299=(shared_u_883 < f64(0.0)),$logical4299?true:(shared_u_883 > f64(shared_len_851))))return 0.0;
let shared_half_887:f64=(f64(shared_w_864) * f64(pow(sin((f64(((f64(Math.PI) * f64(shared_u_883)))) / f64(shared_len_851))),0.75)));
return ((Math.abs(shared_v_885) <= f64(shared_half_887))?(((shared_v_885 < f64(0.0))?1.0:2.0)):0.0);
return NaN;}
function scene_fn919(scene_y_920:f64=NaN):f64{return (f64(15.0) + f64((f64(9.0) * f64(clamp((f64(-(scene_y_920)) / f64(scene_TOP_913)))))));
return NaN;}
function scene_leaves_901($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_t_930:f64=NaN,scene_seed_931:f64=NaN,$arg4:bool=false):void{scene_p_928=$arg0;scene_L_929=$arg1;scene_back_932=$arg4;$cycle4300(scene_t_930,2.4,28.0,scene_seed_931,scene_fn936,scene_fn943);}
function scene_fn936(scene_g_937:Rng=changetype<Rng>(0)):f64{return scene_g_937.range(1.5,2.3);
return NaN;}
function scene_fn943(scene_age_944:f64=NaN,scene_life_945:f64=NaN,scene_R_946:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_948:f64=(f64(scene_age_944) / f64(scene_life_945));let scene_turns_950:f64=scene_R_946.range(1.4,2.2);let scene_th_952:f64=(f64(scene_R_946.range(0.0,TAU)) + f64((f64((f64(scene_turns_950) * f64(TAU))) * f64(scene_k_948))));let scene_sn_954:f64=sin(scene_th_952);
if(((scene_sn_954 > f64(0.0)) == scene_back_932))return;
let scene_y_956:f64=(f64(-(lerp(1.0,scene_TOP_913,pow(scene_k_948,0.9)))) - f64(scene_R_946.range(0.0,6.0)));let scene_fling_958:f64=smooth(0.75,1.0,scene_k_948);let scene_rr_960:f64=(f64((f64(scene_ringR_915(scene_y_956)) * f64(scene_R_946.range(0.85,1.15)))) + f64((f64(scene_fling_958) * f64(22.0))));
let scene_x_962:f64=(f64(cos(scene_th_952)) * f64(scene_rr_960));let scene_yy_964:f64=(f64(scene_y_956) + f64((f64((f64(scene_sn_954) * f64(scene_rr_960))) * f64(scene_SY_911))));
let scene_a_966:f64=(f64(Math.min(1.0,(f64(scene_k_948) * f64(7.0)))) * f64(((f64(1.0) - f64(smooth(0.85,1.0,scene_k_948))))));let scene_spin_968:f64=(f64((f64(scene_R_946.range(-(9.0),9.0)) * f64(scene_age_944))) + f64(scene_th_952));let scene_fl_970:f64=(f64(scene_age_944) * f64(scene_R_946.range(5.0,11.0)));let scene_o_972:f64=(f64(scene_R_946.int(0.0,2.0)) * f64(4.0));
let scene_pal_974:Array<f64>=(scene_back_932?[$get4301(scene_L_929,scene_o_972),$get4302(scene_L_929,scene_o_972),$get4303(scene_L_929,(f64(scene_o_972) + f64(1.0))),$get4304(scene_L_929,(f64(scene_o_972) + f64(2.0)))]:[$get4305(scene_L_929,scene_o_972),$get4306(scene_L_929,(f64(scene_o_972) + f64(1.0))),$get4307(scene_L_929,(f64(scene_o_972) + f64(2.0))),$get4308(scene_L_929,(f64(scene_o_972) + f64(3.0)))]);
shared_drawLeaf_836(scene_p_928,scene_x_962,scene_yy_964,scene_R_946.range(6.5,9.0),scene_R_946.range(2.4,3.3),scene_spin_968,scene_fl_970,scene_pal_974,scene_a_966);
if(($logical4309=!(scene_back_932),$logical4309?(Math.abs(cos(scene_fl_970)) > f64(0.97)):false)){scene_p_928.px(scene_x_962,scene_yy_964,WHITE);
scene_p_928.glow(scene_x_962,scene_yy_964,5.0,$get4310(scene_L_929,(f64(scene_o_972) + f64(3.0))),(f64(0.35) * f64(scene_a_966)));}}
function scene_wind_903(scene_p_982:Writer=changetype<Writer>(0),scene_C_983:Array<f64>=changetype<Array<f64>>(0),scene_t_984:f64=NaN,scene_seed_985:f64=NaN,scene_back_986:bool=false):void{{let scene_j_988:f64=0.0;for(;(scene_j_988 < f64(16.0));scene_j_988++){let scene_R_990:Rng=rng(scene_seed_985,scene_j_988);let scene_y0_992:f64=-(scene_R_990.range(4.0,(f64(scene_TOP_913) - f64(4.0))));let scene_r_994:f64=(f64(scene_ringR_915(scene_y0_992)) * f64(scene_R_990.range(1.0,1.25)));let scene_K_996:f64=scene_R_990.int(2.0,3.0);let scene_span_998:f64=scene_R_990.range(1.1,2.4);
let scene_head_1000:f64=(f64(scene_R_990.range(0.0,TAU)) + f64((f64(((f64((f64(TAU) * f64(scene_K_996))) * f64(scene_t_984)))) / f64(2.4))));let scene_rise_1002:f64=scene_R_990.range(-(0.18),0.18);
{let scene_s_1004:f64=0.0;for(;(scene_s_1004 <= f64(scene_span_998));(scene_s_1004 += (f64(0.45) / f64(scene_r_994)))){let scene_th_1006:f64=(f64(scene_head_1000) - f64(scene_s_1004));let scene_sn_1008:f64=sin(scene_th_1006);
if(((scene_sn_1008 > f64(0.0)) == scene_back_986))continue;
let scene_k_1010:f64=(f64(scene_s_1004) / f64(scene_span_998));let scene_x_1012:f64=(f64(cos(scene_th_1006)) * f64(scene_r_994));let scene_y_1014:f64=(f64((f64(scene_y0_992) + f64((f64((f64(scene_sn_1008) * f64(scene_r_994))) * f64(scene_SY_911))))) + f64((f64((f64(((f64(scene_th_1006) - f64(scene_head_1000)))) * f64(scene_rise_1002))) * f64(4.0))));
let scene_c_1016:f64=(scene_back_986?(((scene_k_1010 < f64(0.3))?$get4311(scene_C_983,3.0):$get4312(scene_C_983,2.0))):(($logical4313=(scene_k_1010 < f64(0.06)),$logical4313?(scene_R_990.next() < f64(2.0)):false)?WHITE:((scene_k_1010 < f64(0.15))?$get4314(scene_C_983,5.0):((scene_k_1010 < f64(0.4))?$get4315(scene_C_983,4.0):$get4316(scene_C_983,3.0)))));
if((scene_k_1010 < f64(0.45)))scene_p_982.dot(scene_x_1012,scene_y_1014,scene_c_1016);else scene_p_982.blend(scene_x_1012,scene_y_1014,scene_c_1016,(f64(1.6) * f64(((f64(1.0) - f64(scene_k_1010))))));}}
if(($logical4317=!(scene_back_986),$logical4317?(sin(scene_head_1000) > f64(0.0)):false))scene_p_982.glow((f64(cos(scene_head_1000)) * f64(scene_r_994)),(f64(scene_y0_992) + f64((f64((f64(sin(scene_head_1000)) * f64(scene_r_994))) * f64(scene_SY_911)))),5.0,$get4318(scene_C_983,4.0),0.25);}}}
function scene_swirl_905($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_L_1027:Array<f64>=changetype<Array<f64>>(0),scene_t_1028:f64=NaN,scene_seed_1029:f64=NaN,$arg5:bool=false):void{scene_p_1025=$arg0;scene_C_1026=$arg1;scene_back_1030=$arg5;$cycle4319(scene_t_1028,2.4,14.0,scene_seed_1029,scene_fn1034,scene_fn1041);
{let scene_j_1060:f64=0.0;for(;(scene_j_1060 < f64(6.0));scene_j_1060++){let scene_R_1062:Rng=rng((f64(scene_seed_1029) + f64(9.0)),scene_j_1060);let scene_rr_1064:f64=scene_R_1062.range(12.0,24.0);let scene_th0_1066:f64=(f64(scene_R_1062.range(0.0,TAU)) + f64((f64(((f64((f64(TAU) * f64(3.0))) * f64(scene_t_1028)))) / f64(2.4))));let scene_span_1068:f64=scene_R_1062.range(0.5,1.0);
{let scene_s_1070:f64=0.0;for(;(scene_s_1070 < f64(scene_span_1068));(scene_s_1070 += (f64(0.6) / f64(scene_rr_1064)))){let scene_th_1072:f64=(f64(scene_th0_1066) - f64(scene_s_1070));
if(((sin(scene_th_1072) > f64(0.0)) == scene_back_1030))continue;
scene_p_1025.dot((f64(cos(scene_th_1072)) * f64(scene_rr_1064)),(f64(0.5) + f64((f64((f64(scene_rr_1064) * f64(0.2))) * f64(sin(scene_th_1072))))),((scene_s_1070 < f64((f64(scene_span_1068) * f64(0.4))))?$get4320(scene_C_1026,3.0):$get4321(scene_C_1026,2.0)),(f64(1.0) - f64((f64(scene_s_1070) / f64(scene_span_1068)))));}}}}}
function scene_fn1034(scene_g_1035:Rng=changetype<Rng>(0)):f64{return scene_g_1035.range(0.6,1.1);
return NaN;}
function scene_fn1041(scene_age_1042:f64=NaN,scene_life_1043:f64=NaN,scene_R_1044:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_k_1046:f64=(f64(scene_age_1042) / f64(scene_life_1043));let scene_th_1048:f64=(f64(scene_R_1044.range(0.0,TAU)) + f64((f64(scene_R_1044.range(6.0,9.0)) * f64(scene_age_1042))));let scene_sn_1050:f64=sin(scene_th_1048);
if(((scene_sn_1050 > f64(0.0)) == scene_back_1030))return;
let scene_rr_1052:f64=(f64(scene_R_1044.range(10.0,22.0)) + f64((f64(scene_k_1046) * f64(8.0))));let scene_x_1054:f64=(f64(cos(scene_th_1048)) * f64(scene_rr_1052));let scene_y_1056:f64=(f64((f64(-(1.0)) - f64((f64(scene_k_1046) * f64(scene_R_1044.range(2.0,8.0)))))) + f64((f64((f64(scene_sn_1050) * f64(scene_rr_1052))) * f64(0.25))));let scene_s_1058:f64=(f64(scene_R_1044.range(2.0,3.5)) * f64(((f64(0.6) + f64(scene_k_1046)))));
scene_p_1025.disc(scene_x_1054,scene_y_1056,scene_s_1058,(scene_back_1030?$get4322(scene_C_1026,2.0):$get4323(scene_C_1026,3.0)),(f64((f64(((f64(1.0) - f64(scene_k_1046)))) * f64(Math.min(1.0,(f64(scene_k_1046) * f64(6.0)))))) * f64(0.3)));}
function scene_drawBack_907(scene_p_1078:Writer=changetype<Writer>(0),scene_t_1079:f64=NaN,scene_o_1080:Record1097=changetype<Record1097>(0)):void{let scene_C_1082:Array<f64>=fit(scene_o_1080.v_palette,6.0);let scene_L_1084:Array<f64>=fit(scene_o_1080.v_leaves,12.0);
scene_p_1078.glow(0.0,-(30.0),46.0,$get4324(scene_C_1082,4.0),0.12);
scene_p_1078.glow(0.0,-(2.0),26.0,$get4325(scene_L_1084,2.0),0.12);
scene_swirl_905(scene_p_1078,scene_C_1082,scene_L_1084,scene_t_1079,(f64((f64(scene_o_1080.v_seed) * f64(3.0))) + f64(1.0)),true);
scene_wind_903(scene_p_1078,scene_C_1082,scene_t_1079,(f64((f64(scene_o_1080.v_seed) * f64(5.0))) + f64(2.0)),true);
scene_leaves_901(scene_p_1078,scene_L_1084,scene_t_1079,(f64((f64(scene_o_1080.v_seed) * f64(7.0))) + f64(3.0)),true);}
function scene_draw_909(scene_p_1090:Writer=changetype<Writer>(0),scene_t_1091:f64=NaN,scene_o_1092:Record1097=changetype<Record1097>(0)):void{let scene_C_1094:Array<f64>=fit(scene_o_1092.v_palette,6.0);let scene_L_1096:Array<f64>=fit(scene_o_1092.v_leaves,12.0);
scene_swirl_905(scene_p_1090,scene_C_1094,scene_L_1096,scene_t_1091,(f64((f64(scene_o_1092.v_seed) * f64(3.0))) + f64(1.0)),false);
scene_wind_903(scene_p_1090,scene_C_1094,scene_t_1091,(f64((f64(scene_o_1092.v_seed) * f64(5.0))) + f64(2.0)),false);
scene_leaves_901(scene_p_1090,scene_L_1096,scene_t_1091,(f64((f64(scene_o_1092.v_seed) * f64(7.0))) + f64(3.0)),false);}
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
let support_PF_615:Record1665=$object4326(1.0,2.0,4.0);
let support_B_617:Record1677=$object4327(0.0,1.0,2.0);
let scene_SY_911:f64=0.3;let scene_TOP_913:f64=64.0;
let scene_ringR_915:((a0:f64)=>f64)=scene_fn919;
function $array4241(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4242():Record473{const r=new Record473();return r;}
function $get4244(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4245(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4247(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4251(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4252(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4253():Record514{const r=new Record514();return r;}
function $get4255(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4257(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4259(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4262(a0:f64):Record1588{const r=new Record1588();r.v_length=a0;return r;}
function $from4264(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4266(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4267(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4268(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4270(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4271(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4272(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4273(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4274(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4275():Record2508{const r=new Record2508();return r;}
function $array4276(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4283(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4285(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4291(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4295(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4296(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4297(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4298(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4300(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4301(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4302(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4303(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4304(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4305(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4306(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4307(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4308(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4310(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4311(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4312(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4314(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4315(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4316(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4318(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle4319(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get4320(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4322(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4324(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4325(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4326(a0:f64,a1:f64,a2:f64):Record1665{const r=new Record1665();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4327(a0:f64,a1:f64,a2:f64):Record1677{const r=new Record1677();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4329(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1722|null,a12:f64,a13:f64):Record1722|null{const r=new Record1722();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4331(a:Array<Record1722|null>,i:f64):Record1722|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1722>(0);}
function $array4338(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4340(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4341(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4342(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4343(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4344(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4345():Record1687{const r=new Record1687();return r;}

export function drawNative(time:f64):void{const o=new Record1097();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21])))];o.v_leaves=[f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31]))),f64(i32(u32(PARAM[32]))),f64(i32(u32(PARAM[33])))];o.v_seed=PARAM[1];scene_drawBack_907(canvas,time%2.4,o);scene_draw_909(canvas,time%2.4,o);}
