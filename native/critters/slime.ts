// Native port of critters/slime; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2598{v_length:f64=NaN;}
class Record3518{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record4108{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_landed:bool=false;has_v_landed:bool=false;v_at:f64=NaN;v_lx:f64=NaN;v_size:f64=NaN;v_k:f64=NaN;v_gone:bool=false;has_v_gone:bool=false;v_splat:f64=NaN;}
class Record1773{v_t:f64=NaN;v_a:f64=NaN;}
class Record1890{v_q:f64=NaN;v_W:f64=NaN;v_age:f64=NaN;v_by:f64=NaN;v_H:f64=NaN;v_lean:f64=NaN;v_s:f64=NaN;v_round:f64=NaN;}
class Record1839{v_x0:f64=NaN;v_y0:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_c:Uint32Array=changetype<Uint32Array>(0);v_a:Float32Array=changetype<Float32Array>(0);v_tag:Uint8Array=changetype<Uint8Array>(0);v_o:Record1773=changetype<Record1773>(0);v_d:Uint8Array|null=changetype<Uint8Array>(0);constructor(shared_x0_926:f64=NaN,shared_y0_927:f64=NaN,shared_w_928:f64=NaN,shared_h_929:f64=NaN){(this.v_x0 = Math.floor(shared_x0_926));
(this.v_y0 = Math.floor(shared_y0_927));
(this.v_w = shared_w_928);
(this.v_h = shared_h_929);
(this.v_c = new Uint32Array(i32((f64(shared_w_928) * f64(shared_h_929)))));
(this.v_a = new Float32Array(i32((f64(shared_w_928) * f64(shared_h_929)))));
(this.v_tag = new Uint8Array(i32((f64(shared_w_928) * f64(shared_h_929)))));
(this.v_o = $object10849(1.0,0.0));}
idx(shared_x_937:f64=NaN,shared_y_938:f64=NaN):f64{let shared_ix_940:f64=(f64(Math.floor(shared_x_937)) - f64(this.v_x0));let shared_iy_942:f64=(f64(Math.floor(shared_y_938)) - f64(this.v_y0));
return (($logical10739=($logical10738=($logical10737=(shared_ix_940 < f64(0.0)),$logical10737?true:(shared_iy_942 < f64(0.0))),$logical10738?true:(shared_ix_940 >= f64(this.v_w))),$logical10739?true:(shared_iy_942 >= f64(this.v_h)))?-(1.0):(f64((f64(shared_iy_942) * f64(this.v_w))) + f64(shared_ix_940)));
return NaN;}
set(shared_x_953:f64=NaN,shared_y_954:f64=NaN,shared_c_955:f64=NaN,shared_a_956:f64=1.0,shared_tag_957:f64=0.0):void{let shared_i_959:f64=this.idx(shared_x_953,shared_y_954);
if(truth(($logical10740=(shared_i_959 >= f64(0.0)),$logical10740?shared_c_955:0.0)))((($store10741(this.v_c,shared_i_959,shared_c_955)) , ($store10742(this.v_a,shared_i_959,shared_a_956))) , ($store10743(this.v_tag,shared_i_959,shared_tag_957)));}
get(shared_x_967:f64=NaN,shared_y_968:f64=NaN):f64{let shared_i_970:f64=this.idx(shared_x_967,shared_y_968);
return ((shared_i_970 < f64(0.0))?0.0:$get10744(this.v_c,shared_i_970));
return NaN;}
tagAt(shared_x_978:f64=NaN,shared_y_979:f64=NaN):f64{let shared_i_981:f64=this.idx(shared_x_978,shared_y_979);
return ((shared_i_981 < f64(0.0))?0.0:$get10745(this.v_tag,shared_i_981));
return NaN;}
erase(shared_x_989:f64=NaN,shared_y_990:f64=NaN):void{let shared_i_992:f64=this.idx(shared_x_989,shared_y_990);
if((shared_i_992 >= f64(0.0)))$store10746(this.v_c,shared_i_992,0.0);}
shade(shared_x0_1003:f64=NaN,shared_y0_1004:f64=NaN,shared_x1_1005:f64=NaN,shared_y1_1006:f64=NaN,shared_fn_1007:((a0:f64,a1:f64,a2:Record1773)=>f64)=changetype<((a0:f64,a1:f64,a2:Record1773)=>f64)>(0)):void{let shared_o_1009:Record1773=this.v_o;
{let shared_y_1011:f64=Math.floor(shared_y0_1004);for(;(shared_y_1011 <= f64(Math.floor(shared_y1_1006)));shared_y_1011++){let shared_x_1013:f64=Math.floor(shared_x0_1003);for(;(shared_x_1013 <= f64(Math.floor(shared_x1_1005)));shared_x_1013++){(shared_o_1009.v_a = 1.0);
(shared_o_1009.v_t = 0.0);
let shared_c_1015:f64=shared_fn_1007((f64(shared_x_1013) + f64(0.5)),(f64(shared_y_1011) + f64(0.5)),shared_o_1009);
if(truth(shared_c_1015))this.set(shared_x_1013,shared_y_1011,shared_c_1015,shared_o_1009.v_a,shared_o_1009.v_t);}}}}
ellipse_N($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=1.0):void{shared_cx_1027=$arg0;shared_cy_1028=$arg1;shared_rx_1029=$arg2;shared_ry_1030=$arg3;shared_c_1031=$arg4;shared_a_1032=$arg5;if(($logical10747=(shared_rx_1029 <= f64(0.0)),$logical10747?true:(shared_ry_1030 <= f64(0.0))))return;
this.shade((f64(shared_cx_1027) - f64(shared_rx_1029)),(f64(shared_cy_1028) - f64(shared_ry_1030)),(f64(shared_cx_1027) + f64(shared_rx_1029)),(f64(shared_cy_1028) + f64(shared_ry_1030)),shared_fn1038);}
ellipse_F($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg5:f64=1.0):void{shared_cx_1057=$arg0;shared_cy_1058=$arg1;shared_rx_1059=$arg2;shared_ry_1060=$arg3;shared_c_1061=$arg4;shared_a_1062=$arg5;if(($logical10748=(shared_rx_1059 <= f64(0.0)),$logical10748?true:(shared_ry_1060 <= f64(0.0))))return;
this.shade((f64(shared_cx_1057) - f64(shared_rx_1059)),(f64(shared_cy_1058) - f64(shared_ry_1060)),(f64(shared_cx_1057) + f64(shared_rx_1059)),(f64(shared_cy_1058) + f64(shared_ry_1060)),shared_fn1068);}
line_N(shared_x0_1087:f64=NaN,shared_y0_1088:f64=NaN,shared_x1_1089:f64=NaN,shared_y1_1090:f64=NaN,shared_c_1091:f64=NaN,shared_a_1092:f64=1.0):void{let shared_n_1094:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1089) - f64(shared_x0_1087))),Math.abs((f64(shared_y1_1090) - f64(shared_y0_1088))))));
{let shared_i_1096:f64=0.0;for(;(shared_i_1096 <= f64(shared_n_1094));shared_i_1096++)this.set((f64(shared_x0_1087) + f64((f64(((f64(((f64(shared_x1_1089) - f64(shared_x0_1087)))) * f64(shared_i_1096)))) / f64(shared_n_1094)))),(f64(shared_y0_1088) + f64((f64(((f64(((f64(shared_y1_1090) - f64(shared_y0_1088)))) * f64(shared_i_1096)))) / f64(shared_n_1094)))),shared_c_1091,shared_a_1092);}}
line_F(shared_x0_1108:f64=NaN,shared_y0_1109:f64=NaN,shared_x1_1110:f64=NaN,shared_y1_1111:f64=NaN,shared_c_1112:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_1113:f64=1.0):void{let shared_n_1115:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1110) - f64(shared_x0_1108))),Math.abs((f64(shared_y1_1111) - f64(shared_y0_1109))))));
{let shared_i_1117:f64=0.0;for(;(shared_i_1117 <= f64(shared_n_1115));shared_i_1117++)this.set((f64(shared_x0_1108) + f64((f64(((f64(((f64(shared_x1_1110) - f64(shared_x0_1108)))) * f64(shared_i_1117)))) / f64(shared_n_1115)))),(f64(shared_y0_1109) + f64((f64(((f64(((f64(shared_y1_1111) - f64(shared_y0_1109)))) * f64(shared_i_1117)))) / f64(shared_n_1115)))),shared_c_1112((f64(shared_i_1117) / f64(shared_n_1115))),shared_a_1113);}}
tube_NN(shared_pts_1127:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1128:f64=NaN,$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1129=$arg2;shared_a_1130=$arg3;{let shared_k_1132:f64=1.0;for(;(shared_k_1132 < f64(shared_pts_1127.length));shared_k_1132++){const $bind10750:Array<f64>|null=$get10749(shared_pts_1127,(f64(shared_k_1132) - f64(1.0)));let shared_ax_1135:f64=$bind10750![0];let shared_ay_1137:f64=$bind10750![1];const $bind10752:Array<f64>|null=$get10751(shared_pts_1127,shared_k_1132);let shared_bx_1140:f64=$bind10752![0];let shared_by_1142:f64=$bind10752![1];let shared_L_1144:f64=Math.max(1.0,hypot((f64(shared_bx_1140) - f64(shared_ax_1135)),(f64(shared_by_1142) - f64(shared_ay_1137))));
{let shared_s_1146:f64=0.0;for(;(shared_s_1146 <= f64(shared_L_1144));(shared_s_1146 += 0.5)){let shared_u_1148:f64=(f64(((f64((f64(shared_k_1132) - f64(1.0))) + f64((f64(shared_s_1146) / f64(shared_L_1144)))))) / f64(((f64(shared_pts_1127.length) - f64(1.0)))));shared_rr_1150=shared_r_1128;
shared_x_1152=(f64(shared_ax_1135) + f64((f64(((f64(((f64(shared_bx_1140) - f64(shared_ax_1135)))) * f64(shared_s_1146)))) / f64(shared_L_1144))));shared_y_1154=(f64(shared_ay_1137) + f64((f64(((f64(((f64(shared_by_1142) - f64(shared_ay_1137)))) * f64(shared_s_1146)))) / f64(shared_L_1144))));
if((shared_rr_1150 < f64(0.75))){this.set(shared_x_1152,shared_y_1154,shared_c_1129,shared_a_1130);
continue;}
this.shade((f64(shared_x_1152) - f64(shared_rr_1150)),(f64(shared_y_1154) - f64(shared_rr_1150)),(f64(shared_x_1152) + f64(shared_rr_1150)),(f64(shared_y_1154) + f64(shared_rr_1150)),shared_fn1160);}}}}}
tube_FN(shared_pts_1175:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1176:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1177=$arg2;shared_a_1178=$arg3;{let shared_k_1180:f64=1.0;for(;(shared_k_1180 < f64(shared_pts_1175.length));shared_k_1180++){const $bind10754:Array<f64>|null=$get10753(shared_pts_1175,(f64(shared_k_1180) - f64(1.0)));let shared_ax_1183:f64=$bind10754![0];let shared_ay_1185:f64=$bind10754![1];const $bind10756:Array<f64>|null=$get10755(shared_pts_1175,shared_k_1180);let shared_bx_1188:f64=$bind10756![0];let shared_by_1190:f64=$bind10756![1];let shared_L_1192:f64=Math.max(1.0,hypot((f64(shared_bx_1188) - f64(shared_ax_1183)),(f64(shared_by_1190) - f64(shared_ay_1185))));
{let shared_s_1194:f64=0.0;for(;(shared_s_1194 <= f64(shared_L_1192));(shared_s_1194 += 0.5)){let shared_u_1196:f64=(f64(((f64((f64(shared_k_1180) - f64(1.0))) + f64((f64(shared_s_1194) / f64(shared_L_1192)))))) / f64(((f64(shared_pts_1175.length) - f64(1.0)))));shared_rr_1198=shared_r_1176(shared_u_1196);
shared_x_1200=(f64(shared_ax_1183) + f64((f64(((f64(((f64(shared_bx_1188) - f64(shared_ax_1183)))) * f64(shared_s_1194)))) / f64(shared_L_1192))));shared_y_1202=(f64(shared_ay_1185) + f64((f64(((f64(((f64(shared_by_1190) - f64(shared_ay_1185)))) * f64(shared_s_1194)))) / f64(shared_L_1192))));
if((shared_rr_1198 < f64(0.75))){this.set(shared_x_1200,shared_y_1202,shared_c_1177,shared_a_1178);
continue;}
this.shade((f64(shared_x_1200) - f64(shared_rr_1198)),(f64(shared_y_1202) - f64(shared_rr_1198)),(f64(shared_x_1200) + f64(shared_rr_1198)),(f64(shared_y_1202) + f64(shared_rr_1198)),shared_fn1208);}}}}}
tube_NF(shared_pts_1223:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1224:f64=NaN,$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1225=$arg2;shared_a_1226=$arg3;{let shared_k_1228:f64=1.0;for(;(shared_k_1228 < f64(shared_pts_1223.length));shared_k_1228++){const $bind10758:Array<f64>|null=$get10757(shared_pts_1223,(f64(shared_k_1228) - f64(1.0)));let shared_ax_1231:f64=$bind10758![0];let shared_ay_1233:f64=$bind10758![1];const $bind10760:Array<f64>|null=$get10759(shared_pts_1223,shared_k_1228);let shared_bx_1236:f64=$bind10760![0];let shared_by_1238:f64=$bind10760![1];let shared_L_1240:f64=Math.max(1.0,hypot((f64(shared_bx_1236) - f64(shared_ax_1231)),(f64(shared_by_1238) - f64(shared_ay_1233))));
{let shared_s_1242:f64=0.0;for(;(shared_s_1242 <= f64(shared_L_1240));(shared_s_1242 += 0.5)){shared_u_1244=(f64(((f64((f64(shared_k_1228) - f64(1.0))) + f64((f64(shared_s_1242) / f64(shared_L_1240)))))) / f64(((f64(shared_pts_1223.length) - f64(1.0)))));shared_rr_1246=shared_r_1224;
shared_x_1248=(f64(shared_ax_1231) + f64((f64(((f64(((f64(shared_bx_1236) - f64(shared_ax_1231)))) * f64(shared_s_1242)))) / f64(shared_L_1240))));shared_y_1250=(f64(shared_ay_1233) + f64((f64(((f64(((f64(shared_by_1238) - f64(shared_ay_1233)))) * f64(shared_s_1242)))) / f64(shared_L_1240))));
if((shared_rr_1246 < f64(0.75))){this.set(shared_x_1248,shared_y_1250,shared_c_1225(shared_u_1244,0.0),shared_a_1226);
continue;}
this.shade((f64(shared_x_1248) - f64(shared_rr_1246)),(f64(shared_y_1250) - f64(shared_rr_1246)),(f64(shared_x_1248) + f64(shared_rr_1246)),(f64(shared_y_1250) + f64(shared_rr_1246)),shared_fn1256);}}}}}
tube_FF(shared_pts_1271:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1272:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1273=$arg2;shared_a_1274=$arg3;{let shared_k_1276:f64=1.0;for(;(shared_k_1276 < f64(shared_pts_1271.length));shared_k_1276++){const $bind10762:Array<f64>|null=$get10761(shared_pts_1271,(f64(shared_k_1276) - f64(1.0)));let shared_ax_1279:f64=$bind10762![0];let shared_ay_1281:f64=$bind10762![1];const $bind10764:Array<f64>|null=$get10763(shared_pts_1271,shared_k_1276);let shared_bx_1284:f64=$bind10764![0];let shared_by_1286:f64=$bind10764![1];let shared_L_1288:f64=Math.max(1.0,hypot((f64(shared_bx_1284) - f64(shared_ax_1279)),(f64(shared_by_1286) - f64(shared_ay_1281))));
{let shared_s_1290:f64=0.0;for(;(shared_s_1290 <= f64(shared_L_1288));(shared_s_1290 += 0.5)){shared_u_1292=(f64(((f64((f64(shared_k_1276) - f64(1.0))) + f64((f64(shared_s_1290) / f64(shared_L_1288)))))) / f64(((f64(shared_pts_1271.length) - f64(1.0)))));shared_rr_1294=shared_r_1272(shared_u_1292);
shared_x_1296=(f64(shared_ax_1279) + f64((f64(((f64(((f64(shared_bx_1284) - f64(shared_ax_1279)))) * f64(shared_s_1290)))) / f64(shared_L_1288))));shared_y_1298=(f64(shared_ay_1281) + f64((f64(((f64(((f64(shared_by_1286) - f64(shared_ay_1281)))) * f64(shared_s_1290)))) / f64(shared_L_1288))));
if((shared_rr_1294 < f64(0.75))){this.set(shared_x_1296,shared_y_1298,shared_c_1273(shared_u_1292,0.0),shared_a_1274);
continue;}
this.shade((f64(shared_x_1296) - f64(shared_rr_1294)),(f64(shared_y_1298) - f64(shared_rr_1294)),(f64(shared_x_1296) + f64(shared_rr_1294)),(f64(shared_y_1298) + f64(shared_rr_1294)),shared_fn1304);}}}}}
poly_N($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:f64=NaN,$arg2:f64=1.0):void{shared_pts_1318=$arg0;shared_c_1319=$arg1;shared_a_1320=$arg2;let shared_x0_1322:f64=Infinity;let shared_y0_1324:f64=Infinity;let shared_x1_1326:f64=-(Infinity);let shared_y1_1328:f64=-(Infinity);
{const $items10765=shared_pts_1318;for(let $i10766:i32=0;$i10766<$items10765.length;$i10766++){const $bind10767:Array<f64>|null=$items10765[$i10766];let shared_x_1331:f64=$bind10767![0];let shared_y_1333:f64=$bind10767![1];(((((shared_x0_1322 = Math.min(shared_x0_1322,shared_x_1331))) , ((shared_x1_1326 = Math.max(shared_x1_1326,shared_x_1331)))) , ((shared_y0_1324 = Math.min(shared_y0_1324,shared_y_1333)))) , ((shared_y1_1328 = Math.max(shared_y1_1328,shared_y_1333))));}}
shared_n_1335=shared_pts_1318.length;
this.shade(shared_x0_1322,shared_y0_1324,shared_x1_1326,shared_y1_1328,shared_fn1341);}
poly_F($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg2:f64=1.0):void{shared_pts_1369=$arg0;shared_c_1370=$arg1;shared_a_1371=$arg2;let shared_x0_1373:f64=Infinity;let shared_y0_1375:f64=Infinity;let shared_x1_1377:f64=-(Infinity);let shared_y1_1379:f64=-(Infinity);
{const $items10768=shared_pts_1369;for(let $i10769:i32=0;$i10769<$items10768.length;$i10769++){const $bind10770:Array<f64>|null=$items10768[$i10769];let shared_x_1382:f64=$bind10770![0];let shared_y_1384:f64=$bind10770![1];(((((shared_x0_1373 = Math.min(shared_x0_1373,shared_x_1382))) , ((shared_x1_1377 = Math.max(shared_x1_1377,shared_x_1382)))) , ((shared_y0_1375 = Math.min(shared_y0_1375,shared_y_1384)))) , ((shared_y1_1379 = Math.max(shared_y1_1379,shared_y_1384))));}}
shared_n_1386=shared_pts_1369.length;
this.shade(shared_x0_1373,shared_y0_1375,shared_x1_1377,shared_y1_1379,shared_fn1392);}
sprite($arg0:Array<string>=changetype<Array<string>>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:Record1416=$object10771()):void{shared_rows_1422=$arg0;shared_pal_1423=$arg1;shared_X_1424=$arg2;shared_Y_1425=$arg3;const $bind10772:Record1416=$arg4;shared_ax_1427=(isNaN($bind10772.v_ax)?0.0:$bind10772.v_ax);shared_ay_1429=(isNaN($bind10772.v_ay)?0.0:$bind10772.v_ay);shared_sx_1431=(isNaN($bind10772.v_sx)?1.0:$bind10772.v_sx);shared_sy_1433=(isNaN($bind10772.v_sy)?1.0:$bind10772.v_sy);let shared_rot_1435:f64=(isNaN($bind10772.v_rot)?0.0:$bind10772.v_rot);shared_flip_1437=($bind10772.has_v_flip?$bind10772.v_flip:false);shared_H_1439=shared_rows_1422.length;shared_W_1441=$get10773(shared_rows_1422,0.0).length;let shared_cache_1443:Record5655=$object10774();
shared_col_1445=shared_fn1449;
if(($logical10776=($logical10775=(shared_sx_1431 == 1.0),$logical10775?(shared_sy_1433 == 1.0):false),$logical10776?(shared_rot_1435 == 0.0):false)){{let shared_r_1452:f64=0.0;for(;(shared_r_1452 < f64(shared_H_1439));shared_r_1452++){let shared_q_1454:f64=0.0;for(;(shared_q_1454 < f64(shared_W_1441));shared_q_1454++){let shared_ch_1456:string=$get10777(shared_rows_1422,shared_r_1452)[i32((shared_flip_1437?(f64((f64(shared_W_1441) - f64(1.0))) - f64(shared_q_1454)):shared_q_1454))];
if(($logical10778=(shared_ch_1456 == "."),$logical10778?true:(shared_ch_1456 == " ")))continue;
let shared_c_1458:f64=shared_col_1445(shared_ch_1456);
if(truth(shared_c_1458))this.set((f64(round((f64(shared_X_1424) - f64(((shared_flip_1437?(f64((f64(shared_W_1441) - f64(1.0))) - f64(shared_ax_1427)):shared_ax_1427)))))) + f64(shared_q_1454)),(f64(round((f64(shared_Y_1425) - f64(shared_ay_1429)))) + f64(shared_r_1452)),shared_c_1458);}}}
return;}
shared_cs_1460=cos(shared_rot_1435);shared_sn_1462=sin(shared_rot_1435);
let shared_R_1464:f64=(f64(hypot((f64(Math.max(shared_ax_1427,(f64(shared_W_1441) - f64(shared_ax_1427)))) * f64(Math.abs(shared_sx_1431))),(f64(Math.max(shared_ay_1429,(f64(shared_H_1439) - f64(shared_ay_1429)))) * f64(Math.abs(shared_sy_1433))))) + f64(1.0));
this.shade((f64(shared_X_1424) - f64(shared_R_1464)),(f64(shared_Y_1425) - f64(shared_R_1464)),(f64(shared_X_1424) + f64(shared_R_1464)),(f64(shared_Y_1425) + f64(shared_R_1464)),shared_fn1469);}
depths(shared_max_1492:f64=4.0):Uint8Array|null{const $bind10779:Record1839=this;let shared_w_1495:f64=$bind10779.v_w;let shared_h_1497:f64=$bind10779.v_h;let shared_c_1499:Uint32Array=$bind10779.v_c;let shared_d_1501:Uint8Array|null=new Uint8Array(i32((f64(shared_w_1495) * f64(shared_h_1497))));let shared_q_1503:Array<f64>=[];
{let shared_i_1505:f64=0.0;for(;(shared_i_1505 < f64((f64(shared_w_1495) * f64(shared_h_1497))));shared_i_1505++){if(!(truth($get10780(shared_c_1499,shared_i_1505))))continue;
let shared_x_1507:f64=(f64(shared_i_1505) % f64(shared_w_1495));let shared_y_1509:f64=f64(i32(i64(((f64(shared_i_1505) / f64(shared_w_1495)))))|i32(i64(0.0)));
if(($logical10791=($logical10789=($logical10787=($logical10785=($logical10783=($logical10782=($logical10781=(shared_x_1507 == 0.0),$logical10781?true:(shared_y_1509 == 0.0)),$logical10782?true:(shared_x_1507 == (f64(shared_w_1495) - f64(1.0)))),$logical10783?true:(shared_y_1509 == (f64(shared_h_1497) - f64(1.0)))),$logical10785?true:!(truth($get10784(shared_c_1499,(f64(shared_i_1505) - f64(1.0)))))),$logical10787?true:!(truth($get10786(shared_c_1499,(f64(shared_i_1505) + f64(1.0)))))),$logical10789?true:!(truth($get10788(shared_c_1499,(f64(shared_i_1505) - f64(shared_w_1495)))))),$logical10791?true:!(truth($get10790(shared_c_1499,(f64(shared_i_1505) + f64(shared_w_1495)))))))(($store10792(shared_d_1501,shared_i_1505,1.0)) , shared_q_1503.push(shared_i_1505));}}
{let shared_k_1511:f64=0.0;for(;(shared_k_1511 < f64(shared_q_1503.length));shared_k_1511++){let shared_i_1513:f64=$get10794(shared_q_1503,shared_k_1511);let shared_v_1515:f64=$get10795(shared_d_1501,shared_i_1513);
if((shared_v_1515 >= f64(shared_max_1492)))continue;
{const $items10796=[(f64(shared_i_1513) - f64(1.0)),(f64(shared_i_1513) + f64(1.0)),(f64(shared_i_1513) - f64(shared_w_1495)),(f64(shared_i_1513) + f64(shared_w_1495))];for(let $i10797:i32=0;$i10797<$items10796.length;$i10797++){let shared_j_1517:f64=$items10796[$i10797];if(($logical10802=($logical10800=($logical10798=(shared_j_1517 >= f64(0.0)),$logical10798?(shared_j_1517 < f64((f64(shared_w_1495) * f64(shared_h_1497)))):false),$logical10800?$get10799(shared_c_1499,shared_j_1517):0.0),truth($logical10802)?!(truth($get10801(shared_d_1501,shared_j_1517))):false))(($store10803(shared_d_1501,shared_j_1517,(f64(shared_v_1515) + f64(1.0)))) , shared_q_1503.push(shared_j_1517));}}}}
{let shared_i_1519:f64=0.0;for(;(shared_i_1519 < f64((f64(shared_w_1495) * f64(shared_h_1497))));shared_i_1519++)if(($logical10807=$get10805(shared_c_1499,shared_i_1519),truth($logical10807)?!(truth($get10806(shared_d_1501,shared_i_1519))):false))$store10808(shared_d_1501,shared_i_1519,shared_max_1492);}
(this.v_d = shared_d_1501);
return shared_d_1501;
return changetype<Uint8Array>(0);}
depth(shared_x_1527:f64=NaN,shared_y_1528:f64=NaN):f64{let shared_i_1530:f64=this.idx(shared_x_1527,shared_y_1528);
return (($logical10809=(shared_i_1530 < f64(0.0)),$logical10809?true:!((this.v_d!=null)))?0.0:$get10810(this.v_d,shared_i_1530));
return NaN;}
outline_N(shared_c_1538:f64=NaN,shared_a_1539:f64=1.0):void{let shared_src_1541:Uint32Array=this.v_c.slice();let shared_w_1543:f64=this.v_w;let shared_h_1545:f64=this.v_h;let shared_fn_1547:bool=false;
{let shared_y_1549:f64=0.0;for(;(shared_y_1549 < f64(shared_h_1545));shared_y_1549++){let shared_x_1551:f64=0.0;for(;(shared_x_1551 < f64(shared_w_1543));shared_x_1551++){let shared_i_1553:f64=(f64((f64(shared_y_1549) * f64(shared_w_1543))) + f64(shared_x_1551));
if(truth($get10811(shared_src_1541,shared_i_1553)))continue;
let shared_l_1555:f64=($logical10813=(shared_x_1551 > f64(0.0)),$logical10813?$get10812(shared_src_1541,(f64(shared_i_1553) - f64(1.0))):0.0);let shared_r_1557:f64=($logical10815=(shared_x_1551 < f64((f64(shared_w_1543) - f64(1.0)))),$logical10815?$get10814(shared_src_1541,(f64(shared_i_1553) + f64(1.0))):0.0);let shared_u_1559:f64=($logical10817=(shared_y_1549 > f64(0.0)),$logical10817?$get10816(shared_src_1541,(f64(shared_i_1553) - f64(shared_w_1543))):0.0);let shared_d_1561:f64=($logical10819=(shared_y_1549 < f64((f64(shared_h_1545) - f64(1.0)))),$logical10819?$get10818(shared_src_1541,(f64(shared_i_1553) + f64(shared_w_1543))):0.0);
if(!(truth((($logical10822=($logical10821=($logical10820=shared_l_1555,truth($logical10820)?$logical10820:shared_r_1557),truth($logical10821)?$logical10821:shared_u_1559),truth($logical10822)?$logical10822:shared_d_1561)))))continue;
let shared_col_1563:f64=shared_c_1538;
if(truth(shared_col_1563))((($store10823(this.v_c,shared_i_1553,shared_col_1563)) , ($store10824(this.v_a,shared_i_1553,shared_a_1539))) , ($store10825(this.v_tag,shared_i_1553,255.0)));}}}}
outline_F(shared_c_1571:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0),shared_a_1572:f64=1.0):void{let shared_src_1574:Uint32Array=this.v_c.slice();let shared_w_1576:f64=this.v_w;let shared_h_1578:f64=this.v_h;let shared_fn_1580:bool=true;
{let shared_y_1582:f64=0.0;for(;(shared_y_1582 < f64(shared_h_1578));shared_y_1582++){let shared_x_1584:f64=0.0;for(;(shared_x_1584 < f64(shared_w_1576));shared_x_1584++){let shared_i_1586:f64=(f64((f64(shared_y_1582) * f64(shared_w_1576))) + f64(shared_x_1584));
if(truth($get10826(shared_src_1574,shared_i_1586)))continue;
let shared_l_1588:f64=($logical10828=(shared_x_1584 > f64(0.0)),$logical10828?$get10827(shared_src_1574,(f64(shared_i_1586) - f64(1.0))):0.0);let shared_r_1590:f64=($logical10830=(shared_x_1584 < f64((f64(shared_w_1576) - f64(1.0)))),$logical10830?$get10829(shared_src_1574,(f64(shared_i_1586) + f64(1.0))):0.0);let shared_u_1592:f64=($logical10832=(shared_y_1582 > f64(0.0)),$logical10832?$get10831(shared_src_1574,(f64(shared_i_1586) - f64(shared_w_1576))):0.0);let shared_d_1594:f64=($logical10834=(shared_y_1582 < f64((f64(shared_h_1578) - f64(1.0)))),$logical10834?$get10833(shared_src_1574,(f64(shared_i_1586) + f64(shared_w_1576))):0.0);
if(!(truth((($logical10837=($logical10836=($logical10835=shared_l_1588,truth($logical10835)?$logical10835:shared_r_1590),truth($logical10836)?$logical10836:shared_u_1592),truth($logical10837)?$logical10837:shared_d_1594)))))continue;
let shared_col_1596:f64=shared_c_1571((f64(this.v_x0) + f64(shared_x_1584)),(f64(this.v_y0) + f64(shared_y_1582)),(f64(((truth(shared_l_1588)?1.0:0.0))) - f64(((truth(shared_r_1590)?1.0:0.0)))),(f64(((truth(shared_u_1592)?1.0:0.0))) - f64(((truth(shared_d_1594)?1.0:0.0)))));
if(truth(shared_col_1596))((($store10838(this.v_c,shared_i_1586,shared_col_1596)) , ($store10839(this.v_a,shared_i_1586,shared_a_1572))) , ($store10840(this.v_tag,shared_i_1586,255.0)));}}}}
recolor(shared_fn_1603:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)>(0)):void{{let shared_i_1605:f64=0.0;for(;(shared_i_1605 < f64((f64(this.v_w) * f64(this.v_h))));shared_i_1605++){if(!(truth($get10841(this.v_c,shared_i_1605))))continue;
$store10846(this.v_c,shared_i_1605,($logical10845=shared_fn_1603((f64(this.v_x0) + f64(((f64(shared_i_1605) % f64(this.v_w))))),(f64(this.v_y0) + f64((f64(i32(i64(((f64(shared_i_1605) / f64(this.v_w)))))|i32(i64(0.0)))))),$get10842(this.v_c,shared_i_1605),$get10843(this.v_a,shared_i_1605),$get10844(this.v_tag,shared_i_1605)),truth($logical10845)?$logical10845:0.0));}}}
draw(shared_p_1614:Writer=changetype<Writer>(0),shared_fade_1615:f64=1.0,shared_dx_1616:f64=0.0,shared_dy_1617:f64=0.0):void{let shared_X_1619:f64=(f64(this.v_x0) + f64(round(shared_dx_1616)));let shared_Y_1621:f64=(f64(this.v_y0) + f64(round(shared_dy_1617)));
{let shared_y_1623:f64=0.0;for(;(shared_y_1623 < f64(this.v_h));shared_y_1623++){let shared_x_1625:f64=0.0;for(;(shared_x_1625 < f64(this.v_w));shared_x_1625++){let shared_i_1627:f64=(f64((f64(shared_y_1623) * f64(this.v_w))) + f64(shared_x_1625));let shared_c_1629:f64=$get10847(this.v_c,shared_i_1627);
if(!(truth(shared_c_1629)))continue;
let shared_a_1631:f64=$get10848(this.v_a,shared_i_1627);
if((shared_a_1631 >= f64(0.999)))shared_p_1614.dot((f64(shared_X_1619) + f64(shared_x_1625)),(f64(shared_Y_1621) + f64(shared_y_1623)),shared_c_1629,shared_fade_1615);else shared_p_1614.blend((f64(shared_X_1619) + f64(shared_x_1625)),(f64(shared_Y_1621) + f64(shared_y_1623)),shared_c_1629,(f64(shared_a_1631) * f64(shared_fade_1615)));}}}}
clear():Record1839{this.v_c.fill(colorBits(0.0));
this.v_tag.fill(u8(0.0));
(this.v_d = null);
return this;
return changetype<Record1839>(0);}}
class Record1859{v_seed:f64=NaN;v_palette:Array<f64>=changetype<Array<f64>>(0);v_hop:f64=NaN;}
class support_Class619{v_list:Array<Record2732|null>=changetype<Array<Record2732|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2697=$object10867()){(this.v_list = []);
(this.v_ground = ($nullish10868=support_opts_625.v_ground,($nullish10868==null?(support_fn628):$nullish10868)));}
add(support_b_635:Record2732|null=changetype<Record2732>(0)):void{let support_life_637:f64=($nullish10850=support_b_635!.v_life,(isNaN($nullish10850)?1.0:$nullish10850));
this.v_list.push($object10851(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2732|null=$get10853(this.v_list,support_i_649);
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
if(($logical10855=($logical10854=(support_b_651!.v_g <= f64(0.0)),$logical10854?true:(support_b_651!.v_y < f64(support_floor_653))),$logical10855?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical10856=(support_b_651!.v_bounce > f64(0.0)),$logical10856?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items10857=this.v_list;for(let $i10858:i32=0;$i10858<$items10857.length;$i10858++){let support_b_663:Record2732|null=$items10857[$i10858];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array10860(((($nullish10861=support_b_663!.v_ramp,($nullish10861==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish10861))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get10862(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get10863(support_R_673,(f64(support_n_675) - f64(1.0))):$get10864(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get10865(support_R_673,(f64(support_n_675) - f64(3.0))):$get10866(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2675{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2687{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1416{v_ax:f64=NaN;v_ay:f64=NaN;v_sx:f64=NaN;v_sy:f64=NaN;v_rot:f64=NaN;v_flip:bool=false;has_v_flip:bool=false;}
class Record5655{}
class Record2732{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2697{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical10522:bool=false;
let $logical10531:f64=NaN;
let $logical10532:f64=NaN;
let $logical10551:bool=false;
let $nullish10559:f64=NaN;
let $nullish10560:f64=NaN;
let $logical10561:bool=false;
let $logical10562:bool=false;
let $logical10563:bool=false;
let $logical10564:bool=false;
let $logical10566:bool=false;
let $logical10568:bool=false;
let $logical10569:bool=false;
let $logical10578:f64=NaN;
let $logical10587:bool=false;
let $logical10592:bool=false;
let $logical10596:bool=false;
let $logical10597:bool=false;
let $logical10598:bool=false;
let $logical10600:bool=false;
let $logical10601:bool=false;
let $logical10602:bool=false;
let $logical10603:bool=false;
let $logical10605:bool=false;
let $logical10607:bool=false;
let $logical10608:bool=false;
let $logical10611:bool=false;
let $logical10612:bool=false;
let $logical10613:bool=false;
let $logical10614:bool=false;
let $logical10615:bool=false;
let $logical10616:bool=false;
let $logical10617:bool=false;
let $logical10618:bool=false;
let $logical10619:bool=false;
let $logical10621:bool=false;
let $logical10622:bool=false;
let $logical10623:bool=false;
let $logical10624:bool=false;
let $logical10636:bool=false;
let $logical10647:f64=NaN;
let $logical10648:bool=false;
let $logical10649:bool=false;
let $logical10655:bool=false;
let $logical10656:f64=NaN;
let $logical10677:bool=false;
let $logical10684:bool=false;
let $logical10686:bool=false;
let $logical10687:bool=false;
let $logical10701:bool=false;
let $logical10703:bool=false;
let $logical10704:bool=false;
let $logical10708:bool=false;
let $logical10711:bool=false;
let $logical10717:bool=false;
let $logical10720:bool=false;
let $logical10725:bool=false;
let $logical10726:bool=false;
let $logical10737:bool=false;
let $logical10738:bool=false;
let $logical10739:bool=false;
let $logical10740:bool=false;
let $logical10747:bool=false;
let $logical10748:bool=false;
let $logical10775:bool=false;
let $logical10776:bool=false;
let $logical10778:bool=false;
let $logical10781:bool=false;
let $logical10782:bool=false;
let $logical10783:bool=false;
let $logical10785:bool=false;
let $logical10787:bool=false;
let $logical10789:bool=false;
let $logical10791:bool=false;
let $logical10798:bool=false;
let $logical10800:bool=false;
let $logical10802:f64=NaN;
let $logical10807:f64=NaN;
let $logical10809:bool=false;
let $logical10813:bool=false;
let $logical10815:bool=false;
let $logical10817:bool=false;
let $logical10819:bool=false;
let $logical10820:f64=NaN;
let $logical10821:f64=NaN;
let $logical10822:f64=NaN;
let $logical10828:bool=false;
let $logical10830:bool=false;
let $logical10832:bool=false;
let $logical10834:bool=false;
let $logical10835:f64=NaN;
let $logical10836:f64=NaN;
let $logical10837:f64=NaN;
let $logical10845:f64=NaN;
let $nullish10850:f64=NaN;
let $logical10854:bool=false;
let $logical10855:bool=false;
let $logical10856:bool=false;
let $nullish10859:Array<f64>=changetype<Array<f64>>(0);
let $nullish10861:Array<f64>=changetype<Array<f64>>(0);
let $nullish10868:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_hp_2025:f64=NaN;
let scene_R_2023:f64=NaN;
let scene_P_2019:Record1890=changetype<Record1890>(0);
let scene_C_2017:Array<f64>=changetype<Array<f64>>(0);
let scene_p_2011:Writer=changetype<Writer>(0);
let scene_yb_1911:f64=NaN;
let scene_P_1909:Record1890=changetype<Record1890>(0);
let scene_C_1907:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1901:Writer=changetype<Writer>(0);
let scene_lit_1761:((a0:f64,a1:f64,a2:f64)=>bool)=changetype<((a0:f64,a1:f64,a2:f64)=>bool)>(0);
let scene_ly_1759:f64=NaN;
let scene_lx_1757:f64=NaN;
let scene_cy_1755:f64=NaN;
let scene_cx_1753:f64=NaN;
let scene_yb_1749:f64=NaN;
let scene_P_1747:Record1890=changetype<Record1890>(0);
let scene_C_1746:Array<f64>=changetype<Array<f64>>(0);
let shared_sn_1462:f64=NaN;
let shared_cs_1460:f64=NaN;
let shared_col_1445:((a0:string)=>f64)=changetype<((a0:string)=>f64)>(0);
let shared_W_1441:f64=NaN;
let shared_H_1439:f64=NaN;
let shared_flip_1437:bool=false;
let shared_sy_1433:f64=NaN;
let shared_sx_1431:f64=NaN;
let shared_ay_1429:f64=NaN;
let shared_ax_1427:f64=NaN;
let shared_Y_1425:f64=NaN;
let shared_X_1424:f64=NaN;
let shared_pal_1423:Array<f64>=changetype<Array<f64>>(0);
let shared_rows_1422:Array<string>=changetype<Array<string>>(0);
let shared_n_1386:f64=NaN;
let shared_a_1371:f64=NaN;
let shared_c_1370:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_pts_1369:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_n_1335:f64=NaN;
let shared_a_1320:f64=NaN;
let shared_c_1319:f64=NaN;
let shared_pts_1318:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_y_1298:f64=NaN;
let shared_x_1296:f64=NaN;
let shared_rr_1294:f64=NaN;
let shared_u_1292:f64=NaN;
let shared_a_1274:f64=NaN;
let shared_c_1273:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_y_1250:f64=NaN;
let shared_x_1248:f64=NaN;
let shared_rr_1246:f64=NaN;
let shared_u_1244:f64=NaN;
let shared_a_1226:f64=NaN;
let shared_c_1225:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_y_1202:f64=NaN;
let shared_x_1200:f64=NaN;
let shared_rr_1198:f64=NaN;
let shared_a_1178:f64=NaN;
let shared_c_1177:f64=NaN;
let shared_y_1154:f64=NaN;
let shared_x_1152:f64=NaN;
let shared_rr_1150:f64=NaN;
let shared_a_1130:f64=NaN;
let shared_c_1129:f64=NaN;
let shared_a_1062:f64=NaN;
let shared_c_1061:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_ry_1060:f64=NaN;
let shared_rx_1059:f64=NaN;
let shared_cy_1058:f64=NaN;
let shared_cx_1057:f64=NaN;
let shared_a_1032:f64=NaN;
let shared_c_1031:f64=NaN;
let shared_ry_1030:f64=NaN;
let shared_rx_1029:f64=NaN;
let shared_cy_1028:f64=NaN;
let shared_cx_1027:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical10522=(numbers_t_415 <= f64(numbers_t0_416)),$logical10522?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array10523((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object10524()):Array<Array<f64>|null>{const $bind10525:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind10525.v_jag)?0.22:$bind10525.v_jag);let shape_depth_485:f64=(isNaN($bind10525.v_depth)?5.0:$bind10525.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get10526(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind10528:Array<f64>|null=$get10527(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind10528![0];let shape_ay_498:f64=$bind10528![1];const $bind10530:Array<f64>|null=$get10529(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind10530![0];let shape_by_503:f64=$bind10530![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push10534(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical10531=shape_L_509,truth($logical10531)?$logical10531:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical10532=shape_L_509,truth($logical10532)?$logical10532:1.0)))))) * f64(shape_off_511))))],$get10533(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object10535()):Array<Array<Array<f64>|null>>{const $bind10536:Record514=$arg2;let shape_count_521:f64=(isNaN($bind10536.v_count)?3.0:$bind10536.v_count);let shape_len_523:f64=(isNaN($bind10536.v_len)?20.0:$bind10536.v_len);let shape_jag_525:f64=(isNaN($bind10536.v_jag)?0.3:$bind10536.v_jag);let shape_spread_527:f64=(isNaN($bind10536.v_spread)?0.9:$bind10536.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind10538:Array<f64>|null=$get10537(shape_path_519,shape_i_533);let shape_x_536:f64=$bind10538![0];let shape_y_538:f64=$bind10538![1];const $bind10540:Array<f64>|null=$get10539(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind10540![0];let shape_py_543:f64=$bind10540![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object10541(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from10546(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array10548((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get10549(support_R_707,(f64(support_n_709) - f64(2.0))):$get10550(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical10551=(support_r_739 <= f64(0.0)),$logical10551?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array10552((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get10553(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get10554(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get10555(support_R_750,(f64(support_n_752) - f64(3.0))):$get10556(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record3518=$object10557()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array10558((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish10559=support_opts_786.v_a,(isNaN($nullish10559)?1.0:$nullish10559));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish10560=support_opts_786.v_glint,(isNaN($nullish10560)?-(1.0):$nullish10560));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical10564=($logical10562=($logical10561=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical10561?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical10562?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical10564?true:(($logical10563=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical10563?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get10565(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical10566=(support_glint_805 >= f64(0.0)),$logical10566?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get10567(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical10569=($logical10568=(support_u_816 >= f64(0.0)),$logical10568?(support_u_816 <= f64(1.0)):false),$logical10569?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn846(shared_t_847:f64=NaN,shared_D_848:f64=NaN,shared_seed_849:f64=1.0):f64{return wrap((f64(shared_t_847) + f64((f64((f64(((f64(shared_seed_849) - f64(1.0)))) * f64(0.618))) * f64(shared_D_848)))),shared_D_848);
return NaN;}
function shared_curve_836(shared_x_855:f64=NaN,shared_list_856:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{if((shared_x_855 <= f64($get10570($get10571(shared_list_856,0.0),0.0))))return $get10572($get10573(shared_list_856,0.0),1.0);
{let shared_i_858:f64=1.0;for(;(shared_i_858 < f64(shared_list_856.length));shared_i_858++){const $bind10575:Array<f64>|null=$get10574(shared_list_856,(f64(shared_i_858) - f64(1.0)));let shared_x0_861:f64=$bind10575![0];let shared_v0_863:f64=$bind10575![1];const $bind10577:Array<f64>|null=$get10576(shared_list_856,shared_i_858);let shared_x1_866:f64=$bind10577![0];let shared_v1_868:f64=$bind10577![1];
if((shared_x_855 <= f64(shared_x1_866))){let shared_u_870:f64=(f64(((f64(shared_x_855) - f64(shared_x0_861)))) / f64((($logical10578=(f64(shared_x1_866) - f64(shared_x0_861)),truth($logical10578)?$logical10578:1.0))));
return (f64(shared_v0_863) + f64((f64((f64((f64(((f64(shared_v1_868) - f64(shared_v0_863)))) * f64(shared_u_870))) * f64(shared_u_870))) * f64(((f64(3.0) - f64((f64(2.0) * f64(shared_u_870)))))))));}}}
return $get10579($get10580(shared_list_856,(f64(shared_list_856.length) - f64(1.0))),1.0);
return NaN;}
function shared_fn880(shared_t_881:f64=NaN,shared_D_882:f64=NaN,shared_F_883:f64=NaN,shared_off_884:f64=0.0,shared_seed_885:f64=0.0):f64{return tileNoise((f64((f64(((f64(shared_t_881) / f64(shared_D_882)))) * f64(shared_F_883))) + f64(shared_off_884)),0.5,shared_F_883,0.0,shared_seed_885);
return NaN;}
function shared_fn893(shared_age_894:f64=NaN,shared_hz_895:f64=NaN,shared_damp_896:f64=NaN):f64{return (((shared_age_894 < f64(0.0))?0.0:(f64(exp((f64(-(shared_age_894)) * f64(shared_damp_896)))) * f64(cos((f64((f64(shared_age_894) * f64(shared_hz_895))) * f64(TAU)))))));
return NaN;}
function shared_toss_838(shared_x_907:f64=NaN,shared_y_908:f64=NaN,shared_vx_909:f64=NaN,shared_vy_910:f64=NaN,shared_age_911:f64=NaN,shared_g_912:f64=NaN,shared_floor_913:f64=0.0):Record4108{let shared_tl_915:f64=((shared_g_912 > f64(0.0))?(f64(((f64(-(shared_vy_910)) + f64(Math.sqrt(Math.max(0.0,(f64((f64(shared_vy_910) * f64(shared_vy_910))) + f64((f64((f64(2.0) * f64(shared_g_912))) * f64(((f64(shared_floor_913) - f64(shared_y_908))))))))))))) / f64(shared_g_912)):Infinity);
if((shared_age_911 < f64(shared_tl_915)))return $object10581((f64(shared_x_907) + f64((f64(shared_vx_909) * f64(shared_age_911)))),(f64((f64(shared_y_908) + f64((f64(shared_vy_910) * f64(shared_age_911))))) + f64((f64((f64((f64(0.5) * f64(shared_g_912))) * f64(shared_age_911))) * f64(shared_age_911)))),shared_vx_909,(f64(shared_vy_910) + f64((f64(shared_g_912) * f64(shared_age_911)))),false,shared_tl_915,(f64(shared_x_907) + f64((f64(shared_vx_909) * f64(shared_tl_915)))));
return $object10582((f64(shared_x_907) + f64((f64(shared_vx_909) * f64(shared_tl_915)))),shared_floor_913,0.0,0.0,true,shared_tl_915,(f64(shared_x_907) + f64((f64(shared_vx_909) * f64(shared_tl_915)))));
return changetype<Record4108>(0);}
function shared_fn1038(shared_x_1039:f64=NaN,shared_y_1040:f64=NaN,shared_o_1041:Record1773=changetype<Record1773>(0)):f64{let shared_nx_1043:f64=(f64(((f64(shared_x_1039) - f64(shared_cx_1027)))) / f64(shared_rx_1029));let shared_ny_1045:f64=(f64(((f64(shared_y_1040) - f64(shared_cy_1028)))) / f64(shared_ry_1030));
if(((f64((f64(shared_nx_1043) * f64(shared_nx_1043))) + f64((f64(shared_ny_1045) * f64(shared_ny_1045)))) > f64(1.0)))return 0.0;
(shared_o_1041.v_a = shared_a_1032);
return shared_c_1031;
return NaN;}
function shared_fn1068(shared_x_1069:f64=NaN,shared_y_1070:f64=NaN,shared_o_1071:Record1773=changetype<Record1773>(0)):f64{let shared_nx_1073:f64=(f64(((f64(shared_x_1069) - f64(shared_cx_1057)))) / f64(shared_rx_1059));let shared_ny_1075:f64=(f64(((f64(shared_y_1070) - f64(shared_cy_1058)))) / f64(shared_ry_1060));
if(((f64((f64(shared_nx_1073) * f64(shared_nx_1073))) + f64((f64(shared_ny_1075) * f64(shared_ny_1075)))) > f64(1.0)))return 0.0;
(shared_o_1071.v_a = shared_a_1062);
return shared_c_1061(shared_nx_1073,shared_ny_1075);
return NaN;}
function shared_fn1160(shared_px_1161:f64=NaN,shared_py_1162:f64=NaN,shared_o_1163:Record1773=changetype<Record1773>(0)):f64{let shared_d_1165:f64=(f64(hypot((f64(shared_px_1161) - f64(shared_x_1152)),(f64(shared_py_1162) - f64(shared_y_1154)))) / f64(shared_rr_1150));
(shared_o_1163.v_a = shared_a_1130);
return ((shared_d_1165 > f64(1.0))?0.0:shared_c_1129);
return NaN;}
function shared_fn1208(shared_px_1209:f64=NaN,shared_py_1210:f64=NaN,shared_o_1211:Record1773=changetype<Record1773>(0)):f64{let shared_d_1213:f64=(f64(hypot((f64(shared_px_1209) - f64(shared_x_1200)),(f64(shared_py_1210) - f64(shared_y_1202)))) / f64(shared_rr_1198));
(shared_o_1211.v_a = shared_a_1178);
return ((shared_d_1213 > f64(1.0))?0.0:shared_c_1177);
return NaN;}
function shared_fn1256(shared_px_1257:f64=NaN,shared_py_1258:f64=NaN,shared_o_1259:Record1773=changetype<Record1773>(0)):f64{let shared_d_1261:f64=(f64(hypot((f64(shared_px_1257) - f64(shared_x_1248)),(f64(shared_py_1258) - f64(shared_y_1250)))) / f64(shared_rr_1246));
(shared_o_1259.v_a = shared_a_1226);
return ((shared_d_1261 > f64(1.0))?0.0:shared_c_1225(shared_u_1244,shared_d_1261));
return NaN;}
function shared_fn1304(shared_px_1305:f64=NaN,shared_py_1306:f64=NaN,shared_o_1307:Record1773=changetype<Record1773>(0)):f64{let shared_d_1309:f64=(f64(hypot((f64(shared_px_1305) - f64(shared_x_1296)),(f64(shared_py_1306) - f64(shared_y_1298)))) / f64(shared_rr_1294));
(shared_o_1307.v_a = shared_a_1274);
return ((shared_d_1309 > f64(1.0))?0.0:shared_c_1273(shared_u_1292,shared_d_1309));
return NaN;}
function shared_fn1341(shared_x_1342:f64=NaN,shared_y_1343:f64=NaN,shared_o_1344:Record1773=changetype<Record1773>(0)):f64{let shared_inside_1346:bool=false;
{let shared_i_1348:f64=0.0;let shared_j_1350:f64=(f64(shared_n_1335) - f64(1.0));for(;(shared_i_1348 < f64(shared_n_1335));(shared_j_1350 = shared_i_1348++)){const $bind10584:Array<f64>|null=$get10583(shared_pts_1318,shared_i_1348);let shared_xi_1353:f64=$bind10584![0];let shared_yi_1355:f64=$bind10584![1];const $bind10586:Array<f64>|null=$get10585(shared_pts_1318,shared_j_1350);let shared_xj_1358:f64=$bind10586![0];let shared_yj_1360:f64=$bind10586![1];
if(($logical10587=((shared_yi_1355 > f64(shared_y_1343)) != (shared_yj_1360 > f64(shared_y_1343))),$logical10587?(shared_x_1342 < f64((f64((f64(((f64(((f64(shared_xj_1358) - f64(shared_xi_1353)))) * f64(((f64(shared_y_1343) - f64(shared_yi_1355))))))) / f64(((f64(shared_yj_1360) - f64(shared_yi_1355)))))) + f64(shared_xi_1353)))):false))(shared_inside_1346 = !(shared_inside_1346));}}
(shared_o_1344.v_a = shared_a_1320);
return (shared_inside_1346?(shared_c_1319):0.0);
return NaN;}
function shared_fn1392(shared_x_1393:f64=NaN,shared_y_1394:f64=NaN,shared_o_1395:Record1773=changetype<Record1773>(0)):f64{let shared_inside_1397:bool=false;
{let shared_i_1399:f64=0.0;let shared_j_1401:f64=(f64(shared_n_1386) - f64(1.0));for(;(shared_i_1399 < f64(shared_n_1386));(shared_j_1401 = shared_i_1399++)){const $bind10589:Array<f64>|null=$get10588(shared_pts_1369,shared_i_1399);let shared_xi_1404:f64=$bind10589![0];let shared_yi_1406:f64=$bind10589![1];const $bind10591:Array<f64>|null=$get10590(shared_pts_1369,shared_j_1401);let shared_xj_1409:f64=$bind10591![0];let shared_yj_1411:f64=$bind10591![1];
if(($logical10592=((shared_yi_1406 > f64(shared_y_1394)) != (shared_yj_1411 > f64(shared_y_1394))),$logical10592?(shared_x_1393 < f64((f64((f64(((f64(((f64(shared_xj_1409) - f64(shared_xi_1404)))) * f64(((f64(shared_y_1394) - f64(shared_yi_1406))))))) / f64(((f64(shared_yj_1411) - f64(shared_yi_1406)))))) + f64(shared_xi_1404)))):false))(shared_inside_1397 = !(shared_inside_1397));}}
(shared_o_1395.v_a = shared_a_1371);
return (shared_inside_1397?(shared_c_1370(shared_x_1393,shared_y_1394)):0.0);
return NaN;}
function shared_fn1449(shared_ch_1450:string=""):f64{return (isNaN($get10594(shared_pal_1423,shared_ch_1450))?0.0:hex($get10595(shared_pal_1423,shared_ch_1450)));
return NaN;}
function shared_fn1469(shared_x_1470:f64=NaN,shared_y_1471:f64=NaN,$arg2:Record1773=changetype<Record1773>(0)):f64{let shared_dx_1473:f64=(f64(shared_x_1470) - f64(shared_X_1424));let shared_dy_1475:f64=(f64(shared_y_1471) - f64(shared_Y_1425));let shared_u_1477:f64=(f64(((f64((f64(shared_dx_1473) * f64(shared_cs_1460))) + f64((f64(shared_dy_1475) * f64(shared_sn_1462)))))) / f64(shared_sx_1431));let shared_v_1479:f64=(f64(((f64((f64(-(shared_dx_1473)) * f64(shared_sn_1462))) + f64((f64(shared_dy_1475) * f64(shared_cs_1460)))))) / f64(shared_sy_1433));
let shared_q_1481:f64=Math.floor((f64(shared_ax_1427) + f64(shared_u_1477)));let shared_r_1483:f64=Math.floor((f64(shared_ay_1429) + f64(shared_v_1479)));
if(($logical10598=($logical10597=($logical10596=(shared_q_1481 < f64(0.0)),$logical10596?true:(shared_r_1483 < f64(0.0))),$logical10597?true:(shared_q_1481 >= f64(shared_W_1441))),$logical10598?true:(shared_r_1483 >= f64(shared_H_1439))))return 0.0;
if(shared_flip_1437)(shared_q_1481 = (f64((f64(shared_W_1441) - f64(1.0))) - f64(shared_q_1481)));
let shared_ch_1485:string=$get10599(shared_rows_1422,shared_r_1483)[i32(shared_q_1481)];
return (($logical10600=(shared_ch_1485 == "."),$logical10600?true:(shared_ch_1485 == " "))?0.0:shared_col_1445(shared_ch_1485));
return NaN;}
function scene_pose_1638(scene_t_1684:f64=NaN,scene_hop_1685:f64=NaN):Record1890{let scene_age_1687:f64=wrap((f64(scene_t_1684) - f64(scene_T_LAND_1666)),scene_D_1658);
let scene_s_1689:f64=NaN;let scene_by_1691:f64=0.0;let scene_lean_1693:f64=0.0;let scene_round_1695:f64=0.1;let scene_q_1697:f64=-(1.0);
if(($logical10601=(scene_t_1684 >= f64(scene_T_LIFT_1664)),$logical10601?(scene_t_1684 < f64(scene_T_LAND_1666)):false)){(scene_q_1697 = (f64(((f64(scene_t_1684) - f64(scene_T_LIFT_1664)))) / f64(((f64(scene_T_LAND_1666) - f64(scene_T_LIFT_1664))))));
(scene_by_1691 = (f64((f64((f64(-(scene_hop_1685)) * f64(4.0))) * f64(scene_q_1697))) * f64(((f64(1.0) - f64(scene_q_1697))))));
(scene_s_1689 = shared_curve_836(scene_q_1697,[[0.0,0.36],[0.4,0.02],[0.55,-(0.05)],[0.85,0.08],[1.0,0.16]]));
(scene_round_1695 = (f64(0.1) + f64((f64((f64(0.8) * f64(smooth(0.0,0.16,scene_q_1697)))) * f64(((f64(1.0) - f64(smooth(0.86,1.0,scene_q_1697)))))))));}else if(($logical10602=(scene_t_1684 >= f64(scene_T_UP_1662)),$logical10602?(scene_t_1684 < f64(scene_T_LIFT_1664)):false))(scene_s_1689 = lerp(-(0.3),0.36,ease_outCubic(numbers_seg_397(scene_t_1684,scene_T_UP_1662,scene_T_LIFT_1664))));else if(($logical10603=(scene_t_1684 >= f64(scene_T_SQ_1660)),$logical10603?(scene_t_1684 < f64(scene_T_UP_1662)):false)){let scene_u_1699:f64=numbers_seg_397(scene_t_1684,scene_T_SQ_1660,scene_T_UP_1662);
(scene_s_1689 = (f64((f64(-(0.3)) * f64(ease_inOutSine(scene_u_1699)))) + f64((f64((f64(0.018) * f64(sin((f64((f64(scene_t_1684) * f64(TAU))) * f64(16.0)))))) * f64(smooth(0.55,1.0,scene_u_1699))))));}else {(scene_s_1689 = ((scene_age_1687 < f64(0.06))?-(0.46):(f64(-(0.46)) * f64(shared_spring_887((f64(scene_age_1687) - f64(0.06)),2.1,4.6)))));
(scene_lean_1693 = (f64((f64(0.07) * f64(exp((f64(-(scene_age_1687)) * f64(4.0)))))) * f64(sin((f64((f64(scene_age_1687) * f64(TAU))) * f64(1.9))))));
if((scene_t_1684 < f64(scene_T_SQ_1660)))(scene_s_1689 += (f64(0.02) * f64(sin((f64(((f64(scene_t_1684) / f64(scene_T_SQ_1660)))) * f64(TAU))))));}
return $object10604(scene_s_1689,scene_by_1691,scene_lean_1693,scene_round_1695,scene_q_1697,scene_age_1687,(f64(scene_W0_1670) / f64(Math.sqrt((f64(1.0) + f64(scene_s_1689))))),(f64(scene_H0_1672) * f64(((f64(1.0) + f64(scene_s_1689))))));
return changetype<Record1890>(0);}
function scene_halfW_1640(scene_v_1705:f64=NaN,scene_P_1706:Record1890=changetype<Record1890>(0)):f64{if(($logical10605=(scene_v_1705 < f64(0.0)),$logical10605?true:(scene_v_1705 > f64(1.0))))return -(1.0);
const $bind10606:Record1890=scene_P_1706;let scene_W_1709:f64=$bind10606.v_W;let scene_H_1711:f64=$bind10606.v_H;let scene_round_1713:f64=$bind10606.v_round;
if((scene_v_1705 >= f64(scene_VC_1674))){let scene_q_1715:f64=(f64(((f64(scene_v_1705) - f64(scene_VC_1674)))) / f64(((f64(1.0) - f64(scene_VC_1674)))));
return (f64(((f64(scene_W_1709) / f64(2.0)))) * f64(Math.sqrt((f64(1.0) - f64((f64(scene_q_1715) * f64(scene_q_1715)))))));}
let scene_q_1717:f64=(f64(((f64(scene_VC_1674) - f64(scene_v_1705)))) / f64(scene_VC_1674));let scene_hb_1719:f64=(f64(scene_v_1705) * f64(scene_H_1711));let scene_rc_1721:f64=3.0;
let scene_hw_1723:f64=(f64(((f64(scene_W_1709) / f64(2.0)))) * f64(Math.sqrt(Math.max(0.0,(f64(1.0) - f64((f64((f64(scene_round_1713) * f64(scene_q_1717))) * f64(scene_q_1717))))))));
if((scene_hb_1719 < f64(scene_rc_1721)))(scene_hw_1723 -= (f64(scene_rc_1721) - f64(Math.sqrt((f64((f64(scene_rc_1721) * f64(scene_rc_1721))) - f64(pow(((f64(scene_rc_1721) - f64(scene_hb_1719))),2.0)))))));
return scene_hw_1723;
return NaN;}
function scene_fn1731(scene_P_1732:Record1890=changetype<Record1890>(0),scene_x_1733:f64=NaN,scene_y_1734:f64=NaN):bool{let scene_v_1736:f64=(f64(((f64((f64(scene_P_1732.v_by) - f64(1.0))) - f64(scene_y_1734)))) / f64(scene_P_1732.v_H));let scene_hw_1738:f64=scene_halfW_1640(scene_v_1736,scene_P_1732);
return ($logical10607=(scene_hw_1738 >= f64(0.0)),$logical10607?(Math.abs((f64(scene_x_1733) - f64((f64((f64(scene_P_1732.v_lean) * f64(scene_v_1736))) * f64(scene_P_1732.v_H))))) <= f64(scene_hw_1738)):false);
return false;}
function scene_body_1642(scene_g_1745:Record1839=changetype<Record1839>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:Record1890=changetype<Record1890>(0)):void{scene_C_1746=$arg1;scene_P_1747=$arg2;scene_yb_1749=(f64(scene_P_1747.v_by) - f64(1.0));let scene_half_1751:f64=(f64((f64(scene_P_1747.v_W) / f64(2.0))) + f64(3.0));
scene_cx_1753=(f64((f64(scene_P_1747.v_lean) * f64(0.45))) * f64(scene_P_1747.v_H));scene_cy_1755=(f64(scene_yb_1749) - f64((f64(scene_P_1747.v_H) * f64(0.5))));scene_lx_1757=(f64(scene_cx_1753) - f64((f64(scene_P_1747.v_W) * f64(0.24))));scene_ly_1759=(f64(scene_cy_1755) - f64((f64(scene_P_1747.v_H) * f64(0.36))));
scene_lit_1761=scene_fn1767;
scene_g_1745.clear();
scene_g_1745.shade(-(scene_half_1751),(f64((f64(scene_yb_1749) - f64(scene_P_1747.v_H))) - f64(1.0)),scene_half_1751,scene_yb_1749,scene_fn1776);
let scene_hx_1787:f64=round((f64(scene_cx_1753) - f64((f64(scene_P_1747.v_W) * f64(0.27)))));let scene_hy_1789:f64=round((f64(scene_cy_1755) - f64((f64(scene_P_1747.v_H) * f64(0.14)))));
if(($logical10608=scene_inside_1725(scene_P_1747,(f64(scene_hx_1787) - f64(1.0)),scene_hy_1789),$logical10608?scene_inside_1725(scene_P_1747,(f64(scene_hx_1787) + f64(1.0)),(f64(scene_hy_1789) + f64(1.0))):false))(scene_g_1745.set(scene_hx_1787,scene_hy_1789,$get10609(scene_C_1746,6.0)) , scene_g_1745.set(scene_hx_1787,(f64(scene_hy_1789) + f64(1.0)),$get10610(scene_C_1746,5.0)));}
function scene_fn1767(scene_x_1768:f64=NaN,scene_y_1769:f64=NaN,scene_k_1770:f64=NaN):bool{return scene_inside_1725(scene_P_1747,(f64(scene_lx_1757) + f64((f64(((f64(scene_x_1768) - f64(scene_lx_1757)))) / f64(scene_k_1770)))),(f64(scene_ly_1759) + f64((f64(((f64(scene_y_1769) - f64(scene_ly_1759)))) / f64(scene_k_1770)))));
return false;}
function scene_fn1776(scene_x_1777:f64=NaN,scene_y_1778:f64=NaN,scene_o_1779:Record1773=changetype<Record1773>(0)):f64{if(!(scene_inside_1725(scene_P_1747,scene_x_1777,scene_y_1778)))return 0.0;
(scene_o_1779.v_t = 1.0);
(scene_o_1779.v_a = 0.92);
let scene_i_1781:f64=(scene_lit_1761(scene_x_1777,scene_y_1778,0.42)?5.0:(scene_lit_1761(scene_x_1777,scene_y_1778,0.7)?4.0:3.0));
let scene_v_1783:f64=(f64(((f64(scene_yb_1749) - f64(scene_y_1778)))) / f64(scene_P_1747.v_H));
if(($logical10611=(scene_v_1783 < f64(0.3)),$logical10611?scene_inside_1725(scene_P_1747,scene_x_1777,(f64(scene_y_1778) + f64(1.4))):false))(scene_i_1781 = (!(scene_inside_1725(scene_P_1747,scene_x_1777,(f64(scene_y_1778) + f64(2.4))))?5.0:((scene_v_1783 < f64(0.2))?4.0:scene_i_1781)));
if(!(scene_inside_1725(scene_P_1747,(f64(scene_x_1777) + f64(2.0)),(f64(scene_y_1778) + f64(2.4)))))(((scene_i_1781 = 2.0)) , ((scene_o_1779.v_a = 1.0)));
let scene_ang_1785:f64=atan2((f64(scene_y_1778) - f64(scene_cy_1755)),(f64(((f64(scene_x_1777) - f64(scene_cx_1753)))) * f64(((f64(scene_P_1747.v_H) / f64(scene_P_1747.v_W))))));
if(($logical10614=($logical10613=($logical10612=!(scene_inside_1725(scene_P_1747,(f64(scene_x_1777) - f64(1.6)),(f64(scene_y_1778) - f64(1.6)))),$logical10612?scene_inside_1725(scene_P_1747,(f64(scene_x_1777) - f64(0.7)),(f64(scene_y_1778) - f64(0.7))):false),$logical10613?(scene_ang_1785 > f64(-(2.75))):false),$logical10614?(scene_ang_1785 < f64(-(1.55))):false))(((scene_i_1781 = (($logical10615=(scene_ang_1785 > f64(-(2.45))),$logical10615?(scene_ang_1785 < f64(-(1.8))):false)?6.0:5.0))) , ((scene_o_1779.v_a = 1.0)));
if(($logical10619=($logical10618=($logical10617=($logical10616=(scene_i_1781 == 2.0),$logical10616?scene_inside_1725(scene_P_1747,(f64(scene_x_1777) + f64(1.0)),(f64(scene_y_1778) + f64(1.2))):false),$logical10617?!(scene_inside_1725(scene_P_1747,(f64(scene_x_1777) + f64(2.0)),(f64(scene_y_1778) + f64(2.4)))):false),$logical10618?(scene_ang_1785 > f64(0.3)):false),$logical10619?(scene_ang_1785 < f64(1.5)):false))(scene_i_1781 = 4.0);
return $get10620(scene_C_1746,scene_i_1781);
return NaN;}
function scene_face_1644(scene_g_1797:Record1839=changetype<Record1839>(0),scene_C_1798:Array<f64>=changetype<Array<f64>>(0),scene_P_1799:Record1890=changetype<Record1890>(0),scene_t_1800:f64=NaN):void{let scene_yb_1802:f64=(f64(scene_P_1799.v_by) - f64(1.0));let scene_ev_1804:f64=0.47;let scene_ey_1806:f64=round((f64(scene_yb_1802) - f64((f64(scene_P_1799.v_H) * f64(scene_ev_1804)))));let scene_ex_1808:f64=Math.max(3.0,round((f64(scene_P_1799.v_W) * f64(0.16))));let scene_xc_1810:f64=round((f64((f64(scene_P_1799.v_lean) * f64(scene_ev_1804))) * f64(scene_P_1799.v_H)));
let scene_air_1812:bool=(scene_P_1799.v_q >= f64(0.0));let scene_shut_1814:bool=($logical10621=(scene_P_1799.v_age < f64(0.16)),$logical10621?!(scene_air_1812):false);let scene_blink_1816:bool=($logical10622=(scene_t_1800 > f64(0.22)),$logical10622?(scene_t_1800 < f64(0.29)):false);
let scene_wind_1818:f64=(($logical10623=(scene_t_1800 >= f64(scene_T_SQ_1660)),$logical10623?(scene_t_1800 < f64(scene_T_LIFT_1664)):false)?numbers_seg_397(scene_t_1800,scene_T_SQ_1660,scene_T_UP_1662):0.0);let scene_look_1820:f64=(scene_air_1812?(((scene_P_1799.v_q < f64(0.45))?-(1.0):((scene_P_1799.v_q > f64(0.7))?1.0:0.0))):0.0);
let scene_eh_1822:f64=clamp(round((f64((f64((f64(4.0) * f64(((f64(1.0) + f64((f64(scene_P_1799.v_s) * f64(0.8)))))))) - f64((f64(scene_wind_1818) * f64(2.0))))) + f64(((($logical10624=scene_air_1812,$logical10624?(scene_P_1799.v_q < f64(0.6)):false)?1.0:0.0))))),1.0,5.0);
{const $items10625=[-(1.0),1.0];for(let $i10626:i32=0;$i10626<$items10625.length;$i10626++){let scene_side_1824:f64=$items10625[$i10626];{let scene_x_1826:f64=(f64((f64(scene_xc_1810) + f64((f64(scene_side_1824) * f64(scene_ex_1808))))) - f64((((scene_side_1824 > f64(0.0))?1.0:0.0))));
if(scene_shut_1814){let scene_a_1828:f64=((scene_side_1824 < f64(0.0))?0.0:1.0);let scene_b_1830:f64=(f64(1.0) - f64(scene_a_1828));
scene_g_1797.set((f64(scene_x_1826) + f64(scene_a_1828)),(f64(scene_ey_1806) - f64(1.0)),$get10627(scene_C_1798,0.0));
scene_g_1797.set((f64(scene_x_1826) + f64(scene_b_1830)),scene_ey_1806,$get10628(scene_C_1798,0.0));
scene_g_1797.set((f64(scene_x_1826) + f64(scene_a_1828)),(f64(scene_ey_1806) + f64(1.0)),$get10629(scene_C_1798,0.0));
continue;}
if(scene_blink_1816){scene_g_1797.set(scene_x_1826,(f64(scene_ey_1806) + f64(1.0)),$get10630(scene_C_1798,0.0));
scene_g_1797.set((f64(scene_x_1826) + f64(1.0)),(f64(scene_ey_1806) + f64(1.0)),$get10631(scene_C_1798,0.0));
continue;}
let scene_top_1832:f64=(f64((f64((f64(scene_ey_1806) + f64(2.0))) - f64(scene_eh_1822))) + f64(scene_look_1820));
{let scene_k_1834:f64=0.0;for(;(scene_k_1834 < f64(scene_eh_1822));scene_k_1834++)(scene_g_1797.set(scene_x_1826,(f64(scene_top_1832) + f64(scene_k_1834)),$get10632(scene_C_1798,0.0)) , scene_g_1797.set((f64(scene_x_1826) + f64(1.0)),(f64(scene_top_1832) + f64(scene_k_1834)),$get10633(scene_C_1798,0.0)));}
scene_g_1797.set((f64(scene_x_1826) + f64((((scene_look_1820 > f64(0.0))?1.0:0.0)))),(f64(scene_top_1832) + f64((((scene_look_1820 > f64(0.0))?1.0:0.0)))),$get10634(scene_C_1798,6.0));
if((scene_eh_1822 >= f64(4.0)))scene_g_1797.set((f64(scene_x_1826) + f64(1.0)),(f64((f64(scene_top_1832) + f64(scene_eh_1822))) - f64(1.0)),$get10635(scene_C_1798,2.0));}}}
let scene_my_1836:f64=round((f64(scene_yb_1802) - f64((f64(scene_P_1799.v_H) * f64(0.31)))));
if(($logical10636=scene_air_1812,$logical10636?(scene_P_1799.v_q < f64(0.75)):false))(((scene_g_1797.set(scene_xc_1810,scene_my_1836,$get10637(scene_C_1798,0.0)) , scene_g_1797.set((f64(scene_xc_1810) - f64(1.0)),scene_my_1836,$get10638(scene_C_1798,0.0))) , scene_g_1797.set(scene_xc_1810,(f64(scene_my_1836) + f64(1.0)),$get10639(scene_C_1798,1.0))) , scene_g_1797.set((f64(scene_xc_1810) - f64(1.0)),(f64(scene_my_1836) + f64(1.0)),$get10640(scene_C_1798,1.0)));else if(!(scene_shut_1814))(scene_g_1797.set(scene_xc_1810,scene_my_1836,$get10641(scene_C_1798,1.0)) , scene_g_1797.set((f64(scene_xc_1810) - f64(1.0)),scene_my_1836,$get10642(scene_C_1798,1.0)));}
function scene_bubbleIn_1646(scene_g_1846:Record1839=changetype<Record1839>(0),scene_C_1847:Array<f64>=changetype<Array<f64>>(0),scene_P_1848:Record1890=changetype<Record1890>(0),scene_t_1849:f64=NaN):void{if((scene_t_1849 > f64(scene_POP_1838)))return;
let scene_v_1851:f64=lerp(0.18,0.86,ease_inQuad((f64(scene_t_1849) / f64(scene_POP_1838))));let scene_hw_1853:f64=scene_halfW_1640(scene_v_1851,scene_P_1848);let scene_x_1855:f64=(f64((f64((f64(scene_P_1848.v_lean) * f64(scene_v_1851))) * f64(scene_P_1848.v_H))) - f64((f64(scene_hw_1853) * f64(lerp(0.35,0.05,(f64(scene_t_1849) / f64(scene_POP_1838)))))));let scene_y_1857:f64=(f64((f64(scene_P_1848.v_by) - f64(1.0))) - f64((f64(scene_v_1851) * f64(scene_P_1848.v_H))));
scene_g_1846.set(scene_x_1855,scene_y_1857,$get10643(scene_C_1847,6.0));
scene_g_1846.set((f64(scene_x_1855) + f64(1.0)),scene_y_1857,$get10644(scene_C_1847,5.0));
scene_g_1846.set(scene_x_1855,(f64(scene_y_1857) + f64(1.0)),$get10645(scene_C_1847,5.0));
scene_g_1846.set((f64(scene_x_1855) + f64(1.0)),(f64(scene_y_1857) + f64(1.0)),$get10646(scene_C_1847,4.0));}
function scene_droplet_1648(scene_i_1864:f64=NaN,scene_o_1865:Record1859=changetype<Record1859>(0),scene_age_1866:f64=NaN):Record4108{let scene_r_1868:Rng=rng(scene_o_1865.v_seed,scene_i_1864,7.0);let scene_a_1870:f64=(f64((f64(-(Math.PI)) / f64(2.0))) + f64(scene_r_1868.range(-(1.2),1.2)));let scene_sp_1872:f64=scene_r_1868.range(60.0,118.0);let scene_size_1874:f64=(scene_r_1868.chance(0.35)?1.0:(scene_r_1868.chance(0.7)?2.0:3.0));
let scene_fa_1876:f64=(f64(scene_a_1870) + f64((f64(Math.PI) / f64(2.0))));let scene_x0_1878:f64=(f64(sin(scene_fa_1876)) * f64(21.0));let scene_y0_1880:f64=(f64(-(1.0)) - f64((f64(cos(scene_fa_1876)) * f64(12.5))));
let scene_f_1882:Record4108=shared_toss_838(scene_x0_1878,scene_y0_1880,(f64((f64(cos(scene_a_1870)) * f64(scene_sp_1872))) * f64(0.75)),(f64(sin(scene_a_1870)) * f64(scene_sp_1872)),scene_age_1866,scene_G_1676,-(1.0));
(scene_f_1882.v_size = scene_size_1874);
if(scene_f_1882.v_landed){let scene_home_1884:f64=(f64(Math.sign(($logical10647=scene_f_1882.v_lx,truth($logical10647)?$logical10647:1.0))) * f64(((f64((f64(scene_W0_1670) / f64(2.0))) - f64(2.0)))));let scene_dur_1886:f64=Math.min(0.55,(f64(0.22) + f64((f64(Math.abs((f64(scene_f_1882.v_lx) - f64(scene_home_1884)))) / f64(60.0)))));let scene_u_1888:f64=numbers_seg_397((f64((f64(scene_age_1866) - f64(scene_f_1882.v_at))) - f64(0.14)),0.0,scene_dur_1886);
(scene_f_1882.v_x = lerp(scene_f_1882.v_lx,scene_home_1884,ease_inOutSine(scene_u_1888)));
(scene_f_1882.v_k = (f64(1.0) - f64(scene_u_1888)));
(scene_f_1882.v_gone = (scene_u_1888 >= f64(1.0)));
(scene_f_1882.v_splat = clamp((f64(1.0) - f64((f64(((f64(scene_age_1866) - f64(scene_f_1882.v_at)))) / f64(0.14))))));}
return scene_f_1882;
return changetype<Record4108>(0);}
function scene_puddleR_1650(scene_t_1894:f64=NaN,scene_P_1895:Record1890=changetype<Record1890>(0)):f64{if((scene_P_1895.v_q >= f64(0.0)))return (f64(((f64((f64((f64(scene_W0_1670) / f64(Math.sqrt(1.36)))) / f64(2.0))) + f64(3.0)))) * f64(((f64(1.0) - f64((f64(0.22) * f64(scene_P_1895.v_q)))))));
return (f64((f64((f64(scene_P_1895.v_W) / f64(2.0))) + f64(3.0))) + f64((f64((f64((f64(9.0) * f64(exp((f64(-(scene_P_1895.v_age)) * f64(5.0)))))) * f64(((f64(1.0) - f64(exp((f64(-(scene_P_1895.v_age)) * f64(40.0))))))))) * f64(((($logical10648=(scene_t_1894 >= f64(scene_T_LAND_1666)),$logical10648?true:(scene_t_1894 < f64(scene_T_SQ_1660)))?1.0:0.0))))));
return NaN;}
function scene_draw_1652($arg0:Writer=changetype<Writer>(0),scene_time_1902:f64=NaN,scene_o_1903:Record1859=changetype<Record1859>(0)):void{scene_p_1901=$arg0;let scene_t_1905:f64=shared_shift_840(scene_time_1902,scene_D_1658,scene_o_1903.v_seed);scene_C_1907=fit(scene_o_1903.v_palette,7.0);scene_P_1909=scene_pose_1638(scene_t_1905,scene_o_1903.v_hop);scene_yb_1911=(f64(scene_P_1909.v_by) - f64(1.0));let scene_age_1913:f64=scene_P_1909.v_age;
let scene_g_1915:Record1839=scene_GRID_1656;
scene_body_1642(scene_g_1915,scene_C_1907,scene_P_1909);
scene_face_1644(scene_g_1915,scene_C_1907,scene_P_1909,scene_t_1905);
scene_bubbleIn_1646(scene_g_1915,scene_C_1907,scene_P_1909,scene_t_1905);
scene_g_1915.outline_F(scene_fn1922);
scene_g_1915.draw(scene_p_1901);
if(($logical10649=(scene_t_1905 >= f64(scene_POP_1838)),$logical10649?(scene_t_1905 < f64((f64(scene_POP_1838) + f64(0.16)))):false)){let scene_k_1928:f64=(f64(((f64(scene_t_1905) - f64(scene_POP_1838)))) / f64(0.16));let scene_x_1930:f64=(f64((f64(scene_P_1909.v_lean) * f64(scene_P_1909.v_H))) - f64((f64(scene_halfW_1640(0.86,scene_P_1909)) * f64(0.05))));let scene_y_1932:f64=(f64((f64(scene_yb_1911) - f64(scene_P_1909.v_H))) - f64(0.5));
{let scene_a_1934:f64=0.0;for(;(scene_a_1934 < f64(TAU));(scene_a_1934 += 0.6))scene_p_1901.dot((f64(scene_x_1930) + f64((f64(cos(scene_a_1934)) * f64(((f64(1.0) + f64((f64(scene_k_1928) * f64(3.0))))))))),(f64(scene_y_1932) + f64((f64((f64(sin(scene_a_1934)) * f64(((f64(1.0) + f64((f64(scene_k_1928) * f64(3.0)))))))) * f64(0.7)))),$get10650(scene_C_1907,6.0),(f64(1.2) - f64(scene_k_1928)));}
{const $items10651=[-(1.0),1.0];for(let $i10652:i32=0;$i10652<$items10651.length;$i10652++){let scene_s_1936:f64=$items10651[$i10652];scene_p_1901.dot((f64(scene_x_1930) + f64((f64(scene_s_1936) * f64(((f64(1.0) + f64((f64(scene_k_1928) * f64(4.0))))))))),(f64((f64((f64(scene_y_1932) - f64(1.0))) - f64((f64(scene_k_1928) * f64(6.0))))) + f64((f64((f64(scene_k_1928) * f64(scene_k_1928))) * f64(4.0)))),$get10653(scene_C_1907,5.0),(f64(1.3) - f64(scene_k_1928)));}}
scene_p_1901.glow(scene_x_1930,scene_y_1932,6.0,$get10654(scene_C_1907,5.0),(f64(0.4) * f64(((f64(1.0) - f64(scene_k_1928))))));}
{let scene_i_1938:f64=0.0;for(;(scene_i_1938 < f64(scene_NDROP_1678));scene_i_1938++){let scene_f_1940:Record4108=scene_droplet_1648(scene_i_1938,scene_o_1903,scene_age_1913);
if(($logical10655=scene_f_1940.v_landed,$logical10655?true:scene_inside_1725(scene_P_1909,scene_f_1940.v_x,scene_f_1940.v_y)))continue;
let scene_sv_1942:f64=($logical10656=hypot(scene_f_1940.v_vx,scene_f_1940.v_vy),truth($logical10656)?$logical10656:1.0);let scene_ux_1944:f64=(f64(scene_f_1940.v_vx) / f64(scene_sv_1942));let scene_uy_1946:f64=(f64(scene_f_1940.v_vy) / f64(scene_sv_1942));let scene_L_1948:f64=Math.min(2.5,(f64(scene_sv_1942) / f64(50.0)));
scene_p_1901.line((f64(scene_f_1940.v_x) - f64((f64(scene_ux_1944) * f64(scene_L_1948)))),(f64(scene_f_1940.v_y) - f64((f64(scene_uy_1946) * f64(scene_L_1948)))),scene_f_1940.v_x,scene_f_1940.v_y,$get10657(scene_C_1907,3.0));
if((scene_f_1940.v_size >= f64(2.0)))((scene_p_1901.px((f64(scene_f_1940.v_x) - f64(1.0)),scene_f_1940.v_y,$get10658(scene_C_1907,4.0)) , scene_p_1901.px((f64(scene_f_1940.v_x) - f64(1.0)),(f64(scene_f_1940.v_y) + f64(1.0)),$get10659(scene_C_1907,3.0))) , scene_p_1901.px(scene_f_1940.v_x,(f64(scene_f_1940.v_y) + f64(1.0)),$get10660(scene_C_1907,2.0)));
if((scene_f_1940.v_size >= f64(3.0)))((scene_p_1901.px((f64(scene_f_1940.v_x) + f64(1.0)),scene_f_1940.v_y,$get10661(scene_C_1907,3.0)) , scene_p_1901.px((f64(scene_f_1940.v_x) - f64(1.0)),(f64(scene_f_1940.v_y) - f64(1.0)),$get10662(scene_C_1907,4.0))) , scene_p_1901.px(scene_f_1940.v_x,(f64(scene_f_1940.v_y) - f64(1.0)),$get10663(scene_C_1907,5.0)));
scene_p_1901.px(scene_f_1940.v_x,scene_f_1940.v_y,((scene_f_1940.v_size >= f64(2.0))?$get10664(scene_C_1907,6.0):$get10665(scene_C_1907,5.0)));
scene_p_1901.glow(scene_f_1940.v_x,scene_f_1940.v_y,(f64(5.0) + f64(scene_f_1940.v_size)),$get10666(scene_C_1907,4.0),0.32);}}
$cycle10667(scene_t_1905,scene_D_1658,7.0,(f64((f64(scene_o_1903.v_seed) * f64(13.0))) + f64(1.0)),scene_fn1952,scene_fn1960);
{const $items10668=scene_DRIPS_2005;for(let $i10669:i32=0;$i10669<$items10668.length;$i10669++){const $bind10670:Array<f64>=$items10668[$i10669];let scene_t0_1979:f64=$bind10670[0];let scene_dx_1981:f64=$bind10670[1];{let scene_a2_1983:f64=wrap((f64(scene_t_1905) - f64(scene_t0_1979)),scene_D_1658);
if((scene_a2_1983 > f64(0.6)))continue;
let scene_P0_1985:Record1890=scene_pose_1638(scene_t0_1979,scene_o_1903.v_hop);let scene_f_1987:Record4108=shared_toss_838(scene_dx_1981,(f64(scene_P0_1985.v_by) - f64(0.5)),0.0,12.0,scene_a2_1983,scene_G_1676,-(1.0));
if(!(scene_f_1987.v_landed))((scene_p_1901.px(scene_dx_1981,scene_f_1987.v_y,$get10671(scene_C_1907,5.0)) , scene_p_1901.px(scene_dx_1981,(f64(scene_f_1987.v_y) - f64(1.0)),$get10672(scene_C_1907,4.0))) , scene_p_1901.glow(scene_dx_1981,scene_f_1987.v_y,4.0,$get10673(scene_C_1907,4.0),0.3));else if(((f64(scene_a2_1983) - f64(scene_f_1987.v_at)) < f64(0.14))){let scene_k_1989:f64=(f64(((f64(scene_a2_1983) - f64(scene_f_1987.v_at)))) / f64(0.14));
{const $items10674=[-(1.0),1.0];for(let $i10675:i32=0;$i10675<$items10674.length;$i10675++){let scene_s2_1991:f64=$items10674[$i10675];scene_p_1901.dot((f64(scene_dx_1981) + f64((f64(scene_s2_1991) * f64(((f64(1.0) + f64((f64(scene_k_1989) * f64(3.0))))))))),(f64((f64(-(2.0)) - f64((f64(scene_k_1989) * f64(3.0))))) + f64((f64((f64(scene_k_1989) * f64(scene_k_1989))) * f64(3.0)))),$get10676(scene_C_1907,5.0),(f64(1.2) - f64(scene_k_1989)));}}}}}}
if(($logical10677=(scene_P_1909.v_q > f64(0.4)),$logical10677?(scene_P_1909.v_q < f64(0.64)):false)){let scene_k_1993:f64=sin((f64(Math.PI) * f64(numbers_seg_397(scene_P_1909.v_q,0.4,0.64))));
sparkle(scene_p_1901,(f64((f64((f64(scene_P_1909.v_lean) * f64(0.8))) * f64(scene_P_1909.v_H))) - f64((f64(scene_P_1909.v_W) * f64(0.21)))),(f64(scene_yb_1911) - f64((f64(scene_P_1909.v_H) * f64(0.8)))),(f64(1.0) + f64((f64(2.5) * f64(scene_k_1993)))),$get10678(scene_C_1907,6.0),$get10679(scene_C_1907,5.0),(f64(0.5) * f64(scene_k_1993)));}
let scene_cx_1995:f64=(f64((f64(scene_P_1909.v_lean) * f64(scene_P_1909.v_H))) * f64(0.4));let scene_cy_1997:f64=(f64(scene_yb_1911) - f64((f64(scene_P_1909.v_H) * f64(0.45))));let scene_near_1999:f64=clamp((f64(1.0) + f64((f64(scene_P_1909.v_by) / f64(((f64(scene_o_1903.v_hop) * f64(1.1))))))));
let scene_R_2001:f64=scene_puddleR_1650(scene_t_1905,scene_P_1909);let scene_br_2003:f64=(f64(0.9) + f64((f64(0.1) * f64(sin((f64((f64(((f64(scene_t_1905) / f64(scene_D_1658)))) * f64(TAU))) * f64(2.0)))))));
scene_p_1901.glow((f64(scene_cx_1995) * f64(0.5)),-(14.0),64.0,$get10680(scene_C_1907,3.0),(f64(0.3) * f64(scene_br_2003)));
scene_p_1901.glow(scene_cx_1995,scene_cy_1997,(f64(30.0) + f64((f64(scene_P_1909.v_W) * f64(0.3)))),$get10681(scene_C_1907,4.0),0.2);
scene_p_1901.glow(scene_cx_1995,(f64(scene_cy_1997) + f64(3.0)),14.0,$get10682(scene_C_1907,5.0),0.16);
scene_p_1901.glow(0.0,-(2.0),(f64((f64(scene_R_2001) * f64(1.3))) + f64(6.0)),$get10683(scene_C_1907,4.0),(f64(0.12) + f64((f64(0.08) * f64(scene_near_1999)))));
if(($logical10684=(scene_t_1905 >= f64(scene_T_LAND_1666)),$logical10684?true:(scene_t_1905 < f64(scene_T_SQ_1660))))scene_p_1901.glow(0.0,-(3.0),40.0,$get10685(scene_C_1907,5.0),(f64(0.42) * f64(exp((f64(-(scene_age_1913)) * f64(9.0))))));}
function scene_fn1922(scene_x_1923:f64=NaN,scene_y_1924:f64=NaN,scene_nx_1925:f64=NaN,scene_ny_1926:f64=NaN):f64{return ((($logical10687=($logical10686=(scene_ny_1926 < f64(0.0)),$logical10686?(scene_nx_1925 <= f64(0.0)):false),$logical10687?(scene_y_1924 < f64((f64(scene_yb_1911) - f64((f64(scene_P_1909.v_H) * f64(0.5)))))):false)?$get10688(scene_C_1907,1.0):$get10689(scene_C_1907,0.0)));
return NaN;}
function scene_fn1952(scene_r_1953:Rng=changetype<Rng>(0)):f64{return scene_r_1953.range(1.2,1.8);
return NaN;}
function scene_fn1960(scene_ag_1961:f64=NaN,scene_L_1962:f64=NaN,scene_r_1963:Rng=changetype<Rng>(0),scene_i_1964:f64=NaN):void{let scene_k_1966:f64=(f64(scene_ag_1961) / f64(scene_L_1962));let scene_x_1968:f64=(f64(scene_r_1963.range(-(24.0),24.0)) + f64((f64(sin((f64((f64(scene_ag_1961) * f64(2.1))) + f64((f64(scene_i_1964) * f64(1.7)))))) * f64(3.0))));let scene_y_1970:f64=(f64((f64(-(2.0)) - f64((f64(scene_r_1963.range(9.0,17.0)) * f64(scene_ag_1961))))) - f64((f64((f64(5.0) * f64(scene_ag_1961))) * f64(scene_ag_1961))));
let scene_a_1972:f64=(f64(Math.min(1.0,(f64(scene_k_1966) * f64(4.0)))) * f64(Math.min(1.0,(f64(((f64(1.0) - f64(scene_k_1966)))) * f64(2.5)))));let scene_tw_1974:f64=(f64(0.6) + f64((f64(0.4) * f64(sin((f64((f64(scene_ag_1961) * f64(7.0))) + f64((f64(scene_i_1964) * f64(2.3)))))))));let scene_big_1976:bool=scene_r_1963.chance(0.35);
scene_p_1901.dot(scene_x_1968,scene_y_1970,((scene_tw_1974 > f64(0.8))?$get10690(scene_C_1907,6.0):$get10691(scene_C_1907,5.0)),scene_a_1972);
if(scene_big_1976)((scene_p_1901.dot((f64(scene_x_1968) + f64(1.0)),scene_y_1970,$get10692(scene_C_1907,5.0),scene_a_1972) , scene_p_1901.dot(scene_x_1968,(f64(scene_y_1970) + f64(1.0)),$get10693(scene_C_1907,4.0),scene_a_1972)) , scene_p_1901.dot((f64(scene_x_1968) + f64(1.0)),(f64(scene_y_1970) + f64(1.0)),$get10694(scene_C_1907,4.0),(f64(scene_a_1972) * f64(0.6))));
scene_p_1901.glow(scene_x_1968,scene_y_1970,(scene_big_1976?9.0:6.0),$get10695(scene_C_1907,5.0),(f64((f64(((scene_big_1976?0.45:0.32))) * f64(scene_a_1972))) * f64(scene_tw_1974)));}
function scene_drawBack_1654($arg0:Writer=changetype<Writer>(0),scene_time_2012:f64=NaN,scene_o_2013:Record1859=changetype<Record1859>(0)):void{scene_p_2011=$arg0;let scene_t_2015:f64=shared_shift_840(scene_time_2012,scene_D_1658,scene_o_2013.v_seed);scene_C_2017=fit(scene_o_2013.v_palette,7.0);scene_P_2019=scene_pose_1638(scene_t_2015,scene_o_2013.v_hop);let scene_age_2021:f64=scene_P_2019.v_age;
scene_R_2023=scene_puddleR_1650(scene_t_2015,scene_P_2019);scene_hp_2025=Math.min(2.4,(f64(0.9) + f64((f64(scene_R_2023) * f64(0.06)))));
{let scene_x_2027:f64=Math.floor(-(scene_R_2023));for(;(scene_x_2027 <= f64(Math.ceil(scene_R_2023)));scene_x_2027++){let scene_d_2029:f64=(f64(Math.abs((f64(scene_x_2027) + f64(0.5)))) / f64(scene_R_2023));
if((scene_d_2029 > f64(1.0)))continue;
let scene_top_2031:f64=(f64(-(1.0)) - f64(round((f64(Math.sqrt((f64(1.0) - f64((f64(scene_d_2029) * f64(scene_d_2029)))))) * f64(scene_hp_2025)))));
{let scene_y_2033:f64=scene_top_2031;for(;(scene_y_2033 <= f64(0.0));scene_y_2033++){let scene_c_2035:f64=((scene_y_2033 == scene_top_2031)?$get10696(scene_C_2017,5.0):((scene_y_2033 == 0.0)?$get10697(scene_C_2017,2.0):$get10698(scene_C_2017,4.0)));
if((scene_d_2029 > f64(0.88)))(scene_c_2035 = ((scene_y_2033 == scene_top_2031)?$get10699(scene_C_2017,4.0):$get10700(scene_C_2017,3.0)));
if(($logical10701=(scene_y_2033 == scene_top_2031),$logical10701?(scene_d_2029 < f64(0.88)):false)){let scene_n_2037:f64=(f64(shared_lnoise_872(scene_t_2015,scene_D_1658,7.0,(f64(scene_x_2027) * f64(0.18)),3.0)) + f64((f64(shared_lnoise_872(scene_t_2015,scene_D_1658,4.0,(f64(scene_x_2027) * f64(0.07)),4.0)) * f64(0.6))));
if((scene_n_2037 > f64(0.55)))(scene_c_2035 = $get10702(scene_C_2017,6.0));}else if(($logical10704=($logical10703=(scene_y_2033 == (f64(scene_top_2031) + f64(1.0))),$logical10703?(scene_d_2029 < f64(0.8)):false),$logical10704?(shared_lnoise_872(scene_t_2015,scene_D_1658,3.0,(f64(scene_x_2027) * f64(0.12)),5.0) > f64(0.3)):false))(scene_c_2035 = $get10705(scene_C_2017,5.0));
scene_p_2011.px(scene_x_2027,scene_y_2033,scene_c_2035);}}
if((scene_d_2029 > f64(0.96)))scene_p_2011.px(scene_x_2027,(f64(scene_top_2031) - f64(1.0)),$get10706(scene_C_2017,1.0));}}
$cycle10707(scene_t_2015,scene_D_1658,4.0,(f64((f64(scene_o_2013.v_seed) * f64(17.0))) + f64(3.0)),scene_fn2041,scene_fn2048);
{let scene_i_2078:f64=0.0;for(;(scene_i_2078 < f64(scene_NDROP_1678));scene_i_2078++){let scene_f_2080:Record4108=scene_droplet_1648(scene_i_2078,scene_o_2013,scene_age_2021);
if(($logical10708=!(scene_f_2080.v_landed),$logical10708?true:scene_f_2080.v_gone))continue;
let scene_x_2082:f64=round(scene_f_2080.v_x);let scene_w_2084:f64=(f64(scene_f_2080.v_size) + f64((((scene_f_2080.v_splat > f64(0.0))?1.0:0.0))));
{let scene_j_2086:f64=0.0;for(;(scene_j_2086 < f64(scene_w_2084));scene_j_2086++)scene_p_2011.px((f64((f64(scene_x_2082) - f64((f64(i32(i64(scene_w_2084))>>i32(i64(1.0))))))) + f64(scene_j_2086)),-(1.0),((scene_j_2086 == 0.0)?$get10709(scene_C_2017,5.0):$get10710(scene_C_2017,4.0)));}
if(($logical10711=(scene_f_2080.v_size >= f64(2.0)),$logical10711?(scene_f_2080.v_splat <= f64(0.0)):false))(scene_p_2011.px(scene_x_2082,-(2.0),$get10712(scene_C_2017,5.0)) , scene_p_2011.px((f64(scene_x_2082) - f64(1.0)),-(2.0),$get10713(scene_C_2017,4.0)));
scene_p_2011.px(scene_x_2082,0.0,$get10714(scene_C_2017,3.0));
let scene_dir_2088:f64=Math.sign((f64(scene_f_2080.v_lx) - f64(scene_f_2080.v_x)));
{let scene_j_2090:f64=1.0;for(;(scene_j_2090 < f64(Math.min(8.0,Math.abs((f64(scene_f_2080.v_lx) - f64(scene_f_2080.v_x))))));scene_j_2090++)scene_p_2011.dot((f64(scene_x_2082) + f64((f64(scene_dir_2088) * f64(scene_j_2090)))),0.0,$get10715(scene_C_2017,2.0),(f64(0.7) - f64((f64(scene_j_2090) * f64(0.08)))));}
scene_p_2011.glow(scene_x_2082,-(1.0),5.0,$get10716(scene_C_2017,4.0),(f64((f64(0.25) * f64(scene_f_2080.v_k))) + f64(0.1)));}}
if(($logical10717=(scene_t_2015 >= f64(scene_T_LIFT_1664)),$logical10717?(scene_t_2015 < f64(scene_SNAP_1668)):false)){let scene_bot_2092:f64=(f64(scene_P_2019.v_by) - f64(1.0));let scene_u_2094:f64=(f64(((f64(scene_t_2015) - f64(scene_T_LIFT_1664)))) / f64(((f64(scene_SNAP_1668) - f64(scene_T_LIFT_1664)))));
{let scene_y_2096:f64=Math.floor(scene_bot_2092);for(;(scene_y_2096 < f64(0.0));scene_y_2096++){let scene_m_2098:f64=sin((f64(((f64(((f64(scene_y_2096) - f64(scene_bot_2092)))) / f64(-(scene_bot_2092))))) * f64(Math.PI)));
scene_p_2011.px(-(1.0),scene_y_2096,$get10718(scene_C_2017,4.0));
if(((f64(scene_m_2098) * f64(scene_u_2094)) < f64(0.45)))scene_p_2011.px(0.0,scene_y_2096,$get10719(scene_C_2017,3.0));}}}else if(($logical10720=(scene_t_2015 >= f64(scene_SNAP_1668)),$logical10720?(scene_t_2015 < f64((f64(scene_SNAP_1668) + f64(0.3)))):false)){let scene_a2_2100:f64=(f64(scene_t_2015) - f64(scene_SNAP_1668));let scene_ys_2102:f64=(f64(scene_pose_1638(scene_SNAP_1668,scene_o_2013.v_hop).v_by) - f64(1.0));let scene_f_2104:Record4108=shared_toss_838(-(1.0),(f64(scene_ys_2102) * f64(0.45)),0.0,0.0,scene_a2_2100,(f64(scene_G_1676) * f64(1.3)),-(2.0));
if(!(scene_f_2104.v_landed))(scene_p_2011.px(-(1.0),scene_f_2104.v_y,$get10721(scene_C_2017,5.0)) , scene_p_2011.px(-(1.0),(f64(scene_f_2104.v_y) - f64(1.0)),$get10722(scene_C_2017,3.0)));
let scene_nub_2106:f64=(f64(3.0) * f64(((f64(1.0) - f64((f64(scene_a2_2100) / f64(0.12)))))));
{let scene_j_2108:f64=0.0;for(;(scene_j_2108 < f64(scene_nub_2106));scene_j_2108++)scene_p_2011.px(-(1.0),(f64(scene_P_2019.v_by) + f64(scene_j_2108)),((scene_j_2108 == 0.0)?$get10723(scene_C_2017,3.0):$get10724(scene_C_2017,4.0)));}}}
function scene_fn2041(scene_r_2042:Rng=changetype<Rng>(0)):f64{return scene_r_2042.range(0.45,0.75);
return NaN;}
function scene_fn2048(scene_ag_2049:f64=NaN,scene_L_2050:f64=NaN,scene_r_2051:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_x_2053:f64=(f64(scene_r_2051.range(-(0.85),0.85)) * f64(scene_R_2023));let scene_k_2055:f64=(f64(scene_ag_2049) / f64(scene_L_2050));let scene_rb_2057:f64=(f64(scene_r_2051.range(1.4,2.6)) * f64(((f64(0.3) + f64((f64(0.7) * f64(ease_outCubic(Math.min(1.0,(f64(scene_k_2055) * f64(1.25)))))))))));
if(($logical10725=(Math.abs(scene_x_2053) < f64((f64((f64(scene_P_2019.v_W) / f64(2.0))) + f64(1.0)))),$logical10725?(scene_P_2019.v_q < f64(0.0)):false))return;
let scene_sy_2059:f64=(f64(-(1.0)) - f64(round((f64(Math.sqrt(Math.max(0.0,(f64(1.0) - f64(pow(((f64(scene_x_2053) / f64(scene_R_2023))),2.0)))))) * f64(scene_hp_2025)))));
if((scene_k_2055 < f64(0.85))){{let scene_y_2061:f64=Math.floor((f64(scene_sy_2059) - f64(scene_rb_2057)));for(;(scene_y_2061 <= f64(scene_sy_2059));scene_y_2061++){let scene_xx_2063:f64=Math.floor((f64((f64(scene_x_2053) - f64(scene_rb_2057))) - f64(1.0)));for(;(scene_xx_2063 <= f64(Math.ceil((f64((f64(scene_x_2053) + f64(scene_rb_2057))) + f64(1.0)))));scene_xx_2063++){let scene_dx_2065:f64=(f64((f64(scene_xx_2063) + f64(0.5))) - f64(scene_x_2053));let scene_dy_2067:f64=(f64((f64(scene_y_2061) + f64(0.5))) - f64(scene_sy_2059));let scene_dd_2069:f64=hypot(scene_dx_2065,scene_dy_2067);
if((scene_dd_2069 > f64((f64(scene_rb_2057) + f64(0.5)))))continue;
if((scene_dd_2069 > f64((f64(scene_rb_2057) - f64(0.7)))))scene_p_2011.px(scene_xx_2063,scene_y_2061,(($logical10726=(scene_dx_2065 < f64(0.0)),$logical10726?(scene_dy_2067 < f64((f64(-(scene_rb_2057)) * f64(0.3)))):false)?$get10727(scene_C_2017,6.0):$get10728(scene_C_2017,4.0)));else scene_p_2011.blend(scene_xx_2063,scene_y_2061,$get10729(scene_C_2017,5.0),0.3);}}}
scene_p_2011.glow(scene_x_2053,(f64(scene_sy_2059) - f64((f64(scene_rb_2057) * f64(0.5)))),(f64((f64(scene_rb_2057) * f64(2.0))) + f64(3.0)),$get10730(scene_C_2017,5.0),0.2);}else {let scene_q_2071:f64=(f64(((f64(scene_k_2055) - f64(0.85)))) / f64(0.15));
{const $items10731=[[1.0,0.0],[-(1.0),0.0],[0.6,-(0.7)],[-(0.6),-(0.7)],[0.0,-(1.0)]];for(let $i10732:i32=0;$i10732<$items10731.length;$i10732++){const $bind10733:Array<f64>=$items10731[$i10732];let scene_dx_2074:f64=$bind10733[0];let scene_dy_2076:f64=$bind10733[1];scene_p_2011.dot((f64(scene_x_2053) + f64((f64(scene_dx_2074) * f64(((f64(2.0) + f64((f64(3.0) * f64(scene_q_2071))))))))),(f64(scene_sy_2059) + f64((f64(scene_dy_2076) * f64(((f64(2.0) + f64((f64(3.0) * f64(scene_q_2071))))))))),$get10734(scene_C_2017,6.0),(f64(1.2) - f64(scene_q_2071)));}}}}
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
let support_PF_615:Record2675=$object10735(1.0,2.0,4.0);
let support_B_617:Record2687=$object10736(0.0,1.0,2.0);
let shared_shift_840:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn846;
let shared_lnoise_872:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=shared_fn880;
let shared_spring_887:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn893;
let scene_GRID_1656:Record1839=new Record1839(-(30.0),-(64.0),60.0,66.0);
let scene_D_1658:f64=1.8;let scene_T_SQ_1660:f64=0.5;let scene_T_UP_1662:f64=0.84;let scene_T_LIFT_1664:f64=0.9;let scene_T_LAND_1666:f64=1.44;let scene_SNAP_1668:f64=0.965;
let scene_W0_1670:f64=30.0;let scene_H0_1672:f64=22.0;let scene_VC_1674:f64=0.4;let scene_G_1676:f64=640.0;let scene_NDROP_1678:f64=12.0;
let scene_inside_1725:((a0:Record1890,a1:f64,a2:f64)=>bool)=scene_fn1731;
let scene_POP_1838:f64=0.4;
let scene_DRIPS_2005:Array<Array<f64>>=[[1.02,-(4.0)],[1.18,3.0]];
function $array10523(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object10524():Record473{const r=new Record473();return r;}
function $get10526(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10527(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10529(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10533(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push10534(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object10535():Record514{const r=new Record514();return r;}
function $get10537(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10539(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object10541(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object10544(a0:f64):Record2598{const r=new Record2598();r.v_length=a0;return r;}
function $from10546(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array10548(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10549(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10550(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array10552(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10553(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10554(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10555(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10556(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10557():Record3518{const r=new Record3518();return r;}
function $array10558(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10565(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10567(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10570(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10571(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10572(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10573(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10574(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10576(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10579(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10580(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object10581(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool,a5:f64,a6:f64):Record4108{const r=new Record4108();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_landed=a4;r.has_v_landed=true;r.v_at=a5;r.v_lx=a6;return r;}
function $object10582(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool,a5:f64,a6:f64):Record4108{const r=new Record4108();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_landed=a4;r.has_v_landed=true;r.v_at=a5;r.v_lx=a6;return r;}
function $get10583(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10585(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10588(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10590(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10593(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10594(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10595(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10599(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object10604(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64):Record1890{const r=new Record1890();r.v_s=a0;r.v_by=a1;r.v_lean=a2;r.v_round=a3;r.v_q=a4;r.v_age=a5;r.v_W=a6;r.v_H=a7;return r;}
function $get10609(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10610(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10620(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10627(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10628(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10629(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10630(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10631(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10632(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10633(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10634(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10635(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10637(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10638(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10639(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10640(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10641(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10642(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10643(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10644(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10645(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10646(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10650(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10653(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10654(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10657(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10658(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10659(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10660(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10661(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10662(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10663(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10664(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10665(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10666(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle10667(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get10671(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10672(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10673(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10676(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10678(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10679(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10680(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10681(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10682(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10683(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10685(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10688(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10689(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10690(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10691(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10692(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10693(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10694(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10695(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10696(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10697(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10698(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10699(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10700(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10702(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10705(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10706(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle10707(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get10709(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10710(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10712(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10713(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10714(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10715(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10716(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10718(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10719(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10721(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10722(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10723(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10724(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10727(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10728(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10729(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10730(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10734(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10735(a0:f64,a1:f64,a2:f64):Record2675{const r=new Record2675();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object10736(a0:f64,a1:f64,a2:f64):Record2687{const r=new Record2687();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $store10741(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store10742(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store10743(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get10744(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10745(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store10746(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get10749(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10751(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10753(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10755(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10757(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10759(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10761(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10763(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object10771():Record1416{const r=new Record1416();return r;}
function $get10773(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object10774():Record5655{const r=new Record5655();return r;}
function $get10777(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get10780(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10784(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10786(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10788(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10790(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store10792(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get10794(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10795(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10799(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10801(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store10803(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get10805(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10806(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store10808(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get10810(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10811(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10812(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10814(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10816(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10818(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store10823(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store10824(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store10825(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get10826(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10827(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10829(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10831(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10833(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store10838(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store10839(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store10840(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get10841(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10842(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10843(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10844(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store10846(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get10847(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10848(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10849(a0:f64,a1:f64):Record1773{const r=new Record1773();r.v_a=a0;r.v_t=a1;return r;}
function $object10851(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2732|null,a12:f64,a13:f64):Record2732|null{const r=new Record2732();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get10853(a:Array<Record2732|null>,i:f64):Record2732|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2732>(0);}
function $array10860(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10862(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10863(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10864(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10865(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10866(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10867():Record2697{const r=new Record2697();return r;}

export function drawNative(time:f64):void{const o=new Record1859();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_hop=PARAM[6];o.v_seed=PARAM[1];scene_drawBack_1654(canvas,time%1.8,o);scene_draw_1652(canvas,time%1.8,o);}
