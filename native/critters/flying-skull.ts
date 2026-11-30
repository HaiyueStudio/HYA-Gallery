// Native port of critters/flying-skull; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2780{v_length:f64=NaN;}
class Record3700{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record4174{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_landed:bool=false;has_v_landed:bool=false;v_at:f64=NaN;v_lx:f64=NaN;}
class Record4303{v_a:f64=NaN;v_t:f64=NaN;}
class Record7303{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_hops:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;}
class Record7414{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;}
class Record1910{v_x0:f64=NaN;v_y0:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_c:Uint32Array=changetype<Uint32Array>(0);v_a:Float32Array=changetype<Float32Array>(0);v_tag:Uint8Array=changetype<Uint8Array>(0);v_o:Record4303=changetype<Record4303>(0);v_d:Uint8Array|null=changetype<Uint8Array>(0);constructor(shared_x0_900:f64=NaN,shared_y0_901:f64=NaN,shared_w_902:f64=NaN,shared_h_903:f64=NaN){(this.v_x0 = Math.floor(shared_x0_900));
(this.v_y0 = Math.floor(shared_y0_901));
(this.v_w = shared_w_902);
(this.v_h = shared_h_903);
(this.v_c = new Uint32Array(i32((f64(shared_w_902) * f64(shared_h_903)))));
(this.v_a = new Float32Array(i32((f64(shared_w_902) * f64(shared_h_903)))));
(this.v_tag = new Uint8Array(i32((f64(shared_w_902) * f64(shared_h_903)))));
(this.v_o = $object11023(1.0,0.0));}
idx(shared_x_911:f64=NaN,shared_y_912:f64=NaN):f64{let shared_ix_914:f64=(f64(Math.floor(shared_x_911)) - f64(this.v_x0));let shared_iy_916:f64=(f64(Math.floor(shared_y_912)) - f64(this.v_y0));
return (($logical10913=($logical10912=($logical10911=(shared_ix_914 < f64(0.0)),$logical10911?true:(shared_iy_916 < f64(0.0))),$logical10912?true:(shared_ix_914 >= f64(this.v_w))),$logical10913?true:(shared_iy_916 >= f64(this.v_h)))?-(1.0):(f64((f64(shared_iy_916) * f64(this.v_w))) + f64(shared_ix_914)));
return NaN;}
set(shared_x_927:f64=NaN,shared_y_928:f64=NaN,shared_c_929:f64=NaN,shared_a_930:f64=1.0,shared_tag_931:f64=0.0):void{let shared_i_933:f64=this.idx(shared_x_927,shared_y_928);
if(truth(($logical10914=(shared_i_933 >= f64(0.0)),$logical10914?shared_c_929:0.0)))((($store10915(this.v_c,shared_i_933,shared_c_929)) , ($store10916(this.v_a,shared_i_933,shared_a_930))) , ($store10917(this.v_tag,shared_i_933,shared_tag_931)));}
get(shared_x_941:f64=NaN,shared_y_942:f64=NaN):f64{let shared_i_944:f64=this.idx(shared_x_941,shared_y_942);
return ((shared_i_944 < f64(0.0))?0.0:$get10918(this.v_c,shared_i_944));
return NaN;}
tagAt(shared_x_952:f64=NaN,shared_y_953:f64=NaN):f64{let shared_i_955:f64=this.idx(shared_x_952,shared_y_953);
return ((shared_i_955 < f64(0.0))?0.0:$get10919(this.v_tag,shared_i_955));
return NaN;}
erase(shared_x_963:f64=NaN,shared_y_964:f64=NaN):void{let shared_i_966:f64=this.idx(shared_x_963,shared_y_964);
if((shared_i_966 >= f64(0.0)))$store10920(this.v_c,shared_i_966,0.0);}
shade(shared_x0_977:f64=NaN,shared_y0_978:f64=NaN,shared_x1_979:f64=NaN,shared_y1_980:f64=NaN,shared_fn_981:((a0:f64,a1:f64,a2:Record4303)=>f64)=changetype<((a0:f64,a1:f64,a2:Record4303)=>f64)>(0)):void{let shared_o_983:Record4303=this.v_o;
{let shared_y_985:f64=Math.floor(shared_y0_978);for(;(shared_y_985 <= f64(Math.floor(shared_y1_980)));shared_y_985++){let shared_x_987:f64=Math.floor(shared_x0_977);for(;(shared_x_987 <= f64(Math.floor(shared_x1_979)));shared_x_987++){(shared_o_983.v_a = 1.0);
(shared_o_983.v_t = 0.0);
let shared_c_989:f64=shared_fn_981((f64(shared_x_987) + f64(0.5)),(f64(shared_y_985) + f64(0.5)),shared_o_983);
if(truth(shared_c_989))this.set(shared_x_987,shared_y_985,shared_c_989,shared_o_983.v_a,shared_o_983.v_t);}}}}
ellipse_N($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=1.0):void{shared_cx_1001=$arg0;shared_cy_1002=$arg1;shared_rx_1003=$arg2;shared_ry_1004=$arg3;shared_c_1005=$arg4;shared_a_1006=$arg5;if(($logical10921=(shared_rx_1003 <= f64(0.0)),$logical10921?true:(shared_ry_1004 <= f64(0.0))))return;
this.shade((f64(shared_cx_1001) - f64(shared_rx_1003)),(f64(shared_cy_1002) - f64(shared_ry_1004)),(f64(shared_cx_1001) + f64(shared_rx_1003)),(f64(shared_cy_1002) + f64(shared_ry_1004)),shared_fn1012);}
ellipse_F($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg5:f64=1.0):void{shared_cx_1031=$arg0;shared_cy_1032=$arg1;shared_rx_1033=$arg2;shared_ry_1034=$arg3;shared_c_1035=$arg4;shared_a_1036=$arg5;if(($logical10922=(shared_rx_1033 <= f64(0.0)),$logical10922?true:(shared_ry_1034 <= f64(0.0))))return;
this.shade((f64(shared_cx_1031) - f64(shared_rx_1033)),(f64(shared_cy_1032) - f64(shared_ry_1034)),(f64(shared_cx_1031) + f64(shared_rx_1033)),(f64(shared_cy_1032) + f64(shared_ry_1034)),shared_fn1042);}
line_N(shared_x0_1061:f64=NaN,shared_y0_1062:f64=NaN,shared_x1_1063:f64=NaN,shared_y1_1064:f64=NaN,shared_c_1065:f64=NaN,shared_a_1066:f64=1.0):void{let shared_n_1068:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1063) - f64(shared_x0_1061))),Math.abs((f64(shared_y1_1064) - f64(shared_y0_1062))))));
{let shared_i_1070:f64=0.0;for(;(shared_i_1070 <= f64(shared_n_1068));shared_i_1070++)this.set((f64(shared_x0_1061) + f64((f64(((f64(((f64(shared_x1_1063) - f64(shared_x0_1061)))) * f64(shared_i_1070)))) / f64(shared_n_1068)))),(f64(shared_y0_1062) + f64((f64(((f64(((f64(shared_y1_1064) - f64(shared_y0_1062)))) * f64(shared_i_1070)))) / f64(shared_n_1068)))),shared_c_1065,shared_a_1066);}}
line_F(shared_x0_1082:f64=NaN,shared_y0_1083:f64=NaN,shared_x1_1084:f64=NaN,shared_y1_1085:f64=NaN,shared_c_1086:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_1087:f64=1.0):void{let shared_n_1089:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1084) - f64(shared_x0_1082))),Math.abs((f64(shared_y1_1085) - f64(shared_y0_1083))))));
{let shared_i_1091:f64=0.0;for(;(shared_i_1091 <= f64(shared_n_1089));shared_i_1091++)this.set((f64(shared_x0_1082) + f64((f64(((f64(((f64(shared_x1_1084) - f64(shared_x0_1082)))) * f64(shared_i_1091)))) / f64(shared_n_1089)))),(f64(shared_y0_1083) + f64((f64(((f64(((f64(shared_y1_1085) - f64(shared_y0_1083)))) * f64(shared_i_1091)))) / f64(shared_n_1089)))),shared_c_1086((f64(shared_i_1091) / f64(shared_n_1089))),shared_a_1087);}}
tube_NN(shared_pts_1101:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1102:f64=NaN,$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1103=$arg2;shared_a_1104=$arg3;{let shared_k_1106:f64=1.0;for(;(shared_k_1106 < f64(shared_pts_1101.length));shared_k_1106++){const $bind10924:Array<f64>|null=$get10923(shared_pts_1101,(f64(shared_k_1106) - f64(1.0)));let shared_ax_1109:f64=$bind10924![0];let shared_ay_1111:f64=$bind10924![1];const $bind10926:Array<f64>|null=$get10925(shared_pts_1101,shared_k_1106);let shared_bx_1114:f64=$bind10926![0];let shared_by_1116:f64=$bind10926![1];let shared_L_1118:f64=Math.max(1.0,hypot((f64(shared_bx_1114) - f64(shared_ax_1109)),(f64(shared_by_1116) - f64(shared_ay_1111))));
{let shared_s_1120:f64=0.0;for(;(shared_s_1120 <= f64(shared_L_1118));(shared_s_1120 += 0.5)){let shared_u_1122:f64=(f64(((f64((f64(shared_k_1106) - f64(1.0))) + f64((f64(shared_s_1120) / f64(shared_L_1118)))))) / f64(((f64(shared_pts_1101.length) - f64(1.0)))));shared_rr_1124=shared_r_1102;
shared_x_1126=(f64(shared_ax_1109) + f64((f64(((f64(((f64(shared_bx_1114) - f64(shared_ax_1109)))) * f64(shared_s_1120)))) / f64(shared_L_1118))));shared_y_1128=(f64(shared_ay_1111) + f64((f64(((f64(((f64(shared_by_1116) - f64(shared_ay_1111)))) * f64(shared_s_1120)))) / f64(shared_L_1118))));
if((shared_rr_1124 < f64(0.75))){this.set(shared_x_1126,shared_y_1128,shared_c_1103,shared_a_1104);
continue;}
this.shade((f64(shared_x_1126) - f64(shared_rr_1124)),(f64(shared_y_1128) - f64(shared_rr_1124)),(f64(shared_x_1126) + f64(shared_rr_1124)),(f64(shared_y_1128) + f64(shared_rr_1124)),shared_fn1134);}}}}}
tube_FN(shared_pts_1149:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1150:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1151=$arg2;shared_a_1152=$arg3;{let shared_k_1154:f64=1.0;for(;(shared_k_1154 < f64(shared_pts_1149.length));shared_k_1154++){const $bind10928:Array<f64>|null=$get10927(shared_pts_1149,(f64(shared_k_1154) - f64(1.0)));let shared_ax_1157:f64=$bind10928![0];let shared_ay_1159:f64=$bind10928![1];const $bind10930:Array<f64>|null=$get10929(shared_pts_1149,shared_k_1154);let shared_bx_1162:f64=$bind10930![0];let shared_by_1164:f64=$bind10930![1];let shared_L_1166:f64=Math.max(1.0,hypot((f64(shared_bx_1162) - f64(shared_ax_1157)),(f64(shared_by_1164) - f64(shared_ay_1159))));
{let shared_s_1168:f64=0.0;for(;(shared_s_1168 <= f64(shared_L_1166));(shared_s_1168 += 0.5)){let shared_u_1170:f64=(f64(((f64((f64(shared_k_1154) - f64(1.0))) + f64((f64(shared_s_1168) / f64(shared_L_1166)))))) / f64(((f64(shared_pts_1149.length) - f64(1.0)))));shared_rr_1172=shared_r_1150(shared_u_1170);
shared_x_1174=(f64(shared_ax_1157) + f64((f64(((f64(((f64(shared_bx_1162) - f64(shared_ax_1157)))) * f64(shared_s_1168)))) / f64(shared_L_1166))));shared_y_1176=(f64(shared_ay_1159) + f64((f64(((f64(((f64(shared_by_1164) - f64(shared_ay_1159)))) * f64(shared_s_1168)))) / f64(shared_L_1166))));
if((shared_rr_1172 < f64(0.75))){this.set(shared_x_1174,shared_y_1176,shared_c_1151,shared_a_1152);
continue;}
this.shade((f64(shared_x_1174) - f64(shared_rr_1172)),(f64(shared_y_1176) - f64(shared_rr_1172)),(f64(shared_x_1174) + f64(shared_rr_1172)),(f64(shared_y_1176) + f64(shared_rr_1172)),shared_fn1182);}}}}}
tube_NF(shared_pts_1197:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1198:f64=NaN,$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1199=$arg2;shared_a_1200=$arg3;{let shared_k_1202:f64=1.0;for(;(shared_k_1202 < f64(shared_pts_1197.length));shared_k_1202++){const $bind10932:Array<f64>|null=$get10931(shared_pts_1197,(f64(shared_k_1202) - f64(1.0)));let shared_ax_1205:f64=$bind10932![0];let shared_ay_1207:f64=$bind10932![1];const $bind10934:Array<f64>|null=$get10933(shared_pts_1197,shared_k_1202);let shared_bx_1210:f64=$bind10934![0];let shared_by_1212:f64=$bind10934![1];let shared_L_1214:f64=Math.max(1.0,hypot((f64(shared_bx_1210) - f64(shared_ax_1205)),(f64(shared_by_1212) - f64(shared_ay_1207))));
{let shared_s_1216:f64=0.0;for(;(shared_s_1216 <= f64(shared_L_1214));(shared_s_1216 += 0.5)){shared_u_1218=(f64(((f64((f64(shared_k_1202) - f64(1.0))) + f64((f64(shared_s_1216) / f64(shared_L_1214)))))) / f64(((f64(shared_pts_1197.length) - f64(1.0)))));shared_rr_1220=shared_r_1198;
shared_x_1222=(f64(shared_ax_1205) + f64((f64(((f64(((f64(shared_bx_1210) - f64(shared_ax_1205)))) * f64(shared_s_1216)))) / f64(shared_L_1214))));shared_y_1224=(f64(shared_ay_1207) + f64((f64(((f64(((f64(shared_by_1212) - f64(shared_ay_1207)))) * f64(shared_s_1216)))) / f64(shared_L_1214))));
if((shared_rr_1220 < f64(0.75))){this.set(shared_x_1222,shared_y_1224,shared_c_1199(shared_u_1218,0.0),shared_a_1200);
continue;}
this.shade((f64(shared_x_1222) - f64(shared_rr_1220)),(f64(shared_y_1224) - f64(shared_rr_1220)),(f64(shared_x_1222) + f64(shared_rr_1220)),(f64(shared_y_1224) + f64(shared_rr_1220)),shared_fn1230);}}}}}
tube_FF(shared_pts_1245:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1246:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1247=$arg2;shared_a_1248=$arg3;{let shared_k_1250:f64=1.0;for(;(shared_k_1250 < f64(shared_pts_1245.length));shared_k_1250++){const $bind10936:Array<f64>|null=$get10935(shared_pts_1245,(f64(shared_k_1250) - f64(1.0)));let shared_ax_1253:f64=$bind10936![0];let shared_ay_1255:f64=$bind10936![1];const $bind10938:Array<f64>|null=$get10937(shared_pts_1245,shared_k_1250);let shared_bx_1258:f64=$bind10938![0];let shared_by_1260:f64=$bind10938![1];let shared_L_1262:f64=Math.max(1.0,hypot((f64(shared_bx_1258) - f64(shared_ax_1253)),(f64(shared_by_1260) - f64(shared_ay_1255))));
{let shared_s_1264:f64=0.0;for(;(shared_s_1264 <= f64(shared_L_1262));(shared_s_1264 += 0.5)){shared_u_1266=(f64(((f64((f64(shared_k_1250) - f64(1.0))) + f64((f64(shared_s_1264) / f64(shared_L_1262)))))) / f64(((f64(shared_pts_1245.length) - f64(1.0)))));shared_rr_1268=shared_r_1246(shared_u_1266);
shared_x_1270=(f64(shared_ax_1253) + f64((f64(((f64(((f64(shared_bx_1258) - f64(shared_ax_1253)))) * f64(shared_s_1264)))) / f64(shared_L_1262))));shared_y_1272=(f64(shared_ay_1255) + f64((f64(((f64(((f64(shared_by_1260) - f64(shared_ay_1255)))) * f64(shared_s_1264)))) / f64(shared_L_1262))));
if((shared_rr_1268 < f64(0.75))){this.set(shared_x_1270,shared_y_1272,shared_c_1247(shared_u_1266,0.0),shared_a_1248);
continue;}
this.shade((f64(shared_x_1270) - f64(shared_rr_1268)),(f64(shared_y_1272) - f64(shared_rr_1268)),(f64(shared_x_1270) + f64(shared_rr_1268)),(f64(shared_y_1272) + f64(shared_rr_1268)),shared_fn1278);}}}}}
poly_N($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:f64=NaN,$arg2:f64=1.0):void{shared_pts_1292=$arg0;shared_c_1293=$arg1;shared_a_1294=$arg2;let shared_x0_1296:f64=Infinity;let shared_y0_1298:f64=Infinity;let shared_x1_1300:f64=-(Infinity);let shared_y1_1302:f64=-(Infinity);
{const $items10939=shared_pts_1292;for(let $i10940:i32=0;$i10940<$items10939.length;$i10940++){const $bind10941:Array<f64>|null=$items10939[$i10940];let shared_x_1305:f64=$bind10941![0];let shared_y_1307:f64=$bind10941![1];(((((shared_x0_1296 = Math.min(shared_x0_1296,shared_x_1305))) , ((shared_x1_1300 = Math.max(shared_x1_1300,shared_x_1305)))) , ((shared_y0_1298 = Math.min(shared_y0_1298,shared_y_1307)))) , ((shared_y1_1302 = Math.max(shared_y1_1302,shared_y_1307))));}}
shared_n_1309=shared_pts_1292.length;
this.shade(shared_x0_1296,shared_y0_1298,shared_x1_1300,shared_y1_1302,shared_fn1315);}
poly_F($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg2:f64=1.0):void{shared_pts_1343=$arg0;shared_c_1344=$arg1;shared_a_1345=$arg2;let shared_x0_1347:f64=Infinity;let shared_y0_1349:f64=Infinity;let shared_x1_1351:f64=-(Infinity);let shared_y1_1353:f64=-(Infinity);
{const $items10942=shared_pts_1343;for(let $i10943:i32=0;$i10943<$items10942.length;$i10943++){const $bind10944:Array<f64>|null=$items10942[$i10943];let shared_x_1356:f64=$bind10944![0];let shared_y_1358:f64=$bind10944![1];(((((shared_x0_1347 = Math.min(shared_x0_1347,shared_x_1356))) , ((shared_x1_1351 = Math.max(shared_x1_1351,shared_x_1356)))) , ((shared_y0_1349 = Math.min(shared_y0_1349,shared_y_1358)))) , ((shared_y1_1353 = Math.max(shared_y1_1353,shared_y_1358))));}}
shared_n_1360=shared_pts_1343.length;
this.shade(shared_x0_1347,shared_y0_1349,shared_x1_1351,shared_y1_1353,shared_fn1366);}
sprite($arg0:Array<string>=changetype<Array<string>>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:Record1390=$object10945()):void{shared_rows_1396=$arg0;shared_pal_1397=$arg1;shared_X_1398=$arg2;shared_Y_1399=$arg3;const $bind10946:Record1390=$arg4;shared_ax_1401=(isNaN($bind10946.v_ax)?0.0:$bind10946.v_ax);shared_ay_1403=(isNaN($bind10946.v_ay)?0.0:$bind10946.v_ay);shared_sx_1405=(isNaN($bind10946.v_sx)?1.0:$bind10946.v_sx);shared_sy_1407=(isNaN($bind10946.v_sy)?1.0:$bind10946.v_sy);let shared_rot_1409:f64=(isNaN($bind10946.v_rot)?0.0:$bind10946.v_rot);shared_flip_1411=($bind10946.has_v_flip?$bind10946.v_flip:false);shared_H_1413=shared_rows_1396.length;shared_W_1415=$get10947(shared_rows_1396,0.0).length;let shared_cache_1417:Record5721=$object10948();
shared_col_1419=shared_fn1423;
if(($logical10950=($logical10949=(shared_sx_1405 == 1.0),$logical10949?(shared_sy_1407 == 1.0):false),$logical10950?(shared_rot_1409 == 0.0):false)){{let shared_r_1426:f64=0.0;for(;(shared_r_1426 < f64(shared_H_1413));shared_r_1426++){let shared_q_1428:f64=0.0;for(;(shared_q_1428 < f64(shared_W_1415));shared_q_1428++){let shared_ch_1430:string=$get10951(shared_rows_1396,shared_r_1426)[i32((shared_flip_1411?(f64((f64(shared_W_1415) - f64(1.0))) - f64(shared_q_1428)):shared_q_1428))];
if(($logical10952=(shared_ch_1430 == "."),$logical10952?true:(shared_ch_1430 == " ")))continue;
let shared_c_1432:f64=shared_col_1419(shared_ch_1430);
if(truth(shared_c_1432))this.set((f64(round((f64(shared_X_1398) - f64(((shared_flip_1411?(f64((f64(shared_W_1415) - f64(1.0))) - f64(shared_ax_1401)):shared_ax_1401)))))) + f64(shared_q_1428)),(f64(round((f64(shared_Y_1399) - f64(shared_ay_1403)))) + f64(shared_r_1426)),shared_c_1432);}}}
return;}
shared_cs_1434=cos(shared_rot_1409);shared_sn_1436=sin(shared_rot_1409);
let shared_R_1438:f64=(f64(hypot((f64(Math.max(shared_ax_1401,(f64(shared_W_1415) - f64(shared_ax_1401)))) * f64(Math.abs(shared_sx_1405))),(f64(Math.max(shared_ay_1403,(f64(shared_H_1413) - f64(shared_ay_1403)))) * f64(Math.abs(shared_sy_1407))))) + f64(1.0));
this.shade((f64(shared_X_1398) - f64(shared_R_1438)),(f64(shared_Y_1399) - f64(shared_R_1438)),(f64(shared_X_1398) + f64(shared_R_1438)),(f64(shared_Y_1399) + f64(shared_R_1438)),shared_fn1443);}
depths(shared_max_1466:f64=4.0):Uint8Array|null{const $bind10953:Record1910=this;let shared_w_1469:f64=$bind10953.v_w;let shared_h_1471:f64=$bind10953.v_h;let shared_c_1473:Uint32Array=$bind10953.v_c;let shared_d_1475:Uint8Array|null=new Uint8Array(i32((f64(shared_w_1469) * f64(shared_h_1471))));let shared_q_1477:Array<f64>=[];
{let shared_i_1479:f64=0.0;for(;(shared_i_1479 < f64((f64(shared_w_1469) * f64(shared_h_1471))));shared_i_1479++){if(!(truth($get10954(shared_c_1473,shared_i_1479))))continue;
let shared_x_1481:f64=(f64(shared_i_1479) % f64(shared_w_1469));let shared_y_1483:f64=f64(i32(i64(((f64(shared_i_1479) / f64(shared_w_1469)))))|i32(i64(0.0)));
if(($logical10965=($logical10963=($logical10961=($logical10959=($logical10957=($logical10956=($logical10955=(shared_x_1481 == 0.0),$logical10955?true:(shared_y_1483 == 0.0)),$logical10956?true:(shared_x_1481 == (f64(shared_w_1469) - f64(1.0)))),$logical10957?true:(shared_y_1483 == (f64(shared_h_1471) - f64(1.0)))),$logical10959?true:!(truth($get10958(shared_c_1473,(f64(shared_i_1479) - f64(1.0)))))),$logical10961?true:!(truth($get10960(shared_c_1473,(f64(shared_i_1479) + f64(1.0)))))),$logical10963?true:!(truth($get10962(shared_c_1473,(f64(shared_i_1479) - f64(shared_w_1469)))))),$logical10965?true:!(truth($get10964(shared_c_1473,(f64(shared_i_1479) + f64(shared_w_1469)))))))(($store10966(shared_d_1475,shared_i_1479,1.0)) , shared_q_1477.push(shared_i_1479));}}
{let shared_k_1485:f64=0.0;for(;(shared_k_1485 < f64(shared_q_1477.length));shared_k_1485++){let shared_i_1487:f64=$get10968(shared_q_1477,shared_k_1485);let shared_v_1489:f64=$get10969(shared_d_1475,shared_i_1487);
if((shared_v_1489 >= f64(shared_max_1466)))continue;
{const $items10970=[(f64(shared_i_1487) - f64(1.0)),(f64(shared_i_1487) + f64(1.0)),(f64(shared_i_1487) - f64(shared_w_1469)),(f64(shared_i_1487) + f64(shared_w_1469))];for(let $i10971:i32=0;$i10971<$items10970.length;$i10971++){let shared_j_1491:f64=$items10970[$i10971];if(($logical10976=($logical10974=($logical10972=(shared_j_1491 >= f64(0.0)),$logical10972?(shared_j_1491 < f64((f64(shared_w_1469) * f64(shared_h_1471)))):false),$logical10974?$get10973(shared_c_1473,shared_j_1491):0.0),truth($logical10976)?!(truth($get10975(shared_d_1475,shared_j_1491))):false))(($store10977(shared_d_1475,shared_j_1491,(f64(shared_v_1489) + f64(1.0)))) , shared_q_1477.push(shared_j_1491));}}}}
{let shared_i_1493:f64=0.0;for(;(shared_i_1493 < f64((f64(shared_w_1469) * f64(shared_h_1471))));shared_i_1493++)if(($logical10981=$get10979(shared_c_1473,shared_i_1493),truth($logical10981)?!(truth($get10980(shared_d_1475,shared_i_1493))):false))$store10982(shared_d_1475,shared_i_1493,shared_max_1466);}
(this.v_d = shared_d_1475);
return shared_d_1475;
return changetype<Uint8Array>(0);}
depth(shared_x_1501:f64=NaN,shared_y_1502:f64=NaN):f64{let shared_i_1504:f64=this.idx(shared_x_1501,shared_y_1502);
return (($logical10983=(shared_i_1504 < f64(0.0)),$logical10983?true:!((this.v_d!=null)))?0.0:$get10984(this.v_d,shared_i_1504));
return NaN;}
outline_N(shared_c_1512:f64=NaN,shared_a_1513:f64=1.0):void{let shared_src_1515:Uint32Array=this.v_c.slice();let shared_w_1517:f64=this.v_w;let shared_h_1519:f64=this.v_h;let shared_fn_1521:bool=false;
{let shared_y_1523:f64=0.0;for(;(shared_y_1523 < f64(shared_h_1519));shared_y_1523++){let shared_x_1525:f64=0.0;for(;(shared_x_1525 < f64(shared_w_1517));shared_x_1525++){let shared_i_1527:f64=(f64((f64(shared_y_1523) * f64(shared_w_1517))) + f64(shared_x_1525));
if(truth($get10985(shared_src_1515,shared_i_1527)))continue;
let shared_l_1529:f64=($logical10987=(shared_x_1525 > f64(0.0)),$logical10987?$get10986(shared_src_1515,(f64(shared_i_1527) - f64(1.0))):0.0);let shared_r_1531:f64=($logical10989=(shared_x_1525 < f64((f64(shared_w_1517) - f64(1.0)))),$logical10989?$get10988(shared_src_1515,(f64(shared_i_1527) + f64(1.0))):0.0);let shared_u_1533:f64=($logical10991=(shared_y_1523 > f64(0.0)),$logical10991?$get10990(shared_src_1515,(f64(shared_i_1527) - f64(shared_w_1517))):0.0);let shared_d_1535:f64=($logical10993=(shared_y_1523 < f64((f64(shared_h_1519) - f64(1.0)))),$logical10993?$get10992(shared_src_1515,(f64(shared_i_1527) + f64(shared_w_1517))):0.0);
if(!(truth((($logical10996=($logical10995=($logical10994=shared_l_1529,truth($logical10994)?$logical10994:shared_r_1531),truth($logical10995)?$logical10995:shared_u_1533),truth($logical10996)?$logical10996:shared_d_1535)))))continue;
let shared_col_1537:f64=shared_c_1512;
if(truth(shared_col_1537))((($store10997(this.v_c,shared_i_1527,shared_col_1537)) , ($store10998(this.v_a,shared_i_1527,shared_a_1513))) , ($store10999(this.v_tag,shared_i_1527,255.0)));}}}}
outline_F(shared_c_1545:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0),shared_a_1546:f64=1.0):void{let shared_src_1548:Uint32Array=this.v_c.slice();let shared_w_1550:f64=this.v_w;let shared_h_1552:f64=this.v_h;let shared_fn_1554:bool=true;
{let shared_y_1556:f64=0.0;for(;(shared_y_1556 < f64(shared_h_1552));shared_y_1556++){let shared_x_1558:f64=0.0;for(;(shared_x_1558 < f64(shared_w_1550));shared_x_1558++){let shared_i_1560:f64=(f64((f64(shared_y_1556) * f64(shared_w_1550))) + f64(shared_x_1558));
if(truth($get11000(shared_src_1548,shared_i_1560)))continue;
let shared_l_1562:f64=($logical11002=(shared_x_1558 > f64(0.0)),$logical11002?$get11001(shared_src_1548,(f64(shared_i_1560) - f64(1.0))):0.0);let shared_r_1564:f64=($logical11004=(shared_x_1558 < f64((f64(shared_w_1550) - f64(1.0)))),$logical11004?$get11003(shared_src_1548,(f64(shared_i_1560) + f64(1.0))):0.0);let shared_u_1566:f64=($logical11006=(shared_y_1556 > f64(0.0)),$logical11006?$get11005(shared_src_1548,(f64(shared_i_1560) - f64(shared_w_1550))):0.0);let shared_d_1568:f64=($logical11008=(shared_y_1556 < f64((f64(shared_h_1552) - f64(1.0)))),$logical11008?$get11007(shared_src_1548,(f64(shared_i_1560) + f64(shared_w_1550))):0.0);
if(!(truth((($logical11011=($logical11010=($logical11009=shared_l_1562,truth($logical11009)?$logical11009:shared_r_1564),truth($logical11010)?$logical11010:shared_u_1566),truth($logical11011)?$logical11011:shared_d_1568)))))continue;
let shared_col_1570:f64=shared_c_1545((f64(this.v_x0) + f64(shared_x_1558)),(f64(this.v_y0) + f64(shared_y_1556)),(f64(((truth(shared_l_1562)?1.0:0.0))) - f64(((truth(shared_r_1564)?1.0:0.0)))),(f64(((truth(shared_u_1566)?1.0:0.0))) - f64(((truth(shared_d_1568)?1.0:0.0)))));
if(truth(shared_col_1570))((($store11012(this.v_c,shared_i_1560,shared_col_1570)) , ($store11013(this.v_a,shared_i_1560,shared_a_1546))) , ($store11014(this.v_tag,shared_i_1560,255.0)));}}}}
recolor(shared_fn_1577:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)>(0)):void{{let shared_i_1579:f64=0.0;for(;(shared_i_1579 < f64((f64(this.v_w) * f64(this.v_h))));shared_i_1579++){if(!(truth($get11015(this.v_c,shared_i_1579))))continue;
$store11020(this.v_c,shared_i_1579,($logical11019=shared_fn_1577((f64(this.v_x0) + f64(((f64(shared_i_1579) % f64(this.v_w))))),(f64(this.v_y0) + f64((f64(i32(i64(((f64(shared_i_1579) / f64(this.v_w)))))|i32(i64(0.0)))))),$get11016(this.v_c,shared_i_1579),$get11017(this.v_a,shared_i_1579),$get11018(this.v_tag,shared_i_1579)),truth($logical11019)?$logical11019:0.0));}}}
draw(shared_p_1588:Writer=changetype<Writer>(0),shared_fade_1589:f64=1.0,shared_dx_1590:f64=0.0,shared_dy_1591:f64=0.0):void{let shared_X_1593:f64=(f64(this.v_x0) + f64(round(shared_dx_1590)));let shared_Y_1595:f64=(f64(this.v_y0) + f64(round(shared_dy_1591)));
{let shared_y_1597:f64=0.0;for(;(shared_y_1597 < f64(this.v_h));shared_y_1597++){let shared_x_1599:f64=0.0;for(;(shared_x_1599 < f64(this.v_w));shared_x_1599++){let shared_i_1601:f64=(f64((f64(shared_y_1597) * f64(this.v_w))) + f64(shared_x_1599));let shared_c_1603:f64=$get11021(this.v_c,shared_i_1601);
if(!(truth(shared_c_1603)))continue;
let shared_a_1605:f64=$get11022(this.v_a,shared_i_1601);
if((shared_a_1605 >= f64(0.999)))shared_p_1588.dot((f64(shared_X_1593) + f64(shared_x_1599)),(f64(shared_Y_1595) + f64(shared_y_1597)),shared_c_1603,shared_fade_1589);else shared_p_1588.blend((f64(shared_X_1593) + f64(shared_x_1599)),(f64(shared_Y_1595) + f64(shared_y_1597)),shared_c_1603,(f64(shared_a_1605) * f64(shared_fade_1589)));}}}}
clear():Record1910{this.v_c.fill(colorBits(0.0));
this.v_tag.fill(u8(0.0));
(this.v_d = null);
return this;
return changetype<Record1910>(0);}}
class Record2034{v_n:f64=NaN;v_h:f64=NaN;v_x:f64=NaN;v_w:f64=NaN;v_front:bool=false;has_v_front:bool=false;v_y:f64=NaN;}
class Record2286{v_palette:Array<f64>=changetype<Array<f64>>(0);v_bone:Array<f64>=changetype<Array<f64>>(0);v_hover:f64=NaN;v_floor:bool=false;has_v_floor:bool=false;v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record2914|null>=changetype<Array<Record2914|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2879=$object11041()){(this.v_list = []);
(this.v_ground = ($nullish11042=support_opts_625.v_ground,($nullish11042==null?(support_fn628):$nullish11042)));}
add(support_b_635:Record2914|null=changetype<Record2914>(0)):void{let support_life_637:f64=($nullish11024=support_b_635!.v_life,(isNaN($nullish11024)?1.0:$nullish11024));
this.v_list.push($object11025(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2914|null=$get11027(this.v_list,support_i_649);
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
if(($logical11029=($logical11028=(support_b_651!.v_g <= f64(0.0)),$logical11028?true:(support_b_651!.v_y < f64(support_floor_653))),$logical11029?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical11030=(support_b_651!.v_bounce > f64(0.0)),$logical11030?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items11031=this.v_list;for(let $i11032:i32=0;$i11032<$items11031.length;$i11032++){let support_b_663:Record2914|null=$items11031[$i11032];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array11034(((($nullish11035=support_b_663!.v_ramp,($nullish11035==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish11035))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get11036(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get11037(support_R_673,(f64(support_n_675) - f64(1.0))):$get11038(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get11039(support_R_673,(f64(support_n_675) - f64(3.0))):$get11040(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class shared_Class1612{v_ps:Particles=changetype<Particles>(0);constructor(shared_opts_1618:Record6705=$object11046()){(this.v_ps = new Particles(new Rng(1.0),null,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],0));}
begin(shared_t_1625:f64=NaN):shared_Class1612{(this.v_ps.list.length=i32(0.0));
(this.v_ps.t = shared_t_1625);
return this;
return changetype<shared_Class1612>(0);}
add(shared_k_1642:f64=NaN,shared_x_1643:f64=NaN,shared_y_1644:f64=NaN,shared_vx_1645:f64=NaN,shared_vy_1646:f64=NaN,shared_age_1647:f64=NaN,shared_life_1648:f64=NaN,shared_col_1649:f64=WHITE,shared_size_1650:f64=1.0,shared_flag_1651:f64=0.0,shared_seed_1652:f64=0.0):void{if(($logical11043=(shared_age_1647 < f64(0.0)),$logical11043?true:(shared_age_1647 >= f64(shared_life_1648))))return;
this.v_ps.list.push($object11044(shared_k_1642,shared_x_1643,shared_y_1644,shared_vx_1645,shared_vy_1646,(f64(shared_life_1648) - f64(shared_age_1647)),shared_life_1648,(truth(shared_col_1649)?hex(shared_col_1649):0.0),shared_size_1650,shared_seed_1652,0.0,shared_flag_1651));}
draw(shared_p_1659:Writer=changetype<Writer>(0),shared_layer_1660:f64=NaN):void{this.v_ps.draw(shared_layer_1660);}}
class Record2857{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2869{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1390{v_ax:f64=NaN;v_ay:f64=NaN;v_sx:f64=NaN;v_sy:f64=NaN;v_rot:f64=NaN;v_flip:bool=false;has_v_flip:bool=false;}
class Record5721{}
class Record2914{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2879{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record6705{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
let $logical10696:bool=false;
let $logical10705:f64=NaN;
let $logical10706:f64=NaN;
let $logical10725:bool=false;
let $nullish10733:f64=NaN;
let $nullish10734:f64=NaN;
let $logical10735:bool=false;
let $logical10736:bool=false;
let $logical10737:bool=false;
let $logical10738:bool=false;
let $logical10740:bool=false;
let $logical10742:bool=false;
let $logical10743:bool=false;
let $logical10750:bool=false;
let $logical10755:bool=false;
let $logical10759:bool=false;
let $logical10760:bool=false;
let $logical10761:bool=false;
let $logical10763:bool=false;
let $logical10764:bool=false;
let $logical10770:bool=false;
let $logical10772:bool=false;
let $logical10773:bool=false;
let $logical10777:bool=false;
let $logical10778:bool=false;
let $logical10779:bool=false;
let $logical10780:bool=false;
let $logical10781:bool=false;
let $logical10803:bool=false;
let $logical10804:bool=false;
let $logical10807:bool=false;
let $logical10808:bool=false;
let $logical10810:bool=false;
let $logical10812:bool=false;
let $logical10813:bool=false;
let $logical10814:bool=false;
let $logical10815:bool=false;
let $logical10818:bool=false;
let $logical10819:bool=false;
let $logical10820:bool=false;
let $logical10823:bool=false;
let $logical10824:bool=false;
let $logical10825:bool=false;
let $logical10829:bool=false;
let $logical10834:bool=false;
let $logical10835:bool=false;
let $logical10836:bool=false;
let $logical10839:bool=false;
let $logical10842:bool=false;
let $logical10843:bool=false;
let $logical10844:bool=false;
let $logical10855:bool=false;
let $logical10856:bool=false;
let $nullish10870:f64=NaN;
let $logical10911:bool=false;
let $logical10912:bool=false;
let $logical10913:bool=false;
let $logical10914:bool=false;
let $logical10921:bool=false;
let $logical10922:bool=false;
let $logical10949:bool=false;
let $logical10950:bool=false;
let $logical10952:bool=false;
let $logical10955:bool=false;
let $logical10956:bool=false;
let $logical10957:bool=false;
let $logical10959:bool=false;
let $logical10961:bool=false;
let $logical10963:bool=false;
let $logical10965:bool=false;
let $logical10972:bool=false;
let $logical10974:bool=false;
let $logical10976:f64=NaN;
let $logical10981:f64=NaN;
let $logical10983:bool=false;
let $logical10987:bool=false;
let $logical10989:bool=false;
let $logical10991:bool=false;
let $logical10993:bool=false;
let $logical10994:f64=NaN;
let $logical10995:f64=NaN;
let $logical10996:f64=NaN;
let $logical11002:bool=false;
let $logical11004:bool=false;
let $logical11006:bool=false;
let $logical11008:bool=false;
let $logical11009:f64=NaN;
let $logical11010:f64=NaN;
let $logical11011:f64=NaN;
let $logical11019:f64=NaN;
let $nullish11024:f64=NaN;
let $logical11028:bool=false;
let $logical11029:bool=false;
let $logical11030:bool=false;
let $nullish11033:Array<f64>=changetype<Array<f64>>(0);
let $nullish11035:Array<f64>=changetype<Array<f64>>(0);
let $nullish11042:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical11043:bool=false;
let scene_sw_2143:shared_Class1612=changetype<shared_Class1612>(0);
let scene_F_2140:Array<f64>=changetype<Array<f64>>(0);
let scene_heat_2139:Array<f64>=changetype<Array<f64>>(0);
let scene_o_2138:Record2286=changetype<Record2286>(0);
let scene_t_2137:f64=NaN;
let scene_p_2136:Writer=changetype<Writer>(0);
let scene_lean_2066:f64=NaN;
let scene_k_2064:f64=NaN;
let scene_t_2054:f64=NaN;
let scene_jy_1975:f64=NaN;
let scene_lit_1932:((a0:f64,a1:f64,a2:f64)=>bool)=changetype<((a0:f64,a1:f64,a2:f64)=>bool)>(0);
let scene_ly_1930:f64=NaN;
let scene_lx_1928:f64=NaN;
let scene_rim_1926:f64=NaN;
let scene_warm_1924:f64=NaN;
let scene_F_1920:Array<f64>=changetype<Array<f64>>(0);
let scene_B_1919:Array<f64>=changetype<Array<f64>>(0);
let shared_sn_1436:f64=NaN;
let shared_cs_1434:f64=NaN;
let shared_col_1419:((a0:string)=>f64)=changetype<((a0:string)=>f64)>(0);
let shared_W_1415:f64=NaN;
let shared_H_1413:f64=NaN;
let shared_flip_1411:bool=false;
let shared_sy_1407:f64=NaN;
let shared_sx_1405:f64=NaN;
let shared_ay_1403:f64=NaN;
let shared_ax_1401:f64=NaN;
let shared_Y_1399:f64=NaN;
let shared_X_1398:f64=NaN;
let shared_pal_1397:Array<f64>=changetype<Array<f64>>(0);
let shared_rows_1396:Array<string>=changetype<Array<string>>(0);
let shared_n_1360:f64=NaN;
let shared_a_1345:f64=NaN;
let shared_c_1344:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_pts_1343:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_n_1309:f64=NaN;
let shared_a_1294:f64=NaN;
let shared_c_1293:f64=NaN;
let shared_pts_1292:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_y_1272:f64=NaN;
let shared_x_1270:f64=NaN;
let shared_rr_1268:f64=NaN;
let shared_u_1266:f64=NaN;
let shared_a_1248:f64=NaN;
let shared_c_1247:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_y_1224:f64=NaN;
let shared_x_1222:f64=NaN;
let shared_rr_1220:f64=NaN;
let shared_u_1218:f64=NaN;
let shared_a_1200:f64=NaN;
let shared_c_1199:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_y_1176:f64=NaN;
let shared_x_1174:f64=NaN;
let shared_rr_1172:f64=NaN;
let shared_a_1152:f64=NaN;
let shared_c_1151:f64=NaN;
let shared_y_1128:f64=NaN;
let shared_x_1126:f64=NaN;
let shared_rr_1124:f64=NaN;
let shared_a_1104:f64=NaN;
let shared_c_1103:f64=NaN;
let shared_a_1036:f64=NaN;
let shared_c_1035:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_ry_1034:f64=NaN;
let shared_rx_1033:f64=NaN;
let shared_cy_1032:f64=NaN;
let shared_cx_1031:f64=NaN;
let shared_a_1006:f64=NaN;
let shared_c_1005:f64=NaN;
let shared_ry_1004:f64=NaN;
let shared_rx_1003:f64=NaN;
let shared_cy_1002:f64=NaN;
let shared_cx_1001:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical10696=(numbers_t_415 <= f64(numbers_t0_416)),$logical10696?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array10697((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object10698()):Array<Array<f64>|null>{const $bind10699:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind10699.v_jag)?0.22:$bind10699.v_jag);let shape_depth_485:f64=(isNaN($bind10699.v_depth)?5.0:$bind10699.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get10700(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind10702:Array<f64>|null=$get10701(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind10702![0];let shape_ay_498:f64=$bind10702![1];const $bind10704:Array<f64>|null=$get10703(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind10704![0];let shape_by_503:f64=$bind10704![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push10708(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical10705=shape_L_509,truth($logical10705)?$logical10705:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical10706=shape_L_509,truth($logical10706)?$logical10706:1.0)))))) * f64(shape_off_511))))],$get10707(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object10709()):Array<Array<Array<f64>|null>>{const $bind10710:Record514=$arg2;let shape_count_521:f64=(isNaN($bind10710.v_count)?3.0:$bind10710.v_count);let shape_len_523:f64=(isNaN($bind10710.v_len)?20.0:$bind10710.v_len);let shape_jag_525:f64=(isNaN($bind10710.v_jag)?0.3:$bind10710.v_jag);let shape_spread_527:f64=(isNaN($bind10710.v_spread)?0.9:$bind10710.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind10712:Array<f64>|null=$get10711(shape_path_519,shape_i_533);let shape_x_536:f64=$bind10712![0];let shape_y_538:f64=$bind10712![1];const $bind10714:Array<f64>|null=$get10713(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind10714![0];let shape_py_543:f64=$bind10714![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object10715(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from10720(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array10722((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get10723(support_R_707,(f64(support_n_709) - f64(2.0))):$get10724(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical10725=(support_r_739 <= f64(0.0)),$logical10725?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array10726((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get10727(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get10728(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get10729(support_R_750,(f64(support_n_752) - f64(3.0))):$get10730(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record3700=$object10731()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array10732((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish10733=support_opts_786.v_a,(isNaN($nullish10733)?1.0:$nullish10733));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish10734=support_opts_786.v_glint,(isNaN($nullish10734)?-(1.0):$nullish10734));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical10738=($logical10736=($logical10735=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical10735?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical10736?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical10738?true:(($logical10737=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical10737?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get10739(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical10740=(support_glint_805 >= f64(0.0)),$logical10740?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get10741(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical10743=($logical10742=(support_u_816 >= f64(0.0)),$logical10742?(support_u_816 <= f64(1.0)):false),$logical10743?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn852(shared_t_853:f64=NaN,shared_D_854:f64=NaN,shared_seed_855:f64=1.0):f64{return wrap((f64(shared_t_853) + f64((f64((f64(((f64(shared_seed_855) - f64(1.0)))) * f64(0.618))) * f64(shared_D_854)))),shared_D_854);
return NaN;}
function shared_fn865(shared_t_866:f64=NaN,shared_D_867:f64=NaN,shared_F_868:f64=NaN,shared_off_869:f64=0.0,shared_seed_870:f64=0.0):f64{return tileNoise((f64((f64(((f64(shared_t_866) / f64(shared_D_867)))) * f64(shared_F_868))) + f64(shared_off_869)),0.5,shared_F_868,0.0,shared_seed_870);
return NaN;}
function shared_toss_836(shared_x_881:f64=NaN,shared_y_882:f64=NaN,shared_vx_883:f64=NaN,shared_vy_884:f64=NaN,shared_age_885:f64=NaN,shared_g_886:f64=NaN,shared_floor_887:f64=0.0):Record4174{let shared_tl_889:f64=((shared_g_886 > f64(0.0))?(f64(((f64(-(shared_vy_884)) + f64(Math.sqrt(Math.max(0.0,(f64((f64(shared_vy_884) * f64(shared_vy_884))) + f64((f64((f64(2.0) * f64(shared_g_886))) * f64(((f64(shared_floor_887) - f64(shared_y_882))))))))))))) / f64(shared_g_886)):Infinity);
if((shared_age_885 < f64(shared_tl_889)))return $object10744((f64(shared_x_881) + f64((f64(shared_vx_883) * f64(shared_age_885)))),(f64((f64(shared_y_882) + f64((f64(shared_vy_884) * f64(shared_age_885))))) + f64((f64((f64((f64(0.5) * f64(shared_g_886))) * f64(shared_age_885))) * f64(shared_age_885)))),shared_vx_883,(f64(shared_vy_884) + f64((f64(shared_g_886) * f64(shared_age_885)))),false,shared_tl_889,(f64(shared_x_881) + f64((f64(shared_vx_883) * f64(shared_tl_889)))));
return $object10745((f64(shared_x_881) + f64((f64(shared_vx_883) * f64(shared_tl_889)))),shared_floor_887,0.0,0.0,true,shared_tl_889,(f64(shared_x_881) + f64((f64(shared_vx_883) * f64(shared_tl_889)))));
return changetype<Record4174>(0);}
function shared_fn1012(shared_x_1013:f64=NaN,shared_y_1014:f64=NaN,shared_o_1015:Record4303=changetype<Record4303>(0)):f64{let shared_nx_1017:f64=(f64(((f64(shared_x_1013) - f64(shared_cx_1001)))) / f64(shared_rx_1003));let shared_ny_1019:f64=(f64(((f64(shared_y_1014) - f64(shared_cy_1002)))) / f64(shared_ry_1004));
if(((f64((f64(shared_nx_1017) * f64(shared_nx_1017))) + f64((f64(shared_ny_1019) * f64(shared_ny_1019)))) > f64(1.0)))return 0.0;
(shared_o_1015.v_a = shared_a_1006);
return shared_c_1005;
return NaN;}
function shared_fn1042(shared_x_1043:f64=NaN,shared_y_1044:f64=NaN,shared_o_1045:Record4303=changetype<Record4303>(0)):f64{let shared_nx_1047:f64=(f64(((f64(shared_x_1043) - f64(shared_cx_1031)))) / f64(shared_rx_1033));let shared_ny_1049:f64=(f64(((f64(shared_y_1044) - f64(shared_cy_1032)))) / f64(shared_ry_1034));
if(((f64((f64(shared_nx_1047) * f64(shared_nx_1047))) + f64((f64(shared_ny_1049) * f64(shared_ny_1049)))) > f64(1.0)))return 0.0;
(shared_o_1045.v_a = shared_a_1036);
return shared_c_1035(shared_nx_1047,shared_ny_1049);
return NaN;}
function shared_fn1134(shared_px_1135:f64=NaN,shared_py_1136:f64=NaN,shared_o_1137:Record4303=changetype<Record4303>(0)):f64{let shared_d_1139:f64=(f64(hypot((f64(shared_px_1135) - f64(shared_x_1126)),(f64(shared_py_1136) - f64(shared_y_1128)))) / f64(shared_rr_1124));
(shared_o_1137.v_a = shared_a_1104);
return ((shared_d_1139 > f64(1.0))?0.0:shared_c_1103);
return NaN;}
function shared_fn1182(shared_px_1183:f64=NaN,shared_py_1184:f64=NaN,shared_o_1185:Record4303=changetype<Record4303>(0)):f64{let shared_d_1187:f64=(f64(hypot((f64(shared_px_1183) - f64(shared_x_1174)),(f64(shared_py_1184) - f64(shared_y_1176)))) / f64(shared_rr_1172));
(shared_o_1185.v_a = shared_a_1152);
return ((shared_d_1187 > f64(1.0))?0.0:shared_c_1151);
return NaN;}
function shared_fn1230(shared_px_1231:f64=NaN,shared_py_1232:f64=NaN,shared_o_1233:Record4303=changetype<Record4303>(0)):f64{let shared_d_1235:f64=(f64(hypot((f64(shared_px_1231) - f64(shared_x_1222)),(f64(shared_py_1232) - f64(shared_y_1224)))) / f64(shared_rr_1220));
(shared_o_1233.v_a = shared_a_1200);
return ((shared_d_1235 > f64(1.0))?0.0:shared_c_1199(shared_u_1218,shared_d_1235));
return NaN;}
function shared_fn1278(shared_px_1279:f64=NaN,shared_py_1280:f64=NaN,shared_o_1281:Record4303=changetype<Record4303>(0)):f64{let shared_d_1283:f64=(f64(hypot((f64(shared_px_1279) - f64(shared_x_1270)),(f64(shared_py_1280) - f64(shared_y_1272)))) / f64(shared_rr_1268));
(shared_o_1281.v_a = shared_a_1248);
return ((shared_d_1283 > f64(1.0))?0.0:shared_c_1247(shared_u_1266,shared_d_1283));
return NaN;}
function shared_fn1315(shared_x_1316:f64=NaN,shared_y_1317:f64=NaN,shared_o_1318:Record4303=changetype<Record4303>(0)):f64{let shared_inside_1320:bool=false;
{let shared_i_1322:f64=0.0;let shared_j_1324:f64=(f64(shared_n_1309) - f64(1.0));for(;(shared_i_1322 < f64(shared_n_1309));(shared_j_1324 = shared_i_1322++)){const $bind10747:Array<f64>|null=$get10746(shared_pts_1292,shared_i_1322);let shared_xi_1327:f64=$bind10747![0];let shared_yi_1329:f64=$bind10747![1];const $bind10749:Array<f64>|null=$get10748(shared_pts_1292,shared_j_1324);let shared_xj_1332:f64=$bind10749![0];let shared_yj_1334:f64=$bind10749![1];
if(($logical10750=((shared_yi_1329 > f64(shared_y_1317)) != (shared_yj_1334 > f64(shared_y_1317))),$logical10750?(shared_x_1316 < f64((f64((f64(((f64(((f64(shared_xj_1332) - f64(shared_xi_1327)))) * f64(((f64(shared_y_1317) - f64(shared_yi_1329))))))) / f64(((f64(shared_yj_1334) - f64(shared_yi_1329)))))) + f64(shared_xi_1327)))):false))(shared_inside_1320 = !(shared_inside_1320));}}
(shared_o_1318.v_a = shared_a_1294);
return (shared_inside_1320?(shared_c_1293):0.0);
return NaN;}
function shared_fn1366(shared_x_1367:f64=NaN,shared_y_1368:f64=NaN,shared_o_1369:Record4303=changetype<Record4303>(0)):f64{let shared_inside_1371:bool=false;
{let shared_i_1373:f64=0.0;let shared_j_1375:f64=(f64(shared_n_1360) - f64(1.0));for(;(shared_i_1373 < f64(shared_n_1360));(shared_j_1375 = shared_i_1373++)){const $bind10752:Array<f64>|null=$get10751(shared_pts_1343,shared_i_1373);let shared_xi_1378:f64=$bind10752![0];let shared_yi_1380:f64=$bind10752![1];const $bind10754:Array<f64>|null=$get10753(shared_pts_1343,shared_j_1375);let shared_xj_1383:f64=$bind10754![0];let shared_yj_1385:f64=$bind10754![1];
if(($logical10755=((shared_yi_1380 > f64(shared_y_1368)) != (shared_yj_1385 > f64(shared_y_1368))),$logical10755?(shared_x_1367 < f64((f64((f64(((f64(((f64(shared_xj_1383) - f64(shared_xi_1378)))) * f64(((f64(shared_y_1368) - f64(shared_yi_1380))))))) / f64(((f64(shared_yj_1385) - f64(shared_yi_1380)))))) + f64(shared_xi_1378)))):false))(shared_inside_1371 = !(shared_inside_1371));}}
(shared_o_1369.v_a = shared_a_1345);
return (shared_inside_1371?(shared_c_1344(shared_x_1367,shared_y_1368)):0.0);
return NaN;}
function shared_fn1423(shared_ch_1424:string=""):f64{return (isNaN($get10757(shared_pal_1397,shared_ch_1424))?0.0:hex($get10758(shared_pal_1397,shared_ch_1424)));
return NaN;}
function shared_fn1443(shared_x_1444:f64=NaN,shared_y_1445:f64=NaN,$arg2:Record4303=changetype<Record4303>(0)):f64{let shared_dx_1447:f64=(f64(shared_x_1444) - f64(shared_X_1398));let shared_dy_1449:f64=(f64(shared_y_1445) - f64(shared_Y_1399));let shared_u_1451:f64=(f64(((f64((f64(shared_dx_1447) * f64(shared_cs_1434))) + f64((f64(shared_dy_1449) * f64(shared_sn_1436)))))) / f64(shared_sx_1405));let shared_v_1453:f64=(f64(((f64((f64(-(shared_dx_1447)) * f64(shared_sn_1436))) + f64((f64(shared_dy_1449) * f64(shared_cs_1434)))))) / f64(shared_sy_1407));
let shared_q_1455:f64=Math.floor((f64(shared_ax_1401) + f64(shared_u_1451)));let shared_r_1457:f64=Math.floor((f64(shared_ay_1403) + f64(shared_v_1453)));
if(($logical10761=($logical10760=($logical10759=(shared_q_1455 < f64(0.0)),$logical10759?true:(shared_r_1457 < f64(0.0))),$logical10760?true:(shared_q_1455 >= f64(shared_W_1415))),$logical10761?true:(shared_r_1457 >= f64(shared_H_1413))))return 0.0;
if(shared_flip_1411)(shared_q_1455 = (f64((f64(shared_W_1415) - f64(1.0))) - f64(shared_q_1455)));
let shared_ch_1459:string=$get10762(shared_rows_1396,shared_r_1457)[i32(shared_q_1455)];
return (($logical10763=(shared_ch_1459 == "."),$logical10763?true:(shared_ch_1459 == " "))?0.0:shared_col_1419(shared_ch_1459));
return NaN;}
function shared_tongue_838(shared_p_1676:Writer=changetype<Writer>(0),shared_x_1677:f64=NaN,shared_y_1678:f64=NaN,shared_h_1679:f64=NaN,shared_w_1680:f64=NaN,shared_sx_1681:f64=NaN,shared_t_1682:f64=NaN,shared_D_1683:f64=NaN,shared_n_1684:f64=NaN,shared_heat_1685:Array<f64>=changetype<Array<f64>>(0),shared_only_1686:f64=-(1.0)):void{if((shared_h_1679 < f64(1.0)))return;
let shared_F1_1688:f64=Math.max(1.0,round((f64(9.0) * f64(shared_D_1683))));let shared_F2_1690:f64=Math.max(1.0,round((f64(4.0) * f64(shared_D_1683))));
{let shared_li_1692:f64=0.0;for(;(shared_li_1692 < f64(shared_LAYERS_1662.length));shared_li_1692++){if(($logical10764=(shared_only_1686 >= f64(0.0)),$logical10764?(shared_li_1692 != shared_only_1686):false))continue;
const $bind10766:Array<f64>|null=$get10765(shared_LAYERS_1662,shared_li_1692);let shared_lw_1695:f64=$bind10766![0];let shared_lh_1697:f64=$bind10766![1];let shared_ri_1699:f64=$bind10766![2];
let shared_H_1701:f64=(f64(shared_h_1679) * f64(shared_lh_1697));let shared_col_1703:f64=$get10767(shared_heat_1685,shared_ri_1699);
{let shared_r_1705:f64=0.0;for(;(shared_r_1705 <= f64(shared_H_1701));shared_r_1705++){let shared_u_1707:f64=(f64(shared_r_1705) / f64(Math.max(1.0,shared_H_1701)));
let shared_half_1709:f64=(f64((f64((f64((f64(shared_w_1680) * f64(shared_lw_1695))) * f64(pow((f64(1.0) - f64(shared_u_1707)),0.85)))) * f64(Math.min(1.0,(f64(((f64(shared_r_1705) + f64(1.5)))) / f64(3.5)))))) + f64((f64(shared_lnoise_857(shared_t_1682,shared_D_1683,shared_F1_1688,(f64(shared_r_1705) * f64(0.45)),shared_n_1684)) * f64(0.5))));
let shared_cx_1711:f64=(f64((f64(shared_x_1677) + f64((f64((f64((f64(shared_sx_1681) * f64(shared_u_1707))) * f64(shared_u_1707))) * f64(shared_lh_1697))))) + f64((f64((f64(shared_lnoise_857(shared_t_1682,shared_D_1683,shared_F2_1690,(f64(shared_r_1705) * f64(0.2)),(f64(shared_n_1684) + f64(7.0)))) * f64(shared_u_1707))) * f64(1.1))));
if((shared_half_1709 < f64(0.3)))continue;
{let shared_px_1713:f64=round((f64(shared_cx_1711) - f64(shared_half_1709)));for(;(shared_px_1713 <= f64(round((f64(shared_cx_1711) + f64(shared_half_1709)))));shared_px_1713++)shared_p_1676.px(shared_px_1713,round((f64(shared_y_1678) - f64(shared_r_1705))),shared_col_1703);}}}}}}
function shared_firePuff_840(shared_p_1723:Writer=changetype<Writer>(0),shared_x_1724:f64=NaN,shared_y_1725:f64=NaN,shared_k_1726:f64=NaN,shared_size_1727:f64=NaN,shared_seed_1728:f64=NaN,shared_heat_1729:Array<f64>=changetype<Array<f64>>(0)):void{let shared_age_1731:f64=(f64(1.0) - f64(shared_k_1726));let shared_n_1733:f64=shared_heat_1729.length;let shared_hot_1735:f64=Math.min(0.999,(f64(pow(shared_age_1731,0.62)) + f64((f64(((f64(shared_seed_1728) % f64(1.0)))) * f64(0.1)))));
let shared_idx_1737:f64=Math.min((f64(shared_n_1733) - f64(2.0)),Math.floor((f64(shared_hot_1735) * f64(((f64(shared_n_1733) - f64(1.0)))))));
let shared_r_1739:f64=(f64((f64(shared_size_1727) * f64(((f64(0.55) + f64((f64(0.45) * f64(Math.min(1.0,(f64(shared_age_1731) * f64(7.0))))))))))) * f64(((f64(1.0) - f64((f64(shared_age_1731) * f64(0.55)))))));let shared_c_1741:f64=$get10768(shared_heat_1729,shared_idx_1737);
if((shared_idx_1737 >= f64((f64(shared_n_1733) - f64(2.0)))))return shared_p_1723.disc(shared_x_1724,shared_y_1725,shared_r_1739,shared_c_1741,(f64(Math.min(1.0,(f64(shared_k_1726) * f64(3.0)))) * f64(0.85)));
shared_p_1723.circle(shared_x_1724,shared_y_1725,shared_r_1739,$get10769(shared_heat_1729,Math.min((f64(shared_n_1733) - f64(1.0)),(f64(shared_idx_1737) + f64(2.0)))));
shared_p_1723.circle((f64(shared_x_1724) - f64((f64(shared_r_1739) * f64(0.16)))),(f64(shared_y_1725) - f64((f64(shared_r_1739) * f64(0.22)))),(f64(shared_r_1739) * f64(0.78)),shared_c_1741);
if((shared_r_1739 > f64(1.6)))shared_p_1723.circle(shared_x_1724,(f64(shared_y_1725) - f64((f64(shared_r_1739) * f64(0.9)))),(f64(shared_r_1739) * f64(0.42)),shared_c_1741);
if(($logical10770=(shared_idx_1737 <= f64(3.0)),$logical10770?(shared_r_1739 > f64(1.8)):false))shared_p_1723.circle((f64(shared_x_1724) - f64((f64(shared_r_1739) * f64(0.28)))),(f64(shared_y_1725) - f64((f64(shared_r_1739) * f64(0.34)))),(f64(shared_r_1739) * f64(0.36)),$get10771(shared_heat_1729,Math.max(0.0,(f64(shared_idx_1737) - f64(1.0)))));
if((shared_idx_1737 < f64(6.0)))shared_p_1723.glow(shared_x_1724,shared_y_1725,(f64((f64(shared_r_1739) * f64(2.4))) + f64(2.0)),shared_c_1741,(f64(0.18) * f64(shared_k_1726)));}
function shared_shadow_842(shared_p_1752:Writer=changetype<Writer>(0),shared_cx_1753:f64=NaN,shared_cy_1754:f64=NaN,shared_rx_1755:f64=NaN,shared_ry_1756:f64=NaN,shared_c_1757:f64=NaN,shared_a_1758:f64=NaN):void{if(($logical10773=($logical10772=(shared_rx_1755 <= f64(0.0)),$logical10772?true:(shared_ry_1756 <= f64(0.0))),$logical10773?true:(shared_a_1758 <= f64(0.0))))return;
{let shared_y_1760:f64=Math.floor((f64(shared_cy_1754) - f64(shared_ry_1756)));for(;(shared_y_1760 <= f64(Math.ceil((f64(shared_cy_1754) + f64(shared_ry_1756)))));shared_y_1760++){let shared_x_1762:f64=Math.floor((f64(shared_cx_1753) - f64(shared_rx_1755)));for(;(shared_x_1762 <= f64(Math.ceil((f64(shared_cx_1753) + f64(shared_rx_1755)))));shared_x_1762++){let shared_d_1764:f64=(f64(pow(((f64(((f64((f64(shared_x_1762) + f64(0.5))) - f64(shared_cx_1753)))) / f64(shared_rx_1755))),2.0)) + f64(pow(((f64(((f64((f64(shared_y_1760) + f64(0.5))) - f64(shared_cy_1754)))) / f64(shared_ry_1756))),2.0)));
if((shared_d_1764 < f64(1.0)))shared_p_1752.blend(shared_x_1762,shared_y_1760,shared_c_1757,(f64(shared_a_1758) * f64(pow(((f64(1.0) - f64(shared_d_1764))),0.7))));}}}}
function shared_bounce_844(shared_x_1776:f64=NaN,shared_y_1777:f64=NaN,shared_vx_1778:f64=NaN,shared_vy_1779:f64=NaN,shared_age_1780:f64=NaN,shared_g_1781:f64=NaN,shared_floor_1782:f64=0.0,shared_e_1783:f64=0.45):Record7303{let shared_hops_1785:f64=0.0;
{for(;(shared_hops_1785 < f64(6.0));shared_hops_1785++){let shared_f_1787:Record4174=shared_toss_836(shared_x_1776,shared_y_1777,shared_vx_1778,shared_vy_1779,shared_age_1780,shared_g_1781,shared_floor_1782);
if(!(shared_f_1787.v_landed))return $object10774(shared_f_1787.v_x,shared_f_1787.v_y,shared_f_1787.v_vx,shared_f_1787.v_vy,shared_hops_1785,false);
let shared_vl_1789:f64=(f64(shared_vy_1779) + f64((f64(shared_g_1781) * f64(shared_f_1787.v_at))));
(shared_age_1780 -= shared_f_1787.v_at);
(shared_x_1776 = shared_f_1787.v_lx);
(shared_y_1777 = (f64(shared_floor_1782) - f64(0.01)));
(shared_vx_1778 *= 0.7);
(shared_vy_1779 = (f64(-(shared_vl_1789)) * f64(shared_e_1783)));
if((Math.abs(shared_vy_1779) < f64(25.0)))break;}}
return $object10775(shared_x_1776,(f64(shared_floor_1782) - f64(0.25)),0.0,0.0,shared_hops_1785,true);
return changetype<Record7303>(0);}
function scene_at_1791(scene_t_1821:f64=NaN,scene_hover_1822:f64=NaN):Record7414{let scene_a_1824:f64=(f64(((f64(scene_t_1821) / f64(scene_D_1809)))) * f64(TAU));
return $object10776((f64(3.0) * f64(sin(scene_a_1824))),(f64(-(scene_hover_1822)) + f64((f64(3.0) * f64(sin((f64((f64(2.0) * f64(scene_a_1824))) + f64(0.5))))))),(f64(((f64((f64(3.0) * f64(TAU))) * f64(cos(scene_a_1824))))) / f64(scene_D_1809)),(f64(((f64((f64(6.0) * f64(TAU))) * f64(cos((f64((f64(2.0) * f64(scene_a_1824))) + f64(0.5))))))) / f64(scene_D_1809)));
return changetype<Record7414>(0);}
function scene_jaw_1793(scene_t_1829:f64=NaN):f64{let scene_ch_1831:f64=Math.max(0.0,sin((f64((f64(((f64(scene_t_1829) / f64(scene_D_1809)))) * f64(TAU))) * f64(22.0))));let scene_b1_1833:f64=scene_burst_1839(scene_t_1829,0.15,0.75);let scene_b2_1835:f64=scene_burst_1839(scene_t_1829,1.3,1.95);
let scene_gape_1837:f64=scene_burst_1839(scene_t_1829,1.95,2.3);
return round(Math.max((f64((f64(scene_ch_1831) * f64(2.4))) * f64(Math.max(scene_b1_1833,scene_b2_1835))),(f64(scene_gape_1837) * f64(3.4))));
return NaN;}
function scene_fn1845(scene_t_1846:f64=NaN,scene_a_1847:f64=NaN,scene_b_1848:f64=NaN):f64{return ((($logical10777=(scene_t_1846 <= f64(scene_a_1847)),$logical10777?true:(scene_t_1846 >= f64(scene_b_1848)))?0.0:pow(sin((f64(Math.PI) * f64(((f64(((f64(scene_t_1846) - f64(scene_a_1847)))) / f64(((f64(scene_b_1848) - f64(scene_a_1847))))))))),0.5)));
return NaN;}
function scene_fn1854(scene_t_1855:f64=NaN):f64{return (f64((f64(0.74) + f64((f64(0.16) * f64(shared_lnoise_857(scene_t_1855,scene_D_1809,18.0,0.0,1.0)))))) + f64((f64(0.1) * f64(shared_lnoise_857(scene_t_1855,scene_D_1809,46.0,0.0,2.0)))));
return NaN;}
function scene_fn1862(scene_x_1863:f64=NaN,scene_y_1864:f64=NaN):bool{return ((f64(pow(((f64(scene_x_1863) / f64(11.0))),2.0)) + f64(pow(((f64(((f64(scene_y_1864) + f64(6.0)))) / f64(10.5))),2.0))) <= f64(1.0));
return false;}
function scene_fn1871(scene_x_1872:f64=NaN,scene_y_1873:f64=NaN):bool{return ($logical10779=($logical10778=(scene_y_1873 >= f64(-(3.0))),$logical10778?(scene_y_1873 <= f64(6.5)):false),$logical10779?(Math.abs(scene_x_1872) <= f64(lerp(10.2,7.2,(f64(((f64(scene_y_1873) + f64(3.0)))) / f64(9.5))))):false);
return false;}
function scene_fn1880(scene_x_1881:f64=NaN,scene_y_1882:f64=NaN):bool{return ($logical10780=scene_inCranium_1857(scene_x_1881,scene_y_1882),$logical10780?true:scene_inFace_1866(scene_x_1881,scene_y_1882));
return false;}
function scene_fn1888(scene_x_1889:f64=NaN):f64{return (f64(-(6.6)) + f64((f64(((f64(8.5) - f64(Math.abs(scene_x_1889))))) * f64(0.3))));
return NaN;}
function scene_fn1896(scene_x_1897:f64=NaN,scene_y_1898:f64=NaN):bool{return ($logical10781=((f64(pow(((f64(((f64(Math.abs(scene_x_1897)) - f64(5.1)))) / f64(3.3))),2.0)) + f64(pow(((f64(((f64(scene_y_1898) + f64(2.9)))) / f64(3.3))),2.0))) <= f64(1.0)),$logical10781?(scene_y_1898 > f64(scene_browY_1884(scene_x_1897))):false);
return false;}
function scene_fn1908(scene_x_1909:f64=NaN):f64{return (f64(-(6.0)) - f64((f64(10.5) * f64(Math.sqrt(Math.max(0.0,(f64(1.0) - f64(pow(((f64(scene_x_1909) / f64(11.0))),2.0)))))))));
return NaN;}
function scene_skull_1795(scene_g_1918:Record1910=changetype<Record1910>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),scene_open_1921:f64=NaN,scene_t_1922:f64=NaN):void{scene_B_1919=$arg1;scene_F_1920=$arg2;scene_warm_1924=mix($get10782(scene_B_1919,6.0),$get10783(scene_F_1920,6.0),0.45);scene_rim_1926=mix($get10784(scene_B_1919,5.0),$get10785(scene_F_1920,5.0),0.3);
scene_lx_1928=-(4.0);scene_ly_1930=-(15.0);scene_lit_1932=scene_fn1938;
scene_g_1918.clear();
scene_g_1918.shade(-(12.0),-(17.0),12.0,8.0,scene_fn1947);
scene_g_1918.shade(-(9.0),-(7.0),9.0,1.0,scene_fn1961);
{const $items10786=scene_NOSE_1900;for(let $i10787:i32=0;$i10787<$items10786.length;$i10787++){const $bind10788:Array<f64>=$items10786[$i10787];let scene_x_1966:f64=$bind10788[0];let scene_y_1968:f64=$bind10788[1];scene_g_1918.set(scene_x_1966,scene_y_1968,((scene_y_1968 == 3.0)?$get10789(scene_B_1919,1.0):scene_SOCKET_1813));}}
scene_g_1918.set(-(1.0),3.0,$get10790(scene_B_1919,2.0));
scene_g_1918.set(0.0,3.0,$get10791(scene_B_1919,2.0));
{const $items10792=scene_CRACK_1902;for(let $i10793:i32=0;$i10793<$items10792.length;$i10793++){const $bind10794:Array<f64>=$items10792[$i10793];let scene_x_1971:f64=$bind10794[0];let scene_y_1973:f64=$bind10794[1];(scene_g_1918.set(scene_x_1971,scene_y_1973,$get10795(scene_B_1919,1.0)) , scene_g_1918.set((f64(scene_x_1971) - f64(1.0)),scene_y_1973,$get10796(scene_B_1919,5.0)));}}
scene_g_1918.set(7.0,-(7.0),$get10797(scene_B_1919,1.0));
scene_g_1918.set(8.0,-(6.0),$get10798(scene_B_1919,1.0));
scene_jy_1975=(f64(8.0) + f64(scene_open_1921));
scene_g_1918.shade(-(8.0),4.0,8.0,(f64(scene_jy_1975) + f64(6.0)),scene_fn1980);
if((scene_open_1921 > f64(0.0))){let scene_y_1994:f64=8.0;for(;(scene_y_1994 < f64(scene_jy_1975));scene_y_1994++){let scene_x_1996:f64=-(6.0);for(;(scene_x_1996 <= f64(5.0));scene_x_1996++)scene_g_1918.set(scene_x_1996,scene_y_1994,((scene_y_1994 == (f64(scene_jy_1975) - f64(1.0)))?mix(scene_SOCKET_1813,$get10799(scene_F_1920,3.0),0.5):scene_SOCKET_1813));}}
scene_g_1918.outline_F(scene_fn2003);}
function scene_fn1938(scene_x_1939:f64=NaN,scene_y_1940:f64=NaN,scene_k_1941:f64=NaN):bool{return scene_inSkull_1875((f64(scene_lx_1928) + f64((f64(((f64(scene_x_1939) - f64(scene_lx_1928)))) / f64(scene_k_1941)))),(f64(scene_ly_1930) + f64((f64(((f64(scene_y_1940) - f64(scene_ly_1930)))) / f64(scene_k_1941)))));
return false;}
function scene_fn1947(scene_x_1948:f64=NaN,scene_y_1949:f64=NaN,scene_o_1950:Record4303=changetype<Record4303>(0)):f64{if(!(scene_inSkull_1875(scene_x_1948,scene_y_1949)))return 0.0;
let scene_c_1952:f64=(scene_lit_1932(scene_x_1948,scene_y_1949,0.45)?$get10800(scene_B_1919,5.0):(scene_lit_1932(scene_x_1948,scene_y_1949,0.74)?$get10801(scene_B_1919,4.0):$get10802(scene_B_1919,3.0)));
if(($logical10804=($logical10803=(Math.abs(scene_x_1948) > f64(8.2)),$logical10803?(scene_y_1949 > f64(-(7.0))):false),$logical10804?(scene_y_1949 < f64(-(1.0))):false))(scene_c_1952 = ((scene_x_1948 < f64(0.0))?$get10805(scene_B_1919,3.0):$get10806(scene_B_1919,2.0)));
if(($logical10808=!(scene_inSkull_1875((f64(scene_x_1948) + f64(2.0)),(f64(scene_y_1949) + f64(2.2)))),$logical10808?true:(($logical10807=(scene_x_1948 > f64(0.0)),$logical10807?!(scene_inSkull_1875((f64(scene_x_1948) + f64(2.6)),scene_y_1949)):false))))(scene_c_1952 = $get10809(scene_B_1919,2.0));
if(($logical10810=!(scene_inSkull_1875((f64(scene_x_1948) + f64(1.0)),(f64(scene_y_1949) + f64(1.2)))),$logical10810?(scene_y_1949 > f64(2.0)):false))(scene_c_1952 = $get10811(scene_B_1919,1.0));
if(!(scene_inSkull_1875(scene_x_1948,(f64(scene_y_1949) - f64(1.5)))))(scene_c_1952 = ((Math.abs(scene_x_1948) < f64(7.0))?scene_warm_1924:scene_rim_1926));else if(($logical10812=!(scene_inSkull_1875(scene_x_1948,(f64(scene_y_1949) - f64(2.5)))),$logical10812?(Math.abs(scene_x_1948) < f64(6.0)):false))(scene_c_1952 = scene_rim_1926);
if(($logical10815=($logical10814=($logical10813=(scene_y_1949 > f64((f64(scene_browY_1884(scene_x_1948)) - f64(1.2)))),$logical10813?(scene_y_1949 < f64((f64(scene_browY_1884(scene_x_1948)) + f64(0.4)))):false),$logical10814?(Math.abs(scene_x_1948) > f64(1.6)):false),$logical10815?(Math.abs(scene_x_1948) < f64(8.6)):false))(scene_c_1952 = ((scene_x_1948 < f64(0.0))?$get10816(scene_B_1919,4.0):$get10817(scene_B_1919,3.0)));
if(($logical10820=($logical10819=($logical10818=(Math.abs(scene_x_1948) > f64(6.2)),$logical10818?(Math.abs(scene_x_1948) < f64(9.2)):false),$logical10819?(scene_y_1949 > f64(0.0)):false),$logical10820?(scene_y_1949 < f64(2.0)):false))(scene_c_1952 = ((scene_x_1948 < f64(0.0))?$get10821(scene_B_1919,5.0):$get10822(scene_B_1919,3.0)));
if((scene_y_1949 > f64(6.0))){if((Math.abs(scene_x_1948) > f64(6.4)))return 0.0;
let scene_cx_1954:f64=Math.floor(scene_x_1948);let scene_gap_1956:bool=($logical10825=($logical10824=($logical10823=(scene_cx_1954 == -(6.0)),$logical10823?true:(scene_cx_1954 == -(3.0))),$logical10824?true:(scene_cx_1954 == 2.0)),$logical10825?true:(scene_cx_1954 == 5.0));
(scene_c_1952 = (scene_gap_1956?$get10826(scene_B_1919,1.0):((scene_y_1949 < f64(7.0))?(((scene_x_1948 < f64(0.0))?$get10827(scene_B_1919,5.0):$get10828(scene_B_1919,4.0))):(($logical10829=(scene_cx_1954 == -(1.0)),$logical10829?true:(scene_cx_1954 == 0.0))?$get10830(scene_B_1919,3.0):$get10831(scene_B_1919,4.0)))));}
return scene_c_1952;
return NaN;}
function scene_fn1961(scene_x_1962:f64=NaN,scene_y_1963:f64=NaN,$arg2:Record4303=changetype<Record4303>(0)):f64{if(!(scene_inSocket_1891(scene_x_1962,scene_y_1963)))return 0.0;
if(!(scene_inSocket_1891(scene_x_1962,(f64(scene_y_1963) + f64(1.3)))))return mix($get10832(scene_B_1919,2.0),$get10833(scene_F_1920,4.0),0.55);
return scene_SOCKET_1813;
return NaN;}
function scene_fn1980(scene_x_1981:f64=NaN,scene_y_1982:f64=NaN,$arg2:Record4303=changetype<Record4303>(0)):f64{let scene_ax_1984:f64=Math.abs(scene_x_1981);
if(($logical10836=($logical10835=($logical10834=(scene_ax_1984 > f64(6.6)),$logical10834?(scene_ax_1984 < f64(8.1)):false),$logical10835?(scene_y_1982 > f64(4.0)):false),$logical10836?(scene_y_1982 < f64((f64(scene_jy_1975) + f64(2.0)))):false))return ((scene_x_1981 < f64(0.0))?$get10837(scene_B_1919,3.0):$get10838(scene_B_1919,2.0));
if(($logical10839=(scene_y_1982 < f64(scene_jy_1975)),$logical10839?true:(scene_y_1982 > f64((f64(scene_jy_1975) + f64(5.5))))))return 0.0;
let scene_v_1986:f64=(f64(scene_y_1982) - f64(scene_jy_1975));let scene_hw_1988:f64=(f64((f64(7.4) - f64((f64(scene_v_1986) * f64(0.45))))) - f64((((scene_v_1986 > f64(4.0))?(f64(((f64(scene_v_1986) - f64(4.0)))) * f64(1.2)):0.0))));
if((scene_ax_1984 > f64(scene_hw_1988)))return 0.0;
if((scene_v_1986 < f64(1.5))){if((scene_ax_1984 > f64(6.0)))return ((scene_x_1981 < f64(0.0))?$get10840(scene_B_1919,4.0):$get10841(scene_B_1919,3.0));
let scene_cx_1990:f64=Math.floor(scene_x_1981);let scene_gap_1992:bool=($logical10844=($logical10843=($logical10842=(scene_cx_1990 == -(5.0)),$logical10842?true:(scene_cx_1990 == -(2.0))),$logical10843?true:(scene_cx_1990 == 1.0)),$logical10844?true:(scene_cx_1990 == 4.0));
return (scene_gap_1992?$get10845(scene_B_1919,1.0):((scene_v_1986 < f64(1.0))?$get10846(scene_B_1919,5.0):$get10847(scene_B_1919,4.0)));}
return (!(scene_inJaw_1797((f64(scene_x_1981) + f64(1.6)),(f64(scene_y_1982) + f64(1.6)),scene_jy_1975))?$get10848(scene_B_1919,1.0):((scene_v_1986 < f64(2.5))?(((scene_x_1981 < f64(0.0))?$get10849(scene_B_1919,4.0):$get10850(scene_B_1919,3.0))):$get10851(scene_B_1919,3.0)));
return NaN;}
function scene_fn2003(scene_x_2004:f64=NaN,scene_y_2005:f64=NaN,scene_nx_2006:f64=NaN,scene_ny_2007:f64=NaN):f64{return (((scene_ny_2007 < f64(0.0))?mix($get10852(scene_B_1919,0.0),$get10853(scene_F_1920,1.0),0.75):$get10854(scene_B_1919,0.0)));
return NaN;}
function scene_inJaw_1797(scene_x_2014:f64=NaN,scene_y_2015:f64=NaN,scene_jy_2016:f64=NaN):bool{let scene_v_2018:f64=(f64(scene_y_2015) - f64(scene_jy_2016));let scene_hw_2020:f64=(f64((f64(7.4) - f64((f64(scene_v_2018) * f64(0.45))))) - f64((((scene_v_2018 > f64(4.0))?(f64(((f64(scene_v_2018) - f64(4.0)))) * f64(1.2)):0.0))));
return ($logical10856=($logical10855=(scene_v_2018 >= f64(0.0)),$logical10855?(scene_v_2018 <= f64(5.5)):false),$logical10856?(Math.abs(scene_x_2014) <= f64(scene_hw_2020)):false);
return false;}
function scene_crown_1799(scene_seed_2025:f64=NaN):Array<Record2034>{let scene_out_2027:Array<Record2034>=[];
{let scene_x_2029:f64=-(10.0);for(;(scene_x_2029 <= f64(10.0));(scene_x_2029 += 2.0))scene_out_2027.push($object10857(scene_x_2029,(f64(13.0) + f64((f64(13.0) * f64(((f64(1.0) - f64(pow(((f64(scene_x_2029) / f64(11.0))),2.0)))))))),(f64(2.3) + f64((f64(rand((f64(scene_x_2029) + f64(20.0)),scene_seed_2025,3.0)) * f64(0.8)))),(f64((f64(37.0) + f64((f64(scene_x_2029) * f64(3.0))))) + f64((f64(scene_seed_2025) * f64(11.0)))),false));}
{const $items10859=[-(1.0),1.0];for(let $i10860:i32=0;$i10860<$items10859.length;$i10860++){let scene_s_2031:f64=$items10859[$i10860];scene_out_2027.push($object10861((f64(scene_s_2031) * f64(11.0)),-(5.0),10.0,1.8,(f64((f64(61.0) + f64((f64(scene_s_2031) * f64(13.0))))) + f64((f64(scene_seed_2025) * f64(5.0)))),false));}}
{let scene_x_2033:f64=-(5.0);for(;(scene_x_2033 <= f64(5.0));(scene_x_2033 += 2.5))scene_out_2027.push($object10863(scene_x_2033,(f64(5.0) + f64((f64(3.0) * f64(rand((f64((f64(scene_x_2033) * f64(4.0))) + f64(20.0)),scene_seed_2025,5.0))))),1.6,(f64((f64(91.0) + f64((f64(scene_x_2033) * f64(5.0))))) + f64((f64(scene_seed_2025) * f64(7.0)))),true));}
return scene_out_2027;
return changetype<Array<Record2034>>(0);}
function scene_height_1801(scene_f_2040:Record2034=changetype<Record2034>(0),scene_t_2041:f64=NaN,scene_k_2042:f64=NaN):f64{let scene_leap_2044:f64=(f64(Math.max(0.0,(f64(shared_lnoise_857(scene_t_2041,scene_D_1809,6.0,(f64(scene_f_2040.v_n) * f64(3.1)),70.0)) - f64(0.55)))) * f64(1.6));
return (f64(((f64((f64(scene_f_2040.v_h) + f64((f64((f64(0.25) * f64(scene_f_2040.v_h))) * f64(shared_lnoise_857(scene_t_2041,scene_D_1809,8.0,(f64(scene_f_2040.v_n) * f64(1.7)),5.0)))))) + f64((f64(scene_f_2040.v_h) * f64(scene_leap_2044)))))) * f64(((f64(0.9) + f64((f64(0.1) * f64(scene_k_2042)))))));
return NaN;}
function scene_draw_1803(scene_p_2050:Writer=changetype<Writer>(0),scene_time_2051:f64=NaN,scene_o_2052:Record2286=changetype<Record2286>(0)):void{scene_t_2054=shared_shift_846(scene_time_2051,scene_D_1809,scene_o_2052.v_seed);let scene_F_2056:Array<f64>=fit(scene_o_2052.v_palette,9.0);let scene_heat_2058:Array<f64>=$spread10866(scene_F_2056).reverse();let scene_B_2060:Array<f64>=fit(scene_o_2052.v_bone,7.0);
let scene_S_2062:Record7414=scene_at_1791(scene_t_2054,scene_o_2052.v_hover);scene_k_2064=scene_flick_1850(scene_t_2054);scene_lean_2066=clamp((f64(-(scene_S_2062.v_vx)) / f64(60.0)),-(0.8),0.8);let scene_stretch_2068:f64=clamp((f64(scene_S_2062.v_vy) / f64(90.0)),-(0.3),0.45);
let scene_tongues_2070:Array<Record2034>=stableSort<Record2034>(((scene_crown_1799(scene_o_2052.v_seed))!),scene_fn2075);
let scene_X_2079:f64=round(scene_S_2062.v_x);let scene_Y_2081:f64=round(scene_S_2062.v_y);
let scene_lick_2083:((a0:Record2034)=>f64)=scene_fn2087;
{let scene_li_2090:f64=0.0;for(;(scene_li_2090 < f64(4.0));scene_li_2090++){const $items10868=scene_tongues_2070;for(let $i10869:i32=0;$i10869<$items10868.length;$i10869++){let scene_f_2092:Record2034=$items10868[$i10869];if(!(scene_f_2092.v_front))shared_tongue_838(scene_p_2050,(f64(scene_X_2079) + f64(scene_f_2092.v_x)),(f64(scene_Y_2081) + f64((($nullish10870=scene_f_2092.v_y,(isNaN($nullish10870)?(f64(scene_topY_1904(scene_f_2092.v_x)) + f64(3.0)):$nullish10870))))),(f64(scene_height_1801(scene_f_2092,scene_t_2054,scene_k_2064)) * f64(((f64(1.0) + f64(scene_stretch_2068))))),(f64(scene_f_2092.v_w) * f64(((f64(1.0) - f64((f64(0.25) * f64(Math.abs(scene_lean_2066)))))))),scene_lick_2083(scene_f_2092),scene_t_2054,scene_D_1809,scene_f_2092.v_n,scene_heat_2058,scene_li_2090);}}}
scene_particles_1805(scene_p_2050,scene_t_2054,scene_o_2052,scene_heat_2058,scene_F_2056,true);
let scene_g_2094:Record1910=scene_GRID_1811;
scene_skull_1795(scene_g_2094,scene_B_2060,scene_F_2056,scene_jaw_1793(scene_t_2054),scene_t_2054);
scene_g_2094.draw(scene_p_2050,1.0,scene_X_2079,scene_Y_2081);
{const $items10871=[-(1.0),1.0];for(let $i10872:i32=0;$i10872<$items10871.length;$i10872++){let scene_s_2096:f64=$items10871[$i10872];{let scene_ex_2098:f64=(f64((f64(scene_X_2079) + f64((f64(scene_s_2096) * f64(5.1))))) - f64(0.5));let scene_ey_2100:f64=(f64(scene_Y_2081) - f64(2.4));let scene_fl_2102:f64=(f64(0.75) + f64((f64(0.25) * f64(shared_lnoise_857(scene_t_2054,scene_D_1809,30.0,(f64(scene_s_2096) * f64(9.0)),12.0)))));
scene_p_2050.px(scene_ex_2098,scene_ey_2100,$get10873(scene_heat_2058,0.0));
scene_p_2050.px((f64(scene_ex_2098) + f64(1.0)),scene_ey_2100,$get10874(scene_heat_2058,1.0));
scene_p_2050.px(scene_ex_2098,(f64(scene_ey_2100) + f64(1.0)),$get10875(scene_heat_2058,2.0));
scene_p_2050.px((f64(scene_ex_2098) + f64(1.0)),(f64(scene_ey_2100) + f64(1.0)),$get10876(scene_heat_2058,3.0));
if((scene_fl_2102 > f64(0.8)))(scene_p_2050.px(scene_ex_2098,(f64(scene_ey_2100) - f64(1.0)),$get10877(scene_heat_2058,3.0)) , scene_p_2050.px((f64(scene_ex_2098) + f64(1.0)),(f64(scene_ey_2100) - f64(1.0)),$get10878(scene_heat_2058,5.0)));
scene_p_2050.glow((f64(scene_ex_2098) + f64(1.0)),(f64(scene_ey_2100) + f64(1.0)),6.0,$get10879(scene_F_2056,5.0),(f64(0.45) * f64(scene_fl_2102)));
scene_p_2050.glow((f64(scene_ex_2098) + f64(1.0)),(f64(scene_ey_2100) + f64(0.5)),3.0,$get10880(scene_F_2056,7.0),(f64(0.5) * f64(scene_fl_2102)));}}}
let scene_open_2104:f64=scene_jaw_1793(scene_t_2054);
if((scene_open_2104 > f64(0.0)))scene_p_2050.glow(scene_X_2079,(f64((f64(scene_Y_2081) + f64(8.0))) + f64((f64(scene_open_2104) * f64(0.5)))),(f64(4.0) + f64((f64(scene_open_2104) * f64(2.0)))),$get10881(scene_F_2056,5.0),(f64(0.25) * f64(scene_open_2104)));
{let scene_i_2106:f64=0.0;for(;(scene_i_2106 < f64(9.0));scene_i_2106++){let scene_r_2108:Rng=rng(scene_o_2052.v_seed,scene_i_2106,21.0);let scene_born_2110:f64=(f64(1.98) + f64((f64(scene_i_2106) * f64(0.03))));let scene_age_2112:f64=wrap((f64(scene_t_2054) - f64(scene_born_2110)),scene_D_1809);let scene_L_2114:f64=scene_r_2108.range(0.25,0.45);
if((scene_age_2112 >= f64(scene_L_2114)))continue;
let scene_S0_2116:Record7414=scene_at_1791(scene_born_2110,scene_o_2052.v_hover);const $bind10882:Array<f64>=fly((f64(scene_S0_2116.v_x) + f64(scene_r_2108.range(-(3.0),3.0))),(f64(scene_S0_2116.v_y) + f64(11.0)),scene_r_2108.range(-(22.0),22.0),scene_r_2108.range(40.0,75.0),scene_age_2112,-(70.0),3.5);let scene_x_2119:f64=$bind10882[0];let scene_y_2121:f64=$bind10882[1];
shared_firePuff_840(scene_p_2050,scene_x_2119,scene_y_2121,(f64(1.0) - f64((f64(scene_age_2112) / f64(scene_L_2114)))),scene_r_2108.range(1.1,2.0),(f64(scene_r_2108.next()) * f64(100.0)),scene_heat_2058);}}
{let scene_li_2123:f64=0.0;for(;(scene_li_2123 < f64(4.0));scene_li_2123++){const $items10883=scene_tongues_2070;for(let $i10884:i32=0;$i10884<$items10883.length;$i10884++){let scene_f_2125:Record2034=$items10883[$i10884];if(scene_f_2125.v_front)shared_tongue_838(scene_p_2050,(f64(scene_X_2079) + f64(scene_f_2125.v_x)),(f64((f64(scene_Y_2081) + f64(scene_topY_1904(scene_f_2125.v_x)))) + f64(1.5)),(f64(scene_height_1801(scene_f_2125,scene_t_2054,scene_k_2064)) * f64(((f64(1.0) + f64(scene_stretch_2068))))),scene_f_2125.v_w,(f64(scene_lick_2083(scene_f_2125)) * f64(0.6)),scene_t_2054,scene_D_1809,scene_f_2125.v_n,scene_heat_2058,scene_li_2123);}}}
scene_particles_1805(scene_p_2050,scene_t_2054,scene_o_2052,scene_heat_2058,scene_F_2056,false);
let scene_br_2127:f64=(f64(0.92) + f64((f64(0.08) * f64(sin((f64((f64(((f64(scene_t_2054) / f64(scene_D_1809)))) * f64(TAU))) * f64(2.0)))))));
scene_p_2050.glow((f64(scene_X_2079) + f64((f64(scene_lean_2066) * f64(4.0)))),(f64(scene_Y_2081) - f64(20.0)),(f64((f64(74.0) * f64(scene_br_2127))) * f64(((f64(0.9) + f64((f64(0.1) * f64(scene_k_2064))))))),mix($get10885(scene_F_2056,4.0),$get10886(scene_F_2056,5.0),0.5),(f64(0.48) * f64(scene_k_2064)));
scene_p_2050.glow(scene_X_2079,(f64(scene_Y_2081) - f64(21.0)),24.0,$get10887(scene_F_2056,6.0),(f64(0.3) * f64(scene_k_2064)));
scene_p_2050.glow(scene_X_2079,(f64(scene_Y_2081) - f64(15.0)),9.0,$get10888(scene_F_2056,8.0),(f64(0.16) * f64(scene_k_2064)));}
function scene_fn2075(scene_a_2076:Record2034=changetype<Record2034>(0),scene_b_2077:Record2034=changetype<Record2034>(0)):f64{return (f64(Math.abs(scene_b_2077.v_x)) - f64(Math.abs(scene_a_2076.v_x)));
return NaN;}
function scene_fn2087(scene_f_2088:Record2034=changetype<Record2034>(0)):f64{return (f64((f64((f64(shared_lnoise_857(scene_t_2054,scene_D_1809,5.0,scene_f_2088.v_n,40.0)) * f64(2.0))) + f64((f64((f64(scene_lean_2066) * f64(scene_height_1801(scene_f_2088,scene_t_2054,scene_k_2064)))) * f64(0.9))))) - f64(clamp((f64(scene_f_2088.v_x) * f64(0.25)),-(2.0),2.0)));
return NaN;}
function scene_particles_1805($arg0:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:Record2286=changetype<Record2286>(0),$arg3:Array<f64>=changetype<Array<f64>>(0),$arg4:Array<f64>=changetype<Array<f64>>(0),scene_back_2141:bool=false):void{scene_p_2136=$arg0;scene_t_2137=$arg1;scene_o_2138=$arg2;scene_heat_2139=$arg3;scene_F_2140=$arg4;scene_sw_2143=scene_SWARM_1815.begin(scene_t_2137);
(scene_sw_2143.v_ps.sparks = [$get10889(scene_F_2140,7.0),$get10890(scene_F_2140,6.0),$get10891(scene_F_2140,4.0),$get10892(scene_F_2140,2.0)]);
if(scene_back_2141){$cycle10893(scene_t_2137,scene_D_1809,15.0,(f64((f64(scene_o_2138.v_seed) * f64(7.0))) + f64(1.0)),scene_fn2147,scene_fn2154);
scene_sw_2143.draw(scene_p_2136,NaN);
return;}
$cycle10894(scene_t_2137,scene_D_1809,40.0,(f64((f64(scene_o_2138.v_seed) * f64(7.0))) + f64(2.0)),scene_fn2172,scene_fn2179);
$cycle10895(scene_t_2137,scene_D_1809,18.0,(f64((f64(scene_o_2138.v_seed) * f64(7.0))) + f64(3.0)),0.26,scene_fn2203);
$cycle10896(scene_t_2137,scene_D_1809,24.0,(f64((f64(scene_o_2138.v_seed) * f64(7.0))) + f64(4.0)),scene_fn2226,scene_fn2233);
if(scene_o_2138.v_floor)$cycle10897(scene_t_2137,scene_D_1809,5.0,(f64((f64(scene_o_2138.v_seed) * f64(7.0))) + f64(5.0)),scene_fn2253,scene_fn2260);
scene_sw_2143.draw(scene_p_2136,NaN);}
function scene_fn2147(scene_r_2148:Rng=changetype<Rng>(0)):f64{return scene_r_2148.range(1.7,2.5);
return NaN;}
function scene_fn2154(scene_age_2155:f64=NaN,scene_L_2156:f64=NaN,scene_r_2157:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_S0_2159:Record7414=scene_at_1791(wrap((f64(scene_t_2137) - f64(scene_age_2155)),scene_D_1809),scene_o_2138.v_hover);let scene_x0_2161:f64=(f64(scene_S0_2159.v_x) + f64(scene_r_2157.range(-(6.0),6.0)));let scene_y0_2163:f64=(f64((f64(scene_S0_2159.v_y) - f64(22.0))) - f64(scene_r_2157.range(0.0,8.0)));
const $bind10898:Array<f64>=fly(scene_x0_2161,scene_y0_2163,scene_r_2157.range(-(5.0),5.0),-(scene_r_2157.range(16.0,26.0)),scene_age_2155,-(12.0),1.2);let scene_x_2166:f64=$bind10898[0];let scene_y_2168:f64=$bind10898[1];
scene_sw_2143.add(8.0,(f64(scene_x_2166) + f64((f64((f64(sin((f64((f64(scene_age_2155) * f64(1.3))) + f64((f64(scene_r_2157.next()) * f64(6.0)))))) * f64(3.0))) * f64(scene_age_2155)))),scene_y_2168,0.0,0.0,scene_age_2155,scene_L_2156,mix(hex(-10070693.0),$get10899(scene_F_2140,2.0),0.3),scene_r_2157.range(2.8,4.4),support_PF_615.v_BIG);}
function scene_fn2172(scene_r_2173:Rng=changetype<Rng>(0)):f64{return scene_r_2173.range(0.18,0.36);
return NaN;}
function scene_fn2179(scene_age_2180:f64=NaN,scene_L_2181:f64=NaN,scene_r_2182:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_S0_2184:Record7414=scene_at_1791(wrap((f64(scene_t_2137) - f64(scene_age_2180)),scene_D_1809),scene_o_2138.v_hover);let scene_side_2186:bool=scene_r_2182.chance(0.3);let scene_a_2188:f64=(scene_side_2186?(f64(scene_r_2182.sign()) * f64(scene_r_2182.range(0.9,1.45))):scene_r_2182.range(-(0.8),0.8));
let scene_x0_2190:f64=(f64(scene_S0_2184.v_x) + f64((f64(sin(scene_a_2188)) * f64(10.5))));let scene_y0_2192:f64=(f64((f64((f64(scene_S0_2184.v_y) - f64(6.0))) - f64((f64(cos(scene_a_2188)) * f64(10.0))))) - f64(((scene_side_2186?0.0:scene_r_2182.range(2.0,10.0)))));
const $bind10900:Array<f64>=fly(scene_x0_2190,scene_y0_2192,(f64(scene_r_2182.range(-(6.0),6.0)) + f64((f64(sin(scene_a_2188)) * f64(6.0)))),-(scene_r_2182.range(18.0,34.0)),scene_age_2180,-(95.0),3.2);let scene_x_2195:f64=$bind10900[0];let scene_y_2197:f64=$bind10900[1];
shared_firePuff_840(scene_p_2136,(f64(scene_x_2195) + f64((f64(sin((f64((f64(scene_age_2180) * f64(17.0))) + f64((f64(scene_r_2182.next()) * f64(6.0)))))) * f64(0.8)))),scene_y_2197,(f64(1.0) - f64((f64(scene_age_2180) / f64(scene_L_2181)))),scene_r_2182.range(1.0,2.2),(f64(scene_r_2182.next()) * f64(100.0)),scene_heat_2139);}
function scene_fn2203(scene_age_2204:f64=NaN,scene_L_2205:f64=NaN,scene_r_2206:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_S0_2208:Record7414=scene_at_1791(wrap((f64(scene_t_2137) - f64(scene_age_2204)),scene_D_1809),scene_o_2138.v_hover);let scene_fx_2210:f64=scene_r_2206.range(-(10.0),10.0);let scene_x0_2212:f64=(f64(scene_S0_2208.v_x) + f64(scene_fx_2210));let scene_y0_2214:f64=(f64((f64(scene_S0_2208.v_y) + f64(scene_topY_1904(scene_fx_2210)))) - f64((f64(scene_r_2206.range(4.0,16.0)) * f64(((f64(1.0) - f64((f64(Math.abs(scene_fx_2210)) / f64(14.0)))))))));
let scene_kk_2216:f64=(f64(1.0) - f64((f64(scene_age_2204) / f64(scene_L_2205))));let scene_x_2218:f64=(f64(scene_x0_2212) + f64((f64(scene_r_2206.range(-(3.0),3.0)) * f64(scene_age_2204))));let scene_y_2220:f64=(f64(scene_y0_2214) - f64((f64(scene_r_2206.range(12.0,20.0)) * f64(scene_age_2204))));let scene_rr_2222:f64=(f64(scene_r_2206.range(0.9,1.7)) * f64(((f64(0.4) + f64((f64(0.6) * f64(scene_kk_2216)))))));
scene_p_2136.circle(scene_x_2218,scene_y_2220,(f64(scene_rr_2222) + f64(0.6)),((scene_kk_2216 > f64(0.5))?$get10901(scene_heat_2139,5.0):$get10902(scene_heat_2139,6.0)));
if((scene_kk_2216 > f64(0.35)))scene_p_2136.circle(scene_x_2218,(f64(scene_y_2220) - f64(0.3)),(f64(scene_rr_2222) * f64(0.6)),((scene_kk_2216 > f64(0.7))?$get10903(scene_heat_2139,2.0):$get10904(scene_heat_2139,4.0)));}
function scene_fn2226(scene_r_2227:Rng=changetype<Rng>(0)):f64{return scene_r_2227.range(1.0,2.4);
return NaN;}
function scene_fn2233(scene_age_2234:f64=NaN,scene_L_2235:f64=NaN,scene_r_2236:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_S0_2238:Record7414=scene_at_1791(wrap((f64(scene_t_2137) - f64(scene_age_2234)),scene_D_1809),scene_o_2138.v_hover);let scene_x0_2240:f64=(f64(scene_S0_2238.v_x) + f64(scene_r_2236.range(-(11.0),11.0)));let scene_y0_2242:f64=(f64(scene_S0_2238.v_y) - f64(scene_r_2236.range(6.0,24.0)));let scene_s_2244:f64=(f64(scene_r_2236.next()) * f64(100.0));
const $bind10905:Array<f64>=fly(scene_x0_2240,scene_y0_2242,scene_r_2236.range(-(22.0),22.0),-(scene_r_2236.range(25.0,70.0)),scene_age_2234,-(20.0),1.6);let scene_x_2247:f64=$bind10905[0];let scene_y_2249:f64=$bind10905[1];
scene_sw_2143.add(7.0,(f64(scene_x_2247) + f64((f64((f64(sin((f64((f64(scene_age_2234) * f64(2.3))) + f64(scene_s_2244)))) * f64(4.0))) * f64(Math.min(1.0,scene_age_2234))))),scene_y_2249,0.0,0.0,scene_age_2234,scene_L_2235,$get10906(scene_F_2140,4.0),(scene_r_2236.chance(0.3)?2.0:1.0),0.0,scene_s_2244);}
function scene_fn2253(scene_r_2254:Rng=changetype<Rng>(0)):f64{return scene_r_2254.range(0.9,1.4);
return NaN;}
function scene_fn2260(scene_age_2261:f64=NaN,scene_L_2262:f64=NaN,scene_r_2263:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_S0_2265:Record7414=scene_at_1791(wrap((f64(scene_t_2137) - f64(scene_age_2261)),scene_D_1809),scene_o_2138.v_hover);let scene_b_2267:Record7303=shared_bounce_844((f64(scene_S0_2265.v_x) + f64(scene_r_2263.range(-(6.0),6.0))),(f64(scene_S0_2265.v_y) - f64(scene_r_2263.range(10.0,18.0))),scene_r_2263.range(-(28.0),28.0),-(scene_r_2263.range(50.0,110.0)),scene_age_2261,430.0,-(0.5),0.42);
scene_sw_2143.add(0.0,scene_b_2267.v_x,scene_b_2267.v_y,(scene_b_2267.v_rest?0.1:scene_b_2267.v_vx),(scene_b_2267.v_rest?0.0:scene_b_2267.v_vy),scene_age_2261,scene_L_2262,0.0,1.0,0.0,(f64(scene_r_2263.next()) * f64(100.0)));}
function scene_drawBack_1807(scene_p_2273:Writer=changetype<Writer>(0),scene_time_2274:f64=NaN,scene_o_2275:Record2286=changetype<Record2286>(0)):void{if(!(scene_o_2275.v_floor))return;
let scene_t_2277:f64=shared_shift_846(scene_time_2274,scene_D_1809,scene_o_2275.v_seed);let scene_F_2279:Array<f64>=fit(scene_o_2275.v_palette,9.0);let scene_S_2281:Record7414=scene_at_1791(scene_t_2277,scene_o_2275.v_hover);let scene_k_2283:f64=scene_flick_1850(scene_t_2277);
shared_shadow_842(scene_p_2273,scene_S_2281.v_x,0.0,9.0,1.6,hex(-15594995.0),0.6);
{let scene_x_2285:f64=-(30.0);for(;(scene_x_2285 <= f64(30.0));(scene_x_2285 += 6.0))scene_p_2273.glow((f64(scene_S_2281.v_x) + f64(scene_x_2285)),-(1.0),20.0,mix($get10907(scene_F_2279,4.0),$get10908(scene_F_2279,5.0),0.5),(f64((f64(0.15) * f64(scene_k_2283))) * f64(((f64(1.0) - f64((f64(Math.abs(scene_x_2285)) / f64(40.0))))))));}}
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
let support_PF_615:Record2857=$object10909(1.0,2.0,4.0);
let support_B_617:Record2869=$object10910(0.0,1.0,2.0);
let shared_shift_846:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn852;
let shared_lnoise_857:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=shared_fn865;
let shared_LAYERS_1662:Array<Array<f64>|null>=[[1.0,1.0,6.0],[0.76,0.86,4.0],[0.54,0.68,2.0],[0.3,0.42,0.0]];
let scene_D_1809:f64=2.4;let scene_GRID_1811:Record1910=new Record1910(-(14.0),-(20.0),28.0,40.0);let scene_SOCKET_1813:f64=hex(-15988206.0);
let scene_SWARM_1815:shared_Class1612=new shared_Class1612();
let scene_burst_1839:((a0:f64,a1:f64,a2:f64)=>f64)=scene_fn1845;
let scene_flick_1850:((a0:f64)=>f64)=scene_fn1854;
let scene_inCranium_1857:((a0:f64,a1:f64)=>bool)=scene_fn1862;
let scene_inFace_1866:((a0:f64,a1:f64)=>bool)=scene_fn1871;
let scene_inSkull_1875:((a0:f64,a1:f64)=>bool)=scene_fn1880;
let scene_browY_1884:((a0:f64)=>f64)=scene_fn1888;
let scene_inSocket_1891:((a0:f64,a1:f64)=>bool)=scene_fn1896;
let scene_NOSE_1900:Array<Array<f64>>=[[-(1.0),1.0],[0.0,1.0],[-(2.0),2.0],[-(1.0),2.0],[0.0,2.0],[1.0,2.0],[-(2.0),3.0],[1.0,3.0]];
let scene_CRACK_1902:Array<Array<f64>>=[[4.0,-(16.0)],[4.0,-(15.0)],[5.0,-(14.0)],[5.0,-(13.0)],[4.0,-(12.0)],[5.0,-(11.0)],[6.0,-(10.0)],[6.0,-(9.0)]];
let scene_topY_1904:((a0:f64)=>f64)=scene_fn1908;
function $array10697(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object10698():Record473{const r=new Record473();return r;}
function $get10700(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10701(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10703(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10707(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push10708(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object10709():Record514{const r=new Record514();return r;}
function $get10711(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10713(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object10715(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object10718(a0:f64):Record2780{const r=new Record2780();r.v_length=a0;return r;}
function $from10720(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array10722(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10723(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10724(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array10726(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10727(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10728(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10729(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10730(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10731():Record3700{const r=new Record3700();return r;}
function $array10732(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get10739(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10741(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10744(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool,a5:f64,a6:f64):Record4174{const r=new Record4174();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_landed=a4;r.has_v_landed=true;r.v_at=a5;r.v_lx=a6;return r;}
function $object10745(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool,a5:f64,a6:f64):Record4174{const r=new Record4174();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_landed=a4;r.has_v_landed=true;r.v_at=a5;r.v_lx=a6;return r;}
function $get10746(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10748(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10751(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10753(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10756(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10757(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10758(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10762(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get10765(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10767(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10768(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10769(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10771(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10774(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool):Record7303{const r=new Record7303();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_hops=a4;r.v_rest=a5;r.has_v_rest=true;return r;}
function $object10775(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool):Record7303{const r=new Record7303();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_hops=a4;r.v_rest=a5;r.has_v_rest=true;return r;}
function $object10776(a0:f64,a1:f64,a2:f64,a3:f64):Record7414{const r=new Record7414();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;return r;}
function $get10782(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10783(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10784(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10785(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10789(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10790(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10791(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10795(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10796(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10797(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10798(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10799(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10800(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10801(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10802(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10805(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10806(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10809(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10811(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10816(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10817(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10821(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10822(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10828(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10830(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10831(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10832(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10833(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10837(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10838(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10840(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10841(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10845(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10846(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10847(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10848(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10849(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10850(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10851(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10852(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10853(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10854(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10857(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool):Record2034{const r=new Record2034();r.v_x=a0;r.v_h=a1;r.v_w=a2;r.v_n=a3;r.v_front=a4;r.has_v_front=true;return r;}
function $object10861(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:bool):Record2034{const r=new Record2034();r.v_x=a0;r.v_y=a1;r.v_h=a2;r.v_w=a3;r.v_n=a4;r.v_front=a5;r.has_v_front=true;return r;}
function $object10863(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool):Record2034{const r=new Record2034();r.v_x=a0;r.v_h=a1;r.v_w=a2;r.v_n=a3;r.v_front=a4;r.has_v_front=true;return r;}
function $spread10865(a0:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $spread10866(a0:Array<f64>):Array<f64>{const r=new Array<f64>();for(let i:i32=0;i<a0.length;i++)r.push(a0[i]);return r;}
function $get10873(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10874(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10875(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10876(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10877(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10878(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10879(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10880(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10881(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10885(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10886(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10887(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10888(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10889(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10890(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10891(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10892(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle10893(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle10894(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle10895(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle10896(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $cycle10897(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get10899(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10901(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10902(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10903(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10904(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10906(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10907(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10908(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object10909(a0:f64,a1:f64,a2:f64):Record2857{const r=new Record2857();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object10910(a0:f64,a1:f64,a2:f64):Record2869{const r=new Record2869();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $store10915(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store10916(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store10917(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get10918(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10919(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store10920(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get10923(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10925(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10927(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10929(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10931(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10933(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10935(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get10937(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object10945():Record1390{const r=new Record1390();return r;}
function $get10947(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object10948():Record5721{const r=new Record5721();return r;}
function $get10951(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get10954(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10958(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10960(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10962(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10964(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store10966(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get10968(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10969(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10973(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10975(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store10977(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get10979(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10980(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store10982(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get10984(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10985(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10986(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10988(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10990(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get10992(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store10997(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store10998(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store10999(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get11000(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11001(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11003(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11005(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11007(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store11012(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store11013(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store11014(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get11015(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11016(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11017(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11018(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store11020(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get11021(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11022(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11023(a0:f64,a1:f64):Record4303{const r=new Record4303();r.v_a=a0;r.v_t=a1;return r;}
function $object11025(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2914|null,a12:f64,a13:f64):Record2914|null{const r=new Record2914();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get11027(a:Array<Record2914|null>,i:f64):Record2914|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2914>(0);}
function $array11034(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get11036(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11037(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11038(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11039(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get11040(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object11041():Record2879{const r=new Record2879();return r;}
function $object11044(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Particle{const r=new Particle();r.k=i32(a0);r.x=a1;r.y=a2;r.vx=a3;r.vy=a4;r.life=a5;r.max=a6;r.col=colorBits(a7);r.size=a8;r.seed=a9;r.delay=a10;r.flag=i32(a11);return r;}
function $object11046():Record6705{const r=new Record6705();return r;}
function $object11047(a0:Rng,a1:Record6705):Record6705{const r=new Record6705();r.v_rng=a0;if(a1!.v_rng!=null){r.v_rng=a1!.v_rng;}if(a1!.v_sparks!=null){r.v_sparks=a1!.v_sparks;}if(a1!.v_ground!=null){r.v_ground=a1!.v_ground;}if(!isNaN(a1!.v_haze)){r.v_haze=a1!.v_haze;}return r;}

export function drawNative(time:f64):void{const o=new Record2286();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24])))];o.v_bone=[f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31])))];o.v_hover=PARAM[6];o.v_floor=PARAM[7]!=0;o.v_seed=PARAM[1];scene_drawBack_1807(canvas,time%2.4,o);scene_draw_1803(canvas,time%2.4,o);}
