// Native port of projectiles/flare; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1643{v_length:f64=NaN;}
class Record2563{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record2989{v_x:f64=NaN;v_r:f64=NaN;v_y:f64=NaN;v_a:f64=NaN;v_b:f64=NaN;v_w:f64=NaN;}
class Record842{v_dens:f64=NaN;v_max:f64=NaN;v_clip:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);v_lit:f64=NaN;}
class Record1151{v_palette:Array<f64>=changetype<Array<f64>>(0);v_smoke:Array<f64>=changetype<Array<f64>>(0);v_height:f64=NaN;v_seed:f64=NaN;}
class Record3986{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3494{v_vx:f64=NaN;v_vy:f64=NaN;v_drag:f64=NaN;v_rise:f64=NaN;v_grow:f64=NaN;v_curl:f64=NaN;v_a:f64=NaN;v_b:f64=NaN;v_warm:f64=NaN;v_delay:f64=NaN;v_age:f64=NaN;v_seed:f64=NaN;v_life:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;}
class Record4205{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1777|null>=changetype<Array<Record1777|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1742=$object5435()){(this.v_list = []);
(this.v_ground = ($nullish5436=support_opts_625.v_ground,($nullish5436==null?(support_fn628):$nullish5436)));}
add(support_b_635:Record1777|null=changetype<Record1777>(0)):void{let support_life_637:f64=($nullish5418=support_b_635!.v_life,(isNaN($nullish5418)?1.0:$nullish5418));
this.v_list.push($object5419(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1777|null=$get5421(this.v_list,support_i_649);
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
if(($logical5423=($logical5422=(support_b_651!.v_g <= f64(0.0)),$logical5422?true:(support_b_651!.v_y < f64(support_floor_653))),$logical5423?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical5424=(support_b_651!.v_bounce > f64(0.0)),$logical5424?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items5425=this.v_list;for(let $i5426:i32=0;$i5426<$items5425.length;$i5426++){let support_b_663:Record1777|null=$items5425[$i5426];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array5428(((($nullish5429=support_b_663!.v_ramp,($nullish5429==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5429))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get5430(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get5431(support_R_673,(f64(support_n_675) - f64(1.0))):$get5432(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get5433(support_R_673,(f64(support_n_675) - f64(3.0))):$get5434(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class shared_Class934{v_R:Rng=changetype<Rng>(0);v_list:Array<Record3494|null>=changetype<Array<Record3494|null>>(0);v_t:f64=NaN;constructor(shared_rng_940:Rng=changetype<Rng>(0)){(this.v_R = shared_rng_940);
(this.v_list = []);
(this.v_t = 0.0);}
add(shared_q_947:Record3494|null=changetype<Record3494>(0)):void{this.v_list.push($object5437(0.0,0.0,2.5,12.0,2.0,0.0,0.6,0.85,0.0,0.0,0.0,(f64(this.v_R.next()) * f64(100.0)),shared_q_947));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_957:f64=NaN):void{(this.v_t += shared_dt_957);
{let shared_i_959:f64=(f64(this.v_list.length) - f64(1.0));for(;(shared_i_959 >= f64(0.0));shared_i_959--){let shared_q_961:Record3494|null=$get5439(this.v_list,shared_i_959);
if((shared_q_961!.v_delay > f64(0.0))){(shared_q_961!.v_delay -= shared_dt_957);
continue;}
if((((shared_q_961!.v_age += shared_dt_957)) >= f64(shared_q_961!.v_life))){this.v_list.splice(i32(shared_i_959),i32(1.0));
continue;}
if(truth(shared_q_961!.v_curl)){let shared_c_963:f64=cos((f64(shared_q_961!.v_curl) * f64(shared_dt_957)));let shared_s_965:f64=sin((f64(shared_q_961!.v_curl) * f64(shared_dt_957)));let shared_vx_967:f64=shared_q_961!.v_vx;
(shared_q_961!.v_vx = (f64((f64(shared_vx_967) * f64(shared_c_963))) - f64((f64(shared_q_961!.v_vy) * f64(shared_s_965)))));
(shared_q_961!.v_vy = (f64((f64(shared_vx_967) * f64(shared_s_965))) + f64((f64(shared_q_961!.v_vy) * f64(shared_c_963)))));}
(shared_q_961!.v_vy -= (f64(shared_q_961!.v_rise) * f64(shared_dt_957)));
(shared_q_961!.v_vx += (f64((f64(sin((f64((f64(this.v_t) * f64(1.3))) + f64(shared_q_961!.v_seed)))) * f64(8.0))) * f64(shared_dt_957)));
(shared_q_961!.v_vx -= (f64((f64(shared_q_961!.v_vx) * f64(shared_q_961!.v_drag))) * f64(shared_dt_957)));
(shared_q_961!.v_vy -= (f64((f64(shared_q_961!.v_vy) * f64(shared_q_961!.v_drag))) * f64(shared_dt_957)));
(shared_q_961!.v_x += (f64(shared_q_961!.v_vx) * f64(shared_dt_957)));
(shared_q_961!.v_y += (f64(shared_q_961!.v_vy) * f64(shared_dt_957)));}}}
puffs():Array<Record2989>{let shared_out_974:Array<Record2989>=[];
{const $items5440=this.v_list;for(let $i5441:i32=0;$i5441<$items5440.length;$i5441++){let shared_q_976:Record3494|null=$items5440[$i5441];{if((shared_q_976!.v_delay > f64(0.0)))continue;
let shared_k_978:f64=(f64(shared_q_976!.v_age) / f64(shared_q_976!.v_life));
shared_out_974.push($object5442(shared_q_976!.v_x,shared_q_976!.v_y,(f64(shared_q_976!.v_r0) + f64((f64(((f64(shared_q_976!.v_r1) - f64(shared_q_976!.v_r0)))) * f64(((f64(1.0) - f64(exp((f64(-(shared_q_976!.v_grow)) * f64(shared_q_976!.v_age)))))))))),(f64((f64(shared_q_976!.v_a) * f64(Math.min(1.0,(f64(shared_q_976!.v_age) * f64(30.0)))))) * f64(pow((f64(1.0) - f64(shared_k_978)),1.3))),(f64(shared_q_976!.v_b) * f64(((f64(1.0) - f64((f64(shared_k_978) * f64(0.5))))))),(f64(shared_q_976!.v_warm) * f64(exp((f64(-(shared_q_976!.v_age)) * f64(5.0)))))));}}}
return shared_out_974;
return changetype<Array<Record2989>>(0);}}
class Record1720{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1732{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1777{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1742{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5289:bool=false;
let $logical5298:f64=NaN;
let $logical5299:f64=NaN;
let $logical5318:bool=false;
let $nullish5326:f64=NaN;
let $nullish5327:f64=NaN;
let $logical5328:bool=false;
let $logical5329:bool=false;
let $logical5330:bool=false;
let $logical5331:bool=false;
let $logical5333:bool=false;
let $logical5335:bool=false;
let $logical5336:bool=false;
let $logical5346:bool=false;
let $logical5347:bool=false;
let $logical5348:bool=false;
let $logical5350:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let $logical5351:bool=false;
let $logical5362:bool=false;
let $logical5395:bool=false;
let $logical5408:bool=false;
let $nullish5418:f64=NaN;
let $logical5422:bool=false;
let $logical5423:bool=false;
let $logical5424:bool=false;
let $nullish5427:Array<f64>=changetype<Array<f64>>(0);
let $nullish5429:Array<f64>=changetype<Array<f64>>(0);
let $nullish5436:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_drip_1067:f64=NaN;
let scene_emit_1065:f64=NaN;
let scene_burst_1063:bool=false;
let scene_t_1061:f64=NaN;
let scene_star_1052:((a0:f64)=>Array<f64>)=changetype<((a0:f64)=>Array<f64>)>(0);
let scene_rise_1045:((a0:f64)=>Array<f64>)=changetype<((a0:f64)=>Array<f64>)>(0);
let scene_WR_1043:Array<f64>=changetype<Array<f64>>(0);
let scene_lights_1041:Lights=changetype<Lights>(0);
let scene_smoke_1039:shared_Class934=changetype<shared_Class934>(0);
let scene_ps_1034:Particles=changetype<Particles>(0);
let scene_R_1032:Rng=changetype<Rng>(0);
let scene_H_1030:f64=NaN;
let scene_SM_1028:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1026:Array<f64>=changetype<Array<f64>>(0);
let shared_n_901:f64=NaN;
let shared_B_899:Float32Array=changetype<Float32Array>(0);
let shared_F_877:Float32Array=changetype<Float32Array>(0);
let shared_L_875:Float32Array=changetype<Float32Array>(0);
let shared_D_873:Float32Array=changetype<Float32Array>(0);
let shared_H_871:f64=NaN;
let shared_W_869:f64=NaN;
let shared_Y0_861:f64=NaN;
let shared_X0_859:f64=NaN;
let shared_lit_857:f64=NaN;
let shared_clip_855:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_max_853:f64=NaN;
let shared_dens_851:f64=NaN;
let shared_WR_849:Array<f64>=changetype<Array<f64>>(0);
let shared_R_848:Array<f64>=changetype<Array<f64>>(0);
let shared_p_846:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical5289=(numbers_t_415 <= f64(numbers_t0_416)),$logical5289?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5290((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object5291()):Array<Array<f64>|null>{const $bind5292:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind5292.v_jag)?0.22:$bind5292.v_jag);let shape_depth_485:f64=(isNaN($bind5292.v_depth)?5.0:$bind5292.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get5293(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind5295:Array<f64>|null=$get5294(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind5295![0];let shape_ay_498:f64=$bind5295![1];const $bind5297:Array<f64>|null=$get5296(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind5297![0];let shape_by_503:f64=$bind5297![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push5301(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical5298=shape_L_509,truth($logical5298)?$logical5298:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical5299=shape_L_509,truth($logical5299)?$logical5299:1.0)))))) * f64(shape_off_511))))],$get5300(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object5302()):Array<Array<Array<f64>|null>>{const $bind5303:Record514=$arg2;let shape_count_521:f64=(isNaN($bind5303.v_count)?3.0:$bind5303.v_count);let shape_len_523:f64=(isNaN($bind5303.v_len)?20.0:$bind5303.v_len);let shape_jag_525:f64=(isNaN($bind5303.v_jag)?0.3:$bind5303.v_jag);let shape_spread_527:f64=(isNaN($bind5303.v_spread)?0.9:$bind5303.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind5305:Array<f64>|null=$get5304(shape_path_519,shape_i_533);let shape_x_536:f64=$bind5305![0];let shape_y_538:f64=$bind5305![1];const $bind5307:Array<f64>|null=$get5306(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind5307![0];let shape_py_543:f64=$bind5307![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object5308(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from5313(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array5315((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get5316(support_R_707,(f64(support_n_709) - f64(2.0))):$get5317(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical5318=(support_r_739 <= f64(0.0)),$logical5318?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array5319((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get5320(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get5321(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get5322(support_R_750,(f64(support_n_752) - f64(3.0))):$get5323(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2563=$object5324()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array5325((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish5326=support_opts_786.v_a,(isNaN($nullish5326)?1.0:$nullish5326));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish5327=support_opts_786.v_glint,(isNaN($nullish5327)?-(1.0):$nullish5327));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical5331=($logical5329=($logical5328=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical5328?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical5329?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical5331?true:(($logical5330=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical5330?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get5332(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical5333=(support_glint_805 >= f64(0.0)),$logical5333?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get5334(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical5336=($logical5335=(support_u_816 >= f64(0.0)),$logical5335?(support_u_816 <= f64(1.0)):false),$logical5336?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_cloud_836($arg0:Writer=changetype<Writer>(0),shared_list_847:Array<Record2989>=changetype<Array<Record2989>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:Array<f64>=changetype<Array<f64>>(0),$arg4:Record842=$object5337()):void{shared_p_846=$arg0;shared_R_848=$arg2;shared_WR_849=$arg3;const $bind5338:Record842=$arg4;shared_dens_851=(isNaN($bind5338.v_dens)?1.5:$bind5338.v_dens);shared_max_853=(isNaN($bind5338.v_max)?0.86:$bind5338.v_max);shared_clip_855=$bind5338.v_clip;shared_lit_857=(isNaN($bind5338.v_lit)?1.0:$bind5338.v_lit);if(!(truth(shared_list_847.length)))return;
shared_X0_859=Infinity;shared_Y0_861=Infinity;let shared_X1_863:f64=-(Infinity);let shared_Y1_865:f64=-(Infinity);
{const $items5339=shared_list_847;for(let $i5340:i32=0;$i5340<$items5339.length;$i5340++){let shared_q_867:Record2989=$items5339[$i5340];{(shared_X0_859 = Math.min(shared_X0_859,Math.floor((f64(shared_q_867.v_x) - f64(shared_q_867.v_r)))));
(shared_X1_863 = Math.max(shared_X1_863,Math.ceil((f64(shared_q_867.v_x) + f64(shared_q_867.v_r)))));
(shared_Y0_861 = Math.min(shared_Y0_861,Math.floor((f64(shared_q_867.v_y) - f64(shared_q_867.v_r)))));
(shared_Y1_865 = Math.max(shared_Y1_865,Math.ceil((f64(shared_q_867.v_y) + f64(shared_q_867.v_r)))));}}}
shared_W_869=(f64((f64(shared_X1_863) - f64(shared_X0_859))) + f64(3.0));shared_H_871=(f64((f64(shared_Y1_865) - f64(shared_Y0_861))) + f64(3.0));shared_D_873=new Float32Array(i32((f64(shared_W_869) * f64(shared_H_871))));shared_L_875=new Float32Array(i32((f64(shared_W_869) * f64(shared_H_871))));shared_F_877=new Float32Array(i32((f64(shared_W_869) * f64(shared_H_871))));
(shared_X0_859-- , shared_Y0_861--);
{const $items5341=shared_list_847;for(let $i5342:i32=0;$i5342<$items5341.length;$i5342++){let shared_q_879:Record2989=$items5341[$i5342];{let shared_r_881:f64=shared_q_879.v_r;let shared_r2_883:f64=(f64(shared_r_881) * f64(shared_r_881));
{let shared_y_885:f64=Math.floor((f64(shared_q_879.v_y) - f64(shared_r_881)));for(;(shared_y_885 <= f64(Math.ceil((f64(shared_q_879.v_y) + f64(shared_r_881)))));shared_y_885++){let shared_dy_887:f64=(f64((f64(shared_y_885) + f64(0.5))) - f64(shared_q_879.v_y));
{let shared_x_889:f64=Math.floor((f64(shared_q_879.v_x) - f64(shared_r_881)));for(;(shared_x_889 <= f64(Math.ceil((f64(shared_q_879.v_x) + f64(shared_r_881)))));shared_x_889++){let shared_dx_891:f64=(f64((f64(shared_x_889) + f64(0.5))) - f64(shared_q_879.v_x));let shared_d2_893:f64=(f64(((f64((f64(shared_dx_891) * f64(shared_dx_891))) + f64((f64(shared_dy_887) * f64(shared_dy_887)))))) / f64(shared_r2_883));
if((shared_d2_893 >= f64(1.0)))continue;
let shared_k_895:f64=(f64(Math.sqrt((f64(1.0) - f64(shared_d2_893)))) * f64(shared_q_879.v_a));let shared_i_897:f64=(f64((f64(((f64(shared_y_885) - f64(shared_Y0_861)))) * f64(shared_W_869))) + f64(((f64(shared_x_889) - f64(shared_X0_859)))));
$store5343(shared_D_873,shared_i_897,shared_k_895);
$store5344(shared_L_875,shared_i_897,(f64(shared_k_895) * f64(shared_q_879.v_b)));
$store5345(shared_F_877,shared_i_897,(f64((f64(shared_k_895) * f64(shared_q_879.v_w))) * f64(((f64(0.5) + f64((f64(0.5) * f64(clamp((f64(0.5) + f64((f64(shared_dx_891) / f64(shared_r_881)))))))))))));}}}}}}}
shared_B_899=shared_blur_838(shared_blur_838(shared_D_873,shared_W_869,shared_H_871,1.0,2.0),shared_W_869,shared_H_871,shared_W_869,2.0);shared_n_901=shared_R_848.length;
shared_p_846.each((f64(shared_X0_859) + f64(1.0)),(f64(shared_Y0_861) + f64(1.0)),(f64(shared_X1_863) + f64(1.0)),(f64(shared_Y1_865) + f64(1.0)),shared_fn908);}
function shared_fn908(shared_lx_909:f64=NaN,shared_ly_910:f64=NaN,shared_sx_911:f64=NaN,shared_sy_912:f64=NaN):void{let shared_cx_914:f64=(f64(Math.floor(shared_lx_909)) - f64(shared_X0_859));let shared_cy_916:f64=(f64(Math.floor(shared_ly_910)) - f64(shared_Y0_861));
if(($logical5348=($logical5347=($logical5346=(shared_cx_914 < f64(1.0)),$logical5346?true:(shared_cy_916 < f64(1.0))),$logical5347?true:(shared_cx_914 >= f64((f64(shared_W_869) - f64(1.0))))),$logical5348?true:(shared_cy_916 >= f64((f64(shared_H_871) - f64(1.0))))))return;
let shared_i_918:f64=(f64((f64(shared_cy_916) * f64(shared_W_869))) + f64(shared_cx_914));let shared_d_920:f64=$get5349(shared_D_873,shared_i_918);
if(($logical5351=(shared_d_920 < f64(0.05)),$logical5351?true:(($logical5350=shared_clip_855,(changetype<usize>($logical5350)!=0)?!(truth(shared_clip_855(shared_lx_909,shared_ly_910))):false))))return;
let shared_a_922:f64=Math.min(shared_max_853,(f64(Math.ceil((f64(((f64(1.0) - f64(exp((f64(-(shared_d_920)) * f64(shared_dens_851))))))) * f64(6.0)))) / f64(6.0)));
if((shared_a_922 < f64(0.15)))return;
let shared_gy_924:f64=(f64($get5352(shared_B_899,(f64(shared_i_918) + f64(shared_W_869)))) - f64($get5353(shared_B_899,(f64(shared_i_918) - f64(shared_W_869)))));let shared_gx_926:f64=(f64($get5354(shared_B_899,(f64(shared_i_918) + f64(1.0)))) - f64($get5355(shared_B_899,(f64(shared_i_918) - f64(1.0)))));let shared_up_928:f64=clamp((f64(0.5) + f64((f64((f64(Math.atan((f64(((f64((f64(shared_gy_924) * f64(0.9))) + f64((f64(shared_gx_926) * f64(0.35)))))) / f64(((f64((f64($get5356(shared_B_899,shared_i_918)) * f64(0.16))) + f64(0.03))))))) * f64(0.42))) * f64(shared_lit_857)))));
let shared_w_930:f64=(f64($get5357(shared_F_877,shared_i_918)) / f64(shared_d_920));let shared_j_932:f64=clamp(round((f64((f64((f64((f64(((f64($get5358(shared_L_875,shared_i_918)) / f64(shared_d_920)))) * f64(((f64(0.3) + f64((f64(0.7) * f64(shared_up_928)))))))) * f64(((f64(shared_n_901) - f64(1.0)))))) + f64(0.25))) + f64((f64(shared_w_930) * f64(1.5))))),0.0,(f64(shared_n_901) - f64(1.0)));
shared_p_846.blendPx(shared_sx_911,shared_sy_912,((shared_w_930 > f64(0.03))?mix($get5359(shared_R_848,shared_j_932),$get5360(shared_WR_849,shared_j_932),Math.min(0.9,(f64(Math.ceil((f64(shared_w_930) * f64(10.0)))) / f64(10.0)))):$get5361(shared_R_848,shared_j_932)),shared_a_922);}
function shared_blur_838(shared_src_987:Float32Array=changetype<Float32Array>(0),shared_w_988:f64=NaN,shared_h_989:f64=NaN,shared_step_990:f64=NaN,shared_r_991:f64=NaN):Float32Array{let shared_out_993:Float32Array=new Float32Array(i32(shared_src_987.length));let shared_n_995:f64=((shared_step_990 == 1.0)?shared_w_988:shared_h_989);let shared_lines_997:f64=((shared_step_990 == 1.0)?shared_h_989:shared_w_988);let shared_k_999:f64=(f64(1.0) / f64(((f64((f64(2.0) * f64(shared_r_991))) + f64(1.0)))));
{let shared_l_1001:f64=0.0;for(;(shared_l_1001 < f64(shared_lines_997));shared_l_1001++){let shared_base_1003:f64=((shared_step_990 == 1.0)?(f64(shared_l_1001) * f64(shared_w_988)):shared_l_1001);
let shared_acc_1005:f64=0.0;
{let shared_j_1007:f64=-(shared_r_991);for(;(shared_j_1007 <= f64(shared_r_991));shared_j_1007++)(shared_acc_1005 += (($logical5362=(shared_j_1007 >= f64(0.0)),$logical5362?(shared_j_1007 < f64(shared_n_995)):false)?$get5363(shared_src_987,(f64(shared_base_1003) + f64((f64(shared_j_1007) * f64(shared_step_990))))):0.0));}
{let shared_j_1009:f64=0.0;for(;(shared_j_1009 < f64(shared_n_995));shared_j_1009++){$store5364(shared_out_993,(f64(shared_base_1003) + f64((f64(shared_j_1009) * f64(shared_step_990)))),(f64(shared_acc_1005) * f64(shared_k_999)));
let shared_a_1011:f64=(f64(shared_j_1009) - f64(shared_r_991));let shared_b_1013:f64=(f64((f64(shared_j_1009) + f64(shared_r_991))) + f64(1.0));
if((shared_a_1011 >= f64(0.0)))(shared_acc_1005 -= $get5365(shared_src_987,(f64(shared_base_1003) + f64((f64(shared_a_1011) * f64(shared_step_990))))));
if((shared_b_1013 < f64(shared_n_995)))(shared_acc_1005 += $get5366(shared_src_987,(f64(shared_base_1003) + f64((f64(shared_b_1013) * f64(shared_step_990))))));}}}}
return shared_out_993;
return changetype<Float32Array>(0);}
function scene_create_1015(scene_o_1024:Record1151=changetype<Record1151>(0)):Record4205{scene_C_1026=fit(scene_o_1024.v_palette,8.0);scene_SM_1028=fit(scene_o_1024.v_smoke,7.0);scene_H_1030=scene_o_1024.v_height;scene_R_1032=new Rng(scene_o_1024.v_seed);
scene_ps_1034=new Particles(scene_R_1032,scene_fn1037,[WHITE,$get5371(scene_C_1026,6.0),$get5372(scene_C_1026,4.0),$get5373(scene_C_1026,2.0)],0);scene_smoke_1039=new shared_Class934(scene_R_1032);scene_lights_1041=new Lights();
scene_WR_1043=[$get5374(scene_C_1026,0.0),$get5375(scene_C_1026,1.0),mix($get5376(scene_C_1026,2.0),$get5377(scene_SM_1028,2.0),0.45),mix($get5378(scene_C_1026,3.0),$get5379(scene_SM_1028,3.0),0.35),$get5380(scene_C_1026,4.0),$get5381(scene_C_1026,5.0),$get5382(scene_C_1026,6.0)];
scene_rise_1045=scene_fn1049;
scene_star_1052=scene_fn1056;
scene_t_1061=0.0;scene_burst_1063=false;scene_emit_1065=0.0;scene_drip_1067=0.0;
scene_lights_1041.add(0.0,-(3.0),26.0,$get5383(scene_C_1026,4.0),0.8,0.25);
{let scene_i_1069:f64=0.0;for(;(scene_i_1069 < f64(5.0));scene_i_1069++)scene_smoke_1039.add($object5384(scene_R_1032.range(-(3.0),3.0),-(2.0),scene_R_1032.range(-(25.0),25.0),-(scene_R_1032.range(5.0,20.0)),2.0,scene_R_1032.range(4.0,6.0),scene_R_1032.range(1.0,1.6),0.5,0.8,6.0));}
return $object5385(scene_fn1073,scene_fn1109);
return changetype<Record4205>(0);}
function scene_fn1037($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1049(scene_t_1050:f64=NaN):Array<f64>{return [(f64((f64(sin((f64(scene_t_1050) * f64(3.0)))) * f64(2.0))) * f64(((f64(scene_t_1050) / f64(scene_RISE_1017))))),(f64(-(scene_H_1030)) * f64(ease_outCubic(clamp((f64(scene_t_1050) / f64(scene_RISE_1017))))))];
return changetype<Array<f64>>(0);}
function scene_fn1056(scene_t_1057:f64=NaN):Array<f64>{let scene_u_1059:f64=(f64(scene_t_1057) - f64(scene_RISE_1017));
return [(f64((f64(sin((f64(scene_u_1059) * f64(1.6)))) * f64(3.0))) + f64($get5386(scene_rise_1045(scene_RISE_1017),0.0))),(f64((f64(-(scene_H_1030)) + f64((f64(scene_u_1059) * f64(9.0))))) + f64((f64(sin((f64(scene_u_1059) * f64(2.3)))) * f64(1.5))))];
return changetype<Array<f64>>(0);}
function scene_fn1073(scene_dt_1074:f64=NaN):void{(scene_t_1061 += scene_dt_1074);
if((scene_t_1061 < f64(scene_RISE_1017))){const $bind5387:Array<f64>=scene_rise_1045(scene_t_1061);let scene_x_1077:f64=$bind5387[0];let scene_y_1079:f64=$bind5387[1];const $bind5388:Array<f64>=scene_rise_1045(Math.max(0.0,(f64(scene_t_1061) - f64(scene_dt_1074))));let scene_px_1082:f64=$bind5388[0];let scene_py_1084:f64=$bind5388[1];
{(scene_emit_1065 += (f64(hypot((f64(scene_x_1077) - f64(scene_px_1082)),(f64(scene_y_1079) - f64(scene_py_1084)))) / f64(1.5)))for(;(scene_emit_1065 > f64(1.0));scene_emit_1065--)scene_smoke_1039.add($object5389((f64(scene_x_1077) + f64(scene_R_1032.range(-(0.6),0.6))),(f64(scene_y_1079) + f64(4.0)),scene_R_1032.range(-(6.0),6.0),scene_R_1032.range(0.0,8.0),1.3,scene_R_1032.range(3.0,4.8),scene_R_1032.range(1.4,2.1),0.5,0.95,0.9,3.0,2.0,1.4));}
if(scene_R_1032.chance(0.5))scene_ps_1034.spawn(0.0,scene_x_1077,(f64(scene_y_1079) + f64(3.0)),scene_R_1032.range(-(40.0),40.0),scene_R_1032.range(20.0,90.0),scene_R_1032.range(0.2,0.45));}else if(!(scene_burst_1063)){(scene_burst_1063 = true);
const $bind5390:Array<f64>=scene_star_1052(scene_t_1061);let scene_x_1087:f64=$bind5390[0];let scene_y_1089:f64=$bind5390[1];
scene_lights_1041.add(scene_x_1087,scene_y_1089,64.0,$get5391(scene_C_1026,4.0),0.9,0.5);
scene_lights_1041.add(scene_x_1087,scene_y_1089,24.0,WHITE,0.8,0.12);
{let scene_i_1091:f64=0.0;for(;(scene_i_1091 < f64(30.0));scene_i_1091++){let scene_a_1093:f64=scene_R_1032.range(0.0,TAU);let scene_sp_1095:f64=scene_R_1032.range(70.0,190.0);
scene_ps_1034.spawn(0.0,scene_x_1087,scene_y_1089,(f64(cos(scene_a_1093)) * f64(scene_sp_1095)),(f64((f64(sin(scene_a_1093)) * f64(scene_sp_1095))) - f64(30.0)),scene_R_1032.range(0.25,0.7));}}
{let scene_i_1097:f64=0.0;for(;(scene_i_1097 < f64(10.0));scene_i_1097++)scene_smoke_1039.add($object5392((f64(scene_x_1087) + f64(scene_R_1032.range(-(3.0),3.0))),(f64(scene_y_1089) + f64(scene_R_1032.range(-(3.0),3.0))),scene_R_1032.range(-(40.0),40.0),scene_R_1032.range(-(40.0),10.0),2.5,scene_R_1032.range(6.0,9.0),scene_R_1032.range(1.6,2.4),0.55,1.0,10.0,2.5));}}else if((scene_t_1061 < f64((f64(scene_RISE_1017) + f64(scene_BURN_1019))))){const $bind5393:Array<f64>=scene_star_1052(scene_t_1061);let scene_x_1100:f64=$bind5393[0];let scene_y_1102:f64=$bind5393[1];let scene_k_1104:f64=(f64(((f64(scene_t_1061) - f64(scene_RISE_1017)))) / f64(scene_BURN_1019));let scene_power_1106:f64=(f64(1.0) - f64(smooth(0.75,1.0,scene_k_1104)));
{(scene_drip_1067 += (f64((f64(scene_dt_1074) * f64(26.0))) * f64(scene_power_1106)))for(;(scene_drip_1067 > f64(1.0));scene_drip_1067--)scene_ps_1034.spawn(0.0,(f64(scene_x_1100) + f64(scene_R_1032.range(-(1.5),1.5))),(f64(scene_y_1102) + f64(2.0)),scene_R_1032.range(-(30.0),30.0),scene_R_1032.range(10.0,60.0),scene_R_1032.range(0.35,0.8));}
if(scene_R_1032.chance((f64((f64(scene_dt_1074) * f64(18.0))) * f64(scene_power_1106))))scene_smoke_1039.add($object5394((f64(scene_x_1100) + f64(scene_R_1032.range(-(1.5),1.5))),(f64(scene_y_1102) - f64(2.0)),scene_R_1032.range(-(8.0),8.0),-(scene_R_1032.range(15.0,30.0)),2.0,scene_R_1032.range(6.0,10.0),(f64(scene_R_1032.range(1.6,2.4)) * f64(((f64(1.0) - f64((f64(0.4) * f64(scene_k_1104))))))),0.5,0.85,1.0,14.0,1.6,1.2));}
scene_ps_1034.update(scene_dt_1074);
scene_smoke_1039.update(scene_dt_1074);
scene_lights_1041.update(scene_dt_1074);}
function scene_fn1109(scene_p_1110:Writer=changetype<Writer>(0)):void{let scene_list_1112:Array<Record2989>=scene_smoke_1039.puffs();let scene_lit_1114:f64=(($logical5395=(scene_t_1061 > f64(scene_RISE_1017)),$logical5395?(scene_t_1061 < f64((f64(scene_RISE_1017) + f64(scene_BURN_1019)))):false)?(f64(1.0) - f64(smooth(0.75,1.0,(f64(((f64(scene_t_1061) - f64(scene_RISE_1017)))) / f64(scene_BURN_1019))))):0.0);
if((scene_lit_1114 > f64(0.0))){const $bind5396:Array<f64>=scene_star_1052(scene_t_1061);let scene_sx_1117:f64=$bind5396[0];let scene_sy_1119:f64=$bind5396[1];
{const $items5397=scene_list_1112;for(let $i5398:i32=0;$i5398<$items5397.length;$i5398++){let scene_q_1121:Record2989=$items5397[$i5398];(scene_q_1121.v_w = Math.max(scene_q_1121.v_w,(f64(scene_lit_1114) * f64(exp((f64(-(hypot((f64(scene_q_1121.v_x) - f64(scene_sx_1117)),(f64(scene_q_1121.v_y) - f64(scene_sy_1119))))) / f64(26.0)))))));}}}
shared_cloud_836(scene_p_1110,scene_list_1112,scene_SM_1028,scene_WR_1043,$object5399(1.4,0.8,1.3));
scene_ps_1034.draw();
if((scene_t_1061 < f64(scene_RISE_1017))){const $bind5400:Array<f64>=scene_rise_1045(scene_t_1061);let scene_x_1124:f64=$bind5400[0];let scene_y_1126:f64=$bind5400[1];
scene_p_1110.lineFn(scene_x_1124,(f64(scene_y_1126) + f64(1.0)),scene_x_1124,(f64(scene_y_1126) + f64(5.0)),scene_fn1130);
(scene_p_1110.px(scene_x_1124,scene_y_1126,WHITE) , scene_p_1110.px(scene_x_1124,(f64(scene_y_1126) - f64(1.0)),$get5401(scene_C_1026,6.0)));
scene_p_1110.glow(scene_x_1124,scene_y_1126,14.0,$get5402(scene_C_1026,4.0),0.6);
scene_p_1110.glow(scene_x_1124,scene_y_1126,4.0,WHITE,0.4);}else if((scene_t_1061 < f64((f64(scene_RISE_1017) + f64(scene_BURN_1019))))){const $bind5403:Array<f64>=scene_star_1052(scene_t_1061);let scene_x_1134:f64=$bind5403[0];let scene_y_1136:f64=$bind5403[1];let scene_u_1138:f64=(f64(scene_t_1061) - f64(scene_RISE_1017));let scene_k_1140:f64=(f64(scene_u_1138) / f64(scene_BURN_1019));let scene_fr_1142:f64=Math.floor((f64(scene_t_1061) * f64(30.0)));
let scene_fl_1144:f64=(f64((f64(0.8) + f64((f64(0.2) * f64(rand(scene_fr_1142,3.0)))))) + f64((f64(0.08) * f64(sin((f64(scene_u_1138) * f64(19.0)))))));let scene_die_1146:f64=(f64(1.0) - f64(smooth(0.78,1.0,scene_k_1140)));
if((scene_u_1138 < f64(0.25))){let scene_e_1148:f64=(f64(scene_u_1138) / f64(0.25));
support_flare_607(scene_p_1110,scene_x_1134,scene_y_1136,(f64((f64(22.0) * f64(((f64(1.0) - f64(scene_e_1148)))))) + f64(3.0)),(f64(1.0) - f64(scene_e_1148)),scene_C_1026);
if((scene_e_1148 < f64(0.25)))scene_p_1110.circle(scene_x_1134,scene_y_1136,(f64((f64(5.0) * f64(((f64(1.0) - f64((f64(scene_e_1148) * f64(3.0)))))))) + f64(1.0)),WHITE);}
let scene_r_1150:f64=(f64(((f64(2.0) + f64((f64(0.6) * f64(scene_fl_1144)))))) * f64(((f64(0.4) + f64((f64(0.6) * f64(scene_die_1146)))))));
scene_p_1110.circle(scene_x_1134,scene_y_1136,(f64(scene_r_1150) + f64(1.2)),$get5404(scene_C_1026,3.0));
scene_p_1110.circle(scene_x_1134,scene_y_1136,scene_r_1150,((scene_die_1146 > f64(0.4))?$get5405(scene_C_1026,5.0):$get5406(scene_C_1026,4.0)));
if((scene_die_1146 > f64(0.25)))scene_p_1110.circle((f64(scene_x_1134) - f64(0.3)),(f64(scene_y_1136) - f64(0.3)),(f64(scene_r_1150) * f64(0.55)),((scene_die_1146 > f64(0.6))?WHITE:$get5407(scene_C_1026,6.0)));
if(($logical5408=(scene_die_1146 > f64(0.15)),$logical5408?(rand(scene_fr_1142,9.0) > f64(0.15)):false))sparkle(scene_p_1110,scene_x_1134,scene_y_1136,round((f64(((f64(5.0) + f64((f64(3.0) * f64(scene_fl_1144)))))) * f64(scene_die_1146))),$get5409(scene_C_1026,6.0),$get5410(scene_C_1026,4.0),(f64(0.5) * f64(scene_die_1146)));
scene_p_1110.glow(scene_x_1134,scene_y_1136,(f64(70.0) * f64(((f64(0.6) + f64((f64(0.4) * f64(scene_die_1146))))))),$get5411(scene_C_1026,3.0),(f64((f64(0.55) * f64(scene_fl_1144))) * f64(scene_die_1146)));
scene_p_1110.glow(scene_x_1134,scene_y_1136,22.0,$get5412(scene_C_1026,4.0),(f64((f64(0.5) * f64(scene_fl_1144))) * f64(scene_die_1146)));
scene_p_1110.glow(scene_x_1134,scene_y_1136,6.0,WHITE,(f64(0.35) * f64(scene_die_1146)));}
scene_lights_1041.draw();}
function scene_fn1130(scene_u_1131:f64=NaN):f64{return (((scene_u_1131 < f64(0.3))?$get5413(scene_C_1026,6.0):((scene_u_1131 < f64(0.7))?$get5414(scene_C_1026,4.0):$get5415(scene_C_1026,3.0))));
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
let support_PF_615:Record1720=$object5416(1.0,2.0,4.0);
let support_B_617:Record1732=$object5417(0.0,1.0,2.0);
let scene_RISE_1017:f64=0.85;let scene_BURN_1019:f64=3.1;
function $array5290(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5291():Record473{const r=new Record473();return r;}
function $get5293(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5294(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5296(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5300(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push5301(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5302():Record514{const r=new Record514();return r;}
function $get5304(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get5306(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object5308(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5311(a0:f64):Record1643{const r=new Record1643();r.v_length=a0;return r;}
function $from5313(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5315(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5316(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5317(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5319(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5320(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5321(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5322(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5323(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5324():Record2563{const r=new Record2563();return r;}
function $array5325(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5332(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5334(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5337():Record842{const r=new Record842();return r;}
function $store5343(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store5344(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store5345(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $get5349(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5352(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5353(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5354(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5355(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5356(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5357(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5358(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5359(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5360(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5361(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5363(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store5364(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $get5365(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5366(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5367(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3986{const r=new Record3986();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get5371(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5372(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5375(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5376(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5377(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5378(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5380(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5381(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5382(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5383(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5384(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64):Record3494|null{const r=new Record3494();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_warm=a8;r.v_rise=a9;return r;}
function $object5385(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record4205{const r=new Record4205();r.v_update=a0;r.v_draw=a1;return r;}
function $get5386(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5389(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Record3494|null{const r=new Record3494();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_b=a8;r.v_warm=a9;r.v_rise=a10;r.v_drag=a11;r.v_grow=a12;return r;}
function $get5391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5392(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64):Record3494|null{const r=new Record3494();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_warm=a8;r.v_rise=a9;r.v_drag=a10;return r;}
function $object5394(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64):Record3494|null{const r=new Record3494();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_b=a8;r.v_warm=a9;r.v_rise=a10;r.v_drag=a11;r.v_grow=a12;return r;}
function $object5399(a0:f64,a1:f64,a2:f64):Record842{const r=new Record842();r.v_dens=a0;r.v_max=a1;r.v_lit=a2;return r;}
function $get5401(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5402(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5404(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5405(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5406(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5407(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5409(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5410(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5411(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5412(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5414(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5415(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5416(a0:f64,a1:f64,a2:f64):Record1720{const r=new Record1720();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5417(a0:f64,a1:f64,a2:f64):Record1732{const r=new Record1732();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5419(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1777|null,a12:f64,a13:f64):Record1777|null{const r=new Record1777();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5421(a:Array<Record1777|null>,i:f64):Record1777|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1777>(0);}
function $array5428(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5430(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5431(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5432(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5433(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5435():Record1742{const r=new Record1742();return r;}
function $object5437(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Record3494|null):Record3494|null{const r=new Record3494();r.v_vx=a0;r.v_vy=a1;r.v_drag=a2;r.v_rise=a3;r.v_grow=a4;r.v_curl=a5;r.v_a=a6;r.v_b=a7;r.v_warm=a8;r.v_delay=a9;r.v_age=a10;r.v_seed=a11;if(!isNaN(a12!.v_vx)){r.v_vx=a12!.v_vx;}if(!isNaN(a12!.v_vy)){r.v_vy=a12!.v_vy;}if(!isNaN(a12!.v_drag)){r.v_drag=a12!.v_drag;}if(!isNaN(a12!.v_rise)){r.v_rise=a12!.v_rise;}if(!isNaN(a12!.v_grow)){r.v_grow=a12!.v_grow;}if(!isNaN(a12!.v_curl)){r.v_curl=a12!.v_curl;}if(!isNaN(a12!.v_a)){r.v_a=a12!.v_a;}if(!isNaN(a12!.v_b)){r.v_b=a12!.v_b;}if(!isNaN(a12!.v_warm)){r.v_warm=a12!.v_warm;}if(!isNaN(a12!.v_delay)){r.v_delay=a12!.v_delay;}if(!isNaN(a12!.v_age)){r.v_age=a12!.v_age;}if(!isNaN(a12!.v_seed)){r.v_seed=a12!.v_seed;}if(!isNaN(a12!.v_life)){r.v_life=a12!.v_life;}if(!isNaN(a12!.v_x)){r.v_x=a12!.v_x;}if(!isNaN(a12!.v_y)){r.v_y=a12!.v_y;}if(!isNaN(a12!.v_r0)){r.v_r0=a12!.v_r0;}if(!isNaN(a12!.v_r1)){r.v_r1=a12!.v_r1;}return r;}
function $get5439(a:Array<Record3494|null>,i:f64):Record3494|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record3494>(0);}
function $object5442(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record2989{const r=new Record2989();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_a=a3;r.v_b=a4;r.v_w=a5;return r;}
let savedFx:Record4205=changetype<Record4205>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1151();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_smoke=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30])))];o.v_height=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1015(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
