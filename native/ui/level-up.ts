// Native port of ui/level-up; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2035{v_length:f64=NaN;}
class Record2955{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3355{v_mini:Record3358=changetype<Record3358>(0);v_big:Record3358=changetype<Record3358>(0);}
class Record3358{v_h:f64=NaN;v_space:f64=NaN;v_gap:f64=NaN;v_glyphs:Record3367=changetype<Record3367>(0);}
class Record8814{v_ch:string="";v_g:Record8891|null=changetype<Record8891>(0);v_x:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;}
class Record3367{v_0:Record8891|null=changetype<Record8891>(0);v_1:Record8891|null=changetype<Record8891>(0);v_2:Record8891|null=changetype<Record8891>(0);v_3:Record8891|null=changetype<Record8891>(0);v_4:Record8891|null=changetype<Record8891>(0);v_5:Record8891|null=changetype<Record8891>(0);v_6:Record8891|null=changetype<Record8891>(0);v_7:Record8891|null=changetype<Record8891>(0);v_8:Record8891|null=changetype<Record8891>(0);v_9:Record8891|null=changetype<Record8891>(0);v_A:Record8891|null=changetype<Record8891>(0);v_B:Record8891|null=changetype<Record8891>(0);v_C:Record8891|null=changetype<Record8891>(0);v_D:Record8891|null=changetype<Record8891>(0);v_E:Record8891|null=changetype<Record8891>(0);v_F:Record8891|null=changetype<Record8891>(0);v_G:Record8891|null=changetype<Record8891>(0);v_H:Record8891|null=changetype<Record8891>(0);v_I:Record8891|null=changetype<Record8891>(0);v_J:Record8891|null=changetype<Record8891>(0);v_K:Record8891|null=changetype<Record8891>(0);v_L:Record8891|null=changetype<Record8891>(0);v_M:Record8891|null=changetype<Record8891>(0);v_N:Record8891|null=changetype<Record8891>(0);v_O:Record8891|null=changetype<Record8891>(0);v_P:Record8891|null=changetype<Record8891>(0);v_Q:Record8891|null=changetype<Record8891>(0);v_R:Record8891|null=changetype<Record8891>(0);v_S:Record8891|null=changetype<Record8891>(0);v_T:Record8891|null=changetype<Record8891>(0);v_U:Record8891|null=changetype<Record8891>(0);v_V:Record8891|null=changetype<Record8891>(0);v_W:Record8891|null=changetype<Record8891>(0);v_X:Record8891|null=changetype<Record8891>(0);v_Y:Record8891|null=changetype<Record8891>(0);v_Z:Record8891|null=changetype<Record8891>(0);v__u2b_:Record8891|null=changetype<Record8891>(0);v__u2d_:Record8891|null=changetype<Record8891>(0);v__u21_:Record8891|null=changetype<Record8891>(0);v__u3f_:Record8891|null=changetype<Record8891>(0);v__u2e_:Record8891|null=changetype<Record8891>(0);v__u2c_:Record8891|null=changetype<Record8891>(0);v__u3a_:Record8891|null=changetype<Record8891>(0);v__u2f_:Record8891|null=changetype<Record8891>(0);v__u25_:Record8891|null=changetype<Record8891>(0);v_x:Record8891|null=changetype<Record8891>(0);v__u2a_:Record8891|null=changetype<Record8891>(0);v__u27_:Record8891|null=changetype<Record8891>(0);v__u28_:Record8891|null=changetype<Record8891>(0);v__u29_:Record8891|null=changetype<Record8891>(0);v__u3c_:Record8891|null=changetype<Record8891>(0);v__u3e_:Record8891|null=changetype<Record8891>(0);v__u3d_:Record8891|null=changetype<Record8891>(0);v__:Record8891|null=changetype<Record8891>(0);v__u23_:Record8891|null=changetype<Record8891>(0);}
class Record8891{v_rows:Array<Array<bool>|null>=changetype<Array<Array<bool>|null>>(0);v_w:f64=NaN;}
class Record8836{v_letters:Array<Record8814>=changetype<Array<Record8814>>(0);v_w:f64=NaN;v_h:f64=NaN;}
class Record8880{v_g:Record8891|null=changetype<Record8891>(0);v_sy:f64=NaN;v_sx:f64=NaN;v_slant:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_flash:f64=NaN;v_a:f64=NaN;}
class Record871{v_ow:f64=NaN;v_fill:Array<f64>=changetype<Array<f64>>(0);v_shine:f64=NaN;v_glint:f64=NaN;v_shineY:f64=NaN;v_edge:f64=NaN;v_under:f64=NaN;v_outline:f64=NaN;v_shadow:f64=NaN;}
class Record10217{v_x:f64=NaN;v_sp:f64=NaN;v_per:f64=NaN;v_duty:f64=NaN;v_ph:f64=NaN;v_lvl:f64=NaN;v_end:f64=NaN;}
class Record1546{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_text:string="";v_seed:f64=NaN;}
class Record11121{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record11206{v_g:Record8891|null=changetype<Record8891>(0);v_w:f64=NaN;v_cx:f64=NaN;v_born:f64=NaN;v_pop:f64=NaN;v_off:f64=NaN;v_v:f64=NaN;v_sq:f64=NaN;v_flash:f64=NaN;v_on:bool=false;has_v_on:bool=false;v_landed:bool=false;has_v_landed:bool=false;v_rest:bool=false;has_v_rest:bool=false;v_burst:bool=false;has_v_burst:bool=false;}
class Record11270{v_length:f64=NaN;}
class Record11321{v_x:f64=NaN;v_y:f64=NaN;v_t0:f64=NaN;v_dur:f64=NaN;v_L:f64=NaN;}
class Record11491{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record11376{v_back:bool=false;has_v_back:bool=false;v_vx:f64=NaN;v_vy:f64=NaN;v_len:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_c:f64=NaN;v_life:f64=NaN;}
class support_Class619{v_list:Array<Record2169|null>=changetype<Array<Record2169|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2134=$object14999()){(this.v_list = []);
(this.v_ground = ($nullish15000=support_opts_625.v_ground,($nullish15000==null?(support_fn628):$nullish15000)));}
add(support_b_635:Record2169|null=changetype<Record2169>(0)):void{let support_life_637:f64=($nullish14982=support_b_635!.v_life,(isNaN($nullish14982)?1.0:$nullish14982));
this.v_list.push($object14983(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2169|null=$get14985(this.v_list,support_i_649);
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
if(($logical14987=($logical14986=(support_b_651!.v_g <= f64(0.0)),$logical14986?true:(support_b_651!.v_y < f64(support_floor_653))),$logical14987?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical14988=(support_b_651!.v_bounce > f64(0.0)),$logical14988?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items14989=this.v_list;for(let $i14990:i32=0;$i14990<$items14989.length;$i14990++){let support_b_663:Record2169|null=$items14989[$i14990];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array14992(((($nullish14993=support_b_663!.v_ramp,($nullish14993==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish14993))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get14994(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get14995(support_R_673,(f64(support_n_675) - f64(1.0))):$get14996(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get14997(support_R_673,(f64(support_n_675) - f64(3.0))):$get14998(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2112{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2124{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record10211{v_length:f64=NaN;}
class Record2169{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2134{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical14552:bool=false;
let $logical14561:f64=NaN;
let $logical14562:f64=NaN;
let $logical14581:bool=false;
let $nullish14589:f64=NaN;
let $nullish14590:f64=NaN;
let $logical14591:bool=false;
let $logical14592:bool=false;
let $logical14593:bool=false;
let $logical14594:bool=false;
let $logical14596:bool=false;
let $logical14598:bool=false;
let $logical14599:bool=false;
let $nullish14605:Record8891|null=changetype<Record8891>(0);
let $nullish14606:Record8891|null=changetype<Record8891>(0);
let $nullish14612:f64=NaN;
let $nullish14613:f64=NaN;
let $nullish14615:f64=NaN;
let $nullish14616:f64=NaN;
let $nullish14621:f64=NaN;
let $nullish14623:f64=NaN;
let $logical14624:f64=NaN;
let $logical14626:bool=false;
let $logical14627:bool=false;
let $logical14628:bool=false;
let $nullish14629:f64=NaN;
let $logical14630:bool=false;
let $logical14631:bool=false;
let $logical14632:bool=false;
let $nullish14634:f64=NaN;
let $logical14635:f64=NaN;
let $logical14636:f64=NaN;
let $logical14637:f64=NaN;
let $nullish14639:f64=NaN;
let $nullish14640:f64=NaN;
let $logical14641:bool=false;
let $logical14643:bool=false;
let $logical14645:bool=false;
let $logical14646:bool=false;
let $logical14650:bool=false;
let $logical14651:bool=false;
let $logical14653:bool=false;
let $logical14654:bool=false;
let $logical14658:bool=false;
let $logical14660:bool=false;
let $logical14661:bool=false;
let $logical14662:bool=false;
let $logical14663:bool=false;
let $logical14664:bool=false;
let $logical14666:bool=false;
let $logical14672:bool=false;
let $logical14673:bool=false;
let $logical14675:bool=false;
let $logical14676:bool=false;
let $logical14677:bool=false;
let $logical14678:f64=NaN;
let $logical14679:f64=NaN;
let $logical14681:f64=NaN;
let $logical14682:bool=false;
let $logical14683:bool=false;
let $logical14684:bool=false;
let $logical14686:bool=false;
let $logical14687:bool=false;
let $logical14689:bool=false;
let $logical14692:bool=false;
let $logical14703:bool=false;
let $logical14735:f64=NaN;
let $logical14739:bool=false;
let $logical14742:bool=false;
let $logical14744:bool=false;
let $logical14748:bool=false;
let $logical14758:bool=false;
let $logical14760:bool=false;
let $logical14761:bool=false;
let $logical14764:bool=false;
let $logical14765:bool=false;
let $logical14767:MaskActor=changetype<MaskActor>(0);
let $logical14768:bool=false;
let $logical14769:bool=false;
let $logical14780:bool=false;
let $logical14781:bool=false;
let $logical14796:bool=false;
let $logical14801:bool=false;
let $logical14811:bool=false;
let $logical14814:bool=false;
let $logical14818:bool=false;
let $logical14821:bool=false;
let $logical14831:bool=false;
let $logical14832:bool=false;
let $logical14833:bool=false;
let $logical14836:bool=false;
let $logical14845:bool=false;
let $logical14846:bool=false;
let $logical14849:bool=false;
let $logical14852:bool=false;
let $logical14855:bool=false;
let $logical14860:bool=false;
let $nullish14982:f64=NaN;
let $logical14986:bool=false;
let $logical14987:bool=false;
let $logical14988:bool=false;
let $nullish14991:Array<f64>=changetype<Array<f64>>(0);
let $nullish14993:Array<f64>=changetype<Array<f64>>(0);
let $nullish15000:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_drawRush_1330:((a0:Writer,a1:bool)=>void)=changetype<((a0:Writer,a1:bool)=>void)>(0);
let scene_rush_1328:Array<Record11376|null>=changetype<Array<Record11376|null>>(0);
let scene_gather_1326:f64=NaN;
let scene_nextHalo_1324:f64=NaN;
let scene_released_1322:bool=false;
let scene_t_1320:f64=NaN;
let scene_halos_1318:Array<f64>=changetype<Array<f64>>(0);
let scene_sats_1303:Array<Record11321>=changetype<Array<Record11321>>(0);
let scene_right_1301:f64=NaN;
let scene_lets_1287:Array<Record11206>=changetype<Array<Record11206>>(0);
let scene_X0_1285:f64=NaN;
let scene_BASE_1283:f64=NaN;
let scene_spawn_1256:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64)=>void)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64)=>void)>(0);
let scene_lights_1254:Lights=changetype<Lights>(0);
let scene_ps_1249:Particles=changetype<Particles>(0);
let scene_SHADOW_1247:f64=NaN;
let scene_A_1245:MaskActor=changetype<MaskActor>(0);
let scene_R_1243:Rng=changetype<Rng>(0);
let scene_C_1241:Array<f64>=changetype<Array<f64>>(0);
let scene_sh_1220:f64=NaN;
let scene_C_1200:Array<f64>=changetype<Array<f64>>(0);
let scene_ry_1173:f64=NaN;
let scene_rx_1171:f64=NaN;
let scene_k_1169:f64=NaN;
let scene_C_1167:Array<f64>=changetype<Array<f64>>(0);
let shared_t_1062:f64=NaN;
let shared_k_1061:f64=NaN;
let shared_m_1032:MaskBits=changetype<MaskBits>(0);
let shared_gx_932:f64=NaN;
let shared_H_899:f64=NaN;
let shared_W_897:f64=NaN;
let shared_y1_885:f64=NaN;
let shared_x1_883:f64=NaN;
let shared_y0_881:f64=NaN;
let shared_x0_879:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical14552=(numbers_t_415 <= f64(numbers_t0_416)),$logical14552?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array14553((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object14554()):Array<Array<f64>|null>{const $bind14555:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind14555.v_jag)?0.22:$bind14555.v_jag);let shape_depth_485:f64=(isNaN($bind14555.v_depth)?5.0:$bind14555.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get14556(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind14558:Array<f64>|null=$get14557(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind14558![0];let shape_ay_498:f64=$bind14558![1];const $bind14560:Array<f64>|null=$get14559(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind14560![0];let shape_by_503:f64=$bind14560![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push14564(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical14561=shape_L_509,truth($logical14561)?$logical14561:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical14562=shape_L_509,truth($logical14562)?$logical14562:1.0)))))) * f64(shape_off_511))))],$get14563(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object14565()):Array<Array<Array<f64>|null>>{const $bind14566:Record514=$arg2;let shape_count_521:f64=(isNaN($bind14566.v_count)?3.0:$bind14566.v_count);let shape_len_523:f64=(isNaN($bind14566.v_len)?20.0:$bind14566.v_len);let shape_jag_525:f64=(isNaN($bind14566.v_jag)?0.3:$bind14566.v_jag);let shape_spread_527:f64=(isNaN($bind14566.v_spread)?0.9:$bind14566.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind14568:Array<f64>|null=$get14567(shape_path_519,shape_i_533);let shape_x_536:f64=$bind14568![0];let shape_y_538:f64=$bind14568![1];const $bind14570:Array<f64>|null=$get14569(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind14570![0];let shape_py_543:f64=$bind14570![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object14571(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from14576(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array14578((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get14579(support_R_707,(f64(support_n_709) - f64(2.0))):$get14580(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical14581=(support_r_739 <= f64(0.0)),$logical14581?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array14582((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get14583(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get14584(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get14585(support_R_750,(f64(support_n_752) - f64(3.0))):$get14586(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record2955=$object14587()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array14588((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish14589=support_opts_786.v_a,(isNaN($nullish14589)?1.0:$nullish14589));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish14590=support_opts_786.v_glint,(isNaN($nullish14590)?-(1.0):$nullish14590));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical14594=($logical14592=($logical14591=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical14591?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical14592?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical14594?true:(($logical14593=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical14593?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get14595(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical14596=(support_glint_805 >= f64(0.0)),$logical14596?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get14597(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical14599=($logical14598=(support_u_816 >= f64(0.0)),$logical14598?(support_u_816 <= f64(1.0)):false),$logical14599?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_spell_836(shared_str_852:string="",shared_font_853:string="big"):Record8836{let shared_F_855:Record3358=$key14600(shared_FONTS_846,shared_font_853);let shared_letters_857:Array<Record8814>=[];
let shared_x_859:f64=0.0;
{const $str14601=shared_str_852;for(let $ch14602:i32=0;$ch14602<$str14601.length;$ch14602++){let shared_ch_861:string=$str14601.charAt($ch14602);{let shared_g_863:Record8891|null=($nullish14606=($nullish14605=$key14603(shared_F_855.v_glyphs,shared_ch_861),($nullish14605==null?$key14604(shared_F_855.v_glyphs,shared_ch_861.toUpperCase()):$nullish14605)),($nullish14606==null?null:$nullish14606));
let shared_w_865:f64=((shared_g_863!=null)?shared_g_863!.v_w:shared_F_855.v_space);
shared_letters_857.push($object14607(shared_ch_861,shared_g_863,shared_x_859,shared_w_865,shared_F_855.v_h));
(shared_x_859 += (f64(shared_w_865) + f64(shared_F_855.v_gap)));}}}
return $object14609(shared_letters_857,Math.max(0.0,(f64(shared_x_859) - f64(shared_F_855.v_gap))),shared_F_855.v_h);
return changetype<Record8836>(0);}
function shared_drawWord_838(shared_p_875:Writer=changetype<Writer>(0),shared_items_876:Array<Record8880|null>=changetype<Array<Record8880|null>>(0),shared_st_877:Record871=changetype<Record871>(0)):void{if(!(truth(shared_items_876.length)))return;
shared_x0_879=Infinity;shared_y0_881=Infinity;shared_x1_883=-(Infinity);shared_y1_885=-(Infinity);
{const $items14610=shared_items_876;for(let $i14611:i32=0;$i14611<$items14610.length;$i14611++){let shared_it_887:Record8880|null=$items14610[$i14611];{let shared_h_889:f64=(f64(shared_it_887!.v_g!.v_rows.length) * f64(shared_it_887!.v_sy));let shared_w_891:f64=(f64(shared_it_887!.v_g!.v_w) * f64(shared_it_887!.v_sx));let shared_sl_893:f64=(f64(Math.abs(($nullish14612=shared_it_887!.v_slant,(isNaN($nullish14612)?0.0:$nullish14612)))) * f64(shared_it_887!.v_g!.v_rows.length));
(shared_x0_879 = Math.min(shared_x0_879,(f64(shared_it_887!.v_x) - f64(shared_sl_893))));
(shared_x1_883 = Math.max(shared_x1_883,(f64((f64(shared_it_887!.v_x) + f64(shared_w_891))) + f64(shared_sl_893))));
(shared_y0_881 = Math.min(shared_y0_881,shared_it_887!.v_y));
(shared_y1_885 = Math.max(shared_y1_885,(f64(shared_it_887!.v_y) + f64(shared_h_889))));}}}
let shared_ow_895:f64=($nullish14613=shared_st_877.v_ow,(isNaN($nullish14613)?1.0:$nullish14613));
(shared_x0_879 = (f64((f64(Math.floor(shared_x0_879)) - f64(1.0))) - f64(shared_ow_895)));
(shared_y0_881 = (f64((f64(Math.floor(shared_y0_881)) - f64(1.0))) - f64(shared_ow_895)));
(shared_x1_883 = (f64((f64(Math.ceil(shared_x1_883)) + f64(2.0))) + f64(shared_ow_895)));
(shared_y1_885 = (f64((f64(Math.ceil(shared_y1_885)) + f64(3.0))) + f64(shared_ow_895)));
shared_W_897=(f64(shared_x1_883) - f64(shared_x0_879));shared_H_899=(f64(shared_y1_885) - f64(shared_y0_881));
if(((f64(shared_W_897) * f64(shared_H_899)) > f64(shared_ids_867.length)))(((shared_ids_867 = new Int16Array(i32((f64((f64(shared_W_897) * f64(shared_H_899))) * f64(2.0)))))) , ((shared_edges_869 = new Uint8Array(i32((f64((f64(shared_W_897) * f64(shared_H_899))) * f64(2.0)))))));
shared_ids_867.fill(i32(0.0));
$array14614((shared_items_876)!,shared_fn904);
let shared_at_949:((a0:f64,a1:f64)=>f64)=shared_fn954;
let shared_F_958:Array<f64>=shared_st_877.v_fill;let shared_nF_960:f64=shared_F_958.length;let shared_shine_962:f64=shared_st_877.v_shine;let shared_glint_964:f64=($nullish14615=shared_st_877.v_glint,(isNaN($nullish14615)?WHITE:$nullish14615));let shared_sy0_966:f64=($nullish14616=shared_st_877.v_shineY,(isNaN($nullish14616)?shared_y0_881:$nullish14616));
{let shared_y_968:f64=shared_y0_881;for(;(shared_y_968 < f64(shared_y1_885));shared_y_968++){let shared_x_970:f64=shared_x0_879;for(;(shared_x_970 < f64(shared_x1_883));shared_x_970++){let shared_id_972:f64=shared_at_949(shared_x_970,shared_y_968);
if(truth(shared_id_972)){let shared_it_974:Record8880|null=$get14617(shared_items_876,(f64(shared_id_972) - f64(1.0)));let shared_v_976:f64=(f64(((f64((f64(shared_y_968) + f64(0.5))) - f64(shared_it_974!.v_y)))) / f64(((f64(shared_it_974!.v_g!.v_rows.length) * f64(shared_it_974!.v_sy)))));
let shared_i_978:f64=Math.min((f64(shared_nF_960) - f64(1.0)),Math.max(0.0,Math.floor((f64(((f64(1.0) - f64(shared_v_976)))) * f64(shared_nF_960)))));
let shared_c_980:f64=$get14618(shared_F_958,shared_i_978);
let shared_e_982:f64=$get14619(shared_edges_869,(f64((f64(((f64(shared_y_968) - f64(shared_y0_881)))) * f64(shared_W_897))) + f64(((f64(shared_x_970) - f64(shared_x0_879))))));
if(truth(f64(i32(i64(shared_e_982))&i32(i64(1.0)))))(shared_c_980 = ($nullish14621=shared_st_877.v_edge,(isNaN($nullish14621)?$get14620(shared_F_958,(f64(shared_nF_960) - f64(1.0))):$nullish14621)));else if(truth(f64(i32(i64(shared_e_982))&i32(i64(2.0)))))(shared_c_980 = ($nullish14623=shared_st_877.v_under,(isNaN($nullish14623)?$get14622(shared_F_958,0.0):$nullish14623)));else if(($logical14624=f64(i32(i64(shared_e_982))&i32(i64(4.0))),truth($logical14624)?(shared_i_978 < f64((f64(shared_nF_960) - f64(1.0)))):false))(shared_c_980 = $get14625(shared_F_958,(f64(shared_i_978) + f64(1.0))));
if(($logical14626=!isNaN(shared_shine_962),$logical14626?(shared_shine_962 != null):false)){let shared_d_984:f64=Math.abs((f64((f64((f64(shared_x_970) + f64(0.5))) - f64((f64(((f64((f64(shared_y_968) + f64(0.5))) - f64(shared_sy0_966)))) * f64(0.6))))) - f64(shared_shine_962)));
if((shared_d_984 < f64(1.1)))(shared_c_980 = WHITE);else if((shared_d_984 < f64(2.4)))(shared_c_980 = shared_glint_964);}
if(($logical14628=(shared_it_974!.v_flash > f64(0.6)),$logical14628?true:(($logical14627=(shared_it_974!.v_flash > f64(0.25)),$logical14627?(shared_v_976 < f64(0.5)):false))))(shared_c_980 = WHITE);
shared_p_875.dot(shared_x_970,shared_y_968,shared_c_980,($nullish14629=shared_it_974!.v_a,(isNaN($nullish14629)?1.0:$nullish14629)));
continue;}
let shared_n_986:f64=0.0;
{let shared_dy_988:f64=-(shared_ow_895);for(;($logical14630=(shared_dy_988 <= f64(shared_ow_895)),$logical14630?!(truth(shared_n_986)):false);shared_dy_988++){let shared_dx_990:f64=-(shared_ow_895);for(;($logical14631=(shared_dx_990 <= f64(shared_ow_895)),$logical14631?!(truth(shared_n_986)):false);shared_dx_990++)if(($logical14632=(shared_ow_895 < f64(2.0)),$logical14632?true:((f64(Math.abs(shared_dx_990)) + f64(Math.abs(shared_dy_988))) < f64(4.0))))(shared_n_986 = shared_at_949((f64(shared_x_970) + f64(shared_dx_990)),(f64(shared_y_968) + f64(shared_dy_988))));}}
if(truth(shared_n_986)){shared_p_875.dot(shared_x_970,shared_y_968,shared_st_877.v_outline,($nullish14634=$get14633(shared_items_876,(f64(shared_n_986) - f64(1.0)))!.v_a,(isNaN($nullish14634)?1.0:$nullish14634)));
continue;}
let shared_s_992:f64=($logical14636=($logical14635=shared_at_949((f64(shared_x_970) - f64(shared_ow_895)),(f64((f64(shared_y_968) - f64(1.0))) - f64(shared_ow_895))),truth($logical14635)?$logical14635:shared_at_949((f64((f64(shared_x_970) + f64(1.0))) - f64(shared_ow_895)),(f64((f64(shared_y_968) - f64(1.0))) - f64(shared_ow_895)))),truth($logical14636)?$logical14636:shared_at_949((f64(shared_x_970) - f64(shared_ow_895)),(f64(shared_y_968) - f64(shared_ow_895))));
if(truth(($logical14637=shared_s_992,truth($logical14637)?shared_st_877.v_shadow:$logical14637)))shared_p_875.dot(shared_x_970,shared_y_968,shared_st_877.v_shadow,(f64((($nullish14639=$get14638(shared_items_876,(f64(shared_s_992) - f64(1.0)))!.v_a,(isNaN($nullish14639)?1.0:$nullish14639)))) * f64(0.9)));}}}}
function shared_fn904(shared_it_905:Record8880|null=changetype<Record8880>(0),shared_k_906:f64=NaN,$arg2:Array<Record8880|null>=changetype<Array<Record8880|null>>(0)):void{let shared_g_908:Record8891|null=shared_it_905!.v_g;let shared_gh_910:f64=shared_g_908!.v_rows.length;let shared_h_912:f64=(f64(shared_gh_910) * f64(shared_it_905!.v_sy));let shared_bot_914:f64=(f64(shared_it_905!.v_y) + f64(shared_h_912));let shared_sl_916:f64=($nullish14640=shared_it_905!.v_slant,(isNaN($nullish14640)?0.0:$nullish14640));
{let shared_py_918:f64=Math.floor(shared_it_905!.v_y);for(;(shared_py_918 < f64(Math.ceil(shared_bot_914)));shared_py_918++){let shared_gy_920:f64=Math.floor((f64(((f64((f64(shared_py_918) + f64(0.5))) - f64(shared_it_905!.v_y)))) / f64(shared_it_905!.v_sy)));
if(($logical14641=(shared_gy_920 < f64(0.0)),$logical14641?true:(shared_gy_920 >= f64(shared_gh_910))))continue;
let shared_shift_922:f64=round((f64(((f64(((f64((f64(shared_bot_914) - f64(shared_py_918))) - f64(0.5)))) / f64(shared_it_905!.v_sy)))) * f64(shared_sl_916)));
let shared_ry_924:f64=(f64((f64((f64(shared_py_918) + f64(0.5))) - f64(shared_it_905!.v_y))) - f64((f64(shared_gy_920) * f64(shared_it_905!.v_sy))));let shared_row_926:Array<bool>|null=$get14642(shared_g_908!.v_rows,shared_gy_920);
{let shared_px_928:f64=(f64(Math.floor((f64(shared_it_905!.v_x) + f64(shared_shift_922)))) - f64(1.0));for(;(shared_px_928 <= f64(Math.ceil((f64((f64(shared_it_905!.v_x) + f64(shared_shift_922))) + f64((f64(shared_g_908!.v_w) * f64(shared_it_905!.v_sx)))))));shared_px_928++){let shared_fx_930:f64=(f64((f64((f64(shared_px_928) + f64(0.5))) - f64(shared_it_905!.v_x))) - f64(shared_shift_922));shared_gx_932=Math.floor((f64(shared_fx_930) / f64(shared_it_905!.v_sx)));
if(($logical14645=($logical14643=(shared_gx_932 < f64(0.0)),$logical14643?true:(shared_gx_932 >= f64(shared_g_908!.v_w))),$logical14645?true:!($get14644(shared_row_926,shared_gx_932))))continue;
let shared_i_934:f64=(f64((f64(((f64(shared_py_918) - f64(shared_y0_881)))) * f64(shared_W_897))) + f64(((f64(shared_px_928) - f64(shared_x0_879)))));
if(($logical14646=(shared_i_934 < f64(0.0)),$logical14646?true:(shared_i_934 >= f64((f64(shared_W_897) * f64(shared_H_899))))))continue;
$store14647(shared_ids_867,shared_i_934,(f64(shared_k_906) + f64(1.0)));
let shared_rx_936:f64=(f64(shared_fx_930) - f64((f64(shared_gx_932) * f64(shared_it_905!.v_sx))));let shared_up_938:Array<bool>|null=((shared_gy_920 > f64(0.0))?$get14648(shared_g_908!.v_rows,(f64(shared_gy_920) - f64(1.0))):null);let shared_dn_940:Array<bool>|null=((shared_gy_920 < f64((f64(shared_gh_910) - f64(1.0))))?$get14649(shared_g_908!.v_rows,(f64(shared_gy_920) + f64(1.0))):null);
let shared_open_942:((a0:Array<bool>|null)=>bool)=shared_fn946;
$store14655(shared_edges_869,shared_i_934,f64(i32(i64(f64(i32(i64(((($logical14650=(shared_ry_924 < f64(1.0)),$logical14650?shared_open_942(shared_up_938):false)?1.0:0.0))))|i32(i64(((($logical14651=(shared_ry_924 >= f64((f64(shared_it_905!.v_sy) - f64(1.0)))),$logical14651?shared_open_942(shared_dn_940):false)?2.0:0.0)))))))|i32(i64(((($logical14654=(shared_rx_936 < f64(1.0)),$logical14654?!((($logical14653=(shared_gx_932 > f64(0.0)),$logical14653?$get14652(shared_row_926,(f64(shared_gx_932) - f64(1.0))):false))):false)?4.0:0.0))))));}}}}}
function shared_fn946(shared_r_947:Array<bool>|null=changetype<Array<bool>>(0)):bool{return ($logical14661=!((shared_r_947!=null)),$logical14661?true:(($logical14660=($logical14658=!($get14656(shared_r_947,shared_gx_932)),$logical14658?!($get14657(shared_r_947,(f64(shared_gx_932) - f64(1.0)))):false),$logical14660?!($get14659(shared_r_947,(f64(shared_gx_932) + f64(1.0)))):false)));
return false;}
function shared_fn954(shared_x_955:f64=NaN,shared_y_956:f64=NaN):f64{return ((($logical14664=($logical14663=($logical14662=(shared_x_955 < f64(shared_x0_879)),$logical14662?true:(shared_y_956 < f64(shared_y0_881))),$logical14663?true:(shared_x_955 >= f64(shared_x1_883))),$logical14664?true:(shared_y_956 >= f64(shared_y1_885)))?0.0:$get14665(shared_ids_867,(f64((f64(((f64(shared_y_956) - f64(shared_y0_881)))) * f64(shared_W_897))) + f64(((f64(shared_x_955) - f64(shared_x0_879))))))));
return NaN;}
function shared_tintActor_840(shared_p_999:Writer=changetype<Writer>(0),shared_A_1000:MaskActor=changetype<MaskActor>(0),shared_k_1001:f64=NaN,shared_ramp_1002:Array<f64>=changetype<Array<f64>>(0)):void{if(($logical14666=!((shared_A_1000!=null)),$logical14666?true:(shared_k_1001 <= f64(0.12))))return;
let shared_m_1004:MaskBits=shared_A_1000.mask;let shared_pix_1006:Uint32Array=shared_A_1000.pixels;let shared_cut_1008:f64=((shared_k_1001 > f64(0.6))?0.0:((shared_k_1001 > f64(0.3))?0.22:0.5));
{let shared_j_1010:f64=0.0;for(;(shared_j_1010 < f64(shared_m_1004.h));shared_j_1010++){let shared_i_1012:f64=0.0;for(;(shared_i_1012 < f64(shared_m_1004.w));shared_i_1012++){let shared_q_1014:f64=(f64((f64(shared_j_1010) * f64(shared_m_1004.w))) + f64(shared_i_1012));
if(!(truth($get14667(shared_m_1004.data,shared_q_1014))))continue;
let shared_l_1016:f64=((shared_pix_1006!=null)?luma($get14668(shared_pix_1006,shared_q_1014)):0.6);
if((shared_l_1016 < f64(shared_cut_1008)))continue;
shared_p_999.px((f64(shared_A_1000.x) + f64(shared_i_1012)),(f64(shared_A_1000.y) + f64(shared_j_1010)),((shared_l_1016 > f64(0.5))?(((shared_k_1001 > f64(0.8))?WHITE:$get14669(shared_ramp_1002,2.0))):((shared_l_1016 > f64(0.22))?$get14670(shared_ramp_1002,1.0):$get14671(shared_ramp_1002,0.0))));}}}}
function shared_lightActor_842(shared_p_1025:Writer=changetype<Writer>(0),shared_A_1026:MaskActor=changetype<MaskActor>(0),shared_c_1027:f64=NaN,shared_k_1028:f64=NaN,shared_rim_1029:f64=0.0,shared_t_1030:f64=0.0):void{if(($logical14673=!((shared_A_1026!=null)),$logical14673?true:(($logical14672=(shared_k_1028 <= f64(0.01)),$logical14672?(shared_rim_1029 <= f64(0.01)):false))))return;
shared_m_1032=shared_A_1026.mask;let shared_pix_1034:Uint32Array=shared_A_1026.pixels;let shared_has_1036:((a0:f64,a1:f64)=>f64)=shared_fn1041;
{let shared_j_1045:f64=0.0;for(;(shared_j_1045 < f64(shared_m_1032.h));shared_j_1045++){let shared_i_1047:f64=0.0;for(;(shared_i_1047 < f64(shared_m_1032.w));shared_i_1047++){if(!(truth($get14674(shared_m_1032.data,(f64((f64(shared_j_1045) * f64(shared_m_1032.w))) + f64(shared_i_1047))))))continue;
if((shared_k_1028 > f64(0.01)))shared_p_1025.light((f64(shared_A_1026.x) + f64(shared_i_1047)),(f64(shared_A_1026.y) + f64(shared_j_1045)),shared_c_1027,(f64(shared_k_1028) * f64(((f64(1.1) - f64((f64(((f64(0.5) * f64(shared_j_1045)))) / f64(shared_m_1032.h))))))));
if(($logical14677=($logical14676=($logical14675=(shared_rim_1029 <= f64(0.01)),$logical14675?true:!(truth(shared_has_1036((f64(shared_i_1047) - f64(1.0)),shared_j_1045)))),$logical14676?true:!(truth(shared_has_1036((f64(shared_i_1047) + f64(1.0)),shared_j_1045)))),$logical14677?true:!(truth(shared_has_1036(shared_i_1047,(f64(shared_j_1045) - f64(1.0)))))))continue;
if(truth(($logical14679=($logical14678=shared_has_1036((f64(shared_i_1047) - f64(2.0)),shared_j_1045),truth($logical14678)?shared_has_1036((f64(shared_i_1047) + f64(2.0)),shared_j_1045):$logical14678),truth($logical14679)?shared_has_1036(shared_i_1047,(f64(shared_j_1045) - f64(2.0))):$logical14679)))continue;
let shared_f_1049:f64=(f64(shared_rim_1029) * f64(((f64(0.75) + f64((f64(0.35) * f64(noise((f64((f64(shared_j_1045) * f64(0.6))) - f64((f64(shared_t_1030) * f64(8.0)))),(f64(shared_i_1047) * f64(3.0))))))))));
if((shared_f_1049 > f64(0.25)))shared_p_1025.px((f64(shared_A_1026.x) + f64(shared_i_1047)),(f64(shared_A_1026.y) + f64(shared_j_1045)),mix(((shared_pix_1034!=null)?($logical14681=$get14680(shared_pix_1034,(f64((f64(shared_j_1045) * f64(shared_m_1032.w))) + f64(shared_i_1047))),truth($logical14681)?$logical14681:shared_c_1027):shared_c_1027),shared_c_1027,Math.min(0.85,shared_f_1049)));}}}}
function shared_fn1041(shared_i_1042:f64=NaN,shared_j_1043:f64=NaN):f64{return ($logical14686=($logical14684=($logical14683=($logical14682=(shared_i_1042 >= f64(0.0)),$logical14682?(shared_j_1043 >= f64(0.0)):false),$logical14683?(shared_i_1042 < f64(shared_m_1032.w)):false),$logical14684?(shared_j_1043 < f64(shared_m_1032.h)):false),$logical14686?$get14685(shared_m_1032.data,(f64((f64(shared_j_1043) * f64(shared_m_1032.w))) + f64(shared_i_1042))):0.0);
return NaN;}
function shared_haloActor_844(shared_p_1058:Writer=changetype<Writer>(0),shared_A_1059:MaskActor=changetype<MaskActor>(0),shared_c_1060:f64=NaN,$arg3:f64=NaN,$arg4:f64=0.0):void{shared_k_1061=$arg3;shared_t_1062=$arg4;if(($logical14687=!((shared_A_1059!=null)),$logical14687?true:(shared_k_1061 <= f64(0.02))))return;
shared_p_1058.outlineAlpha(shared_A_1059.mask,shared_A_1059.x,shared_A_1059.y,shared_c_1060,shared_fn1067);}
function shared_fn1067(shared_mx_1068:f64=NaN,shared_my_1069:f64=NaN):f64{return (f64(shared_k_1061) * f64(((f64(0.75) + f64((f64(0.45) * f64(noise((f64((f64(shared_my_1069) * f64(0.45))) - f64((f64(shared_t_1062) * f64(7.0)))),(f64(shared_mx_1068) * f64(3.0))))))))));
return NaN;}
function scene_fn1104(scene___1105:f64=NaN,scene_i_1106:f64=NaN):Record10217{return ($object14688((f64((f64(((f64((f64(scene_i_1106) / f64(8.0))) - f64(0.5)))) * f64(1.5))) + f64((f64(((f64(rand(scene_i_1106,1.0)) - f64(0.5)))) * f64(0.16)))),(f64(170.0) + f64((f64(rand(scene_i_1106,2.0)) * f64(170.0)))),(f64(10.0) + f64((f64(rand(scene_i_1106,3.0)) * f64(16.0)))),(f64(0.3) + f64((f64(rand(scene_i_1106,4.0)) * f64(0.35)))),rand(scene_i_1106,5.0),((rand(scene_i_1106,6.0) < f64(0.35))?1.0:2.0),(f64(0.5) + f64((f64(rand(scene_i_1106,7.0)) * f64(0.42))))));
return changetype<Record10217>(0);}
function scene_fn1112(scene_t_1113:f64=NaN):f64{return (((scene_t_1113 < f64(scene_REL_1079))?0.0:(f64((f64(12.0) * f64(((f64(1.0) + f64((f64(0.4) * f64(exp((f64(-(((f64(scene_t_1113) - f64(scene_REL_1079))))) * f64(10.0))))))))))) * f64(((f64(1.0) - f64((f64(0.82) * f64(smooth((f64(scene_RET_1081) - f64(0.12)),(f64(scene_RET_1081) + f64(0.16)),scene_t_1113))))))))));
return NaN;}
function scene_column_1071(scene_p_1119:Writer=changetype<Writer>(0),scene_C_1120:Array<f64>=changetype<Array<f64>>(0),scene_t_1121:f64=NaN):void{let scene_a_1123:f64=(f64(scene_t_1121) - f64(scene_REL_1079));
if(($logical14689=(scene_a_1123 < f64(0.0)),$logical14689?true:(scene_t_1121 > f64(scene_GONE_1083))))return;
let scene_top_1125:f64=(f64(-(scene_TOP_1085)) * f64(ease_outExpo(clamp((f64(scene_a_1123) / f64(0.12))))));let scene_bot_1127:f64=(f64(-(scene_TOP_1085)) * f64(ease_inCubic(numbers_seg_397(scene_t_1121,scene_RET_1081,scene_GONE_1083))));let scene_W_1129:f64=scene_widthAt_1108(scene_t_1121);let scene_k_1131:f64=(f64(1.0) - f64(smooth(scene_RET_1081,scene_GONE_1083,scene_t_1121)));
scene_p_1119.glowLine(0.0,scene_top_1125,0.0,Math.min(scene_bot_1127,-(34.0)),(f64((f64(scene_W_1129) * f64(1.6))) + f64(6.0)),$get14690(scene_C_1120,5.0),(f64((f64(0.2) * f64(scene_k_1131))) + f64(0.06)));
scene_p_1119.glowLine(0.0,scene_top_1125,0.0,Math.min(scene_bot_1127,-(40.0)),5.0,WHITE,(f64(0.18) * f64(scene_k_1131)));
if((scene_a_1123 < f64(0.04))){{let scene_y_1133:f64=Math.floor(scene_top_1125);for(;(scene_y_1133 < f64(scene_bot_1127));scene_y_1133++){let scene_wr_1135:f64=(f64((f64(scene_W_1129) * f64(0.55))) * f64(((f64(1.0) - f64((f64(0.3) * f64(((f64(-(scene_y_1133)) / f64(scene_TOP_1085))))))))));
{let scene_x_1137:f64=Math.floor(-(scene_wr_1135));for(;(scene_x_1137 <= f64(Math.ceil(scene_wr_1135)));scene_x_1137++)scene_p_1119.dot(scene_x_1137,scene_y_1133,((Math.abs((f64(scene_x_1137) + f64(0.5))) < f64((f64(scene_wr_1135) - f64(1.5))))?WHITE:$get14691(scene_C_1120,6.0)),(f64(clamp((f64(((f64(scene_y_1133) + f64(scene_TOP_1085)))) / f64(20.0)))) * f64(1.5)));}}}
return;}
{let scene_y_1139:f64=Math.ceil(scene_top_1125);for(;(scene_y_1139 < f64(Math.ceil(scene_bot_1127)));scene_y_1139++){let scene_h_1141:f64=(f64(-(scene_y_1139)) / f64(scene_TOP_1085));let scene_fade_1143:f64=(f64(clamp((f64(((f64(scene_y_1139) + f64(scene_TOP_1085)))) / f64(16.0)))) * f64((((scene_t_1121 < f64(scene_RET_1081))?1.0:clamp((f64(((f64(scene_bot_1127) - f64(scene_y_1139)))) / f64(10.0)))))));let scene_head_1145:bool=($logical14692=((f64(scene_y_1139) - f64(scene_top_1125)) < f64(3.0)),$logical14692?(scene_a_1123 < f64(0.16)):false);
let scene_wr_1147:f64=(f64((f64(scene_W_1129) * f64(((f64(1.0) - f64((f64(0.3) * f64(scene_h_1141)))))))) + f64((f64(0.9) * f64(noise2((f64(scene_y_1139) * f64(0.2)),(f64(scene_t_1121) * f64(12.0)),3.0)))));
{const $items14693=[-(1.0),1.0];for(let $i14694:i32=0;$i14694<$items14693.length;$i14694++){let scene_s_1149:f64=$items14693[$i14694];{let scene_run_1151:bool=(numbers_fract_390((f64((f64((f64(scene_y_1139) * f64(0.06))) + f64((f64(scene_t_1121) * f64(3.4))))) + f64((((scene_s_1149 > f64(0.0))?0.5:0.0))))) < f64(0.78));let scene_xw_1153:f64=(f64(scene_s_1149) * f64(scene_wr_1147));
scene_p_1119.dot(scene_xw_1153,scene_y_1139,(scene_head_1145?WHITE:(scene_run_1151?$get14695(scene_C_1120,6.0):$get14696(scene_C_1120,5.0))),(f64(scene_fade_1143) * f64(1.4)));
scene_p_1119.dot((f64(scene_xw_1153) + f64(scene_s_1149)),scene_y_1139,$get14697(scene_C_1120,4.0),(f64(scene_fade_1143) * f64(((scene_run_1151?0.5:0.25)))));
if(scene_run_1151)scene_p_1119.dot((f64(scene_xw_1153) - f64(scene_s_1149)),scene_y_1139,$get14698(scene_C_1120,5.0),(f64(scene_fade_1143) * f64(1.2)));}}}
scene_p_1119.dot(0.0,scene_y_1139,WHITE,(f64(scene_fade_1143) * f64(1.6)));
scene_p_1119.dot(-(1.0),scene_y_1139,((noise2((f64(scene_y_1139) * f64(0.3)),(f64(scene_t_1121) * f64(14.0)),5.0) > f64(-(0.2)))?WHITE:$get14699(scene_C_1120,6.0)),(f64(scene_fade_1143) * f64(1.3)));
if((noise2((f64(scene_y_1139) * f64(0.25)),(f64(scene_t_1121) * f64(9.0)),8.0) > f64(0.25)))scene_p_1119.dot(1.0,scene_y_1139,$get14700(scene_C_1120,6.0),(f64(scene_fade_1143) * f64(1.2)));
{const $items14701=scene_STRANDS_1099;for(let $i14702:i32=0;$i14702<$items14701.length;$i14702++){let scene_S_1155:Record10217=$items14701[$i14702];{if((scene_h_1141 > f64(scene_S_1155.v_end)))continue;
let scene_ph_1157:f64=numbers_fract_390((f64((f64(((f64(scene_y_1139) + f64((f64(scene_t_1121) * f64(scene_S_1155.v_sp)))))) / f64(scene_S_1155.v_per))) + f64(scene_S_1155.v_ph)));
if((scene_ph_1157 > f64(scene_S_1155.v_duty)))continue;
let scene_u_1159:f64=(f64(scene_ph_1157) / f64(scene_S_1155.v_duty));
scene_p_1119.px((f64(scene_S_1155.v_x) * f64(scene_wr_1147)),scene_y_1139,(($logical14703=scene_head_1145,$logical14703?true:(scene_u_1159 < f64(0.2)))?WHITE:((scene_u_1159 < f64(0.65))?$get14704(scene_C_1120,(f64(7.0) - f64(scene_S_1155.v_lvl))):$get14705(scene_C_1120,(f64(6.0) - f64(scene_S_1155.v_lvl))))));}}}}}}
function scene_plate_1073(scene_p_1166:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_t_1168:f64=NaN,$arg3:f64=NaN):void{scene_C_1167=$arg1;scene_k_1169=$arg3;if((scene_k_1169 <= f64(0.02)))return;
scene_rx_1171=(f64((f64(9.0) + f64((f64(9.0) * f64(scene_k_1169))))) + f64(sin((f64(scene_t_1168) * f64(9.0)))));scene_ry_1173=2.2;
scene_p_1166.shade(-(scene_rx_1171),-(scene_ry_1173),scene_rx_1171,scene_ry_1173,scene_fn1179);
scene_p_1166.glow(0.0,-(1.0),(f64(scene_rx_1171) * f64(2.2)),$get14706(scene_C_1167,4.0),(f64(0.35) * f64(scene_k_1169)));}
function scene_fn1179(scene_x_1180:f64=NaN,scene_y_1181:f64=NaN,scene_o_1182:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_1184:f64=(f64(scene_x_1180) / f64(scene_rx_1171));let scene_dy_1186:f64=(f64(scene_y_1181) / f64(scene_ry_1173));let scene_d_1188:f64=Math.sqrt((f64((f64(scene_dx_1184) * f64(scene_dx_1184))) + f64((f64(scene_dy_1186) * f64(scene_dy_1186)))));
if((scene_d_1188 > f64(1.0)))return NaN;
let scene_u_1190:f64=(f64(scene_d_1188) / f64(Math.max(0.05,scene_k_1169)));
(scene_o_1182.c = ((scene_u_1190 < f64(0.3))?WHITE:((scene_u_1190 < f64(0.55))?$get14707(scene_C_1167,6.0):((scene_u_1190 < f64(0.8))?$get14708(scene_C_1167,5.0):$get14709(scene_C_1167,4.0)))));
(scene_o_1182.a = ((scene_d_1188 < f64((f64(0.6) * f64(scene_k_1169))))?1.0:(f64((f64(scene_k_1169) * f64(((f64(1.0) - f64(scene_d_1188)))))) * f64(2.2))));
return NaN;}
function scene_rays_1075(scene_p_1199:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_t_1201:f64=NaN,scene_k_1202:f64=NaN,scene_cx_1203:f64=NaN,scene_cy_1204:f64=NaN):void{scene_C_1200=$arg1;if((scene_k_1202 <= f64(0.02)))return;
{let scene_i_1206:f64=0.0;for(;(scene_i_1206 < f64(20.0));scene_i_1206++){let scene_an_1208:f64=(f64((f64(((f64(scene_i_1206) / f64(20.0)))) * f64(TAU))) + f64(0.08));let scene_ca_1210:f64=cos(scene_an_1208);let scene_sa_1212:f64=sin(scene_an_1208);let scene_long_1214:bool=((f64(scene_i_1206) % f64(2.0)) == 0.0);
if((Math.abs(scene_sa_1212) < f64(0.4)))continue;
let scene_r0_1216:f64=(f64((f64(1.0) / f64(Math.sqrt((f64(pow(((f64(scene_ca_1210) / f64(52.0))),2.0)) + f64(pow(((f64(scene_sa_1212) / f64(12.0))),2.0))))))) + f64((f64(2.0) * f64(scene_k_1202))));let scene_len_1218:f64=(f64(((scene_long_1214?(f64(15.0) + f64((f64(7.0) * f64(rand(scene_i_1206,9.0))))):(f64(7.0) + f64((f64(4.0) * f64(rand(scene_i_1206,8.0)))))))) * f64(scene_k_1202));
if((scene_len_1218 < f64(1.0)))continue;
scene_sh_1220=(f64(0.75) + f64((f64(0.25) * f64(sin((f64((f64(scene_t_1201) * f64(7.0))) + f64((f64(scene_i_1206) * f64(2.1)))))))));let scene_x0_1222:f64=(f64(scene_cx_1203) + f64((f64(scene_ca_1210) * f64(scene_r0_1216))));let scene_y0_1224:f64=(f64(scene_cy_1204) + f64((f64(scene_sa_1212) * f64(scene_r0_1216))));
scene_p_1199.lineBoth(scene_x0_1222,scene_y0_1224,(f64(scene_x0_1222) + f64((f64(scene_ca_1210) * f64(scene_len_1218)))),(f64(scene_y0_1224) + f64((f64(scene_sa_1212) * f64(scene_len_1218)))),scene_fn1228,scene_fn1233);}}}
function scene_fn1228(scene_u_1229:f64=NaN):f64{return (((scene_u_1229 < f64(0.3))?$get14710(scene_C_1200,7.0):((scene_u_1229 < f64(0.6))?$get14711(scene_C_1200,6.0):$get14712(scene_C_1200,5.0))));
return NaN;}
function scene_fn1233(scene_u_1234:f64=NaN):f64{return (f64(scene_sh_1220) * f64((((scene_u_1234 < f64(0.55))?1.3:(f64(((f64(1.3) * f64(((f64(1.0) - f64(scene_u_1234))))))) / f64(0.45))))));
return NaN;}
function scene_create_1077(scene_o_1239:Record1546=changetype<Record1546>(0)):Record11491{scene_C_1241=fit(scene_o_1239.v_palette,8.0);scene_R_1243=new Rng(scene_o_1239.v_seed);scene_A_1245=scene_o_1239.v_actor;scene_SHADOW_1247=scale($get14713(scene_C_1241,0.0),0.5);
scene_ps_1249=new Particles(scene_R_1243,scene_fn1252,[$get14719(scene_C_1241,7.0),$get14720(scene_C_1241,6.0),$get14721(scene_C_1241,5.0),$get14722(scene_C_1241,3.0)],0);scene_lights_1254=new Lights();
scene_spawn_1256=scene_fn1269;
let scene_word_1281:Record8836=shared_spell_836(scene_o_1239.v_text);scene_BASE_1283=(f64(scene_TY_1087) + f64(14.0));scene_X0_1285=-(scene_word_1281.v_w);
scene_lets_1287=$array14724(($array14725((scene_word_1281.v_letters)!,scene_fn1291))!,scene_fn1297);
scene_right_1301=(f64(scene_X0_1285) + f64((f64(scene_word_1281.v_w) * f64(2.0))));
scene_sats_1303=$from14728(8.0,scene_fn1308);
scene_halos_1318=[];
scene_t_1320=0.0;scene_released_1322=false;scene_nextHalo_1324=(f64(scene_REL_1079) + f64(0.03));scene_gather_1326=0.0;
scene_rush_1328=[];
scene_drawRush_1330=scene_fn1334;
return $object14729(scene_fn1350,scene_fn1436,scene_fn1470);
return changetype<Record11491>(0);}
function scene_fn1252($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1269(scene_k_1270:f64=NaN,scene_x_1271:f64=NaN,scene_y_1272:f64=NaN,scene_vx_1273:f64=NaN,scene_vy_1274:f64=NaN,scene_life_1275:f64=NaN,scene_col_1276:f64=WHITE,scene_size_1277:f64=1.0,scene_delay_1278:f64=0.0,scene_flag_1279:f64=0.0):void{return scene_ps_1249.spawn(scene_k_1270,scene_x_1271,scene_y_1272,scene_vx_1273,scene_vy_1274,Math.min(scene_life_1275,(f64((f64(3.2) - f64(0.05))) - f64(scene_t_1320))),scene_col_1276,scene_size_1277,scene_delay_1278,scene_flag_1279);}
function scene_fn1291(scene_L_1292:Record8814=changetype<Record8814>(0),$arg1:f64=NaN,$arg2:Array<Record8814>=changetype<Array<Record8814>>(0)):Record8891|null{return scene_L_1292.v_g;
return changetype<Record8891>(0);}
function scene_fn1297(scene_L_1298:Record8814=changetype<Record8814>(0),scene_i_1299:f64=NaN,$arg2:Array<Record8814>=changetype<Array<Record8814>>(0)):Record11206{return ($object14730(scene_L_1298.v_g,scene_L_1298.v_w,(f64(scene_X0_1285) + f64((f64(((f64(scene_L_1298.v_x) + f64((f64(scene_L_1298.v_w) / f64(2.0)))))) * f64(2.0)))),(f64(scene_DROP_1089) + f64((f64(scene_i_1299) * f64(scene_STAG_1091)))),(f64(scene_EXIT_1097) + f64((f64(scene_i_1299) * f64(0.04)))),-(18.0),60.0,0.0,0.0,false,false,false,false));
return changetype<Record11206>(0);}
function scene_fn1308(scene___1309:f64=NaN,scene_i_1310:f64=NaN):Record11321{let scene_s_1312:f64=(truth((f64(scene_i_1310) % f64(2.0)))?1.0:-(1.0));let scene_x_1314:f64=(f64(scene_s_1312) * f64(scene_R_1243.range(20.0,60.0)));let scene_y_1316:f64=(f64((f64(scene_TY_1087) + f64(7.0))) + f64((((Math.abs(scene_x_1314) < f64(50.0))?(f64(scene_R_1243.sign()) * f64(scene_R_1243.range(11.0,18.0))):scene_R_1243.range(-(14.0),14.0)))));
return $object14731(scene_x_1314,scene_y_1316,(f64((f64((f64(scene_SHINE_1095) - f64(0.1))) + f64((f64(scene_i_1310) * f64(0.13))))) + f64(scene_R_1243.range(0.0,0.05))),scene_R_1243.range(0.32,0.5),scene_R_1243.range(3.0,6.0));
return changetype<Record11321>(0);}
function scene_fn1334(scene_p_1335:Writer=changetype<Writer>(0),scene_back_1336:bool=false):void{{const $items14732=scene_rush_1328;for(let $i14733:i32=0;$i14733<$items14732.length;$i14733++){let scene_m_1338:Record11376|null=$items14732[$i14733];{if((scene_m_1338!.v_back != scene_back_1336))continue;
let scene_sp_1340:f64=hypot(scene_m_1338!.v_vx,scene_m_1338!.v_vy);let scene_ux_1342:f64=(f64(scene_m_1338!.v_vx) / f64(scene_sp_1340));let scene_uy_1344:f64=(f64(scene_m_1338!.v_vy) / f64(scene_sp_1340));let scene_L_1346:f64=scene_m_1338!.v_len;
scene_p_1335.line((f64(scene_m_1338!.v_x) - f64((f64(scene_ux_1342) * f64(scene_L_1346)))),(f64(scene_m_1338!.v_y) - f64((f64(scene_uy_1344) * f64(scene_L_1346)))),(f64(scene_m_1338!.v_x) - f64((f64((f64(scene_ux_1342) * f64(scene_L_1346))) * f64(0.4)))),(f64(scene_m_1338!.v_y) - f64((f64((f64(scene_uy_1344) * f64(scene_L_1346))) * f64(0.4)))),scene_m_1338!.v_c);
scene_p_1335.line((f64(scene_m_1338!.v_x) - f64((f64((f64(scene_ux_1342) * f64(scene_L_1346))) * f64(0.35)))),(f64(scene_m_1338!.v_y) - f64((f64((f64(scene_uy_1344) * f64(scene_L_1346))) * f64(0.35)))),scene_m_1338!.v_x,scene_m_1338!.v_y,WHITE);
scene_p_1335.glow(scene_m_1338!.v_x,scene_m_1338!.v_y,4.0,$get14734(scene_C_1241,5.0),0.25);}}}}
function scene_fn1350(scene_dt_1351:f64=NaN):void{(scene_t_1320 += scene_dt_1351);
{(scene_gather_1326 += ((scene_t_1320 < f64(scene_REL_1079))?(f64(scene_dt_1351) * f64(420.0)):0.0))for(;(scene_gather_1326 >= f64(1.0));scene_gather_1326--){let scene_kind_1353:f64=scene_R_1243.next();let scene_sp_1355:f64=(f64(scene_R_1243.range(140.0,250.0)) * f64(((f64(1.0) + f64((f64(scene_t_1320) * f64(2.0)))))));
let scene_x_1357:f64=NaN;let scene_y_1359:f64=NaN;let scene_tx_1361:f64=NaN;let scene_ty_1363:f64=NaN;
if((scene_kind_1353 < f64(0.42))){let scene_an_1365:f64=scene_R_1243.range(0.0,TAU);let scene_D_1367:f64=scene_R_1243.range(22.0,70.0);
(((((scene_x_1357 = (f64(cos(scene_an_1365)) * f64(scene_D_1367)))) , ((scene_y_1359 = (f64(-(1.0)) - f64((f64((f64(Math.abs(sin(scene_an_1365))) * f64(scene_D_1367))) * f64(0.1))))))) , ((scene_tx_1361 = (f64(cos(scene_an_1365)) * f64(3.0))))) , ((scene_ty_1363 = -(1.0))));}else if((scene_kind_1353 < f64(0.84))){let scene_an_1369:f64=scene_R_1243.range(0.0,TAU);let scene_D_1371:f64=scene_R_1243.range(34.0,64.0);
(((((scene_x_1357 = (f64(cos(scene_an_1369)) * f64(scene_D_1371)))) , ((scene_y_1359 = Math.min(-(3.0),(f64(-(20.0)) + f64((f64((f64(sin(scene_an_1369)) * f64(scene_D_1371))) * f64(0.85)))))))) , ((scene_tx_1361 = (f64(cos(scene_an_1369)) * f64(11.0))))) , ((scene_ty_1363 = (f64(-(20.0)) + f64((f64(sin(scene_an_1369)) * f64(14.0)))))));}else {if((scene_t_1320 < f64((f64(scene_REL_1079) * f64(0.4)))))continue;
(((((scene_x_1357 = scene_R_1243.range(-(9.0),9.0))) , ((scene_y_1359 = -(1.0)))) , ((scene_tx_1361 = (f64(scene_x_1357) * f64(0.7))))) , ((scene_ty_1363 = -(scene_R_1243.range(26.0,44.0)))));}
let scene_dx_1373:f64=(f64(scene_tx_1361) - f64(scene_x_1357));let scene_dy_1375:f64=(f64(scene_ty_1363) - f64(scene_y_1359));let scene_l_1377:f64=($logical14735=hypot(scene_dx_1373,scene_dy_1375),truth($logical14735)?$logical14735:1.0);
scene_rush_1328.push($object14736(scene_x_1357,scene_y_1359,(f64(((f64(scene_dx_1373) / f64(scene_l_1377)))) * f64(scene_sp_1355)),(f64(((f64(scene_dy_1375) / f64(scene_l_1377)))) * f64(scene_sp_1355)),Math.min((f64(scene_l_1377) / f64(scene_sp_1355)),(f64((f64(scene_REL_1079) + f64(0.06))) - f64(scene_t_1320))),scene_R_1243.range(5.0,9.0),(scene_R_1243.chance(0.45)?$get14737(scene_C_1241,6.0):$get14738(scene_C_1241,5.0)),($logical14739=(scene_kind_1353 > f64(0.84)),$logical14739?scene_R_1243.chance(0.5):false)));}}
{let scene_i_1379:f64=(f64(scene_rush_1328.length) - f64(1.0));for(;(scene_i_1379 >= f64(0.0));scene_i_1379--){let scene_m_1381:Record11376|null=$get14741(scene_rush_1328,scene_i_1379);
if((((scene_m_1381!.v_life -= scene_dt_1351)) <= f64(0.0)))scene_rush_1328.splice(i32(scene_i_1379),i32(1.0));else (((scene_m_1381!.v_x += (f64(scene_m_1381!.v_vx) * f64(scene_dt_1351)))) , ((scene_m_1381!.v_y += (f64(scene_m_1381!.v_vy) * f64(scene_dt_1351)))));}}
if(($logical14742=(scene_t_1320 < f64(scene_REL_1079)),$logical14742?scene_R_1243.chance(0.12):false))scene_spawn_1256(6.0,scene_R_1243.range(-(30.0),30.0),-(scene_R_1243.range(0.0,3.0)),0.0,-(scene_R_1243.range(10.0,30.0)),scene_R_1243.range(0.3,0.5),$get14743(scene_C_1241,6.0),0.6,0.0,0.0);
if(($logical14744=!(scene_released_1322),$logical14744?(scene_t_1320 >= f64(scene_REL_1079)):false)){(scene_released_1322 = true);
scene_lights_1254.add(0.0,-(24.0),90.0,$get14745(scene_C_1241,5.0),0.6,0.7);
scene_lights_1254.add(0.0,-(8.0),40.0,WHITE,0.6,0.12);
{let scene_i_1383:f64=0.0;for(;(scene_i_1383 < f64(22.0));scene_i_1383++){let scene_an_1385:f64=(f64((f64(((f64(scene_i_1383) / f64(22.0)))) * f64(TAU))) + f64(scene_R_1243.range(-(0.12),0.12)));let scene_sp_1387:f64=scene_R_1243.range(260.0,460.0);
let scene_y0_1389:f64=(f64(-(18.0)) + f64((f64(sin(scene_an_1385)) * f64(8.0))));let scene_vy_1391:f64=(f64((f64(sin(scene_an_1385)) * f64(scene_sp_1387))) * f64(0.8));let scene_life_1393:f64=Math.min(Math.min(scene_R_1243.range(0.1,0.2),((scene_vy_1391 > f64(0.0))?(f64(-(scene_y0_1389)) / f64(scene_vy_1391)):((scene_vy_1391 < f64(0.0))?(f64(((f64(scene_y0_1389) + f64(104.0)))) / f64(-(scene_vy_1391))):1.0))),(f64(78.0) / f64(Math.abs((f64(cos(scene_an_1385)) * f64(scene_sp_1387))))));
scene_spawn_1256(1.0,(f64(cos(scene_an_1385)) * f64(6.0)),scene_y0_1389,(f64(cos(scene_an_1385)) * f64(scene_sp_1387)),scene_vy_1391,scene_life_1393,(scene_R_1243.chance(0.4)?$get14746(scene_C_1241,7.0):$get14747(scene_C_1241,6.0)),1.0,0.0,(($logical14748=(scene_an_1385 > f64(0.3)),$logical14748?(scene_an_1385 < f64((f64(Math.PI) - f64(0.3)))):false)?support_PF_615.v_BACK:0.0));}}
{let scene_i_1395:f64=0.0;for(;(scene_i_1395 < f64(26.0));scene_i_1395++){let scene_an_1397:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1243.range(-(1.3),1.3)));let scene_sp_1399:f64=scene_R_1243.range(120.0,290.0);
scene_spawn_1256(0.0,scene_R_1243.range(-(5.0),5.0),-(2.0),(f64(cos(scene_an_1397)) * f64(scene_sp_1399)),(f64(sin(scene_an_1397)) * f64(scene_sp_1399)),scene_R_1243.range(0.35,0.8),WHITE,1.0,0.0,0.0);}}
{let scene_i_1401:f64=0.0;for(;(scene_i_1401 < f64(16.0));scene_i_1401++)scene_spawn_1256(6.0,scene_R_1243.range(-(10.0),10.0),scene_R_1243.range(-(36.0),-(4.0)),scene_R_1243.range(-(30.0),30.0),-(scene_R_1243.range(15.0,60.0)),scene_R_1243.range(0.6,1.3),[$get14752(scene_C_1241,7.0),$get14753(scene_C_1241,6.0),$get14754(scene_C_1241,5.0)][i32(Math.floor(scene_R_1243.next()*[$get14755(scene_C_1241,7.0),$get14756(scene_C_1241,6.0),$get14757(scene_C_1241,5.0)].length))],(scene_R_1243.chance(0.35)?scene_R_1243.range(1.5,2.6):scene_R_1243.range(0.4,0.9)),0.0,(scene_R_1243.chance(0.4)?support_PF_615.v_BACK:0.0));}}
let scene_W_1403:f64=scene_widthAt_1108(scene_t_1320);
if(($logical14758=(scene_t_1320 >= f64(scene_nextHalo_1324)),$logical14758?(scene_t_1320 < f64((f64(scene_RET_1081) - f64(0.1)))):false))(scene_halos_1318.push(scene_t_1320) , ((scene_nextHalo_1324 += 0.16)));
if(($logical14761=($logical14760=(scene_t_1320 > f64(scene_REL_1079)),$logical14760?(scene_t_1320 < f64((f64(scene_RET_1081) + f64(0.1)))):false),$logical14761?scene_R_1243.chance(0.5):false)){let scene_s_1405:f64=scene_R_1243.sign();
let scene_y_1407:f64=scene_R_1243.range(-(4.0),-(60.0));let scene_vy_1409:f64=-(scene_R_1243.range(140.0,260.0));
scene_spawn_1256(1.0,(f64((f64(scene_s_1405) * f64(scene_R_1243.range(0.75,1.6)))) * f64(scene_W_1403)),scene_y_1407,0.0,scene_vy_1409,Math.min(scene_R_1243.range(0.16,0.32),(f64(((f64(scene_y_1407) + f64(96.0)))) / f64(-(scene_vy_1409)))),(scene_R_1243.chance(0.5)?$get14762(scene_C_1241,7.0):$get14763(scene_C_1241,6.0)),scene_R_1243.range(0.6,1.0),0.0,(scene_R_1243.chance(0.5)?support_PF_615.v_BACK:0.0));}
if(($logical14765=($logical14764=(scene_t_1320 > f64(scene_REL_1079)),$logical14764?(scene_t_1320 < f64(2.4)):false),$logical14765?scene_R_1243.chance((f64(0.14) * f64(((f64(1.0) - f64(numbers_seg_397(scene_t_1320,1.6,2.4))))))):false)){scene_spawn_1256(7.0,scene_R_1243.range(-(20.0),20.0),-(scene_R_1243.range(1.0,30.0)),scene_R_1243.range(-(15.0),15.0),-(scene_R_1243.range(20.0,55.0)),scene_R_1243.range(0.8,1.6),$get14766(scene_C_1241,5.0),scene_R_1243.range(1.0,2.0),0.0,(scene_R_1243.chance(0.4)?support_PF_615.v_BACK:0.0));}
if(($logical14769=($logical14768=($logical14767=scene_A_1245,(changetype<usize>($logical14767)!=0)?(scene_t_1320 > f64((f64(scene_REL_1079) + f64(0.1)))):false),$logical14768?(scene_t_1320 < f64(2.2)):false),$logical14769?scene_R_1243.chance(0.09):false)){let scene_m_1411:MaskBits=scene_A_1245.mask;
{let scene_n_1413:f64=0.0;for(;(scene_n_1413 < f64(12.0));scene_n_1413++){let scene_i_1415:f64=scene_R_1243.int(0.0,(f64(scene_m_1411.w) - f64(1.0)));let scene_j_1417:f64=scene_R_1243.int(0.0,(f64(scene_m_1411.h) - f64(1.0)));
if(!(truth($get14770(scene_m_1411.data,(f64((f64(scene_j_1417) * f64(scene_m_1411.w))) + f64(scene_i_1415))))))continue;
scene_spawn_1256(6.0,(f64((f64(scene_A_1245.x) + f64(scene_i_1415))) + f64(0.5)),(f64((f64(scene_A_1245.y) + f64(scene_j_1417))) + f64(0.5)),scene_R_1243.range(-(8.0),8.0),-(scene_R_1243.range(14.0,34.0)),scene_R_1243.range(0.6,1.1),[$get14774(scene_C_1241,7.0),$get14775(scene_C_1241,6.0),$get14776(scene_C_1241,5.0)][i32(Math.floor(scene_R_1243.next()*[$get14777(scene_C_1241,7.0),$get14778(scene_C_1241,6.0),$get14779(scene_C_1241,5.0)].length))],(scene_R_1243.chance(0.2)?1.5:0.6),0.0,(scene_R_1243.chance(0.5)?support_PF_615.v_BACK:0.0));
break;}}}
if(($logical14781=($logical14780=(scene_t_1320 > f64(1.0)),$logical14780?(scene_t_1320 < f64(2.5)):false),$logical14781?scene_R_1243.chance(0.13):false)){let scene_up_1419:bool=scene_R_1243.chance(0.6);let scene_x_1421:f64=(scene_up_1419?scene_R_1243.range(-(58.0),58.0):scene_R_1243.range(-(20.0),20.0));let scene_y_1423:f64=(scene_up_1419?(f64((f64(scene_TY_1087) + f64(7.0))) + f64(scene_R_1243.range(-(16.0),16.0))):scene_R_1243.range(-(44.0),-(6.0)));
scene_spawn_1256(6.0,scene_x_1421,scene_y_1423,scene_R_1243.range(-(6.0),6.0),-(scene_R_1243.range(4.0,14.0)),scene_R_1243.range(0.4,0.8),[$get14786(scene_C_1241,7.0),$get14787(scene_C_1241,6.0),$get14788(scene_C_1241,6.0),$get14789(scene_C_1241,5.0)][i32(Math.floor(scene_R_1243.next()*[$get14790(scene_C_1241,7.0),$get14791(scene_C_1241,6.0),$get14792(scene_C_1241,6.0),$get14793(scene_C_1241,5.0)].length))],(scene_R_1243.chance(0.3)?scene_R_1243.range(1.5,2.4):0.6),0.0,(scene_R_1243.chance(0.3)?support_PF_615.v_BACK:0.0));}
{const $items14794=scene_lets_1287;for(let $i14795:i32=0;$i14795<$items14794.length;$i14795++){let scene_L_1425:Record11206=$items14794[$i14795];{if((scene_t_1320 < f64(scene_L_1425.v_born)))continue;
(scene_L_1425.v_on = true);
if(!(scene_L_1425.v_rest)){(scene_L_1425.v_v += (f64(1700.0) * f64(scene_dt_1351)));
(scene_L_1425.v_off += (f64(scene_L_1425.v_v) * f64(scene_dt_1351)));
if(($logical14796=(scene_L_1425.v_off >= f64(0.0)),$logical14796?(scene_L_1425.v_v > f64(0.0)):false)){(scene_L_1425.v_off = 0.0);
if((scene_L_1425.v_v > f64(110.0))){(scene_L_1425.v_sq = 1.0);
if(!(scene_L_1425.v_landed)){(scene_L_1425.v_landed = true);
(scene_L_1425.v_flash = 1.0);
scene_lights_1254.add(scene_L_1425.v_cx,(f64(scene_BASE_1283) - f64(7.0)),18.0,$get14797(scene_C_1241,5.0),0.55,0.25);
{const $items14798=[-(1.0),1.0];for(let $i14799:i32=0;$i14799<$items14798.length;$i14799++){let scene_s_1427:f64=$items14798[$i14799];scene_spawn_1256(6.0,(f64(scene_L_1425.v_cx) + f64((f64(scene_s_1427) * f64(scene_L_1425.v_w)))),(f64(scene_BASE_1283) - f64(scene_R_1243.range(0.0,3.0))),(f64(scene_s_1427) * f64(scene_R_1243.range(15.0,40.0))),-(scene_R_1243.range(5.0,25.0)),scene_R_1243.range(0.25,0.45),$get14800(scene_C_1241,6.0),scene_R_1243.range(0.5,1.2),0.0,0.0);}}}
(scene_L_1425.v_v = (f64(-(scene_L_1425.v_v)) * f64(0.3)));}else (((scene_L_1425.v_v = 0.0)) , ((scene_L_1425.v_rest = true)));}}
(scene_L_1425.v_sq = Math.max(0.0,(f64(scene_L_1425.v_sq) - f64((f64(scene_dt_1351) / f64(0.1))))));
(scene_L_1425.v_flash = Math.max(0.0,(f64(scene_L_1425.v_flash) - f64((f64(scene_dt_1351) / f64(0.12))))));
if(($logical14801=!(scene_L_1425.v_burst),$logical14801?(scene_t_1320 >= f64((f64(scene_L_1425.v_pop) + f64(0.06)))):false)){(scene_L_1425.v_burst = true);
{let scene_i_1429:f64=0.0;for(;(scene_i_1429 < f64(3.0));scene_i_1429++){let scene_an_1431:f64=scene_R_1243.range(0.0,TAU);let scene_sp_1433:f64=scene_R_1243.range(20.0,55.0);
scene_spawn_1256(6.0,(f64(scene_L_1425.v_cx) + f64(scene_R_1243.range(-(3.0),3.0))),(f64((f64(scene_BASE_1283) - f64(7.0))) + f64(scene_R_1243.range(-(4.0),4.0))),(f64(cos(scene_an_1431)) * f64(scene_sp_1433)),(f64((f64(sin(scene_an_1431)) * f64(scene_sp_1433))) - f64(15.0)),scene_R_1243.range(0.3,0.6),[$get14804(scene_C_1241,7.0),$get14805(scene_C_1241,6.0)][i32(Math.floor(scene_R_1243.next()*[$get14806(scene_C_1241,7.0),$get14807(scene_C_1241,6.0)].length))],(truth(scene_i_1429)?0.6:scene_R_1243.range(1.2,2.0)),0.0,0.0);}}}}}}
scene_ps_1249.update(scene_dt_1351);
scene_lights_1254.update(scene_dt_1351);}
function scene_fn1436(scene_p_1437:Writer=changetype<Writer>(0)):void{scene_rays_1075(scene_p_1437,scene_C_1241,scene_t_1320,(f64(ease_outExpo(numbers_seg_397(scene_t_1320,scene_LANDED_1093,(f64(scene_LANDED_1093) + f64(0.2))))) * f64(((f64(1.0) - f64(ease_inQuad(numbers_seg_397(scene_t_1320,(f64(scene_EXIT_1097) - f64(0.15)),(f64(scene_EXIT_1097) + f64(0.1))))))))),0.0,(f64(scene_TY_1087) + f64(7.0)));
if((scene_t_1320 < f64(scene_REL_1079))){let scene_k_1439:f64=numbers_seg_397(scene_t_1320,0.02,scene_REL_1079);
support_band_609(scene_p_1437,0.0,0.0,(f64(4.0) + f64((f64(52.0) * f64(((f64(1.0) - f64(ease_inQuad(scene_k_1439)))))))),0.2,1.5,(f64(scene_k_1439) * f64(1.1)),scene_C_1241,scene_fn1443);}
{const $items14808=[[0.0,72.0,4.0],[0.08,46.0,2.5]];for(let $i14809:i32=0;$i14809<$items14808.length;$i14809++){const $bind14810:Array<f64>=$items14808[$i14809];let scene_d_1447:f64=$bind14810[0];let scene_r1_1449:f64=$bind14810[1];let scene_th_1451:f64=$bind14810[2];{let scene_k_1453:f64=(f64(((f64((f64(scene_t_1320) - f64(scene_REL_1079))) - f64(scene_d_1447)))) / f64(0.55));
if(($logical14811=(scene_k_1453 > f64(0.0)),$logical14811?(scene_k_1453 < f64(1.0)):false))support_band_609(scene_p_1437,0.0,0.0,(f64(5.0) + f64((f64(scene_r1_1449) * f64(ease_outCubic(scene_k_1453))))),0.2,Math.max(1.0,(f64(scene_th_1451) * f64(((f64(1.0) - f64(scene_k_1453)))))),(f64(1.15) - f64(scene_k_1453)),scene_C_1241,scene_fn1457,(scene_k_1453 < f64(0.15)));}}}
{const $items14812=scene_halos_1318;for(let $i14813:i32=0;$i14813<$items14812.length;$i14813++){let scene_h0_1460:f64=$items14812[$i14813];{let scene_k_1462:f64=(f64(((f64(scene_t_1320) - f64(scene_h0_1460)))) / f64(0.6));
if(($logical14814=(scene_k_1462 > f64(0.0)),$logical14814?(scene_k_1462 < f64(1.0)):false))support_band_609(scene_p_1437,0.0,(f64(-(2.0)) - f64((f64(72.0) * f64(ease_outQuad(scene_k_1462))))),(f64(((f64((f64(scene_widthAt_1108(scene_t_1320)) * f64(1.45))) + f64(4.0)))) * f64(((f64(1.0) - f64((f64(0.4) * f64(scene_k_1462))))))),0.3,1.5,(f64(((f64(1.0) - f64(scene_k_1462)))) * f64(1.4)),scene_C_1241,scene_fn1466,(scene_k_1462 < f64(0.12)));}}}
scene_column_1071(scene_p_1437,scene_C_1241,scene_t_1320);
scene_plate_1073(scene_p_1437,scene_C_1241,scene_t_1320,((scene_t_1320 < f64(scene_REL_1079))?(f64(0.55) * f64(numbers_seg_397(scene_t_1320,0.05,scene_REL_1079))):(f64(1.0) - f64(smooth((f64(scene_RET_1081) - f64(0.1)),(f64(scene_GONE_1083) + f64(0.2)),scene_t_1320)))));
scene_ps_1249.draw(1);
scene_drawRush_1330(scene_p_1437,true);}
function scene_fn1443(scene_g_1444:f64=NaN):bool{return (sin(scene_g_1444) < f64(0.0));
return false;}
function scene_fn1457(scene_g_1458:f64=NaN):bool{return (sin(scene_g_1458) < f64(0.0));
return false;}
function scene_fn1466(scene_g_1467:f64=NaN):bool{return (sin(scene_g_1467) < f64(0.0));
return false;}
function scene_fn1470(scene_p_1471:Writer=changetype<Writer>(0)):void{if((scene_t_1320 < f64(scene_REL_1079))){let scene_k_1473:f64=numbers_seg_397(scene_t_1320,0.02,scene_REL_1079);
support_band_609(scene_p_1471,0.0,0.0,(f64(4.0) + f64((f64(52.0) * f64(((f64(1.0) - f64(ease_inQuad(scene_k_1473)))))))),0.2,1.5,(f64(scene_k_1473) * f64(1.1)),scene_C_1241,scene_fn1477);}
{const $items14815=[[0.0,72.0,4.0],[0.08,46.0,2.5]];for(let $i14816:i32=0;$i14816<$items14815.length;$i14816++){const $bind14817:Array<f64>=$items14815[$i14816];let scene_d_1481:f64=$bind14817[0];let scene_r1_1483:f64=$bind14817[1];let scene_th_1485:f64=$bind14817[2];{let scene_k_1487:f64=(f64(((f64((f64(scene_t_1320) - f64(scene_REL_1079))) - f64(scene_d_1481)))) / f64(0.55));
if(($logical14818=(scene_k_1487 > f64(0.0)),$logical14818?(scene_k_1487 < f64(1.0)):false))support_band_609(scene_p_1471,0.0,0.0,(f64(5.0) + f64((f64(scene_r1_1483) * f64(ease_outCubic(scene_k_1487))))),0.2,Math.max(1.0,(f64(scene_th_1485) * f64(((f64(1.0) - f64(scene_k_1487)))))),(f64(1.15) - f64(scene_k_1487)),scene_C_1241,scene_fn1491,(scene_k_1487 < f64(0.15)));}}}
{const $items14819=scene_halos_1318;for(let $i14820:i32=0;$i14820<$items14819.length;$i14820++){let scene_h0_1494:f64=$items14819[$i14820];{let scene_k_1496:f64=(f64(((f64(scene_t_1320) - f64(scene_h0_1494)))) / f64(0.6));
if(($logical14821=(scene_k_1496 > f64(0.0)),$logical14821?(scene_k_1496 < f64(1.0)):false))support_band_609(scene_p_1471,0.0,(f64(-(2.0)) - f64((f64(72.0) * f64(ease_outQuad(scene_k_1496))))),(f64(((f64((f64(scene_widthAt_1108(scene_t_1320)) * f64(1.45))) + f64(4.0)))) * f64(((f64(1.0) - f64((f64(0.4) * f64(scene_k_1496))))))),0.3,1.5,(f64(((f64(1.0) - f64(scene_k_1496)))) * f64(1.4)),scene_C_1241,scene_fn1500,(scene_k_1496 < f64(0.12)));}}}
let scene_lit_1503:f64=(f64(smooth((f64(scene_REL_1079) - f64(0.02)),(f64(scene_REL_1079) + f64(0.04)),scene_t_1320)) * f64(((f64(1.0) - f64(smooth(scene_RET_1081,2.5,scene_t_1320))))));
shared_tintActor_840(scene_p_1471,scene_A_1245,((scene_t_1320 < f64(scene_REL_1079))?0.0:((scene_t_1320 < f64((f64(scene_REL_1079) + f64(0.06))))?1.0:exp((f64(-(((f64((f64(scene_t_1320) - f64(scene_REL_1079))) - f64(0.06))))) / f64(0.07))))),[$get14822(scene_C_1241,4.0),$get14823(scene_C_1241,5.0),$get14824(scene_C_1241,6.0)]);
shared_lightActor_842(scene_p_1471,scene_A_1245,$get14825(scene_C_1241,5.0),(f64((f64((f64(0.1) * f64(numbers_seg_397(scene_t_1320,0.05,scene_REL_1079)))) * f64(((f64(1.0) - f64(scene_lit_1503)))))) + f64((f64(0.06) * f64(scene_lit_1503)))),(f64(0.6) * f64(scene_lit_1503)),scene_t_1320);
shared_haloActor_844(scene_p_1471,scene_A_1245,$get14826(scene_C_1241,5.0),(f64((f64((f64(0.85) * f64(scene_lit_1503))) * f64(((f64(1.0) - f64(smooth(scene_RET_1081,(f64(scene_GONE_1083) + f64(0.3)),scene_t_1320))))))) + f64((f64(0.3) * f64(scene_lit_1503)))),scene_t_1320);
if((scene_t_1320 < f64(scene_REL_1079))){let scene_k_1505:f64=numbers_seg_397(scene_t_1320,0.05,scene_REL_1079);let scene_beat_1507:f64=(f64(1.0) + f64((f64(0.4) * f64(exp((f64(-((pow(((f64(scene_t_1320) - f64((f64(scene_REL_1079) * f64(0.6))))),2.0)))) / f64(0.001)))))));
sparkle(scene_p_1471,0.0,-(2.0),(f64(((f64(1.0) + f64((f64((f64(4.0) * f64(scene_k_1505))) * f64(scene_k_1505)))))) * f64(scene_beat_1507)),$get14827(scene_C_1241,6.0),$get14828(scene_C_1241,5.0),(f64(0.3) + f64((f64(0.4) * f64(scene_k_1505)))));}else if((scene_t_1320 < f64((f64(scene_REL_1079) + f64(0.22))))){let scene_a_1509:f64=(f64(((f64(scene_t_1320) - f64(scene_REL_1079)))) / f64(0.22));
support_flare_607(scene_p_1471,0.0,-(4.0),(f64(28.0) * f64(pow((f64(1.0) - f64(scene_a_1509)),1.5))),(f64(1.0) - f64(scene_a_1509)),scene_C_1241);
scene_p_1471.glow(0.0,-(16.0),48.0,WHITE,(f64(0.3) * f64(((f64(1.0) - f64(scene_a_1509))))));}
scene_ps_1249.draw(0);
scene_drawRush_1330(scene_p_1471,false);
let scene_items_1511:Array<Record8880|null>=[];let scene_done_1513:f64=(f64(((f64(scene_t_1320) - f64(scene_LANDED_1093)))) / f64(0.12));
{const $items14829=scene_lets_1287;for(let $i14830:i32=0;$i14830<$items14829.length;$i14830++){let scene_L_1515:Record11206=$items14829[$i14830];{if(!(scene_L_1515.v_on))continue;
let scene_sx_1517:f64=2.0;let scene_sy_1519:f64=2.0;let scene_flash_1521:f64=scene_L_1515.v_flash;
if(($logical14831=!(scene_L_1515.v_landed),$logical14831?(scene_L_1515.v_v > f64(150.0)):false))(((scene_sx_1517 = 1.8)) , ((scene_sy_1519 = 2.3)));
if((scene_L_1515.v_sq > f64(0.0)))(((scene_sx_1517 = (f64(2.0) * f64(((f64(1.0) + f64((f64(0.22) * f64(scene_L_1515.v_sq))))))))) , ((scene_sy_1519 = (f64(2.0) * f64(((f64(1.0) - f64((f64(0.22) * f64(scene_L_1515.v_sq))))))))));
let scene_pu_1523:f64=(f64(((f64(scene_t_1320) - f64(scene_L_1515.v_pop)))) / f64(0.07));let scene_hop_1525:f64=numbers_seg_397(scene_t_1320,(f64(scene_L_1515.v_pop) - f64(0.1)),scene_L_1515.v_pop);
if((scene_pu_1523 >= f64(1.0)))continue;
if(($logical14832=(scene_hop_1525 > f64(0.0)),$logical14832?(scene_pu_1523 <= f64(0.0)):false))(((scene_sx_1517 = (f64(2.0) * f64(((f64(1.0) - f64((f64(0.1) * f64(scene_hop_1525))))))))) , ((scene_sy_1519 = (f64(2.0) * f64(((f64(1.0) + f64((f64(0.15) * f64(scene_hop_1525))))))))));
if((scene_pu_1523 > f64(0.0)))(((scene_sx_1517 = (scene_sy_1519 = (f64(2.0) * f64(((f64(1.0) + f64((f64(0.3) * f64(scene_pu_1523)))))))))) , ((scene_flash_1521 = 1.0)));
(scene_flash_1521 = Math.max(scene_flash_1521,(($logical14833=(scene_done_1513 > f64(0.0)),$logical14833?(scene_done_1513 < f64(1.0)):false)?(f64(1.0) - f64(scene_done_1513)):0.0)));
let scene_h_1527:f64=(f64(7.0) * f64(scene_sy_1519));let scene_w_1529:f64=(f64(scene_L_1515.v_w) * f64(scene_sx_1517));
scene_items_1511.push($object14834(scene_L_1515.v_g,(f64(scene_L_1515.v_cx) - f64((f64(scene_w_1529) / f64(2.0)))),(f64((f64((f64(scene_BASE_1283) + f64(scene_L_1515.v_off))) - f64(scene_h_1527))) - f64((f64(3.0) * f64(ease_outQuad(scene_hop_1525))))),scene_sx_1517,scene_sy_1519,clamp((f64(((f64(scene_t_1320) - f64(scene_L_1515.v_born)))) / f64(0.05))),scene_flash_1521));}}}
let scene_sh_1531:f64=numbers_seg_397(scene_t_1320,scene_SHINE_1095,(f64(scene_SHINE_1095) + f64(0.34)));let scene_shine_1533:f64=(($logical14836=(scene_sh_1531 > f64(0.0)),$logical14836?(scene_sh_1531 < f64(1.0)):false)?(f64((f64(scene_X0_1285) - f64(14.0))) + f64((f64(((f64((f64(scene_right_1301) - f64(scene_X0_1285))) + f64(30.0)))) * f64(ease_inOutSine(scene_sh_1531))))):0.0);
shared_drawWord_838(scene_p_1471,scene_items_1511,$object14837([$get14838(scene_C_1241,3.0),$get14839(scene_C_1241,4.0),$get14840(scene_C_1241,5.0),$get14841(scene_C_1241,6.0)],WHITE,$get14842(scene_C_1241,2.0),$get14843(scene_C_1241,0.0),scene_SHADOW_1247,scene_shine_1533,scene_TY_1087,$get14844(scene_C_1241,6.0)));
if(($logical14846=($logical14845=(scene_shine_1533 != null),$logical14845?(scene_shine_1533 > f64(scene_X0_1285)):false),$logical14846?(scene_shine_1533 < f64(scene_right_1301)):false))scene_p_1471.glowLine(scene_shine_1533,scene_TY_1087,(f64(scene_shine_1533) + f64(8.4)),scene_BASE_1283,9.0,$get14847(scene_C_1241,6.0),0.3);
let scene_hold_1535:f64=(f64(smooth(0.9,1.2,scene_t_1320)) * f64(((f64(1.0) - f64(smooth(scene_EXIT_1097,(f64(scene_EXIT_1097) + f64(0.4)),scene_t_1320))))));
if((scene_hold_1535 > f64(0.0)))scene_p_1471.glow(0.0,(f64(scene_TY_1087) + f64(7.0)),50.0,$get14848(scene_C_1241,5.0),(f64((f64(0.22) * f64(scene_hold_1535))) + f64(((($logical14849=(scene_done_1513 > f64(0.0)),$logical14849?(scene_done_1513 < f64(1.0)):false)?(f64(0.3) * f64(((f64(1.0) - f64(scene_done_1513))))):0.0)))));
{const $items14850=scene_lets_1287;for(let $i14851:i32=0;$i14851<$items14850.length;$i14851++){let scene_L_1537:Record11206=$items14850[$i14851];{let scene_u_1539:f64=(f64(((f64((f64(scene_t_1320) - f64(scene_L_1537.v_pop))) - f64(0.07)))) / f64(0.16));
if(($logical14852=(scene_u_1539 > f64(0.0)),$logical14852?(scene_u_1539 < f64(1.0)):false))sparkle(scene_p_1471,scene_L_1537.v_cx,(f64(scene_BASE_1283) - f64(7.0)),(f64((f64(6.0) * f64(((f64(1.0) - f64(scene_u_1539)))))) * f64(((f64(1.0) - f64(scene_u_1539))))),$get14853(scene_C_1241,6.0),$get14854(scene_C_1241,5.0),0.5);}}}
let scene_g_1541:f64=(f64(((f64((f64(scene_t_1320) - f64(scene_SHINE_1095))) - f64(0.3)))) / f64(0.26));
if(($logical14855=(scene_g_1541 > f64(0.0)),$logical14855?(scene_g_1541 < f64(1.0)):false))sparkle(scene_p_1471,(f64(scene_right_1301) - f64(2.0)),(f64(scene_TY_1087) + f64(1.0)),(f64(7.0) * f64(sin((f64(scene_g_1541) * f64(Math.PI))))),$get14856(scene_C_1241,6.0),$get14857(scene_C_1241,5.0),0.6);
{const $items14858=scene_sats_1303;for(let $i14859:i32=0;$i14859<$items14858.length;$i14859++){let scene_s_1543:Record11321=$items14858[$i14859];{let scene_u_1545:f64=(f64(((f64(scene_t_1320) - f64(scene_s_1543.v_t0)))) / f64(scene_s_1543.v_dur));
if(($logical14860=(scene_u_1545 > f64(0.0)),$logical14860?(scene_u_1545 < f64(1.0)):false))sparkle(scene_p_1471,scene_s_1543.v_x,scene_s_1543.v_y,(f64(scene_s_1543.v_L) * f64(pow(sin((f64(scene_u_1545) * f64(Math.PI))),0.7))),$get14861(scene_C_1241,6.0),$get14862(scene_C_1241,5.0),0.5);}}}
scene_lights_1254.draw();}
function scene_fn1477(scene_g_1478:f64=NaN):bool{return (sin(scene_g_1478) >= f64(0.0));
return false;}
function scene_fn1491(scene_g_1492:f64=NaN):bool{return (sin(scene_g_1492) >= f64(0.0));
return false;}
function scene_fn1500(scene_g_1501:f64=NaN):bool{return (sin(scene_g_1501) >= f64(0.0));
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
let support_PF_615:Record2112=$object14863(1.0,2.0,4.0);
let support_B_617:Record2124=$object14864(0.0,1.0,2.0);
let shared_FONTS_846:Record3355=$object14865($object14866(5.0,2.0,1.0,$object14867($object14868(3.0,[[true,true,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object14869(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object14870(3.0,[[true,true,false],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object14871(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,true],[true,true,false]]),$object14872(3.0,[[true,false,true],[true,false,true],[true,true,true],[false,false,true],[false,false,true]]),$object14873(3.0,[[true,true,true],[true,false,false],[true,true,false],[false,false,true],[true,true,false]]),$object14874(3.0,[[false,true,true],[true,false,false],[true,true,true],[true,false,true],[true,true,true]]),$object14875(3.0,[[true,true,true],[false,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object14876(3.0,[[true,true,true],[true,false,true],[true,true,true],[true,false,true],[true,true,true]]),$object14877(3.0,[[true,true,true],[true,false,true],[true,true,true],[false,false,true],[true,true,false]]),$object14878(3.0,[[false,true,false],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object14879(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,true,false]]),$object14880(3.0,[[false,true,true],[true,false,false],[true,false,false],[true,false,false],[false,true,true]]),$object14881(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,true,false]]),$object14882(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,true,true]]),$object14883(3.0,[[true,true,true],[true,false,false],[true,true,false],[true,false,false],[true,false,false]]),$object14884(3.0,[[false,true,true],[true,false,false],[true,false,true],[true,false,true],[false,true,true]]),$object14885(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,false,true],[true,false,true]]),$object14886(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object14887(3.0,[[false,false,true],[false,false,true],[false,false,true],[true,false,true],[false,true,false]]),$object14888(3.0,[[true,false,true],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object14889(3.0,[[true,false,false],[true,false,false],[true,false,false],[true,false,false],[true,true,true]]),$object14890(3.0,[[true,false,true],[true,true,true],[true,true,true],[true,false,true],[true,false,true]]),$object14891(3.0,[[true,true,false],[true,false,true],[true,false,true],[true,false,true],[true,false,true]]),$object14892(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object14893(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,false],[true,false,false]]),$object14894(3.0,[[false,true,false],[true,false,true],[true,false,true],[true,true,false],[false,true,true]]),$object14895(3.0,[[true,true,false],[true,false,true],[true,true,false],[true,false,true],[true,false,true]]),$object14896(3.0,[[false,true,true],[true,false,false],[false,true,false],[false,false,true],[true,true,false]]),$object14897(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false]]),$object14898(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[true,true,true]]),$object14899(3.0,[[true,false,true],[true,false,true],[true,false,true],[true,false,true],[false,true,false]]),$object14900(3.0,[[true,false,true],[true,false,true],[true,true,true],[true,true,true],[true,false,true]]),$object14901(3.0,[[true,false,true],[true,false,true],[false,true,false],[true,false,true],[true,false,true]]),$object14902(3.0,[[true,false,true],[true,false,true],[false,true,false],[false,true,false],[false,true,false]]),$object14903(3.0,[[true,true,true],[false,false,true],[false,true,false],[true,false,false],[true,true,true]]),$object14904(3.0,[[false,false,false],[false,true,false],[true,true,true],[false,true,false],[false,false,false]]),$object14905(3.0,[[false,false,false],[false,false,false],[true,true,true],[false,false,false],[false,false,false]]),$object14906(1.0,[[true],[true],[true],[false],[true]]),$object14907(3.0,[[true,true,false],[false,false,true],[false,true,false],[false,false,false],[false,true,false]]),$object14908(1.0,[[false],[false],[false],[false],[true]]),$object14909(2.0,[[false,false],[false,false],[false,false],[false,true],[true,false]]),$object14910(1.0,[[false],[true],[false],[true],[false]]),$object14911(3.0,[[false,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,false]]),$object14912(3.0,[[true,false,true],[false,false,true],[false,true,false],[true,false,false],[true,false,true]]),$object14913(3.0,[[false,false,false],[true,false,true],[false,true,false],[true,false,true],[false,false,false]]),$object14914(3.0,[[true,false,true],[false,true,false],[true,false,true],[false,false,false],[false,false,false]]),$object14915(1.0,[[true],[true],[false],[false],[false]]),$object14916(2.0,[[false,true],[true,false],[true,false],[true,false],[false,true]]),$object14917(2.0,[[true,false],[false,true],[false,true],[false,true],[true,false]]),$object14918(3.0,[[false,false,true],[false,true,false],[true,false,false],[false,true,false],[false,false,true]]),$object14919(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,true,false],[true,false,false]]),$object14920(3.0,[[false,false,false],[true,true,true],[false,false,false],[true,true,true],[false,false,false]]),$object14921(3.0,[[false,false,false],[false,false,false],[false,false,false],[false,false,false],[true,true,true]]),$object14922(3.0,[[true,false,true],[true,true,true],[true,false,true],[true,true,true],[true,false,true]]))),$object14923(7.0,3.0,1.0,$object14924($object14925(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,true,true],[true,false,true,false,true],[true,true,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object14926(3.0,[[false,true,false],[true,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object14927(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,true,true,true,true]]),$object14928(5.0,[[true,true,true,true,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,true,false],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object14929(5.0,[[false,false,false,true,false],[false,false,true,true,false],[false,true,false,true,false],[true,false,false,true,false],[true,true,true,true,true],[false,false,false,true,false],[false,false,false,true,false]]),$object14930(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object14931(5.0,[[false,false,true,true,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object14932(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[false,true,false,false,false],[false,true,false,false,false]]),$object14933(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object14934(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,true,true,false,false]]),$object14935(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object14936(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object14937(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,true],[false,true,true,true,false]]),$object14938(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false]]),$object14939(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object14940(5.0,[[true,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object14941(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,false],[true,false,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,true]]),$object14942(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object14943(3.0,[[true,true,true],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[false,true,false],[true,true,true]]),$object14944(5.0,[[false,false,true,true,true],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[false,false,false,true,false],[true,false,false,true,false],[false,true,true,false,false]]),$object14945(5.0,[[true,false,false,false,true],[true,false,false,true,false],[true,false,true,false,false],[true,true,false,false,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object14946(5.0,[[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object14947(5.0,[[true,false,false,false,true],[true,true,false,true,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true]]),$object14948(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,true,false,false,true],[true,false,true,false,true],[true,false,false,true,true],[true,false,false,false,true],[true,false,false,false,true]]),$object14949(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object14950(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object14951(5.0,[[false,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,false,true,false],[false,true,true,false,true]]),$object14952(5.0,[[true,true,true,true,false],[true,false,false,false,true],[true,false,false,false,true],[true,true,true,true,false],[true,false,true,false,false],[true,false,false,true,false],[true,false,false,false,true]]),$object14953(5.0,[[false,true,true,true,true],[true,false,false,false,false],[true,false,false,false,false],[false,true,true,true,false],[false,false,false,false,true],[false,false,false,false,true],[true,true,true,true,false]]),$object14954(5.0,[[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object14955(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,true,true,false]]),$object14956(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false]]),$object14957(5.0,[[true,false,false,false,true],[true,false,false,false,true],[true,false,false,false,true],[true,false,true,false,true],[true,false,true,false,true],[true,false,true,false,true],[false,true,false,true,false]]),$object14958(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true],[true,false,false,false,true]]),$object14959(5.0,[[true,false,false,false,true],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false],[false,false,true,false,false]]),$object14960(5.0,[[true,true,true,true,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,true,true,true,true]]),$object14961(1.0,[[true],[true],[true],[true],[true],[false],[true]]),$object14962(5.0,[[false,true,true,true,false],[true,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,false,false,false,false],[false,false,true,false,false]]),$object14963(5.0,[[false,false,false,false,false],[false,false,true,false,false],[false,false,true,false,false],[true,true,true,true,true],[false,false,true,false,false],[false,false,true,false,false],[false,false,false,false,false]]),$object14964(4.0,[[false,false,false,false],[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false],[false,false,false,false]]),$object14965(1.0,[[false],[false],[false],[false],[false],[false],[true]]),$object14966(2.0,[[false,false],[false,false],[false,false],[false,false],[false,false],[false,true],[true,false]]),$object14967(1.0,[[false],[false],[true],[false],[false],[true],[false]]),$object14968(5.0,[[false,false,false,false,true],[false,false,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,false,false],[true,false,false,false,false]]),$object14969(5.0,[[true,true,false,false,false],[true,true,false,false,true],[false,false,false,true,false],[false,false,true,false,false],[false,true,false,false,false],[true,false,false,true,true],[false,false,false,true,true]]),$object14970(5.0,[[false,false,false,false,false],[false,false,false,false,false],[true,false,false,false,true],[false,true,false,true,false],[false,false,true,false,false],[false,true,false,true,false],[true,false,false,false,true]]),$object14971(5.0,[[false,false,false,false,false],[false,false,true,false,false],[true,false,true,false,true],[false,true,true,true,false],[true,false,true,false,true],[false,false,true,false,false],[false,false,false,false,false]]),$object14972(1.0,[[true],[true],[false],[false],[false],[false],[false]]),$object14973(4.0,[[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true]]),$object14974(4.0,[[true,false,false,false],[false,true,false,false],[false,false,true,false],[false,false,false,true],[false,false,true,false],[false,true,false,false],[true,false,false,false]]),$object14975(4.0,[[false,false,false,false],[false,false,false,false],[true,true,true,true],[false,false,false,false],[true,true,true,true],[false,false,false,false],[false,false,false,false]]),$object14976(3.0,[[false,false,true],[false,true,false],[true,false,false],[true,false,false],[true,false,false],[false,true,false],[false,false,true]]),$object14977(3.0,[[true,false,false],[false,true,false],[false,false,true],[false,false,true],[false,false,true],[false,true,false],[true,false,false]]),$object14978(5.0,[[false,true,false,true,false],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[true,true,true,true,true],[false,true,false,true,false],[false,true,false,true,false]]))));
let shared_ids_867:Int16Array=new Int16Array(i32(4096.0));let shared_edges_869:Uint8Array=new Uint8Array(i32(4096.0));
let scene_REL_1079:f64=0.28;let scene_RET_1081:f64=1.02;let scene_GONE_1083:f64=1.34;let scene_TOP_1085:f64=100.0;let scene_TY_1087:f64=-(68.0);let scene_DROP_1089:f64=0.5;let scene_STAG_1091:f64=0.05;let scene_LANDED_1093:f64=1.06;let scene_SHINE_1095:f64=1.24;let scene_EXIT_1097:f64=2.3;
let scene_STRANDS_1099:Array<Record10217>=$from14981(9.0,scene_fn1104);
let scene_widthAt_1108:((a0:f64)=>f64)=scene_fn1112;
function $array14553(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object14554():Record473{const r=new Record473();return r;}
function $get14556(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get14557(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get14559(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get14563(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push14564(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object14565():Record514{const r=new Record514();return r;}
function $get14567(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get14569(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object14571(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object14574(a0:f64):Record2035{const r=new Record2035();r.v_length=a0;return r;}
function $from14576(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array14578(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get14579(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14580(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array14582(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get14583(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14584(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14585(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14586(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object14587():Record2955{const r=new Record2955();return r;}
function $array14588(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get14595(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14597(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $key14600(a:Record3355,k:string):Record3358{if(k=="mini")return a.v_mini;if(k=="big")return a.v_big;return changetype<Record3358>(0);}
function $key14603(a:Record3367,k:string):Record8891|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8891>(0);}
function $key14604(a:Record3367,k:string):Record8891|null{if(k=="0")return a.v_0;if(k=="1")return a.v_1;if(k=="2")return a.v_2;if(k=="3")return a.v_3;if(k=="4")return a.v_4;if(k=="5")return a.v_5;if(k=="6")return a.v_6;if(k=="7")return a.v_7;if(k=="8")return a.v_8;if(k=="9")return a.v_9;if(k=="A")return a.v_A;if(k=="B")return a.v_B;if(k=="C")return a.v_C;if(k=="D")return a.v_D;if(k=="E")return a.v_E;if(k=="F")return a.v_F;if(k=="G")return a.v_G;if(k=="H")return a.v_H;if(k=="I")return a.v_I;if(k=="J")return a.v_J;if(k=="K")return a.v_K;if(k=="L")return a.v_L;if(k=="M")return a.v_M;if(k=="N")return a.v_N;if(k=="O")return a.v_O;if(k=="P")return a.v_P;if(k=="Q")return a.v_Q;if(k=="R")return a.v_R;if(k=="S")return a.v_S;if(k=="T")return a.v_T;if(k=="U")return a.v_U;if(k=="V")return a.v_V;if(k=="W")return a.v_W;if(k=="X")return a.v_X;if(k=="Y")return a.v_Y;if(k=="Z")return a.v_Z;if(k=="+")return a.v__u2b_;if(k=="-")return a.v__u2d_;if(k=="!")return a.v__u21_;if(k=="?")return a.v__u3f_;if(k==".")return a.v__u2e_;if(k==",")return a.v__u2c_;if(k==":")return a.v__u3a_;if(k=="/")return a.v__u2f_;if(k=="%")return a.v__u25_;if(k=="x")return a.v_x;if(k=="*")return a.v__u2a_;if(k=="'")return a.v__u27_;if(k=="(")return a.v__u28_;if(k==")")return a.v__u29_;if(k=="<")return a.v__u3c_;if(k==">")return a.v__u3e_;if(k=="=")return a.v__u3d_;if(k=="_")return a.v__;if(k=="#")return a.v__u23_;return changetype<Record8891>(0);}
function $object14607(a0:string,a1:Record8891|null,a2:f64,a3:f64,a4:f64):Record8814{const r=new Record8814();r.v_ch=a0;r.v_g=a1;r.v_x=a2;r.v_w=a3;r.v_h=a4;return r;}
function $object14609(a0:Array<Record8814>,a1:f64,a2:f64):Record8836{const r=new Record8836();r.v_letters=a0;r.v_w=a1;r.v_h=a2;return r;}
function $array14614(a:Array<Record8880|null>,cb:((a0:Record8880|null,a1:f64,a2:Array<Record8880|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $get14617(a:Array<Record8880|null>,i:f64):Record8880|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8880>(0);}
function $get14618(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14619(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14620(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14622(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14625(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14633(a:Array<Record8880|null>,i:f64):Record8880|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8880>(0);}
function $get14638(a:Array<Record8880|null>,i:f64):Record8880|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record8880>(0);}
function $get14642(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get14644(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store14647(a:Int16Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=i32(r);return r;}
function $get14648(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get14649(a:Array<Array<bool>|null>,i:f64):Array<bool>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<bool>>(0);}
function $get14652(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $store14655(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get14656(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get14657(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get14659(a:Array<bool>|null,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get14665(a:Int16Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14667(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14668(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14669(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14670(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14671(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14674(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14680(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14685(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object14688(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record10217{const r=new Record10217();r.v_x=a0;r.v_sp=a1;r.v_per=a2;r.v_duty=a3;r.v_ph=a4;r.v_lvl=a5;r.v_end=a6;return r;}
function $get14690(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14691(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14695(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14696(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14697(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14698(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14699(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14700(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14704(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14705(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14706(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14707(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14708(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14709(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14710(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14711(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14712(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14713(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14715(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14716(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14717(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14718(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object14714(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record11121{const r=new Record11121();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get14719(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14720(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14721(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14722(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array14723(a:Array<Record8814>,cb:((a0:Record8814,a1:f64,a2:Array<Record8814>)=>Record8891|null)):Array<Record8814>{const out=new Array<Record8814>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array14724(a:Array<Record8814>,cb:((a0:Record8814,a1:f64,a2:Array<Record8814>)=>Record11206)):Array<Record11206>{const out=new Array<Record11206>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array14725(a:Array<Record8814>,cb:((a0:Record8814,a1:f64,a2:Array<Record8814>)=>Record8891|null)):Array<Record8814>{const out=new Array<Record8814>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $object14726(a0:f64):Record11270{const r=new Record11270();r.v_length=a0;return r;}
function $from14728(n:f64,cb:((a0:f64,a1:f64)=>Record11321)):Array<Record11321>{const out=new Array<Record11321>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object14729(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record11491{const r=new Record11491();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object14730(a0:Record8891|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:bool,a10:bool,a11:bool,a12:bool):Record11206{const r=new Record11206();r.v_g=a0;r.v_w=a1;r.v_cx=a2;r.v_born=a3;r.v_pop=a4;r.v_off=a5;r.v_v=a6;r.v_sq=a7;r.v_flash=a8;r.v_on=a9;r.has_v_on=true;r.v_landed=a10;r.has_v_landed=true;r.v_rest=a11;r.has_v_rest=true;r.v_burst=a12;r.has_v_burst=true;return r;}
function $object14731(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record11321{const r=new Record11321();r.v_x=a0;r.v_y=a1;r.v_t0=a2;r.v_dur=a3;r.v_L=a4;return r;}
function $get14734(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14737(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14738(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object14736(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:bool):Record11376|null{const r=new Record11376();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_life=a4;r.v_len=a5;r.v_c=a6;r.v_back=a7;r.has_v_back=true;return r;}
function $get14741(a:Array<Record11376|null>,i:f64):Record11376|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record11376>(0);}
function $get14743(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14745(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14746(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14747(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14749(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14750(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14751(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14752(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14753(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14754(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14755(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14756(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14757(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14762(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14763(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14766(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14770(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14771(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14772(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14773(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14774(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14775(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14776(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14777(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14778(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14779(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14782(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14783(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14784(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14785(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14786(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14787(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14788(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14789(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14790(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14791(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14792(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14793(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14797(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14800(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14802(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14803(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14804(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14805(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14806(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14807(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14822(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14823(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14824(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14825(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14828(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object14834(a0:Record8891|null,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64):Record8880|null{const r=new Record8880();r.v_g=a0;r.v_x=a1;r.v_y=a2;r.v_sx=a3;r.v_sy=a4;r.v_a=a5;r.v_flash=a6;return r;}
function $get14838(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14839(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14840(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14841(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14842(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14843(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14844(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object14837(a0:Array<f64>,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record871{const r=new Record871();r.v_fill=a0;r.v_edge=a1;r.v_under=a2;r.v_outline=a3;r.v_shadow=a4;r.v_shine=a5;r.v_shineY=a6;r.v_glint=a7;return r;}
function $get14847(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14848(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14853(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14854(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14856(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14857(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14861(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14862(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object14863(a0:f64,a1:f64,a2:f64):Record2112{const r=new Record2112();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object14864(a0:f64,a1:f64,a2:f64):Record2124{const r=new Record2124();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object14868(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14869(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14870(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14871(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14872(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14873(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14874(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14875(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14876(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14877(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14878(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14879(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14880(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14881(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14882(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14883(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14884(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14885(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14886(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14887(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14888(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14889(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14890(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14891(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14892(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14893(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14894(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14895(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14896(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14897(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14898(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14899(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14900(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14901(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14902(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14903(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14904(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14905(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14906(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14907(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14908(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14909(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14910(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14911(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14912(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14913(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14914(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14915(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14916(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14917(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14918(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14919(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14920(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14921(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14922(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14867(a0:Record8891|null,a1:Record8891|null,a2:Record8891|null,a3:Record8891|null,a4:Record8891|null,a5:Record8891|null,a6:Record8891|null,a7:Record8891|null,a8:Record8891|null,a9:Record8891|null,a10:Record8891|null,a11:Record8891|null,a12:Record8891|null,a13:Record8891|null,a14:Record8891|null,a15:Record8891|null,a16:Record8891|null,a17:Record8891|null,a18:Record8891|null,a19:Record8891|null,a20:Record8891|null,a21:Record8891|null,a22:Record8891|null,a23:Record8891|null,a24:Record8891|null,a25:Record8891|null,a26:Record8891|null,a27:Record8891|null,a28:Record8891|null,a29:Record8891|null,a30:Record8891|null,a31:Record8891|null,a32:Record8891|null,a33:Record8891|null,a34:Record8891|null,a35:Record8891|null,a36:Record8891|null,a37:Record8891|null,a38:Record8891|null,a39:Record8891|null,a40:Record8891|null,a41:Record8891|null,a42:Record8891|null,a43:Record8891|null,a44:Record8891|null,a45:Record8891|null,a46:Record8891|null,a47:Record8891|null,a48:Record8891|null,a49:Record8891|null,a50:Record8891|null,a51:Record8891|null,a52:Record8891|null,a53:Record8891|null,a54:Record8891|null):Record3367{const r=new Record3367();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u2b_=a36;r.v__u2d_=a37;r.v__u21_=a38;r.v__u3f_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u28_=a48;r.v__u29_=a49;r.v__u3c_=a50;r.v__u3e_=a51;r.v__u3d_=a52;r.v__=a53;r.v__u23_=a54;return r;}
function $object14866(a0:f64,a1:f64,a2:f64,a3:Record3367):Record3358{const r=new Record3358();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object14925(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14926(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14927(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14928(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14929(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14930(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14931(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14932(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14933(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14934(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14935(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14936(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14937(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14938(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14939(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14940(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14941(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14942(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14943(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14944(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14945(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14946(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14947(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14948(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14949(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14950(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14951(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14952(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14953(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14954(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14955(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14956(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14957(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14958(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14959(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14960(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14961(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14962(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14963(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14964(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14965(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14966(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14967(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14968(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14969(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14970(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14971(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14972(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14973(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14974(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14975(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14976(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14977(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14978(a0:f64,a1:Array<Array<bool>|null>):Record8891|null{const r=new Record8891();r.v_w=a0;r.v_rows=a1;return r;}
function $object14924(a0:Record8891|null,a1:Record8891|null,a2:Record8891|null,a3:Record8891|null,a4:Record8891|null,a5:Record8891|null,a6:Record8891|null,a7:Record8891|null,a8:Record8891|null,a9:Record8891|null,a10:Record8891|null,a11:Record8891|null,a12:Record8891|null,a13:Record8891|null,a14:Record8891|null,a15:Record8891|null,a16:Record8891|null,a17:Record8891|null,a18:Record8891|null,a19:Record8891|null,a20:Record8891|null,a21:Record8891|null,a22:Record8891|null,a23:Record8891|null,a24:Record8891|null,a25:Record8891|null,a26:Record8891|null,a27:Record8891|null,a28:Record8891|null,a29:Record8891|null,a30:Record8891|null,a31:Record8891|null,a32:Record8891|null,a33:Record8891|null,a34:Record8891|null,a35:Record8891|null,a36:Record8891|null,a37:Record8891|null,a38:Record8891|null,a39:Record8891|null,a40:Record8891|null,a41:Record8891|null,a42:Record8891|null,a43:Record8891|null,a44:Record8891|null,a45:Record8891|null,a46:Record8891|null,a47:Record8891|null,a48:Record8891|null,a49:Record8891|null,a50:Record8891|null,a51:Record8891|null,a52:Record8891|null,a53:Record8891|null):Record3367{const r=new Record3367();r.v_0=a0;r.v_1=a1;r.v_2=a2;r.v_3=a3;r.v_4=a4;r.v_5=a5;r.v_6=a6;r.v_7=a7;r.v_8=a8;r.v_9=a9;r.v_A=a10;r.v_B=a11;r.v_C=a12;r.v_D=a13;r.v_E=a14;r.v_F=a15;r.v_G=a16;r.v_H=a17;r.v_I=a18;r.v_J=a19;r.v_K=a20;r.v_L=a21;r.v_M=a22;r.v_N=a23;r.v_O=a24;r.v_P=a25;r.v_Q=a26;r.v_R=a27;r.v_S=a28;r.v_T=a29;r.v_U=a30;r.v_V=a31;r.v_W=a32;r.v_X=a33;r.v_Y=a34;r.v_Z=a35;r.v__u21_=a36;r.v__u3f_=a37;r.v__u2b_=a38;r.v__u2d_=a39;r.v__u2e_=a40;r.v__u2c_=a41;r.v__u3a_=a42;r.v__u2f_=a43;r.v__u25_=a44;r.v_x=a45;r.v__u2a_=a46;r.v__u27_=a47;r.v__u3c_=a48;r.v__u3e_=a49;r.v__u3d_=a50;r.v__u28_=a51;r.v__u29_=a52;r.v__u23_=a53;return r;}
function $object14923(a0:f64,a1:f64,a2:f64,a3:Record3367):Record3358{const r=new Record3358();r.v_h=a0;r.v_space=a1;r.v_gap=a2;r.v_glyphs=a3;return r;}
function $object14865(a0:Record3358,a1:Record3358):Record3355{const r=new Record3355();r.v_mini=a0;r.v_big=a1;return r;}
function $object14979(a0:f64):Record10211{const r=new Record10211();r.v_length=a0;return r;}
function $from14981(n:f64,cb:((a0:f64,a1:f64)=>Record10217)):Array<Record10217>{const out=new Array<Record10217>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object14983(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2169|null,a12:f64,a13:f64):Record2169|null{const r=new Record2169();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get14985(a:Array<Record2169|null>,i:f64):Record2169|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2169>(0);}
function $array14992(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get14994(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14995(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14996(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14997(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get14998(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object14999():Record2134{const r=new Record2134();return r;}
let savedFx:Record11491=changetype<Record11491>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1546();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_text=parameterText(0);o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1077(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
