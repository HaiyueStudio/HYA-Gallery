// Native port of holy/smite; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record1696{v_length:f64=NaN;}
class Record2616{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record908{v_s:f64=NaN;v_life:f64=NaN;v_a:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_va:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_max:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record1207{v_palette:Array<f64>=changetype<Array<f64>>(0);v_stone:f64=NaN;v_seed:f64=NaN;}
class Record3373{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record3400{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record3414{v_length:f64=NaN;}
class Record3568{v_pts:Array<Array<f64>|null>|null=null;v_fork:Array<Array<f64>|null>|null=null;v_L:f64=NaN;v_cool:f64=NaN;}
class Record4087{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class support_Class616{v_list:Array<Record908|null>=changetype<Array<Record908|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record3400=$object5864()){(this.v_list = []);
(this.v_ground = ($nullish5865=support_opts_622.v_ground,($nullish5865==null?(support_fn625):$nullish5865)));}
add(support_b_632:Record908|null=null):void{let support_life_634:f64=($nullish5847=support_b_632!.v_life,(isNaN($nullish5847)?1.0:$nullish5847));
this.v_list.push($object5848(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record908|null=$get5850(this.v_list,support_i_646);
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
if(($logical5852=($logical5851=(support_b_648!.v_g <= f64(0.0)),$logical5851?true:(support_b_648!.v_y < f64(support_floor_650))),$logical5852?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical5853=(support_b_648!.v_bounce > f64(0.0)),$logical5853?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items5854=this.v_list;for(let $i5855:i32=0;$i5855<$items5854.length;$i5855++){let support_b_660:Record908|null=$items5854[$i5855];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array5857(((($nullish5858=support_b_660!.v_ramp,($nullish5858==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish5858))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get5859(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get5860(support_R_670,(f64(support_n_672) - f64(1.0))):$get5861(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get5862(support_R_670,(f64(support_n_672) - f64(3.0))):$get5863(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class Record1773{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record1785{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
let $logical5696:bool=false;
let $logical5705:f64=NaN;
let $logical5706:f64=NaN;
let $logical5725:bool=false;
let $nullish5733:f64=NaN;
let $nullish5734:f64=NaN;
let $logical5735:bool=false;
let $logical5736:bool=false;
let $logical5737:bool=false;
let $logical5738:bool=false;
let $logical5740:bool=false;
let $logical5742:bool=false;
let $logical5743:bool=false;
let $logical5744:((a0:f64)=>bool)|null=null;
let $logical5745:((a0:f64)=>f64)|null=null;
let $callspread5764:Array<f64>|null=null;
let $logical5773:bool=false;
let $logical5780:bool=false;
let $logical5783:bool=false;
let $logical5798:bool=false;
let $logical5805:bool=false;
let $logical5807:bool=false;
let $logical5808:bool=false;
let $logical5809:bool=false;
let $logical5811:bool=false;
let $logical5817:bool=false;
let $logical5818:bool=false;
let $logical5825:bool=false;
let $logical5829:bool=false;
let $logical5831:bool=false;
let $logical5832:bool=false;
let $logical5834:bool=false;
let $logical5838:bool=false;
let $logical5843:bool=false;
let $nullish5847:f64=NaN;
let $logical5851:bool=false;
let $logical5852:bool=false;
let $logical5853:bool=false;
let $nullish5856:Array<f64>=changetype<Array<f64>>(0);
let $nullish5858:Array<f64>=changetype<Array<f64>>(0);
let $nullish5865:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_spin_1138:f64=NaN;
let scene_d_1193:f64=NaN;
let scene_ai_1170:f64=NaN;
let scene_k_1020:f64=NaN;
let scene_white_1015:bool=false;
let scene_tipY_998:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_hit_996:bool=false;
let scene_t_994:f64=NaN;
let scene_cracks_969:Array<Record3568>=changetype<Array<Record3568>>(0);
let scene_lights_967:Lights=changetype<Lights>(0);
let scene_chips_962:support_Class616=changetype<support_Class616>(0);
let scene_ps_957:Particles=changetype<Particles>(0);
let scene_dust_955:f64=NaN;
let scene_st_953:Array<f64>=changetype<Array<f64>>(0);
let scene_R_949:Rng=changetype<Rng>(0);
let scene_C_947:Array<f64>=changetype<Array<f64>>(0);
let scene_ly_923:f64=NaN;
let scene_lx_921:f64=NaN;
let scene_fade_919:f64=NaN;
let scene_r_917:f64=NaN;
let scene_st_915:Array<f64>=changetype<Array<f64>>(0);
let scene_b_914:Record908|null=null;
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical5696=(numbers_t_412 <= f64(numbers_t0_413)),$logical5696?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array5697((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Rng=changetype<Rng>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object5698()):Array<Array<f64>|null>|null{const $bind5699:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind5699.v_jag)?0.22:$bind5699.v_jag);let shape_depth_482:f64=(isNaN($bind5699.v_depth)?5.0:$bind5699.v_depth);let shape_pts_484:Array<Array<f64>|null>|null=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>|null=[$get5700(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484!.length));shape_i_490++){const $bind5702:Array<f64>|null=$get5701(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind5702![0];let shape_ay_495:f64=$bind5702![1];const $bind5704:Array<f64>|null=$get5703(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind5704![0];let shape_by_500:f64=$bind5704![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push5708(shape_next_488!,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical5705=shape_L_506,truth($logical5705)?$logical5705:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical5706=shape_L_506,truth($logical5706)?$logical5706:1.0)))))) * f64(shape_off_508))))],$get5707(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return null;}
function shape_forks_458(shape_r_515:Rng=changetype<Rng>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object5709()):Array<Array<Array<f64>|null>|null>{const $bind5710:Record511=$arg2;let shape_count_518:f64=(isNaN($bind5710.v_count)?3.0:$bind5710.v_count);let shape_len_520:f64=(isNaN($bind5710.v_len)?20.0:$bind5710.v_len);let shape_jag_522:f64=(isNaN($bind5710.v_jag)?0.3:$bind5710.v_jag);let shape_spread_524:f64=(isNaN($bind5710.v_spread)?0.9:$bind5710.v_spread);let shape_out_526:Array<Array<Array<f64>|null>|null>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind5712:Array<f64>|null=$get5711(shape_path_516,shape_i_530);let shape_x_533:f64=$bind5712![0];let shape_y_535:f64=$bind5712![1];const $bind5714:Array<f64>|null=$get5713(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind5714![0];let shape_py_540:f64=$bind5714![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.next() < f64(0.5))?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object5715(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>|null>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from5720(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array5722((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get5723(support_R_704,(f64(support_n_706) - f64(2.0))):$get5724(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical5725=(support_r_736 <= f64(0.0)),$logical5725?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array5726((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get5727(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get5728(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get5729(support_R_747,(f64(support_n_749) - f64(3.0))):$get5730(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record2616=$object5731()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array5732((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish5733=support_opts_783.v_a,(isNaN($nullish5733)?1.0:$nullish5733));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish5734=support_opts_783.v_glint,(isNaN($nullish5734)?-(1.0):$nullish5734));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical5738=($logical5736=($logical5735=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical5735?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical5736?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical5738?true:(($logical5737=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical5737?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get5739(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical5740=(support_glint_802 >= f64(0.0)),$logical5740?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get5741(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical5743=($logical5742=(support_u_813 >= f64(0.0)),$logical5742?(support_u_813 <= f64(1.0)):false),$logical5743?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_oval_NN_833(shared_p_846:Writer=changetype<Writer>(0),shared_cx_847:f64=NaN,shared_cy_848:f64=NaN,shared_rx_849:f64=NaN,shared_ry_850:f64=NaN,shared_c_851:f64=NaN,shared_a_852:f64=1.0,shared_keep_853:((a0:f64)=>bool)|null=null):void{if((shared_rx_849 < f64(0.5)))return;
let shared_n_855:f64=(f64(Math.ceil((f64((f64(Math.max(shared_rx_849,shared_ry_850)) * f64(TAU))) * f64(1.5)))) + f64(6.0));let shared_fc_857:bool=false;let shared_fa_859:bool=false;
{let shared_j_861:f64=0.0;for(;(shared_j_861 < f64(shared_n_855));shared_j_861++){let shared_g_863:f64=(f64(((f64(shared_j_861) / f64(shared_n_855)))) * f64(TAU));
if(($logical5744=shared_keep_853,(changetype<usize>($logical5744)!=0)?!(shared_keep_853!(shared_g_863)):false))continue;
shared_p_846.dot((f64(shared_cx_847) + f64((f64(cos(shared_g_863)) * f64(shared_rx_849)))),(f64(shared_cy_848) + f64((f64(sin(shared_g_863)) * f64(shared_ry_850)))),shared_c_851,shared_a_852);}}}
function shared_oval_FN_835(shared_p_874:Writer=changetype<Writer>(0),shared_cx_875:f64=NaN,shared_cy_876:f64=NaN,shared_rx_877:f64=NaN,shared_ry_878:f64=NaN,shared_c_879:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_880:f64=1.0,shared_keep_881:((a0:f64)=>f64)|null=null):void{if((shared_rx_877 < f64(0.5)))return;
let shared_n_883:f64=(f64(Math.ceil((f64((f64(Math.max(shared_rx_877,shared_ry_878)) * f64(TAU))) * f64(1.5)))) + f64(6.0));let shared_fc_885:bool=true;let shared_fa_887:bool=false;
{let shared_j_889:f64=0.0;for(;(shared_j_889 < f64(shared_n_883));shared_j_889++){let shared_g_891:f64=(f64(((f64(shared_j_889) / f64(shared_n_883)))) * f64(TAU));
if(($logical5745=shared_keep_881,(changetype<usize>($logical5745)!=0)?!(truth(shared_keep_881!(shared_g_891))):false))continue;
shared_p_874.dot((f64(shared_cx_875) + f64((f64(cos(shared_g_891)) * f64(shared_rx_877)))),(f64(shared_cy_876) + f64((f64(sin(shared_g_891)) * f64(shared_ry_878)))),shared_c_879(shared_g_891),shared_a_880);}}}
function scene_chip_893(scene_p_913:Writer=changetype<Writer>(0),$arg1:Record908|null=null,$arg2:Array<f64>=changetype<Array<f64>>(0)):void{scene_b_914=$arg1;scene_st_915=$arg2;scene_r_917=(f64(0.6) + f64((f64(scene_b_914!.v_s) * f64(0.7))));scene_fade_919=Math.min(1.0,(f64(scene_b_914!.v_life) / f64(0.5)));scene_lx_921=(f64((f64(cos(scene_b_914!.v_a)) * f64(scene_r_917))) * f64(0.4));scene_ly_923=(f64((f64(sin(scene_b_914!.v_a)) * f64(scene_r_917))) * f64(0.4));
scene_p_913.shade((f64((f64(scene_b_914!.v_x) - f64(scene_r_917))) - f64(1.0)),(f64((f64(scene_b_914!.v_y) - f64(scene_r_917))) - f64(1.0)),(f64((f64(scene_b_914!.v_x) + f64(scene_r_917))) + f64(1.0)),(f64((f64(scene_b_914!.v_y) + f64(scene_r_917))) + f64(1.0)),scene_fn929);}
function scene_fn929(scene_x_930:f64=NaN,scene_y_931:f64=NaN,scene_out_932:PaintValue=changetype<PaintValue>(0)):f64{let scene_dx_934:f64=(f64(scene_x_930) - f64(scene_b_914!.v_x));let scene_dy_936:f64=(f64(scene_y_931) - f64(scene_b_914!.v_y));let scene_d_938:f64=hypot((f64(scene_dx_934) * f64(1.2)),scene_dy_936);
if((scene_d_938 > f64((f64(scene_r_917) + f64(0.9)))))return NaN;
let scene_lit_940:f64=(f64((f64(scene_dx_934) * f64(scene_lx_921))) + f64((f64(scene_dy_936) * f64(scene_ly_923))));
(scene_out_932.c = ((scene_d_938 > f64(scene_r_917))?scene_OUTLINE_907:((scene_lit_940 < f64(-(0.3)))?$get5746(scene_st_915,3.0):((scene_lit_940 > f64(0.5))?$get5747(scene_st_915,1.0):$get5748(scene_st_915,2.0)))));
(scene_out_932.a = scene_fade_919);
return NaN;}
function scene_create_895(scene_o_945:Record1207=changetype<Record1207>(0)):Record4087{scene_C_947=fit(scene_o_945.v_palette,8.0);scene_R_949=new Rng(scene_o_945.v_seed);let scene_s0_951:f64=hex(scene_o_945.v_stone);
scene_st_953=[scale(scene_s0_951,0.5),scale(scene_s0_951,0.75),scene_s0_951,mix(scale(scene_s0_951,1.4),WHITE,0.1)];scene_dust_955=mix(scene_s0_951,hex(-7044982.0),0.4);
scene_ps_957=new Particles(scene_R_949,scene_fn960,[WHITE,$get5753(scene_C_947,6.0),$get5754(scene_C_947,5.0),$get5755(scene_C_947,3.0)],0);
scene_chips_962=new support_Class616($object5756(scene_fn965));scene_lights_967=new Lights();
scene_cracks_969=$from5759(7.0,scene_fn974);
scene_t_994=0.0;scene_hit_996=false;
scene_tipY_998=scene_fn1002;
scene_hammer_1005
scene_crack_1046
return $object5760(scene_fn1082,scene_fn1120,scene_fn1131);
return changetype<Record4087>(0);}
function scene_fn960($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn965($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn974(scene___975:f64=NaN,scene_i_976:f64=NaN):Record3568{let scene_a_978:f64=(f64((f64(0.12) + f64((f64(((f64(scene_i_976) / f64(6.0)))) * f64(((f64(Math.PI) - f64(0.24)))))))) + f64(scene_R_949.range(-(0.12),0.12)));let scene_L_980:f64=(f64(scene_R_949.range(30.0,54.0)) * f64((((Math.abs(sin(scene_a_978)) > f64(0.7))?0.6:1.0))));
let scene_pts_982:Array<Array<f64>|null>|null=$array5762((shape_bolt_456(scene_R_949,0.0,0.0,(f64(cos(scene_a_978)) * f64(scene_L_980)),(f64(sin(scene_a_978)) * f64(scene_L_980)),$object5763(0.28,4.0)))!,scene_fn986);
let scene_fork_992:Array<Array<f64>|null>|null=((scene_pts_982!.length > f64(6.0))?shape_bolt_456(scene_R_949,($callspread5764=$get5765(scene_pts_982,Math.floor((f64(scene_pts_982!.length) * f64(0.5)))),$callspread5764![0]),$callspread5764![1],(f64($get5766($get5767(scene_pts_982,Math.floor((f64(scene_pts_982!.length) * f64(0.5)))),0.0)) + f64((f64((f64(cos((f64(scene_a_978) + f64((f64(scene_R_949.sign()) * f64(0.7)))))) * f64(scene_L_980))) * f64(0.35)))),(f64($get5768($get5769(scene_pts_982,Math.floor((f64(scene_pts_982!.length) * f64(0.5)))),1.0)) + f64((f64((f64((f64(sin((f64(scene_a_978) + f64((f64(scene_R_949.sign()) * f64(0.7)))))) * f64(scene_L_980))) * f64(0.35))) * f64(scene_SY_899)))),$object5770(0.3,3.0)):null);
return $object5771(scene_pts_982,scene_fork_992,scene_L_980,scene_R_949.range(1.6,2.1));
return changetype<Record3568>(0);}
function scene_fn986($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>|null=null):Array<f64>|null{const $bind5772:Array<f64>|null=$arg0;let scene_x_988:f64=$bind5772![0];let scene_z_990:f64=$bind5772![1];return [scene_x_988,(f64(scene_z_990) * f64(scene_SY_899))];
return null;}
function scene_fn1002(scene_tt_1003:f64=NaN):f64{return lerp((f64(scene_TOP_897) - f64(6.0)),0.0,ease_inCubic(numbers_seg_394(scene_tt_1003,scene_MARK_901,scene_HIT_903)));
return NaN;}
function scene_hammer_1005(scene_p_1009:Writer=changetype<Writer>(0)):void{if(($logical5773=(scene_t_994 < f64(scene_MARK_901)),$logical5773?true:(scene_t_994 >= f64((f64(scene_HIT_903) + f64(0.06))))))return;
let scene_y1_1011:f64=((scene_t_994 >= f64(scene_HIT_903))?0.0:scene_tipY_998(scene_t_994));let scene_y0_1013:f64=Math.max((f64(scene_TOP_897) + f64(5.0)),(f64(scene_y1_1011) - f64((f64(scene_LEN_905) * f64((((scene_t_994 >= f64(scene_HIT_903))?(f64(1.0) - f64((f64(((f64(scene_t_994) - f64(scene_HIT_903)))) / f64(0.06)))):1.0)))))));scene_white_1015=(scene_t_994 >= f64(scene_HIT_903));
if((scene_y1_1011 < f64((f64(scene_TOP_897) + f64(12.0)))))return;
{const $items5774=[[-(5.0),0.6],[-(2.0),0.9],[2.0,0.8],[5.0,0.5]];for(let $i5775:i32=0;$i5775<$items5774.length;$i5775++){const $bind5776:Array<f64>=$items5774[$i5775];let scene_dx_1018:f64=$bind5776[0];scene_k_1020=$bind5776[1];if((scene_y0_1013 > f64((f64(scene_TOP_897) + f64(2.0)))))scene_p_1009.lineBoth(scene_dx_1018,Math.max(scene_TOP_897,(f64(scene_y0_1013) - f64(70.0))),scene_dx_1018,scene_y0_1013,scene_fn1024,scene_fn1029);}}
if(((f64(scene_y1_1011) - f64(3.0)) > f64(scene_y0_1013)))scene_p_1009.beamColor(0.0,scene_y0_1013,0.0,(f64(scene_y1_1011) - f64(3.0)),9.0,scene_fn1035);
scene_p_1009.beamColor(0.0,(f64(scene_y1_1011) - f64(6.0)),0.0,(f64(scene_y1_1011) - f64(1.0)),13.0,scene_fn1042);
scene_p_1009.glowLine(0.0,(f64(scene_y0_1013) + f64(10.0)),0.0,scene_y1_1011,16.0,$get5777(scene_C_947,5.0),0.6);
scene_p_1009.glow(0.0,(f64(scene_y1_1011) - f64(4.0)),Math.min(22.0,(f64((f64(scene_y1_1011) - f64(scene_TOP_897))) - f64(6.0))),WHITE,0.5);}
function scene_fn1024(scene_u_1025:f64=NaN):f64{return (((scene_u_1025 > f64(0.7))?$get5778(scene_C_947,6.0):$get5779(scene_C_947,4.0)));
return NaN;}
function scene_fn1029(scene_u_1030:f64=NaN):f64{return (f64(scene_u_1030) * f64(scene_k_1020));
return NaN;}
function scene_fn1035(scene_u_1036:f64=NaN,scene_v_1037:f64=NaN):f64{return ((($logical5780=scene_white_1015,$logical5780?true:(scene_v_1037 < f64(0.35)))?WHITE:((scene_v_1037 < f64(0.7))?$get5781(scene_C_947,6.0):$get5782(scene_C_947,5.0))));
return NaN;}
function scene_fn1042(scene_u_1043:f64=NaN,scene_v_1044:f64=NaN):f64{return ((($logical5783=(scene_v_1044 < f64(0.6)),$logical5783?true:scene_white_1015)?WHITE:$get5784(scene_C_947,6.0)));
return NaN;}
function scene_crack_1046(scene_p_1050:Writer=changetype<Writer>(0)):void{if((scene_t_994 < f64(scene_HIT_903)))return;
let scene_grow_1052:f64=ease_outCubic(numbers_seg_394(scene_t_994,scene_HIT_903,(f64(scene_HIT_903) + f64(0.1))));
{const $items5785=scene_cracks_969;for(let $i5786:i32=0;$i5786<$items5785.length;$i5786++){let scene_c_1054:Record3568=$items5785[$i5786];{{const $items5787=((scene_c_1054.v_fork!=null)?[scene_c_1054.v_pts,scene_c_1054.v_fork]:[scene_c_1054.v_pts]);for(let $i5788:i32=0;$i5788<$items5787.length;$i5788++){let scene_path_1056:Array<Array<f64>|null>|null=$items5787[$i5788];{let scene_n_1058:f64=Math.max(1.0,round((f64(((f64(scene_path_1056!.length) - f64(1.0)))) * f64(scene_grow_1052))));
{let scene_i_1060:f64=0.0;for(;(scene_i_1060 < f64(scene_n_1058));scene_i_1060++){const $bind5790:Array<f64>|null=$get5789(scene_path_1056,scene_i_1060);let scene_x0_1063:f64=$bind5790![0];let scene_y0_1065:f64=$bind5790![1];const $bind5792:Array<f64>|null=$get5791(scene_path_1056,(f64(scene_i_1060) + f64(1.0)));let scene_x1_1068:f64=$bind5792![0];let scene_y1_1070:f64=$bind5792![1];let scene_d_1072:f64=(f64(hypot(scene_x0_1063,(f64(scene_y0_1065) / f64(scene_SY_899)))) / f64(scene_c_1054.v_L));let scene_heat_1074:f64=clamp((f64((f64(1.0) - f64((f64(((f64(scene_t_994) - f64(scene_HIT_903)))) / f64(scene_c_1054.v_cool))))) - f64((f64(scene_d_1072) * f64(0.5)))));
if((scene_heat_1074 <= f64(0.0)))continue;
let scene_col_1076:f64=((scene_heat_1074 > f64(0.85))?WHITE:((scene_heat_1074 > f64(0.65))?$get5793(scene_C_947,6.0):((scene_heat_1074 > f64(0.45))?$get5794(scene_C_947,5.0):((scene_heat_1074 > f64(0.3))?$get5795(scene_C_947,4.0):((scene_heat_1074 > f64(0.18))?$get5796(scene_C_947,3.0):$get5797(scene_C_947,2.0))))));
scene_p_1050.line(scene_x0_1063,scene_y0_1065,scene_x1_1068,scene_y1_1070,scene_col_1076,((scene_heat_1074 < f64(0.12))?(f64(scene_heat_1074) / f64(0.12)):1.0));
if(($logical5798=(scene_d_1072 < f64(0.45)),$logical5798?(scene_path_1056 == scene_c_1054.v_pts):false))scene_p_1050.line(scene_x0_1063,(f64(scene_y0_1065) + f64(1.0)),scene_x1_1068,(f64(scene_y1_1070) + f64(1.0)),((scene_heat_1074 > f64(0.5))?$get5799(scene_C_947,4.0):$get5800(scene_C_947,2.0)),((scene_heat_1074 < f64(0.12))?(f64(scene_heat_1074) / f64(0.12)):1.0));
if(((f64(scene_i_1060) % f64(2.0)) == 0.0))scene_p_1050.glow(scene_x0_1063,scene_y0_1065,10.0,$get5801(scene_C_947,4.0),(f64(0.45) * f64(scene_heat_1074)));}}}}}}}}
let scene_h_1078:f64=clamp((f64(1.0) - f64((f64(((f64(scene_t_994) - f64(scene_HIT_903)))) / f64(1.6)))));
if((scene_h_1078 > f64(0.0))){shared_oval_NN_833(scene_p_1050,0.0,0.0,5.0,1.6,((scene_h_1078 > f64(0.6))?WHITE:((scene_h_1078 > f64(0.3))?$get5802(scene_C_947,5.0):$get5803(scene_C_947,3.0))),Math.min(1.0,(f64(scene_h_1078) * f64(3.0))));
scene_p_1050.glow(0.0,0.0,18.0,$get5804(scene_C_947,4.0),(f64(0.45) * f64(scene_h_1078)));}}
function scene_fn1082(scene_dt_1083:f64=NaN):void{(scene_t_994 += scene_dt_1083);
if(($logical5805=(scene_t_994 < f64(scene_MARK_901)),$logical5805?scene_R_949.chance(0.25):false))scene_ps_957.spawn(6.0,scene_R_949.range(-(10.0),10.0),-(scene_R_949.range(0.0,18.0)),0.0,-(scene_R_949.range(4.0,12.0)),scene_R_949.range(0.2,0.4),(scene_R_949.chance(0.5)?WHITE:$get5806(scene_C_947,6.0)),scene_R_949.range(0.5,1.2));
if(($logical5809=($logical5808=($logical5807=(scene_t_994 > f64(scene_MARK_901)),$logical5807?(scene_t_994 < f64(scene_HIT_903)):false),$logical5808?(scene_tipY_998(scene_t_994) > f64((f64(scene_TOP_897) + f64(50.0)))):false),$logical5809?scene_R_949.chance(0.6):false))scene_ps_957.spawn(1.0,(f64(scene_R_949.sign()) * f64(scene_R_949.range(4.0,7.0))),(f64(scene_tipY_998(scene_t_994)) - f64(scene_R_949.range(4.0,30.0))),scene_R_949.range(-(20.0),20.0),-(scene_R_949.range(10.0,40.0)),scene_R_949.range(0.15,0.3),$get5810(scene_C_947,6.0),0.7);
if(($logical5811=!(scene_hit_996),$logical5811?(scene_t_994 >= f64(scene_HIT_903)):false)){(scene_hit_996 = true);
scene_lights_967.add(0.0,-(24.0),92.0,$get5812(scene_C_947,5.0),1.0,0.6);
scene_lights_967.add(0.0,-(8.0),40.0,WHITE,0.9,0.12);
{let scene_i_1085:f64=0.0;for(;(scene_i_1085 < f64(60.0));scene_i_1085++){let scene_a_1087:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_949.range(-(1.25),1.25)));let scene_sp_1089:f64=scene_R_949.range(110.0,280.0);
scene_ps_957.spawn(0.0,scene_R_949.range(-(3.0),3.0),-(2.0),(f64(cos(scene_a_1087)) * f64(scene_sp_1089)),(f64(sin(scene_a_1087)) * f64(scene_sp_1089)),scene_R_949.range(0.25,0.75));}}
{let scene_i_1091:f64=0.0;for(;(scene_i_1091 < f64(16.0));scene_i_1091++){let scene_a_1093:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_949.range(-(1.0),1.0)));let scene_sp_1095:f64=scene_R_949.range(60.0,160.0);
scene_ps_957.spawn(6.0,scene_R_949.range(-(4.0),4.0),-(4.0),(f64(cos(scene_a_1093)) * f64(scene_sp_1095)),(f64(sin(scene_a_1093)) * f64(scene_sp_1095)),scene_R_949.range(0.4,0.9),(scene_R_949.chance(0.5)?WHITE:$get5813(scene_C_947,6.0)),scene_R_949.range(0.8,2.4));}}
{let scene_i_1097:f64=0.0;for(;(scene_i_1097 < f64(14.0));scene_i_1097++){let scene_a_1099:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_949.range(-(1.2),1.2)));let scene_sp_1101:f64=scene_R_949.range(90.0,230.0);
scene_chips_962.add($object5814(support_B_614.v_CHUNK,scene_R_949.range(-(5.0),5.0),-(2.0),(f64(cos(scene_a_1099)) * f64(scene_sp_1101)),(f64(sin(scene_a_1099)) * f64(scene_sp_1101)),1.0,0.4,0.35,scene_R_949.range(1.2,1.8),scene_R_949.range(0.0,TAU),scene_R_949.range(-(14.0),14.0),scene_R_949.int(1.0,3.0)));}}
{let scene_i_1103:f64=0.0;for(;(scene_i_1103 < f64(34.0));scene_i_1103++){let scene_a_1105:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_949.range(-(1.0),1.0)));let scene_sp_1107:f64=scene_R_949.range(60.0,220.0);
scene_ps_957.spawn(11.0,scene_R_949.range(-(4.0),4.0),-(1.0),(f64(cos(scene_a_1105)) * f64(scene_sp_1107)),(f64(sin(scene_a_1105)) * f64(scene_sp_1107)),scene_R_949.range(0.9,1.5),scene_st_953.slice(i32(1.0))[i32(Math.floor(scene_R_949.next()*scene_st_953.slice(i32(1.0)).length))],(scene_R_949.chance(0.4)?2.0:1.0));}}
{let scene_i_1109:f64=0.0;for(;(scene_i_1109 < f64(9.0));scene_i_1109++){let scene_s_1111:f64=scene_R_949.sign();
scene_ps_957.spawn(8.0,(f64(scene_s_1111) * f64(scene_R_949.range(2.0,10.0))),-(scene_R_949.range(1.0,4.0)),(f64(scene_s_1111) * f64(scene_R_949.range(50.0,130.0))),-(scene_R_949.range(2.0,12.0)),scene_R_949.range(0.7,1.2),mix(scene_dust_955,$get5815(scene_C_947,4.0),0.18),scene_R_949.range(3.5,6.0),scene_R_949.range(0.0,0.06),support_PF_612.v_BIG);}}
{let scene_i_1113:f64=0.0;for(;(scene_i_1113 < f64(4.0));scene_i_1113++)scene_ps_957.spawn(8.0,scene_R_949.range(-(4.0),4.0),-(scene_R_949.range(2.0,8.0)),scene_R_949.range(-(8.0),8.0),-(scene_R_949.range(20.0,45.0)),scene_R_949.range(1.2,1.8),mix(scene_dust_955,$get5816(scene_C_947,5.0),0.25),scene_R_949.range(4.0,6.0),scene_R_949.range(0.05,0.3));}}
if(($logical5818=($logical5817=(scene_t_994 > f64(scene_HIT_903)),$logical5817?(scene_t_994 < f64((f64(scene_HIT_903) + f64(1.3)))):false),$logical5818?scene_R_949.chance(0.5):false)){let scene_c_1115:Record3568=scene_cracks_969[i32(Math.floor(scene_R_949.next()*scene_cracks_969.length))];let scene_q_1117:Array<f64>|null=scene_c_1115.v_pts![i32(Math.floor(scene_R_949.next()*scene_c_1115.v_pts!.length))];
if(scene_R_949.chance(0.75))scene_ps_957.spawn(7.0,$get5819(scene_q_1117,0.0),(f64($get5820(scene_q_1117,1.0)) - f64(1.0)),scene_R_949.range(-(8.0),8.0),-(scene_R_949.range(15.0,35.0)),scene_R_949.range(0.5,0.9),$get5821(scene_C_947,5.0));else scene_ps_957.spawn(6.0,$get5822(scene_q_1117,0.0),(f64($get5823(scene_q_1117,1.0)) - f64(2.0)),0.0,-(scene_R_949.range(4.0,12.0)),scene_R_949.range(0.3,0.6),(scene_R_949.chance(0.5)?WHITE:$get5824(scene_C_947,6.0)),scene_R_949.range(0.8,1.8));}
scene_chips_962.update(scene_dt_1083);
scene_ps_957.update(scene_dt_1083);
scene_lights_967.update(scene_dt_1083);}
function scene_fn1120(scene_p_1121:Writer=changetype<Writer>(0)):void{scene_crack_1046(scene_p_1121);
scene_ps_957.draw(1);
let scene_k_1123:f64=numbers_seg_394(scene_t_994,scene_HIT_903,(f64(scene_HIT_903) + f64(0.42)));
if(($logical5825=(scene_t_994 >= f64(scene_HIT_903)),$logical5825?(scene_k_1123 < f64(1.0)):false))support_band_606(scene_p_1121,0.0,0.0,(f64(6.0) + f64((f64(84.0) * f64(ease_outCubic(scene_k_1123))))),(f64(scene_SY_899) * f64(0.8)),Math.max(1.0,(f64(5.0) * f64(((f64(1.0) - f64(scene_k_1123)))))),(f64(1.15) - f64(scene_k_1123)),scene_C_947.slice(i32(3.0)),scene_fn1127,(scene_k_1123 < f64(0.12)));}
function scene_fn1127(scene_g_1128:f64=NaN):bool{return (sin(scene_g_1128) < f64(0.0));
return false;}
function scene_fn1131(scene_p_1132:Writer=changetype<Writer>(0)):void{if((scene_t_994 < f64(scene_HIT_903))){let scene_u_1134:f64=numbers_seg_394(scene_t_994,0.0,scene_MARK_901);let scene_k_1136:f64=smooth(0.0,0.08,scene_t_994);scene_spin_1138=(f64(scene_t_994) * f64(3.0));let scene_rr_1140:f64=lerp(26.0,8.0,ease_inOutCubic(scene_u_1134));
shared_oval_FN_835(scene_p_1132,0.0,0.0,scene_rr_1140,(f64(scene_rr_1140) * f64(scene_SY_899)),scene_fn1144,(f64(scene_k_1136) * f64(((f64(0.65) + f64((f64(0.35) * f64(sin((f64(scene_t_994) * f64(40.0)))))))))));
shared_oval_NN_833(scene_p_1132,0.0,1.0,scene_rr_1140,(f64(scene_rr_1140) * f64(scene_SY_899)),$get5826(scene_C_947,3.0),(f64(scene_k_1136) * f64(0.6)),scene_fn1149);
let scene_L_1152:f64=(f64(((f64(3.0) + f64((f64(8.0) * f64(ease_outBack(clamp((f64(scene_t_994) / f64(0.2))),2.0))))))) * f64((((scene_t_994 > f64(scene_MARK_901))?(f64(1.0) + f64((f64(0.6) * f64(numbers_seg_394(scene_t_994,scene_MARK_901,scene_HIT_903))))):1.0))));
{let scene_i_1154:f64=0.0;for(;(scene_i_1154 < f64(4.0));scene_i_1154++){let scene_a_1156:f64=(f64((f64(scene_spin_1138) * f64(0.3))) + f64((f64(((f64(scene_i_1154) * f64(Math.PI)))) / f64(2.0))));let scene_len_1158:f64=(truth((f64(scene_i_1154) % f64(2.0)))?(f64(scene_L_1152) * f64(0.6)):scene_L_1152);
scene_p_1132.lineBoth(0.0,-(2.0),(f64(cos(scene_a_1156)) * f64(scene_len_1158)),(f64(-(2.0)) + f64((f64(sin(scene_a_1156)) * f64(scene_len_1158)))),scene_fn1162,scene_fn1167);}}
scene_p_1132.px(0.0,-(2.0),WHITE);
scene_p_1132.glow(0.0,-(2.0),(f64(14.0) + f64((f64(10.0) * f64(scene_u_1134)))),$get5827(scene_C_947,5.0),(f64(0.5) * f64(scene_k_1136)));
scene_p_1132.glowLine(0.0,(f64(scene_TOP_897) + f64(6.0)),0.0,-(2.0),5.0,$get5828(scene_C_947,4.0),(f64(0.12) * f64(scene_u_1134)));}
scene_hammer_1005(scene_p_1132);
scene_ai_1170=numbers_seg_394(scene_t_994,(f64(scene_HIT_903) + f64(0.04)),(f64(scene_HIT_903) + f64(0.55)));
if(($logical5829=(scene_t_994 > f64((f64(scene_HIT_903) + f64(0.04)))),$logical5829?(scene_ai_1170 < f64(1.0)):false)){let scene_w_1172:f64=(f64(1.0) + f64((f64(4.0) * f64(pow((f64(1.0) - f64(scene_ai_1170)),2.0)))));
scene_p_1132.beamBoth(0.0,(f64(scene_TOP_897) + f64(4.0)),0.0,-(4.0),scene_w_1172,scene_fn1177,scene_fn1183);
scene_p_1132.glowLine(0.0,(f64(scene_TOP_897) + f64(16.0)),0.0,-(6.0),10.0,$get5830(scene_C_947,5.0),(f64(0.4) * f64(((f64(1.0) - f64(scene_ai_1170))))));}
let scene_k_1186:f64=numbers_seg_394(scene_t_994,scene_HIT_903,(f64(scene_HIT_903) + f64(0.42)));
if(($logical5831=(scene_t_994 >= f64(scene_HIT_903)),$logical5831?(scene_k_1186 < f64(1.0)):false))support_band_606(scene_p_1132,0.0,0.0,(f64(6.0) + f64((f64(84.0) * f64(ease_outCubic(scene_k_1186))))),(f64(scene_SY_899) * f64(0.8)),Math.max(1.0,(f64(5.0) * f64(((f64(1.0) - f64(scene_k_1186)))))),(f64(1.15) - f64(scene_k_1186)),scene_C_947.slice(i32(3.0)),scene_fn1190,(scene_k_1186 < f64(0.12)));
scene_d_1193=numbers_seg_394(scene_t_994,scene_HIT_903,(f64(scene_HIT_903) + f64(0.28)));
if(($logical5832=(scene_t_994 >= f64(scene_HIT_903)),$logical5832?(scene_d_1193 < f64(1.0)):false)){let scene_r_1195:f64=(f64(8.0) + f64((f64(40.0) * f64(ease_outCubic(scene_d_1193)))));
scene_p_1132.arcColor(0.0,0.0,scene_r_1195,Math.max(1.0,(f64(3.0) * f64(((f64(1.0) - f64(scene_d_1193)))))),Math.PI,TAU,scene_fn1200,(f64(1.1) - f64(scene_d_1193)));
{let scene_g_1204:f64=(f64(Math.PI) * f64(1.1));for(;(scene_g_1204 < f64((f64(TAU) - f64(0.2))));(scene_g_1204 += 0.5))scene_p_1132.glow((f64(cos(scene_g_1204)) * f64(scene_r_1195)),(f64(sin(scene_g_1204)) * f64(scene_r_1195)),8.0,$get5833(scene_C_947,5.0),(f64(0.3) * f64(((f64(1.0) - f64(scene_d_1193))))));}}
if(($logical5834=(scene_t_994 >= f64(scene_HIT_903)),$logical5834?(scene_t_994 < f64((f64(scene_HIT_903) + f64(0.07)))):false)){scene_p_1132.circle(0.0,-(6.0),16.0,WHITE);
scene_p_1132.circle(0.0,-(6.0),19.0,$get5835(scene_C_947,6.0),0.6);}
{const $items5836=scene_chips_962.v_list;for(let $i5837:i32=0;$i5837<$items5836.length;$i5837++){let scene_b_1206:Record908|null=$items5836[$i5837];scene_chip_893(scene_p_1132,scene_b_1206,scene_st_953);}}
scene_ps_957.draw(0);
if(($logical5838=(scene_t_994 >= f64(scene_HIT_903)),$logical5838?(scene_t_994 < f64((f64(scene_HIT_903) + f64(0.25)))):false))sparkle(scene_p_1132,0.0,-(8.0),(f64(16.0) * f64(((f64(1.0) - f64((f64(((f64(scene_t_994) - f64(scene_HIT_903)))) / f64(0.25))))))),WHITE,$get5839(scene_C_947,5.0),0.7);
scene_lights_967.draw();}
function scene_fn1144(scene_g_1145:f64=NaN):f64{return (((sin((f64((f64(scene_g_1145) * f64(4.0))) + f64(scene_spin_1138))) > f64(0.0))?WHITE:$get5840(scene_C_947,5.0)));
return NaN;}
function scene_fn1149(scene_g_1150:f64=NaN):bool{return (sin(scene_g_1150) > f64(0.0));
return false;}
function scene_fn1162(scene_v_1163:f64=NaN):f64{return (((scene_v_1163 < f64(0.4))?WHITE:$get5841(scene_C_947,5.0)));
return NaN;}
function scene_fn1167(scene_v_1168:f64=NaN):f64{return (f64(1.2) - f64(scene_v_1168));
return NaN;}
function scene_fn1177(scene_u_1178:f64=NaN,scene_v_1179:f64=NaN):f64{return (((scene_v_1179 < f64(0.5))?WHITE:$get5842(scene_C_947,5.0)));
return NaN;}
function scene_fn1183(scene_u_1184:f64=NaN,$arg1:f64=NaN):f64{return (f64(((f64(0.3) + f64((f64(0.7) * f64(scene_u_1184)))))) * f64(((f64(1.0) - f64((f64(scene_ai_1170) * f64(0.5)))))));
return NaN;}
function scene_fn1190(scene_g_1191:f64=NaN):bool{return (sin(scene_g_1191) >= f64(0.0));
return false;}
function scene_fn1200(scene_u_1201:f64=NaN,scene_v_1202:f64=NaN):f64{return ((($logical5843=(scene_d_1193 < f64(0.2)),$logical5843?true:(scene_v_1202 > f64(0.6)))?WHITE:$get5844(scene_C_947,5.0)));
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
let support_PF_612:Record1773=$object5845(1.0,2.0,4.0);
let support_B_614:Record1785=$object5846(0.0,1.0,2.0);
let scene_TOP_897:f64=-(148.0);let scene_SY_899:f64=0.38;let scene_MARK_901:f64=0.42;let scene_HIT_903:f64=0.54;let scene_LEN_905:f64=44.0;
let scene_OUTLINE_907:f64=hex(-14543846.0);
function $array5697(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object5698():Record470{const r=new Record470();return r;}
function $get5700(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5701(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5703(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5707(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push5708(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object5709():Record511{const r=new Record511();return r;}
function $get5711(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5713(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5715(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5718(a0:f64):Record1696{const r=new Record1696();r.v_length=a0;return r;}
function $from5720(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array5722(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5723(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5724(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array5726(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5727(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5728(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5729(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5730(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5731():Record2616{const r=new Record2616();return r;}
function $array5732(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5739(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5741(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5746(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5747(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5748(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5750(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5751(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5752(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5749(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>):Record3373{const r=new Record3373();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;return r;}
function $get5753(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5754(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5755(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5756(a0:((a0:f64)=>f64)):Record3400{const r=new Record3400();r.v_ground=a0;return r;}
function $object5757(a0:f64):Record3414{const r=new Record3414();r.v_length=a0;return r;}
function $from5759(n:f64,cb:((a0:f64,a1:f64)=>Record3568)):Array<Record3568>{const out=new Array<Record3568>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $object5760(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record4087{const r=new Record4087();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object5761(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $array5762(a:Array<Array<f64>|null>|null,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>|null)=>Array<f64>|null)):Array<Array<f64>|null>|null{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a!.length;i++)out.push(cb(a![i],f64(i),a));return out;}
function $object5763(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $get5765(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5766(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5767(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5768(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5769(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object5770(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object5771(a0:Array<Array<f64>|null>|null,a1:Array<Array<f64>|null>|null,a2:f64,a3:f64):Record3568{const r=new Record3568();r.v_pts=a0;r.v_fork=a1;r.v_L=a2;r.v_cool=a3;return r;}
function $get5777(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5778(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5779(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5781(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5782(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5784(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5789(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5791(a:Array<Array<f64>|null>|null,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get5793(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5794(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5795(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5796(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5797(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5799(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5800(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5801(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5802(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5803(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5804(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5806(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5810(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5812(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5813(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5814(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Record908|null{const r=new Record908();r.v_kind=a0;r.v_x=a1;r.v_y=a2;r.v_vx=a3;r.v_vy=a4;r.v_g=a5;r.v_drag=a6;r.v_bounce=a7;r.v_life=a8;r.v_a=a9;r.v_va=a10;r.v_s=a11;return r;}
function $get5815(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5816(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5819(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5820(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5821(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5822(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5823(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5824(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5828(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5830(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5833(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5835(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5839(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5840(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5841(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5842(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5844(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5845(a0:f64,a1:f64,a2:f64):Record1773{const r=new Record1773();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object5846(a0:f64,a1:f64,a2:f64):Record1785{const r=new Record1785();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object5848(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record908|null,a12:f64,a13:f64):Record908|null{const r=new Record908();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get5850(a:Array<Record908|null>,i:f64):Record908|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array5857(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get5859(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5860(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5861(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5862(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get5863(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object5864():Record3400{const r=new Record3400();return r;}
let savedFx:Record4087=changetype<Record4087>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1207();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_stone=PARAM[24];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_895(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
