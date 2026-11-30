// Native port of pickups/potion; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1756{v_length:f64=NaN;}
class Record2676{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3951{v_y:f64=NaN;v_tilt:f64=NaN;}
class Record1269{v_palette:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class616{v_list:Array<Record1890|null>=changetype<Array<Record1890|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1855=$object5415()){(this.v_list = []);
(this.v_ground = ($nullish5416=support_opts_622.v_ground,($nullish5416==null?(support_fn625):$nullish5416)));}
add(support_b_632:Record1890|null=null):void{let support_life_634:f64=($nullish5398=support_b_632!.v_life,(isNaN($nullish5398)?1.0:$nullish5398));
this.v_list.push($object5399(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1890|null=$get5401(this.v_list,support_i_646);
if((((support_b_648!.v_life -= support_dt_644)) <= f64(0.0))){this.v_list.splice(i32(support_i_646),i32(1.0));
continue;}
if(support_b_648!.v_rest)continue;
(support_b_648!.v_vy += (f64((f64(support_GRAVITY_610) * f64(support_b_648!.v_g))) * f64(support_dt_644)));
(support_b_648!.v_vx -= (f64((f64(support_b_648!.v_vx) * f64(support_b_648!.v_drag))) * f64(support_dt_644)));
(support_b_648!.v_vy -= (f64((f64(support_b_648!.v_vy) * f64(support_b_648!.v_drag))) * f64(support_dt_644)));
(support_b_648!.v_x += (f64(support_b_648!.v_vx) * f64(support_dt_644)));
(support_b_648!.v_y += (f64(support_b_648!.v_vy) * f64(support_dt_644)));
(support_b_648!.v_a += (f64(support_b_648!.v_va) * f64(support_dt_644)));
let support_floor_650:f64=this.v_ground(support_b_648!.v_x);let support_sp_652:f64=support_b_648!.v_vy;
if(($logical5403=($logical5402=(support_b_648!.v_g <= f64(0.0)),$logical5402?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5403?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5404=(support_b_648!.v_bounce > f64(0.0)),$logical5404?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5405=this.v_list;for(let $i5406:i32=0;$i5406<$items5405.length;$i5406++){let support_b_660:Record1890|null=$items5405[$i5406];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5408(((($nullish5409=support_b_660!.v_ramp,($nullish5409==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5409))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5410(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5411(support_R_670,(f64(support_n_672) - f64(1.0))):$get5412(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5413(support_R_670,(f64(support_n_672) - f64(3.0))):$get5414(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class shared_Class839{v_f:ScratchFrame=changetype<ScratchFrame>(0);v_q:f64=NaN;v_tmp:Uint32Array=changetype<Uint32Array>(0);constructor(shared_w_846:f64=64.0,shared_h_847:f64=64.0){(this.v_f = createFrame(shared_w_846,shared_h_847));
(this.v_q = 0.0);
(this.v_tmp = new Uint32Array(i32((f64(shared_w_846) * f64(shared_h_847)))));}
begin(shared_x0_855:f64=NaN,shared_y0_856:f64=NaN):f64{let shared_f_858:ScratchFrame=this.v_f;
(shared_f_858.ox = Math.floor(shared_x0_855));
(shared_f_858.oy = Math.floor(shared_y0_856));
shared_f_858.color.fill(colorBits(0.0));
shared_f_858.light.fill(colorBits(0.0));
return this.v_q;
return NaN;}
idx(shared_x_866:f64=NaN,shared_y_867:f64=NaN):f64{let shared_f_869:ScratchFrame=this.v_f;let shared_i_871:f64=(f64(Math.floor(shared_x_866)) - f64(shared_f_869.ox));let shared_j_873:f64=(f64(Math.floor(shared_y_867)) - f64(shared_f_869.oy));
return (($logical5419=($logical5418=($logical5417=(shared_i_871 < f64(0.0)),$logical5417?true:(shared_j_873 < f64(0.0))),$logical5418?true:(shared_i_871 >= f64(shared_f_869.w))),$logical5419?true:(shared_j_873 >= f64(shared_f_869.h)))?-(1.0):(f64((f64(shared_j_873) * f64(shared_f_869.w))) + f64(shared_i_871)));
return NaN;}
get(shared_x_881:f64=NaN,shared_y_882:f64=NaN):f64{let shared_i_884:f64=this.idx(shared_x_881,shared_y_882);
return ((shared_i_884 < f64(0.0))?0.0:$get5420(this.v_f.color,shared_i_884));
return NaN;}
set(shared_x_893:f64=NaN,shared_y_894:f64=NaN,shared_c_895:f64=NaN):void{let shared_i_897:f64=this.idx(shared_x_893,shared_y_894);
if((shared_i_897 >= f64(0.0)))this.v_f.color[i32(shared_i_897)]=colorBits(shared_c_895);}
fill(shared_x0_908:f64=NaN,shared_y0_909:f64=NaN,shared_x1_910:f64=NaN,shared_y1_911:f64=NaN,shared_fn_912:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0)):void{{let shared_y_914:f64=Math.floor(shared_y0_909);for(;(shared_y_914 <= f64(shared_y1_911));shared_y_914++){let shared_x_916:f64=Math.floor(shared_x0_908);for(;(shared_x_916 <= f64(shared_x1_910));shared_x_916++){let shared_c_918:f64=shared_fn_912((f64(shared_x_916) + f64(0.5)),(f64(shared_y_914) + f64(0.5)));
if(truth(shared_c_918))this.set(shared_x_916,shared_y_914,shared_c_918);}}}}
outline(shared_c_926:f64=NaN,shared_corners_927:bool=false):shared_Class839{let shared_f_929:ScratchFrame=this.v_f;let shared_C_931:Uint32Array=shared_f_929.color;let shared_T_933:Uint32Array=this.v_tmp;let shared_w_935:f64=shared_f_929.w;let shared_h_937:f64=shared_f_929.h;
shared_T_933.fill(colorBits(0.0));
{let shared_j_939:f64=0.0;for(;(shared_j_939 < f64(shared_h_937));shared_j_939++){let shared_i_941:f64=0.0;for(;(shared_i_941 < f64(shared_w_935));shared_i_941++){let shared_k_943:f64=(f64((f64(shared_j_939) * f64(shared_w_935))) + f64(shared_i_941));
if(truth($get5421(shared_C_931,shared_k_943)))continue;
let shared_n_945:f64=($logical5432=($logical5429=($logical5426=(($logical5423=(shared_i_941 > f64(0.0)),$logical5423?$get5422(shared_C_931,(f64(shared_k_943) - f64(1.0))):0.0)),truth($logical5426)?$logical5426:(($logical5425=(shared_i_941 < f64((f64(shared_w_935) - f64(1.0)))),$logical5425?$get5424(shared_C_931,(f64(shared_k_943) + f64(1.0))):0.0))),truth($logical5429)?$logical5429:(($logical5428=(shared_j_939 > f64(0.0)),$logical5428?$get5427(shared_C_931,(f64(shared_k_943) - f64(shared_w_935))):0.0))),truth($logical5432)?$logical5432:(($logical5431=(shared_j_939 < f64((f64(shared_h_937) - f64(1.0)))),$logical5431?$get5430(shared_C_931,(f64(shared_k_943) + f64(shared_w_935))):0.0)));
if(($logical5433=!(truth(shared_n_945)),$logical5433?shared_corners_927:false))(shared_n_945 = ($logical5448=($logical5444=($logical5440=(($logical5436=($logical5434=(shared_i_941 > f64(0.0)),$logical5434?(shared_j_939 > f64(0.0)):false),$logical5436?$get5435(shared_C_931,(f64((f64(shared_k_943) - f64(shared_w_935))) - f64(1.0))):0.0)),truth($logical5440)?$logical5440:(($logical5439=($logical5437=(shared_i_941 < f64((f64(shared_w_935) - f64(1.0)))),$logical5437?(shared_j_939 > f64(0.0)):false),$logical5439?$get5438(shared_C_931,(f64((f64(shared_k_943) - f64(shared_w_935))) + f64(1.0))):0.0))),truth($logical5444)?$logical5444:(($logical5443=($logical5441=(shared_i_941 > f64(0.0)),$logical5441?(shared_j_939 < f64((f64(shared_h_937) - f64(1.0)))):false),$logical5443?$get5442(shared_C_931,(f64((f64(shared_k_943) + f64(shared_w_935))) - f64(1.0))):0.0))),truth($logical5448)?$logical5448:(($logical5447=($logical5445=(shared_i_941 < f64((f64(shared_w_935) - f64(1.0)))),$logical5445?(shared_j_939 < f64((f64(shared_h_937) - f64(1.0)))):false),$logical5447?$get5446(shared_C_931,(f64((f64(shared_k_943) + f64(shared_w_935))) + f64(1.0))):0.0))));
if(truth(shared_n_945))shared_T_933[i32(shared_k_943)]=colorBits(shared_c_926);}}}
{let shared_k_947:f64=0.0;for(;(shared_k_947 < f64((f64(shared_w_935) * f64(shared_h_937))));shared_k_947++)if(truth($get5449(shared_T_933,shared_k_947)))shared_C_931[i32(shared_k_947)]=colorBits($get5450(shared_T_933,shared_k_947));}
return this;
return changetype<shared_Class839>(0);}
map(shared_fn_954:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0)):shared_Class839{let shared_f_956:ScratchFrame=this.v_f;let shared_C_958:Uint32Array=shared_f_956.color;
{let shared_k_960:f64=0.0;for(;(shared_k_960 < f64(shared_C_958.length));shared_k_960++)if(truth($get5451(shared_C_958,shared_k_960)))shared_C_958[i32(shared_k_960)]=colorBits(($logical5454=shared_fn_954((f64(((f64(shared_k_960) % f64(shared_f_956.w)))) + f64(shared_f_956.ox)),(f64(Math.floor((f64(shared_k_960) / f64(shared_f_956.w)))) + f64(shared_f_956.oy)),$get5452(shared_C_958,shared_k_960)),truth($logical5454)?$logical5454:$get5453(shared_C_958,shared_k_960)));}
return this;
return changetype<shared_Class839>(0);}
draw(shared_p_970:Writer=changetype<Writer>(0),shared_dx_971:f64=0.0,shared_dy_972:f64=0.0,shared_a_973:f64=1.0,shared_clip_974:Array<f64>|null=null):shared_Class839{let shared_f_976:ScratchFrame=this.v_f;let shared_C_978:Uint32Array=shared_f_976.color;
{let shared_k_980:f64=0.0;for(;(shared_k_980 < f64(shared_C_978.length));shared_k_980++){if(!(truth($get5455(shared_C_978,shared_k_980))))continue;
let shared_x_982:f64=(f64((f64(((f64(shared_k_980) % f64(shared_f_976.w)))) + f64(shared_f_976.ox))) + f64(shared_dx_971));
if(($logical5459=shared_clip_974,(changetype<usize>($logical5459)!=0)?(($logical5458=(shared_x_982 < f64($get5456(shared_clip_974,0.0))),$logical5458?true:(shared_x_982 >= f64($get5457(shared_clip_974,1.0))))):false))continue;
shared_p_970.dot(shared_x_982,(f64((f64(Math.floor((f64(shared_k_980) / f64(shared_f_976.w)))) + f64(shared_f_976.oy))) + f64(shared_dy_972)),$get5460(shared_C_978,shared_k_980),shared_a_973);}}
return this;
return changetype<shared_Class839>(0);}}
class Record1833{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1845{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1890{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1855{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical5298:bool=false;
let $logical5307:f64=NaN;
let $logical5308:f64=NaN;
let $logical5327:bool=false;
let $nullish5335:f64=NaN;
let $nullish5336:f64=NaN;
let $logical5337:bool=false;
let $logical5338:bool=false;
let $logical5339:bool=false;
let $logical5340:bool=false;
let $logical5342:bool=false;
let $logical5344:bool=false;
let $logical5345:bool=false;
let $logical5346:bool=false;
let $logical5347:bool=false;
let $logical5348:bool=false;
let $logical5350:bool=false;
let $logical5353:bool=false;
let $logical5354:bool=false;
let $logical5356:bool=false;
let $logical5357:bool=false;
let $logical5360:bool=false;
let $logical5361:bool=false;
let $logical5362:bool=false;
let $logical5363:bool=false;
let $logical5364:bool=false;
let $logical5365:bool=false;
let $logical5367:bool=false;
let $logical5368:bool=false;
let $nullish5398:f64=NaN;
let $logical5402:bool=false;
let $logical5403:bool=false;
let $logical5404:bool=false;
let $nullish5407:Array<f64>=changetype<Array<f64>>(0);
let $nullish5409:Array<f64>=changetype<Array<f64>>(0);
let $nullish5416:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical5417:bool=false;
let $logical5418:bool=false;
let $logical5419:bool=false;
let $logical5423:bool=false;
let $logical5425:bool=false;
let $logical5426:f64=NaN;
let $logical5428:bool=false;
let $logical5429:f64=NaN;
let $logical5431:bool=false;
let $logical5432:f64=NaN;
let $logical5433:bool=false;
let $logical5434:bool=false;
let $logical5436:bool=false;
let $logical5437:bool=false;
let $logical5439:bool=false;
let $logical5440:f64=NaN;
let $logical5441:bool=false;
let $logical5443:bool=false;
let $logical5444:f64=NaN;
let $logical5445:bool=false;
let $logical5447:bool=false;
let $logical5448:f64=NaN;
let $logical5454:f64=NaN;
let $logical5458:bool=false;
let $logical5459:Array<f64>|null=null;
let scene_x0_1231:f64=NaN;
let scene_vy_1229:f64=NaN;
let scene_ph0_1227:f64=NaN;
let scene_f_1225:f64=NaN;
let scene_side_1223:f64=NaN;
let scene_y_1207:f64=NaN;
let scene_C_1202:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1198:Writer=changetype<Writer>(0);
let scene_st_1121:f64=NaN;
let scene_ct_1119:f64=NaN;
let scene_cy_1115:f64=NaN;
let scene_ph_1114:f64=NaN;
let scene_t_1113:f64=NaN;
let scene_C_1112:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1111:Writer=changetype<Writer>(0);
let shared_k_1044:f64=NaN;
let shared_c_1043:f64=NaN;
let shared_ry_1042:f64=NaN;
let shared_rx_1041:f64=NaN;
let shared_y_1040:f64=NaN;
let shared_x_1039:f64=NaN;
let support_n_787:f64=NaN;
let support_R_785:Array<f64>=changetype<Array<f64>>(0);
let support_lean_781:f64=NaN;
let support_w_780:f64=NaN;
let support_h_779:f64=NaN;
let support_base_778:f64=NaN;
let support_x_777:f64=NaN;
let shape_rot_580:f64=NaN;
let shape_n_579:f64=NaN;
let shape_r_578:f64=NaN;
let shape_cy_577:f64=NaN;
let shape_cx_576:f64=NaN;
function numbers_fn367(numbers_a_368:f64=NaN,numbers_b_369:f64=NaN,numbers_x_370:f64=NaN):f64{return (((numbers_b_369 == numbers_a_368)?0.0:(f64(((f64(numbers_x_370) - f64(numbers_a_368)))) / f64(((f64(numbers_b_369) - f64(numbers_a_368)))))));
return NaN;}
function numbers_fn380(numbers_x_381:f64=NaN,numbers_a0_382:f64=NaN,numbers_a1_383:f64=NaN,numbers_b0_384:f64=NaN,numbers_b1_385:f64=NaN):f64{return lerp(numbers_b0_384,numbers_b1_385,numbers_invLerp_361(numbers_a0_382,numbers_a1_383,numbers_x_381));
return NaN;}
function numbers_fn391(numbers_x_392:f64=NaN):f64{return (f64(numbers_x_392) - f64(Math.floor(numbers_x_392)));
return NaN;}
function numbers_fn400(numbers_t_401:f64=NaN,numbers_t0_402:f64=NaN,numbers_t1_403:f64=NaN):f64{return clamp((f64(((f64(numbers_t_401) - f64(numbers_t0_402)))) / f64(((f64(numbers_t1_403) - f64(numbers_t0_402))))));
return NaN;}
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5298=(numbers_t_412 <= f64(numbers_t0_413)),$logical5298?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5299((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5300()):Array<Array<f64>|null>{const $bind5301:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5301.v_jag)?0.22:$bind5301.v_jag);let shape_depth_482:f64=(isNaN($bind5301.v_depth)?5.0:$bind5301.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get5302(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind5304:Array<f64>|null=$get5303(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5304![0];let shape_ay_495:f64=$bind5304![1];const $bind5306:Array<f64>|null=$get5305(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5306![0];let shape_by_500:f64=$bind5306![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5310(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5307=shape_L_506,truth($logical5307)?$logical5307:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5308=shape_L_506,truth($logical5308)?$logical5308:1.0)))))) * f64(shape_off_508))))],$get5309(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5311()):Array<Array<Array<f64>|null>>{const $bind5312:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5312.v_count)?3.0:$bind5312.v_count);let shape_len_520:f64=(isNaN($bind5312.v_len)?20.0:$bind5312.v_len);let shape_jag_522:f64=(isNaN($bind5312.v_jag)?0.3:$bind5312.v_jag);let shape_spread_524:f64=(isNaN($bind5312.v_spread)?0.9:$bind5312.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5314:Array<f64>|null=$get5313(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5314![0];let shape_y_535:f64=$bind5314![1];const $bind5316:Array<f64>|null=$get5315(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5316![0];let shape_py_540:f64=$bind5316![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5317(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5322(shape_n_579,shape_fn585);
return changetype<Array<Array<f64>>>(0);}
function shape_fn585(shape___586:f64=NaN,shape_i_587:f64=NaN):Array<f64>{return [(f64(shape_cx_576) + f64((f64(cos((f64(shape_rot_580) + f64((f64(((f64(shape_i_587) * f64(TAU)))) / f64(shape_n_579)))))) * f64(shape_r_578)))),(f64(shape_cy_577) + f64((f64(sin((f64(shape_rot_580) + f64((f64(((f64(shape_i_587) * f64(TAU)))) / f64(shape_n_579)))))) * f64(shape_r_578))))];
return changetype<Array<f64>>(0);}
function shape_trail_464(shape_pos_595:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shape_t_596:f64=NaN,shape_n_597:f64=NaN,shape_dt_598:f64=NaN):Array<f64>{let shape_out_600:Array<f64>=[];
{let shape_i_602:f64=0.0;for(;(shape_i_602 < f64(shape_n_597));shape_i_602++)shape_out_600.push(shape_pos_595(Math.max(0.0,(f64(shape_t_596) - f64((f64(shape_i_602) * f64(shape_dt_598)))))));}
return shape_out_600;
return changetype<Array<f64>>(0);}
function support_fn625($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function support_flare_604(support_p_697:Writer=changetype<Writer>(0),support_x_698:f64=NaN,support_y_699:f64=NaN,support_L_700:f64=NaN,support_k_701:f64=NaN,support_ramp_702:Array<f64>=changetype<Array<f64>>(0)):void{if((support_L_700 < f64(1.0)))return;
let support_R_704:Array<f64>=$array5324((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5325(support_R_704,(f64(support_n_706) - f64(2.0))):$get5326(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5327=(support_r_736 <= f64(0.0)),$logical5327?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5328((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5329(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5330(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5331(support_R_747,(f64(support_n_749) - f64(3.0))):$get5332(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2676=$object5333()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5334((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5335=support_opts_783.v_a,(isNaN($nullish5335)?1.0:$nullish5335));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5336=support_opts_783.v_glint,(isNaN($nullish5336)?-(1.0):$nullish5336));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5340=($logical5338=($logical5337=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5337?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5338?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5340?true:(($logical5339=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5339?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5341(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5342=(support_glint_802 >= f64(0.0)),$logical5342?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5343(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5345=($logical5344=(support_u_813 >= f64(0.0)),$logical5344?(support_u_813 <= f64(1.0)):false),$logical5345?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_blobShadow_833(shared_p_992:Writer=changetype<Writer>(0),shared_x_993:f64=NaN,shared_rx_994:f64=NaN,shared_k_995:f64=1.0,shared_y_996:f64=0.0):void{if(($logical5346=(shared_rx_994 < f64(0.8)),$logical5346?true:(shared_k_995 <= f64(0.0))))return;
{let shared_i_998:f64=Math.floor((f64(shared_x_993) - f64(shared_rx_994)));for(;(shared_i_998 <= f64(Math.ceil((f64(shared_x_993) + f64(shared_rx_994)))));shared_i_998++){let shared_u_1000:f64=(f64(Math.abs((f64((f64(shared_i_998) + f64(0.5))) - f64(shared_x_993)))) / f64(shared_rx_994));
if((shared_u_1000 > f64(1.0)))continue;
let shared_a_1002:f64=(f64(shared_k_995) * f64(((f64(1.0) - f64((f64(shared_u_1000) * f64(shared_u_1000)))))));
shared_p_992.dot(shared_i_998,shared_y_996,shared_INK_984,(f64(shared_a_1002) * f64(1.1)));
if((shared_u_1000 < f64(0.6)))shared_p_992.dot(shared_i_998,(f64(shared_y_996) + f64(1.0)),shared_INK_984,(f64(shared_a_1002) * f64(0.6)));}}}
function shared_glint_835(shared_p_1012:Writer=changetype<Writer>(0),shared_x_1013:f64=NaN,shared_y_1014:f64=NaN,shared_arm_1015:f64=NaN,shared_c_1016:f64=NaN,shared_k_1017:f64=0.4,shared_tip_1018:f64=scale(shared_c_1016,0.8)):void{let shared_n_1020:f64=round(shared_arm_1015);let shared_X_1022:f64=Math.floor(shared_x_1013);let shared_Y_1024:f64=Math.floor(shared_y_1014);
if((shared_n_1020 < f64(0.0)))return;
{let shared_d_1026:f64=1.0;for(;(shared_d_1026 <= f64(shared_n_1020));shared_d_1026++){let shared_cc_1028:f64=(($logical5347=(shared_d_1026 == shared_n_1020),$logical5347?(shared_n_1020 > f64(1.0)):false)?shared_tip_1018:shared_c_1016);
(((shared_p_1012.px((f64(shared_X_1022) + f64(shared_d_1026)),shared_Y_1024,shared_cc_1028) , shared_p_1012.px((f64(shared_X_1022) - f64(shared_d_1026)),shared_Y_1024,shared_cc_1028)) , shared_p_1012.px(shared_X_1022,(f64(shared_Y_1024) + f64(shared_d_1026)),shared_cc_1028)) , shared_p_1012.px(shared_X_1022,(f64(shared_Y_1024) - f64(shared_d_1026)),shared_cc_1028));}}
shared_p_1012.px(shared_X_1022,shared_Y_1024,((shared_n_1020 > f64(0.0))?WHITE:shared_c_1016));
shared_p_1012.glow((f64(shared_X_1022) + f64(0.5)),(f64(shared_Y_1024) + f64(0.5)),(f64(3.0) + f64((f64(shared_n_1020) * f64(2.5)))),shared_c_1016,shared_k_1017);}
function shared_pool_837(shared_p_1038:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,$arg6:f64=NaN):void{shared_x_1039=$arg1;shared_y_1040=$arg2;shared_rx_1041=$arg3;shared_ry_1042=$arg4;shared_c_1043=$arg5;shared_k_1044=$arg6;if(($logical5348=(shared_k_1044 <= f64(0.004)),$logical5348?true:(shared_rx_1041 < f64(1.0))))return;
shared_p_1038.shade((f64(shared_x_1039) - f64(shared_rx_1041)),(f64(shared_y_1040) - f64(shared_ry_1042)),(f64(shared_x_1039) + f64(shared_rx_1041)),(f64(shared_y_1040) + f64(shared_ry_1042)),shared_fn1050);}
function shared_fn1050(shared_px_1051:f64=NaN,shared_py_1052:f64=NaN,shared_out_1053:PaintValue=changetype<PaintValue>(0)):f64{let shared_dx_1055:f64=(f64(((f64(shared_px_1051) - f64(shared_x_1039)))) / f64(shared_rx_1041));let shared_dy_1057:f64=(f64(((f64(shared_py_1052) - f64(shared_y_1040)))) / f64(shared_ry_1042));let shared_d_1059:f64=(f64((f64(shared_dx_1055) * f64(shared_dx_1055))) + f64((f64(shared_dy_1057) * f64(shared_dy_1057))));
if((shared_d_1059 >= f64(1.0)))return NaN;
let shared_f_1061:f64=(f64(1.0) - f64(Math.sqrt(shared_d_1059)));
(shared_out_1053.l = shared_c_1043);
(shared_out_1053.k = (f64((f64(shared_f_1061) * f64(shared_f_1061))) * f64(shared_k_1044)));
return NaN;}
function scene_fn1091(scene_ph_1092:f64=NaN):Record3951{return ($object5349((f64(-(scene_HOVER_1071)) - f64((f64(1.4) * f64(sin((f64(scene_ph_1092) * f64(TAU))))))),(f64(0.13) * f64(sin((f64((f64(scene_ph_1092) * f64(TAU))) + f64(0.4)))))));
return changetype<Record3951>(0);}
function scene_fn1099(scene_x_1100:f64=NaN,scene_ph_1101:f64=NaN):f64{return (f64((f64(-(0.5)) + f64((f64((f64(0.17) * f64(sin((f64((f64(scene_ph_1101) * f64(TAU))) - f64(0.9)))))) * f64(scene_x_1100))))) + f64((f64(0.45) * f64(sin((f64((f64(scene_x_1100) * f64(0.85))) + f64((f64((f64(scene_ph_1101) * f64(TAU))) * f64(3.0)))))))));
return NaN;}
function scene_flask_1063($arg0:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,scene_tilt_1116:f64=NaN,scene_seed_1117:f64=NaN):void{scene_p_1111=$arg0;scene_C_1112=$arg1;scene_t_1113=$arg2;scene_ph_1114=$arg3;scene_cy_1115=$arg4;scene_ct_1119=cos(scene_tilt_1116);scene_st_1121=sin(scene_tilt_1116);
scene_L_1085.begin(-(20.0),(f64(Math.floor(scene_cy_1115)) - f64(22.0)));
scene_L_1085.fill(-(20.0),(f64(Math.floor(scene_cy_1115)) - f64(22.0)),19.0,(f64(Math.floor(scene_cy_1115)) + f64(12.0)),scene_fn1126);
scene_L_1085.outline(scene_INK_1079).draw(scene_p_1111);
{let scene_a_1154:f64=3.45;for(;(scene_a_1154 < f64(4.35));(scene_a_1154 += 0.04)){let scene_lx_1156:f64=(f64(cos((f64(scene_a_1154) + f64(scene_tilt_1116)))) * f64(((f64(scene_RB_1069) - f64(2.2)))));let scene_ly_1158:f64=(f64(sin((f64(scene_a_1154) + f64(scene_tilt_1116)))) * f64(((f64(scene_RB_1069) - f64(2.2)))));
scene_p_1111.px(scene_lx_1156,(f64(scene_cy_1115) + f64(scene_ly_1158)),(($logical5350=(scene_a_1154 > f64(3.7)),$logical5350?(scene_a_1154 < f64(4.1)):false)?WHITE:mix(WHITE,$get5351(scene_C_1112,6.0),0.5)));}}
scene_p_1111.px(round((f64((f64(2.0) * f64(cos(scene_tilt_1116)))) + f64((f64(3.0) * f64(sin(scene_tilt_1116)))))),round((f64(scene_cy_1115) - f64(3.0))),WHITE);
$cycle5352(scene_t_1113,2.4,10.0,scene_seed_1117,scene_fn1162,scene_fn1169);}
function scene_fn1126(scene_px_1127:f64=NaN,scene_py_1128:f64=NaN):f64{let scene_wx_1130:f64=scene_px_1127;let scene_wy_1132:f64=(f64(scene_py_1128) - f64(scene_cy_1115));let scene_fx_1134:f64=(f64((f64(scene_wx_1130) * f64(scene_ct_1119))) + f64((f64(scene_wy_1132) * f64(scene_st_1121))));let scene_fy_1136:f64=(f64((f64(-(scene_wx_1130)) * f64(scene_st_1121))) + f64((f64(scene_wy_1132) * f64(scene_ct_1119))));let scene_d_1138:f64=hypot(scene_fx_1134,scene_fy_1136);
if(($logical5354=($logical5353=(scene_fy_1136 < f64((f64(scene_LIP_1075) - f64(0.5)))),$logical5353?(scene_fy_1136 >= f64(scene_CORK_TOP_1077)):false),$logical5354?(Math.abs(scene_fx_1134) <= f64((f64(scene_NECK_1073) + f64(0.2)))):false))return $get5355(scene_CORK_1083,((scene_fy_1136 < f64((f64(scene_CORK_TOP_1077) + f64(1.0))))?4.0:((scene_fx_1134 < f64(-(0.6)))?3.0:((scene_fx_1134 > f64(1.0))?1.0:2.0))));
if(($logical5357=($logical5356=(scene_fy_1136 >= f64((f64(scene_LIP_1075) - f64(0.5)))),$logical5356?(scene_fy_1136 < f64((f64(scene_LIP_1075) + f64(1.0)))):false),$logical5357?(Math.abs(scene_fx_1134) <= f64((f64(scene_NECK_1073) + f64(1.4)))):false))return ((scene_fx_1134 < f64(0.0))?mix(WHITE,$get5358(scene_C_1112,6.0),0.4):mix(scene_GLASS_1081,$get5359(scene_C_1112,5.0),0.45));
let scene_inNeck_1140:bool=($logical5361=($logical5360=(scene_fy_1136 >= f64((f64(scene_LIP_1075) + f64(1.0)))),$logical5360?(scene_fy_1136 < f64((f64(-(scene_RB_1069)) + f64(2.0)))):false),$logical5361?(Math.abs(scene_fx_1134) <= f64((f64(scene_NECK_1073) + f64(0.6)))):false);
if(($logical5362=(scene_d_1138 > f64(scene_RB_1069)),$logical5362?!(scene_inNeck_1140):false))return 0.0;
let scene_wall_1142:bool=(scene_inNeck_1140?(Math.abs(scene_fx_1134) > f64((f64(scene_NECK_1073) - f64(0.5)))):(scene_d_1138 > f64((f64(scene_RB_1069) - f64(1.0)))));
let scene_s_1144:f64=scene_surface_1094(scene_wx_1130,scene_ph_1114);let scene_depth_1146:f64=(f64(scene_wy_1132) - f64(scene_s_1144));
if(($logical5364=($logical5363=!(scene_wall_1142),$logical5363?!(scene_inNeck_1140):false),$logical5364?(scene_depth_1146 > f64(0.0)):false)){let scene_core_1148:f64=(f64(1.0) - f64((f64(hypot((f64(scene_wx_1130) * f64(0.85)),(f64(scene_wy_1132) - f64(1.8)))) / f64(scene_RB_1069))));
if((scene_depth_1146 < f64(0.9)))return (($logical5365=(scene_wx_1130 < f64(-(1.5))),$logical5365?(scene_wx_1130 > f64(-(4.5))):false)?WHITE:$get5366(scene_C_1112,6.0));
let scene_k_1150:f64=((scene_core_1148 > f64(0.62))?5.0:((scene_core_1148 > f64(0.38))?4.0:((scene_core_1148 > f64(0.18))?3.0:2.0)));
if(($logical5367=(scene_depth_1146 < f64(1.9)),$logical5367?(scene_k_1150 < f64(5.0)):false))scene_k_1150++;
if(($logical5368=(scene_wx_1130 > f64(1.5)),$logical5368?(scene_wy_1132 > f64(2.0)):false))scene_k_1150--;
return $get5369(scene_C_1112,Math.max(2.0,Math.min(6.0,scene_k_1150)));}
if(scene_wall_1142){let scene_lit_1152:f64=(f64(((f64((f64(-(scene_fx_1134)) * f64(0.75))) - f64((f64(scene_fy_1136) * f64(0.66)))))) / f64(Math.max(1.0,scene_d_1138)));
if(scene_inNeck_1140)return ((scene_fx_1134 < f64(0.0))?mix(scene_GLASS_1081,$get5370(scene_C_1112,6.0),0.55):mix(scene_GLASS_1081,$get5371(scene_C_1112,5.0),0.3));
if((scene_lit_1152 > f64(0.82)))return mix(WHITE,$get5372(scene_C_1112,6.0),0.3);
if((scene_lit_1152 > f64(0.3)))return mix(scene_GLASS_1081,$get5373(scene_C_1112,6.0),0.5);
return ((scene_depth_1146 > f64(0.0))?$get5374(scene_C_1112,3.0):mix(scene_GLASS_1081,$get5375(scene_C_1112,5.0),0.28));}
return scene_GLASS_1081;
return NaN;}
function scene_fn1162(scene_g_1163:Rng=changetype<Rng>(0)):f64{return scene_g_1163.range(0.7,1.3);
return NaN;}
function scene_fn1169(scene_age_1170:f64=NaN,scene_life_1171:f64=NaN,scene_r_1172:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_x0_1174:f64=scene_r_1172.range(-(4.0),4.0);let scene_r0_1176:f64=scene_r_1172.range(0.6,1.7);let scene_vy_1178:f64=scene_r_1172.range(7.0,13.0);
let scene_x_1180:f64=(f64(scene_x0_1174) + f64((f64(sin((f64((f64(scene_age_1170) * f64(scene_r_1172.range(5.0,9.0)))) + f64(scene_r_1172.range(0.0,TAU))))) * f64(0.7))));let scene_y_1182:f64=(f64((f64(scene_cy_1115) + f64(5.5))) - f64((f64(scene_vy_1178) * f64(scene_age_1170))));let scene_ph2_1184:f64=(f64(((f64(scene_t_1113) + f64(scene_age_1170)))) / f64(2.4));
let scene_top_1186:f64=(f64(scene_cy_1115) + f64(scene_surface_1094(scene_x_1180,scene_ph2_1184)));
if((scene_y_1182 > f64((f64(scene_top_1186) + f64(0.8))))){let scene_rr_1188:f64=(f64(scene_r0_1176) * f64(((f64(0.7) + f64((f64(0.5) * f64(((f64(scene_age_1170) / f64(scene_life_1171))))))))));
if((hypot(scene_x_1180,(f64(scene_y_1182) - f64(scene_cy_1115))) > f64((f64(scene_RB_1069) - f64(1.5)))))return;
if((scene_rr_1188 < f64(0.95)))scene_p_1111.px(scene_x_1180,scene_y_1182,$get5376(scene_C_1112,6.0));else {(((scene_p_1111.px(scene_x_1180,scene_y_1182,$get5377(scene_C_1112,3.0)) , scene_p_1111.px((f64(scene_x_1180) + f64(1.0)),scene_y_1182,$get5378(scene_C_1112,6.0))) , scene_p_1111.px(scene_x_1180,(f64(scene_y_1182) - f64(1.0)),WHITE)) , scene_p_1111.px((f64(scene_x_1180) + f64(1.0)),(f64(scene_y_1182) - f64(1.0)),$get5379(scene_C_1112,6.0)));
if((scene_rr_1188 > f64(1.4)))(scene_p_1111.px((f64(scene_x_1180) - f64(1.0)),scene_y_1182,$get5380(scene_C_1112,5.0)) , scene_p_1111.px(scene_x_1180,(f64(scene_y_1182) + f64(1.0)),$get5381(scene_C_1112,4.0)));}
scene_p_1111.glow((f64(scene_x_1180) + f64(0.5)),scene_y_1182,3.0,$get5382(scene_C_1112,6.0),0.15);}else {let scene_k_1190:f64=clamp((f64(((f64((f64(scene_top_1186) + f64(0.8))) - f64(scene_y_1182)))) / f64(3.0)));
if((scene_k_1190 >= f64(1.0)))return;
{let scene_a_1192:f64=Math.PI;for(;(scene_a_1192 < f64(TAU));(scene_a_1192 += 0.6))scene_p_1111.dot((f64(scene_x_1180) + f64((f64(cos(scene_a_1192)) * f64(((f64(1.0) + f64((f64(scene_k_1190) * f64(2.0))))))))),(f64((f64(scene_top_1186) - f64(0.5))) + f64((f64((f64(sin(scene_a_1192)) * f64(((f64(1.0) + f64((f64(scene_k_1190) * f64(2.0)))))))) * f64(0.5)))),((scene_k_1190 < f64(0.5))?WHITE:$get5383(scene_C_1112,6.0)),(f64(1.2) - f64(scene_k_1190)));}
(scene_p_1111.dot((f64(scene_x_1180) - f64(1.0)),(f64((f64(scene_top_1186) - f64(1.5))) - f64((f64(scene_k_1190) * f64(3.0)))),$get5384(scene_C_1112,6.0),(f64(1.0) - f64(scene_k_1190))) , scene_p_1111.dot((f64(scene_x_1180) + f64(1.5)),(f64((f64(scene_top_1186) - f64(2.0))) - f64((f64(scene_k_1190) * f64(4.0)))),WHITE,(f64(1.0) - f64(scene_k_1190))));}}
function scene_drawBack_1065($arg0:Writer=changetype<Writer>(0),scene_t_1199:f64=NaN,scene_o_1200:Record1269=changetype<Record1269>(0)):void{scene_p_1198=$arg0;scene_C_1202=fit(scene_o_1200.v_palette,8.0);let scene_ph_1204:f64=(f64(scene_t_1199) / f64(2.4));const $bind5385:Record3951=scene_pose_1087(scene_ph_1204);scene_y_1207=$bind5385.v_y;
shared_blobShadow_833(scene_p_1198,0.0,7.5,(f64(0.8) - f64((f64(((f64((f64(-(scene_y_1207)) - f64(scene_HOVER_1071))) + f64(1.4)))) * f64(0.06)))));
shared_pool_837(scene_p_1198,0.0,0.5,18.0,3.0,$get5386(scene_C_1202,5.0),0.3);
$cycle5387(scene_t_1199,2.4,7.0,(f64(scene_o_1200.v_seed) + f64(1.0)),scene_fn1211,scene_fn1218);}
function scene_fn1211(scene_g_1212:Rng=changetype<Rng>(0)):f64{return scene_g_1212.range(1.2,1.8);
return NaN;}
function scene_fn1218(scene_age_1219:f64=NaN,scene_life_1220:f64=NaN,scene_r_1221:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{scene_side_1223=scene_r_1221.sign();scene_f_1225=scene_r_1221.range(3.0,4.5);scene_ph0_1227=scene_r_1221.range(0.0,TAU);scene_vy_1229=scene_r_1221.range(11.0,16.0);scene_x0_1231=scene_r_1221.range(-(1.0),1.0);
let scene_at_1233:((a0:f64)=>Array<f64>)=scene_fn1237;
{let scene_i_1240:f64=0.0;for(;(scene_i_1240 < f64(9.0));scene_i_1240++){let scene_a_1242:f64=(f64(scene_age_1219) - f64((f64(scene_i_1240) * f64(0.04))));
if((scene_a_1242 < f64(0.0)))break;
const $bind5388:Array<f64>=scene_at_1233(scene_a_1242);let scene_x_1245:f64=$bind5388[0];let scene_yy_1247:f64=$bind5388[1];let scene_k_1249:f64=(f64((f64(((f64(1.0) - f64((f64(scene_a_1242) / f64(scene_life_1220)))))) * f64(Math.min(1.0,(f64(scene_a_1242) / f64(0.15)))))) * f64(((f64(1.0) - f64((f64(scene_i_1240) / f64(9.0)))))));
scene_p_1198.dot(scene_x_1245,scene_yy_1247,((scene_i_1240 == 0.0)?WHITE:((scene_i_1240 < f64(3.0))?$get5389(scene_C_1202,6.0):$get5390(scene_C_1202,5.0))),(f64(scene_k_1249) * f64(1.4)));
if((scene_i_1240 == 0.0))scene_p_1198.glow(scene_x_1245,scene_yy_1247,4.0,$get5391(scene_C_1202,5.0),(f64(0.3) * f64(scene_k_1249)));}}}
function scene_fn1237(scene_a_1238:f64=NaN):Array<f64>{return [(f64(scene_x0_1231) + f64((f64((f64(sin((f64((f64(scene_a_1238) * f64(scene_f_1225))) + f64(scene_ph0_1227)))) * f64(((f64(0.8) + f64((f64(scene_a_1238) * f64(3.2)))))))) * f64(scene_side_1223)))),(f64((f64((f64(scene_y_1207) + f64(scene_CORK_TOP_1077))) - f64(1.0))) - f64((f64(scene_a_1238) * f64(scene_vy_1229))))];
return changetype<Array<f64>>(0);}
function scene_draw_1067(scene_p_1255:Writer=changetype<Writer>(0),scene_t_1256:f64=NaN,scene_o_1257:Record1269=changetype<Record1269>(0)):void{let scene_C_1259:Array<f64>=fit(scene_o_1257.v_palette,8.0);let scene_ph_1261:f64=(f64(scene_t_1256) / f64(2.4));const $bind5392:Record3951=scene_pose_1087(scene_ph_1261);let scene_y_1264:f64=$bind5392.v_y;let scene_tilt_1266:f64=$bind5392.v_tilt;
scene_p_1255.glow(0.0,(f64(scene_y_1264) + f64(1.5)),26.0,$get5393(scene_C_1259,4.0),0.22);
scene_flask_1063(scene_p_1255,scene_C_1259,scene_t_1256,scene_ph_1261,scene_y_1264,scene_tilt_1266,scene_o_1257.v_seed);
scene_p_1255.glow(0.0,(f64(scene_y_1264) + f64(2.0)),10.0,$get5394(scene_C_1259,5.0),(f64(0.38) + f64((f64(0.08) * f64(sin((f64((f64(scene_ph_1261) * f64(TAU))) * f64(2.0))))))));
let scene_g_1268:f64=(f64(((f64(((f64(scene_ph_1261) + f64(0.2)))) % f64(0.5)))) / f64(0.5));
if((scene_g_1268 < f64(0.16)))shared_glint_835(scene_p_1255,-(4.0),(f64(scene_y_1264) - f64(4.0)),(f64(2.6) * f64(sin((f64(((f64(scene_g_1268) / f64(0.16)))) * f64(Math.PI))))),WHITE,0.4);}
let numbers_invLerp_361:((a0:f64,a1:f64,a2:f64)=>f64)=numbers_fn367;
let numbers_remap_372:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=numbers_fn380;
let numbers_fract_387:((a0:f64)=>f64)=numbers_fn391;
let numbers_seg_394:((a0:f64,a1:f64,a2:f64)=>f64)=numbers_fn400;
let numbers_bump_405:((a0:f64,a1:f64,a2:f64)=>f64)=numbers_fn411;
let numbers_pingpong_416:((a0:f64)=>f64)=numbers_fn420;
let numbers_dist_423:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=numbers_fn430;
let numbers_angleTo_436:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=numbers_fn443;
let color_ramp_449:((a0:Array<f64>)=>Array<f64>)=color_fn453;
let support_GRAVITY_610:f64=950.0;
let support_PF_612:Record1833=$object5395(1.0,2.0,4.0);
let support_B_614:Record1845=$object5396(0.0,1.0,2.0);
let shared_INK_984:f64=hex(-15464437.0);
let scene_RB_1069:f64=7.0;let scene_HOVER_1071:f64=17.0;let scene_NECK_1073:f64=2.0;let scene_LIP_1075:f64=-(12.0);let scene_CORK_TOP_1077:f64=-(16.0);
let scene_INK_1079:f64=hex(-15069934.0);let scene_GLASS_1081:f64=hex(-13229526.0);
let scene_CORK_1083:Array<f64>=$array5397(([-15985110.0,-15324082.0,-14267782.0,-12947288.0,-10839344.0])!,hex);
let scene_L_1085:shared_Class839=new shared_Class839(40.0,44.0);
let scene_pose_1087:((a0:f64)=>Record3951)=scene_fn1091;
let scene_surface_1094:((a0:f64,a1:f64)=>f64)=scene_fn1099;
function $array5299(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5300():Record470{const r=new Record470();return r;}
function $get5302(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5303(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5305(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5309(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5310(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5311():Record511{const r=new Record511();return r;}
function $get5313(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5315(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5317(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5320(a0:f64):Record1756{const r=new Record1756();r.v_length=a0;return r;}
function $from5322(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5324(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5325(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5326(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5328(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5329(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5330(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5331(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5332(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5333():Record2676{const r=new Record2676();return r;}
function $array5334(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5341(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5343(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5349(a0:f64,a1:f64):Record3951{const r=new Record3951();r.v_y=a0;r.v_tilt=a1;return r;}
function $get5351(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle5352(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get5355(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5358(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5359(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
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
function $get5384(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5386(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle5387(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get5389(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5390(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5391(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5395(a0:f64,a1:f64,a2:f64):Record1833{const r=new Record1833();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5396(a0:f64,a1:f64,a2:f64):Record1845{const r=new Record1845();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $array5397(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5399(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1890|null,a12:f64,a13:f64):Record1890|null{const r=new Record1890();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5401(a:Array<Record1890|null>,i:f64):Record1890|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5408(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5410(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5411(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5412(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5414(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5415():Record1855{const r=new Record1855();return r;}
function $get5420(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5421(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5422(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5424(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5427(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5430(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5435(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5438(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5442(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5446(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5449(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5450(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5451(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5452(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5453(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5455(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5456(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5457(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5460(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}

export function drawNative(time:f64):void{const o=new Record1269();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_seed=PARAM[1];scene_drawBack_1065(canvas,time%2.4,o);scene_draw_1067(canvas,time%2.4,o);}
