// Native port of holy/feather-burst; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1565{v_length:f64=NaN;}
class Record2485{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1076{v_palette:Array<f64>=changetype<Array<f64>>(0);v_glow:f64=NaN;v_seed:f64=NaN;}
class Record3709{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3746{v_length:f64=NaN;}
class Record3775{v_x:f64=NaN;v_y:f64=NaN;v_r0:f64=NaN;v_r1:f64=NaN;v_life:f64=NaN;}
class Record3241{v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_len:f64=NaN;v_wid:f64=NaN;v_delay:f64=NaN;v_back:bool=false;has_v_back:bool=false;v_side:f64=NaN;v_ph:f64=NaN;v_w:f64=NaN;v_amp:f64=NaN;v_sink:f64=NaN;v_va:f64=NaN;v_tilt:f64=NaN;v_max:f64=NaN;v_life:f64=NaN;v_age:f64=NaN;v_landed:bool=false;has_v_landed:bool=false;v_x:f64=NaN;v_y:f64=NaN;}
class Record4281{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record1699|null>=changetype<Array<Record1699|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record1664=$object4796()){(this.v_list = []);
(this.v_ground = ($nullish4797=support_opts_622.v_ground,($nullish4797==null?(support_fn625):$nullish4797)));}
add(support_b_632:Record1699|null=null):void{let support_life_634:f64=($nullish4779=support_b_632!.v_life,(isNaN($nullish4779)?1.0:$nullish4779));
this.v_list.push($object4780(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record1699|null=$get4782(this.v_list,support_i_646);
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
if(($logical4784=($logical4783=(support_b_648!.v_g <= f64(0.0)),$logical4783?true:(support_b_648!.v_y < f64(support_floor_650))),$logical4784?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical4785=(support_b_648!.v_bounce > f64(0.0)),$logical4785?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items4786=this.v_list;for(let $i4787:i32=0;$i4787<$items4786.length;$i4787++){let support_b_660:Record1699|null=$items4786[$i4787];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array4789(((($nullish4790=support_b_660!.v_ramp,($nullish4790==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish4790))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get4791(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get4792(support_R_670,(f64(support_n_672) - f64(1.0))):$get4793(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get4794(support_R_670,(f64(support_n_672) - f64(3.0))):$get4795(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class shared_Class906{v_R:Rng=changetype<Rng>(0);v_floor:f64=NaN;v_list:Array<Record3241|null>=changetype<Array<Record3241|null>>(0);constructor(shared_rng_913:Rng=changetype<Rng>(0),shared_floor_914:f64=0.0){(this.v_R = shared_rng_913);
(this.v_floor = shared_floor_914);
(this.v_list = []);}
add(shared_f_921:Record3241|null=null):void{let shared_R_923:Rng=this.v_R;
this.v_list.push($object4798(0.0,0.0,0.0,7.0,2.0,0.0,false,shared_R_923.sign(),shared_R_923.range(0.0,TAU),shared_R_923.range(3.2,4.6),shared_R_923.range(6.0,11.0),shared_R_923.range(14.0,24.0),shared_R_923.range(-(9.0),9.0),shared_R_923.range(-(0.35),0.35),shared_f_921,shared_f_921!.v_life,0.0,false));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_933:f64=NaN):void{{let shared_i_935:f64=(f64(this.v_list.length) - f64(1.0));for(;(shared_i_935 >= f64(0.0));shared_i_935--){let shared_f_937:Record3241|null=$get4800(this.v_list,shared_i_935);
if((shared_f_937!.v_delay > f64(0.0))){(shared_f_937!.v_delay -= shared_dt_933);
continue;}
if((((shared_f_937!.v_life -= shared_dt_933)) <= f64(0.0))){this.v_list.splice(i32(shared_i_935),i32(1.0));
continue;}
(shared_f_937!.v_age += shared_dt_933);
if(shared_f_937!.v_landed){(shared_f_937!.v_a += (f64(((f64((f64(round((f64(shared_f_937!.v_a) / f64(Math.PI)))) * f64(Math.PI))) - f64(shared_f_937!.v_a)))) * f64(Math.min(1.0,(f64(shared_dt_933) * f64(10.0))))));
continue;}
(shared_f_937!.v_vx -= (f64((f64(shared_f_937!.v_vx) * f64(3.4))) * f64(shared_dt_933)));
(shared_f_937!.v_vy -= (f64((f64(shared_f_937!.v_vy) * f64(3.4))) * f64(shared_dt_933)));
let shared_s_939:f64=smooth(0.1,0.6,shared_f_937!.v_age);let shared_ph_941:f64=(f64((f64(shared_f_937!.v_age) * f64(shared_f_937!.v_w))) + f64(shared_f_937!.v_ph));let shared_c_943:f64=cos(shared_ph_941);
(shared_f_937!.v_x += (f64(((f64(shared_f_937!.v_vx) + f64((f64((f64((f64(sin(shared_ph_941)) * f64(shared_f_937!.v_amp))) * f64(shared_s_939))) * f64(0.9)))))) * f64(shared_dt_933)));
(shared_f_937!.v_y += (f64(((f64(shared_f_937!.v_vy) + f64((f64((f64(shared_f_937!.v_sink) * f64(shared_s_939))) * f64(((f64((f64((f64(shared_c_943) * f64(shared_c_943))) * f64(1.5))) - f64(0.2))))))))) * f64(shared_dt_933)));
let shared_rest_945:f64=(f64((f64((f64(round((f64(shared_f_937!.v_a) / f64(Math.PI)))) * f64(Math.PI))) + f64(shared_f_937!.v_tilt))) + f64((f64(sin(shared_ph_941)) * f64(0.6))));
(shared_f_937!.v_a += (f64((f64((f64(shared_f_937!.v_va) * f64(shared_dt_933))) * f64(((f64(1.0) - f64(shared_s_939)))))) + f64((f64(((f64(shared_rest_945) - f64(shared_f_937!.v_a)))) * f64(Math.min(1.0,(f64((f64(shared_dt_933) * f64(5.0))) * f64(shared_s_939))))))));
if((shared_f_937!.v_y >= f64((f64(this.v_floor) - f64(0.5))))){(shared_f_937!.v_y = (f64(this.v_floor) - f64(0.5)));
(shared_f_937!.v_landed = true);
(shared_f_937!.v_life = Math.min(shared_f_937!.v_life,0.6));}}}}
draw(shared_p_953:Writer=changetype<Writer>(0),shared_R_954:Array<f64>=changetype<Array<f64>>(0),shared_layer_955:string=""):void{{const $items4801=this.v_list;for(let $i4802:i32=0;$i4802<$items4801.length;$i4802++){let shared_f_957:Record3241|null=$items4801[$i4802];{if(($logical4804=(shared_f_957!.v_delay > f64(0.0)),$logical4804?true:(($logical4803=shared_layer_955,($logical4803!="")?(((shared_f_957!.v_back?"back":"front")) != shared_layer_955):false))))continue;
let shared_k_959:f64=(f64(shared_f_957!.v_life) / f64(shared_f_957!.v_max));let shared_a_961:f64=Math.min(Math.min(1.0,(f64(shared_f_957!.v_life) / f64(0.45))),(f64(shared_f_957!.v_age) / f64(0.06)));let shared_ca_963:f64=cos(shared_f_957!.v_a);let shared_sa_965:f64=sin(shared_f_957!.v_a);
shared_feather_833(shared_p_953,(f64(shared_f_957!.v_x) - f64((f64(((f64(shared_ca_963) * f64(shared_f_957!.v_len)))) / f64(2.0)))),(f64(shared_f_957!.v_y) - f64((f64(((f64(shared_sa_965) * f64(shared_f_957!.v_len)))) / f64(2.0)))),shared_f_957!.v_a,shared_f_957!.v_len,shared_f_957!.v_wid,shared_R_954,shared_a_961,shared_f_957!.v_side,((shared_f_957!.v_age < f64(0.06))?1.0:0.0),0.2);
shared_p_953.glow(shared_f_957!.v_x,shared_f_957!.v_y,(f64(4.0) + f64((f64(shared_f_957!.v_len) * f64(0.5)))),$get4805(shared_R_954,(f64(shared_R_954.length) - f64(3.0))),(f64((f64(0.22) * f64(shared_a_961))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shared_k_959))))))));}}}}}
class Record1642{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1654{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1699{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1664{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical4687:bool=false;
let $logical4696:f64=NaN;
let $logical4697:f64=NaN;
let $logical4716:bool=false;
let $nullish4724:f64=NaN;
let $nullish4725:f64=NaN;
let $logical4726:bool=false;
let $logical4727:bool=false;
let $logical4728:bool=false;
let $logical4729:bool=false;
let $logical4731:bool=false;
let $logical4733:bool=false;
let $logical4734:bool=false;
let $logical4735:bool=false;
let $logical4743:bool=false;
let $logical4744:bool=false;
let $logical4746:bool=false;
let $logical4769:bool=false;
let $logical4771:bool=false;
let $logical4773:bool=false;
let $logical4774:bool=false;
let $logical4775:f64=NaN;
let $nullish4779:f64=NaN;
let $logical4783:bool=false;
let $logical4784:bool=false;
let $logical4785:bool=false;
let $nullish4788:Array<f64>=changetype<Array<f64>>(0);
let $nullish4790:Array<f64>=changetype<Array<f64>>(0);
let $nullish4797:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical4803:string="";
let $logical4804:bool=false;
let scene_t_1028:f64=NaN;
let scene_lobes_989:Array<Record3775>=changetype<Array<Record3775>>(0);
let scene_loose_987:shared_Class906=changetype<shared_Class906>(0);
let scene_lights_985:Lights=changetype<Lights>(0);
let scene_ps_980:Particles=changetype<Particles>(0);
let scene_R_978:Rng=changetype<Rng>(0);
let scene_G_976:f64=NaN;
let scene_F_974:Array<f64>=changetype<Array<f64>>(0);
let shared_B_877:Array<f64>=changetype<Array<f64>>(0);
let shared_lead_875:f64=NaN;
let shared_edge_873:f64=NaN;
let shared_sa_863:f64=NaN;
let shared_ca_861:f64=NaN;
let shared_quill_857:f64=NaN;
let shared_side_855:f64=NaN;
let shared_a_854:f64=NaN;
let shared_wid_852:f64=NaN;
let shared_len_851:f64=NaN;
let shared_y_849:f64=NaN;
let shared_x_848:f64=NaN;
let shared_p_847:Writer=changetype<Writer>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical4687=(numbers_t_412 <= f64(numbers_t0_413)),$logical4687?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array4688((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object4689()):Array<Array<f64>|null>{const $bind4690:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind4690.v_jag)?0.22:$bind4690.v_jag);let shape_depth_482:f64=(isNaN($bind4690.v_depth)?5.0:$bind4690.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get4691(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind4693:Array<f64>|null=$get4692(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind4693![0];let shape_ay_495:f64=$bind4693![1];const $bind4695:Array<f64>|null=$get4694(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind4695![0];let shape_by_500:f64=$bind4695![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push4699(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical4696=shape_L_506,truth($logical4696)?$logical4696:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical4697=shape_L_506,truth($logical4697)?$logical4697:1.0)))))) * f64(shape_off_508))))],$get4698(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object4700()):Array<Array<Array<f64>|null>>{const $bind4701:Record511=$arg2;let shape_count_518:f64=(isNaN($bind4701.v_count)?3.0:$bind4701.v_count);let shape_len_520:f64=(isNaN($bind4701.v_len)?20.0:$bind4701.v_len);let shape_jag_522:f64=(isNaN($bind4701.v_jag)?0.3:$bind4701.v_jag);let shape_spread_524:f64=(isNaN($bind4701.v_spread)?0.9:$bind4701.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind4703:Array<f64>|null=$get4702(shape_path_516,shape_i_530);let shape_x_533:f64=$bind4703![0];let shape_y_535:f64=$bind4703![1];const $bind4705:Array<f64>|null=$get4704(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind4705![0];let shape_py_540:f64=$bind4705![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object4706(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from4711(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array4713((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get4714(support_R_704,(f64(support_n_706) - f64(2.0))):$get4715(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical4716=(support_r_736 <= f64(0.0)),$logical4716?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array4717((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get4718(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get4719(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get4720(support_R_747,(f64(support_n_749) - f64(3.0))):$get4721(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2485=$object4722()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array4723((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish4724=support_opts_783.v_a,(isNaN($nullish4724)?1.0:$nullish4724));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish4725=support_opts_783.v_glint,(isNaN($nullish4725)?-(1.0):$nullish4725));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical4729=($logical4727=($logical4726=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical4726?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical4727?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical4729?true:(($logical4728=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical4728?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get4730(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical4731=(support_glint_802 >= f64(0.0)),$logical4731?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get4732(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical4734=($logical4733=(support_u_813 >= f64(0.0)),$logical4733?(support_u_813 <= f64(1.0)):false),$logical4734?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_feather_833($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,shared_ang_850:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,shared_R_853:Array<f64>=changetype<Array<f64>>(0),$arg7:f64=1.0,$arg8:f64=1.0,shared_hot_856:f64=0.0,$arg10:f64=0.02):void{shared_p_847=$arg0;shared_x_848=$arg1;shared_y_849=$arg2;shared_len_851=$arg4;shared_wid_852=$arg5;shared_a_854=$arg7;shared_side_855=$arg8;shared_quill_857=$arg10;if(($logical4735=(shared_len_851 < f64(1.5)),$logical4735?true:(shared_a_854 <= f64(0.02))))return;
let shared_n_859:f64=shared_R_853.length;shared_ca_861=cos(shared_ang_850);shared_sa_863=sin(shared_ang_850);let shared_x1_865:f64=(f64(shared_x_848) + f64((f64(shared_ca_861) * f64(shared_len_851))));let shared_y1_867:f64=(f64(shared_y_849) + f64((f64(shared_sa_863) * f64(shared_len_851))));let shared_pad_869:f64=(f64(shared_wid_852) + f64(1.2));let shared_h_871:bool=(shared_hot_856 > f64(0.5));
shared_edge_873=(shared_h_871?$get4736(shared_R_853,(f64(shared_n_859) - f64(3.0))):$get4737(shared_R_853,(f64(shared_n_859) - f64(5.0))));shared_lead_875=(shared_h_871?WHITE:$get4738(shared_R_853,(f64(shared_n_859) - f64(2.0))));shared_B_877=(shared_h_871?[WHITE,WHITE,$get4739(shared_R_853,(f64(shared_n_859) - f64(2.0)))]:[$get4740(shared_R_853,(f64(shared_n_859) - f64(2.0))),$get4741(shared_R_853,(f64(shared_n_859) - f64(3.0))),$get4742(shared_R_853,(f64(shared_n_859) - f64(4.0)))]);
shared_p_847.each((f64(Math.min(shared_x_848,shared_x1_865)) - f64(shared_pad_869)),(f64(Math.min(shared_y_849,shared_y1_867)) - f64(shared_pad_869)),(f64(Math.max(shared_x_848,shared_x1_865)) + f64(shared_pad_869)),(f64(Math.max(shared_y_849,shared_y1_867)) + f64(shared_pad_869)),shared_fn884);}
function shared_fn884(shared_px_885:f64=NaN,shared_py_886:f64=NaN,shared_sx_887:f64=NaN,shared_sy_888:f64=NaN):void{let shared_dx_890:f64=(f64(shared_px_885) - f64(shared_x_848));let shared_dy_892:f64=(f64(shared_py_886) - f64(shared_y_849));let shared_u_894:f64=(f64(((f64((f64(shared_dx_890) * f64(shared_ca_861))) + f64((f64(shared_dy_892) * f64(shared_sa_863)))))) / f64(shared_len_851));
if(($logical4743=(shared_u_894 < f64(0.0)),$logical4743?true:(shared_u_894 > f64(1.05))))return;
let shared_v_896:f64=(f64(((f64((f64(-(shared_dx_890)) * f64(shared_sa_863))) + f64((f64(shared_dy_892) * f64(shared_ca_861)))))) * f64(shared_side_855));let shared_av_898:f64=Math.abs(shared_v_896);
let shared_w_900:f64=(f64((f64(shared_wid_852) * f64(Math.sqrt(clamp((f64(((f64(shared_u_894) - f64(shared_quill_857)))) / f64(0.22))))))) * f64(Math.sqrt(Math.max(0.0,(f64(1.0) - f64(pow(Math.max(0.0,(f64(((f64(shared_u_894) - f64(0.55)))) / f64(0.47))),2.0)))))));
let shared_lim_902:f64=((shared_v_896 < f64(0.0))?(f64(shared_w_900) * f64(0.42)):shared_w_900);let shared_fade_904:f64=((shared_u_894 < f64(0.72))?1.0:(f64(1.0) - f64((f64(((f64(shared_u_894) - f64(0.72)))) * f64(1.6)))));
if(($logical4744=(shared_av_898 < f64(0.5)),$logical4744?(shared_u_894 < f64(0.9)):false))return shared_p_847.put(shared_sx_887,shared_sy_888,((shared_u_894 < f64(0.5))?WHITE:$get4745(shared_B_877,0.0)),shared_a_854);
if(($logical4746=(shared_av_898 > f64((f64(shared_lim_902) + f64(0.05)))),$logical4746?true:(shared_w_900 < f64(0.5))))return;
if(((f64(shared_lim_902) - f64(shared_av_898)) < f64(1.0)))return ((shared_v_896 > f64(0.0))?shared_p_847.put(shared_sx_887,shared_sy_888,((shared_u_894 > f64(0.85))?$get4747(shared_B_877,2.0):shared_edge_873),(f64(shared_a_854) * f64(shared_fade_904))):shared_p_847.put(shared_sx_887,shared_sy_888,shared_lead_875,shared_a_854));
if((shared_u_894 < f64(0.72)))return shared_p_847.put(shared_sx_887,shared_sy_888,((shared_u_894 < f64(0.38))?$get4748(shared_B_877,0.0):$get4749(shared_B_877,1.0)),shared_a_854);
shared_p_847.blendPx(shared_sx_887,shared_sy_888,$get4750(shared_B_877,2.0),(f64(shared_a_854) * f64(shared_fade_904)));}
function scene_create_967(scene_o_972:Record1076=changetype<Record1076>(0)):Record4281{scene_F_974=fit(scene_o_972.v_palette,6.0);scene_G_976=hex(scene_o_972.v_glow);scene_R_978=new Rng(scene_o_972.v_seed);
scene_ps_980=new Particles(scene_R_978,scene_fn983,[WHITE,$get4755(scene_F_974,4.0),$get4756(scene_F_974,3.0),$get4757(scene_F_974,2.0)],0);
scene_lights_985=new Lights();scene_loose_987=new shared_Class906(scene_R_978,1000000.0);
scene_lobes_989=$from4760(11.0,scene_fn994);
{let scene_i_1002:f64=0.0;for(;(scene_i_1002 < f64(20.0));scene_i_1002++){let scene_a_1004:f64=(f64((f64(((f64(scene_i_1002) / f64(20.0)))) * f64(TAU))) + f64(scene_R_978.range(-(0.15),0.15)));let scene_sp_1006:f64=scene_R_978.range(110.0,230.0);let scene_up_1008:f64=((sin(scene_a_1004) < f64(0.0))?0.7:0.9);
scene_loose_987.add($object4761((f64(cos(scene_a_1004)) * f64(3.0)),(f64(sin(scene_a_1004)) * f64(3.0)),(f64(cos(scene_a_1004)) * f64(scene_sp_1006)),(f64((f64((f64(sin(scene_a_1004)) * f64(scene_sp_1006))) * f64(scene_up_1008))) - f64(20.0)),(f64(scene_a_1004) + f64(scene_R_978.range(-(0.5),0.5))),scene_R_978.range(10.0,14.0),scene_R_978.range(2.6,3.4),scene_R_978.range(1.9,2.6),scene_R_978.range(0.0,0.03),scene_R_978.range(26.0,38.0),scene_R_978.range(8.0,13.0)));}}
{let scene_i_1010:f64=0.0;for(;(scene_i_1010 < f64(10.0));scene_i_1010++){let scene_a_1012:f64=scene_R_978.range(0.0,TAU);let scene_sp_1014:f64=scene_R_978.range(50.0,130.0);
scene_loose_987.add($object4762(0.0,0.0,(f64(cos(scene_a_1012)) * f64(scene_sp_1014)),(f64((f64(sin(scene_a_1012)) * f64(scene_sp_1014))) - f64(20.0)),scene_R_978.range(0.0,TAU),scene_R_978.range(6.0,8.0),scene_R_978.range(1.8,2.2),scene_R_978.range(1.6,2.4),true,scene_R_978.range(18.0,28.0)));}}
{let scene_i_1016:f64=0.0;for(;(scene_i_1016 < f64(26.0));scene_i_1016++){let scene_a_1018:f64=scene_R_978.range(0.0,TAU);let scene_sp_1020:f64=scene_R_978.range(30.0,140.0);
scene_ps_980.spawn(3.0,scene_R_978.range(-(3.0),3.0),scene_R_978.range(-(3.0),3.0),(f64(cos(scene_a_1018)) * f64(scene_sp_1020)),(f64((f64(sin(scene_a_1018)) * f64(scene_sp_1020))) - f64(15.0)),scene_R_978.range(1.4,2.6),(scene_R_978.chance(0.6)?WHITE:$get4763(scene_F_974,4.0)),scene_R_978.range(0.6,1.6));}}
{let scene_i_1022:f64=0.0;for(;(scene_i_1022 < f64(10.0));scene_i_1022++){let scene_a_1024:f64=scene_R_978.range(0.0,TAU);let scene_sp_1026:f64=scene_R_978.range(60.0,160.0);
scene_ps_980.spawn(6.0,0.0,0.0,(f64(cos(scene_a_1024)) * f64(scene_sp_1026)),(f64(sin(scene_a_1024)) * f64(scene_sp_1026)),scene_R_978.range(0.3,0.6),(scene_R_978.chance(0.5)?WHITE:scene_G_976),scene_R_978.range(0.8,2.2));}}
scene_lights_985.add(0.0,0.0,50.0,scene_G_976,0.75,0.45);
scene_lights_985.add(0.0,0.0,20.0,WHITE,0.7,0.1);
scene_t_1028=0.0;
scene_puff_1030
return $object4764(scene_fn1057,scene_fn1063,scene_fn1067);
return changetype<Record4281>(0);}
function scene_fn983($arg0:f64=NaN):f64{return Infinity;
return NaN;}
function scene_fn994(scene___995:f64=NaN,scene_i_996:f64=NaN):Record3775{let scene_a_998:f64=(f64((f64(((f64(scene_i_996) / f64(11.0)))) * f64(TAU))) + f64(scene_R_978.range(-(0.25),0.25)));let scene_d_1000:f64=scene_R_978.range(5.0,14.0);
return $object4765((f64(cos(scene_a_998)) * f64(scene_d_1000)),(f64((f64(sin(scene_a_998)) * f64(scene_d_1000))) * f64(0.8)),scene_R_978.range(2.5,4.0),scene_R_978.range(6.0,9.5),scene_R_978.range(0.45,0.8));
return changetype<Record3775>(0);}
function scene_puff_1030(scene_p_1034:Writer=changetype<Writer>(0)):void{{const $items4766=scene_lobes_989;for(let $i4767:i32=0;$i4767<$items4766.length;$i4767++){let scene_l_1036:Record3775=$items4766[$i4767];{let scene_u_1038:f64=(f64(scene_t_1028) / f64(scene_l_1036.v_life));
if((scene_u_1038 >= f64(1.0)))continue;
let scene_e_1040:f64=ease_outCubic(scene_u_1038);let scene_x_1042:f64=(f64(scene_l_1036.v_x) * f64(((f64(0.4) + f64((f64(scene_e_1040) * f64(1.3)))))));let scene_y_1044:f64=(f64((f64(scene_l_1036.v_y) * f64(((f64(0.4) + f64((f64(scene_e_1040) * f64(1.3)))))))) - f64((f64(scene_u_1038) * f64(5.0))));
let scene_r_1046:f64=(f64(((f64(scene_l_1036.v_r0) + f64((f64(((f64(scene_l_1036.v_r1) - f64(scene_l_1036.v_r0)))) * f64(ease_outCubic(Math.min(1.0,(f64(scene_u_1038) * f64(3.0)))))))))) * f64(((f64(1.0) - f64(ease_inQuad(scene_u_1038))))));
if((scene_r_1046 < f64(0.6)))continue;
scene_p_1034.circle(scene_x_1042,scene_y_1044,(f64(scene_r_1046) + f64(0.8)),$get4768(scene_F_974,2.0));
scene_p_1034.circleColor(scene_x_1042,scene_y_1044,scene_r_1046,scene_fn1051);}}}}
function scene_fn1051(scene_d_1052:f64=NaN,scene_a_1053:f64=NaN):f64{return ((($logical4769=(scene_d_1052 > f64(0.55)),$logical4769?(sin((f64(scene_a_1053) + f64(0.8))) > f64(0.3)):false)?$get4770(scene_F_974,3.0):(($logical4771=(scene_d_1052 < f64(0.45)),$logical4771?(sin((f64(scene_a_1053) + f64(0.8))) < f64(-(0.2))):false)?WHITE:$get4772(scene_F_974,4.0))));
return NaN;}
function scene_fn1057(scene_dt_1058:f64=NaN):void{(scene_t_1028 += scene_dt_1058);
if(($logical4775=($logical4774=($logical4773=(scene_t_1028 > f64(0.3)),$logical4773?(scene_t_1028 < f64(2.2)):false),$logical4774?scene_loose_987.count:0.0),truth($logical4775)?scene_R_978.chance(0.14):false)){let scene_q_1060:Record3241|null=scene_loose_987.v_list[i32(Math.floor(scene_R_978.next()*scene_loose_987.v_list.length))];
if((scene_q_1060!.v_delay <= f64(0.0)))scene_ps_980.spawn(6.0,(f64(scene_q_1060!.v_x) + f64(scene_R_978.range(-(2.0),2.0))),(f64(scene_q_1060!.v_y) + f64(scene_R_978.range(-(1.0),1.0))),0.0,0.0,scene_R_978.range(0.2,0.4),(scene_R_978.chance(0.5)?WHITE:scene_G_976),scene_R_978.range(1.0,2.2));}
scene_ps_980.update(scene_dt_1058);
scene_loose_987.update(scene_dt_1058);
scene_lights_985.update(scene_dt_1058);}
function scene_fn1063(scene_p_1064:Writer=changetype<Writer>(0)):void{scene_loose_987.draw(scene_p_1064,scene_F_974,"back");
scene_ps_980.draw(1);
scene_puff_1030(scene_p_1064);}
function scene_fn1067(scene_p_1068:Writer=changetype<Writer>(0)):void{if((scene_t_1028 < f64(0.07)))scene_p_1068.circle(0.0,0.0,(f64(9.0) * f64(((f64(1.0) - f64((f64(scene_t_1028) / f64(0.14))))))),WHITE);
if((scene_t_1028 < f64(0.25))){let scene_u_1070:f64=(f64(scene_t_1028) / f64(0.25));
scene_p_1068.ringColor(0.0,0.0,(f64(6.0) + f64((f64(24.0) * f64(ease_outCubic(scene_u_1070))))),Math.max(1.0,(f64(2.5) * f64(((f64(1.0) - f64(scene_u_1070)))))),scene_fn1074,(f64(1.1) - f64(scene_u_1070)));}
if((scene_t_1028 < f64(0.2)))sparkle(scene_p_1068,0.0,0.0,(f64(10.0) * f64(((f64(1.0) - f64((f64(scene_t_1028) / f64(0.2))))))),WHITE,scene_G_976,0.6);
scene_p_1068.glow(0.0,4.0,46.0,scene_G_976,(f64(0.28) * f64(((f64(1.0) - f64(smooth(0.0,1.3,scene_t_1028)))))));
scene_loose_987.draw(scene_p_1068,scene_F_974,"front");
scene_ps_980.draw(0);
scene_lights_985.draw();}
function scene_fn1074(scene_v_1075:f64=NaN,$arg1:f64=NaN):f64{return (((scene_v_1075 > f64(0.5))?WHITE:mix($get4776(scene_F_974,4.0),scene_G_976,0.4)));
return NaN;}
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
let support_PF_612:Record1642=$object4777(1.0,2.0,4.0);
let support_B_614:Record1654=$object4778(0.0,1.0,2.0);
function $array4688(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object4689():Record470{const r=new Record470();return r;}
function $get4691(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4692(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4694(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4698(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push4699(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object4700():Record511{const r=new Record511();return r;}
function $get4702(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4704(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object4706(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object4709(a0:f64):Record1565{const r=new Record1565();r.v_length=a0;return r;}
function $from4711(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array4713(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4714(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4715(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array4717(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4718(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4719(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4720(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4721(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4722():Record2485{const r=new Record2485();return r;}
function $array4723(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4730(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4732(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4736(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4737(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4738(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4739(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4740(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4741(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4742(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4745(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4747(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4748(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4749(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4750(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4752(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4753(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4754(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4751(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3709{const r=new Record3709();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get4755(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4756(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4757(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4758(a0:f64):Record3746{const r=new Record3746();r.v_length=a0;return r;}
function $from4760(n:f64,cb:((a0:f64,a1:f64)=>Record3775)):Array<Record3775>{const out=new Array<Record3775>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object4761(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64):Record3241|null{const r=new Record3241();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_a=a4;r.v_len=a5;r.v_wid=a6;r.v_life=a7;r.v_delay=a8;r.v_sink=a9;r.v_amp=a10;return r;}
function $object4762(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:bool,a9:f64):Record3241|null{const r=new Record3241();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_a=a4;r.v_len=a5;r.v_wid=a6;r.v_life=a7;r.v_back=a8;r.has_v_back=true;r.v_sink=a9;return r;}
function $get4763(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4764(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4281{const r=new Record4281();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object4765(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record3775{const r=new Record3775();r.v_x=a0;r.v_y=a1;r.v_r0=a2;r.v_r1=a3;r.v_life=a4;return r;}
function $get4768(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4770(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4772(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4776(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4777(a0:f64,a1:f64,a2:f64):Record1642{const r=new Record1642();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object4778(a0:f64,a1:f64,a2:f64):Record1654{const r=new Record1654();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object4780(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record1699|null,a12:f64,a13:f64):Record1699|null{const r=new Record1699();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get4782(a:Array<Record1699|null>,i:f64):Record1699|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array4789(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get4791(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4792(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4793(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4794(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get4795(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object4796():Record1664{const r=new Record1664();return r;}
function $object4798(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64,a14:Record3241|null,a15:f64,a16:f64,a17:bool):Record3241|null{const r=new Record3241();r.v_vx=a0;r.v_vy=a1;r.v_a=a2;r.v_len=a3;r.v_wid=a4;r.v_delay=a5;r.v_back=a6;r.has_v_back=true;r.v_side=a7;r.v_ph=a8;r.v_w=a9;r.v_amp=a10;r.v_sink=a11;r.v_va=a12;r.v_tilt=a13;if(!isNaN(a14!.v_vx)){r.v_vx=a14!.v_vx;}if(!isNaN(a14!.v_vy)){r.v_vy=a14!.v_vy;}if(!isNaN(a14!.v_a)){r.v_a=a14!.v_a;}if(!isNaN(a14!.v_len)){r.v_len=a14!.v_len;}if(!isNaN(a14!.v_wid)){r.v_wid=a14!.v_wid;}if(!isNaN(a14!.v_delay)){r.v_delay=a14!.v_delay;}if(a14!.has_v_back){r.v_back=a14!.v_back;r.has_v_back=true;}if(!isNaN(a14!.v_side)){r.v_side=a14!.v_side;}if(!isNaN(a14!.v_ph)){r.v_ph=a14!.v_ph;}if(!isNaN(a14!.v_w)){r.v_w=a14!.v_w;}if(!isNaN(a14!.v_amp)){r.v_amp=a14!.v_amp;}if(!isNaN(a14!.v_sink)){r.v_sink=a14!.v_sink;}if(!isNaN(a14!.v_va)){r.v_va=a14!.v_va;}if(!isNaN(a14!.v_tilt)){r.v_tilt=a14!.v_tilt;}if(!isNaN(a14!.v_max)){r.v_max=a14!.v_max;}if(!isNaN(a14!.v_life)){r.v_life=a14!.v_life;}if(!isNaN(a14!.v_age)){r.v_age=a14!.v_age;}if(a14!.has_v_landed){r.v_landed=a14!.v_landed;r.has_v_landed=true;}if(!isNaN(a14!.v_x)){r.v_x=a14!.v_x;}if(!isNaN(a14!.v_y)){r.v_y=a14!.v_y;}r.v_max=a15;r.v_age=a16;r.v_landed=a17;r.has_v_landed=true;return r;}
function $get4800(a:Array<Record3241|null>,i:f64):Record3241|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get4805(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
let savedFx:Record4281=changetype<Record4281>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1076();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21])))];o.v_glow=PARAM[22];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_967(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
