// Native port of holy/resurrection; MIT/Hugo Duprez. No stored frames.
import {stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../magic/runtime';
class Record465{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record470{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record511{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2192{v_length:f64=NaN;}
class Record3112{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3525{v_x:f64=NaN;v_y:f64=NaN;v_edge:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_out:Array<Array<f64>>=changetype<Array<Array<f64>>>(0);v_top:f64=NaN;v_bottom:f64=NaN;v_at:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);}
class Record1701{v_actor:MaskActor=changetype<MaskActor>(0);v_palette:Array<f64>=changetype<Array<f64>>(0);v_ash:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record5219{v_rng:Rng=changetype<Rng>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_haze:f64=NaN;}
class Record5288{v_length:f64=NaN;}
class Record5294{v_o:f64=NaN;v_w:f64=NaN;v_b:f64=NaN;v_f:f64=NaN;v_ph:f64=NaN;}
class Record5357{v_length:f64=NaN;}
class Record5363{v_q:f64=NaN;v_y:f64=NaN;v_v:f64=NaN;v_amp:f64=NaN;v_ph:f64=NaN;v_f:f64=NaN;}
class Record5475{v_s:f64=NaN;v_ang:f64=NaN;v_len:f64=NaN;v_wid:f64=NaN;v_kind:f64=NaN;v_fold:f64=NaN;v_open:f64=NaN;v_off:Array<f64>=changetype<Array<f64>>(0);v_gone:Array<bool>=changetype<Array<bool>>(0);}
class Record7502{v_update:((a0:f64)=>void)=changetype<((a0:f64)=>void)>(0);v_drawBack:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);v_draw:((a0:Writer)=>void)=changetype<((a0:Writer)=>void)>(0);}
class Record5828{v_i:f64=NaN;v_q:Record5475=changetype<Record5475>(0);v_x:f64=NaN;v_y:f64=NaN;v_ang:f64=NaN;v_len:f64=NaN;v_wid:f64=NaN;v_a:f64=NaN;v_hot:f64=NaN;}
class Record5887{v_out:Array<Record5828|null>=changetype<Array<Record5828|null>>(0);v_arm:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);}
class Record4232{v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_len:f64=NaN;v_wid:f64=NaN;v_delay:f64=NaN;v_back:bool=false;has_v_back:bool=false;v_side:f64=NaN;v_ph:f64=NaN;v_w:f64=NaN;v_amp:f64=NaN;v_sink:f64=NaN;v_va:f64=NaN;v_tilt:f64=NaN;v_max:f64=NaN;v_life:f64=NaN;v_age:f64=NaN;v_landed:bool=false;has_v_landed:bool=false;v_x:f64=NaN;v_y:f64=NaN;}
class support_Class616{v_list:Array<Record2326|null>=changetype<Array<Record2326|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_622:Record2291=$object10472()){(this.v_list = []);
(this.v_ground = ($nullish10473=support_opts_622.v_ground,($nullish10473==null?(support_fn625):$nullish10473)));}
add(support_b_632:Record2326|null=null):void{let support_life_634:f64=($nullish10455=support_b_632!.v_life,(isNaN($nullish10455)?1.0:$nullish10455));
this.v_list.push($object10456(support_B_614.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_632,support_life_634,support_life_634));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_644:f64=NaN):void{{let support_i_646:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_646 >= f64(0.0));support_i_646--){let support_b_648:Record2326|null=$get10458(this.v_list,support_i_646);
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
if(($logical10460=($logical10459=(support_b_648!.v_g <= f64(0.0)),$logical10459?true:(support_b_648!.v_y < f64(support_floor_650))),$logical10460?true:(support_sp_652 <= f64(0.0))))continue;
(support_b_648!.v_y = (f64(support_floor_650) - f64(0.01)));
if((support_b_648!.v_kind == support_B_614.v_DRIP))(support_b_648!.v_life = 0.0);else if(($logical10461=(support_b_648!.v_bounce > f64(0.0)),$logical10461?(support_sp_652 > f64(70.0)):false))((((support_b_648!.v_vy = (f64(-(support_sp_652)) * f64(support_b_648!.v_bounce)))) , ((support_b_648!.v_vx *= 0.7))) , ((support_b_648!.v_va *= 0.6)));else (((support_b_648!.v_rest = true)) , ((support_b_648!.v_vx = (support_b_648!.v_vy = 0.0))));}}}
draw(support_p_658:Writer=changetype<Writer>(0)):void{{const $items10462=this.v_list;for(let $i10463:i32=0;$i10463<$items10462.length;$i10463++){let support_b_660:Record2326|null=$items10462[$i10463];{let support_a_662:f64=Math.min(1.0,(f64(support_b_660!.v_life) / f64(0.4)));let support_ca_664:f64=cos(support_b_660!.v_a);let support_sa_666:f64=sin(support_b_660!.v_a);
if((support_b_660!.v_kind == support_B_614.v_SHARD)){{let support_d_668:f64=(f64(-(support_b_660!.v_s)) / f64(2.0));for(;(support_d_668 <= f64((f64(support_b_660!.v_s) / f64(2.0))));(support_d_668 += 0.5))support_p_658.dot((f64(support_b_660!.v_x) + f64((f64(support_ca_664) * f64(support_d_668)))),(f64(support_b_660!.v_y) + f64((f64(support_sa_666) * f64(support_d_668)))),((support_d_668 > f64((f64((f64(support_b_660!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_660!.v_c)),support_a_662);}}else if((support_b_660!.v_kind == support_B_614.v_DRIP)){support_p_658.dot(support_b_660!.v_x,support_b_660!.v_y,hex(support_b_660!.v_c),support_a_662);
support_p_658.dot(support_b_660!.v_x,(f64(support_b_660!.v_y) - f64(1.0)),hex(support_b_660!.v_c),(f64(support_a_662) * f64(0.5)));}else {let support_R_670:Array<f64>=$array10465(((($nullish10466=support_b_660!.v_ramp,($nullish10466==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish10466))))!,hex);let support_n_672:f64=support_R_670.length;
let support_x_674:f64=round(support_b_660!.v_x);let support_y_676:f64=round(support_b_660!.v_y);let support_r_678:f64=(f64(Math.ceil(support_b_660!.v_s)) + f64(1.0));
{let support_py_680:f64=-(support_r_678);for(;(support_py_680 <= f64(support_r_678));support_py_680++){let support_px_682:f64=-(support_r_678);for(;(support_px_682 <= f64(support_r_678));support_px_682++){let support_u_684:f64=(f64((f64(((f64(support_px_682) + f64(0.5)))) * f64(support_ca_664))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_sa_666))));let support_v_686:f64=(f64((f64(-(((f64(support_px_682) + f64(0.5))))) * f64(support_sa_666))) + f64((f64(((f64(support_py_680) + f64(0.5)))) * f64(support_ca_664))));
let support_d_688:f64=(f64((f64(Math.abs(support_u_684)) / f64(support_b_660!.v_s))) + f64((f64(Math.abs(support_v_686)) / f64(((f64(support_b_660!.v_s) * f64(0.62)))))));
if((support_d_688 > f64(1.3)))continue;
support_p_658.dot((f64(support_x_674) + f64(support_px_682)),(f64(support_y_676) + f64(support_py_680)),((support_d_688 > f64(1.0))?$get10467(support_R_670,0.0):((support_v_686 < f64(0.0))?(((support_u_684 < f64(0.0))?$get10468(support_R_670,(f64(support_n_672) - f64(1.0))):$get10469(support_R_670,(f64(support_n_672) - f64(2.0))))):((support_u_684 < f64(0.0))?$get10470(support_R_670,(f64(support_n_672) - f64(3.0))):$get10471(support_R_670,Math.max(1.0,(f64(support_n_672) - f64(4.0))))))),support_a_662);}}}}}}}}}
class shared_Class1000{v_R:Rng=changetype<Rng>(0);v_floor:f64=NaN;v_list:Array<Record4232|null>=changetype<Array<Record4232|null>>(0);constructor(shared_rng_1007:Rng=changetype<Rng>(0),shared_floor_1008:f64=0.0){(this.v_R = shared_rng_1007);
(this.v_floor = shared_floor_1008);
(this.v_list = []);}
add(shared_f_1015:Record4232|null=null):void{let shared_R_1017:Rng=this.v_R;
this.v_list.push($object10474(0.0,0.0,0.0,7.0,2.0,0.0,false,shared_R_1017.sign(),shared_R_1017.range(0.0,TAU),shared_R_1017.range(3.2,4.6),shared_R_1017.range(6.0,11.0),shared_R_1017.range(14.0,24.0),shared_R_1017.range(-(9.0),9.0),shared_R_1017.range(-(0.35),0.35),shared_f_1015,shared_f_1015!.v_life,0.0,false));}
get count():f64{return this.v_list.length;
return NaN;}
update(shared_dt_1027:f64=NaN):void{{let shared_i_1029:f64=(f64(this.v_list.length) - f64(1.0));for(;(shared_i_1029 >= f64(0.0));shared_i_1029--){let shared_f_1031:Record4232|null=$get10476(this.v_list,shared_i_1029);
if((shared_f_1031!.v_delay > f64(0.0))){(shared_f_1031!.v_delay -= shared_dt_1027);
continue;}
if((((shared_f_1031!.v_life -= shared_dt_1027)) <= f64(0.0))){this.v_list.splice(i32(shared_i_1029),i32(1.0));
continue;}
(shared_f_1031!.v_age += shared_dt_1027);
if(shared_f_1031!.v_landed){(shared_f_1031!.v_a += (f64(((f64((f64(round((f64(shared_f_1031!.v_a) / f64(Math.PI)))) * f64(Math.PI))) - f64(shared_f_1031!.v_a)))) * f64(Math.min(1.0,(f64(shared_dt_1027) * f64(10.0))))));
continue;}
(shared_f_1031!.v_vx -= (f64((f64(shared_f_1031!.v_vx) * f64(3.4))) * f64(shared_dt_1027)));
(shared_f_1031!.v_vy -= (f64((f64(shared_f_1031!.v_vy) * f64(3.4))) * f64(shared_dt_1027)));
let shared_s_1033:f64=smooth(0.1,0.6,shared_f_1031!.v_age);let shared_ph_1035:f64=(f64((f64(shared_f_1031!.v_age) * f64(shared_f_1031!.v_w))) + f64(shared_f_1031!.v_ph));let shared_c_1037:f64=cos(shared_ph_1035);
(shared_f_1031!.v_x += (f64(((f64(shared_f_1031!.v_vx) + f64((f64((f64((f64(sin(shared_ph_1035)) * f64(shared_f_1031!.v_amp))) * f64(shared_s_1033))) * f64(0.9)))))) * f64(shared_dt_1027)));
(shared_f_1031!.v_y += (f64(((f64(shared_f_1031!.v_vy) + f64((f64((f64(shared_f_1031!.v_sink) * f64(shared_s_1033))) * f64(((f64((f64((f64(shared_c_1037) * f64(shared_c_1037))) * f64(1.5))) - f64(0.2))))))))) * f64(shared_dt_1027)));
let shared_rest_1039:f64=(f64((f64((f64(round((f64(shared_f_1031!.v_a) / f64(Math.PI)))) * f64(Math.PI))) + f64(shared_f_1031!.v_tilt))) + f64((f64(sin(shared_ph_1035)) * f64(0.6))));
(shared_f_1031!.v_a += (f64((f64((f64(shared_f_1031!.v_va) * f64(shared_dt_1027))) * f64(((f64(1.0) - f64(shared_s_1033)))))) + f64((f64(((f64(shared_rest_1039) - f64(shared_f_1031!.v_a)))) * f64(Math.min(1.0,(f64((f64(shared_dt_1027) * f64(5.0))) * f64(shared_s_1033))))))));
if((shared_f_1031!.v_y >= f64((f64(this.v_floor) - f64(0.5))))){(shared_f_1031!.v_y = (f64(this.v_floor) - f64(0.5)));
(shared_f_1031!.v_landed = true);
(shared_f_1031!.v_life = Math.min(shared_f_1031!.v_life,0.6));}}}}
draw(shared_p_1047:Writer=changetype<Writer>(0),shared_R_1048:Array<f64>=changetype<Array<f64>>(0),shared_layer_1049:string=""):void{{const $items10477=this.v_list;for(let $i10478:i32=0;$i10478<$items10477.length;$i10478++){let shared_f_1051:Record4232|null=$items10477[$i10478];{if(($logical10480=(shared_f_1051!.v_delay > f64(0.0)),$logical10480?true:(($logical10479=shared_layer_1049,($logical10479!="")?(((shared_f_1051!.v_back?"back":"front")) != shared_layer_1049):false))))continue;
let shared_k_1053:f64=(f64(shared_f_1051!.v_life) / f64(shared_f_1051!.v_max));let shared_a_1055:f64=Math.min(Math.min(1.0,(f64(shared_f_1051!.v_life) / f64(0.45))),(f64(shared_f_1051!.v_age) / f64(0.06)));let shared_ca_1057:f64=cos(shared_f_1051!.v_a);let shared_sa_1059:f64=sin(shared_f_1051!.v_a);
shared_feather_837(shared_p_1047,(f64(shared_f_1051!.v_x) - f64((f64(((f64(shared_ca_1057) * f64(shared_f_1051!.v_len)))) / f64(2.0)))),(f64(shared_f_1051!.v_y) - f64((f64(((f64(shared_sa_1059) * f64(shared_f_1051!.v_len)))) / f64(2.0)))),shared_f_1051!.v_a,shared_f_1051!.v_len,shared_f_1051!.v_wid,shared_R_1048,shared_a_1055,shared_f_1051!.v_side,((shared_f_1051!.v_age < f64(0.06))?1.0:0.0),0.2);
shared_p_1047.glow(shared_f_1051!.v_x,shared_f_1051!.v_y,(f64(4.0) + f64((f64(shared_f_1051!.v_len) * f64(0.5)))),$get10481(shared_R_1048,(f64(shared_R_1048.length) - f64(3.0))),(f64((f64(0.22) * f64(shared_a_1055))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shared_k_1053))))))));}}}}}
class Record2269{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2281{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record2326{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2291{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical10115:bool=false;
let $logical10124:f64=NaN;
let $logical10125:f64=NaN;
let $logical10144:bool=false;
let $nullish10152:f64=NaN;
let $nullish10153:f64=NaN;
let $logical10154:bool=false;
let $logical10155:bool=false;
let $logical10156:bool=false;
let $logical10157:bool=false;
let $logical10159:bool=false;
let $logical10161:bool=false;
let $logical10162:bool=false;
let $logical10163:Record3525|null=null;
let $logical10164:bool=false;
let $logical10169:bool=false;
let $logical10170:bool=false;
let $logical10171:bool=false;
let $logical10173:bool=false;
let $logical10176:bool=false;
let $logical10184:bool=false;
let $logical10185:bool=false;
let $logical10187:bool=false;
let $logical10201:bool=false;
let $nullish10232:Array<f64>|null=null;
let $nullish10233:Array<f64>|null=null;
let $logical10273:bool=false;
let $logical10288:bool=false;
let $logical10289:bool=false;
let $logical10302:bool=false;
let $logical10323:bool=false;
let $logical10332:bool=false;
let $logical10341:bool=false;
let $logical10342:bool=false;
let $logical10343:bool=false;
let $logical10344:bool=false;
let $logical10351:bool=false;
let $logical10354:bool=false;
let $logical10359:bool=false;
let $logical10371:bool=false;
let $logical10372:bool=false;
let $logical10375:bool=false;
let $logical10376:bool=false;
let $logical10378:bool=false;
let $logical10381:bool=false;
let $logical10384:bool=false;
let $logical10387:bool=false;
let $logical10390:bool=false;
let $logical10391:bool=false;
let $logical10392:f64=NaN;
let $logical10395:bool=false;
let $logical10397:bool=false;
let $logical10398:bool=false;
let $logical10402:bool=false;
let $logical10410:bool=false;
let $logical10428:bool=false;
let $logical10432:f64=NaN;
let $logical10435:bool=false;
let $logical10436:bool=false;
let $logical10438:bool=false;
let $logical10441:bool=false;
let $logical10442:bool=false;
let $logical10452:bool=false;
let $nullish10455:f64=NaN;
let $logical10459:bool=false;
let $logical10460:bool=false;
let $logical10461:bool=false;
let $nullish10464:Array<f64>=changetype<Array<f64>>(0);
let $nullish10466:Array<f64>=changetype<Array<f64>>(0);
let $nullish10473:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical10479:string="";
let $logical10480:bool=false;
let scene_q_1642:Record5475=changetype<Record5475>(0);
let scene_u_1537:f64=NaN;
let scene_Ly_1515:f64=NaN;
let scene_front_1410:f64=NaN;
let scene_k_1398:f64=NaN;
let scene_p_1396:Writer=changetype<Writer>(0);
let scene_i_1373:f64=NaN;
let scene_out_1312:Array<Record5828|null>=changetype<Array<Record5828|null>>(0);
let scene_a0_1310:f64=NaN;
let scene_place_1300:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>Array<f64>|null)=changetype<((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>Array<f64>|null)>(0);
let scene_sr_1298:f64=NaN;
let scene_cr_1296:f64=NaN;
let scene_arm_1287:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let scene_om_1285:f64=NaN;
let scene_rot_1283:f64=NaN;
let scene_oa_1281:f64=NaN;
let scene_side_1279:f64=NaN;
let scene_tt_1278:f64=NaN;
let scene_i_1223:f64=NaN;
let scene_halfW_1263:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_shaftW_1256:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_shaftK_1249:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_climbY_1242:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_beaten_1240:bool=false;
let scene_formed_1238:bool=false;
let scene_flashed_1236:bool=false;
let scene_poured_1234:bool=false;
let scene_t_1232:f64=NaN;
let scene_profile_1230:Float32Array=changetype<Float32Array>(0);
let scene_quills_1207:Array<Record5475>=changetype<Array<Record5475>>(0);
let scene_far_1205:f64=NaN;
let scene_reach_1191:Array<f64>=changetype<Array<f64>>(0);
let scene_motes_1186:Array<Record5363>=changetype<Array<Record5363>>(0);
let scene_cores_1177:Array<Record5294>=changetype<Array<Record5294>>(0);
let scene_rays_1168:Array<Record5294>=changetype<Array<Record5294>>(0);
let scene_rows_1161:Map<f64,Array<f64>|null>=changetype<Map<f64,Array<f64>|null>>(0);
let scene_loose_1159:shared_Class1000=changetype<shared_Class1000>(0);
let scene_lights_1157:Lights=changetype<Lights>(0);
let scene_ps_1152:Particles=changetype<Particles>(0);
let scene_WING_1150:Array<f64>=changetype<Array<f64>>(0);
let scene_R_1148:Rng=changetype<Rng>(0);
let scene_S_1146:Record3525|null=null;
let scene_A_1144:MaskActor=changetype<MaskActor>(0);
let scene_AS_1142:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1140:Array<f64>=changetype<Array<f64>>(0);
let scene_o_1138:Record1701=changetype<Record1701>(0);
let shared_B_971:Array<f64>=changetype<Array<f64>>(0);
let shared_lead_969:f64=NaN;
let shared_edge_967:f64=NaN;
let shared_sa_957:f64=NaN;
let shared_ca_955:f64=NaN;
let shared_quill_951:f64=NaN;
let shared_side_949:f64=NaN;
let shared_a_948:f64=NaN;
let shared_wid_946:f64=NaN;
let shared_len_945:f64=NaN;
let shared_y_943:f64=NaN;
let shared_x_942:f64=NaN;
let shared_p_941:Writer=changetype<Writer>(0);
let shared_inside_850:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let shared_m_848:MaskBits=changetype<MaskBits>(0);
let shared_A_844:MaskActor=changetype<MaskActor>(0);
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
function numbers_fn411(numbers_t_412:f64=NaN,numbers_t0_413:f64=NaN,numbers_t1_414:f64=NaN):f64{return ((($logical10115=(numbers_t_412 <= f64(numbers_t0_413)),$logical10115?true:(numbers_t_412 >= f64(numbers_t1_414)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_394(numbers_t_412,numbers_t0_413,numbers_t1_414))))));
return NaN;}
function numbers_fn420(numbers_x_421:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_421,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn430(numbers_x0_431:f64=NaN,numbers_y0_432:f64=NaN,numbers_x1_433:f64=NaN,numbers_y1_434:f64=NaN):f64{return hypot((f64(numbers_x1_433) - f64(numbers_x0_431)),(f64(numbers_y1_434) - f64(numbers_y0_432)));
return NaN;}
function numbers_fn443(numbers_x0_444:f64=NaN,numbers_y0_445:f64=NaN,numbers_x1_446:f64=NaN,numbers_y1_447:f64=NaN):f64{return atan2((f64(numbers_y1_447) - f64(numbers_y0_445)),(f64(numbers_x1_446) - f64(numbers_x0_444)));
return NaN;}
function color_fn453(color_list_454:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array10116((color_list_454)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_456(shape_r_474:Record465=changetype<Record465>(0),shape_x0_475:f64=NaN,shape_y0_476:f64=NaN,shape_x1_477:f64=NaN,shape_y1_478:f64=NaN,$arg5:Record470=$object10117()):Array<Array<f64>|null>{const $bind10118:Record470=$arg5;let shape_jag_480:f64=(isNaN($bind10118.v_jag)?0.22:$bind10118.v_jag);let shape_depth_482:f64=(isNaN($bind10118.v_depth)?5.0:$bind10118.v_depth);let shape_pts_484:Array<Array<f64>|null>=[[shape_x0_475,shape_y0_476],[shape_x1_477,shape_y1_478]];
{let shape_d_486:f64=0.0;for(;(shape_d_486 < f64(shape_depth_482));shape_d_486++){let shape_next_488:Array<Array<f64>|null>=[$get10119(shape_pts_484,0.0)];
{let shape_i_490:f64=1.0;for(;(shape_i_490 < f64(shape_pts_484.length));shape_i_490++){const $bind10121:Array<f64>|null=$get10120(shape_pts_484,(f64(shape_i_490) - f64(1.0)));let shape_ax_493:f64=$bind10121![0];let shape_ay_495:f64=$bind10121![1];const $bind10123:Array<f64>|null=$get10122(shape_pts_484,shape_i_490);let shape_bx_498:f64=$bind10123![0];let shape_by_500:f64=$bind10123![1];let shape_dx_502:f64=(f64(shape_bx_498) - f64(shape_ax_493));let shape_dy_504:f64=(f64(shape_by_500) - f64(shape_ay_495));let shape_L_506:f64=hypot(shape_dx_502,shape_dy_504);
let shape_off_508:f64=(f64((f64(((f64((f64(shape_r_474.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_480))) * f64(shape_L_506));
$push10127(shape_next_488,[(f64((f64(((f64(shape_ax_493) + f64(shape_bx_498)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_504)) / f64((($logical10124=shape_L_506,truth($logical10124)?$logical10124:1.0)))))) * f64(shape_off_508)))),(f64((f64(((f64(shape_ay_495) + f64(shape_by_500)))) / f64(2.0))) + f64((f64(((f64(shape_dx_502) / f64((($logical10125=shape_L_506,truth($logical10125)?$logical10125:1.0)))))) * f64(shape_off_508))))],$get10126(shape_pts_484,shape_i_490));}}
(shape_pts_484 = shape_next_488);}}
return shape_pts_484;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_458(shape_r_515:Record465=changetype<Record465>(0),shape_path_516:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record511=$object10128()):Array<Array<Array<f64>|null>>{const $bind10129:Record511=$arg2;let shape_count_518:f64=(isNaN($bind10129.v_count)?3.0:$bind10129.v_count);let shape_len_520:f64=(isNaN($bind10129.v_len)?20.0:$bind10129.v_len);let shape_jag_522:f64=(isNaN($bind10129.v_jag)?0.3:$bind10129.v_jag);let shape_spread_524:f64=(isNaN($bind10129.v_spread)?0.9:$bind10129.v_spread);let shape_out_526:Array<Array<Array<f64>|null>>=[];
{let shape_k_528:f64=0.0;for(;(shape_k_528 < f64(shape_count_518));shape_k_528++){let shape_i_530:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_515.v_next()) * f64(((f64(shape_path_516.length) - f64(2.0))))))));const $bind10131:Array<f64>|null=$get10130(shape_path_516,shape_i_530);let shape_x_533:f64=$bind10131![0];let shape_y_535:f64=$bind10131![1];const $bind10133:Array<f64>|null=$get10132(shape_path_516,(f64(shape_i_530) - f64(1.0)));let shape_px_538:f64=$bind10133![0];let shape_py_540:f64=$bind10133![1];
let shape_a_542:f64=(f64(atan2((f64(shape_y_535) - f64(shape_py_540)),(f64(shape_x_533) - f64(shape_px_538)))) + f64((f64((f64((((shape_r_515.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_524))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))))));
let shape_l_544:f64=(f64(shape_len_520) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_515.v_next())))))));
shape_out_526.push(shape_bolt_456(shape_r_515,shape_x_533,shape_y_535,(f64(shape_x_533) + f64((f64(cos(shape_a_542)) * f64(shape_l_544)))),(f64(shape_y_535) + f64((f64(sin(shape_a_542)) * f64(shape_l_544)))),$object10134(shape_jag_522,3.0)));}}
return shape_out_526;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_460(shape_cx_554:f64=NaN,shape_cy_555:f64=NaN,shape_r0_556:f64=NaN,shape_r1_557:f64=NaN,shape_n_558:f64=5.0,shape_rot_559:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_561:Array<Array<f64>>=[];
{let shape_i_563:f64=0.0;for(;(shape_i_563 < f64((f64(shape_n_558) * f64(2.0))));shape_i_563++){let shape_a_565:f64=(f64(shape_rot_559) + f64((f64(((f64(shape_i_563) * f64(Math.PI)))) / f64(shape_n_558))));let shape_r_567:f64=(truth((f64(shape_i_563) % f64(2.0)))?shape_r0_556:shape_r1_557);
shape_pts_561.push([(f64(shape_cx_554) + f64((f64(cos(shape_a_565)) * f64(shape_r_567)))),(f64(shape_cy_555) + f64((f64(sin(shape_a_565)) * f64(shape_r_567))))]);}}
return shape_pts_561;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_462($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_576=$arg0;shape_cy_577=$arg1;shape_r_578=$arg2;shape_n_579=$arg3;shape_rot_580=$arg4;return $from10139(shape_n_579,shape_fn585);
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
let support_R_704:Array<f64>=$array10141((support_ramp_702)!,hex);let support_n_706:f64=support_R_704.length;
{let support_i_708:f64=0.0;for(;(support_i_708 < f64(8.0));support_i_708++){let support_an_710:f64=(f64(((f64(support_i_708) * f64(Math.PI)))) / f64(4.0));let support_len_712:f64=(((f64(support_i_708) % f64(4.0)) == 0.0)?support_L_700:(((f64(support_i_708) % f64(2.0)) == 0.0)?(f64(support_L_700) * f64(0.6)):(f64(support_L_700) * f64(0.3))));let support_ca_714:f64=cos(support_an_710);let support_sa_716:f64=sin(support_an_710);
{let support_d_718:f64=0.0;for(;(support_d_718 <= f64(support_len_712));(support_d_718 += 0.5)){let support_u_720:f64=(f64(support_d_718) / f64(support_len_712));
support_p_697.dot((f64(support_x_698) + f64((f64(support_ca_714) * f64(support_d_718)))),(f64(support_y_699) + f64((f64(support_sa_716) * f64(support_d_718)))),((support_u_720 < f64(0.35))?WHITE:((support_u_720 < f64(0.7))?$get10142(support_R_704,(f64(support_n_706) - f64(2.0))):$get10143(support_R_704,(f64(support_n_706) - f64(3.0))))),((support_u_720 < f64(0.6))?1.0:(f64((f64((f64(support_k_701) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_720)))))) + f64(0.2))));}}}}}
function support_band_606(support_p_733:Writer=changetype<Writer>(0),support_cx_734:f64=NaN,support_cy_735:f64=NaN,support_r_736:f64=NaN,support_sy_737:f64=NaN,support_th_738:f64=NaN,support_k_739:f64=NaN,support_ramp_740:Array<f64>=changetype<Array<f64>>(0),support_keep_741:((a0:f64)=>bool)=support_fn744,support_hot_745:bool=false):void{if(($logical10144=(support_r_736 <= f64(0.0)),$logical10144?true:(support_k_739 <= f64(0.0))))return;
let support_R_747:Array<f64>=$array10145((support_ramp_740)!,hex);let support_n_749:f64=support_R_747.length;
{let support_j_751:f64=0.0;let support_m_753:f64=Math.ceil((f64((f64(support_r_736) * f64(TAU))) * f64(1.2)));for(;(support_j_751 < f64(support_m_753));support_j_751++){let support_ang_755:f64=(f64(((f64(support_j_751) / f64(support_m_753)))) * f64(TAU));let support_ca_757:f64=cos(support_ang_755);let support_sa_759:f64=sin(support_ang_755);
if(!(support_keep_741(support_ang_755)))continue;
{let support_o_761:f64=support_th_738;for(;(support_o_761 >= f64(0.0));(support_o_761 -= 0.5)){let support_u_763:f64=(f64(support_o_761) / f64(support_th_738));let support_c_765:f64=((support_u_763 < f64(0.15))?((support_hot_745?WHITE:$get10146(support_R_747,(f64(support_n_749) - f64(1.0))))):((support_u_763 < f64(0.4))?$get10147(support_R_747,(f64(support_n_749) - f64(2.0))):((support_u_763 < f64(0.7))?$get10148(support_R_747,(f64(support_n_749) - f64(3.0))):$get10149(support_R_747,(f64(support_n_749) - f64(4.0))))));
support_p_733.dot((f64(support_cx_734) + f64((f64(support_ca_757) * f64(((f64(support_r_736) - f64(support_o_761))))))),(f64(support_cy_735) + f64((f64((f64(support_sa_759) * f64(((f64(support_r_736) - f64(support_o_761)))))) * f64(support_sy_737)))),support_c_765,(f64(support_k_739) * f64((((support_u_763 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_763)))))));}}}}}
function support_fn744($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_608(support_p_776:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_782:Array<f64>=changetype<Array<f64>>(0),support_opts_783:Record3112=$object10150()):void{support_x_777=$arg1;support_base_778=$arg2;support_h_779=$arg3;support_w_780=$arg4;support_lean_781=$arg5;if((support_h_779 < f64(1.5)))return;
support_R_785=$array10151((support_ramp_782)!,hex);support_n_787=support_R_785.length;let support_C_789:((a0:f64)=>f64)=support_fn793;
let support_a_796:f64=($nullish10152=support_opts_783.v_a,(isNaN($nullish10152)?1.0:$nullish10152));let support_top_798:f64=(f64(support_base_778) - f64(support_h_779));let support_ridge0_800:f64=(f64(support_x_777) - f64((f64(support_w_780) * f64(0.14))));let support_glint_802:f64=($nullish10153=support_opts_783.v_glint,(isNaN($nullish10153)?-(1.0):$nullish10153));
let support_inside_804:((a0:f64,a1:f64)=>bool)=support_fn809;
{let support_py_815:f64=(f64(Math.floor(support_top_798)) - f64(1.0));for(;(support_py_815 < f64(Math.ceil(support_base_778)));support_py_815++){let support_px_817:f64=Math.floor((f64((f64((f64(support_x_777) - f64((f64(support_w_780) / f64(2.0))))) - f64(Math.abs(support_lean_781)))) - f64(2.0)));for(;(support_px_817 <= f64(Math.ceil((f64((f64((f64(support_x_777) + f64((f64(support_w_780) / f64(2.0))))) + f64(Math.abs(support_lean_781)))) + f64(2.0)))));support_px_817++){if(!(support_inside_804(support_px_817,support_py_815))){if(($logical10157=($logical10155=($logical10154=support_inside_804((f64(support_px_817) - f64(1.0)),support_py_815),$logical10154?true:support_inside_804((f64(support_px_817) + f64(1.0)),support_py_815)),$logical10155?true:support_inside_804(support_px_817,(f64(support_py_815) + f64(1.0)))),$logical10157?true:(($logical10156=support_inside_804(support_px_817,(f64(support_py_815) - f64(1.0))),$logical10156?(support_py_815 < f64((f64(support_base_778) - f64(1.0)))):false))))support_p_776.dot(support_px_817,support_py_815,$get10158(support_R_785,0.0),support_a_796);
continue;}
if(truth(support_opts_783.v_white)){support_p_776.dot(support_px_817,support_py_815,WHITE,support_a_796);
continue;}
let support_u_819:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_815) + f64(0.5))))))) / f64(support_h_779));let support_rx_821:f64=(f64(support_ridge0_800) + f64((f64(((f64((f64(support_x_777) + f64(support_lean_781))) - f64(support_ridge0_800)))) * f64(support_u_819))));let support_c_823:f64=(f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_819))));let support_hw_825:f64=(f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_819)))))) + f64(0.35));let support_fx_827:f64=(f64(support_px_817) + f64(0.5));
let support_col_829:f64=((support_u_819 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_827) - f64(support_rx_821))) < f64(0.55))?support_C_789(1.0):((support_fx_827 < f64(support_rx_821))?((((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))) < f64(1.0))?support_C_789(1.0):(((f64(((f64(support_fx_827) - f64(((f64(support_c_823) - f64(support_hw_825))))))) / f64(Math.max(1.0,(f64(support_rx_821) - f64(((f64(support_c_823) - f64(support_hw_825)))))))) > f64(0.55))?support_C_789(2.0):support_C_789(3.0)))):(((f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_fx_827)) < f64(1.2))?support_C_789(Math.min((f64(support_n_787) - f64(2.0)),6.0)):(((f64(((f64(support_fx_827) - f64(support_rx_821)))) / f64(Math.max(1.0,(f64((f64(support_c_823) + f64(support_hw_825))) - f64(support_rx_821))))) > f64(0.5))?support_C_789(5.0):support_C_789(4.0))))));
if(($logical10159=(support_glint_802 >= f64(0.0)),$logical10159?(support_fx_827 <= f64((f64(support_rx_821) + f64(0.6)))):false)){let support_g_831:f64=Math.abs((f64(support_u_819) - f64(support_glint_802)));
if((support_g_831 < f64(0.05)))(support_col_829 = WHITE);else if((support_g_831 < f64(0.1)))(support_col_829 = support_C_789(1.0));}
support_p_776.dot(support_px_817,support_py_815,support_col_829,support_a_796);}}}}
function support_fn793(support_i_794:f64=NaN):f64{return $get10160(support_R_785,Math.max(0.0,(f64((f64(support_n_787) - f64(1.0))) - f64(support_i_794))));
return NaN;}
function support_fn809(support_px_810:f64=NaN,support_py_811:f64=NaN):bool{let support_u_813:f64=(f64(((f64(support_base_778) - f64(((f64(support_py_811) + f64(0.5))))))) / f64(support_h_779));
return ($logical10162=($logical10161=(support_u_813 >= f64(0.0)),$logical10161?(support_u_813 <= f64(1.0)):false),$logical10162?(Math.abs((f64((f64(support_px_810) + f64(0.5))) - f64(((f64(support_x_777) + f64((f64(support_lean_781) * f64(support_u_813)))))))) <= f64((f64((f64(((f64(support_w_780) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_813)))))) + f64(0.35)))):false);
return false;}
function shared_shapeOf_833($arg0:MaskActor=changetype<MaskActor>(0)):Record3525|null{shared_A_844=$arg0;let shared_s_846:Record3525|null=(shared_SHAPES_839.has(shared_A_844.mask)?shared_SHAPES_839.get(shared_A_844.mask):null);
if(($logical10164=($logical10163=shared_s_846,(changetype<usize>($logical10163)!=0)?(shared_s_846!.v_x == shared_A_844.x):false),$logical10164?(shared_s_846!.v_y == shared_A_844.y):false))return shared_s_846;
shared_m_848=shared_A_844.mask;shared_inside_850=shared_fn855;
let shared_edge_859:Array<Array<f64>>=[];let shared_out_861:Array<Array<f64>>=[];
{let shared_j_863:f64=-(1.0);for(;(shared_j_863 <= f64(shared_m_848.h));shared_j_863++){let shared_i_865:f64=-(1.0);for(;(shared_i_865 <= f64(shared_m_848.w));shared_i_865++){let shared_nb_867:f64=(f64((f64((f64(f64(shared_inside_850((f64(shared_i_865) - f64(1.0)),shared_j_863))) + f64(f64(shared_inside_850((f64(shared_i_865) + f64(1.0)),shared_j_863))))) + f64(f64(shared_inside_850(shared_i_865,(f64(shared_j_863) - f64(1.0))))))) + f64(f64(shared_inside_850(shared_i_865,(f64(shared_j_863) + f64(1.0))))));
if(shared_inside_850(shared_i_865,shared_j_863)){if((shared_nb_867 < f64(4.0)))shared_edge_859.push([(f64(shared_A_844.x) + f64(shared_i_865)),(f64(shared_A_844.y) + f64(shared_j_863))]);}else if(truth(shared_nb_867))shared_out_861.push([(f64(shared_A_844.x) + f64(shared_i_865)),(f64(shared_A_844.y) + f64(shared_j_863))]);}}}
(shared_s_846 = $object10167(shared_A_844.x,shared_A_844.y,shared_edge_859,shared_out_861,shared_A_844.y,(f64(shared_A_844.y) + f64(shared_m_848.h)),shared_fn872));
shared_SHAPES_839.set(shared_A_844.mask,shared_s_846);
return shared_s_846;
return null;}
function shared_fn855(shared_i_856:f64=NaN,shared_j_857:f64=NaN):bool{return ($logical10173=($logical10171=($logical10170=($logical10169=(shared_i_856 >= f64(0.0)),$logical10169?(shared_j_857 >= f64(0.0)):false),$logical10170?(shared_i_856 < f64(shared_m_848.w)):false),$logical10171?(shared_j_857 < f64(shared_m_848.h)):false),$logical10173?($get10172(shared_m_848.data,(f64((f64(shared_j_857) * f64(shared_m_848.w))) + f64(shared_i_856))) > f64(0.0)):false);
return false;}
function shared_fn872(shared_x_873:f64=NaN,shared_y_874:f64=NaN):bool{return shared_inside_850((f64(Math.floor(shared_x_873)) - f64(shared_A_844.x)),(f64(Math.floor(shared_y_874)) - f64(shared_A_844.y)));
return false;}
function shared_recolor_N_835(shared_p_881:Writer=changetype<Writer>(0),shared_A_882:MaskActor=changetype<MaskActor>(0),shared_fn_883:((a0:f64,a1:f64,a2:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64)=>f64)>(0),shared_a_884:f64=1.0):void{let shared_m_886:MaskBits=shared_A_882.mask;let shared_P_888:Uint32Array=shared_A_882.pixels;let shared_fa_890:bool=false;
if(!((shared_P_888!=null)))return;
{let shared_j_892:f64=0.0;for(;(shared_j_892 < f64(shared_m_886.h));shared_j_892++){let shared_i_894:f64=0.0;for(;(shared_i_894 < f64(shared_m_886.w));shared_i_894++){let shared_c_896:f64=$get10174(shared_P_888,(f64((f64(shared_j_892) * f64(shared_m_886.w))) + f64(shared_i_894)));
if(!(truth(shared_c_896)))continue;
let shared_x_898:f64=(f64(shared_A_882.x) + f64(shared_i_894));let shared_y_900:f64=(f64(shared_A_882.y) + f64(shared_j_892));let shared_n_902:f64=shared_fn_883(shared_c_896,shared_x_898,shared_y_900);
if(truth(shared_n_902))shared_p_881.dot(shared_x_898,shared_y_900,shared_n_902,shared_a_884);}}}}
function shared_fn910(shared_R_911:Array<f64>=changetype<Array<f64>>(0),shared_c_912:f64=NaN,shared_lift_913:f64=0.0):f64{return $get10175(shared_R_911,clamp(Math.floor((f64(((f64((f64(luma(shared_c_912)) * f64(1.1))) + f64(shared_lift_913)))) * f64(shared_R_911.length))),0.0,(f64(shared_R_911.length) - f64(1.0))));
return NaN;}
function shared_fn919(shared_g_920:f64=NaN):bool{return (sin(shared_g_920) < f64(0.0));
return false;}
function shared_fn926(shared_g_927:f64=NaN):bool{return (sin(shared_g_927) >= f64(0.0));
return false;}
function shared_feather_837($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,shared_ang_944:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,shared_R_947:Array<f64>=changetype<Array<f64>>(0),$arg7:f64=1.0,$arg8:f64=1.0,shared_hot_950:f64=0.0,$arg10:f64=0.02):void{shared_p_941=$arg0;shared_x_942=$arg1;shared_y_943=$arg2;shared_len_945=$arg4;shared_wid_946=$arg5;shared_a_948=$arg7;shared_side_949=$arg8;shared_quill_951=$arg10;if(($logical10176=(shared_len_945 < f64(1.5)),$logical10176?true:(shared_a_948 <= f64(0.02))))return;
let shared_n_953:f64=shared_R_947.length;shared_ca_955=cos(shared_ang_944);shared_sa_957=sin(shared_ang_944);let shared_x1_959:f64=(f64(shared_x_942) + f64((f64(shared_ca_955) * f64(shared_len_945))));let shared_y1_961:f64=(f64(shared_y_943) + f64((f64(shared_sa_957) * f64(shared_len_945))));let shared_pad_963:f64=(f64(shared_wid_946) + f64(1.2));let shared_h_965:bool=(shared_hot_950 > f64(0.5));
shared_edge_967=(shared_h_965?$get10177(shared_R_947,(f64(shared_n_953) - f64(3.0))):$get10178(shared_R_947,(f64(shared_n_953) - f64(5.0))));shared_lead_969=(shared_h_965?WHITE:$get10179(shared_R_947,(f64(shared_n_953) - f64(2.0))));shared_B_971=(shared_h_965?[WHITE,WHITE,$get10180(shared_R_947,(f64(shared_n_953) - f64(2.0)))]:[$get10181(shared_R_947,(f64(shared_n_953) - f64(2.0))),$get10182(shared_R_947,(f64(shared_n_953) - f64(3.0))),$get10183(shared_R_947,(f64(shared_n_953) - f64(4.0)))]);
shared_p_941.each((f64(Math.min(shared_x_942,shared_x1_959)) - f64(shared_pad_963)),(f64(Math.min(shared_y_943,shared_y1_961)) - f64(shared_pad_963)),(f64(Math.max(shared_x_942,shared_x1_959)) + f64(shared_pad_963)),(f64(Math.max(shared_y_943,shared_y1_961)) + f64(shared_pad_963)),shared_fn978);}
function shared_fn978(shared_px_979:f64=NaN,shared_py_980:f64=NaN,shared_sx_981:f64=NaN,shared_sy_982:f64=NaN):void{let shared_dx_984:f64=(f64(shared_px_979) - f64(shared_x_942));let shared_dy_986:f64=(f64(shared_py_980) - f64(shared_y_943));let shared_u_988:f64=(f64(((f64((f64(shared_dx_984) * f64(shared_ca_955))) + f64((f64(shared_dy_986) * f64(shared_sa_957)))))) / f64(shared_len_945));
if(($logical10184=(shared_u_988 < f64(0.0)),$logical10184?true:(shared_u_988 > f64(1.05))))return;
let shared_v_990:f64=(f64(((f64((f64(-(shared_dx_984)) * f64(shared_sa_957))) + f64((f64(shared_dy_986) * f64(shared_ca_955)))))) * f64(shared_side_949));let shared_av_992:f64=Math.abs(shared_v_990);
let shared_w_994:f64=(f64((f64(shared_wid_946) * f64(Math.sqrt(clamp((f64(((f64(shared_u_988) - f64(shared_quill_951)))) / f64(0.22))))))) * f64(Math.sqrt(Math.max(0.0,(f64(1.0) - f64(pow(Math.max(0.0,(f64(((f64(shared_u_988) - f64(0.55)))) / f64(0.47))),2.0)))))));
let shared_lim_996:f64=((shared_v_990 < f64(0.0))?(f64(shared_w_994) * f64(0.42)):shared_w_994);let shared_fade_998:f64=((shared_u_988 < f64(0.72))?1.0:(f64(1.0) - f64((f64(((f64(shared_u_988) - f64(0.72)))) * f64(1.6)))));
if(($logical10185=(shared_av_992 < f64(0.5)),$logical10185?(shared_u_988 < f64(0.9)):false))return shared_p_941.put(shared_sx_981,shared_sy_982,((shared_u_988 < f64(0.5))?WHITE:$get10186(shared_B_971,0.0)),shared_a_948);
if(($logical10187=(shared_av_992 > f64((f64(shared_lim_996) + f64(0.05)))),$logical10187?true:(shared_w_994 < f64(0.5))))return;
if(((f64(shared_lim_996) - f64(shared_av_992)) < f64(1.0)))return ((shared_v_990 > f64(0.0))?shared_p_941.put(shared_sx_981,shared_sy_982,((shared_u_988 > f64(0.85))?$get10188(shared_B_971,2.0):shared_edge_967),(f64(shared_a_948) * f64(shared_fade_998))):shared_p_941.put(shared_sx_981,shared_sy_982,shared_lead_969,shared_a_948));
if((shared_u_988 < f64(0.72)))return shared_p_941.put(shared_sx_981,shared_sy_982,((shared_u_988 < f64(0.38))?$get10189(shared_B_971,0.0):$get10190(shared_B_971,1.0)),shared_a_948);
shared_p_941.blendPx(shared_sx_981,shared_sy_982,$get10191(shared_B_971,2.0),(f64(shared_a_948) * f64(shared_fade_998)));}
function scene_along_1061(scene_pts_1115:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),scene_s_1116:f64=NaN):Array<f64>|null{let scene_L_1118:f64=0.0;
let scene_seglen_1120:Array<f64>=[];
{let scene_i_1122:f64=1.0;for(;(scene_i_1122 < f64(scene_pts_1115.length));scene_i_1122++)(scene_L_1118 += (scene_seglen_1120[i32((f64(scene_i_1122) - f64(1.0)))] = hypot((f64($get10192($get10193(scene_pts_1115,scene_i_1122),0.0)) - f64($get10194($get10195(scene_pts_1115,(f64(scene_i_1122) - f64(1.0))),0.0))),(f64($get10196($get10197(scene_pts_1115,scene_i_1122),1.0)) - f64($get10198($get10199(scene_pts_1115,(f64(scene_i_1122) - f64(1.0))),1.0))))));}
let scene_d_1124:f64=(f64(scene_s_1116) * f64(scene_L_1118));
{let scene_i_1126:f64=0.0;for(;(scene_i_1126 < f64(scene_seglen_1120.length));scene_i_1126++){if(($logical10201=(scene_d_1124 <= f64($get10200(scene_seglen_1120,scene_i_1126))),$logical10201?true:(scene_i_1126 == (f64(scene_seglen_1120.length) - f64(1.0))))){let scene_f_1128:f64=(truth($get10202(scene_seglen_1120,scene_i_1126))?clamp((f64(scene_d_1124) / f64($get10203(scene_seglen_1120,scene_i_1126)))):0.0);
return [lerp($get10204($get10205(scene_pts_1115,scene_i_1126),0.0),$get10206($get10207(scene_pts_1115,(f64(scene_i_1126) + f64(1.0))),0.0),scene_f_1128),lerp($get10208($get10209(scene_pts_1115,scene_i_1126),1.0),$get10210($get10211(scene_pts_1115,(f64(scene_i_1126) + f64(1.0))),1.0),scene_f_1128)];}
(scene_d_1124 -= $get10212(scene_seglen_1120,scene_i_1126));}}
return $get10213(scene_pts_1115,(f64(scene_pts_1115.length) - f64(1.0)));
return null;}
function scene_beat_1063(scene_t_1133:f64=NaN):f64{if((scene_t_1133 < f64(scene_B0_1081)))return 0.0;
if((scene_t_1133 < f64(scene_B1_1083)))return (f64(-(0.34)) * f64(ease_inOutSine(numbers_seg_394(scene_t_1133,scene_B0_1081,scene_B1_1083))));
if((scene_t_1133 < f64(scene_B2_1085)))return lerp(-(0.34),0.66,ease_inQuad(numbers_seg_394(scene_t_1133,scene_B1_1083,scene_B2_1085)));
return (f64(0.66) * f64(((f64(1.0) - f64(ease_outBack(numbers_seg_394(scene_t_1133,scene_B2_1085,scene_B3_1087),1.3))))));
return NaN;}
function scene_create_1065($arg0:Record1701=changetype<Record1701>(0)):Record7502{scene_o_1138=$arg0;scene_C_1140=fit(scene_o_1138.v_palette,8.0);scene_AS_1142=fit(scene_o_1138.v_ash,6.0);scene_A_1144=scene_o_1138.v_actor;scene_S_1146=shared_shapeOf_833(scene_A_1144);scene_R_1148=new Rng(scene_o_1138.v_seed);
scene_WING_1150=[$get10214(scene_C_1140,2.0),$get10215(scene_C_1140,3.0),$get10216(scene_C_1140,4.0),$get10217(scene_C_1140,5.0),$get10218(scene_C_1140,6.0),WHITE];
scene_ps_1152=new Particles(scene_R_1148,scene_fn1155,[WHITE,$get10224(scene_C_1140,6.0),$get10225(scene_C_1140,5.0),$get10226(scene_C_1140,3.0)],$get10227(scene_C_1140,4.0));
scene_lights_1157=new Lights();scene_loose_1159=new shared_Class1000(scene_R_1148,0.0);
scene_rows_1161=new Map<f64,Array<f64>|null>();
{const $items10228=scene_S_1146!.v_edge;for(let $i10229:i32=0;$i10229<$items10228.length;$i10229++){const $bind10230:Array<f64>=$items10228[$i10229];let scene_x_1164:f64=$bind10230[0];let scene_y_1166:f64=$bind10230[1];(($nullish10233=(scene_rows_1161.has(scene_y_1166)?scene_rows_1161.get(scene_y_1166):null),($nullish10233==null?(scene_rows_1161.set(scene_y_1166,[]).has(scene_y_1166)?scene_rows_1161.set(scene_y_1166,[]).get(scene_y_1166):null):$nullish10233)))!.push(scene_x_1164);}}
scene_rays_1168=$from10237(6.0,scene_fn1173);
scene_cores_1177=stableSort<Record5294>((($spread10239(scene_rays_1168))!),scene_fn1182).slice(i32(0.0),i32(2.0));
scene_motes_1186=$from10242(34.0,scene_fn1189);
scene_reach_1191=$array10243((scene_QUILLS_1107)!,scene_fn1195);scene_far_1205=$variadic10244(scene_reach_1191);
scene_quills_1207=$array10245((scene_QUILLS_1107)!,scene_fn1212);
scene_profile_1230=new Float32Array(i32(121.0));
scene_t_1232=0.0;scene_poured_1234=false;scene_flashed_1236=false;scene_formed_1238=false;scene_beaten_1240=false;
scene_climbY_1242=scene_fn1246;
scene_shaftK_1249=scene_fn1253;
scene_shaftW_1256=scene_fn1260;
scene_halfW_1263=scene_fn1268;
scene_wing_1272
scene_drawWing_1330
scene_shaft_1392
scene_pool_1453
scene_halo_1473
scene_body_1509
return $object10246(scene_fn1551,scene_fn1678,scene_fn1684);
return changetype<Record7502>(0);}
function scene_fn1155($arg0:f64=NaN):f64{return 0.0;
return NaN;}
function scene_fn1173(scene___1174:f64=NaN,scene_i_1175:f64=NaN):Record5294{return ($object10247((f64((f64(-(0.75)) + f64((f64(scene_i_1175) * f64(0.3))))) + f64(scene_R_1148.range(-(0.08),0.08))),scene_R_1148.range(0.1,0.2),scene_R_1148.range(0.55,1.0),scene_R_1148.range(1.5,3.5),scene_R_1148.range(0.0,TAU)));
return changetype<Record5294>(0);}
function scene_fn1182(scene_a_1183:Record5294=changetype<Record5294>(0),scene_b_1184:Record5294=changetype<Record5294>(0)):f64{return (f64(scene_b_1184.v_b) - f64(scene_a_1183.v_b));
return NaN;}
function scene_fn1189():Record5363{return ($object10248(scene_R_1148.range(-(1.0),1.0),scene_R_1148.range(0.0,1.0),scene_R_1148.range(4.0,11.0),scene_R_1148.range(0.6,2.4),scene_R_1148.range(0.0,TAU),scene_R_1148.range(0.6,1.4)));
return changetype<Record5363>(0);}
function scene_fn1195($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):f64{const $bind10249:Array<f64>=$arg0;let scene_s_1197:f64=$bind10249[0];let scene_ang_1199:f64=$bind10249[1];let scene_len_1201:f64=$bind10249[2];let scene_b_1203:Array<f64>|null=scene_along_1061(scene_ARM_OPEN_1103,scene_s_1197);
return hypot((f64($get10250(scene_b_1203,0.0)) + f64((f64(cos(scene_ang_1199)) * f64(scene_len_1201)))),(f64($get10251(scene_b_1203,1.0)) + f64((f64(sin(scene_ang_1199)) * f64(scene_len_1201)))));
return NaN;}
function scene_fn1212($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Record5475{const $bind10252:Array<f64>=$arg0;let scene_s_1214:f64=$bind10252[0];let scene_ang_1216:f64=$bind10252[1];let scene_len_1218:f64=$bind10252[2];let scene_wid_1220:f64=$bind10252[3];let scene_kind_1222:f64=$bind10252[4];scene_i_1223=$arg1;let scene_off_1225:(()=>f64)=scene_fn1228;
return $object10253(scene_s_1214,scene_ang_1216,scene_len_1218,scene_wid_1220,scene_kind_1222,(f64(1.45) + f64((f64(((f64(scene_i_1223) % f64(6.0)))) * f64(0.04)))),((scene_kind_1222 == 0.0)?(f64(0.06) + f64((f64(((f64(scene_s_1214) - f64(0.8)))) * f64(0.45)))):((scene_kind_1222 == 1.0)?(f64(scene_s_1214) * f64(0.06)):(f64(0.03) + f64((f64(scene_s_1214) * f64(0.05)))))),[scene_off_1225(),scene_off_1225()],[false,false]);
return changetype<Record5475>(0);}
function scene_fn1228():f64{return (f64((f64(scene_SC_1089) + f64((f64(((f64(1.0) - f64((f64($get10254(scene_reach_1191,scene_i_1223)) / f64(scene_far_1205)))))) * f64(0.2))))) + f64(scene_R_1148.range(0.0,0.04)));
return NaN;}
function scene_fn1246(scene_tt_1247:f64=NaN):f64{return lerp(1.0,(f64(scene_S_1146!.v_top) - f64(2.0)),ease_inOutSine(numbers_seg_394(scene_tt_1247,scene_CL0_1071,scene_CL1_1073)));
return NaN;}
function scene_fn1253(scene_tt_1254:f64=NaN):f64{return (f64(smooth(0.0,0.12,scene_tt_1254)) * f64(((f64(1.0) - f64(smooth(3.0,3.75,scene_tt_1254))))));
return NaN;}
function scene_fn1260(scene_tt_1261:f64=NaN):f64{return (f64(lerp(0.4,1.0,ease_outCubic(numbers_seg_394(scene_tt_1261,0.0,0.6)))) * f64(lerp(1.0,0.12,ease_inCubic(numbers_seg_394(scene_tt_1261,2.9,3.6)))));
return NaN;}
function scene_fn1268(scene_y_1269:f64=NaN,scene_tt_1270:f64=NaN):f64{return (f64(lerp(8.0,25.0,(f64(((f64(scene_y_1269) - f64(scene_TOP_1067)))) / f64(-(scene_TOP_1067))))) * f64(scene_shaftW_1256(scene_tt_1270)));
return NaN;}
function scene_wing_1272($arg0:f64=NaN,$arg1:f64=NaN):Record5887{scene_tt_1278=$arg0;scene_side_1279=$arg1;scene_oa_1281=ease_outBack(numbers_seg_394(scene_tt_1278,scene_W0_1075,(f64(scene_W0_1075) + f64(0.4))),1.6);scene_rot_1283=scene_beat_1063(scene_tt_1278);scene_om_1285=(f64(((f64(scene_beat_1063(scene_tt_1278)) - f64(scene_beat_1063((f64(scene_tt_1278) - f64(0.03))))))) / f64(0.03));
scene_arm_1287=$array10255((scene_ARM_FOLD_1105)!,scene_fn1292);
scene_cr_1296=cos(scene_rot_1283);scene_sr_1298=sin(scene_rot_1283);scene_place_1300=scene_fn1304;
scene_a0_1310=smooth(scene_W0_1075,(f64(scene_W0_1075) + f64(0.1)),scene_tt_1278);scene_out_1312=[];
$array10256((scene_quills_1207)!,scene_fn1317);
return $object10257(scene_out_1312,$array10258((scene_arm_1287)!,scene_place_1300));
return changetype<Record5887>(0);}
function scene_fn1292(scene_f_1293:Array<f64>=changetype<Array<f64>>(0),scene_i_1294:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{return [lerp($get10259(scene_f_1293,0.0),$get10260($get10261(scene_ARM_OPEN_1103,scene_i_1294),0.0),scene_oa_1281),lerp($get10262(scene_f_1293,1.0),$get10263($get10264(scene_ARM_OPEN_1103,scene_i_1294),1.0),scene_oa_1281)];
return null;}
function scene_fn1304($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):Array<f64>|null{const $bind10265:Array<f64>|null=$arg0;let scene_x_1306:f64=$bind10265![0];let scene_y_1308:f64=$bind10265![1];return [(f64(scene_side_1279) * f64(((f64((f64($get10266(scene_SHOULDER_1101,0.0)) + f64((f64(scene_x_1306) * f64(scene_cr_1296))))) - f64((f64(scene_y_1308) * f64(scene_sr_1298))))))),(f64((f64($get10267(scene_SHOULDER_1101,1.0)) + f64((f64(scene_x_1306) * f64(scene_sr_1298))))) + f64((f64(scene_y_1308) * f64(scene_cr_1296))))];
return null;}
function scene_fn1317(scene_q_1318:Record5475=changetype<Record5475>(0),scene_i_1319:f64=NaN,$arg2:Array<Record5475>=changetype<Array<Record5475>>(0)):void{if((scene_tt_1278 >= f64((f64($get10268(scene_q_1318.v_off,((scene_side_1279 > f64(0.0))?0.0:1.0))) + f64(0.05)))))return;
let scene_of_1321:f64=ease_outBack(numbers_seg_394(scene_tt_1278,(f64(scene_W0_1075) + f64(scene_q_1318.v_open)),(f64((f64(scene_W0_1075) + f64(scene_q_1318.v_open))) + f64(0.42))),2.0);const $bind10269:Array<f64>|null=scene_place_1300(scene_along_1061(scene_arm_1287,scene_q_1318.v_s),NaN,changetype<Array<Array<f64>|null>>(0));let scene_bx_1324:f64=$bind10269![0];let scene_by_1326:f64=$bind10269![1];
let scene_ang_1328:f64=(f64((f64(lerp(scene_q_1318.v_fold,scene_q_1318.v_ang,scene_of_1321)) + f64(scene_rot_1283))) - f64(clamp((f64((f64(scene_om_1285) * f64(0.045))) * f64($get10270(scene_FLEX_1109,scene_q_1318.v_kind))),-(0.5),0.5)));
scene_out_1312.push($object10271(scene_i_1319,scene_q_1318,scene_bx_1324,scene_by_1326,((scene_side_1279 > f64(0.0))?scene_ang_1328:(f64(Math.PI) - f64(scene_ang_1328))),(f64(scene_q_1318.v_len) * f64(lerp(0.3,1.0,scene_of_1321))),scene_q_1318.v_wid,scene_a0_1310,(($logical10273=(scene_tt_1278 < f64((f64((f64(scene_W0_1075) + f64(scene_q_1318.v_open))) + f64(0.07)))),$logical10273?true:(scene_tt_1278 >= f64($get10272(scene_q_1318.v_off,((scene_side_1279 > f64(0.0))?0.0:1.0)))))?1.0:0.0)));}
function scene_drawWing_1330(scene_p_1335:Writer=changetype<Writer>(0),scene_side_1336:f64=NaN):void{const $bind10275:Record5887=scene_wing_1272(scene_t_1232,scene_side_1336);let scene_out_1339:Array<Record5828|null>=$bind10275.v_out;let scene_arm_1341:Array<Array<f64>|null>=$bind10275.v_arm;
if(!(truth(scene_out_1339.length)))return;
let scene_order_1343:Array<Record5828|null>=stableSort<Record5828|null>((($spread10277(scene_out_1339))!),scene_fn1348);
{const $items10278=scene_order_1343;for(let $i10279:i32=0;$i10279<$items10278.length;$i10279++){let scene_f_1352:Record5828|null=$items10278[$i10279];if((scene_f_1352!.v_q.v_kind != 2.0))shared_feather_837(scene_p_1335,scene_f_1352!.v_x,scene_f_1352!.v_y,scene_f_1352!.v_ang,scene_f_1352!.v_len,scene_f_1352!.v_wid,scene_WING_1150,scene_f_1352!.v_a,scene_side_1336,scene_f_1352!.v_hot);}}
{const $items10280=scene_order_1343;for(let $i10281:i32=0;$i10281<$items10280.length;$i10281++){let scene_f_1354:Record5828|null=$items10280[$i10281];if((scene_f_1354!.v_q.v_kind == 2.0))shared_feather_837(scene_p_1335,scene_f_1354!.v_x,scene_f_1354!.v_y,scene_f_1354!.v_ang,scene_f_1354!.v_len,scene_f_1354!.v_wid,scene_WING_1150,scene_f_1354!.v_a,scene_side_1336,scene_f_1354!.v_hot);}}
let scene_k_1356:f64=(f64(scene_out_1339.length) / f64(scene_quills_1207.length));
if((scene_k_1356 > f64(0.5))){scene_p_1335.polyline(changetype<Array<Array<f64>>>($array10282((scene_arm_1341)!,scene_fn1360)),$get10283(scene_C_1140,5.0),$get10284(scene_out_1339,0.0)!.v_a);
scene_p_1335.polyline(changetype<Array<Array<f64>>>(scene_arm_1341),WHITE,$get10285(scene_out_1339,0.0)!.v_a);}
scene_p_1335.glow((f64(scene_side_1336) * f64(28.0)),-(36.0),38.0,$get10286(scene_C_1140,4.0),(f64((f64(0.26) * f64($get10287(scene_out_1339,0.0)!.v_a))) * f64(scene_k_1356)));
let scene_g_1366:f64=(f64(((f64(((f64((f64(scene_t_1232) - f64(scene_W0_1075))) - f64(0.45)))) * f64(1.3)))) % f64(1.0));
if(($logical10289=($logical10288=(scene_k_1356 > f64(0.9)),$logical10288?(scene_t_1232 > f64((f64(scene_W0_1075) + f64(0.45)))):false),$logical10289?(scene_g_1366 < f64(0.8)):false)){const $bind10290:Array<f64>|null=scene_along_1061(scene_arm_1341,(f64(scene_g_1366) / f64(0.8)));let scene_gx_1369:f64=$bind10290![0];let scene_gy_1371:f64=$bind10290![1];
sparkle(scene_p_1335,scene_gx_1369,scene_gy_1371,(f64(2.0) + f64((f64(sin((f64(((f64(scene_g_1366) / f64(0.8)))) * f64(Math.PI)))) * f64(2.0)))),WHITE,$get10291(scene_C_1140,6.0),0.4);}
scene_p_1335.glowLine($get10292($get10293(scene_arm_1341,0.0),0.0),$get10294($get10295(scene_arm_1341,0.0),1.0),$get10296($get10297(scene_arm_1341,3.0),0.0),$get10298($get10299(scene_arm_1341,3.0),1.0),7.0,$get10300(scene_C_1140,5.0),(f64((f64(0.25) * f64($get10301(scene_out_1339,0.0)!.v_a))) * f64(scene_k_1356)));
if(($logical10302=(scene_t_1232 > f64((f64(scene_B1_1083) + f64(0.03)))),$logical10302?(scene_t_1232 < f64((f64(scene_B2_1085) + f64(0.14)))):false)){const $items10303=[6.0,8.0,10.0];for(let $i10304:i32=0;$i10304<$items10303.length;$i10304++){scene_i_1373=$items10303[$i10304];{let scene_pts_1375:Array<Array<f64>|null>=[];
{let scene_j_1377:f64=0.0;for(;(scene_j_1377 < f64(10.0));scene_j_1377++){let scene_tt_1379:f64=Math.max((f64(scene_B1_1083) + f64(0.01)),(f64(scene_t_1232) - f64((f64(scene_j_1377) * f64(0.012)))));let scene_w_1381:Record5828|null=$array10305((scene_wing_1272(scene_tt_1379,scene_side_1336).v_out)!,scene_fn1385);
if((scene_w_1381!=null))scene_pts_1375.push([(f64(scene_w_1381!.v_x) + f64((f64(cos(scene_w_1381!.v_ang)) * f64(((f64(scene_w_1381!.v_len) - f64(1.0))))))),(f64(scene_w_1381!.v_y) + f64((f64(sin(scene_w_1381!.v_ang)) * f64(((f64(scene_w_1381!.v_len) - f64(1.0)))))))]);}}
let scene_fade_1388:f64=(f64(1.0) - f64(smooth(scene_B2_1085,(f64(scene_B2_1085) + f64(0.14)),scene_t_1232)));
{let scene_j_1390:f64=1.0;for(;(scene_j_1390 < f64(scene_pts_1375.length));scene_j_1390++)scene_p_1335.line($get10307($get10308(scene_pts_1375,(f64(scene_j_1390) - f64(1.0))),0.0),$get10309($get10310(scene_pts_1375,(f64(scene_j_1390) - f64(1.0))),1.0),$get10311($get10312(scene_pts_1375,scene_j_1390),0.0),$get10313($get10314(scene_pts_1375,scene_j_1390),1.0),((scene_j_1390 < f64(3.0))?WHITE:((scene_j_1390 < f64(6.0))?$get10315(scene_C_1140,6.0):$get10316(scene_C_1140,4.0))),(f64(scene_fade_1388) * f64(((f64(1.1) - f64((f64(scene_j_1390) / f64(10.0))))))));}}}}}
function scene_fn1348(scene_a_1349:Record5828|null=null,scene_b_1350:Record5828|null=null):f64{return (f64(scene_b_1350!.v_q.v_ang) - f64(scene_a_1349!.v_q.v_ang));
return NaN;}
function scene_fn1360($arg0:Array<f64>|null=null,$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):Array<f64>{const $bind10317:Array<f64>|null=$arg0;let scene_x_1362:f64=$bind10317![0];let scene_y_1364:f64=$bind10317![1];return [scene_x_1362,(f64(scene_y_1364) + f64(1.0))];
return changetype<Array<f64>>(0);}
function scene_fn1385(scene_f_1386:Record5828|null=null,$arg1:f64=NaN,$arg2:Array<Record5828|null>=changetype<Array<Record5828|null>>(0)):bool{return (scene_f_1386!.v_i == scene_i_1373);
return false;}
function scene_shaft_1392($arg0:Writer=changetype<Writer>(0)):void{scene_p_1396=$arg0;scene_k_1398=scene_shaftK_1249(scene_t_1232);
if((scene_k_1398 <= f64(0.0)))return;
{let scene_i_1400:f64=0.0;for(;(scene_i_1400 < f64(scene_profile_1230.length));scene_i_1400++){let scene_q_1402:f64=(f64(((f64(scene_i_1400) - f64(60.0)))) / f64(40.0));
let scene_I_1404:f64=0.0;
{const $items10318=scene_rays_1168;for(let $i10319:i32=0;$i10319<$items10318.length;$i10319++){let scene_r_1406:Record5294=$items10318[$i10319];{let scene_d_1408:f64=(f64(((f64(scene_q_1402) - f64(scene_r_1406.v_o)))) / f64(scene_r_1406.v_w));
(scene_I_1404 += (f64((f64(scene_r_1406.v_b) * f64(exp((f64(-(scene_d_1408)) * f64(scene_d_1408)))))) * f64(((f64(0.72) + f64((f64(0.28) * f64(sin((f64((f64(scene_t_1232) * f64(scene_r_1406.v_f))) + f64(scene_r_1406.v_ph)))))))))));}}}
scene_profile_1230[i32(scene_i_1400)]=f32((f64(((f64((f64(scene_I_1404) * f64(0.6))) + f64((f64(0.35) * f64(Math.max(0.0,(f64(1.0) - f64((f64(scene_q_1402) * f64(scene_q_1402))))))))))) * f64(smooth(1.25,0.7,Math.abs(scene_q_1402)))));}}
scene_front_1410=lerp(scene_TOP_1067,1.0,ease_inQuad(numbers_seg_394(scene_t_1232,0.0,scene_POUR_1069)));let scene_w0_1412:f64=(f64(scene_halfW_1263(0.0,scene_t_1232)) * f64(1.3));
scene_p_1396.each((f64(-(scene_w0_1412)) - f64(1.0)),scene_TOP_1067,(f64(scene_w0_1412) + f64(1.0)),Math.min(scene_front_1410,0.5),scene_fn1419);
{const $items10320=scene_cores_1177;for(let $i10321:i32=0;$i10321<$items10320.length;$i10321++){let scene_r_1431:Record5294=$items10320[$i10321];{let scene_sh_1433:f64=(f64(0.75) + f64((f64(0.25) * f64(sin((f64((f64(scene_t_1232) * f64(scene_r_1431.v_f))) + f64(scene_r_1431.v_ph)))))));
{let scene_y_1435:f64=scene_TOP_1067;for(;(scene_y_1435 < f64(Math.min(scene_front_1410,0.0)));scene_y_1435++){let scene_pulse_1437:f64=(f64(0.5) + f64((f64(0.5) * f64(sin((f64((f64((f64(scene_y_1435) * f64(0.13))) - f64((f64(scene_t_1232) * f64(11.0))))) + f64(scene_r_1431.v_ph)))))));
scene_p_1396.dot((f64(scene_r_1431.v_o) * f64(scene_halfW_1263(scene_y_1435,scene_t_1232))),scene_y_1435,((scene_pulse_1437 > f64(0.8))?WHITE:$get10322(scene_C_1140,6.0)),(f64((f64((f64(scene_k_1398) * f64(scene_sh_1433))) * f64(((f64(0.15) + f64((f64(0.55) * f64(scene_pulse_1437)))))))) * f64(smooth(scene_front_1410,(f64(scene_front_1410) - f64(10.0)),scene_y_1435))));}}}}}
if(($logical10323=(scene_t_1232 < f64((f64(scene_POUR_1069) + f64(0.05)))),$logical10323?(scene_front_1410 > f64((f64(scene_TOP_1067) + f64(14.0)))):false)){let scene_fy_1439:f64=Math.min(scene_front_1410,0.0);
scene_p_1396.glow(0.0,scene_fy_1439,14.0,$get10324(scene_C_1140,5.0),(f64(0.7) * f64(scene_k_1398)));
{let scene_dy_1441:f64=-(6.0);for(;(scene_dy_1441 <= f64(0.0));scene_dy_1441++)scene_p_1396.dot(0.0,(f64(scene_fy_1439) + f64(scene_dy_1441)),((scene_dy_1441 > f64(-(3.0)))?WHITE:$get10325(scene_C_1140,6.0)),(f64(1.0) + f64((f64(scene_dy_1441) / f64(7.0)))));}}
{const $items10326=scene_motes_1186;for(let $i10327:i32=0;$i10327<$items10326.length;$i10327++){let scene_m_1443:Record5363=$items10326[$i10327];{let scene_y_1445:f64=(f64(scene_TOP_1067) + f64(((f64(((f64(((f64(((f64((f64(scene_m_1443.v_y) * f64(-(scene_TOP_1067)))) + f64((f64(scene_t_1232) * f64(scene_m_1443.v_v)))))) % f64(-(scene_TOP_1067))))) + f64(-(scene_TOP_1067))))) % f64(-(scene_TOP_1067))))));
if((scene_y_1445 > f64(scene_front_1410)))continue;
let scene_w_1447:f64=scene_halfW_1263(scene_y_1445,scene_t_1232);let scene_x_1449:f64=(f64((f64(scene_m_1443.v_q) * f64(scene_w_1447))) + f64((f64(sin((f64((f64(scene_t_1232) * f64(scene_m_1443.v_f))) + f64(scene_m_1443.v_ph)))) * f64(scene_m_1443.v_amp))));let scene_I_1451:f64=(f64($get10328(scene_profile_1230,(f64(round((f64(((f64(scene_x_1449) / f64(scene_w_1447)))) * f64(40.0)))) + f64(60.0)))) * f64(scene_k_1398));
if((scene_I_1451 < f64(0.25)))continue;
scene_p_1396.dot(scene_x_1449,scene_y_1445,((scene_I_1451 > f64(0.75))?WHITE:((scene_I_1451 > f64(0.5))?$get10329(scene_C_1140,6.0):$get10330(scene_C_1140,5.0))),Math.min(1.0,(f64(scene_I_1451) * f64(1.4))));
scene_p_1396.light(scene_x_1449,scene_y_1445,$get10331(scene_C_1140,5.0),(f64(scene_I_1451) * f64(0.5)));}}}}
function scene_fn1419(scene_x_1420:f64=NaN,scene_y_1421:f64=NaN,scene_sx_1422:f64=NaN,scene_sy_1423:f64=NaN):void{let scene_w_1425:f64=scene_halfW_1263(scene_y_1421,scene_t_1232);let scene_q_1427:f64=(f64(scene_x_1420) / f64(scene_w_1425));
if(($logical10332=(scene_q_1427 < f64(-(1.5))),$logical10332?true:(scene_q_1427 > f64(1.5))))return;
let scene_I_1429:f64=(f64((f64((f64($get10333(scene_profile_1230,(f64(round((f64(scene_q_1427) * f64(40.0)))) + f64(60.0)))) * f64(scene_k_1398))) * f64(((f64(0.75) + f64((f64(0.25) * f64(smooth(scene_TOP_1067,0.0,scene_y_1421))))))))) * f64(smooth(scene_front_1410,(f64(scene_front_1410) - f64(10.0)),scene_y_1421)));
if((scene_I_1429 <= f64(0.01)))return;
scene_p_1396.blendPx(scene_sx_1422,scene_sy_1423,$get10334(scene_C_1140,6.0),(f64(scene_I_1429) * f64(0.24)));
scene_p_1396.add(scene_sx_1422,scene_sy_1423,$get10335(scene_C_1140,4.0),(f64(scene_I_1429) * f64(0.3)));}
function scene_pool_1453(scene_p_1458:Writer=changetype<Writer>(0),scene_back_1459:bool=false):void{let scene_k_1461:f64=(f64(scene_shaftK_1249(scene_t_1232)) * f64(smooth((f64(scene_POUR_1069) - f64(0.05)),(f64(scene_POUR_1069) + f64(0.1)),scene_t_1232)));let scene_w_1463:f64=(f64(scene_halfW_1263(0.0,scene_t_1232)) * f64(1.25));
if((scene_k_1461 <= f64(0.0)))return;
if(scene_back_1459){scene_p_1458.glow(0.0,-(2.0),(f64(scene_w_1463) * f64(1.6)),$get10336(scene_C_1140,4.0),(f64(0.3) * f64(scene_k_1461)));
return;}
{let scene_y_1465:f64=0.0;for(;(scene_y_1465 <= f64(3.0));scene_y_1465++){let scene_x_1467:f64=Math.floor(-(scene_w_1463));for(;(scene_x_1467 <= f64(scene_w_1463));scene_x_1467++){let scene_u_1469:f64=hypot((f64(scene_x_1467) / f64(scene_w_1463)),(f64(scene_y_1465) / f64(4.0)));
if((scene_u_1469 >= f64(1.0)))continue;
let scene_a_1471:f64=(f64(scene_k_1461) * f64((((scene_y_1465 == 0.0)?(f64(Math.sqrt((f64(1.0) - f64(scene_u_1469)))) * f64(1.2)):(f64(((f64(1.0) - f64(scene_u_1469)))) * f64(0.9))))));
scene_p_1458.dot(scene_x_1467,scene_y_1465,((scene_u_1469 < f64(0.3))?((truth(scene_y_1465)?$get10337(scene_C_1140,5.0):WHITE)):((scene_u_1469 < f64(0.6))?$get10338(scene_C_1140,5.0):((scene_u_1469 < f64(0.85))?$get10339(scene_C_1140,4.0):$get10340(scene_C_1140,3.0)))),scene_a_1471);}}}}
function scene_halo_1473(scene_p_1477:Writer=changetype<Writer>(0)):void{let scene_form_1479:f64=ease_outCubic(numbers_seg_394(scene_t_1232,scene_H0_1077,scene_H1_1079));let scene_k_1481:f64=(f64(1.0) - f64(smooth(3.35,3.9,scene_t_1232)));
if(($logical10341=(scene_form_1479 <= f64(0.0)),$logical10341?true:(scene_k_1481 <= f64(0.0))))return;
let scene_white_1483:bool=($logical10342=(scene_t_1232 >= f64(scene_H1_1079)),$logical10342?(scene_t_1232 < f64((f64(scene_H1_1079) + f64(0.06)))):false);let scene_gl_1485:f64=(f64((f64(((f64(scene_t_1232) - f64(scene_H1_1079)))) * f64(4.2))) + f64((f64(Math.PI) / f64(2.0))));let scene_n_1487:f64=96.0;
{let scene_j_1489:f64=0.0;for(;(scene_j_1489 < f64(scene_n_1487));scene_j_1489++){let scene_g_1491:f64=(f64(((f64(scene_j_1489) / f64(scene_n_1487)))) * f64(TAU));let scene_fromFront_1493:f64=Math.abs((f64((f64(((f64((f64(((f64((f64(scene_g_1491) - f64((f64(Math.PI) / f64(2.0))))) + f64(Math.PI)))) % f64(TAU))) + f64(TAU)))) % f64(TAU))) - f64(Math.PI)));
if((scene_fromFront_1493 > f64((f64((f64(scene_form_1479) * f64(Math.PI))) + f64(0.02)))))continue;
let scene_x_1495:f64=(f64(scene_HX_1093) + f64((f64((f64(cos(scene_g_1491)) * f64(scene_HRX_1097))) * f64(((f64(0.9) + f64((f64(0.1) * f64(scene_form_1479)))))))));let scene_y_1497:f64=(f64(scene_HY_1095) + f64((f64(sin(scene_g_1491)) * f64(scene_HRY_1099))));let scene_near_1499:bool=(sin(scene_g_1491) >= f64(0.0));
let scene_dg_1501:f64=Math.abs((f64((f64(((f64((f64(((f64((f64(scene_g_1491) - f64(scene_gl_1485))) + f64(Math.PI)))) % f64(TAU))) + f64(TAU)))) % f64(TAU))) - f64(Math.PI)));let scene_hot_1503:bool=($logical10344=($logical10343=scene_white_1483,$logical10343?true:(scene_dg_1501 < f64(0.22))),$logical10344?true:(scene_fromFront_1493 > f64((f64((f64(scene_form_1479) * f64(Math.PI))) - f64(0.3)))));
if(scene_near_1499){scene_p_1477.dot(scene_x_1495,scene_y_1497,(scene_hot_1503?WHITE:$get10345(scene_C_1140,6.0)),scene_k_1481);
scene_p_1477.dot(scene_x_1495,(f64(scene_y_1497) + f64(1.0)),(scene_hot_1503?$get10346(scene_C_1140,6.0):$get10347(scene_C_1140,4.0)),scene_k_1481);}else scene_p_1477.dot(scene_x_1495,scene_y_1497,(scene_hot_1503?$get10348(scene_C_1140,6.0):$get10349(scene_C_1140,5.0)),(f64(scene_k_1481) * f64(0.9)));}}
scene_p_1477.glow(scene_HX_1093,scene_HY_1095,20.0,$get10350(scene_C_1140,4.0),(f64((f64(0.4) * f64(scene_k_1481))) * f64(scene_form_1479)));
scene_p_1477.glow(scene_HX_1093,(f64(scene_HY_1095) + f64(1.0)),9.0,WHITE,(f64((f64(0.2) * f64(scene_k_1481))) * f64(scene_form_1479)));
let scene_gx_1505:f64=(f64(scene_HX_1093) + f64((f64(cos(scene_gl_1485)) * f64(scene_HRX_1097))));let scene_gy_1507:f64=(f64(scene_HY_1095) + f64((f64(sin(scene_gl_1485)) * f64(scene_HRY_1099))));
if(($logical10351=(scene_t_1232 > f64(scene_H1_1079)),$logical10351?(sin(scene_gl_1485) > f64(0.2)):false))sparkle(scene_p_1477,scene_gx_1505,(f64(scene_gy_1507) + f64(0.5)),(f64(2.0) + f64((f64(2.0) * f64(sin(scene_gl_1485))))),$get10352(scene_C_1140,6.0),$get10353(scene_C_1140,4.0),(f64(0.35) * f64(scene_k_1481)));
if(($logical10354=(scene_t_1232 >= f64(scene_H1_1079)),$logical10354?(scene_t_1232 < f64((f64(scene_H1_1079) + f64(0.3)))):false))sparkle(scene_p_1477,scene_HX_1093,(f64((f64(scene_HY_1095) + f64(scene_HRY_1099))) + f64(0.5)),(f64(7.0) * f64(((f64(1.0) - f64((f64(((f64(scene_t_1232) - f64(scene_H1_1079)))) / f64(0.3))))))),WHITE,$get10355(scene_C_1140,5.0),0.6);}
function scene_body_1509(scene_p_1513:Writer=changetype<Writer>(0)):void{if((scene_t_1232 >= f64((f64(scene_CL1_1073) + f64(0.6)))))return;
scene_Ly_1515=scene_climbY_1242(scene_t_1232);
if((scene_t_1232 < f64(scene_CL1_1073))){shared_recolor_N_835(scene_p_1513,scene_A_1144,scene_fn1521);
{const $items10356=scene_S_1146!.v_out;for(let $i10357:i32=0;$i10357<$items10356.length;$i10357++){const $bind10358:Array<f64>=$items10356[$i10357];let scene_x_1531:f64=$bind10358[0];let scene_y_1533:f64=$bind10358[1];{let scene_d_1535:f64=(f64(scene_y_1533) - f64(scene_Ly_1515));
if(($logical10359=(scene_d_1535 < f64(-(0.5))),$logical10359?true:(scene_d_1535 > f64(12.0))))continue;
scene_p_1513.dot(scene_x_1531,scene_y_1533,((scene_d_1535 < f64(1.0))?WHITE:((scene_d_1535 < f64(5.0))?$get10360(scene_C_1140,5.0):$get10361(scene_C_1140,4.0))),((scene_d_1535 < f64(1.0))?1.0:(f64(1.1) - f64((f64(scene_d_1535) / f64(12.0))))));}}}
if((scene_t_1232 > f64(scene_CL0_1071))){scene_p_1513.glow(0.0,scene_Ly_1515,26.0,$get10362(scene_C_1140,4.0),0.5);
scene_p_1513.glow(0.0,scene_Ly_1515,8.0,WHITE,0.3);
scene_p_1513.glow(0.0,-(18.0),36.0,$get10363(scene_C_1140,5.0),(f64(0.16) * f64(numbers_seg_394(scene_t_1232,scene_CL0_1071,scene_CL1_1073))));}
return;}
scene_u_1537=(f64(scene_t_1232) - f64(scene_CL1_1073));
shared_recolor_N_835(scene_p_1513,scene_A_1144,scene_fn1541);
if((scene_u_1537 < f64(0.25))){const $items10364=scene_S_1146!.v_out;for(let $i10365:i32=0;$i10365<$items10364.length;$i10365++){const $bind10366:Array<f64>=$items10364[$i10365];let scene_x_1545:f64=$bind10366[0];let scene_y_1547:f64=$bind10366[1];scene_p_1513.dot(scene_x_1545,scene_y_1547,((scene_u_1537 < f64(0.08))?WHITE:$get10367(scene_C_1140,5.0)),(f64(1.0) - f64((f64(scene_u_1537) / f64(0.25)))));}}}
function scene_fn1521(scene_c_1522:f64=NaN,scene_x_1523:f64=NaN,scene_y_1524:f64=NaN):f64{let scene_d_1526:f64=(f64(scene_y_1524) - f64(scene_Ly_1515));
if((scene_d_1526 < f64(-(0.5))))return shared_toneOf_904(scene_AS_1142,scene_c_1522,0.0);
if((scene_d_1526 < f64(0.5)))return WHITE;
if((scene_d_1526 < f64(1.5)))return $get10368(scene_C_1140,6.0);
let scene_k_1528:f64=(f64(exp((f64(-(((f64(scene_d_1526) - f64(1.5))))) / f64(4.0)))) * f64(0.7));
return ((scene_k_1528 > f64(0.08))?mix(scene_c_1522,$get10369(scene_C_1140,5.0),scene_k_1528):0.0);
return NaN;}
function scene_fn1541(scene_c_1542:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN):f64{return (((scene_u_1537 < f64(0.06))?WHITE:((scene_u_1537 < f64(0.45))?mix(scene_c_1542,$get10370(scene_C_1140,5.0),(f64(0.55) * f64(pow((f64(1.0) - f64((f64(scene_u_1537) / f64(0.45)))),2.0)))):0.0)));
return NaN;}
function scene_fn1551(scene_dt_1552:f64=NaN):void{(scene_t_1232 += scene_dt_1552);
if(($logical10372=($logical10371=(scene_t_1232 > f64(0.05)),$logical10371?(scene_t_1232 < f64(2.9)):false),$logical10372?scene_R_1148.chance(0.16):false)){let scene_q_1554:f64=scene_R_1148.range(-(0.9),0.9);let scene_y_1556:f64=(f64(scene_TOP_1067) + f64(scene_R_1148.range(8.0,24.0)));let scene_v0_1558:f64=scene_R_1148.range(50.0,90.0);let scene_life_1560:f64=(f64(Math.log((f64(1.0) + f64((f64(((f64(3.0) * f64(((f64(-(scene_y_1556)) - f64(2.0))))))) / f64(scene_v0_1558)))))) / f64(3.0));
scene_ps_1152.spawn(2.0,(f64(scene_q_1554) * f64(scene_halfW_1263(scene_y_1556,scene_t_1232))),scene_y_1556,(f64(scene_q_1554) * f64(2.0)),scene_v0_1558,scene_life_1560,(scene_R_1148.chance(0.5)?$get10373(scene_C_1140,6.0):$get10374(scene_C_1140,5.0)));}
if(($logical10376=($logical10375=(scene_t_1232 > f64(0.3)),$logical10375?(scene_t_1232 < f64(2.8)):false),$logical10376?scene_R_1148.chance(0.05):false))scene_ps_1152.spawn(6.0,(f64(scene_R_1148.range(-(1.0),1.0)) * f64(scene_halfW_1263(-(30.0),scene_t_1232))),-(scene_R_1148.range(4.0,90.0)),scene_R_1148.range(-(3.0),3.0),scene_R_1148.range(-(4.0),6.0),scene_R_1148.range(0.4,0.8),(scene_R_1148.chance(0.5)?$get10377(scene_C_1140,6.0):WHITE),scene_R_1148.range(0.6,1.8));
if(($logical10378=!(scene_poured_1234),$logical10378?(scene_t_1232 >= f64(scene_POUR_1069)):false)){(scene_poured_1234 = true);
scene_lights_1157.add(0.0,-(12.0),42.0,$get10379(scene_C_1140,5.0),0.9,0.4);
scene_lights_1157.add(0.0,-(6.0),16.0,WHITE,0.6,0.1);
{let scene_i_1562:f64=0.0;for(;(scene_i_1562 < f64(14.0));scene_i_1562++)scene_ps_1152.spawn(6.0,scene_R_1148.range(-(18.0),18.0),-(scene_R_1148.range(0.0,6.0)),scene_R_1148.range(-(20.0),20.0),-(scene_R_1148.range(10.0,50.0)),scene_R_1148.range(0.5,1.1),(scene_R_1148.chance(0.5)?WHITE:$get10380(scene_C_1140,6.0)),scene_R_1148.range(0.6,2.2));}
{let scene_i_1564:f64=0.0;for(;(scene_i_1564 < f64(10.0));scene_i_1564++){let scene_a_1566:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_R_1148.range(-(1.2),1.2)));let scene_sp_1568:f64=scene_R_1148.range(60.0,150.0);
scene_ps_1152.spawn(0.0,scene_R_1148.range(-(3.0),3.0),-(1.0),(f64(cos(scene_a_1566)) * f64(scene_sp_1568)),(f64(sin(scene_a_1566)) * f64(scene_sp_1568)),scene_R_1148.range(0.25,0.5));}}}
if(($logical10381=(scene_t_1232 > f64(scene_CL0_1071)),$logical10381?(scene_t_1232 < f64(scene_CL1_1073)):false)){let scene_Ly_1570:f64=round(scene_climbY_1242(scene_t_1232));
{const $items10382=[scene_Ly_1570,(f64(scene_Ly_1570) + f64(1.0))];for(let $i10383:i32=0;$i10383<$items10382.length;$i10383++){let scene_y_1572:f64=$items10382[$i10383];{let scene_xs_1574:Array<f64>|null=(scene_rows_1161.has(scene_y_1572)?scene_rows_1161.get(scene_y_1572):null);
if(($logical10384=!((scene_xs_1574!=null)),$logical10384?true:!(scene_R_1148.chance(0.35))))continue;
let scene_x_1576:f64=scene_xs_1574![i32(Math.floor(scene_R_1148.next()*scene_xs_1574!.length))];let scene_s_1578:f64=Math.sign((f64(scene_x_1576) + f64(0.5)));
scene_ps_1152.spawn((scene_R_1148.chance(0.6)?1.0:6.0),(f64(scene_x_1576) + f64(scene_s_1578)),scene_y_1572,(f64(scene_s_1578) * f64(scene_R_1148.range(8.0,30.0))),-(scene_R_1148.range(15.0,45.0)),scene_R_1148.range(0.35,0.7),(scene_R_1148.chance(0.5)?$get10385(scene_C_1140,6.0):$get10386(scene_C_1140,5.0)),scene_R_1148.range(0.5,1.1));}}}}
if(($logical10387=!(scene_flashed_1236),$logical10387?(scene_t_1232 >= f64(scene_CL1_1073)):false)){(scene_flashed_1236 = true);
scene_lights_1157.add(0.0,-(24.0),64.0,$get10388(scene_C_1140,5.0),0.7,0.5);
scene_lights_1157.add(0.0,-(30.0),28.0,WHITE,0.7,0.1);
{let scene_i_1580:f64=0.0;for(;(scene_i_1580 < f64(18.0));scene_i_1580++){let scene_a_1582:f64=scene_R_1148.range(0.0,TAU);let scene_sp_1584:f64=scene_R_1148.range(30.0,110.0);
scene_ps_1152.spawn(6.0,(f64(cos(scene_a_1582)) * f64(6.0)),(f64(-(24.0)) + f64((f64(sin(scene_a_1582)) * f64(12.0)))),(f64(cos(scene_a_1582)) * f64(scene_sp_1584)),(f64((f64((f64(sin(scene_a_1582)) * f64(scene_sp_1584))) * f64(0.7))) - f64(20.0)),scene_R_1148.range(0.4,0.9),(scene_R_1148.chance(0.5)?WHITE:$get10389(scene_C_1140,6.0)),scene_R_1148.range(0.6,2.0));}}}
if(($logical10391=($logical10390=(scene_t_1232 > f64((f64(scene_H0_1077) - f64(0.2)))),$logical10390?(scene_t_1232 < f64((f64(scene_H0_1077) + f64(0.1)))):false),$logical10391?scene_R_1148.chance(0.6):false)){let scene_g_1586:f64=scene_R_1148.range(0.0,TAU);let scene_D_1588:f64=scene_R_1148.range(14.0,24.0);let scene_x_1590:f64=(f64(scene_HX_1093) + f64((f64(cos(scene_g_1586)) * f64(scene_D_1588))));let scene_y_1592:f64=(f64(scene_HY_1095) + f64((f64((f64(sin(scene_g_1586)) * f64(scene_D_1588))) * f64(0.5))));let scene_tx_1594:f64=(f64(scene_HX_1093) + f64((f64(cos((f64(scene_g_1586) + f64(0.6)))) * f64(scene_HRX_1097))));let scene_ty_1596:f64=(f64(scene_HY_1095) + f64((f64(sin((f64(scene_g_1586) + f64(0.6)))) * f64(scene_HRY_1099))));
let scene_T_1598:f64=scene_R_1148.range(0.16,0.24);let scene_l_1600:f64=($logical10392=hypot((f64(scene_tx_1594) - f64(scene_x_1590)),(f64(scene_ty_1596) - f64(scene_y_1592))),truth($logical10392)?$logical10392:1.0);let scene_v_1602:f64=(f64(((f64(scene_l_1600) * f64(3.0)))) / f64(((f64(exp((f64(3.0) * f64(scene_T_1598)))) - f64(1.0)))));
scene_ps_1152.spawn(2.0,scene_x_1590,scene_y_1592,(f64(((f64(((f64(scene_tx_1594) - f64(scene_x_1590)))) / f64(scene_l_1600)))) * f64(scene_v_1602)),(f64(((f64(((f64(scene_ty_1596) - f64(scene_y_1592)))) / f64(scene_l_1600)))) * f64(scene_v_1602)),scene_T_1598,(scene_R_1148.chance(0.5)?$get10393(scene_C_1140,6.0):$get10394(scene_C_1140,5.0)));}
if(($logical10395=!(scene_formed_1238),$logical10395?(scene_t_1232 >= f64(scene_H1_1079)):false)){(scene_formed_1238 = true);
scene_lights_1157.add(scene_HX_1093,scene_HY_1095,30.0,$get10396(scene_C_1140,6.0),0.8,0.3);}
if(($logical10398=($logical10397=(scene_t_1232 > f64(scene_W0_1075)),$logical10397?(scene_t_1232 < f64((f64(scene_W0_1075) + f64(0.35)))):false),$logical10398?scene_R_1148.chance(0.5):false)){const $items10399=[-(1.0),1.0];for(let $i10400:i32=0;$i10400<$items10399.length;$i10400++){let scene_side_1604:f64=$items10399[$i10400];{let scene_f_1606:Record5828|null=scene_wing_1272(scene_t_1232,scene_side_1604).v_out[i32(Math.floor(scene_R_1148.next()*scene_wing_1272(scene_t_1232,scene_side_1604).v_out.length))];
if((scene_f_1606!=null))scene_ps_1152.spawn(6.0,(f64(scene_f_1606!.v_x) + f64((f64(cos(scene_f_1606!.v_ang)) * f64(scene_f_1606!.v_len)))),(f64(scene_f_1606!.v_y) + f64((f64(sin(scene_f_1606!.v_ang)) * f64(scene_f_1606!.v_len)))),(f64(scene_side_1604) * f64(scene_R_1148.range(5.0,25.0))),-(scene_R_1148.range(5.0,25.0)),scene_R_1148.range(0.3,0.6),(scene_R_1148.chance(0.5)?WHITE:$get10401(scene_C_1140,6.0)),scene_R_1148.range(0.6,1.6));}}}
if(($logical10402=(scene_t_1232 > f64((f64(scene_W0_1075) + f64(0.45)))),$logical10402?(scene_t_1232 < f64(scene_SC_1089)):false)){const $items10403=[-(1.0),1.0];for(let $i10404:i32=0;$i10404<$items10403.length;$i10404++){let scene_side_1608:f64=$items10403[$i10404];{if(scene_R_1148.chance(0.045)){let scene_f_1610:Record5828|null=$array10406((scene_wing_1272(scene_t_1232,scene_side_1608).v_out)!,scene_fn1614)[i32(Math.floor(scene_R_1148.next()*$array10407((scene_wing_1272(scene_t_1232,scene_side_1608).v_out)!,scene_fn1614).length))];
if((scene_f_1610!=null))scene_ps_1152.spawn(6.0,(f64(scene_f_1610!.v_x) + f64((f64(cos(scene_f_1610!.v_ang)) * f64(((f64(scene_f_1610!.v_len) - f64(2.0))))))),(f64(scene_f_1610!.v_y) + f64((f64(sin(scene_f_1610!.v_ang)) * f64(((f64(scene_f_1610!.v_len) - f64(2.0))))))),0.0,-(scene_R_1148.range(2.0,8.0)),scene_R_1148.range(0.3,0.6),(scene_R_1148.chance(0.5)?WHITE:$get10408(scene_C_1140,6.0)),scene_R_1148.range(1.0,2.4));}
if(scene_R_1148.chance(0.03)){let scene_f_1617:Record5828|null=scene_wing_1272(scene_t_1232,scene_side_1608).v_out[i32(Math.floor(scene_R_1148.next()*scene_wing_1272(scene_t_1232,scene_side_1608).v_out.length))];
if((scene_f_1617!=null))scene_ps_1152.spawn(7.0,(f64(scene_f_1617!.v_x) + f64((f64((f64(cos(scene_f_1617!.v_ang)) * f64(scene_f_1617!.v_len))) * f64(0.7)))),(f64(scene_f_1617!.v_y) + f64((f64((f64(sin(scene_f_1617!.v_ang)) * f64(scene_f_1617!.v_len))) * f64(0.7)))),scene_R_1148.range(-(8.0),8.0),-(scene_R_1148.range(8.0,25.0)),scene_R_1148.range(0.6,1.1),$get10409(scene_C_1140,5.0));}}}}
if(($logical10410=!(scene_beaten_1240),$logical10410?(scene_t_1232 >= f64((f64(scene_B2_1085) - f64(0.03)))):false)){(scene_beaten_1240 = true);
{const $items10411=[-(1.0),1.0];for(let $i10412:i32=0;$i10412<$items10411.length;$i10412++){let scene_side_1619:f64=$items10411[$i10412];{scene_lights_1157.add((f64(scene_side_1619) * f64(30.0)),-(34.0),46.0,$get10413(scene_C_1140,5.0),0.6,0.4);
{let scene_i_1621:f64=0.0;for(;(scene_i_1621 < f64(7.0));scene_i_1621++)scene_ps_1152.spawn(1.0,(f64(scene_side_1619) * f64(scene_R_1148.range(8.0,22.0))),-(scene_R_1148.range(1.0,4.0)),(f64(scene_side_1619) * f64(scene_R_1148.range(90.0,160.0))),-(scene_R_1148.range(0.0,8.0)),scene_R_1148.range(0.25,0.45),(scene_R_1148.chance(0.5)?$get10414(scene_C_1140,6.0):$get10415(scene_C_1140,5.0)),scene_R_1148.range(0.6,1.0));}
{const $items10416=scene_wing_1272(scene_t_1232,scene_side_1619).v_out;for(let $i10417:i32=0;$i10417<$items10416.length;$i10417++){let scene_f_1623:Record5828|null=$items10416[$i10417];if((scene_f_1623!.v_q.v_kind == 0.0)){let scene_tx_1625:f64=(f64(scene_f_1623!.v_x) + f64((f64(cos(scene_f_1623!.v_ang)) * f64(scene_f_1623!.v_len))));let scene_ty_1627:f64=(f64(scene_f_1623!.v_y) + f64((f64(sin(scene_f_1623!.v_ang)) * f64(scene_f_1623!.v_len))));
scene_ps_1152.spawn(0.0,scene_tx_1625,scene_ty_1627,(f64(scene_side_1619) * f64(scene_R_1148.range(30.0,90.0))),scene_R_1148.range(60.0,160.0),scene_R_1148.range(0.3,0.6));}}}
{let scene_i_1629:f64=0.0;for(;(scene_i_1629 < f64(3.0));scene_i_1629++){let scene_f_1631:Record5828|null=$array10419((scene_wing_1272(scene_t_1232,scene_side_1619).v_out)!,scene_fn1635)[i32(Math.floor(scene_R_1148.next()*$array10420((scene_wing_1272(scene_t_1232,scene_side_1619).v_out)!,scene_fn1635).length))];
if((scene_f_1631!=null))scene_loose_1159.add($object10421((f64(scene_f_1631!.v_x) + f64((f64((f64(cos(scene_f_1631!.v_ang)) * f64(scene_f_1631!.v_len))) * f64(0.6)))),(f64(scene_f_1631!.v_y) + f64((f64((f64(sin(scene_f_1631!.v_ang)) * f64(scene_f_1631!.v_len))) * f64(0.6)))),(f64(scene_side_1619) * f64(scene_R_1148.range(20.0,70.0))),scene_R_1148.range(10.0,50.0),scene_f_1631!.v_ang,scene_R_1148.range(9.0,12.0),scene_R_1148.range(2.2,2.8),scene_R_1148.range(1.2,1.6),scene_side_1619));}}}}}}
{const $items10422=[-(1.0),1.0];for(let $i10423:i32=0;$i10423<$items10422.length;$i10423++){let scene_side_1638:f64=$items10422[$i10423];{let scene_si_1640:f64=((scene_side_1638 > f64(0.0))?0.0:1.0);
{const $items10424=scene_quills_1207;for(let $i10425:i32=0;$i10425<$items10424.length;$i10425++){scene_q_1642=$items10424[$i10425];{if(($logical10428=$get10426(scene_q_1642.v_gone,scene_si_1640),$logical10428?true:(scene_t_1232 < f64($get10427(scene_q_1642.v_off,scene_si_1640)))))continue;
(scene_q_1642.v_gone[i32(scene_si_1640)] = true);
let scene_f_1644:Record5828|null=$array10430((scene_wing_1272((f64($get10431(scene_q_1642.v_off,scene_si_1640)) - f64(0.001)),scene_side_1638).v_out)!,scene_fn1648);
if(!((scene_f_1644!=null)))continue;
let scene_ca_1651:f64=cos(scene_f_1644!.v_ang);let scene_sa_1653:f64=sin(scene_f_1644!.v_ang);let scene_n_1655:f64=((scene_q_1642.v_kind == 2.0)?0.0:1.0);
{let scene_j_1657:f64=0.0;for(;(scene_j_1657 < f64(scene_n_1655));scene_j_1657++){let scene_u_1659:f64=0.55;let scene_x_1661:f64=(f64(scene_f_1644!.v_x) + f64((f64((f64(scene_ca_1651) * f64(scene_f_1644!.v_len))) * f64(scene_u_1659))));let scene_y_1663:f64=(f64(scene_f_1644!.v_y) + f64((f64((f64(scene_sa_1653) * f64(scene_f_1644!.v_len))) * f64(scene_u_1659))));let scene_ox_1665:f64=(f64(scene_x_1661) - f64((f64(scene_side_1638) * f64(4.0))));let scene_oy_1667:f64=(f64(scene_y_1663) + f64(20.0));let scene_l_1669:f64=($logical10432=hypot(scene_ox_1665,scene_oy_1667),truth($logical10432)?$logical10432:1.0);let scene_sp_1671:f64=scene_R_1148.range(60.0,150.0);
scene_loose_1159.add($object10433(scene_x_1661,scene_y_1663,(f64((f64(((f64(scene_ox_1665) / f64(scene_l_1669)))) * f64(scene_sp_1671))) + f64(scene_R_1148.range(-(15.0),15.0))),(f64((f64((f64(((f64(scene_oy_1667) / f64(scene_l_1669)))) * f64(scene_sp_1671))) * f64(0.5))) - f64(scene_R_1148.range(20.0,50.0))),(f64(scene_f_1644!.v_ang) + f64(scene_R_1148.range(-(0.4),0.4))),scene_R_1148.range(9.0,12.0),scene_R_1148.range(2.2,2.8),scene_R_1148.range(1.0,1.45),scene_side_1638,scene_R_1148.chance(0.35)));}}
{let scene_j_1673:f64=0.0;for(;(scene_j_1673 < f64(2.0));scene_j_1673++)scene_ps_1152.spawn(7.0,(f64(scene_f_1644!.v_x) + f64((f64((f64(scene_ca_1651) * f64(scene_f_1644!.v_len))) * f64(scene_R_1148.range(0.3,1.0))))),(f64(scene_f_1644!.v_y) + f64((f64((f64(scene_sa_1653) * f64(scene_f_1644!.v_len))) * f64(scene_R_1148.range(0.3,1.0))))),scene_R_1148.range(-(15.0),15.0),-(scene_R_1148.range(10.0,40.0)),scene_R_1148.range(0.6,1.1),$get10434(scene_C_1140,5.0));}
if(scene_R_1148.chance(0.6))scene_ps_1152.spawn(6.0,(f64(scene_f_1644!.v_x) + f64((f64(scene_ca_1651) * f64(scene_f_1644!.v_len)))),(f64(scene_f_1644!.v_y) + f64((f64(scene_sa_1653) * f64(scene_f_1644!.v_len)))),0.0,-(scene_R_1148.range(5.0,15.0)),scene_R_1148.range(0.3,0.6),WHITE,scene_R_1148.range(1.0,2.0));}}}}}}
if(($logical10436=($logical10435=(scene_t_1232 > f64(3.35)),$logical10435?(scene_t_1232 < f64(3.75)):false),$logical10436?scene_R_1148.chance(0.4):false)){let scene_g_1675:f64=scene_R_1148.range(0.0,TAU);
scene_ps_1152.spawn(7.0,(f64(scene_HX_1093) + f64((f64(cos(scene_g_1675)) * f64(scene_HRX_1097)))),(f64(scene_HY_1095) + f64((f64(sin(scene_g_1675)) * f64(scene_HRY_1099)))),scene_R_1148.range(-(6.0),6.0),-(scene_R_1148.range(10.0,25.0)),scene_R_1148.range(0.5,0.9),$get10437(scene_C_1140,5.0));}
scene_ps_1152.update(scene_dt_1552);
scene_lights_1157.update(scene_dt_1552);
scene_loose_1159.update(scene_dt_1552);}
function scene_fn1614(scene_w_1615:Record5828|null=null,$arg1:f64=NaN,$arg2:Array<Record5828|null>=changetype<Array<Record5828|null>>(0)):bool{return (scene_w_1615!.v_q.v_kind == 0.0);
return false;}
function scene_fn1635(scene_w_1636:Record5828|null=null,$arg1:f64=NaN,$arg2:Array<Record5828|null>=changetype<Array<Record5828|null>>(0)):bool{return (scene_w_1636!.v_q.v_kind == 1.0);
return false;}
function scene_fn1648(scene_w_1649:Record5828|null=null,$arg1:f64=NaN,$arg2:Array<Record5828|null>=changetype<Array<Record5828|null>>(0)):bool{return (scene_w_1649!.v_q == scene_q_1642);
return false;}
function scene_fn1678(scene_p_1679:Writer=changetype<Writer>(0)):void{scene_shaft_1392(scene_p_1679);
scene_pool_1453(scene_p_1679,true);
if(($logical10438=(scene_t_1232 > f64(scene_POUR_1069)),$logical10438?(scene_t_1232 < f64((f64(scene_POUR_1069) + f64(0.4)))):false))support_band_606(scene_p_1679,0.0,0.0,(f64(4.0) + f64((f64(32.0) * f64(ease_outCubic(numbers_seg_394(scene_t_1232,scene_POUR_1069,(f64(scene_POUR_1069) + f64(0.4)))))))),0.18,(f64((f64(2.5) * f64(((f64(1.0) - f64(numbers_seg_394(scene_t_1232,scene_POUR_1069,(f64(scene_POUR_1069) + f64(0.4))))))))) + f64(0.5)),(f64(1.1) - f64(numbers_seg_394(scene_t_1232,scene_POUR_1069,(f64(scene_POUR_1069) + f64(0.4))))),scene_C_1140.slice(i32(3.0)),shared_FAR_915,(scene_t_1232 < f64((f64(scene_POUR_1069) + f64(0.06)))));
{const $items10439=[-(1.0),1.0];for(let $i10440:i32=0;$i10440<$items10439.length;$i10440++){let scene_side_1681:f64=$items10439[$i10440];scene_drawWing_1330(scene_p_1679,scene_side_1681);}}
scene_loose_1159.draw(scene_p_1679,scene_WING_1150,"back");
scene_ps_1152.draw(1);}
function scene_fn1684(scene_p_1685:Writer=changetype<Writer>(0)):void{scene_pool_1453(scene_p_1685,false);
if(($logical10441=(scene_t_1232 > f64(scene_POUR_1069)),$logical10441?(scene_t_1232 < f64((f64(scene_POUR_1069) + f64(0.4)))):false))support_band_606(scene_p_1685,0.0,0.0,(f64(4.0) + f64((f64(32.0) * f64(ease_outCubic(numbers_seg_394(scene_t_1232,scene_POUR_1069,(f64(scene_POUR_1069) + f64(0.4)))))))),0.18,(f64((f64(2.5) * f64(((f64(1.0) - f64(numbers_seg_394(scene_t_1232,scene_POUR_1069,(f64(scene_POUR_1069) + f64(0.4))))))))) + f64(0.5)),(f64(1.1) - f64(numbers_seg_394(scene_t_1232,scene_POUR_1069,(f64(scene_POUR_1069) + f64(0.4))))),scene_C_1140.slice(i32(3.0)),shared_NEAR_922,(scene_t_1232 < f64((f64(scene_POUR_1069) + f64(0.06)))));
scene_body_1509(scene_p_1685);
if(($logical10442=(scene_t_1232 > f64((f64(scene_B2_1085) - f64(0.03)))),$logical10442?(scene_t_1232 < f64((f64(scene_B2_1085) + f64(0.45)))):false)){let scene_u_1687:f64=numbers_seg_394(scene_t_1232,(f64(scene_B2_1085) - f64(0.03)),(f64(scene_B2_1085) + f64(0.45)));let scene_fx_1689:f64=(f64(10.0) + f64((f64(70.0) * f64(ease_outCubic(scene_u_1687)))));
{const $items10443=[-(1.0),1.0];for(let $i10444:i32=0;$i10444<$items10443.length;$i10444++){let scene_s_1691:f64=$items10443[$i10444];{let scene_d_1693:f64=0.0;for(;(scene_d_1693 < f64(12.0));scene_d_1693++)scene_p_1685.dot((f64(scene_s_1691) * f64(((f64(scene_fx_1689) - f64(scene_d_1693))))),0.0,((scene_d_1693 < f64(2.0))?WHITE:((scene_d_1693 < f64(5.0))?$get10445(scene_C_1140,6.0):$get10446(scene_C_1140,4.0))),(f64((f64(((f64(1.0) - f64(scene_u_1687)))) * f64(((f64(1.0) - f64((f64(scene_d_1693) / f64(12.0)))))))) * f64(1.3)));}}}}
let scene_wk_1695:f64=(f64(smooth(scene_W0_1075,(f64(scene_W0_1075) + f64(0.2)),scene_t_1232)) * f64(((f64(1.0) - f64(smooth(scene_SC_1089,(f64(scene_SC_1089) + f64(0.3)),scene_t_1232))))));
if((scene_wk_1695 > f64(0.0))){{const $items10447=scene_S_1146!.v_out;for(let $i10448:i32=0;$i10448<$items10447.length;$i10448++){const $bind10449:Array<f64>=$items10447[$i10448];let scene_x_1698:f64=$bind10449[0];let scene_y_1700:f64=$bind10449[1];if((scene_y_1700 < f64(-(8.0))))scene_p_1685.light(scene_x_1698,scene_y_1700,$get10450(scene_C_1140,5.0),(f64(0.55) * f64(scene_wk_1695)));}}
scene_p_1685.glow(0.0,-(34.0),76.0,$get10451(scene_C_1140,4.0),(f64(0.14) * f64(scene_wk_1695)));}
scene_halo_1473(scene_p_1685);
if(($logical10452=(scene_t_1232 >= f64(scene_CL1_1073)),$logical10452?(scene_t_1232 < f64((f64(scene_CL1_1073) + f64(0.22)))):false))support_flare_604(scene_p_1685,0.0,(f64(scene_S_1146!.v_top) - f64(1.0)),(f64(22.0) * f64(((f64(1.0) - f64((f64(((f64(scene_t_1232) - f64(scene_CL1_1073)))) / f64(0.22))))))),(f64(1.0) - f64((f64(((f64(scene_t_1232) - f64(scene_CL1_1073)))) / f64(0.22)))),scene_C_1140.slice(i32(3.0)));
scene_loose_1159.draw(scene_p_1685,scene_WING_1150,"front");
scene_ps_1152.draw(0);
scene_lights_1157.draw();}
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
let support_PF_612:Record2269=$object10453(1.0,2.0,4.0);
let support_B_614:Record2281=$object10454(0.0,1.0,2.0);
let shared_SHAPES_839:Map<MaskBits,Record3525|null>=new Map<MaskBits,Record3525|null>();
let shared_toneOf_904:((a0:Array<f64>,a1:f64,a2:f64)=>f64)=shared_fn910;
let shared_FAR_915:((a0:f64)=>bool)=shared_fn919;
let shared_NEAR_922:((a0:f64)=>bool)=shared_fn926;
let scene_TOP_1067:f64=-(140.0);
let scene_POUR_1069:f64=0.34;let scene_CL0_1071:f64=0.5;let scene_CL1_1073:f64=1.15;let scene_W0_1075:f64=1.1;let scene_H0_1077:f64=1.24;let scene_H1_1079:f64=1.5;let scene_B0_1081:f64=1.95;let scene_B1_1083:f64=2.25;let scene_B2_1085:f64=2.37;let scene_B3_1087:f64=2.8;let scene_SC_1089:f64=2.95;let scene_GONE_1091:f64=3.85;
let scene_HX_1093:f64=0.0;let scene_HY_1095:f64=-(47.0);let scene_HRX_1097:f64=9.5;let scene_HRY_1099:f64=2.6;
let scene_SHOULDER_1101:Array<f64>=[4.0,-(20.0)];
let scene_ARM_OPEN_1103:Array<Array<f64>|null>=[[0.0,0.0],[7.0,-(9.0)],[15.0,-(19.0)],[20.0,-(27.0)]];
let scene_ARM_FOLD_1105:Array<Array<f64>>=[[0.0,0.0],[2.0,-(2.0)],[3.0,-(3.0)],[4.0,-(3.0)]];
let scene_QUILLS_1107:Array<Array<f64>>=[[0.14,1.35,11.0,2.6,1.0],[0.26,1.12,14.0,2.8,1.0],[0.38,0.88,17.0,3.0,1.0],[0.5,0.62,19.0,3.1,1.0],[0.62,0.35,21.0,3.2,1.0],[0.72,0.08,23.0,3.3,1.0],[0.8,-(0.2),26.0,3.4,0.0],[0.85,-(0.45),29.0,3.5,0.0],[0.9,-(0.72),31.0,3.6,0.0],[0.95,-(1.0),30.0,3.6,0.0],[1.0,-(1.3),26.0,3.4,0.0],[0.22,1.2,7.0,2.2,2.0],[0.34,0.98,8.0,2.3,2.0],[0.46,0.75,9.0,2.4,2.0],[0.58,0.5,10.0,2.5,2.0],[0.7,0.22,10.0,2.5,2.0],[0.81,-(0.1),11.0,2.6,2.0],[0.92,-(0.5),11.0,2.6,2.0]];
let scene_FLEX_1109:Array<f64>=[1.0,0.5,0.3];
function $array10116(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object10117():Record470{const r=new Record470();return r;}
function $get10119(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10120(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10122(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10126(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $push10127(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object10128():Record511{const r=new Record511();return r;}
function $get10130(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10132(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $object10134(a0:f64,a1:f64):Record470{const r=new Record470();r.v_jag=a0;r.v_depth=a1;return r;}
function $object10137(a0:f64):Record2192{const r=new Record2192();r.v_length=a0;return r;}
function $from10139(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array10141(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10142(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10143(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array10145(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10146(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10147(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10148(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10149(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10150():Record3112{const r=new Record3112();return r;}
function $array10151(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10158(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10160(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10167(a0:f64,a1:f64,a2:Array<Array<f64>>,a3:Array<Array<f64>>,a4:f64,a5:f64,a6:((a0:f64,a1:f64)=>bool)):Record3525|null{const r=new Record3525();r.v_x=a0;r.v_y=a1;r.v_edge=a2;r.v_out=a3;r.v_top=a4;r.v_bottom=a5;r.v_at=a6;return r;}
function $get10172(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10174(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10175(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10177(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10178(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10179(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10180(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10181(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10182(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10183(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10186(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10188(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10189(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10190(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10191(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10192(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10193(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10194(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10195(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10196(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10197(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10198(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10199(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10200(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10202(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10203(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10204(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10205(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10206(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10207(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10208(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10209(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10210(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10211(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10212(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10213(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10214(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10215(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10216(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10217(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10218(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10220(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10221(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10222(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10223(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10219(a0:Rng,a1:((a0:f64)=>f64),a2:Array<f64>,a3:f64):Record5219{const r=new Record5219();r.v_rng=a0;r.v_ground=a1;r.v_sparks=a2;r.v_haze=a3;return r;}
function $get10224(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10225(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10226(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10227(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10235(a0:f64):Record5288{const r=new Record5288();r.v_length=a0;return r;}
function $from10237(n:f64,cb:((a0:f64,a1:f64)=>Record5294)):Array<Record5294>{const out=new Array<Record5294>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $spread10238(a0:Array<Record5294>):Array<Record5294>{const r=new Array<Record5294>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $spread10239(a0:Array<Record5294>):Array<Record5294>{const r=new Array<Record5294>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $object10240(a0:f64):Record5357{const r=new Record5357();r.v_length=a0;return r;}
function $from10242(n:f64,cb:(()=>Record5363)):Array<Record5363>{const out=new Array<Record5363>();for(let i:i32=0;i<i32(n);i++)out.push(cb());return out;}
function $array10243(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $variadic10244(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $array10245(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Record5475)):Array<Record5475>{const out=new Array<Record5475>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object10246(a0:((a0:f64)=>void),a1:((a0:Writer)=>void),a2:((a0:Writer)=>void)):Record7502{const r=new Record7502();r.v_update=a0;r.v_drawBack=a1;r.v_draw=a2;return r;}
function $object10247(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record5294{const r=new Record5294();r.v_o=a0;r.v_w=a1;r.v_b=a2;r.v_f=a3;r.v_ph=a4;return r;}
function $object10248(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64):Record5363{const r=new Record5363();r.v_q=a0;r.v_y=a1;r.v_v=a2;r.v_amp=a3;r.v_ph=a4;r.v_f=a5;return r;}
function $get10250(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10251(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10253(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:Array<f64>,a8:Array<bool>):Record5475{const r=new Record5475();r.v_s=a0;r.v_ang=a1;r.v_len=a2;r.v_wid=a3;r.v_kind=a4;r.v_fold=a5;r.v_open=a6;r.v_off=a7;r.v_gone=a8;return r;}
function $get10254(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array10255(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $array10256(a:Array<Record5475>,cb:((a0:Record5475,a1:f64,a2:Array<Record5475>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $array10258(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $object10257(a0:Array<Record5828|null>,a1:Array<Array<f64>|null>):Record5887{const r=new Record5887();r.v_out=a0;r.v_arm=a1;return r;}
function $get10259(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10260(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10261(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10262(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10263(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10264(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10266(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10267(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10268(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10270(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10272(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10271(a0:f64,a1:Record5475,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64):Record5828|null{const r=new Record5828();r.v_i=a0;r.v_q=a1;r.v_x=a2;r.v_y=a3;r.v_ang=a4;r.v_len=a5;r.v_wid=a6;r.v_a=a7;r.v_hot=a8;return r;}
function $spread10276(a0:Array<Record5828|null>):Array<Record5828|null>{const r=new Array<Record5828|null>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $spread10277(a0:Array<Record5828|null>):Array<Record5828|null>{const r=new Array<Record5828|null>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $array10282(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get10283(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10284(a:Array<Record5828|null>,i:f64):Record5828|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10285(a:Array<Record5828|null>,i:f64):Record5828|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10286(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10287(a:Array<Record5828|null>,i:f64):Record5828|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10291(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10292(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10293(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10294(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10295(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10296(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10297(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10298(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10299(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10300(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10301(a:Array<Record5828|null>,i:f64):Record5828|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array10305(a:Array<Record5828|null>,cb:((a0:Record5828|null,a1:f64,a2:Array<Record5828|null>)=>bool)):Record5828|null{for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))return a[i];return null;}
function $get10307(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10308(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10309(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10310(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10311(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10312(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10313(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10314(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10315(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10316(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10322(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10324(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10325(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10328(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10329(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10330(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10331(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10333(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10334(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10335(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10336(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10337(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10338(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10339(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10340(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10345(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10346(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10347(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10348(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10349(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10350(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10352(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10353(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10355(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10360(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10361(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10362(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10363(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10367(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10373(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10374(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10377(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10379(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10380(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10385(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10386(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10388(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10389(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10393(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10394(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10396(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10401(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array10405(a:Array<Record5828|null>,cb:((a0:Record5828|null,a1:f64,a2:Array<Record5828|null>)=>bool)):Array<Record5828|null>{const out=new Array<Record5828|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array10406(a:Array<Record5828|null>,cb:((a0:Record5828|null,a1:f64,a2:Array<Record5828|null>)=>bool)):Array<Record5828|null>{const out=new Array<Record5828|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array10407(a:Array<Record5828|null>,cb:((a0:Record5828|null,a1:f64,a2:Array<Record5828|null>)=>bool)):Array<Record5828|null>{const out=new Array<Record5828|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $get10408(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10409(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10413(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10414(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10415(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array10418(a:Array<Record5828|null>,cb:((a0:Record5828|null,a1:f64,a2:Array<Record5828|null>)=>bool)):Array<Record5828|null>{const out=new Array<Record5828|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array10419(a:Array<Record5828|null>,cb:((a0:Record5828|null,a1:f64,a2:Array<Record5828|null>)=>bool)):Array<Record5828|null>{const out=new Array<Record5828|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $array10420(a:Array<Record5828|null>,cb:((a0:Record5828|null,a1:f64,a2:Array<Record5828|null>)=>bool)):Array<Record5828|null>{const out=new Array<Record5828|null>();for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))out.push(a[i]);return out;}
function $object10421(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64):Record4232|null{const r=new Record4232();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_a=a4;r.v_len=a5;r.v_wid=a6;r.v_life=a7;r.v_side=a8;return r;}
function $get10426(a:Array<bool>,i:f64):bool{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:false;}
function $get10427(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10429(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array10430(a:Array<Record5828|null>,cb:((a0:Record5828|null,a1:f64,a2:Array<Record5828|null>)=>bool)):Record5828|null{for(let i:i32=0;i<a.length;i++)if(cb(a[i],f64(i),a))return a[i];return null;}
function $get10431(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10433(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:bool):Record4232|null{const r=new Record4232();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_a=a4;r.v_len=a5;r.v_wid=a6;r.v_life=a7;r.v_side=a8;r.v_back=a9;r.has_v_back=true;return r;}
function $get10434(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10437(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10445(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10446(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10450(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10451(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10453(a0:f64,a1:f64,a2:f64):Record2269{const r=new Record2269();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object10454(a0:f64,a1:f64,a2:f64):Record2281{const r=new Record2281();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object10456(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2326|null,a12:f64,a13:f64):Record2326|null{const r=new Record2326();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get10458(a:Array<Record2326|null>,i:f64):Record2326|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $array10465(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10467(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10468(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10469(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10470(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10471(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10472():Record2291{const r=new Record2291();return r;}
function $object10474(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64,a12:f64,a13:f64,a14:Record4232|null,a15:f64,a16:f64,a17:bool):Record4232|null{const r=new Record4232();r.v_vx=a0;r.v_vy=a1;r.v_a=a2;r.v_len=a3;r.v_wid=a4;r.v_delay=a5;r.v_back=a6;r.has_v_back=true;r.v_side=a7;r.v_ph=a8;r.v_w=a9;r.v_amp=a10;r.v_sink=a11;r.v_va=a12;r.v_tilt=a13;if(!isNaN(a14!.v_vx)){r.v_vx=a14!.v_vx;}if(!isNaN(a14!.v_vy)){r.v_vy=a14!.v_vy;}if(!isNaN(a14!.v_a)){r.v_a=a14!.v_a;}if(!isNaN(a14!.v_len)){r.v_len=a14!.v_len;}if(!isNaN(a14!.v_wid)){r.v_wid=a14!.v_wid;}if(!isNaN(a14!.v_delay)){r.v_delay=a14!.v_delay;}if(a14!.has_v_back){r.v_back=a14!.v_back;r.has_v_back=true;}if(!isNaN(a14!.v_side)){r.v_side=a14!.v_side;}if(!isNaN(a14!.v_ph)){r.v_ph=a14!.v_ph;}if(!isNaN(a14!.v_w)){r.v_w=a14!.v_w;}if(!isNaN(a14!.v_amp)){r.v_amp=a14!.v_amp;}if(!isNaN(a14!.v_sink)){r.v_sink=a14!.v_sink;}if(!isNaN(a14!.v_va)){r.v_va=a14!.v_va;}if(!isNaN(a14!.v_tilt)){r.v_tilt=a14!.v_tilt;}if(!isNaN(a14!.v_max)){r.v_max=a14!.v_max;}if(!isNaN(a14!.v_life)){r.v_life=a14!.v_life;}if(!isNaN(a14!.v_age)){r.v_age=a14!.v_age;}if(a14!.has_v_landed){r.v_landed=a14!.v_landed;r.has_v_landed=true;}if(!isNaN(a14!.v_x)){r.v_x=a14!.v_x;}if(!isNaN(a14!.v_y)){r.v_y=a14!.v_y;}r.v_max=a15;r.v_age=a16;r.v_landed=a17;r.has_v_landed=true;return r;}
function $get10476(a:Array<Record4232|null>,i:f64):Record4232|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:null;}
function $get10481(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
let savedFx:Record7502=changetype<Record7502>(0);let savedFrame:i32=-1;const savedParams=new Float64Array(128);
export function drawNative(time:f64):void{const o=new Record1701();o.v_actor=actorInput();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_ash=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29])))];o.v_seed=PARAM[1];const frames=i32(round(time*30)),grid=abs(time*30-frames)<1e-6;let changed:bool=false;for(let i:i32=0;i<128;i++)if(savedParams[i]!=PARAM[i]){changed=true;break;}if(changed||!grid||frames<savedFrame)savedFrame=-1;if(savedFrame<0){savedFx=scene_create_1065(o);savedFrame=0;for(let i:i32=0;i<128;i++)savedParams[i]=PARAM[i];}const fx=savedFx;if(grid){for(let f:i32=savedFrame;f<frames;f++)for(let j:i32=0;j<4;j++)fx.v_update(1.0/30.0/4.0);savedFrame=frames;}else{const n=max(1,i32(Math.ceil(time*120-1e-9))),dt=time/n;for(let i:i32=0;i<n;i++)fx.v_update(dt);savedFrame=-1;}fx.v_drawBack(canvas);fx.v_draw(canvas);}
