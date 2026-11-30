// Native port of scifi/warp-in; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1648{v_length:f64=NaN;}
class Record2568{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1158{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_width:f64=NaN;v_seed:f64=NaN;}
class Record3127{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3284{v_x:f64=NaN;v_y:f64=NaN;v_c:f64=NaN;v_edge:bool=false;has_v_edge:bool=false;v_ts:f64=NaN;v_j:f64=NaN;}
class Record4617{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record3348{v_t0:f64=NaN;}
class support_Class619{v_list:Array<Record1782|null>=changetype<Array<Record1782|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1747=$object6339()){(this.v_list = []);
(this.v_ground = ($nullish6340=support_opts_625.v_ground,($nullish6340==null?(support_fn628):$nullish6340)));}
add(support_b_635:Record1782|null=changetype<Record1782>(0)):void{let support_life_637:f64=($nullish6322=support_b_635!.v_life,(isNaN($nullish6322)?1.0:$nullish6322));
this.v_list.push($object6323(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1782|null=$get6325(this.v_list,support_i_649);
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
if(($logical6327=($logical6326=(support_b_651!.v_g <= f64(0.0)),$logical6326?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6327?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6328=(support_b_651!.v_bounce > f64(0.0)),$logical6328?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6329=this.v_list;for(let $i6330:i32=0;$i6330<$items6329.length;$i6330++){let support_b_663:Record1782|null=$items6329[$i6330];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6332(((($nullish6333=support_b_663!.v_ramp,($nullish6333==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6333))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6334(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6335(support_R_673,(f64(support_n_675) - f64(1.0))):$get6336(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6337(support_R_673,(f64(support_n_675) - f64(3.0))):$get6338(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record1725{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1737{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1782{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1747{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6133:bool=false;
let $logical6142:f64=NaN;
let $logical6143:f64=NaN;
let $logical6162:bool=false;
let $nullish6170:f64=NaN;
let $nullish6171:f64=NaN;
let $logical6172:bool=false;
let $logical6173:bool=false;
let $logical6174:bool=false;
let $logical6175:bool=false;
let $logical6177:bool=false;
let $logical6179:bool=false;
let $logical6180:bool=false;
let $logical6191:bool=false;
let $logical6192:bool=false;
let $logical6193:bool=false;
let $logical6197:f64=NaN;
let $nullish6199:Array<f64>|null=changetype<Array<f64>>(0);
let $logical6204:bool=false;
let $logical6205:bool=false;
let $logical6206:bool=false;
let $logical6208:bool=false;
let $logical6209:bool=false;
let $logical6214:f64=NaN;
let $logical6218:bool=false;
let $logical6228:bool=false;
let $logical6233:bool=false;
let $logical6243:bool=false;
let $logical6251:bool=false;
let $logical6255:bool=false;
let $logical6259:bool=false;
let $logical6262:bool=false;
let $logical6264:bool=false;
let $logical6268:bool=false;
let $logical6270:Array<f64>|null=changetype<Array<f64>>(0);
let $logical6272:bool=false;
let $logical6279:f64=NaN;
let $logical6283:bool=false;
let $logical6288:bool=false;
let $logical6294:bool=false;
let $logical6295:Array<f64>|null=changetype<Array<f64>>(0);
let $logical6302:bool=false;
let $logical6305:bool=false;
let $logical6314:bool=false;
let $logical6316:bool=false;
let $nullish6322:f64=NaN;
let $logical6326:bool=false;
let $logical6327:bool=false;
let $logical6328:bool=false;
let $nullish6331:Array<f64>=changetype<Array<f64>>(0);
let $nullish6333:Array<f64>=changetype<Array<f64>>(0);
let $nullish6340:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_near_1007:bool=false;
let scene_near_982:bool=false;
let scene_scanline_1059:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);
let scene_hero_1043:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);
let scene_floor_1001:((a0:Writer,a1:bool)=>void)=changetype<((a0:Writer,a1:bool)=>void)>(0);
let scene_ring_976:((a0:Writer,a1:bool)=>void)=changetype<((a0:Writer,a1:bool)=>void)>(0);
let scene_column_942:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);
let scene_lastRow_940:f64=NaN;
let scene_nextRing_938:f64=NaN;
let scene_snapped_936:bool=false;
let scene_slammed_934:bool=false;
let scene_t_932:f64=NaN;
let scene_rings_930:Array<Record3348>=changetype<Array<Record3348>>(0);
let scene_rows_905:Map<f64,Array<f64>|null>=changetype<Map<f64,Array<f64>|null>>(0);
let scene_body_903:Array<Record3284|null>=changetype<Array<Record3284|null>>(0);
let scene_lights_901:Lights=changetype<Lights>(0);
let scene_ps_896:Particles=changetype<Particles>(0);
let scene_A_894:MaskActor=changetype<MaskActor>(0);
let scene_R_892:Rng=changetype<Rng>(0);
let scene_W_890:f64=NaN;
let scene_C_888:Array<f64>=changetype<Array<f64>>(0);
let scene_o_886:Record1158=changetype<Record1158>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical6133=(numbers_t_415 <= f64(numbers_t0_416)),$logical6133?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6134((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object6135()):Array<Array<f64>|null>{const $bind6136:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind6136.v_jag)?0.22:$bind6136.v_jag);let shape_depth_485:f64=(isNaN($bind6136.v_depth)?5.0:$bind6136.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get6137(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind6139:Array<f64>|null=$get6138(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind6139![0];let shape_ay_498:f64=$bind6139![1];const $bind6141:Array<f64>|null=$get6140(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind6141![0];let shape_by_503:f64=$bind6141![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push6145(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical6142=shape_L_509,truth($logical6142)?$logical6142:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical6143=shape_L_509,truth($logical6143)?$logical6143:1.0)))))) * f64(shape_off_511))))],$get6144(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object6146()):Array<Array<Array<f64>|null>>{const $bind6147:Record514=$arg2;let shape_count_521:f64=(isNaN($bind6147.v_count)?3.0:$bind6147.v_count);let shape_len_523:f64=(isNaN($bind6147.v_len)?20.0:$bind6147.v_len);let shape_jag_525:f64=(isNaN($bind6147.v_jag)?0.3:$bind6147.v_jag);let shape_spread_527:f64=(isNaN($bind6147.v_spread)?0.9:$bind6147.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind6149:Array<f64>|null=$get6148(shape_path_519,shape_i_533);let shape_x_536:f64=$bind6149![0];let shape_y_538:f64=$bind6149![1];const $bind6151:Array<f64>|null=$get6150(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind6151![0];let shape_py_543:f64=$bind6151![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object6152(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from6157(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array6159((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get6160(support_R_707,(f64(support_n_709) - f64(2.0))):$get6161(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical6162=(support_r_739 <= f64(0.0)),$logical6162?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array6163((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get6164(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get6165(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get6166(support_R_750,(f64(support_n_752) - f64(3.0))):$get6167(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2568=$object6168()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array6169((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish6170=support_opts_786.v_a,(isNaN($nullish6170)?1.0:$nullish6170));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish6171=support_opts_786.v_glint,(isNaN($nullish6171)?-(1.0):$nullish6171));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical6175=($logical6173=($logical6172=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical6172?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical6173?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical6175?true:(($logical6174=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical6174?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get6176(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical6177=(support_glint_805 >= f64(0.0)),$logical6177?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get6178(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical6180=($logical6179=(support_u_816 >= f64(0.0)),$logical6179?(support_u_816 <= f64(1.0)):false),$logical6180?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function scene_fn863(scene_t_864:f64=NaN,scene_y0_865:f64=NaN):f64{return lerp((f64(scene_y0_865) - f64(2.0)),1.0,ease_inOutSine(clamp((f64(((f64(scene_t_864) - f64(scene_SCAN0_844)))) / f64(((f64(scene_SCAN1_846) - f64(scene_SCAN0_844))))))));
return NaN;}
function scene_fn872(scene_y_873:f64=NaN,scene_y0_874:f64=NaN):f64{return (f64(scene_SCAN0_844) + f64((f64(((f64(((f64(scene_SCAN1_846) - f64(scene_SCAN0_844)))) * f64(Math.acos((f64(1.0) - f64((f64(2.0) * f64(clamp((f64(((f64((f64(scene_y_873) + f64(0.5))) - f64(((f64(scene_y0_874) - f64(2.0))))))) / f64(((f64(3.0) - f64(scene_y0_874))))))))))))))) / f64(Math.PI))));
return NaN;}
function scene_widthAt_836(scene_t_880:f64=NaN,scene_W_881:f64=NaN):f64{if((scene_t_880 < f64(scene_SLAM_840)))return 0.0;
if((scene_t_880 < f64(scene_CLOSE_852)))return (f64(scene_W_881) * f64(((f64((f64(1.0) + f64((f64(0.45) * f64(exp((f64(-(((f64(scene_t_880) - f64(scene_SLAM_840))))) * f64(14.0)))))))) + f64((f64(0.03) * f64(sin((f64(scene_t_880) * f64(31.0))))))))));
return lerp(scene_W_881,0.7,ease_outCubic(clamp((f64(((f64(scene_t_880) - f64(scene_CLOSE_852)))) / f64(((f64(scene_SNAP_854) - f64(scene_CLOSE_852))))))));
return NaN;}
function scene_create_838($arg0:Record1158=changetype<Record1158>(0)):Record4617{scene_o_886=$arg0;scene_C_888=fit(scene_o_886.v_palette,8.0);scene_W_890=scene_o_886.v_width;scene_R_892=new Rng(scene_o_886.v_seed);scene_A_894=scene_o_886.v_actor;
scene_ps_896=new Particles(scene_R_892,scene_fn899,[WHITE,$get6186(scene_C_888,6.0),$get6187(scene_C_888,5.0),$get6188(scene_C_888,3.0)],$get6189(scene_C_888,5.0));scene_lights_901=new Lights();
scene_body_903=[];scene_rows_905=new Map<f64,Array<f64>|null>();
{let scene_my_907:f64=0.0;for(;(scene_my_907 < f64(scene_A_894.h));scene_my_907++){let scene_mx_909:f64=0.0;for(;(scene_mx_909 < f64(scene_A_894.w));scene_mx_909++){let scene_i_911:f64=(f64((f64(scene_my_907) * f64(scene_A_894.w))) + f64(scene_mx_909));
if(!(truth($get6190(scene_A_894.mask.data,scene_i_911))))continue;
let scene_on_913:((a0:f64,a1:f64)=>f64)=scene_fn918;
let scene_x_922:f64=(f64(scene_A_894.x) + f64(scene_mx_909));let scene_y_924:f64=(f64(scene_A_894.y) + f64(scene_my_907));let scene_edge_926:bool=($logical6193=($logical6192=($logical6191=!(truth(scene_on_913((f64(scene_mx_909) - f64(1.0)),scene_my_907))),$logical6191?true:!(truth(scene_on_913((f64(scene_mx_909) + f64(1.0)),scene_my_907)))),$logical6192?true:!(truth(scene_on_913(scene_mx_909,(f64(scene_my_907) - f64(1.0)))))),$logical6193?true:!(truth(scene_on_913(scene_mx_909,(f64(scene_my_907) + f64(1.0))))));
scene_body_903.push($object6194(scene_x_922,scene_y_924,($logical6197=$get6195(scene_A_894.pixels,scene_i_911),truth($logical6197)?$logical6197:$get6196(scene_C_888,2.0)),scene_edge_926,scene_scanT_867(scene_y_924,scene_A_894.y),rand(scene_o_886.v_seed,scene_mx_909,scene_my_907)));
let scene_r_928:Array<f64>|null=($nullish6199=(scene_rows_905.has(scene_y_924)?scene_rows_905.get(scene_y_924):changetype<Array<f64>>(0)),($nullish6199==null?[scene_x_922,scene_x_922]:$nullish6199));
scene_rows_905.set(scene_y_924,[Math.min($get6200(scene_r_928,0.0),scene_x_922),Math.max($get6201(scene_r_928,1.0),scene_x_922)]);}}}
scene_rings_930=[];
scene_t_932=0.0;scene_slammed_934=false;scene_snapped_936=false;scene_nextRing_938=(f64(scene_SLAM_840) + f64(0.08));scene_lastRow_940=(f64(scene_A_894.y) - f64(3.0));
scene_column_942=scene_fn945;
scene_ring_976=scene_fn980;
scene_floor_1001=scene_fn1005;
scene_hero_1043=scene_fn1046;
scene_scanline_1059=scene_fn1062;
return $object6203(scene_fn1079,scene_fn1138,scene_fn1156);
return changetype<Record4617>(0);}
function scene_fn899($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn918(scene_x_919:f64=NaN,scene_y_920:f64=NaN):f64{return ($logical6208=($logical6206=($logical6205=($logical6204=(scene_x_919 >= f64(0.0)),$logical6204?(scene_y_920 >= f64(0.0)):false),$logical6205?(scene_x_919 < f64(scene_A_894.w)):false),$logical6206?(scene_y_920 < f64(scene_A_894.h)):false),$logical6208?$get6207(scene_A_894.mask.data,(f64((f64(scene_y_920) * f64(scene_A_894.w))) + f64(scene_x_919))):0.0);
return NaN;}
function scene_fn945(scene_p_946:Writer=changetype<Writer>(0)):void{let scene_w_948:f64=scene_widthAt_836(scene_t_932,scene_W_890);
if(($logical6209=(scene_w_948 <= f64(0.05)),$logical6209?true:(scene_t_932 > f64((f64(scene_SNAP_854) + f64(0.14))))))return;
let scene_bottom_950:f64=(((f64(scene_t_932) - f64(scene_SLAM_840)) < f64(0.06))?lerp(scene_TOP_856,0.0,ease_inCubic((f64((f64(clamp((f64(((f64(scene_t_932) - f64(scene_SLAM_840)))) / f64(0.06)))) * f64(0.5))) + f64(0.5)))):((scene_t_932 > f64(scene_SNAP_854))?lerp(0.0,scene_TOP_856,ease_outExpo((f64(((f64(scene_t_932) - f64(scene_SNAP_854)))) / f64(0.14)))):0.0));
let scene_hero_952:bool=((f64(scene_t_932) - f64(scene_SLAM_840)) < f64(0.07));let scene_hollow_954:f64=(f64(0.78) * f64(smooth((f64(scene_OPEN_842) - f64(0.16)),scene_OPEN_842,scene_t_932)));let scene_thin_956:f64=(f64(1.0) - f64(clamp((f64(((f64(scene_w_948) - f64(1.5)))) / f64(((f64(scene_W_890) - f64(1.5))))))));
{let scene_y_958:f64=Math.floor(scene_TOP_856);for(;(scene_y_958 < f64(scene_bottom_950));scene_y_958++){let scene_pulse_960:f64=(((f64(((f64(((f64(((f64((f64(((f64(scene_y_958) - f64(scene_TOP_856)))) * f64(0.028))) - f64((f64(scene_t_932) * f64(2.6)))))) % f64(1.0)))) + f64(1.0)))) % f64(1.0)) < f64(0.09))?1.0:0.0);
{let scene_x_962:f64=Math.floor((f64(-(scene_w_948)) * f64(1.35)));for(;(scene_x_962 <= f64(Math.ceil((f64(scene_w_948) * f64(1.35)))));scene_x_962++){let scene_q_964:f64=(f64(Math.abs((f64(scene_x_962) + f64(0.5)))) / f64(scene_w_948));
if((scene_q_964 > f64(1.35)))continue;
if(scene_hero_952){scene_p_946.dot(scene_x_962,scene_y_958,((scene_q_964 < f64(0.55))?WHITE:((scene_q_964 < f64(0.8))?$get6210(scene_C_888,6.0):((scene_q_964 < f64(1.0))?$get6211(scene_C_888,5.0):$get6212(scene_C_888,4.0)))),((scene_q_964 < f64(1.0))?1.0:(f64(((f64(1.35) - f64(scene_q_964)))) / f64(0.35))));
continue;}
if((scene_w_948 < f64(2.4))){scene_p_946.dot(scene_x_962,scene_y_958,((scene_q_964 < f64(0.7))?WHITE:$get6213(scene_C_888,6.0)),((scene_q_964 < f64(1.0))?1.0:(f64(((f64(1.35) - f64(scene_q_964)))) / f64(0.35))));
continue;}
let scene_strand_966:f64=0.0;
{let scene_s_968:f64=0.0;for(;(scene_s_968 < f64(5.0));scene_s_968++)if((Math.abs((f64((f64((f64(((f64(scene_x_962) + f64(0.5)))) / f64(scene_w_948))) - f64((f64(((f64(rand(scene_o_886.v_seed,scene_s_968)) - f64(0.5)))) * f64(1.3))))) - f64((f64(0.06) * f64(sin((f64((f64(scene_t_932) * f64(((f64(1.5) + f64(scene_s_968)))))) + f64((f64(scene_s_968) * f64(2.0)))))))))) < f64(0.05)))(scene_strand_966 = 1.0);}
if((scene_q_964 < f64(scene_hollow_954)))scene_p_946.blend((f64(scene_x_962) + f64(0.5)),(f64(scene_y_958) + f64(0.5)),(truth(($logical6214=scene_strand_966,truth($logical6214)?$logical6214:scene_pulse_960))?$get6215(scene_C_888,6.0):$get6216(scene_C_888,5.0)),clamp((f64((f64((f64((f64(0.12) + f64((f64((f64(0.3) * f64(scene_q_964))) * f64(scene_q_964))))) + f64((f64(0.3) * f64(scene_strand_966))))) + f64((f64(0.25) * f64(scene_pulse_960))))) + f64((f64(0.7) * f64(scene_thin_956))))));else if((scene_q_964 < f64(0.78))){let scene_lvl_970:f64=Math.max(0.0,(f64((f64((((scene_q_964 < f64(0.22))?0.0:((scene_q_964 < f64(0.45))?1.0:2.0)))) - f64(scene_pulse_960))) - f64(scene_strand_966)));
scene_p_946.px(scene_x_962,scene_y_958,((scene_lvl_970 == 0.0)?WHITE:$get6217(scene_C_888,(f64(7.0) - f64(scene_lvl_970)))));}else if((scene_q_964 < f64(0.96)))scene_p_946.px(scene_x_962,scene_y_958,(($logical6218=(scene_q_964 > f64(0.86)),$logical6218?(scene_q_964 < f64(0.93)):false)?WHITE:$get6219(scene_C_888,6.0)));else scene_p_946.dot(scene_x_962,scene_y_958,((scene_q_964 < f64(1.1))?$get6220(scene_C_888,5.0):$get6221(scene_C_888,4.0)),(f64(((f64(1.35) - f64(scene_q_964)))) / f64(0.39)));}}
if(((f64(i32(i64(scene_y_958))&i32(i64(7.0)))) == 0.0)){let scene_r_972:f64=Math.min((f64(scene_w_948) + f64(8.0)),(f64((f64(scene_y_958) - f64(scene_TOP_856))) + f64(2.0)));
if((scene_hollow_954 < f64(0.4)))scene_p_946.glow(0.0,scene_y_958,Math.min((f64((f64(scene_w_948) * f64(2.6))) + f64(6.0)),(f64((f64(scene_y_958) - f64(scene_TOP_856))) + f64(2.0))),$get6222(scene_C_888,4.0),(scene_hero_952?0.55:0.32));else {const $items6223=[-(1.0),1.0];for(let $i6224:i32=0;$i6224<$items6223.length;$i6224++){let scene_s_974:f64=$items6223[$i6224];scene_p_946.glow((f64(scene_s_974) * f64(((f64(scene_w_948) + f64(3.0))))),scene_y_958,scene_r_972,$get6225(scene_C_888,4.0),0.24);}}}}}}
function scene_fn980(scene_p_981:Writer=changetype<Writer>(0),$arg1:bool=false):void{scene_near_982=$arg1;let scene_w_984:f64=scene_widthAt_836(scene_t_932,scene_W_890);
{const $items6226=scene_rings_930;for(let $i6227:i32=0;$i6227<$items6226.length;$i6227++){let scene_r_986:Record3348=$items6226[$i6227];{let scene_k_988:f64=(f64(((f64(scene_t_932) - f64(scene_r_986.v_t0)))) / f64(0.5));
if(($logical6228=(scene_k_988 < f64(0.0)),$logical6228?true:(scene_k_988 >= f64(1.0))))continue;
let scene_y_990:f64=lerp((f64(scene_TOP_856) + f64(6.0)),-(1.0),ease_inQuad(scene_k_988));let scene_rx_992:f64=(f64((f64(scene_w_984) * f64(1.18))) + f64(1.0));let scene_c_994:f64=((scene_k_988 < f64(0.25))?WHITE:$get6229(scene_C_888,6.0));
support_band_609(scene_p_981,0.0,scene_y_990,scene_rx_992,(f64(2.6) / f64(scene_rx_992)),1.5,1.0,[$get6230(scene_C_888,3.0),$get6231(scene_C_888,5.0),scene_c_994,WHITE],scene_fn998);
if(scene_near_982)scene_p_981.glow(0.0,scene_y_990,(f64(scene_rx_992) + f64(6.0)),$get6232(scene_C_888,5.0),0.25);}}}}
function scene_fn998(scene_g_999:f64=NaN):bool{return ((sin(scene_g_999) >= f64(0.0)) == scene_near_982);
return false;}
function scene_fn1005(scene_p_1006:Writer=changetype<Writer>(0),$arg1:bool=false):void{scene_near_1007=$arg1;let scene_on_1009:f64=((scene_t_932 < f64(scene_SLAM_840))?(f64(smooth(0.0,scene_SLAM_840,scene_t_932)) * f64(0.5)):(f64(1.0) - f64(smooth(scene_SNAP_854,(f64(scene_SNAP_854) + f64(0.5)),scene_t_932))));
if(($logical6233=!(scene_near_1007),$logical6233?(scene_on_1009 > f64(0.01)):false)){let scene_rx_1011:f64=(f64((f64(scene_W_890) * f64(1.9))) + f64((((scene_t_932 < f64(scene_SLAM_840))?0.0:(f64(2.0) * f64(sin((f64(scene_t_932) * f64(6.0)))))))));let scene_ry_1013:f64=4.0;
{let scene_y_1015:f64=-(4.0);for(;(scene_y_1015 <= f64(4.0));scene_y_1015++){let scene_x_1017:f64=Math.floor(-(scene_rx_1011));for(;(scene_x_1017 <= f64(Math.ceil(scene_rx_1011)));scene_x_1017++){let scene_d_1019:f64=hypot((f64(((f64(scene_x_1017) + f64(0.5)))) / f64(scene_rx_1011)),(f64(((f64(scene_y_1015) + f64(0.5)))) / f64(scene_ry_1013)));
if((scene_d_1019 > f64(1.0)))continue;
scene_p_1006.dot(scene_x_1017,scene_y_1015,((scene_d_1019 < f64(0.35))?$get6234(scene_C_888,7.0):((scene_d_1019 < f64(0.6))?$get6235(scene_C_888,6.0):((scene_d_1019 < f64(0.85))?$get6236(scene_C_888,5.0):$get6237(scene_C_888,4.0)))),(f64(scene_on_1009) * f64(clamp((f64(((f64(1.05) - f64(scene_d_1019)))) * f64(2.4))))));}}}
{const $items6238=[(f64(-(scene_rx_1011)) * f64(0.6)),0.0,(f64(scene_rx_1011) * f64(0.6))];for(let $i6239:i32=0;$i6239<$items6238.length;$i6239++){let scene_x_1021:f64=$items6238[$i6239];scene_p_1006.glow(scene_x_1021,-(1.0),(f64(scene_rx_1011) * f64(1.3)),$get6240(scene_C_888,4.0),(f64(0.3) * f64(scene_on_1009)));}}}
let scene_keep_1023:((a0:f64)=>bool)=scene_fn1027;
{const $items6241=scene_rings_930;for(let $i6242:i32=0;$i6242<$items6241.length;$i6242++){let scene_r_1030:Record3348=$items6241[$i6242];{let scene_k_1032:f64=(f64(((f64((f64(scene_t_932) - f64(scene_r_1030.v_t0))) - f64(0.5)))) / f64(0.35));
if(($logical6243=(scene_k_1032 >= f64(0.0)),$logical6243?(scene_k_1032 < f64(1.0)):false))support_band_609(scene_p_1006,0.0,0.0,(f64(scene_W_890) * f64(((f64(1.2) + f64((f64(1.3) * f64(ease_outCubic(scene_k_1032)))))))),0.16,1.5,(f64(1.0) - f64(scene_k_1032)),[$get6244(scene_C_888,3.0),$get6245(scene_C_888,4.0),$get6246(scene_C_888,5.0),$get6247(scene_C_888,6.0)],scene_keep_1023);}}}
{const $items6248=[[0.0,1.0],[0.08,0.65]];for(let $i6249:i32=0;$i6249<$items6248.length;$i6249++){const $bind6250:Array<f64>=$items6248[$i6249];let scene_d_1035:f64=$bind6250[0];let scene_s_1037:f64=$bind6250[1];{let scene_k_1039:f64=(f64(((f64((f64(scene_t_932) - f64(scene_SLAM_840))) - f64(scene_d_1035)))) / f64(0.55));
if(($logical6251=(scene_k_1039 >= f64(0.0)),$logical6251?(scene_k_1039 < f64(1.0)):false))support_band_609(scene_p_1006,0.0,0.5,(f64((f64(92.0) * f64(scene_s_1037))) * f64(ease_outCubic(scene_k_1039))),0.16,Math.max(1.0,(f64(5.0) * f64(((f64(1.0) - f64(scene_k_1039)))))),(f64(1.15) - f64(scene_k_1039)),[$get6252(scene_C_888,3.0),$get6253(scene_C_888,5.0),$get6254(scene_C_888,6.0),WHITE],scene_keep_1023,(scene_k_1039 < f64(0.25)));}}}
let scene_k_1041:f64=(f64(((f64(scene_t_932) - f64(scene_SNAP_854)))) / f64(0.45));
if(($logical6255=(scene_k_1041 >= f64(0.0)),$logical6255?(scene_k_1041 < f64(1.0)):false))support_band_609(scene_p_1006,0.0,0.0,(f64(10.0) + f64((f64(26.0) * f64(ease_outCubic(scene_k_1041))))),0.16,(f64((f64(2.0) * f64(((f64(1.0) - f64(scene_k_1041)))))) + f64(0.5)),(f64(1.1) - f64(scene_k_1041)),[$get6256(scene_C_888,4.0),$get6257(scene_C_888,5.0),$get6258(scene_C_888,6.0),WHITE],scene_keep_1023,(scene_k_1041 < f64(0.3)));}
function scene_fn1027(scene_g_1028:f64=NaN):bool{return ((sin(scene_g_1028) >= f64(0.0)) == scene_near_1007);
return false;}
function scene_fn1046(scene_p_1047:Writer=changetype<Writer>(0)):void{if(($logical6259=(scene_t_932 >= f64(scene_DONE_850)),$logical6259?true:(scene_t_932 < f64((f64(scene_SCAN0_844) - f64(0.2))))))return;
let scene_blink_1049:f64=Math.floor((f64(scene_t_932) * f64(24.0)));
{const $items6260=scene_body_903;for(let $i6261:i32=0;$i6261<$items6260.length;$i6261++){let scene_b_1051:Record3284|null=$items6260[$i6261];{let scene_a_1053:f64=(f64(scene_t_932) - f64(scene_b_1051!.v_ts));
if((scene_a_1053 < f64(0.0))){if(($logical6262=scene_b_1051!.v_edge,$logical6262?(rand(scene_b_1051!.v_x,scene_b_1051!.v_y,scene_blink_1049) < f64(0.6)):false))scene_p_1047.dot(scene_b_1051!.v_x,scene_b_1051!.v_y,$get6263(scene_C_888,1.0),(f64(0.8) * f64(smooth((f64(scene_SCAN0_844) - f64(0.25)),(f64(scene_SCAN0_844) - f64(0.05)),scene_t_932))));
continue;}
let scene_k_1055:f64=(f64(scene_a_1053) / f64(scene_COOL_848));
let scene_dx_1057:f64=(($logical6264=(scene_a_1053 < f64(0.06)),$logical6264?(scene_b_1051!.v_j < f64(0.3)):false)?(((scene_b_1051!.v_j < f64(0.15))?-(1.0):1.0)):0.0);
scene_p_1047.px((f64(scene_b_1051!.v_x) + f64(scene_dx_1057)),scene_b_1051!.v_y,((scene_k_1055 < f64(0.18))?WHITE:((scene_k_1055 < f64(0.45))?mix(scene_b_1051!.v_c,$get6265(scene_C_888,6.0),0.72):((scene_k_1055 < f64(0.75))?mix(scene_b_1051!.v_c,$get6266(scene_C_888,5.0),0.38):scene_b_1051!.v_c))));
if((scene_k_1055 < f64(0.5)))scene_p_1047.light((f64(scene_b_1051!.v_x) + f64(scene_dx_1057)),scene_b_1051!.v_y,$get6267(scene_C_888,5.0),(f64(0.22) * f64(((f64(1.0) - f64((f64(scene_k_1055) / f64(0.5))))))));}}}}
function scene_fn1062(scene_p_1063:Writer=changetype<Writer>(0)):void{if(($logical6268=(scene_t_932 < f64(scene_SCAN0_844)),$logical6268?true:(scene_t_932 > f64(scene_SCAN1_846))))return;
let scene_y_1065:f64=Math.floor(scene_scanY_858(scene_t_932,scene_A_894.y));let scene_w_1067:f64=(f64(scene_widthAt_836(scene_t_932,scene_W_890)) * f64(1.5));let scene_r_1069:Array<f64>|null=(scene_rows_905.has(scene_y_1065)?scene_rows_905.get(scene_y_1065):changetype<Array<f64>>(0));
{let scene_x_1071:f64=Math.floor(-(scene_w_1067));for(;(scene_x_1071 <= f64(Math.ceil(scene_w_1067)));scene_x_1071++){let scene_inside_1073:bool=($logical6272=($logical6270=scene_r_1069,(changetype<usize>($logical6270)!=0)?(scene_x_1071 >= f64($get6269(scene_r_1069,0.0))):false),$logical6272?(scene_x_1071 <= f64($get6271(scene_r_1069,1.0))):false);
scene_p_1063.dot(scene_x_1071,scene_y_1065,(scene_inside_1073?WHITE:$get6273(scene_C_888,6.0)),(scene_inside_1073?1.0:(f64(1.0) - f64((f64(Math.abs((f64(scene_x_1071) + f64(0.5)))) / f64(((f64(scene_w_1067) + f64(1.0)))))))));}}
scene_p_1063.glowLine(-(scene_w_1067),scene_y_1065,scene_w_1067,scene_y_1065,5.0,$get6274(scene_C_888,5.0),0.5);
if((scene_r_1069!=null)){const $items6275=scene_r_1069!;for(let $i6276:i32=0;$i6276<$items6275.length;$i6276++){let scene_x_1075:f64=$items6275[$i6276];sparkle(scene_p_1063,(f64(scene_x_1075) + f64(0.5)),scene_y_1065,2.0,$get6277(scene_C_888,6.0),$get6278(scene_C_888,5.0),0.3);}}}
function scene_fn1079(scene_dt_1080:f64=NaN):void{(scene_t_932 += scene_dt_1080);
if((scene_t_932 < f64((f64(scene_SLAM_840) - f64(0.04))))){if(scene_R_892.chance(0.8)){let scene_a_1082:f64=scene_R_892.range((f64(-(Math.PI)) * f64(0.95)),(f64(-(Math.PI)) * f64(0.05)));let scene_D_1084:f64=scene_R_892.range(30.0,64.0);let scene_T_1086:f64=scene_R_892.range(0.18,0.28);let scene_v_1088:f64=(f64(((f64(scene_D_1084) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_1086)))) - f64(1.0)))));
let scene_x_1090:f64=(f64(cos(scene_a_1082)) * f64(scene_D_1084));let scene_y_1092:f64=(f64((f64((f64(sin(scene_a_1082)) * f64(scene_D_1084))) * f64(0.8))) - f64(2.0));let scene_l_1094:f64=($logical6279=hypot(scene_x_1090,(f64(scene_y_1092) + f64(2.0))),truth($logical6279)?$logical6279:1.0);
scene_ps_896.spawn(2.0,scene_x_1090,scene_y_1092,(f64(((f64(-(scene_x_1090)) / f64(scene_l_1094)))) * f64(scene_v_1088)),(f64(((f64(-(((f64(scene_y_1092) + f64(2.0))))) / f64(scene_l_1094)))) * f64(scene_v_1088)),scene_T_1086,(scene_R_892.chance(0.5)?$get6280(scene_C_888,6.0):$get6281(scene_C_888,5.0)));}
if(scene_R_892.chance(0.12)){let scene_s_1096:f64=scene_R_892.sign();
scene_ps_896.spawn(4.0,(f64(scene_s_1096) * f64(scene_R_892.range(30.0,56.0))),-(scene_R_892.range(0.0,2.0)),(f64(-(scene_s_1096)) * f64(scene_R_892.range(40.0,70.0))),-(scene_R_892.range(0.0,4.0)),scene_R_892.range(0.3,0.45),$get6282(scene_C_888,5.0),scene_R_892.range(2.0,3.0));}}
if(($logical6283=(scene_t_932 >= f64(scene_SLAM_840)),$logical6283?!(scene_slammed_934):false)){(scene_slammed_934 = true);
scene_lights_901.add(0.0,-(40.0),120.0,$get6284(scene_C_888,4.0),1.0,0.55);
scene_lights_901.add(0.0,-(10.0),44.0,WHITE,0.9,0.14);
{let scene_i_1098:f64=0.0;for(;(scene_i_1098 < f64(34.0));scene_i_1098++){let scene_a_1100:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64((f64(scene_R_892.sign()) * f64(scene_R_892.range(0.35,1.45)))));let scene_sp_1102:f64=scene_R_892.range(110.0,270.0);
scene_ps_896.spawn(0.0,(f64(scene_R_892.range(-(scene_W_890),scene_W_890)) * f64(0.6)),-(1.0),(f64(cos(scene_a_1100)) * f64(scene_sp_1102)),(f64(sin(scene_a_1100)) * f64(scene_sp_1102)),scene_R_892.range(0.25,0.75));}}
{let scene_i_1104:f64=0.0;for(;(scene_i_1104 < f64(18.0));scene_i_1104++){let scene_s_1106:f64=scene_R_892.sign();
scene_ps_896.spawn(4.0,(f64(scene_s_1106) * f64(scene_R_892.range(4.0,18.0))),-(scene_R_892.range(0.0,4.0)),(f64(scene_s_1106) * f64(scene_R_892.range(40.0,150.0))),-(scene_R_892.range(2.0,18.0)),scene_R_892.range(0.5,0.95),(scene_R_892.chance(0.6)?$get6285(scene_C_888,6.0):$get6286(scene_C_888,5.0)),scene_R_892.range(3.0,6.0));}}
{let scene_i_1108:f64=0.0;for(;(scene_i_1108 < f64(10.0));scene_i_1108++)scene_ps_896.spawn(6.0,(f64(scene_R_892.range(-(scene_W_890),scene_W_890)) * f64(1.3)),-(scene_R_892.range(2.0,40.0)),scene_R_892.range(-(20.0),20.0),-(scene_R_892.range(10.0,40.0)),scene_R_892.range(0.4,0.8),(scene_R_892.chance(0.5)?WHITE:$get6287(scene_C_888,6.0)),scene_R_892.range(1.0,2.2));}}
if(($logical6288=scene_slammed_934,$logical6288?(scene_t_932 < f64(scene_CLOSE_852)):false)){if((scene_t_932 >= f64(scene_nextRing_938)))(scene_rings_930.push($object6289(scene_nextRing_938)) , ((scene_nextRing_938 += 0.17)));
let scene_w_1110:f64=scene_widthAt_836(scene_t_932,scene_W_890);
if(scene_R_892.chance(0.5))scene_ps_896.spawn(2.0,(f64(scene_R_892.range(-(0.8),0.8)) * f64(scene_w_1110)),(f64(scene_TOP_856) + f64(scene_R_892.range(9.0,36.0))),0.0,scene_R_892.range(60.0,110.0),scene_R_892.range(0.3,0.45),(scene_R_892.chance(0.5)?WHITE:$get6291(scene_C_888,6.0)));
if(scene_R_892.chance(0.18))scene_ps_896.spawn(6.0,(f64((f64(scene_R_892.sign()) * f64(scene_w_1110))) * f64(scene_R_892.range(0.8,1.3))),-(scene_R_892.range(4.0,70.0)),0.0,-(scene_R_892.range(5.0,20.0)),scene_R_892.range(0.3,0.6),$get6292(scene_C_888,6.0),scene_R_892.range(0.6,1.8));
if(scene_R_892.chance(0.1)){let scene_s_1112:f64=scene_R_892.sign();
scene_ps_896.spawn(4.0,(f64(scene_s_1112) * f64(scene_R_892.range(8.0,16.0))),-(scene_R_892.range(0.0,3.0)),(f64(scene_s_1112) * f64(scene_R_892.range(20.0,50.0))),-(scene_R_892.range(2.0,8.0)),scene_R_892.range(0.5,0.8),$get6293(scene_C_888,5.0),scene_R_892.range(2.5,4.0));}}
if(($logical6294=(scene_t_932 > f64(scene_SCAN0_844)),$logical6294?(scene_t_932 < f64(scene_SCAN1_846)):false)){let scene_y_1114:f64=Math.floor(scene_scanY_858(scene_t_932,scene_A_894.y));
if((scene_y_1114 != scene_lastRow_940)){(scene_lastRow_940 = scene_y_1114);
let scene_r_1116:Array<f64>|null=(scene_rows_905.has(scene_y_1114)?scene_rows_905.get(scene_y_1114):changetype<Array<f64>>(0));
if(($logical6295=scene_r_1116,(changetype<usize>($logical6295)!=0)?scene_R_892.chance(0.7):false)){const $items6296=[[$get6299(scene_r_1116,0.0),-(1.0)],[(f64($get6300(scene_r_1116,1.0)) + f64(1.0)),1.0]];for(let $i6297:i32=0;$i6297<$items6296.length;$i6297++){const $bind6298:Array<f64>=$items6296[$i6297];let scene_x_1119:f64=$bind6298[0];let scene_s_1121:f64=$bind6298[1];if(scene_R_892.chance(0.6))scene_ps_896.spawn(1.0,scene_x_1119,scene_y_1114,(f64(scene_s_1121) * f64(scene_R_892.range(40.0,90.0))),scene_R_892.range(-(20.0),10.0),scene_R_892.range(0.15,0.3),(scene_R_892.chance(0.5)?WHITE:$get6301(scene_C_888,6.0)),0.6);}}}}
if(($logical6302=(scene_t_932 >= f64(scene_DONE_850)),$logical6302?((f64(scene_t_932) - f64(scene_dt_1080)) < f64(scene_DONE_850)):false)){{let scene_i_1123:f64=0.0;for(;(scene_i_1123 < f64(6.0));scene_i_1123++){let scene_b_1125:Record3284|null=$get6303(scene_body_903,Math.floor((f64(scene_R_892.next()) * f64(scene_body_903.length))));
scene_ps_896.spawn(6.0,(f64(scene_b_1125!.v_x) + f64(0.5)),(f64(scene_b_1125!.v_y) + f64(0.5)),scene_R_892.range(-(6.0),6.0),-(scene_R_892.range(6.0,20.0)),scene_R_892.range(0.4,0.8),(scene_R_892.chance(0.5)?WHITE:$get6304(scene_C_888,6.0)),scene_R_892.range(1.0,2.0));}}}
if(($logical6305=(scene_t_932 >= f64(scene_SNAP_854)),$logical6305?!(scene_snapped_936):false)){(scene_snapped_936 = true);
scene_lights_901.add(0.0,-(1.0),32.0,$get6306(scene_C_888,4.0),0.5,0.25);
scene_lights_901.add(0.0,-(1.0),10.0,WHITE,0.5,0.08);
{let scene_i_1127:f64=0.0;for(;(scene_i_1127 < f64(22.0));scene_i_1127++){let scene_a_1129:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_892.range(-(1.4),1.4)));let scene_sp_1131:f64=scene_R_892.range(90.0,260.0);
scene_ps_896.spawn(0.0,scene_R_892.range(-(2.0),2.0),-(1.0),(f64(cos(scene_a_1129)) * f64(scene_sp_1131)),(f64(sin(scene_a_1129)) * f64(scene_sp_1131)),scene_R_892.range(0.2,0.6));}}
{let scene_i_1133:f64=0.0;for(;(scene_i_1133 < f64(12.0));scene_i_1133++)scene_ps_896.spawn(6.0,scene_R_892.range(-(16.0),16.0),-(scene_R_892.range(0.0,46.0)),scene_R_892.range(-(10.0),10.0),-(scene_R_892.range(8.0,26.0)),scene_R_892.range(0.5,0.9),(scene_R_892.chance(0.5)?WHITE:$get6307(scene_C_888,6.0)),scene_R_892.range(0.6,1.8));}
{let scene_i_1135:f64=0.0;for(;(scene_i_1135 < f64(18.0));scene_i_1135++)scene_ps_896.spawn((scene_R_892.chance(0.6)?6.0:1.0),scene_R_892.range(-(6.0),6.0),-(scene_R_892.range(10.0,100.0)),scene_R_892.range(-(6.0),6.0),-(scene_R_892.range(14.0,40.0)),scene_R_892.range(0.5,0.75),(scene_R_892.chance(0.4)?WHITE:(scene_R_892.chance(0.5)?$get6308(scene_C_888,6.0):$get6309(scene_C_888,5.0))),scene_R_892.range(0.5,1.4),scene_R_892.range(0.0,0.25));}}
scene_ps_896.update(scene_dt_1080);
scene_lights_901.update(scene_dt_1080);}
function scene_fn1138(scene_p_1139:Writer=changetype<Writer>(0)):void{scene_floor_1001(scene_p_1139,false);
scene_ring_976(scene_p_1139,false);
scene_column_942(scene_p_1139);
if((scene_t_932 < f64(scene_SLAM_840))){let scene_a_1141:f64=(f64(smooth(0.0,(f64(scene_SLAM_840) * f64(0.8)),scene_t_932)) * f64(0.8));let scene_head_1143:f64=lerp(scene_TOP_856,0.0,ease_outCubic(clamp((f64(scene_t_932) / f64(((f64(scene_SLAM_840) * f64(0.6))))))));
{let scene_y_1145:f64=scene_TOP_856;for(;(scene_y_1145 < f64(scene_head_1143));scene_y_1145++)scene_p_1139.dot(0.0,scene_y_1145,(((f64(i32(i64(scene_y_1145))&i32(i64(1.0)))) == 0.0)?$get6310(scene_C_888,6.0):$get6311(scene_C_888,5.0)),(f64(scene_a_1141) * f64(((f64(0.35) + f64((f64(0.65) * f64(((f64(((f64(scene_y_1145) - f64(scene_TOP_856)))) / f64(-(scene_TOP_856))))))))))));}
scene_p_1139.glow(0.0,scene_head_1143,10.0,$get6312(scene_C_888,5.0),(f64(0.5) * f64(scene_a_1141)));
let scene_rx_1147:f64=lerp(34.0,12.0,ease_outCubic((f64(scene_t_932) / f64(scene_SLAM_840))));let scene_k_1149:f64=smooth(0.0,0.15,scene_t_932);
{let scene_i_1151:f64=0.0;for(;(scene_i_1151 < f64(48.0));scene_i_1151++){let scene_g_1153:f64=(f64((f64(((f64(scene_i_1151) / f64(48.0)))) * f64(TAU))) + f64((f64(scene_t_932) * f64(3.0))));
if(truth((f64(Math.floor((f64(scene_i_1151) / f64(4.0)))) % f64(2.0))))continue;
scene_p_1139.dot((f64(cos(scene_g_1153)) * f64(scene_rx_1147)),(f64((f64(sin(scene_g_1153)) * f64(scene_rx_1147))) * f64(0.16)),(((f64(scene_i_1151) % f64(4.0)) == 0.0)?WHITE:$get6313(scene_C_888,5.0)),scene_k_1149);}}}
scene_ps_896.draw(1);}
function scene_fn1156(scene_p_1157:Writer=changetype<Writer>(0)):void{scene_hero_1043(scene_p_1157);
scene_scanline_1059(scene_p_1157);
scene_ring_976(scene_p_1157,true);
scene_floor_1001(scene_p_1157,true);
if(($logical6314=(scene_t_932 >= f64(scene_DONE_850)),$logical6314?(scene_t_932 < f64((f64(scene_DONE_850) + f64(0.3)))):false))scene_p_1157.outline(scene_A_894.mask,scene_A_894.x,scene_A_894.y,$get6315(scene_C_888,6.0),(f64(1.0) - f64((f64(((f64(scene_t_932) - f64(scene_DONE_850)))) / f64(0.3)))));
if(($logical6316=(scene_t_932 > f64(scene_SLAM_840)),$logical6316?(scene_t_932 < f64((f64(scene_SLAM_840) + f64(0.16)))):false))sparkle(scene_p_1157,0.0,-(2.0),(f64(12.0) * f64(((f64(1.0) - f64((f64(((f64(scene_t_932) - f64(scene_SLAM_840)))) / f64(0.16))))))),$get6317(scene_C_888,6.0),$get6318(scene_C_888,5.0),0.6);
scene_ps_896.draw(0);
scene_lights_901.draw();}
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
let support_PF_615:Record1725=$object6319(1.0,2.0,4.0);
let support_B_617:Record1737=$object6320(0.0,1.0,2.0);
let scene_SLAM_840:f64=0.34;let scene_OPEN_842:f64=0.52;let scene_SCAN0_844:f64=0.62;let scene_SCAN1_846:f64=1.4;let scene_COOL_848:f64=0.42;let scene_DONE_850:f64=(f64(scene_SCAN1_846) + f64(scene_COOL_848));let scene_CLOSE_852:f64=1.9;let scene_SNAP_854:f64=2.16;
let scene_TOP_856:f64=-($get6321([96.0,128.0],1.0));
let scene_scanY_858:((a0:f64,a1:f64)=>f64)=scene_fn863;
let scene_scanT_867:((a0:f64,a1:f64)=>f64)=scene_fn872;
function $array6134(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6135():Record473{const r=new Record473();return r;}
function $get6137(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6138(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6140(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6144(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push6145(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6146():Record514{const r=new Record514();return r;}
function $get6148(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6150(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object6152(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6155(a0:f64):Record1648{const r=new Record1648();r.v_length=a0;return r;}
function $from6157(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6159(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6160(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6161(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6163(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6164(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6165(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6166(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6167(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6168():Record2568{const r=new Record2568();return r;}
function $array6169(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6176(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6178(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6182(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6183(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6184(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6185(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6181(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>,a3:f64):Record3127{const r=new Record3127();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;r.v_haze=a3;return r;}
function $get6186(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6187(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6188(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6189(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6190(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6195(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6196(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6194(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64,a5:f64):Record3284|null{const r=new Record3284();r.v_x=a0;r.v_y=a1;r.v_c=a2;r.v_edge=a3;r.has_v_edge=true;r.v_ts=a4;r.v_j=a5;return r;}
function $get6200(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6201(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6203(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4617{const r=new Record4617();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $get6207(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6210(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6211(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6212(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6213(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6215(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6216(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6217(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6219(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6220(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6221(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6222(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6225(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6229(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6230(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6231(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6232(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6234(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6235(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6236(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6237(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6240(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6244(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6245(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6246(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6247(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6252(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6253(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6254(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6256(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6257(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6258(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6263(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6265(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6266(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6267(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6269(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6271(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6273(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6274(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6277(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6278(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6280(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6281(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6282(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6284(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6285(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6286(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6287(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6289(a0:f64):Record3348{const r=new Record3348();r.v_t0=a0;return r;}
function $get6291(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6292(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6293(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6299(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6300(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6301(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6303(a:Array<Record3284|null>,i:f64):Record3284|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record3284>(0);}
function $get6304(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6306(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6307(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6308(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6309(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6310(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6311(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6312(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6313(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6315(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6317(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6318(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6319(a0:f64,a1:f64,a2:f64):Record1725{const r=new Record1725();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6320(a0:f64,a1:f64,a2:f64):Record1737{const r=new Record1737();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $get6321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6323(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1782|null,a12:f64,a13:f64):Record1782|null{const r=new Record1782();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6325(a:Array<Record1782|null>,i:f64):Record1782|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1782>(0);}
function $array6332(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6334(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6335(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6336(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6337(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6338(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6339():Record1747{const r=new Record1747();return r;}
let savedFx:Record4617=changetype<Record4617>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1158();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_width=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_838(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
