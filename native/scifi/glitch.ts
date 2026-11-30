// Native port of scifi/glitch; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1512{v_length:f64=NaN;}
class Record2432{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1024{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record1646|null>=changetype<Array<Record1646|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1611=$object4399()){(this.v_list = []);
(this.v_ground = ($nullish4400=support_opts_625.v_ground,($nullish4400==null?(support_fn628):$nullish4400)));}
add(support_b_635:Record1646|null=changetype<Record1646>(0)):void{let support_life_637:f64=($nullish4382=support_b_635!.v_life,(isNaN($nullish4382)?1.0:$nullish4382));
this.v_list.push($object4383(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1646|null=$get4385(this.v_list,support_i_649);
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
if(($logical4387=($logical4386=(support_b_651!.v_g <= f64(0.0)),$logical4386?true:(support_b_651!.v_y < f64(support_floor_653))),$logical4387?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical4388=(support_b_651!.v_bounce > f64(0.0)),$logical4388?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items4389=this.v_list;for(let $i4390:i32=0;$i4390<$items4389.length;$i4390++){let support_b_663:Record1646|null=$items4389[$i4390];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array4392(((($nullish4393=support_b_663!.v_ramp,($nullish4393==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4393))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get4394(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get4395(support_R_673,(f64(support_n_675) - f64(1.0))):$get4396(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get4397(support_R_673,(f64(support_n_675) - f64(3.0))):$get4398(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1589{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1601{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1646{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1611{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4276:bool=false;
let $logical4285:f64=NaN;
let $logical4286:f64=NaN;
let $logical4305:bool=false;
let $nullish4313:f64=NaN;
let $nullish4314:f64=NaN;
let $logical4315:bool=false;
let $logical4316:bool=false;
let $logical4317:bool=false;
let $logical4318:bool=false;
let $logical4320:bool=false;
let $logical4322:bool=false;
let $logical4323:bool=false;
let $logical4329:bool=false;
let $logical4331:Array<f64>|null=changetype<Array<f64>>(0);
let $logical4332:Array<f64>|null=changetype<Array<f64>>(0);
let $logical4333:Array<f64>|null=changetype<Array<f64>>(0);
let $logical4336:bool=false;
let $logical4339:Array<f64>|null=changetype<Array<f64>>(0);
let $logical4345:Array<f64>|null=changetype<Array<f64>>(0);
let $logical4346:bool=false;
let $logical4353:bool=false;
let $logical4356:f64=NaN;
let $logical4365:bool=false;
let $logical4366:bool=false;
let $logical4367:bool=false;
let $logical4373:bool=false;
let $logical4377:bool=false;
let $nullish4382:f64=NaN;
let $logical4386:bool=false;
let $logical4387:bool=false;
let $logical4388:bool=false;
let $nullish4391:Array<f64>=changetype<Array<f64>>(0);
let $nullish4393:Array<f64>=changetype<Array<f64>>(0);
let $nullish4400:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_my_936:f64=NaN;
let scene_tears_887:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);
let scene_f_862:f64=NaN;
let scene_S_856:f64=NaN;
let scene_A_854:MaskActor=changetype<MaskActor>(0);
let scene_p_848:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical4276=(numbers_t_415 <= f64(numbers_t0_416)),$logical4276?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4277((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object4278()):Array<Array<f64>|null>{const $bind4279:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind4279.v_jag)?0.22:$bind4279.v_jag);let shape_depth_485:f64=(isNaN($bind4279.v_depth)?5.0:$bind4279.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get4280(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind4282:Array<f64>|null=$get4281(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind4282![0];let shape_ay_498:f64=$bind4282![1];const $bind4284:Array<f64>|null=$get4283(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind4284![0];let shape_by_503:f64=$bind4284![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push4288(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical4285=shape_L_509,truth($logical4285)?$logical4285:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical4286=shape_L_509,truth($logical4286)?$logical4286:1.0)))))) * f64(shape_off_511))))],$get4287(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object4289()):Array<Array<Array<f64>|null>>{const $bind4290:Record514=$arg2;let shape_count_521:f64=(isNaN($bind4290.v_count)?3.0:$bind4290.v_count);let shape_len_523:f64=(isNaN($bind4290.v_len)?20.0:$bind4290.v_len);let shape_jag_525:f64=(isNaN($bind4290.v_jag)?0.3:$bind4290.v_jag);let shape_spread_527:f64=(isNaN($bind4290.v_spread)?0.9:$bind4290.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind4292:Array<f64>|null=$get4291(shape_path_519,shape_i_533);let shape_x_536:f64=$bind4292![0];let shape_y_538:f64=$bind4292![1];const $bind4294:Array<f64>|null=$get4293(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind4294![0];let shape_py_543:f64=$bind4294![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object4295(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from4300(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array4302((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get4303(support_R_707,(f64(support_n_709) - f64(2.0))):$get4304(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical4305=(support_r_739 <= f64(0.0)),$logical4305?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array4306((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get4307(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get4308(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get4309(support_R_750,(f64(support_n_752) - f64(3.0))):$get4310(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2432=$object4311()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array4312((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish4313=support_opts_786.v_a,(isNaN($nullish4313)?1.0:$nullish4313));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish4314=support_opts_786.v_glint,(isNaN($nullish4314)?-(1.0):$nullish4314));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical4318=($logical4316=($logical4315=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical4315?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical4316?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical4318?true:(($logical4317=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical4317?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get4319(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical4320=(support_glint_805 >= f64(0.0)),$logical4320?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get4321(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical4323=($logical4322=(support_u_816 >= f64(0.0)),$logical4322?(support_u_816 <= f64(1.0)):false),$logical4323?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function scene_draw_836($arg0:Writer=changetype<Writer>(0),scene_t_849:f64=NaN,scene_o_850:Record1024=changetype<Record1024>(0)):void{scene_p_848=$arg0;let scene_C_852:Array<f64>=fit(scene_o_850.v_palette,7.0);scene_A_854=scene_o_850.v_actor;scene_S_856=scene_o_850.v_seed;let scene_RED_858:f64=$get4324(scene_C_852,2.0);let scene_CYAN_860:f64=$get4325(scene_C_852,4.0);scene_f_862=(f64(Math.floor((f64((f64(scene_t_849) * f64(scene_FPS_838))) + f64(0.000001)))) % f64(scene_NF_840));
let scene_burst_864:Array<f64>|null=$array4326((scene_BURSTS_842)!,scene_fn868);let scene_k_874:f64=((scene_burst_864!=null)?$get4327(scene_burst_864,2.0):0.0);let scene_r_876:((a0:f64,a1:f64)=>f64)=scene_fn881;
let scene_split_885:f64=((scene_burst_864!=null)?(f64(round((f64(1.0) + f64((f64((f64(scene_r_876(1.0,NaN)) * f64(3.0))) * f64(scene_k_874)))))) * f64((((scene_r_876(2.0,NaN) < f64(0.5))?-(1.0):1.0)))):0.0);
scene_tears_887=[];
if((scene_burst_864!=null)){let scene_i_889:f64=0.0;for(;(scene_i_889 < f64((f64(1.0) + f64(Math.floor((f64((f64(scene_r_876(3.0,NaN)) * f64(4.0))) * f64(scene_k_874)))))));scene_i_889++)scene_tears_887.push([(f64(scene_A_854.y) + f64(Math.floor((f64(scene_r_876(4.0,scene_i_889)) * f64(scene_A_854.h))))),(f64(1.0) + f64(Math.floor((f64(scene_r_876(5.0,scene_i_889)) * f64(5.0))))),round((f64((f64(((f64(scene_r_876(6.0,scene_i_889)) - f64(0.5)))) * f64(16.0))) * f64(scene_k_874))),scene_r_876(7.0,scene_i_889)]);}
if(($logical4329=!((scene_burst_864!=null)),$logical4329?(scene_r_876(8.0,NaN) < f64(0.07)):false))scene_tears_887.push([(f64(scene_A_854.y) + f64(Math.floor((f64(scene_r_876(9.0,NaN)) * f64(scene_A_854.h))))),1.0,((scene_r_876(10.0,NaN) < f64(0.5))?-(2.0):2.0),1.0]);
let scene_interlace_891:bool=($logical4331=scene_burst_864,(changetype<usize>($logical4331)!=0)?(scene_r_876(11.0,NaN) < f64(0.3)):false);let scene_roll_893:f64=(($logical4332=scene_burst_864,(changetype<usize>($logical4332)!=0)?(scene_r_876(12.0,NaN) < f64(0.15)):false)?(f64(-(2.0)) - f64(Math.floor((f64(scene_r_876(13.0,NaN)) * f64(2.0))))):0.0);let scene_poster_895:bool=($logical4333=scene_burst_864,(changetype<usize>($logical4333)!=0)?(scene_r_876(14.0,NaN) < f64((f64(0.15) * f64(scene_k_874)))):false);
let scene_tearAt_897:((a0:f64)=>Array<f64>|null)=scene_fn901;
let scene_bar_913:f64=(f64((f64(scene_A_854.y) + f64((f64(((f64((f64(((f64(scene_t_849) / f64(2.4)))) * f64(2.0))) * f64(((f64(scene_A_854.h) + f64(12.0))))))) % f64(((f64(scene_A_854.h) + f64(12.0)))))))) - f64(6.0));
let scene_px_915:((a0:f64,a1:f64,a2:f64)=>void)=scene_fn921;
if(truth(scene_split_885)){let scene_my_926:f64=0.0;for(;(scene_my_926 < f64(scene_A_854.h));scene_my_926++){let scene_mx_928:f64=0.0;for(;(scene_mx_928 < f64(scene_A_854.w));scene_mx_928++){if(!(truth($get4334(scene_A_854.mask.data,(f64((f64(scene_my_926) * f64(scene_A_854.w))) + f64(scene_mx_928))))))continue;
let scene_y_930:f64=(f64((f64(scene_A_854.y) + f64(scene_my_926))) + f64(scene_roll_893));let scene_tr_932:Array<f64>|null=scene_tearAt_897((f64(scene_A_854.y) + f64(scene_my_926)));let scene_dx_934:f64=((scene_tr_932!=null)?$get4335(scene_tr_932,0.0):0.0);
scene_px_915((f64((f64((f64(scene_A_854.x) + f64(scene_mx_928))) + f64(scene_dx_934))) - f64(scene_split_885)),scene_y_930,scene_RED_858);
scene_px_915((f64((f64((f64(scene_A_854.x) + f64(scene_mx_928))) + f64(scene_dx_934))) + f64(scene_split_885)),scene_y_930,scene_CYAN_860);}}}
{scene_my_936=0.0;for(;(scene_my_936 < f64(scene_A_854.h));scene_my_936++){let scene_ry_938:f64=(f64(scene_A_854.y) + f64(scene_my_936));let scene_y_940:f64=(f64(scene_ry_938) + f64(scene_roll_893));
if(truth(($logical4336=scene_interlace_891,$logical4336?(f64(i32(i64(scene_my_936))&i32(i64(1.0)))):0.0)))continue;
let scene_tr_942:Array<f64>|null=scene_tearAt_897(scene_ry_938);let scene_dx_944:f64=((scene_tr_942!=null)?$get4337(scene_tr_942,0.0):0.0);let scene_tint_946:f64=(($logical4339=scene_tr_942,(changetype<usize>($logical4339)!=0)?($get4338(scene_tr_942,1.0) < f64(0.35)):false)?((($get4340(scene_tr_942,1.0) < f64(0.18))?scene_RED_858:scene_CYAN_860)):0.0);let scene_near_948:f64=Math.abs((f64(scene_ry_938) - f64(scene_bar_913)));
{let scene_mx_950:f64=0.0;for(;(scene_mx_950 < f64(scene_A_854.w));scene_mx_950++){let scene_c_952:f64=$get4341(scene_A_854.pixels,(f64((f64(scene_my_936) * f64(scene_A_854.w))) + f64(scene_mx_950)));
if(!(truth(scene_c_952)))continue;
let scene_col_954:f64=scene_c_952;
if(scene_poster_895)(scene_col_954 = ((luma(scene_c_952) > f64(0.32))?$get4342(scene_C_852,5.0):$get4343(scene_C_852,1.0)));else if(truth(scene_tint_946))(scene_col_954 = mix(scene_c_952,scene_tint_946,0.6));else if((scene_near_948 < f64(1.0)))(scene_col_954 = mix(scene_c_952,$get4344(scene_C_852,5.0),0.35));
scene_px_915((f64((f64(scene_A_854.x) + f64(scene_mx_950))) + f64(scene_dx_944)),scene_y_940,scene_col_954);}}
if(($logical4346=($logical4345=scene_tr_942,(changetype<usize>($logical4345)!=0)?(Math.abs(scene_dx_944) > f64(2.0)):false),$logical4346?(rand(scene_S_856,scene_f_862,scene_ry_938) < f64(0.6)):false)){let scene_right_956:bool=(scene_dx_944 > f64(0.0));let scene_mx_958:f64=(scene_right_956?(f64((f64(scene_A_854.w) - f64(1.0))) - f64($array4348(($spread4349(new Array<f64>(i32(scene_A_854.w))))!,scene_fn963))):$array4351(($spread4352(new Array<f64>(i32(scene_A_854.w))))!,scene_fn970));
if(($logical4353=(scene_mx_958 >= f64(0.0)),$logical4353?(scene_mx_958 < f64(scene_A_854.w)):false)){let scene_c_974:f64=$get4354(scene_A_854.pixels,(f64((f64(scene_my_936) * f64(scene_A_854.w))) + f64(scene_mx_958)));let scene_L_976:f64=(f64(4.0) + f64(Math.floor((f64(rand(scene_S_856,scene_f_862,scene_ry_938,1.0)) * f64(10.0)))));
{let scene_i_978:f64=1.0;for(;(scene_i_978 <= f64(scene_L_976));scene_i_978++)scene_p_848.dot((f64((f64((f64(scene_A_854.x) + f64(scene_mx_958))) + f64(scene_dx_944))) + f64(((scene_right_956?scene_i_978:-(scene_i_978))))),scene_y_940,scene_c_974,(f64(1.0) - f64((f64(scene_i_978) / f64(((f64(scene_L_976) + f64(1.0))))))));}}}}}
if(truth(scene_roll_893)){let scene_my_980:f64=0.0;for(;(scene_my_980 < f64(-(scene_roll_893)));scene_my_980++){let scene_mx_982:f64=0.0;for(;(scene_mx_982 < f64(scene_A_854.w));scene_mx_982++){let scene_c_984:f64=$get4355(scene_A_854.pixels,(f64((f64(scene_my_980) * f64(scene_A_854.w))) + f64(scene_mx_982)));
if(truth(($logical4356=scene_c_984,truth($logical4356)?(f64(i32(i64(((f64(scene_mx_982) + f64(scene_my_980)))))&i32(i64(1.0)))):$logical4356)))scene_px_915((f64(scene_A_854.x) + f64(scene_mx_982)),(f64((f64((f64(scene_A_854.y) + f64(scene_A_854.h))) + f64(scene_roll_893))) + f64(scene_my_980)),mix(scene_c_984,$get4357(scene_C_852,1.0),0.5));}}}
if((scene_burst_864!=null)){let scene_i_986:f64=0.0;for(;(scene_i_986 < f64((f64(2.0) + f64(Math.floor((f64((f64(scene_r_876(20.0,NaN)) * f64(5.0))) * f64(scene_k_874)))))));scene_i_986++){let scene_w_988:f64=(f64(2.0) + f64(Math.floor((f64(scene_r_876(21.0,scene_i_986)) * f64(9.0)))));let scene_h_990:f64=(f64(1.0) + f64(Math.floor((f64(scene_r_876(22.0,scene_i_986)) * f64(3.0)))));let scene_x_992:f64=(f64((f64(scene_A_854.x) - f64(6.0))) + f64(Math.floor((f64(scene_r_876(23.0,scene_i_986)) * f64(((f64(scene_A_854.w) + f64(12.0))))))));let scene_y_994:f64=(f64(scene_A_854.y) + f64(Math.floor((f64(scene_r_876(24.0,scene_i_986)) * f64(scene_A_854.h)))));
let scene_c_996:f64=$get4358([WHITE,scene_RED_858,scene_CYAN_860,$get4359(scene_C_852,5.0),$get4360(scene_C_852,3.0)],Math.floor((f64(scene_r_876(25.0,scene_i_986)) * f64(5.0))));
if((scene_r_876(26.0,scene_i_986) < f64(0.4))){let scene_yy_998:f64=0.0;for(;(scene_yy_998 < f64(scene_h_990));scene_yy_998++){let scene_xx_1000:f64=0.0;for(;(scene_xx_1000 < f64(scene_w_988));scene_xx_1000++)scene_p_848.px((f64(scene_x_992) + f64(scene_xx_1000)),(f64(scene_y_994) + f64(scene_yy_998)),(truth(f64(i32(i64(((f64(scene_xx_1000) + f64(scene_yy_998)))))&i32(i64(1.0))))?scene_c_996:$get4361(scene_C_852,0.0)));}}else scene_p_848.rect(scene_x_992,scene_y_994,scene_w_988,scene_h_990,scene_c_996);}}
{const $items4362=scene_BURSTS_842;for(let $i4363:i32=0;$i4363<$items4362.length;$i4363++){const $bind4364:Array<f64>|null=$items4362[$i4363];let scene_a_1003:f64=$bind4364![0];let scene_b_1005:f64=$bind4364![1];let scene_kk_1007:f64=$bind4364![2];{let scene_age_1009:f64=(f64(((f64((f64(scene_f_862) - f64(scene_a_1003))) + f64(scene_NF_840)))) % f64(scene_NF_840));
if((scene_age_1009 > f64((f64((f64(scene_b_1005) - f64(scene_a_1003))) + f64(8.0)))))continue;
{let scene_i_1011:f64=0.0;for(;(scene_i_1011 < f64((f64(10.0) * f64(scene_kk_1007))));scene_i_1011++){let scene_life_1013:f64=(f64(4.0) + f64(Math.floor((f64(rand(scene_S_856,scene_a_1003,scene_i_1011)) * f64(6.0)))));let scene_at_1015:f64=Math.floor((f64(rand(scene_S_856,scene_a_1003,scene_i_1011,1.0)) * f64(((f64((f64(scene_b_1005) - f64(scene_a_1003))) + f64(1.0))))));let scene_q_1017:f64=(f64(scene_age_1009) - f64(scene_at_1015));
if(truth(($logical4367=($logical4365=(scene_q_1017 < f64(0.0)),$logical4365?true:(scene_q_1017 > f64(scene_life_1013))),$logical4367?1.0:(($logical4366=(scene_q_1017 > f64((f64(scene_life_1013) / f64(2.0)))),$logical4366?(f64(i32(i64(scene_q_1017))&i32(i64(1.0)))):0.0)))))continue;
let scene_x0_1019:f64=(f64(scene_A_854.x) + f64((f64(rand(scene_S_856,scene_a_1003,scene_i_1011,2.0)) * f64(scene_A_854.w))));let scene_y0_1021:f64=(f64(scene_A_854.y) + f64((f64(rand(scene_S_856,scene_a_1003,scene_i_1011,3.0)) * f64(scene_A_854.h))));let scene_side_1023:f64=((rand(scene_S_856,scene_a_1003,scene_i_1011,4.0) < f64(0.5))?-(1.0):1.0);
scene_p_848.px((f64(scene_x0_1019) + f64((f64((f64(scene_side_1023) * f64(scene_q_1017))) * f64(((f64(1.0) + f64((f64(rand(scene_S_856,scene_a_1003,scene_i_1011,5.0)) * f64(2.0))))))))),(f64(scene_y0_1021) - f64((f64(scene_q_1017) * f64(0.5)))),$get4368([WHITE,scene_RED_858,scene_CYAN_860],(f64(scene_i_1011) % f64(3.0))));}}}}}
if((scene_burst_864!=null)){if((scene_f_862 == $get4369(scene_burst_864,0.0)))scene_p_848.glow((f64(scene_A_854.x) + f64((f64(scene_A_854.w) / f64(2.0)))),(f64(scene_A_854.y) + f64((f64(scene_A_854.h) / f64(2.0)))),26.0,$get4370(scene_C_852,5.0),0.4);
scene_p_848.glow((f64((f64(scene_A_854.x) + f64((f64(scene_A_854.w) / f64(2.0))))) - f64((f64(scene_split_885) * f64(4.0)))),(f64(scene_A_854.y) + f64((f64(scene_A_854.h) / f64(2.0)))),18.0,scene_RED_858,(f64(0.18) * f64(scene_k_874)));
scene_p_848.glow((f64((f64(scene_A_854.x) + f64((f64(scene_A_854.w) / f64(2.0))))) + f64((f64(scene_split_885) * f64(4.0)))),(f64(scene_A_854.y) + f64((f64(scene_A_854.h) / f64(2.0)))),18.0,scene_CYAN_860,(f64(0.18) * f64(scene_k_874)));}
if((Math.abs((f64(scene_bar_913) - f64(((f64(scene_A_854.y) + f64((f64(scene_A_854.h) / f64(2.0)))))))) < f64((f64((f64(scene_A_854.h) / f64(2.0))) + f64(3.0)))))scene_p_848.glowLine((f64(scene_A_854.x) - f64(2.0)),scene_bar_913,(f64((f64(scene_A_854.x) + f64(scene_A_854.w))) + f64(2.0)),scene_bar_913,4.0,$get4371(scene_C_852,4.0),0.12);}
function scene_fn868($arg0:Array<f64>|null=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):bool{const $bind4372:Array<f64>|null=$arg0;let scene_a_870:f64=$bind4372![0];let scene_b_872:f64=$bind4372![1];return ($logical4373=(scene_f_862 >= f64(scene_a_870)),$logical4373?(scene_f_862 <= f64(scene_b_872)):false);
return false;}
function scene_fn881(scene_n_882:f64=NaN,scene_i_883:f64=NaN):f64{return rand(scene_S_856,scene_f_862,scene_n_882,scene_i_883);
return NaN;}
function scene_fn901(scene_y_902:f64=NaN):Array<f64>|null{{const $items4374=scene_tears_887;for(let $i4375:i32=0;$i4375<$items4374.length;$i4375++){const $bind4376:Array<f64>=$items4374[$i4375];let scene_y0_905:f64=$bind4376[0];let scene_h_907:f64=$bind4376[1];let scene_dx_909:f64=$bind4376[2];let scene_tint_911:f64=$bind4376[3];if(($logical4377=(scene_y_902 >= f64(scene_y0_905)),$logical4377?(scene_y_902 < f64((f64(scene_y0_905) + f64(scene_h_907)))):false))return [scene_dx_909,scene_tint_911];}}
return null;
return changetype<Array<f64>>(0);}
function scene_fn921(scene_x_922:f64=NaN,scene_y_923:f64=NaN,scene_c_924:f64=NaN):void{return scene_p_848.px(scene_x_922,scene_y_923,scene_c_924);}
function scene_fn963(scene___964:f64=NaN,scene_i_965:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return $get4378(scene_A_854.mask.data,(f64((f64((f64((f64(scene_my_936) * f64(scene_A_854.w))) + f64(scene_A_854.w))) - f64(1.0))) - f64(scene_i_965)));
return NaN;}
function scene_fn970(scene___971:f64=NaN,scene_i_972:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):f64{return $get4379(scene_A_854.mask.data,(f64((f64(scene_my_936) * f64(scene_A_854.w))) + f64(scene_i_972)));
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
let support_PF_615:Record1589=$object4380(1.0,2.0,4.0);
let support_B_617:Record1601=$object4381(0.0,1.0,2.0);
let scene_FPS_838:f64=30.0;let scene_NF_840:f64=round((f64(2.4) * f64(scene_FPS_838)));
let scene_BURSTS_842:Array<Array<f64>|null>=[[9.0,16.0,0.8],[33.0,37.0,0.5],[51.0,62.0,1.0]];
function $array4277(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4278():Record473{const r=new Record473();return r;}
function $get4280(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4281(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4283(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4287(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push4288(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4289():Record514{const r=new Record514();return r;}
function $get4291(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get4293(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object4295(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4298(a0:f64):Record1512{const r=new Record1512();r.v_length=a0;return r;}
function $from4300(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4302(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4303(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4304(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4306(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4307(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4308(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4309(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4310(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4311():Record2432{const r=new Record2432();return r;}
function $array4312(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4319(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4324(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4325(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4326(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>bool)):Array<f64>|null{for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))return a[i];return changetype<Array<f64>>(0);}
function $get4327(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4334(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4335(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4337(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4338(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4340(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4341(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4342(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4343(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4344(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $spread4347(a0:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $array4348(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):f64{for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))return f64(i);return -1.0;}
function $spread4349(a0:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $spread4350(a0:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $array4351(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>f64)):f64{for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))return f64(i);return -1.0;}
function $spread4352(a0:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $get4354(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4355(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4357(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4358(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4359(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4360(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4361(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4369(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4378(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4379(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4380(a0:f64,a1:f64,a2:f64):Record1589{const r=new Record1589();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4381(a0:f64,a1:f64,a2:f64):Record1601{const r=new Record1601();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4383(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1646|null,a12:f64,a13:f64):Record1646|null{const r=new Record1646();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4385(a:Array<Record1646|null>,i:f64):Record1646|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1646>(0);}
function $array4392(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4395(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4396(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4397(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4398(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4399():Record1611{const r=new Record1611();return r;}

export function drawNative(time:f64):void{const o=new Record1024();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_seed=PARAM[1];scene_draw_836(canvas,time%2.4,o);}
