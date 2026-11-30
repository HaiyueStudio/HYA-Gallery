// Native port of projectiles/muzzle-shotgun; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1764{v_length:f64=NaN;}
class Record2684{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3110{v_x:f64=NaN;v_r:f64=NaN;v_y:f64=NaN;v_a:f64=NaN;v_b:f64=NaN;v_w:f64=NaN;}
class Record846{v_dens:f64=NaN;v_max:f64=NaN;v_clip:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);v_lit:f64=NaN;}
class Record1020{v_len:f64=NaN;v_wid:f64=NaN;v_off:f64=NaN;v_a:f64=NaN;v_core:f64=NaN;}
class Record4441{v_x:f64=NaN;v_y:f64=NaN;v_a:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_hit:f64=NaN;}
class Record1269{v_palette:Array<f64>=changetype<Array<f64>>(0);v_smoke:Array<f64>=changetype<Array<f64>>(0);v_shell:Array<f64>=changetype<Array<f64>>(0);v_height:f64=NaN;v_seed:f64=NaN;}
class Record4814{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record4859{v_length:f64=NaN;}
class Record4873{v_length:f64=NaN;}
class Record4879{v_a:f64=NaN;v_v:f64=NaN;v_d0:f64=NaN;}
class Record3615{v_vx:f64=NaN;v_vy:f64=NaN;v_drag:f64=NaN;v_rise:f64=NaN;v_grow:f64=NaN;v_curl:f64=NaN;v_a:f64=NaN;v_b:f64=NaN;v_warm:f64=NaN;v_delay:f64=NaN;v_age:f64=NaN;v_seed:f64=NaN;v_life:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;}
class Record5193{v_t0:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_va:f64=NaN;v_a0:f64=NaN;}
class Record5232{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class619{v_list:Array<Record1898|null>=changetype<Array<Record1898|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record1863=$object6190()){(this.v_list = []);
(this.v_ground = ($nullish6191=support_opts_625.v_ground,($nullish6191==null?(support_fn628):$nullish6191)));}
add(support_b_635:Record1898|null=changetype<Record1898>(0)):void{let support_life_637:f64=($nullish6173=support_b_635!.v_life,(isNaN($nullish6173)?1.0:$nullish6173));
this.v_list.push($object6174(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record1898|null=$get6176(this.v_list,support_i_649);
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
if(($logical6178=($logical6177=(support_b_651!.v_g <= f64(0.0)),$logical6177?true:(support_b_651!.v_y < f64(support_floor_653))),$logical6178?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical6179=(support_b_651!.v_bounce > f64(0.0)),$logical6179?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items6180=this.v_list;for(let $i6181:i32=0;$i6181<$items6180.length;$i6181++){let support_b_663:Record1898|null=$items6180[$i6181];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array6183(((($nullish6184=support_b_663!.v_ramp,($nullish6184==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish6184))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get6185(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get6186(support_R_673,(f64(support_n_675) - f64(1.0))):$get6187(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get6188(support_R_673,(f64(support_n_675) - f64(3.0))):$get6189(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class shared_Class938{v_R:Rng=changetype<Rng>(0);v_list:Array<Record3615|null>=changetype<Array<Record3615|null>>(0);v_t:f64=NaN;constructor(shared_rng_944:Rng=changetype<Rng>(0)){(this.v_R = shared_rng_944);
(this.v_list = []);
(this.v_t = 0.0);}
add(shared_q_951:Record3615|null=changetype<Record3615>(0)):void{this.v_list.push($object6192(0.0,0.0,2.5,12.0,2.0,0.0,0.6,0.85,0.0,0.0,0.0,(f64(this.v_R.next()) * f64(100.0)),shared_q_951));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_961:f64=NaN):void{(this.v_t += shared_dt_961);
{let shared_i_963:f64=(f64(this.v_list.length) - f64(1.0));for(;(shared_i_963 >= f64(0.0));shared_i_963--){let shared_q_965:Record3615|null=$get6194(this.v_list,shared_i_963);
if((shared_q_965!.v_delay > f64(0.0))){(shared_q_965!.v_delay -= shared_dt_961);
continue;}
if((((shared_q_965!.v_age += shared_dt_961)) >= f64(shared_q_965!.v_life))){this.v_list.splice(i32(shared_i_963),i32(1.0));
continue;}
if(truth(shared_q_965!.v_curl)){let shared_c_967:f64=cos((f64(shared_q_965!.v_curl) * f64(shared_dt_961)));let shared_s_969:f64=sin((f64(shared_q_965!.v_curl) * f64(shared_dt_961)));let shared_vx_971:f64=shared_q_965!.v_vx;
(shared_q_965!.v_vx = (f64((f64(shared_vx_971) * f64(shared_c_967))) - f64((f64(shared_q_965!.v_vy) * f64(shared_s_969)))));
(shared_q_965!.v_vy = (f64((f64(shared_vx_971) * f64(shared_s_969))) + f64((f64(shared_q_965!.v_vy) * f64(shared_c_967)))));}
(shared_q_965!.v_vy -= (f64(shared_q_965!.v_rise) * f64(shared_dt_961)));
(shared_q_965!.v_vx += (f64((f64(sin((f64((f64(this.v_t) * f64(1.3))) + f64(shared_q_965!.v_seed)))) * f64(8.0))) * f64(shared_dt_961)));
(shared_q_965!.v_vx -= (f64((f64(shared_q_965!.v_vx) * f64(shared_q_965!.v_drag))) * f64(shared_dt_961)));
(shared_q_965!.v_vy -= (f64((f64(shared_q_965!.v_vy) * f64(shared_q_965!.v_drag))) * f64(shared_dt_961)));
(shared_q_965!.v_x += (f64(shared_q_965!.v_vx) * f64(shared_dt_961)));
(shared_q_965!.v_y += (f64(shared_q_965!.v_vy) * f64(shared_dt_961)));}}}
puffs():Array<Record3110>{let shared_out_978:Array<Record3110>=[];
{const $items6195=this.v_list;for(let $i6196:i32=0;$i6196<$items6195.length;$i6196++){let shared_q_980:Record3615|null=$items6195[$i6196];{if((shared_q_980!.v_delay > f64(0.0)))continue;
let shared_k_982:f64=(f64(shared_q_980!.v_age) / f64(shared_q_980!.v_life));
shared_out_978.push($object6197(shared_q_980!.v_x,shared_q_980!.v_y,(f64(shared_q_980!.v_r0) + f64((f64(((f64(shared_q_980!.v_r1) - f64(shared_q_980!.v_r0)))) * f64(((f64(1.0) - f64(exp((f64(-(shared_q_980!.v_grow)) * f64(shared_q_980!.v_age)))))))))),(f64((f64(shared_q_980!.v_a) * f64(Math.min(1.0,(f64(shared_q_980!.v_age) * f64(30.0)))))) * f64(pow((f64(1.0) - f64(shared_k_982)),1.3))),(f64(shared_q_980!.v_b) * f64(((f64(1.0) - f64((f64(shared_k_982) * f64(0.5))))))),(f64(shared_q_980!.v_warm) * f64(exp((f64(-(shared_q_980!.v_age)) * f64(5.0)))))));}}}
return shared_out_978;
return changetype<Array<Record3110>>(0);}}
class Record1841{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1853{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1898{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1863{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical6006:bool=false;
let $logical6015:f64=NaN;
let $logical6016:f64=NaN;
let $logical6035:bool=false;
let $nullish6043:f64=NaN;
let $nullish6044:f64=NaN;
let $logical6045:bool=false;
let $logical6046:bool=false;
let $logical6047:bool=false;
let $logical6048:bool=false;
let $logical6050:bool=false;
let $logical6052:bool=false;
let $logical6053:bool=false;
let $logical6063:bool=false;
let $logical6064:bool=false;
let $logical6065:bool=false;
let $logical6067:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let $logical6068:bool=false;
let $logical6079:bool=false;
let $logical6088:bool=false;
let $logical6089:bool=false;
let $logical6144:bool=false;
let $logical6151:bool=false;
let $nullish6173:f64=NaN;
let $logical6177:bool=false;
let $logical6178:bool=false;
let $logical6179:bool=false;
let $nullish6182:Array<f64>=changetype<Array<f64>>(0);
let $nullish6184:Array<f64>=changetype<Array<f64>>(0);
let $nullish6191:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_t_1223:f64=NaN;
let scene_shell_1221:Record5193=changetype<Record5193>(0);
let scene_pellets_1196:Array<Record4879>=changetype<Array<Record4879>>(0);
let scene_jit_1191:Array<f64>=changetype<Array<f64>>(0);
let scene_right_1189:f64=NaN;
let scene_smoke_1187:shared_Class938=changetype<shared_Class938>(0);
let scene_ps_1182:Particles=changetype<Particles>(0);
let scene_R_1180:Rng=changetype<Rng>(0);
let scene_MY_1178:f64=NaN;
let scene_SH_1174:Array<f64>=changetype<Array<f64>>(0);
let scene_SM_1172:Array<f64>=changetype<Array<f64>>(0);
let scene_F_1170:Array<f64>=changetype<Array<f64>>(0);
let shared_ext_1050:f64=NaN;
let shared_s_1048:f64=NaN;
let shared_c_1046:f64=NaN;
let shared_seed_1044:f64=NaN;
let shared_C_1043:Array<f64>=changetype<Array<f64>>(0);
let shared_L_1042:Array<Record1020>=changetype<Array<Record1020>>(0);
let shared_y_1040:f64=NaN;
let shared_x_1039:f64=NaN;
let shared_n_905:f64=NaN;
let shared_B_903:Float32Array=changetype<Float32Array>(0);
let shared_F_881:Float32Array=changetype<Float32Array>(0);
let shared_L_879:Float32Array=changetype<Float32Array>(0);
let shared_D_877:Float32Array=changetype<Float32Array>(0);
let shared_H_875:f64=NaN;
let shared_W_873:f64=NaN;
let shared_Y0_865:f64=NaN;
let shared_X0_863:f64=NaN;
let shared_lit_861:f64=NaN;
let shared_clip_859:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_max_857:f64=NaN;
let shared_dens_855:f64=NaN;
let shared_WR_853:Array<f64>=changetype<Array<f64>>(0);
let shared_R_852:Array<f64>=changetype<Array<f64>>(0);
let shared_p_850:Writer=changetype<Writer>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical6006=(numbers_t_415 <= f64(numbers_t0_416)),$logical6006?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array6007((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object6008()):Array<Array<f64>|null>{const $bind6009:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind6009.v_jag)?0.22:$bind6009.v_jag);let shape_depth_485:f64=(isNaN($bind6009.v_depth)?5.0:$bind6009.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get6010(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind6012:Array<f64>|null=$get6011(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind6012![0];let shape_ay_498:f64=$bind6012![1];const $bind6014:Array<f64>|null=$get6013(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind6014![0];let shape_by_503:f64=$bind6014![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push6018(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical6015=shape_L_509,truth($logical6015)?$logical6015:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical6016=shape_L_509,truth($logical6016)?$logical6016:1.0)))))) * f64(shape_off_511))))],$get6017(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object6019()):Array<Array<Array<f64>|null>>{const $bind6020:Record514=$arg2;let shape_count_521:f64=(isNaN($bind6020.v_count)?3.0:$bind6020.v_count);let shape_len_523:f64=(isNaN($bind6020.v_len)?20.0:$bind6020.v_len);let shape_jag_525:f64=(isNaN($bind6020.v_jag)?0.3:$bind6020.v_jag);let shape_spread_527:f64=(isNaN($bind6020.v_spread)?0.9:$bind6020.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind6022:Array<f64>|null=$get6021(shape_path_519,shape_i_533);let shape_x_536:f64=$bind6022![0];let shape_y_538:f64=$bind6022![1];const $bind6024:Array<f64>|null=$get6023(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind6024![0];let shape_py_543:f64=$bind6024![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object6025(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from6030(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array6032((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get6033(support_R_707,(f64(support_n_709) - f64(2.0))):$get6034(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical6035=(support_r_739 <= f64(0.0)),$logical6035?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array6036((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get6037(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get6038(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get6039(support_R_750,(f64(support_n_752) - f64(3.0))):$get6040(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2684=$object6041()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array6042((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish6043=support_opts_786.v_a,(isNaN($nullish6043)?1.0:$nullish6043));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish6044=support_opts_786.v_glint,(isNaN($nullish6044)?-(1.0):$nullish6044));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical6048=($logical6046=($logical6045=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical6045?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical6046?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical6048?true:(($logical6047=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical6047?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get6049(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical6050=(support_glint_805 >= f64(0.0)),$logical6050?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get6051(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical6053=($logical6052=(support_u_816 >= f64(0.0)),$logical6052?(support_u_816 <= f64(1.0)):false),$logical6053?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_cloud_836($arg0:Writer=changetype<Writer>(0),shared_list_851:Array<Record3110>=changetype<Array<Record3110>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:Array<f64>=changetype<Array<f64>>(0),$arg4:Record846=$object6054()):void{shared_p_850=$arg0;shared_R_852=$arg2;shared_WR_853=$arg3;const $bind6055:Record846=$arg4;shared_dens_855=(isNaN($bind6055.v_dens)?1.5:$bind6055.v_dens);shared_max_857=(isNaN($bind6055.v_max)?0.86:$bind6055.v_max);shared_clip_859=$bind6055.v_clip;shared_lit_861=(isNaN($bind6055.v_lit)?1.0:$bind6055.v_lit);if(!(truth(shared_list_851.length)))return;
shared_X0_863=Infinity;shared_Y0_865=Infinity;let shared_X1_867:f64=-(Infinity);let shared_Y1_869:f64=-(Infinity);
{const $items6056=shared_list_851;for(let $i6057:i32=0;$i6057<$items6056.length;$i6057++){let shared_q_871:Record3110=$items6056[$i6057];{(shared_X0_863 = Math.min(shared_X0_863,Math.floor((f64(shared_q_871.v_x) - f64(shared_q_871.v_r)))));
(shared_X1_867 = Math.max(shared_X1_867,Math.ceil((f64(shared_q_871.v_x) + f64(shared_q_871.v_r)))));
(shared_Y0_865 = Math.min(shared_Y0_865,Math.floor((f64(shared_q_871.v_y) - f64(shared_q_871.v_r)))));
(shared_Y1_869 = Math.max(shared_Y1_869,Math.ceil((f64(shared_q_871.v_y) + f64(shared_q_871.v_r)))));}}}
shared_W_873=(f64((f64(shared_X1_867) - f64(shared_X0_863))) + f64(3.0));shared_H_875=(f64((f64(shared_Y1_869) - f64(shared_Y0_865))) + f64(3.0));shared_D_877=new Float32Array(i32((f64(shared_W_873) * f64(shared_H_875))));shared_L_879=new Float32Array(i32((f64(shared_W_873) * f64(shared_H_875))));shared_F_881=new Float32Array(i32((f64(shared_W_873) * f64(shared_H_875))));
(shared_X0_863-- , shared_Y0_865--);
{const $items6058=shared_list_851;for(let $i6059:i32=0;$i6059<$items6058.length;$i6059++){let shared_q_883:Record3110=$items6058[$i6059];{let shared_r_885:f64=shared_q_883.v_r;let shared_r2_887:f64=(f64(shared_r_885) * f64(shared_r_885));
{let shared_y_889:f64=Math.floor((f64(shared_q_883.v_y) - f64(shared_r_885)));for(;(shared_y_889 <= f64(Math.ceil((f64(shared_q_883.v_y) + f64(shared_r_885)))));shared_y_889++){let shared_dy_891:f64=(f64((f64(shared_y_889) + f64(0.5))) - f64(shared_q_883.v_y));
{let shared_x_893:f64=Math.floor((f64(shared_q_883.v_x) - f64(shared_r_885)));for(;(shared_x_893 <= f64(Math.ceil((f64(shared_q_883.v_x) + f64(shared_r_885)))));shared_x_893++){let shared_dx_895:f64=(f64((f64(shared_x_893) + f64(0.5))) - f64(shared_q_883.v_x));let shared_d2_897:f64=(f64(((f64((f64(shared_dx_895) * f64(shared_dx_895))) + f64((f64(shared_dy_891) * f64(shared_dy_891)))))) / f64(shared_r2_887));
if((shared_d2_897 >= f64(1.0)))continue;
let shared_k_899:f64=(f64(Math.sqrt((f64(1.0) - f64(shared_d2_897)))) * f64(shared_q_883.v_a));let shared_i_901:f64=(f64((f64(((f64(shared_y_889) - f64(shared_Y0_865)))) * f64(shared_W_873))) + f64(((f64(shared_x_893) - f64(shared_X0_863)))));
$store6060(shared_D_877,shared_i_901,shared_k_899);
$store6061(shared_L_879,shared_i_901,(f64(shared_k_899) * f64(shared_q_883.v_b)));
$store6062(shared_F_881,shared_i_901,(f64((f64(shared_k_899) * f64(shared_q_883.v_w))) * f64(((f64(0.5) + f64((f64(0.5) * f64(clamp((f64(0.5) + f64((f64(shared_dx_895) / f64(shared_r_885)))))))))))));}}}}}}}
shared_B_903=shared_blur_838(shared_blur_838(shared_D_877,shared_W_873,shared_H_875,1.0,2.0),shared_W_873,shared_H_875,shared_W_873,2.0);shared_n_905=shared_R_852.length;
shared_p_850.each((f64(shared_X0_863) + f64(1.0)),(f64(shared_Y0_865) + f64(1.0)),(f64(shared_X1_867) + f64(1.0)),(f64(shared_Y1_869) + f64(1.0)),shared_fn912);}
function shared_fn912(shared_lx_913:f64=NaN,shared_ly_914:f64=NaN,shared_sx_915:f64=NaN,shared_sy_916:f64=NaN):void{let shared_cx_918:f64=(f64(Math.floor(shared_lx_913)) - f64(shared_X0_863));let shared_cy_920:f64=(f64(Math.floor(shared_ly_914)) - f64(shared_Y0_865));
if(($logical6065=($logical6064=($logical6063=(shared_cx_918 < f64(1.0)),$logical6063?true:(shared_cy_920 < f64(1.0))),$logical6064?true:(shared_cx_918 >= f64((f64(shared_W_873) - f64(1.0))))),$logical6065?true:(shared_cy_920 >= f64((f64(shared_H_875) - f64(1.0))))))return;
let shared_i_922:f64=(f64((f64(shared_cy_920) * f64(shared_W_873))) + f64(shared_cx_918));let shared_d_924:f64=$get6066(shared_D_877,shared_i_922);
if(($logical6068=(shared_d_924 < f64(0.05)),$logical6068?true:(($logical6067=shared_clip_859,(changetype<usize>($logical6067)!=0)?!(truth(shared_clip_859(shared_lx_913,shared_ly_914))):false))))return;
let shared_a_926:f64=Math.min(shared_max_857,(f64(Math.ceil((f64(((f64(1.0) - f64(exp((f64(-(shared_d_924)) * f64(shared_dens_855))))))) * f64(6.0)))) / f64(6.0)));
if((shared_a_926 < f64(0.15)))return;
let shared_gy_928:f64=(f64($get6069(shared_B_903,(f64(shared_i_922) + f64(shared_W_873)))) - f64($get6070(shared_B_903,(f64(shared_i_922) - f64(shared_W_873)))));let shared_gx_930:f64=(f64($get6071(shared_B_903,(f64(shared_i_922) + f64(1.0)))) - f64($get6072(shared_B_903,(f64(shared_i_922) - f64(1.0)))));let shared_up_932:f64=clamp((f64(0.5) + f64((f64((f64(Math.atan((f64(((f64((f64(shared_gy_928) * f64(0.9))) + f64((f64(shared_gx_930) * f64(0.35)))))) / f64(((f64((f64($get6073(shared_B_903,shared_i_922)) * f64(0.16))) + f64(0.03))))))) * f64(0.42))) * f64(shared_lit_861)))));
let shared_w_934:f64=(f64($get6074(shared_F_881,shared_i_922)) / f64(shared_d_924));let shared_j_936:f64=clamp(round((f64((f64((f64((f64(((f64($get6075(shared_L_879,shared_i_922)) / f64(shared_d_924)))) * f64(((f64(0.3) + f64((f64(0.7) * f64(shared_up_932)))))))) * f64(((f64(shared_n_905) - f64(1.0)))))) + f64(0.25))) + f64((f64(shared_w_934) * f64(1.5))))),0.0,(f64(shared_n_905) - f64(1.0)));
shared_p_850.blendPx(shared_sx_915,shared_sy_916,((shared_w_934 > f64(0.03))?mix($get6076(shared_R_852,shared_j_936),$get6077(shared_WR_853,shared_j_936),Math.min(0.9,(f64(Math.ceil((f64(shared_w_934) * f64(10.0)))) / f64(10.0)))):$get6078(shared_R_852,shared_j_936)),shared_a_926);}
function shared_blur_838(shared_src_991:Float32Array=changetype<Float32Array>(0),shared_w_992:f64=NaN,shared_h_993:f64=NaN,shared_step_994:f64=NaN,shared_r_995:f64=NaN):Float32Array{let shared_out_997:Float32Array=new Float32Array(i32(shared_src_991.length));let shared_n_999:f64=((shared_step_994 == 1.0)?shared_w_992:shared_h_993);let shared_lines_1001:f64=((shared_step_994 == 1.0)?shared_h_993:shared_w_992);let shared_k_1003:f64=(f64(1.0) / f64(((f64((f64(2.0) * f64(shared_r_995))) + f64(1.0)))));
{let shared_l_1005:f64=0.0;for(;(shared_l_1005 < f64(shared_lines_1001));shared_l_1005++){let shared_base_1007:f64=((shared_step_994 == 1.0)?(f64(shared_l_1005) * f64(shared_w_992)):shared_l_1005);
let shared_acc_1009:f64=0.0;
{let shared_j_1011:f64=-(shared_r_995);for(;(shared_j_1011 <= f64(shared_r_995));shared_j_1011++)(shared_acc_1009 += (($logical6079=(shared_j_1011 >= f64(0.0)),$logical6079?(shared_j_1011 < f64(shared_n_999)):false)?$get6080(shared_src_991,(f64(shared_base_1007) + f64((f64(shared_j_1011) * f64(shared_step_994))))):0.0));}
{let shared_j_1013:f64=0.0;for(;(shared_j_1013 < f64(shared_n_999));shared_j_1013++){$store6081(shared_out_997,(f64(shared_base_1007) + f64((f64(shared_j_1013) * f64(shared_step_994)))),(f64(shared_acc_1009) * f64(shared_k_1003)));
let shared_a_1015:f64=(f64(shared_j_1013) - f64(shared_r_995));let shared_b_1017:f64=(f64((f64(shared_j_1013) + f64(shared_r_995))) + f64(1.0));
if((shared_a_1015 >= f64(0.0)))(shared_acc_1009 -= $get6082(shared_src_991,(f64(shared_base_1007) + f64((f64(shared_a_1015) * f64(shared_step_994))))));
if((shared_b_1017 < f64(shared_n_999)))(shared_acc_1009 += $get6083(shared_src_991,(f64(shared_base_1007) + f64((f64(shared_b_1017) * f64(shared_step_994))))));}}}}
return shared_out_997;
return changetype<Float32Array>(0);}
function shared_fn1024(shared_l_1025:Record1020=changetype<Record1020>(0),shared_u_1026:f64=NaN):f64{let shared_k_1028:f64=(f64(shared_u_1026) / f64(shared_l_1025.v_len));
return (f64((f64(shared_l_1025.v_wid) * f64(pow(Math.max(0.0,(f64(1.0) - f64(shared_k_1028))),0.8)))) * f64(Math.min(1.0,(f64(0.45) + f64((f64(shared_k_1028) * f64(3.0)))))));
return NaN;}
function shared_flash_840(shared_p_1038:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,shared_a_1041:f64=NaN,$arg4:Array<Record1020>=changetype<Array<Record1020>>(0),$arg5:Array<f64>=changetype<Array<f64>>(0),$arg6:f64=NaN):f64{shared_x_1039=$arg1;shared_y_1040=$arg2;shared_L_1042=$arg4;shared_C_1043=$arg5;shared_seed_1044=$arg6;shared_c_1046=cos(shared_a_1041);shared_s_1048=sin(shared_a_1041);
shared_ext_1050=2.0;
{const $items6084=shared_L_1042;for(let $i6085:i32=0;$i6085<$items6084.length;$i6085++){let shared_l_1052:Record1020=$items6084[$i6085];(shared_ext_1050 = Math.max(shared_ext_1050,(f64((f64(shared_l_1052.v_off) + f64(shared_l_1052.v_len))) + f64(2.0))));}}
shared_p_1038.shade((f64(shared_x_1039) - f64(shared_ext_1050)),(f64(shared_y_1040) - f64(shared_ext_1050)),(f64(shared_x_1039) + f64(shared_ext_1050)),(f64(shared_y_1040) + f64(shared_ext_1050)),shared_fn1057);
return shared_ext_1050;
return NaN;}
function shared_fn1057(shared_px_1058:f64=NaN,shared_py_1059:f64=NaN,$arg2:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_1061:f64=(f64(shared_px_1058) - f64(shared_x_1039));let shared_dy_1063:f64=(f64(shared_py_1059) - f64(shared_y_1040));let shared_along_1065:f64=(f64((f64(shared_dx_1061) * f64(shared_c_1046))) + f64((f64(shared_dy_1063) * f64(shared_s_1048))));let shared_across_1067:f64=(f64((f64(-(shared_dx_1061)) * f64(shared_s_1048))) + f64((f64(shared_dy_1063) * f64(shared_c_1046))));
let shared_m_1069:f64=-(9.0);let shared_hot_1071:bool=false;let shared_warm_1073:bool=false;
{const $items6086=shared_L_1042;for(let $i6087:i32=0;$i6087<$items6086.length;$i6087++){let shared_l_1075:Record1020=$items6086[$i6087];{let shared_ca_1077:f64=cos(shared_l_1075.v_a);let shared_sa_1079:f64=sin(shared_l_1075.v_a);let shared_lu_1081:f64=(f64((f64(((f64(shared_along_1065) - f64(shared_l_1075.v_off)))) * f64(shared_ca_1077))) + f64((f64(shared_across_1067) * f64(shared_sa_1079))));let shared_lv_1083:f64=(f64((f64(-(((f64(shared_along_1065) - f64(shared_l_1075.v_off))))) * f64(shared_sa_1079))) + f64((f64(shared_across_1067) * f64(shared_ca_1077))));
if(($logical6088=(shared_lu_1081 < f64(-(1.5))),$logical6088?true:(shared_lu_1081 > f64((f64(shared_l_1075.v_len) + f64(1.0))))))continue;
let shared_r_1085:f64=shared_profile_1019(shared_l_1075,Math.max(0.0,shared_lu_1081));let shared_mm_1087:f64=(f64(shared_r_1085) - f64(Math.abs(shared_lv_1083)));
if((shared_mm_1087 > f64(shared_m_1069)))(shared_m_1069 = shared_mm_1087);
if(($logical6089=(shared_lu_1081 < f64((f64(shared_l_1075.v_len) * f64(shared_l_1075.v_core)))),$logical6089?(Math.abs(shared_lv_1083) <= f64((f64(shared_r_1085) * f64(0.5)))):false))(shared_hot_1071 = true);
if((shared_mm_1087 > f64((f64(shared_r_1085) * f64(0.4)))))(shared_warm_1073 = true);}}}
let shared_dm_1089:f64=(f64(1.6) - f64(hypot((f64(shared_along_1065) - f64(0.5)),shared_across_1067)));
if((shared_dm_1089 > f64(shared_m_1069)))(shared_m_1069 = shared_dm_1089);
if((shared_dm_1089 > f64(0.6)))(shared_hot_1071 = true);
(shared_m_1069 += (f64((f64(((f64(rand((f64((f64(Math.floor(shared_px_1058)) * f64(73.0))) + f64((f64(Math.floor(shared_py_1059)) * f64(151.0)))),shared_seed_1044)) - f64(0.5)))) * f64(0.5))) * f64(Math.min(1.0,(f64(shared_ext_1050) / f64(14.0))))));
if((shared_m_1069 < f64(-(0.85))))return NaN;
return ((shared_m_1069 < f64(0.0))?$get6090(shared_C_1043,3.0):(shared_hot_1071?$get6091(shared_C_1043,0.0):(shared_warm_1073?$get6092(shared_C_1043,1.0):$get6093(shared_C_1043,2.0))));
return NaN;}
function shared_casing_842(shared_x_1103:f64=NaN,shared_y_1104:f64=NaN,shared_vx_1105:f64=NaN,shared_vy_1106:f64=NaN,shared_va_1107:f64=NaN,shared_age_1108:f64=NaN,shared_g_1109:f64=NaN,shared_floor_1110:f64=NaN,shared_bounce_1111:f64=0.42,shared_a0_1112:f64=0.0):Record4441{let shared_t0_1114:f64=0.0;let shared_a_1116:f64=shared_a0_1112;let shared_hit_1118:f64=-(1.0);
{let shared_n_1120:f64=0.0;for(;(shared_n_1120 < f64(6.0));shared_n_1120++){let shared_d_1122:f64=(f64(shared_floor_1110) - f64(shared_y_1104));let shared_T_1124:f64=(f64(((f64(-(shared_vy_1106)) + f64(Math.sqrt(Math.max(0.0,(f64((f64(shared_vy_1106) * f64(shared_vy_1106))) + f64((f64((f64(2.0) * f64(shared_g_1109))) * f64(shared_d_1122)))))))))) / f64(shared_g_1109));
if(((f64(shared_age_1108) - f64(shared_t0_1114)) < f64(shared_T_1124))){let shared_u_1126:f64=(f64(shared_age_1108) - f64(shared_t0_1114));
return $object6094((f64(shared_x_1103) + f64((f64(shared_vx_1105) * f64(shared_u_1126)))),(f64((f64(shared_y_1104) + f64((f64(shared_vy_1106) * f64(shared_u_1126))))) + f64((f64((f64((f64(0.5) * f64(shared_g_1109))) * f64(shared_u_1126))) * f64(shared_u_1126)))),(f64(shared_a_1116) + f64((f64(shared_va_1107) * f64(shared_u_1126)))),false,shared_hit_1118);}
(shared_x_1103 += (f64(shared_vx_1105) * f64(shared_T_1124)));
(shared_a_1116 += (f64(shared_va_1107) * f64(shared_T_1124)));
(shared_t0_1114 += shared_T_1124);
(shared_hit_1118 = (f64(shared_age_1108) - f64(shared_t0_1114)));
let shared_vin_1128:f64=(f64(shared_vy_1106) + f64((f64(shared_g_1109) * f64(shared_T_1124))));
(shared_y_1104 = shared_floor_1110);
if(((f64(shared_vin_1128) * f64(shared_bounce_1111)) < f64(45.0))){let shared_u_1130:f64=(f64(shared_age_1108) - f64(shared_t0_1114));let shared_k_1132:f64=7.0;let shared_s_1134:f64=(f64(((f64(1.0) - f64(exp((f64(-(shared_k_1132)) * f64(shared_u_1130))))))) / f64(shared_k_1132));
return $object6095((f64(shared_x_1103) + f64((f64((f64(shared_vx_1105) * f64(0.6))) * f64(shared_s_1134)))),shared_floor_1110,(f64(round((f64(shared_a_1116) / f64(Math.PI)))) * f64(Math.PI)),true,shared_hit_1118);}
(shared_vy_1106 = (f64(-(shared_vin_1128)) * f64(shared_bounce_1111)));
(shared_vx_1105 *= 0.55);
(shared_va_1107 *= 0.6);}}
return $object6096(shared_x_1103,shared_floor_1110,(f64(round((f64(shared_a_1116) / f64(Math.PI)))) * f64(Math.PI)),true,shared_hit_1118);
return changetype<Record4441>(0);}
function scene_fan_1136(scene_R_1146:Array<f64>=changetype<Array<f64>>(0),scene_f_1147:f64=NaN):Array<Record1020>{let scene_k_1149:f64=((scene_f_1147 == 1.0)?1.0:((scene_f_1147 == 2.0)?0.82:0.55));let scene_w_1151:f64=((scene_f_1147 == 1.0)?1.0:1.25);
let scene_L_1153:Array<Record1020>=[$object6097(0.5,0.0,(f64(11.0) * f64(scene_k_1149)),(f64(3.6) * f64(scene_w_1151)),0.5)];
{let scene_i_1155:f64=0.0;for(;(scene_i_1155 < f64(9.0));scene_i_1155++){let scene_u_1157:f64=(f64((f64(scene_i_1155) / f64(8.0))) - f64(0.5));let scene_a_1159:f64=(f64((f64(scene_u_1157) * f64(1.15))) + f64((f64($get6098(scene_R_1146,(f64(scene_i_1155) * f64(3.0)))) * f64(0.12))));let scene_len_1161:f64=(f64(((f64((f64(17.0) + f64((f64(11.0) * f64(((f64(1.0) - f64((f64(Math.abs(scene_u_1157)) * f64(1.4)))))))))) + f64((f64($get6099(scene_R_1146,(f64((f64(scene_i_1155) * f64(3.0))) + f64(1.0)))) * f64(7.0)))))) * f64(scene_k_1149));
scene_L_1153.push($object6100(2.0,scene_a_1159,scene_len_1161,(f64(((f64(1.7) + f64($get6101(scene_R_1146,(f64((f64(scene_i_1155) * f64(3.0))) + f64(2.0))))))) * f64(scene_w_1151)),((scene_f_1147 == 1.0)?0.32:0.0)));}}
if((scene_f_1147 == 1.0)){const $items6103=[-(1.0),1.0];for(let $i6104:i32=0;$i6104<$items6103.length;$i6104++){let scene_s_1163:f64=$items6103[$i6104];scene_L_1153.push($object6105(1.0,(f64(scene_s_1163) * f64(((f64(1.6) + f64((f64($get6106(scene_R_1146,(f64(27.0) + f64(f64(((scene_s_1163 > f64(0.0)))))))) * f64(0.4))))))),(f64(5.0) + f64((f64($get6107(scene_R_1146,29.0)) * f64(3.0)))),1.2,0.0));}}
return scene_L_1153;
return changetype<Array<Record1020>>(0);}
function scene_create_1138(scene_o_1168:Record1269=changetype<Record1269>(0)):Record5232{scene_F_1170=fit(scene_o_1168.v_palette,9.0);scene_SM_1172=fit(scene_o_1168.v_smoke,7.0);scene_SH_1174=fit(scene_o_1168.v_shell,5.0);let scene_H_1176:f64=scene_o_1168.v_height;scene_MY_1178=-(scene_H_1176);scene_R_1180=new Rng(scene_o_1168.v_seed);
scene_ps_1182=new Particles(scene_R_1180,scene_fn1185,[$get6114(scene_F_1170,7.0),$get6115(scene_F_1170,6.0),$get6116(scene_F_1170,4.0),$get6117(scene_F_1170,3.0)],0);scene_smoke_1187=new shared_Class938(scene_R_1180);
scene_right_1189=(f64((f64($get6118([160.0,88.0],0.0)) - f64($get6119([44.0,82.0],0.0)))) - f64(2.0));scene_jit_1191=$from6122(32.0,scene_fn1194);
scene_pellets_1196=$from6125(10.0,scene_fn1199);
{let scene_i_1201:f64=0.0;for(;(scene_i_1201 < f64(16.0));scene_i_1201++){let scene_a_1203:f64=scene_R_1180.range(-(0.55),0.55);let scene_sp_1205:f64=scene_R_1180.range(180.0,460.0);
scene_ps_1182.spawn(0.0,4.0,scene_MY_1178,(f64(cos(scene_a_1203)) * f64(scene_sp_1205)),(f64((f64(sin(scene_a_1203)) * f64(scene_sp_1205))) - f64(20.0)),scene_R_1180.range(0.08,0.3));}}
{let scene_i_1207:f64=0.0;for(;(scene_i_1207 < f64(7.0));scene_i_1207++){let scene_a_1209:f64=scene_R_1180.range(-(0.5),0.3);let scene_sp_1211:f64=scene_R_1180.range(70.0,200.0);
scene_ps_1182.spawn(7.0,4.0,scene_MY_1178,(f64(cos(scene_a_1209)) * f64(scene_sp_1211)),(f64(sin(scene_a_1209)) * f64(scene_sp_1211)),scene_R_1180.range(0.4,0.9),$get6126(scene_F_1170,5.0));}}
{let scene_i_1213:f64=0.0;for(;(scene_i_1213 < f64(26.0));scene_i_1213++){let scene_a_1215:f64=scene_R_1180.range(-(0.45),0.35);let scene_sp_1217:f64=(f64(scene_R_1180.range(60.0,230.0)) * f64((((scene_i_1213 < f64(8.0))?1.15:0.8))));
scene_smoke_1187.add($object6127((f64(4.0) + f64(scene_R_1180.range(0.0,4.0))),(f64(scene_MY_1178) + f64(scene_R_1180.range(-(1.5),1.5))),(f64(cos(scene_a_1215)) * f64(scene_sp_1217)),(f64(sin(scene_a_1215)) * f64(scene_sp_1217)),scene_R_1180.range(2.5,3.5),scene_R_1180.range(7.0,12.5),scene_R_1180.range(2.1,2.9),scene_R_1180.range(0.55,0.72),scene_R_1180.range(0.9,1.0),scene_R_1180.range(2.6,3.6),scene_R_1180.range(9.0,15.0),scene_R_1180.range(1.8,2.8),1.0,scene_R_1180.range(0.0,0.04)));}}
{let scene_i_1219:f64=0.0;for(;(scene_i_1219 < f64(6.0));scene_i_1219++)scene_smoke_1187.add($object6128(2.0,scene_MY_1178,scene_R_1180.range(15.0,50.0),-(scene_R_1180.range(10.0,25.0)),1.5,scene_R_1180.range(4.0,6.0),scene_R_1180.range(1.8,2.4),0.5,1.0,2.0,10.0,-(scene_R_1180.range(1.5,3.0)),0.6,(f64(0.08) + f64((f64(scene_i_1219) * f64(0.05))))));}
scene_shell_1221=$object6129(0.42,-(scene_R_1180.range(30.0,55.0)),-(scene_R_1180.range(110.0,150.0)),(f64(scene_R_1180.sign()) * f64(scene_R_1180.range(16.0,24.0))),scene_R_1180.range(0.0,6.28));
scene_t_1223=0.0;
return $object6130(scene_fn1227,scene_fn1231);
return changetype<Record5232>(0);}
function scene_fn1185($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1194():f64{return scene_R_1180.next();
return NaN;}
function scene_fn1199():Record4879{return ($object6131(scene_R_1180.range(-(0.13),0.13),scene_R_1180.range(900.0,1150.0),scene_R_1180.range(0.0,4.0)));
return changetype<Record4879>(0);}
function scene_fn1227(scene_dt_1228:f64=NaN):void{(scene_t_1223 += scene_dt_1228);
scene_ps_1182.update(scene_dt_1228);
scene_smoke_1187.update(scene_dt_1228);}
function scene_fn1231(scene_p_1232:Writer=changetype<Writer>(0)):void{let scene_pop_1234:f64=exp((f64(-(((f64(scene_t_1223) + f64(0.008))))) / f64(0.05)));let scene_list_1236:Array<Record3110>=scene_smoke_1187.puffs();
{const $items6132=scene_list_1236;for(let $i6133:i32=0;$i6133<$items6132.length;$i6133++){let scene_q_1238:Record3110=$items6132[$i6133];(scene_q_1238.v_w *= (f64(0.25) + f64((f64(scene_pop_1234) * f64(1.2)))));}}
shared_cloud_836(scene_p_1232,scene_list_1236,scene_SM_1172,[$get6134(scene_SM_1172,0.0),mix($get6135(scene_F_1170,1.0),$get6136(scene_SM_1172,1.0),0.5),mix($get6137(scene_F_1170,2.0),$get6138(scene_SM_1172,2.0),0.4),$get6139(scene_F_1170,3.0),$get6140(scene_F_1170,4.0),$get6141(scene_F_1170,5.0),$get6142(scene_F_1170,7.0)],$object6143(1.4,0.86,1.4));
if(($logical6144=(scene_t_1223 > f64(scene_shell_1221.v_t0)),$logical6144?(scene_t_1223 < f64((f64(3.2) - f64(0.05)))):false)){let scene_k_1240:Record4441=shared_casing_842(-(9.0),scene_MY_1178,scene_shell_1221.v_vx,scene_shell_1221.v_vy,scene_shell_1221.v_va,(f64(scene_t_1223) - f64(scene_shell_1221.v_t0)),850.0,-(1.0),0.35,scene_shell_1221.v_a0);let scene_ca_1242:f64=cos(scene_k_1240.v_a);let scene_sa_1244:f64=sin(scene_k_1240.v_a);let scene_fade_1246:f64=clamp((f64(((f64((f64(3.2) - f64(0.05))) - f64(scene_t_1223)))) / f64(0.3)));
{let scene_d_1248:f64=-(1.5);for(;(scene_d_1248 <= f64(1.5));(scene_d_1248 += 0.5))scene_p_1232.dot((f64(scene_k_1240.v_x) + f64((f64(scene_ca_1242) * f64(scene_d_1248)))),(f64((f64(scene_k_1240.v_y) + f64((f64(scene_sa_1244) * f64(scene_d_1248))))) - f64(0.5)),((scene_d_1248 > f64(0.8))?(((scene_d_1248 > f64(1.2))?$get6145(scene_SH_1174,4.0):$get6146(scene_SH_1174,3.0))):((scene_d_1248 > f64(-(0.6)))?$get6147(scene_SH_1174,2.0):$get6148(scene_SH_1174,1.0))),scene_fade_1246);}
{let scene_d_1250:f64=-(1.0);for(;(scene_d_1250 <= f64(1.0));(scene_d_1250 += 0.5))scene_p_1232.dot((f64((f64(scene_k_1240.v_x) + f64((f64(scene_ca_1242) * f64(scene_d_1250))))) - f64(scene_sa_1244)),(f64((f64((f64(scene_k_1240.v_y) + f64((f64(scene_sa_1244) * f64(scene_d_1250))))) + f64(scene_ca_1242))) - f64(0.5)),((scene_d_1250 > f64(0.6))?$get6149(scene_SH_1174,3.0):$get6150(scene_SH_1174,0.0)),scene_fade_1246);}
if(($logical6151=(scene_k_1240.v_hit >= f64(0.0)),$logical6151?(scene_k_1240.v_hit < f64(0.07)):false))scene_p_1232.glow(scene_k_1240.v_x,scene_k_1240.v_y,5.0,$get6152(scene_SH_1174,4.0),(f64(0.5) * f64(((f64(1.0) - f64((f64(scene_k_1240.v_hit) / f64(0.07))))))));}
if((scene_t_1223 < f64((f64(3.0) * f64(scene_F1_1140))))){let scene_f_1252:f64=((scene_t_1223 < f64(scene_F1_1140))?1.0:((scene_t_1223 < f64((f64(2.0) * f64(scene_F1_1140))))?2.0:3.0));
shared_flash_840(scene_p_1232,0.0,scene_MY_1178,0.0,scene_fan_1136(scene_jit_1191,scene_f_1252),((scene_f_1252 == 1.0)?[WHITE,$get6153(scene_F_1170,7.0),$get6154(scene_F_1170,6.0),$get6155(scene_F_1170,3.0)]:((scene_f_1252 == 2.0)?[$get6156(scene_F_1170,7.0),$get6157(scene_F_1170,6.0),$get6158(scene_F_1170,4.0),$get6159(scene_F_1170,2.0)]:[$get6160(scene_F_1170,5.0),$get6161(scene_F_1170,4.0),$get6162(scene_F_1170,3.0),$get6163(scene_F_1170,1.0)])),(f64(scene_f_1252) + f64(9.0)));}
if((scene_t_1223 < f64(0.2))){const $items6164=scene_pellets_1196;for(let $i6165:i32=0;$i6165<$items6164.length;$i6165++){let scene_q_1254:Record4879=$items6164[$i6165];{let scene_head_1256:f64=(f64((f64(6.0) + f64(scene_q_1254.v_d0))) + f64((f64(scene_q_1254.v_v) * f64(scene_t_1223))));let scene_tail_1258:f64=Math.max(4.0,(f64(scene_head_1256) - f64(26.0)));let scene_ca_1260:f64=cos(scene_q_1254.v_a);let scene_sa_1262:f64=sin(scene_q_1254.v_a);
{let scene_d_1264:f64=scene_tail_1258;for(;(scene_d_1264 <= f64(scene_head_1256));(scene_d_1264 += 0.5)){let scene_x_1266:f64=(f64(scene_ca_1260) * f64(scene_d_1264));
if((scene_x_1266 > f64(scene_right_1189)))break;
let scene_u_1268:f64=(f64(((f64(scene_d_1264) - f64(scene_tail_1258)))) / f64(Math.max(1.0,(f64(scene_head_1256) - f64(scene_tail_1258)))));
scene_p_1232.dot(scene_x_1266,(f64(scene_MY_1178) + f64((f64(scene_sa_1262) * f64(scene_d_1264)))),((scene_u_1268 > f64(0.85))?WHITE:((scene_u_1268 > f64(0.5))?$get6166(scene_F_1170,6.0):$get6167(scene_F_1170,4.0))),((scene_u_1268 > f64(0.3))?1.0:(f64(scene_u_1268) / f64(0.3))));}}
if(((f64(scene_ca_1260) * f64(scene_head_1256)) < f64(scene_right_1189)))scene_p_1232.glow((f64(scene_ca_1260) * f64(scene_head_1256)),(f64(scene_MY_1178) + f64((f64(scene_sa_1262) * f64(scene_head_1256)))),4.0,$get6168(scene_F_1170,6.0),0.5);}}}
scene_ps_1182.draw();
scene_p_1232.glow(8.0,scene_MY_1178,46.0,$get6169(scene_F_1170,4.0),(f64(0.95) * f64(scene_pop_1234)));
scene_p_1232.glow(4.0,scene_MY_1178,12.0,WHITE,(f64(0.6) * f64(scene_pop_1234)));
scene_p_1232.glow(10.0,0.0,30.0,$get6170(scene_F_1170,4.0),(f64(0.28) * f64(scene_pop_1234)));}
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
let support_PF_615:Record1841=$object6171(1.0,2.0,4.0);
let support_B_617:Record1853=$object6172(0.0,1.0,2.0);
let shared_profile_1019:((a0:Record1020,a1:f64)=>f64)=shared_fn1024;
let scene_F1_1140:f64=(f64(1.0) / f64(30.0));
function $array6007(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object6008():Record473{const r=new Record473();return r;}
function $get6010(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6011(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6013(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6017(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push6018(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object6019():Record514{const r=new Record514();return r;}
function $get6021(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get6023(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object6025(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object6028(a0:f64):Record1764{const r=new Record1764();r.v_length=a0;return r;}
function $from6030(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array6032(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6033(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6034(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array6036(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6037(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6038(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6039(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6040(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6041():Record2684{const r=new Record2684();return r;}
function $array6042(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6049(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6051(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6054():Record846{const r=new Record846();return r;}
function $store6060(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store6061(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $store6062(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=f64(a![j])+v;a![j]=f32(r);return r;}
function $get6066(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6069(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6070(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6071(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6072(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6073(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6074(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6075(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6076(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6077(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6078(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6080(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store6081(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $get6082(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6083(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6090(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6091(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6092(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6093(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6094(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64):Record4441{const r=new Record4441();r.v_x=a0;r.v_y=a1;r.v_a=a2;r.v_rest=a3;r.has_v_rest=true;r.v_hit=a4;return r;}
function $object6095(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64):Record4441{const r=new Record4441();r.v_x=a0;r.v_y=a1;r.v_a=a2;r.v_rest=a3;r.has_v_rest=true;r.v_hit=a4;return r;}
function $object6096(a0:f64,a1:f64,a2:f64,a3:bool,a4:f64):Record4441{const r=new Record4441();r.v_x=a0;r.v_y=a1;r.v_a=a2;r.v_rest=a3;r.has_v_rest=true;r.v_hit=a4;return r;}
function $object6097(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1020{const r=new Record1020();r.v_off=a0;r.v_a=a1;r.v_len=a2;r.v_wid=a3;r.v_core=a4;return r;}
function $get6098(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6099(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6101(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6100(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1020{const r=new Record1020();r.v_off=a0;r.v_a=a1;r.v_len=a2;r.v_wid=a3;r.v_core=a4;return r;}
function $get6106(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6107(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6105(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record1020{const r=new Record1020();r.v_off=a0;r.v_a=a1;r.v_len=a2;r.v_wid=a3;r.v_core=a4;return r;}
function $get6110(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6111(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6112(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6113(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6109(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record4814{const r=new Record4814();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get6114(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6115(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6116(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6117(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6118(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6119(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6120(a0:f64):Record4859{const r=new Record4859();r.v_length=a0;return r;}
function $from6122(n:f64,cb:(()=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $object6123(a0:f64):Record4873{const r=new Record4873();r.v_length=a0;return r;}
function $from6125(n:f64,cb:(()=>Record4879)):Array<Record4879>{const out=new Array<Record4879>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $get6126(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6127(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64):Record3615|null{const r=new Record3615();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_b=a8;r.v_drag=a9;r.v_rise=a10;r.v_grow=a11;r.v_warm=a12;r.v_delay=a13;return r;}
function $object6128(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64):Record3615|null{const r=new Record3615();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_r0=a4;r.v_r1=a5;r.v_life=a6;r.v_a=a7;r.v_b=a8;r.v_drag=a9;r.v_rise=a10;r.v_curl=a11;r.v_warm=a12;r.v_delay=a13;return r;}
function $object6129(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record5193{const r=new Record5193();r.v_t0=a0;r.v_vx=a1;r.v_vy=a2;r.v_va=a3;r.v_a0=a4;return r;}
function $object6130(a0:((a0:f64)=>void),a1:((a0:Writer)=>void)):Record5232{const r=new Record5232();r.v_update=a0;r.v_draw=a1;return r;}
function $object6131(a0:f64,a1:f64,a2:f64):Record4879{const r=new Record4879();r.v_a=a0;r.v_v=a1;r.v_d0=a2;return r;}
function $get6134(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6135(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6136(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6137(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6138(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6139(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6140(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6141(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6142(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6143(a0:f64,a1:f64,a2:f64):Record846{const r=new Record846();r.v_dens=a0;r.v_max=a1;r.v_lit=a2;return r;}
function $get6145(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6146(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6147(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6148(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6149(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6150(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6152(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6153(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6154(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6155(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6156(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6157(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6158(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6159(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6160(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6161(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6162(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6163(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6166(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6167(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6168(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6169(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6170(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6171(a0:f64,a1:f64,a2:f64):Record1841{const r=new Record1841();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object6172(a0:f64,a1:f64,a2:f64):Record1853{const r=new Record1853();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object6174(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1898|null,a12:f64,a13:f64):Record1898|null{const r=new Record1898();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get6176(a:Array<Record1898|null>,i:f64):Record1898|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1898>(0);}
function $array6183(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get6185(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6186(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6187(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6188(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get6189(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object6190():Record1863{const r=new Record1863();return r;}
function $object6192(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:Record3615|null):Record3615|null{const r=new Record3615();r.v_vx=a0;r.v_vy=a1;r.v_drag=a2;r.v_rise=a3;r.v_grow=a4;r.v_curl=a5;r.v_a=a6;r.v_b=a7;r.v_warm=a8;r.v_delay=a9;r.v_age=a10;r.v_seed=a11;if(!isNaN(a12!.v_vx)){r.v_vx=a12!.v_vx;}if(!isNaN(a12!.v_vy)){r.v_vy=a12!.v_vy;}if(!isNaN(a12!.v_drag)){r.v_drag=a12!.v_drag;}if(!isNaN(a12!.v_rise)){r.v_rise=a12!.v_rise;}if(!isNaN(a12!.v_grow)){r.v_grow=a12!.v_grow;}if(!isNaN(a12!.v_curl)){r.v_curl=a12!.v_curl;}if(!isNaN(a12!.v_a)){r.v_a=a12!.v_a;}if(!isNaN(a12!.v_b)){r.v_b=a12!.v_b;}if(!isNaN(a12!.v_warm)){r.v_warm=a12!.v_warm;}if(!isNaN(a12!.v_delay)){r.v_delay=a12!.v_delay;}if(!isNaN(a12!.v_age)){r.v_age=a12!.v_age;}if(!isNaN(a12!.v_seed)){r.v_seed=a12!.v_seed;}if(!isNaN(a12!.v_life)){r.v_life=a12!.v_life;}if(!isNaN(a12!.v_x)){r.v_x=a12!.v_x;}if(!isNaN(a12!.v_y)){r.v_y=a12!.v_y;}if(!isNaN(a12!.v_r0)){r.v_r0=a12!.v_r0;}if(!isNaN(a12!.v_r1)){r.v_r1=a12!.v_r1;}return r;}
function $get6194(a:Array<Record3615|null>,i:f64):Record3615|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record3615>(0);}
function $object6197(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record3110{const r=new Record3110();r.v_x=a0;r.v_y=a1;r.v_r=a2;r.v_a=a3;r.v_b=a4;r.v_w=a5;return r;}
let savedFx:Record5232=changetype<Record5232>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1269();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24])))];o.v_smoke=[f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31])))];o.v_shell=[f64(i32(u32(PARAM[32]))),f64(i32(u32(PARAM[33]))),f64(i32(u32(PARAM[34]))),f64(i32(u32(PARAM[35]))),f64(i32(u32(PARAM[36])))];o.v_height=PARAM[6];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1138(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_draw(canvas);}
