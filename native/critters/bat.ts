// Native port of critters/bat; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2264{v_length:f64=NaN;}
class Record3184{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3664{v_a:f64=NaN;v_t:f64=NaN;}
class Record6199{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;}
class Record1604{v_arm:f64=NaN;v_al:f64=NaN;v_f:Array<f64>=changetype<Array<f64>>(0);v_fl:Array<f64>=changetype<Array<f64>>(0);v_lift:f64=NaN;}
class Record6378{v_sh:Array<f64>|null=changetype<Array<f64>>(0);v_wr:Array<f64>|null=changetype<Array<f64>>(0);v_tips:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_hip:Array<f64>|null=changetype<Array<f64>>(0);v_poly:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);}
class Record1639{v_x0:f64=NaN;v_y0:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_c:Uint32Array=changetype<Uint32Array>(0);v_a:Float32Array=changetype<Float32Array>(0);v_tag:Uint8Array=changetype<Uint8Array>(0);v_o:Record3664=changetype<Record3664>(0);v_d:Uint8Array|null=changetype<Uint8Array>(0);constructor(shared_x0_856:f64=NaN,shared_y0_857:f64=NaN,shared_w_858:f64=NaN,shared_h_859:f64=NaN){(this.v_x0 = Math.floor(shared_x0_856));
(this.v_y0 = Math.floor(shared_y0_857));
(this.v_w = shared_w_858);
(this.v_h = shared_h_859);
(this.v_c = new Uint32Array(i32((f64(shared_w_858) * f64(shared_h_859)))));
(this.v_a = new Float32Array(i32((f64(shared_w_858) * f64(shared_h_859)))));
(this.v_tag = new Uint8Array(i32((f64(shared_w_858) * f64(shared_h_859)))));
(this.v_o = $object8141(1.0,0.0));}
idx(shared_x_867:f64=NaN,shared_y_868:f64=NaN):f64{let shared_ix_870:f64=(f64(Math.floor(shared_x_867)) - f64(this.v_x0));let shared_iy_872:f64=(f64(Math.floor(shared_y_868)) - f64(this.v_y0));
return (($logical8031=($logical8030=($logical8029=(shared_ix_870 < f64(0.0)),$logical8029?true:(shared_iy_872 < f64(0.0))),$logical8030?true:(shared_ix_870 >= f64(this.v_w))),$logical8031?true:(shared_iy_872 >= f64(this.v_h)))?-(1.0):(f64((f64(shared_iy_872) * f64(this.v_w))) + f64(shared_ix_870)));
return NaN;}
set(shared_x_883:f64=NaN,shared_y_884:f64=NaN,shared_c_885:f64=NaN,shared_a_886:f64=1.0,shared_tag_887:f64=0.0):void{let shared_i_889:f64=this.idx(shared_x_883,shared_y_884);
if(truth(($logical8032=(shared_i_889 >= f64(0.0)),$logical8032?shared_c_885:0.0)))((($store8033(this.v_c,shared_i_889,shared_c_885)) , ($store8034(this.v_a,shared_i_889,shared_a_886))) , ($store8035(this.v_tag,shared_i_889,shared_tag_887)));}
get(shared_x_897:f64=NaN,shared_y_898:f64=NaN):f64{let shared_i_900:f64=this.idx(shared_x_897,shared_y_898);
return ((shared_i_900 < f64(0.0))?0.0:$get8036(this.v_c,shared_i_900));
return NaN;}
tagAt(shared_x_908:f64=NaN,shared_y_909:f64=NaN):f64{let shared_i_911:f64=this.idx(shared_x_908,shared_y_909);
return ((shared_i_911 < f64(0.0))?0.0:$get8037(this.v_tag,shared_i_911));
return NaN;}
erase(shared_x_919:f64=NaN,shared_y_920:f64=NaN):void{let shared_i_922:f64=this.idx(shared_x_919,shared_y_920);
if((shared_i_922 >= f64(0.0)))$store8038(this.v_c,shared_i_922,0.0);}
shade(shared_x0_933:f64=NaN,shared_y0_934:f64=NaN,shared_x1_935:f64=NaN,shared_y1_936:f64=NaN,shared_fn_937:((a0:f64,a1:f64,a2:Record3664)=>f64)=changetype<((a0:f64,a1:f64,a2:Record3664)=>f64)>(0)):void{let shared_o_939:Record3664=this.v_o;
{let shared_y_941:f64=Math.floor(shared_y0_934);for(;(shared_y_941 <= f64(Math.floor(shared_y1_936)));shared_y_941++){let shared_x_943:f64=Math.floor(shared_x0_933);for(;(shared_x_943 <= f64(Math.floor(shared_x1_935)));shared_x_943++){(shared_o_939.v_a = 1.0);
(shared_o_939.v_t = 0.0);
let shared_c_945:f64=shared_fn_937((f64(shared_x_943) + f64(0.5)),(f64(shared_y_941) + f64(0.5)),shared_o_939);
if(truth(shared_c_945))this.set(shared_x_943,shared_y_941,shared_c_945,shared_o_939.v_a,shared_o_939.v_t);}}}}
ellipse_N($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=1.0):void{shared_cx_957=$arg0;shared_cy_958=$arg1;shared_rx_959=$arg2;shared_ry_960=$arg3;shared_c_961=$arg4;shared_a_962=$arg5;if(($logical8039=(shared_rx_959 <= f64(0.0)),$logical8039?true:(shared_ry_960 <= f64(0.0))))return;
this.shade((f64(shared_cx_957) - f64(shared_rx_959)),(f64(shared_cy_958) - f64(shared_ry_960)),(f64(shared_cx_957) + f64(shared_rx_959)),(f64(shared_cy_958) + f64(shared_ry_960)),shared_fn968);}
ellipse_F($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg5:f64=1.0):void{shared_cx_987=$arg0;shared_cy_988=$arg1;shared_rx_989=$arg2;shared_ry_990=$arg3;shared_c_991=$arg4;shared_a_992=$arg5;if(($logical8040=(shared_rx_989 <= f64(0.0)),$logical8040?true:(shared_ry_990 <= f64(0.0))))return;
this.shade((f64(shared_cx_987) - f64(shared_rx_989)),(f64(shared_cy_988) - f64(shared_ry_990)),(f64(shared_cx_987) + f64(shared_rx_989)),(f64(shared_cy_988) + f64(shared_ry_990)),shared_fn998);}
line_N(shared_x0_1017:f64=NaN,shared_y0_1018:f64=NaN,shared_x1_1019:f64=NaN,shared_y1_1020:f64=NaN,shared_c_1021:f64=NaN,shared_a_1022:f64=1.0):void{let shared_n_1024:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1019) - f64(shared_x0_1017))),Math.abs((f64(shared_y1_1020) - f64(shared_y0_1018))))));
{let shared_i_1026:f64=0.0;for(;(shared_i_1026 <= f64(shared_n_1024));shared_i_1026++)this.set((f64(shared_x0_1017) + f64((f64(((f64(((f64(shared_x1_1019) - f64(shared_x0_1017)))) * f64(shared_i_1026)))) / f64(shared_n_1024)))),(f64(shared_y0_1018) + f64((f64(((f64(((f64(shared_y1_1020) - f64(shared_y0_1018)))) * f64(shared_i_1026)))) / f64(shared_n_1024)))),shared_c_1021,shared_a_1022);}}
line_F(shared_x0_1038:f64=NaN,shared_y0_1039:f64=NaN,shared_x1_1040:f64=NaN,shared_y1_1041:f64=NaN,shared_c_1042:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_1043:f64=1.0):void{let shared_n_1045:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1040) - f64(shared_x0_1038))),Math.abs((f64(shared_y1_1041) - f64(shared_y0_1039))))));
{let shared_i_1047:f64=0.0;for(;(shared_i_1047 <= f64(shared_n_1045));shared_i_1047++)this.set((f64(shared_x0_1038) + f64((f64(((f64(((f64(shared_x1_1040) - f64(shared_x0_1038)))) * f64(shared_i_1047)))) / f64(shared_n_1045)))),(f64(shared_y0_1039) + f64((f64(((f64(((f64(shared_y1_1041) - f64(shared_y0_1039)))) * f64(shared_i_1047)))) / f64(shared_n_1045)))),shared_c_1042((f64(shared_i_1047) / f64(shared_n_1045))),shared_a_1043);}}
tube_NN(shared_pts_1057:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1058:f64=NaN,$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1059=$arg2;shared_a_1060=$arg3;{let shared_k_1062:f64=1.0;for(;(shared_k_1062 < f64(shared_pts_1057.length));shared_k_1062++){const $bind8042:Array<f64>|null=$get8041(shared_pts_1057,(f64(shared_k_1062) - f64(1.0)));let shared_ax_1065:f64=$bind8042![0];let shared_ay_1067:f64=$bind8042![1];const $bind8044:Array<f64>|null=$get8043(shared_pts_1057,shared_k_1062);let shared_bx_1070:f64=$bind8044![0];let shared_by_1072:f64=$bind8044![1];let shared_L_1074:f64=Math.max(1.0,hypot((f64(shared_bx_1070) - f64(shared_ax_1065)),(f64(shared_by_1072) - f64(shared_ay_1067))));
{let shared_s_1076:f64=0.0;for(;(shared_s_1076 <= f64(shared_L_1074));(shared_s_1076 += 0.5)){let shared_u_1078:f64=(f64(((f64((f64(shared_k_1062) - f64(1.0))) + f64((f64(shared_s_1076) / f64(shared_L_1074)))))) / f64(((f64(shared_pts_1057.length) - f64(1.0)))));shared_rr_1080=shared_r_1058;
shared_x_1082=(f64(shared_ax_1065) + f64((f64(((f64(((f64(shared_bx_1070) - f64(shared_ax_1065)))) * f64(shared_s_1076)))) / f64(shared_L_1074))));shared_y_1084=(f64(shared_ay_1067) + f64((f64(((f64(((f64(shared_by_1072) - f64(shared_ay_1067)))) * f64(shared_s_1076)))) / f64(shared_L_1074))));
if((shared_rr_1080 < f64(0.75))){this.set(shared_x_1082,shared_y_1084,shared_c_1059,shared_a_1060);
continue;}
this.shade((f64(shared_x_1082) - f64(shared_rr_1080)),(f64(shared_y_1084) - f64(shared_rr_1080)),(f64(shared_x_1082) + f64(shared_rr_1080)),(f64(shared_y_1084) + f64(shared_rr_1080)),shared_fn1090);}}}}}
tube_FN(shared_pts_1105:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1106:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1107=$arg2;shared_a_1108=$arg3;{let shared_k_1110:f64=1.0;for(;(shared_k_1110 < f64(shared_pts_1105.length));shared_k_1110++){const $bind8046:Array<f64>|null=$get8045(shared_pts_1105,(f64(shared_k_1110) - f64(1.0)));let shared_ax_1113:f64=$bind8046![0];let shared_ay_1115:f64=$bind8046![1];const $bind8048:Array<f64>|null=$get8047(shared_pts_1105,shared_k_1110);let shared_bx_1118:f64=$bind8048![0];let shared_by_1120:f64=$bind8048![1];let shared_L_1122:f64=Math.max(1.0,hypot((f64(shared_bx_1118) - f64(shared_ax_1113)),(f64(shared_by_1120) - f64(shared_ay_1115))));
{let shared_s_1124:f64=0.0;for(;(shared_s_1124 <= f64(shared_L_1122));(shared_s_1124 += 0.5)){let shared_u_1126:f64=(f64(((f64((f64(shared_k_1110) - f64(1.0))) + f64((f64(shared_s_1124) / f64(shared_L_1122)))))) / f64(((f64(shared_pts_1105.length) - f64(1.0)))));shared_rr_1128=shared_r_1106(shared_u_1126);
shared_x_1130=(f64(shared_ax_1113) + f64((f64(((f64(((f64(shared_bx_1118) - f64(shared_ax_1113)))) * f64(shared_s_1124)))) / f64(shared_L_1122))));shared_y_1132=(f64(shared_ay_1115) + f64((f64(((f64(((f64(shared_by_1120) - f64(shared_ay_1115)))) * f64(shared_s_1124)))) / f64(shared_L_1122))));
if((shared_rr_1128 < f64(0.75))){this.set(shared_x_1130,shared_y_1132,shared_c_1107,shared_a_1108);
continue;}
this.shade((f64(shared_x_1130) - f64(shared_rr_1128)),(f64(shared_y_1132) - f64(shared_rr_1128)),(f64(shared_x_1130) + f64(shared_rr_1128)),(f64(shared_y_1132) + f64(shared_rr_1128)),shared_fn1138);}}}}}
tube_NF(shared_pts_1153:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1154:f64=NaN,$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1155=$arg2;shared_a_1156=$arg3;{let shared_k_1158:f64=1.0;for(;(shared_k_1158 < f64(shared_pts_1153.length));shared_k_1158++){const $bind8050:Array<f64>|null=$get8049(shared_pts_1153,(f64(shared_k_1158) - f64(1.0)));let shared_ax_1161:f64=$bind8050![0];let shared_ay_1163:f64=$bind8050![1];const $bind8052:Array<f64>|null=$get8051(shared_pts_1153,shared_k_1158);let shared_bx_1166:f64=$bind8052![0];let shared_by_1168:f64=$bind8052![1];let shared_L_1170:f64=Math.max(1.0,hypot((f64(shared_bx_1166) - f64(shared_ax_1161)),(f64(shared_by_1168) - f64(shared_ay_1163))));
{let shared_s_1172:f64=0.0;for(;(shared_s_1172 <= f64(shared_L_1170));(shared_s_1172 += 0.5)){shared_u_1174=(f64(((f64((f64(shared_k_1158) - f64(1.0))) + f64((f64(shared_s_1172) / f64(shared_L_1170)))))) / f64(((f64(shared_pts_1153.length) - f64(1.0)))));shared_rr_1176=shared_r_1154;
shared_x_1178=(f64(shared_ax_1161) + f64((f64(((f64(((f64(shared_bx_1166) - f64(shared_ax_1161)))) * f64(shared_s_1172)))) / f64(shared_L_1170))));shared_y_1180=(f64(shared_ay_1163) + f64((f64(((f64(((f64(shared_by_1168) - f64(shared_ay_1163)))) * f64(shared_s_1172)))) / f64(shared_L_1170))));
if((shared_rr_1176 < f64(0.75))){this.set(shared_x_1178,shared_y_1180,shared_c_1155(shared_u_1174,0.0),shared_a_1156);
continue;}
this.shade((f64(shared_x_1178) - f64(shared_rr_1176)),(f64(shared_y_1180) - f64(shared_rr_1176)),(f64(shared_x_1178) + f64(shared_rr_1176)),(f64(shared_y_1180) + f64(shared_rr_1176)),shared_fn1186);}}}}}
tube_FF(shared_pts_1201:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1202:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1203=$arg2;shared_a_1204=$arg3;{let shared_k_1206:f64=1.0;for(;(shared_k_1206 < f64(shared_pts_1201.length));shared_k_1206++){const $bind8054:Array<f64>|null=$get8053(shared_pts_1201,(f64(shared_k_1206) - f64(1.0)));let shared_ax_1209:f64=$bind8054![0];let shared_ay_1211:f64=$bind8054![1];const $bind8056:Array<f64>|null=$get8055(shared_pts_1201,shared_k_1206);let shared_bx_1214:f64=$bind8056![0];let shared_by_1216:f64=$bind8056![1];let shared_L_1218:f64=Math.max(1.0,hypot((f64(shared_bx_1214) - f64(shared_ax_1209)),(f64(shared_by_1216) - f64(shared_ay_1211))));
{let shared_s_1220:f64=0.0;for(;(shared_s_1220 <= f64(shared_L_1218));(shared_s_1220 += 0.5)){shared_u_1222=(f64(((f64((f64(shared_k_1206) - f64(1.0))) + f64((f64(shared_s_1220) / f64(shared_L_1218)))))) / f64(((f64(shared_pts_1201.length) - f64(1.0)))));shared_rr_1224=shared_r_1202(shared_u_1222);
shared_x_1226=(f64(shared_ax_1209) + f64((f64(((f64(((f64(shared_bx_1214) - f64(shared_ax_1209)))) * f64(shared_s_1220)))) / f64(shared_L_1218))));shared_y_1228=(f64(shared_ay_1211) + f64((f64(((f64(((f64(shared_by_1216) - f64(shared_ay_1211)))) * f64(shared_s_1220)))) / f64(shared_L_1218))));
if((shared_rr_1224 < f64(0.75))){this.set(shared_x_1226,shared_y_1228,shared_c_1203(shared_u_1222,0.0),shared_a_1204);
continue;}
this.shade((f64(shared_x_1226) - f64(shared_rr_1224)),(f64(shared_y_1228) - f64(shared_rr_1224)),(f64(shared_x_1226) + f64(shared_rr_1224)),(f64(shared_y_1228) + f64(shared_rr_1224)),shared_fn1234);}}}}}
poly_N($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:f64=NaN,$arg2:f64=1.0):void{shared_pts_1248=$arg0;shared_c_1249=$arg1;shared_a_1250=$arg2;let shared_x0_1252:f64=Infinity;let shared_y0_1254:f64=Infinity;let shared_x1_1256:f64=-(Infinity);let shared_y1_1258:f64=-(Infinity);
{const $items8057=shared_pts_1248;for(let $i8058:i32=0;$i8058<$items8057.length;$i8058++){const $bind8059:Array<f64>|null=$items8057[$i8058];let shared_x_1261:f64=$bind8059![0];let shared_y_1263:f64=$bind8059![1];(((((shared_x0_1252 = Math.min(shared_x0_1252,shared_x_1261))) , ((shared_x1_1256 = Math.max(shared_x1_1256,shared_x_1261)))) , ((shared_y0_1254 = Math.min(shared_y0_1254,shared_y_1263)))) , ((shared_y1_1258 = Math.max(shared_y1_1258,shared_y_1263))));}}
shared_n_1265=shared_pts_1248.length;
this.shade(shared_x0_1252,shared_y0_1254,shared_x1_1256,shared_y1_1258,shared_fn1271);}
poly_F($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg2:f64=1.0):void{shared_pts_1299=$arg0;shared_c_1300=$arg1;shared_a_1301=$arg2;let shared_x0_1303:f64=Infinity;let shared_y0_1305:f64=Infinity;let shared_x1_1307:f64=-(Infinity);let shared_y1_1309:f64=-(Infinity);
{const $items8060=shared_pts_1299;for(let $i8061:i32=0;$i8061<$items8060.length;$i8061++){const $bind8062:Array<f64>|null=$items8060[$i8061];let shared_x_1312:f64=$bind8062![0];let shared_y_1314:f64=$bind8062![1];(((((shared_x0_1303 = Math.min(shared_x0_1303,shared_x_1312))) , ((shared_x1_1307 = Math.max(shared_x1_1307,shared_x_1312)))) , ((shared_y0_1305 = Math.min(shared_y0_1305,shared_y_1314)))) , ((shared_y1_1309 = Math.max(shared_y1_1309,shared_y_1314))));}}
shared_n_1316=shared_pts_1299.length;
this.shade(shared_x0_1303,shared_y0_1305,shared_x1_1307,shared_y1_1309,shared_fn1322);}
sprite($arg0:Array<string>=changetype<Array<string>>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:Record1346=$object8063()):void{shared_rows_1352=$arg0;shared_pal_1353=$arg1;shared_X_1354=$arg2;shared_Y_1355=$arg3;const $bind8064:Record1346=$arg4;shared_ax_1357=(isNaN($bind8064.v_ax)?0.0:$bind8064.v_ax);shared_ay_1359=(isNaN($bind8064.v_ay)?0.0:$bind8064.v_ay);shared_sx_1361=(isNaN($bind8064.v_sx)?1.0:$bind8064.v_sx);shared_sy_1363=(isNaN($bind8064.v_sy)?1.0:$bind8064.v_sy);let shared_rot_1365:f64=(isNaN($bind8064.v_rot)?0.0:$bind8064.v_rot);shared_flip_1367=($bind8064.has_v_flip?$bind8064.v_flip:false);shared_H_1369=shared_rows_1352.length;shared_W_1371=$get8065(shared_rows_1352,0.0).length;let shared_cache_1373:Record5082=$object8066();
shared_col_1375=shared_fn1379;
if(($logical8068=($logical8067=(shared_sx_1361 == 1.0),$logical8067?(shared_sy_1363 == 1.0):false),$logical8068?(shared_rot_1365 == 0.0):false)){{let shared_r_1382:f64=0.0;for(;(shared_r_1382 < f64(shared_H_1369));shared_r_1382++){let shared_q_1384:f64=0.0;for(;(shared_q_1384 < f64(shared_W_1371));shared_q_1384++){let shared_ch_1386:string=$get8069(shared_rows_1352,shared_r_1382)[i32((shared_flip_1367?(f64((f64(shared_W_1371) - f64(1.0))) - f64(shared_q_1384)):shared_q_1384))];
if(($logical8070=(shared_ch_1386 == "."),$logical8070?true:(shared_ch_1386 == " ")))continue;
let shared_c_1388:f64=shared_col_1375(shared_ch_1386);
if(truth(shared_c_1388))this.set((f64(round((f64(shared_X_1354) - f64(((shared_flip_1367?(f64((f64(shared_W_1371) - f64(1.0))) - f64(shared_ax_1357)):shared_ax_1357)))))) + f64(shared_q_1384)),(f64(round((f64(shared_Y_1355) - f64(shared_ay_1359)))) + f64(shared_r_1382)),shared_c_1388);}}}
return;}
shared_cs_1390=cos(shared_rot_1365);shared_sn_1392=sin(shared_rot_1365);
let shared_R_1394:f64=(f64(hypot((f64(Math.max(shared_ax_1357,(f64(shared_W_1371) - f64(shared_ax_1357)))) * f64(Math.abs(shared_sx_1361))),(f64(Math.max(shared_ay_1359,(f64(shared_H_1369) - f64(shared_ay_1359)))) * f64(Math.abs(shared_sy_1363))))) + f64(1.0));
this.shade((f64(shared_X_1354) - f64(shared_R_1394)),(f64(shared_Y_1355) - f64(shared_R_1394)),(f64(shared_X_1354) + f64(shared_R_1394)),(f64(shared_Y_1355) + f64(shared_R_1394)),shared_fn1399);}
depths(shared_max_1422:f64=4.0):Uint8Array|null{const $bind8071:Record1639=this;let shared_w_1425:f64=$bind8071.v_w;let shared_h_1427:f64=$bind8071.v_h;let shared_c_1429:Uint32Array=$bind8071.v_c;let shared_d_1431:Uint8Array|null=new Uint8Array(i32((f64(shared_w_1425) * f64(shared_h_1427))));let shared_q_1433:Array<f64>=[];
{let shared_i_1435:f64=0.0;for(;(shared_i_1435 < f64((f64(shared_w_1425) * f64(shared_h_1427))));shared_i_1435++){if(!(truth($get8072(shared_c_1429,shared_i_1435))))continue;
let shared_x_1437:f64=(f64(shared_i_1435) % f64(shared_w_1425));let shared_y_1439:f64=f64(i32(i64(((f64(shared_i_1435) / f64(shared_w_1425)))))|i32(i64(0.0)));
if(($logical8083=($logical8081=($logical8079=($logical8077=($logical8075=($logical8074=($logical8073=(shared_x_1437 == 0.0),$logical8073?true:(shared_y_1439 == 0.0)),$logical8074?true:(shared_x_1437 == (f64(shared_w_1425) - f64(1.0)))),$logical8075?true:(shared_y_1439 == (f64(shared_h_1427) - f64(1.0)))),$logical8077?true:!(truth($get8076(shared_c_1429,(f64(shared_i_1435) - f64(1.0)))))),$logical8079?true:!(truth($get8078(shared_c_1429,(f64(shared_i_1435) + f64(1.0)))))),$logical8081?true:!(truth($get8080(shared_c_1429,(f64(shared_i_1435) - f64(shared_w_1425)))))),$logical8083?true:!(truth($get8082(shared_c_1429,(f64(shared_i_1435) + f64(shared_w_1425)))))))(($store8084(shared_d_1431,shared_i_1435,1.0)) , shared_q_1433.push(shared_i_1435));}}
{let shared_k_1441:f64=0.0;for(;(shared_k_1441 < f64(shared_q_1433.length));shared_k_1441++){let shared_i_1443:f64=$get8086(shared_q_1433,shared_k_1441);let shared_v_1445:f64=$get8087(shared_d_1431,shared_i_1443);
if((shared_v_1445 >= f64(shared_max_1422)))continue;
{const $items8088=[(f64(shared_i_1443) - f64(1.0)),(f64(shared_i_1443) + f64(1.0)),(f64(shared_i_1443) - f64(shared_w_1425)),(f64(shared_i_1443) + f64(shared_w_1425))];for(let $i8089:i32=0;$i8089<$items8088.length;$i8089++){let shared_j_1447:f64=$items8088[$i8089];if(($logical8094=($logical8092=($logical8090=(shared_j_1447 >= f64(0.0)),$logical8090?(shared_j_1447 < f64((f64(shared_w_1425) * f64(shared_h_1427)))):false),$logical8092?$get8091(shared_c_1429,shared_j_1447):0.0),truth($logical8094)?!(truth($get8093(shared_d_1431,shared_j_1447))):false))(($store8095(shared_d_1431,shared_j_1447,(f64(shared_v_1445) + f64(1.0)))) , shared_q_1433.push(shared_j_1447));}}}}
{let shared_i_1449:f64=0.0;for(;(shared_i_1449 < f64((f64(shared_w_1425) * f64(shared_h_1427))));shared_i_1449++)if(($logical8099=$get8097(shared_c_1429,shared_i_1449),truth($logical8099)?!(truth($get8098(shared_d_1431,shared_i_1449))):false))$store8100(shared_d_1431,shared_i_1449,shared_max_1422);}
(this.v_d = shared_d_1431);
return shared_d_1431;
return changetype<Uint8Array>(0);}
depth(shared_x_1457:f64=NaN,shared_y_1458:f64=NaN):f64{let shared_i_1460:f64=this.idx(shared_x_1457,shared_y_1458);
return (($logical8101=(shared_i_1460 < f64(0.0)),$logical8101?true:!((this.v_d!=null)))?0.0:$get8102(this.v_d,shared_i_1460));
return NaN;}
outline_N(shared_c_1468:f64=NaN,shared_a_1469:f64=1.0):void{let shared_src_1471:Uint32Array=this.v_c.slice();let shared_w_1473:f64=this.v_w;let shared_h_1475:f64=this.v_h;let shared_fn_1477:bool=false;
{let shared_y_1479:f64=0.0;for(;(shared_y_1479 < f64(shared_h_1475));shared_y_1479++){let shared_x_1481:f64=0.0;for(;(shared_x_1481 < f64(shared_w_1473));shared_x_1481++){let shared_i_1483:f64=(f64((f64(shared_y_1479) * f64(shared_w_1473))) + f64(shared_x_1481));
if(truth($get8103(shared_src_1471,shared_i_1483)))continue;
let shared_l_1485:f64=($logical8105=(shared_x_1481 > f64(0.0)),$logical8105?$get8104(shared_src_1471,(f64(shared_i_1483) - f64(1.0))):0.0);let shared_r_1487:f64=($logical8107=(shared_x_1481 < f64((f64(shared_w_1473) - f64(1.0)))),$logical8107?$get8106(shared_src_1471,(f64(shared_i_1483) + f64(1.0))):0.0);let shared_u_1489:f64=($logical8109=(shared_y_1479 > f64(0.0)),$logical8109?$get8108(shared_src_1471,(f64(shared_i_1483) - f64(shared_w_1473))):0.0);let shared_d_1491:f64=($logical8111=(shared_y_1479 < f64((f64(shared_h_1475) - f64(1.0)))),$logical8111?$get8110(shared_src_1471,(f64(shared_i_1483) + f64(shared_w_1473))):0.0);
if(!(truth((($logical8114=($logical8113=($logical8112=shared_l_1485,truth($logical8112)?$logical8112:shared_r_1487),truth($logical8113)?$logical8113:shared_u_1489),truth($logical8114)?$logical8114:shared_d_1491)))))continue;
let shared_col_1493:f64=shared_c_1468;
if(truth(shared_col_1493))((($store8115(this.v_c,shared_i_1483,shared_col_1493)) , ($store8116(this.v_a,shared_i_1483,shared_a_1469))) , ($store8117(this.v_tag,shared_i_1483,255.0)));}}}}
outline_F(shared_c_1501:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0),shared_a_1502:f64=1.0):void{let shared_src_1504:Uint32Array=this.v_c.slice();let shared_w_1506:f64=this.v_w;let shared_h_1508:f64=this.v_h;let shared_fn_1510:bool=true;
{let shared_y_1512:f64=0.0;for(;(shared_y_1512 < f64(shared_h_1508));shared_y_1512++){let shared_x_1514:f64=0.0;for(;(shared_x_1514 < f64(shared_w_1506));shared_x_1514++){let shared_i_1516:f64=(f64((f64(shared_y_1512) * f64(shared_w_1506))) + f64(shared_x_1514));
if(truth($get8118(shared_src_1504,shared_i_1516)))continue;
let shared_l_1518:f64=($logical8120=(shared_x_1514 > f64(0.0)),$logical8120?$get8119(shared_src_1504,(f64(shared_i_1516) - f64(1.0))):0.0);let shared_r_1520:f64=($logical8122=(shared_x_1514 < f64((f64(shared_w_1506) - f64(1.0)))),$logical8122?$get8121(shared_src_1504,(f64(shared_i_1516) + f64(1.0))):0.0);let shared_u_1522:f64=($logical8124=(shared_y_1512 > f64(0.0)),$logical8124?$get8123(shared_src_1504,(f64(shared_i_1516) - f64(shared_w_1506))):0.0);let shared_d_1524:f64=($logical8126=(shared_y_1512 < f64((f64(shared_h_1508) - f64(1.0)))),$logical8126?$get8125(shared_src_1504,(f64(shared_i_1516) + f64(shared_w_1506))):0.0);
if(!(truth((($logical8129=($logical8128=($logical8127=shared_l_1518,truth($logical8127)?$logical8127:shared_r_1520),truth($logical8128)?$logical8128:shared_u_1522),truth($logical8129)?$logical8129:shared_d_1524)))))continue;
let shared_col_1526:f64=shared_c_1501((f64(this.v_x0) + f64(shared_x_1514)),(f64(this.v_y0) + f64(shared_y_1512)),(f64(((truth(shared_l_1518)?1.0:0.0))) - f64(((truth(shared_r_1520)?1.0:0.0)))),(f64(((truth(shared_u_1522)?1.0:0.0))) - f64(((truth(shared_d_1524)?1.0:0.0)))));
if(truth(shared_col_1526))((($store8130(this.v_c,shared_i_1516,shared_col_1526)) , ($store8131(this.v_a,shared_i_1516,shared_a_1502))) , ($store8132(this.v_tag,shared_i_1516,255.0)));}}}}
recolor(shared_fn_1533:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)>(0)):void{{let shared_i_1535:f64=0.0;for(;(shared_i_1535 < f64((f64(this.v_w) * f64(this.v_h))));shared_i_1535++){if(!(truth($get8133(this.v_c,shared_i_1535))))continue;
$store8138(this.v_c,shared_i_1535,($logical8137=shared_fn_1533((f64(this.v_x0) + f64(((f64(shared_i_1535) % f64(this.v_w))))),(f64(this.v_y0) + f64((f64(i32(i64(((f64(shared_i_1535) / f64(this.v_w)))))|i32(i64(0.0)))))),$get8134(this.v_c,shared_i_1535),$get8135(this.v_a,shared_i_1535),$get8136(this.v_tag,shared_i_1535)),truth($logical8137)?$logical8137:0.0));}}}
draw(shared_p_1544:Writer=changetype<Writer>(0),shared_fade_1545:f64=1.0,shared_dx_1546:f64=0.0,shared_dy_1547:f64=0.0):void{let shared_X_1549:f64=(f64(this.v_x0) + f64(round(shared_dx_1546)));let shared_Y_1551:f64=(f64(this.v_y0) + f64(round(shared_dy_1547)));
{let shared_y_1553:f64=0.0;for(;(shared_y_1553 < f64(this.v_h));shared_y_1553++){let shared_x_1555:f64=0.0;for(;(shared_x_1555 < f64(this.v_w));shared_x_1555++){let shared_i_1557:f64=(f64((f64(shared_y_1553) * f64(this.v_w))) + f64(shared_x_1555));let shared_c_1559:f64=$get8139(this.v_c,shared_i_1557);
if(!(truth(shared_c_1559)))continue;
let shared_a_1561:f64=$get8140(this.v_a,shared_i_1557);
if((shared_a_1561 >= f64(0.999)))shared_p_1544.dot((f64(shared_X_1549) + f64(shared_x_1555)),(f64(shared_Y_1551) + f64(shared_y_1553)),shared_c_1559,shared_fade_1545);else shared_p_1544.blend((f64(shared_X_1549) + f64(shared_x_1555)),(f64(shared_Y_1551) + f64(shared_y_1553)),shared_c_1559,(f64(shared_a_1561) * f64(shared_fade_1545)));}}}}
clear():Record1639{this.v_c.fill(colorBits(0.0));
this.v_tag.fill(u8(0.0));
(this.v_d = null);
return this;
return changetype<Record1639>(0);}}
class Record1774{v_palette:Array<f64>=changetype<Array<f64>>(0);v_eyes:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record2398|null>=changetype<Array<Record2398|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2363=$object8159()){(this.v_list = []);
(this.v_ground = ($nullish8160=support_opts_625.v_ground,($nullish8160==null?(support_fn628):$nullish8160)));}
add(support_b_635:Record2398|null=changetype<Record2398>(0)):void{let support_life_637:f64=($nullish8142=support_b_635!.v_life,(isNaN($nullish8142)?1.0:$nullish8142));
this.v_list.push($object8143(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2398|null=$get8145(this.v_list,support_i_649);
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
if(($logical8147=($logical8146=(support_b_651!.v_g <= f64(0.0)),$logical8146?true:(support_b_651!.v_y < f64(support_floor_653))),$logical8147?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical8148=(support_b_651!.v_bounce > f64(0.0)),$logical8148?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items8149=this.v_list;for(let $i8150:i32=0;$i8150<$items8149.length;$i8150++){let support_b_663:Record2398|null=$items8149[$i8150];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array8152(((($nullish8153=support_b_663!.v_ramp,($nullish8153==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish8153))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get8154(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get8155(support_R_673,(f64(support_n_675) - f64(1.0))):$get8156(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get8157(support_R_673,(f64(support_n_675) - f64(3.0))):$get8158(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2341{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2353{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1346{v_ax:f64=NaN;v_ay:f64=NaN;v_sx:f64=NaN;v_sy:f64=NaN;v_rot:f64=NaN;v_flip:bool=false;has_v_flip:bool=false;}
class Record5082{}
class Record2398{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2363{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical7866:bool=false;
let $logical7875:f64=NaN;
let $logical7876:f64=NaN;
let $logical7895:bool=false;
let $nullish7903:f64=NaN;
let $nullish7904:f64=NaN;
let $logical7905:bool=false;
let $logical7906:bool=false;
let $logical7907:bool=false;
let $logical7908:bool=false;
let $logical7910:bool=false;
let $logical7912:bool=false;
let $logical7913:bool=false;
let $logical7918:bool=false;
let $logical7923:bool=false;
let $logical7927:bool=false;
let $logical7928:bool=false;
let $logical7929:bool=false;
let $logical7931:bool=false;
let $logical7988:f64=NaN;
let $logical7991:bool=false;
let $logical7999:bool=false;
let $logical8029:bool=false;
let $logical8030:bool=false;
let $logical8031:bool=false;
let $logical8032:bool=false;
let $logical8039:bool=false;
let $logical8040:bool=false;
let $logical8067:bool=false;
let $logical8068:bool=false;
let $logical8070:bool=false;
let $logical8073:bool=false;
let $logical8074:bool=false;
let $logical8075:bool=false;
let $logical8077:bool=false;
let $logical8079:bool=false;
let $logical8081:bool=false;
let $logical8083:bool=false;
let $logical8090:bool=false;
let $logical8092:bool=false;
let $logical8094:f64=NaN;
let $logical8099:f64=NaN;
let $logical8101:bool=false;
let $logical8105:bool=false;
let $logical8107:bool=false;
let $logical8109:bool=false;
let $logical8111:bool=false;
let $logical8112:f64=NaN;
let $logical8113:f64=NaN;
let $logical8114:f64=NaN;
let $logical8120:bool=false;
let $logical8122:bool=false;
let $logical8124:bool=false;
let $logical8126:bool=false;
let $logical8127:f64=NaN;
let $logical8128:f64=NaN;
let $logical8129:f64=NaN;
let $logical8137:f64=NaN;
let $nullish8142:f64=NaN;
let $logical8146:bool=false;
let $logical8147:bool=false;
let $logical8148:bool=false;
let $nullish8151:Array<f64>=changetype<Array<f64>>(0);
let $nullish8153:Array<f64>=changetype<Array<f64>>(0);
let $nullish8160:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_C_1717:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1711:Writer=changetype<Writer>(0);
let scene_lead_1657:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_w_1655:Record6378=changetype<Record6378>(0);
let scene_F_1650:Record1604|null=changetype<Record1604>(0);
let scene_C_1648:Array<f64>=changetype<Array<f64>>(0);
let scene_wr_1616:Array<f64>|null=changetype<Array<f64>>(0);
let scene_s_1610:f64=NaN;
let scene_F_1609:Record1604|null=changetype<Record1604>(0);
let shared_sn_1392:f64=NaN;
let shared_cs_1390:f64=NaN;
let shared_col_1375:((a0:string)=>f64)=changetype<((a0:string)=>f64)>(0);
let shared_W_1371:f64=NaN;
let shared_H_1369:f64=NaN;
let shared_flip_1367:bool=false;
let shared_sy_1363:f64=NaN;
let shared_sx_1361:f64=NaN;
let shared_ay_1359:f64=NaN;
let shared_ax_1357:f64=NaN;
let shared_Y_1355:f64=NaN;
let shared_X_1354:f64=NaN;
let shared_pal_1353:Array<f64>=changetype<Array<f64>>(0);
let shared_rows_1352:Array<string>=changetype<Array<string>>(0);
let shared_n_1316:f64=NaN;
let shared_a_1301:f64=NaN;
let shared_c_1300:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_pts_1299:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_n_1265:f64=NaN;
let shared_a_1250:f64=NaN;
let shared_c_1249:f64=NaN;
let shared_pts_1248:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_y_1228:f64=NaN;
let shared_x_1226:f64=NaN;
let shared_rr_1224:f64=NaN;
let shared_u_1222:f64=NaN;
let shared_a_1204:f64=NaN;
let shared_c_1203:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_y_1180:f64=NaN;
let shared_x_1178:f64=NaN;
let shared_rr_1176:f64=NaN;
let shared_u_1174:f64=NaN;
let shared_a_1156:f64=NaN;
let shared_c_1155:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_y_1132:f64=NaN;
let shared_x_1130:f64=NaN;
let shared_rr_1128:f64=NaN;
let shared_a_1108:f64=NaN;
let shared_c_1107:f64=NaN;
let shared_y_1084:f64=NaN;
let shared_x_1082:f64=NaN;
let shared_rr_1080:f64=NaN;
let shared_a_1060:f64=NaN;
let shared_c_1059:f64=NaN;
let shared_a_992:f64=NaN;
let shared_c_991:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_ry_990:f64=NaN;
let shared_rx_989:f64=NaN;
let shared_cy_988:f64=NaN;
let shared_cx_987:f64=NaN;
let shared_a_962:f64=NaN;
let shared_c_961:f64=NaN;
let shared_ry_960:f64=NaN;
let shared_rx_959:f64=NaN;
let shared_cy_958:f64=NaN;
let shared_cx_957:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical7866=(numbers_t_415 <= f64(numbers_t0_416)),$logical7866?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array7867((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object7868()):Array<Array<f64>|null>{const $bind7869:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind7869.v_jag)?0.22:$bind7869.v_jag);let shape_depth_485:f64=(isNaN($bind7869.v_depth)?5.0:$bind7869.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get7870(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind7872:Array<f64>|null=$get7871(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind7872![0];let shape_ay_498:f64=$bind7872![1];const $bind7874:Array<f64>|null=$get7873(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind7874![0];let shape_by_503:f64=$bind7874![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push7878(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical7875=shape_L_509,truth($logical7875)?$logical7875:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical7876=shape_L_509,truth($logical7876)?$logical7876:1.0)))))) * f64(shape_off_511))))],$get7877(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object7879()):Array<Array<Array<f64>|null>>{const $bind7880:Record514=$arg2;let shape_count_521:f64=(isNaN($bind7880.v_count)?3.0:$bind7880.v_count);let shape_len_523:f64=(isNaN($bind7880.v_len)?20.0:$bind7880.v_len);let shape_jag_525:f64=(isNaN($bind7880.v_jag)?0.3:$bind7880.v_jag);let shape_spread_527:f64=(isNaN($bind7880.v_spread)?0.9:$bind7880.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind7882:Array<f64>|null=$get7881(shape_path_519,shape_i_533);let shape_x_536:f64=$bind7882![0];let shape_y_538:f64=$bind7882![1];const $bind7884:Array<f64>|null=$get7883(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind7884![0];let shape_py_543:f64=$bind7884![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object7885(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from7890(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array7892((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get7893(support_R_707,(f64(support_n_709) - f64(2.0))):$get7894(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical7895=(support_r_739 <= f64(0.0)),$logical7895?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array7896((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get7897(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get7898(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get7899(support_R_750,(f64(support_n_752) - f64(3.0))):$get7900(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record3184=$object7901()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array7902((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish7903=support_opts_786.v_a,(isNaN($nullish7903)?1.0:$nullish7903));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish7904=support_opts_786.v_glint,(isNaN($nullish7904)?-(1.0):$nullish7904));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical7908=($logical7906=($logical7905=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical7905?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical7906?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical7908?true:(($logical7907=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical7907?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get7909(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical7910=(support_glint_805 >= f64(0.0)),$logical7910?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get7911(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical7913=($logical7912=(support_u_816 >= f64(0.0)),$logical7912?(support_u_816 <= f64(1.0)):false),$logical7913?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn842(shared_t_843:f64=NaN,shared_D_844:f64=NaN,shared_seed_845:f64=1.0):f64{return wrap((f64(shared_t_843) + f64((f64((f64(((f64(shared_seed_845) - f64(1.0)))) * f64(0.618))) * f64(shared_D_844)))),shared_D_844);
return NaN;}
function shared_fn968(shared_x_969:f64=NaN,shared_y_970:f64=NaN,shared_o_971:Record3664=changetype<Record3664>(0)):f64{let shared_nx_973:f64=(f64(((f64(shared_x_969) - f64(shared_cx_957)))) / f64(shared_rx_959));let shared_ny_975:f64=(f64(((f64(shared_y_970) - f64(shared_cy_958)))) / f64(shared_ry_960));
if(((f64((f64(shared_nx_973) * f64(shared_nx_973))) + f64((f64(shared_ny_975) * f64(shared_ny_975)))) > f64(1.0)))return 0.0;
(shared_o_971.v_a = shared_a_962);
return shared_c_961;
return NaN;}
function shared_fn998(shared_x_999:f64=NaN,shared_y_1000:f64=NaN,shared_o_1001:Record3664=changetype<Record3664>(0)):f64{let shared_nx_1003:f64=(f64(((f64(shared_x_999) - f64(shared_cx_987)))) / f64(shared_rx_989));let shared_ny_1005:f64=(f64(((f64(shared_y_1000) - f64(shared_cy_988)))) / f64(shared_ry_990));
if(((f64((f64(shared_nx_1003) * f64(shared_nx_1003))) + f64((f64(shared_ny_1005) * f64(shared_ny_1005)))) > f64(1.0)))return 0.0;
(shared_o_1001.v_a = shared_a_992);
return shared_c_991(shared_nx_1003,shared_ny_1005);
return NaN;}
function shared_fn1090(shared_px_1091:f64=NaN,shared_py_1092:f64=NaN,shared_o_1093:Record3664=changetype<Record3664>(0)):f64{let shared_d_1095:f64=(f64(hypot((f64(shared_px_1091) - f64(shared_x_1082)),(f64(shared_py_1092) - f64(shared_y_1084)))) / f64(shared_rr_1080));
(shared_o_1093.v_a = shared_a_1060);
return ((shared_d_1095 > f64(1.0))?0.0:shared_c_1059);
return NaN;}
function shared_fn1138(shared_px_1139:f64=NaN,shared_py_1140:f64=NaN,shared_o_1141:Record3664=changetype<Record3664>(0)):f64{let shared_d_1143:f64=(f64(hypot((f64(shared_px_1139) - f64(shared_x_1130)),(f64(shared_py_1140) - f64(shared_y_1132)))) / f64(shared_rr_1128));
(shared_o_1141.v_a = shared_a_1108);
return ((shared_d_1143 > f64(1.0))?0.0:shared_c_1107);
return NaN;}
function shared_fn1186(shared_px_1187:f64=NaN,shared_py_1188:f64=NaN,shared_o_1189:Record3664=changetype<Record3664>(0)):f64{let shared_d_1191:f64=(f64(hypot((f64(shared_px_1187) - f64(shared_x_1178)),(f64(shared_py_1188) - f64(shared_y_1180)))) / f64(shared_rr_1176));
(shared_o_1189.v_a = shared_a_1156);
return ((shared_d_1191 > f64(1.0))?0.0:shared_c_1155(shared_u_1174,shared_d_1191));
return NaN;}
function shared_fn1234(shared_px_1235:f64=NaN,shared_py_1236:f64=NaN,shared_o_1237:Record3664=changetype<Record3664>(0)):f64{let shared_d_1239:f64=(f64(hypot((f64(shared_px_1235) - f64(shared_x_1226)),(f64(shared_py_1236) - f64(shared_y_1228)))) / f64(shared_rr_1224));
(shared_o_1237.v_a = shared_a_1204);
return ((shared_d_1239 > f64(1.0))?0.0:shared_c_1203(shared_u_1222,shared_d_1239));
return NaN;}
function shared_fn1271(shared_x_1272:f64=NaN,shared_y_1273:f64=NaN,shared_o_1274:Record3664=changetype<Record3664>(0)):f64{let shared_inside_1276:bool=false;
{let shared_i_1278:f64=0.0;let shared_j_1280:f64=(f64(shared_n_1265) - f64(1.0));for(;(shared_i_1278 < f64(shared_n_1265));(shared_j_1280 = shared_i_1278++)){const $bind7915:Array<f64>|null=$get7914(shared_pts_1248,shared_i_1278);let shared_xi_1283:f64=$bind7915![0];let shared_yi_1285:f64=$bind7915![1];const $bind7917:Array<f64>|null=$get7916(shared_pts_1248,shared_j_1280);let shared_xj_1288:f64=$bind7917![0];let shared_yj_1290:f64=$bind7917![1];
if(($logical7918=((shared_yi_1285 > f64(shared_y_1273)) != (shared_yj_1290 > f64(shared_y_1273))),$logical7918?(shared_x_1272 < f64((f64((f64(((f64(((f64(shared_xj_1288) - f64(shared_xi_1283)))) * f64(((f64(shared_y_1273) - f64(shared_yi_1285))))))) / f64(((f64(shared_yj_1290) - f64(shared_yi_1285)))))) + f64(shared_xi_1283)))):false))(shared_inside_1276 = !(shared_inside_1276));}}
(shared_o_1274.v_a = shared_a_1250);
return (shared_inside_1276?(shared_c_1249):0.0);
return NaN;}
function shared_fn1322(shared_x_1323:f64=NaN,shared_y_1324:f64=NaN,shared_o_1325:Record3664=changetype<Record3664>(0)):f64{let shared_inside_1327:bool=false;
{let shared_i_1329:f64=0.0;let shared_j_1331:f64=(f64(shared_n_1316) - f64(1.0));for(;(shared_i_1329 < f64(shared_n_1316));(shared_j_1331 = shared_i_1329++)){const $bind7920:Array<f64>|null=$get7919(shared_pts_1299,shared_i_1329);let shared_xi_1334:f64=$bind7920![0];let shared_yi_1336:f64=$bind7920![1];const $bind7922:Array<f64>|null=$get7921(shared_pts_1299,shared_j_1331);let shared_xj_1339:f64=$bind7922![0];let shared_yj_1341:f64=$bind7922![1];
if(($logical7923=((shared_yi_1336 > f64(shared_y_1324)) != (shared_yj_1341 > f64(shared_y_1324))),$logical7923?(shared_x_1323 < f64((f64((f64(((f64(((f64(shared_xj_1339) - f64(shared_xi_1334)))) * f64(((f64(shared_y_1324) - f64(shared_yi_1336))))))) / f64(((f64(shared_yj_1341) - f64(shared_yi_1336)))))) + f64(shared_xi_1334)))):false))(shared_inside_1327 = !(shared_inside_1327));}}
(shared_o_1325.v_a = shared_a_1301);
return (shared_inside_1327?(shared_c_1300(shared_x_1323,shared_y_1324)):0.0);
return NaN;}
function shared_fn1379(shared_ch_1380:string=""):f64{return (isNaN($get7925(shared_pal_1353,shared_ch_1380))?0.0:hex($get7926(shared_pal_1353,shared_ch_1380)));
return NaN;}
function shared_fn1399(shared_x_1400:f64=NaN,shared_y_1401:f64=NaN,$arg2:Record3664=changetype<Record3664>(0)):f64{let shared_dx_1403:f64=(f64(shared_x_1400) - f64(shared_X_1354));let shared_dy_1405:f64=(f64(shared_y_1401) - f64(shared_Y_1355));let shared_u_1407:f64=(f64(((f64((f64(shared_dx_1403) * f64(shared_cs_1390))) + f64((f64(shared_dy_1405) * f64(shared_sn_1392)))))) / f64(shared_sx_1361));let shared_v_1409:f64=(f64(((f64((f64(-(shared_dx_1403)) * f64(shared_sn_1392))) + f64((f64(shared_dy_1405) * f64(shared_cs_1390)))))) / f64(shared_sy_1363));
let shared_q_1411:f64=Math.floor((f64(shared_ax_1357) + f64(shared_u_1407)));let shared_r_1413:f64=Math.floor((f64(shared_ay_1359) + f64(shared_v_1409)));
if(($logical7929=($logical7928=($logical7927=(shared_q_1411 < f64(0.0)),$logical7927?true:(shared_r_1413 < f64(0.0))),$logical7928?true:(shared_q_1411 >= f64(shared_W_1371))),$logical7929?true:(shared_r_1413 >= f64(shared_H_1369))))return 0.0;
if(shared_flip_1367)(shared_q_1411 = (f64((f64(shared_W_1371) - f64(1.0))) - f64(shared_q_1411)));
let shared_ch_1415:string=$get7930(shared_rows_1352,shared_r_1413)[i32(shared_q_1411)];
return (($logical7931=(shared_ch_1415 == "."),$logical7931?true:(shared_ch_1415 == " "))?0.0:shared_col_1375(shared_ch_1415));
return NaN;}
function scene_fn1588(scene_d_1589:f64=NaN):f64{return (f64(((f64(scene_d_1589) * f64(Math.PI)))) / f64(180.0));
return NaN;}
function scene_at_1568(scene_t_1594:f64=NaN):Record6199{let scene_a_1596:f64=(f64(((f64(scene_t_1594) / f64(scene_D_1576)))) * f64(TAU));
return $object7932((f64(22.0) * f64(sin(scene_a_1596))),(f64(7.0) * f64(sin((f64(2.0) * f64(scene_a_1596))))),cos(scene_a_1596));
return changetype<Record6199>(0);}
function scene_fn1602(scene_t_1603:f64=NaN):f64{return (f64(Math.floor((f64(wrap((f64(((f64(scene_t_1603) / f64(scene_D_1576)))) * f64(scene_FLAPS_1578)),1.0)) * f64(4.0)))) % f64(4.0));
return NaN;}
function scene_wingPts_1570($arg0:Record1604|null=changetype<Record1604>(0),$arg1:f64=NaN):Record6378{scene_F_1609=$arg0;scene_s_1610=$arg1;let scene_sh_1612:Array<f64>|null=[(f64(scene_s_1610) * f64(2.5)),-(2.0)];let scene_ar_1614:f64=scene_rad_1584(scene_F_1609!.v_arm);scene_wr_1616=[(f64($get7933(scene_sh_1612,0.0)) + f64((f64((f64(scene_s_1610) * f64(cos(scene_ar_1614)))) * f64(scene_F_1609!.v_al)))),(f64($get7934(scene_sh_1612,1.0)) + f64((f64(sin(scene_ar_1614)) * f64(scene_F_1609!.v_al))))];
let scene_tips_1618:Array<Array<f64>|null>=$array7935((scene_F_1609!.v_f)!,scene_fn1623);
let scene_pull_1627:((a0:Array<f64>|null,a1:Array<f64>|null,a2:f64)=>Array<f64>|null)=scene_fn1633;
let scene_hip_1638:Array<f64>|null=[(f64(scene_s_1610) * f64(2.0)),3.5];
return $object7936(scene_sh_1612,scene_wr_1616,scene_tips_1618,scene_hip_1638,[scene_sh_1612,scene_wr_1616,$get7937(scene_tips_1618,0.0),scene_pull_1627($get7938(scene_tips_1618,0.0),$get7939(scene_tips_1618,1.0),0.22),$get7940(scene_tips_1618,1.0),scene_pull_1627($get7941(scene_tips_1618,1.0),$get7942(scene_tips_1618,2.0),0.22),$get7943(scene_tips_1618,2.0),scene_pull_1627($get7944(scene_tips_1618,2.0),scene_hip_1638,0.38),scene_hip_1638]);
return changetype<Record6378>(0);}
function scene_fn1623(scene_d_1624:f64=NaN,scene_i_1625:f64=NaN,$arg2:Array<f64>=changetype<Array<f64>>(0)):Array<f64>|null{return [(f64($get7945(scene_wr_1616,0.0)) + f64((f64((f64(scene_s_1610) * f64(cos(scene_rad_1584(scene_d_1624))))) * f64($get7946(scene_F_1609!.v_fl,scene_i_1625))))),(f64($get7947(scene_wr_1616,1.0)) + f64((f64(sin(scene_rad_1584(scene_d_1624))) * f64($get7948(scene_F_1609!.v_fl,scene_i_1625)))))];
return changetype<Array<f64>>(0);}
function scene_fn1633(scene_a_1634:Array<f64>|null=changetype<Array<f64>>(0),scene_b_1635:Array<f64>|null=changetype<Array<f64>>(0),scene_k_1636:f64=NaN):Array<f64>|null{return [lerp((f64(((f64($get7949(scene_a_1634,0.0)) + f64($get7950(scene_b_1635,0.0))))) / f64(2.0)),$get7951(scene_wr_1616,0.0),scene_k_1636),lerp((f64(((f64($get7952(scene_a_1634,1.0)) + f64($get7953(scene_b_1635,1.0))))) / f64(2.0)),$get7954(scene_wr_1616,1.0),scene_k_1636)];
return changetype<Array<f64>>(0);}
function scene_bat_1572(scene_g_1647:Record1639=changetype<Record1639>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_E_1649:Array<f64>=changetype<Array<f64>>(0),$arg3:Record1604|null=changetype<Record1604>(0),scene_t_1651:f64=NaN):void{scene_C_1648=$arg1;scene_F_1650=$arg3;scene_g_1647.clear();
{const $items7955=[-(1.0),1.0];for(let $i7956:i32=0;$i7956<$items7955.length;$i7956++){let scene_s_1653:f64=$items7955[$i7956];{scene_w_1655=scene_wingPts_1570(scene_F_1650,scene_s_1653);scene_lead_1657=scene_fn1662;
scene_g_1647.poly_F(scene_w_1655.v_poly,scene_fn1685);
scene_g_1647.line_N($get7957(scene_w_1655.v_sh,0.0),$get7958(scene_w_1655.v_sh,1.0),$get7959(scene_w_1655.v_wr,0.0),$get7960(scene_w_1655.v_wr,1.0),$get7961(scene_C_1648,4.0));
{const $items7962=scene_w_1655.v_tips;for(let $i7963:i32=0;$i7963<$items7962.length;$i7963++){let scene_tip_1691:Array<f64>|null=$items7962[$i7963];scene_g_1647.line_F($get7964(scene_w_1655.v_wr,0.0),$get7965(scene_w_1655.v_wr,1.0),$get7966(scene_tip_1691,0.0),$get7967(scene_tip_1691,1.0),scene_fn1695);}}
scene_g_1647.set($get7968(scene_w_1655.v_wr,0.0),(f64($get7969(scene_w_1655.v_wr,1.0)) - f64(1.0)),$get7970(scene_C_1648,5.0));}}}
scene_g_1647.ellipse_F(0.0,0.5,3.8,4.8,scene_fn1701);
{const $items7971=[-(1.0),1.0];for(let $i7972:i32=0;$i7972<$items7971.length;$i7972++){let scene_s_1705:f64=$items7971[$i7972];{scene_g_1647.poly_N([[(f64(scene_s_1705) * f64(0.6)),-(3.5)],[(f64(scene_s_1705) * f64(3.6)),-(9.5)],[(f64(scene_s_1705) * f64(3.8)),-(3.0)]],((scene_s_1705 < f64(0.0))?$get7973(scene_C_1648,4.0):$get7974(scene_C_1648,3.0)));
scene_g_1647.line_N((f64(scene_s_1705) * f64(2.6)),-(4.0),(f64(scene_s_1705) * f64(3.2)),-(7.5),$get7975(scene_C_1648,5.0));}}}
scene_g_1647.set(-(2.0),-(1.0),$get7976(scene_E_1649,1.0));
scene_g_1647.set(1.0,-(1.0),$get7977(scene_E_1649,1.0));
scene_g_1647.set(-(1.0),0.0,$get7978(scene_C_1648,1.0));
scene_g_1647.set(0.0,0.0,$get7979(scene_C_1648,1.0));
scene_g_1647.set(-(1.0),1.0,$get7980(scene_C_1648,6.0));
scene_g_1647.set(0.0,1.0,$get7981(scene_C_1648,6.0));
scene_g_1647.set(-(2.0),5.0,$get7982(scene_C_1648,3.0));
scene_g_1647.set(1.0,5.0,$get7983(scene_C_1648,3.0));
scene_g_1647.outline_N($get7984(scene_C_1648,0.0));}
function scene_fn1662(scene_x_1663:f64=NaN,scene_y_1664:f64=NaN):f64{const $bind7985:Array<f64>|null=scene_w_1655.v_wr;let scene_ax_1667:f64=$bind7985![0];let scene_ay_1669:f64=$bind7985![1];const $bind7987:Array<f64>|null=$get7986(scene_w_1655.v_tips,0.0);let scene_bx_1672:f64=$bind7987![0];let scene_by_1674:f64=$bind7987![1];let scene_dx_1676:f64=(f64(scene_bx_1672) - f64(scene_ax_1667));let scene_dy_1678:f64=(f64(scene_by_1674) - f64(scene_ay_1669));let scene_L_1680:f64=($logical7988=hypot(scene_dx_1676,scene_dy_1678),truth($logical7988)?$logical7988:1.0);
return Math.abs((f64(((f64((f64(((f64(scene_x_1663) - f64(scene_ax_1667)))) * f64(scene_dy_1678))) - f64((f64(((f64(scene_y_1664) - f64(scene_ay_1669)))) * f64(scene_dx_1676)))))) / f64(scene_L_1680)));
return NaN;}
function scene_fn1685(scene_x_1686:f64=NaN,scene_y_1687:f64=NaN):f64{let scene_near_1689:f64=hypot((f64(scene_x_1686) - f64($get7989(scene_w_1655.v_sh,0.0))),(f64(scene_y_1687) - f64($get7990(scene_w_1655.v_sh,1.0))));
if(($logical7991=(scene_lead_1657(scene_x_1686,scene_y_1687) < f64(1.2)),$logical7991?(scene_F_1650!.v_arm < f64(20.0)):false))return $get7992(scene_C_1648,3.0);
return ((scene_near_1689 < f64(4.5))?$get7993(scene_C_1648,1.0):$get7994(scene_C_1648,2.0));
return NaN;}
function scene_fn1695(scene_u_1696:f64=NaN):f64{return (((scene_u_1696 < f64(0.6))?$get7995(scene_C_1648,4.0):$get7996(scene_C_1648,3.0)));
return NaN;}
function scene_fn1701(scene_nx_1702:f64=NaN,scene_ny_1703:f64=NaN):f64{return ((((f64((f64(scene_nx_1702) * f64(-(0.6)))) + f64((f64(scene_ny_1703) * f64(-(0.8))))) > f64(0.45))?$get7997(scene_C_1648,4.0):(((f64((f64(scene_nx_1702) * f64(0.6))) + f64((f64(scene_ny_1703) * f64(0.8)))) > f64(0.55))?$get7998(scene_C_1648,2.0):(($logical7999=(scene_ny_1703 > f64(0.1)),$logical7999?(Math.abs(scene_nx_1702) < f64(0.5)):false)?$get8000(scene_C_1648,4.0):$get8001(scene_C_1648,3.0)))));
return NaN;}
function scene_draw_1574($arg0:Writer=changetype<Writer>(0),scene_time_1712:f64=NaN,scene_o_1713:Record1774=changetype<Record1774>(0)):void{scene_p_1711=$arg0;let scene_t_1715:f64=shared_shift_836(scene_time_1712,scene_D_1576,scene_o_1713.v_seed);scene_C_1717=fit(scene_o_1713.v_palette,7.0);let scene_E_1719:Array<f64>=fit(scene_o_1713.v_eyes,4.0);let scene_S_1721:Record6199=scene_at_1568(scene_t_1715);let scene_fi_1723:f64=scene_frameAt_1598(scene_t_1715);let scene_F_1725:Record1604|null=$get8002(scene_FRAMES_1582,scene_fi_1723);
let scene_X_1727:f64=round(scene_S_1721.v_x);let scene_Y_1729:f64=round((f64(scene_S_1721.v_y) + f64(scene_F_1725!.v_lift)));
{let scene_k_1731:f64=2.0;for(;(scene_k_1731 <= f64(16.0));scene_k_1731++){let scene_A_1733:Record6199=scene_at_1568((f64(scene_t_1715) - f64((f64(((f64(scene_k_1731) - f64(1.0)))) * f64(0.022)))));let scene_B2_1735:Record6199=scene_at_1568((f64(scene_t_1715) - f64((f64(scene_k_1731) * f64(0.022)))));let scene_u_1737:f64=(f64(1.0) - f64((f64(scene_k_1731) / f64(17.0))));
{const $items8003=[-(1.5),1.5];for(let $i8004:i32=0;$i8004<$items8003.length;$i8004++){let scene_ex_1739:f64=$items8003[$i8004];scene_p_1711.glowLine((f64(scene_A_1733.v_x) + f64(scene_ex_1739)),(f64(scene_A_1733.v_y) - f64(0.5)),(f64(scene_B2_1735.v_x) + f64(scene_ex_1739)),(f64(scene_B2_1735.v_y) - f64(0.5)),2.6,$get8005(scene_E_1719,1.0),(f64(0.16) * f64(scene_u_1737)));}}}}
$cycle8006(scene_t_1715,scene_D_1576,9.0,(f64((f64(scene_o_1713.v_seed) * f64(11.0))) + f64(1.0)),scene_D_1576,scene_fn1745);
let scene_g_1758:Record1639=scene_GRID_1580;
if((scene_fi_1723 == 2.0)){scene_bat_1572(scene_g_1758,scene_C_1717,scene_E_1719,$get8007(scene_FRAMES_1582,1.0),scene_t_1715);
scene_g_1758.recolor(scene_fn1764);
scene_g_1758.v_a.fill(f32(0.35));
scene_g_1758.draw(scene_p_1711,1.0,scene_X_1727,(f64((f64(scene_Y_1729) - f64($get8008(scene_FRAMES_1582,1.0)!.v_lift))) + f64(scene_F_1725!.v_lift)));}
scene_bat_1572(scene_g_1758,scene_C_1717,scene_E_1719,scene_F_1725,scene_t_1715);
scene_g_1758.draw(scene_p_1711,1.0,scene_X_1727,scene_Y_1729);
scene_p_1711.glow((f64(scene_X_1727) - f64(3.0)),(f64(scene_Y_1729) - f64(6.0)),10.0,$get8009(scene_C_1717,5.0),0.12);
{const $items8010=[-(1.5),1.5];for(let $i8011:i32=0;$i8011<$items8010.length;$i8011++){let scene_ex_1769:f64=$items8010[$i8011];(scene_p_1711.glow((f64(scene_X_1727) + f64(scene_ex_1769)),(f64(scene_Y_1729) - f64(0.5)),7.0,$get8012(scene_E_1719,1.0),0.6) , scene_p_1711.glow((f64(scene_X_1727) + f64(scene_ex_1769)),(f64(scene_Y_1729) - f64(0.5)),2.5,$get8013(scene_E_1719,2.0),0.5));}}
scene_p_1711.glow(scene_X_1727,scene_Y_1729,22.0,$get8014(scene_E_1719,0.0),0.25);
{const $items8015=[0.3,1.5];for(let $i8016:i32=0;$i8016<$items8015.length;$i8016++){let scene_g0_1771:f64=$items8015[$i8016];{let scene_k_1773:f64=(f64((wrap((f64(scene_t_1715) - f64(scene_g0_1771)),scene_D_1576))) / f64(0.24));
if((scene_k_1773 < f64(1.0)))sparkle(scene_p_1711,(f64(scene_X_1727) - f64(2.0)),(f64(scene_Y_1729) - f64(1.0)),(f64(1.0) + f64((f64(2.5) * f64(sin((f64(Math.PI) * f64(scene_k_1773))))))),$get8017(scene_E_1719,3.0),$get8018(scene_E_1719,2.0),(f64(0.4) * f64(sin((f64(Math.PI) * f64(scene_k_1773))))));}}}}
function scene_fn1745(scene_age_1746:f64=NaN,scene_L_1747:f64=NaN,scene_r_1748:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_x_1750:f64=(f64(scene_r_1748.range(-(50.0),50.0)) + f64((f64(sin((f64((f64(scene_age_1746) * f64(1.1))) + f64((f64(scene_r_1748.next()) * f64(6.0)))))) * f64(3.0))));let scene_y_1752:f64=(f64(scene_r_1748.range(-(34.0),34.0)) + f64((f64(scene_age_1746) * f64(scene_r_1748.range(-(2.0),3.0)))));
let scene_tw_1754:f64=sin((f64((f64(scene_age_1746) * f64(2.6))) + f64((f64(scene_r_1748.next()) * f64(6.0)))));let scene_a_1756:f64=(f64(Math.min(Math.min(1.0,(f64(scene_age_1746) * f64(2.0))),(f64(((f64(scene_L_1747) - f64(scene_age_1746)))) * f64(2.0)))) * f64(((f64(0.4) + f64((f64(0.5) * f64(scene_tw_1754)))))));
scene_p_1711.dot(scene_x_1750,scene_y_1752,((scene_tw_1754 > f64(0.7))?$get8019(scene_C_1717,6.0):$get8020(scene_C_1717,5.0)),scene_a_1756);
if((scene_tw_1754 > f64(0.5)))scene_p_1711.glow(scene_x_1750,scene_y_1752,3.0,$get8021(scene_C_1717,5.0),(f64(0.2) * f64(scene_a_1756)));}
function scene_fn1764(scene_x_1765:f64=NaN,scene_y_1766:f64=NaN,scene_c_1767:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN):f64{return mix(scene_c_1767,$get8022(scene_C_1717,4.0),0.35);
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
let support_PF_615:Record2341=$object8023(1.0,2.0,4.0);
let support_B_617:Record2353=$object8024(0.0,1.0,2.0);
let shared_shift_836:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn842;
let scene_D_1576:f64=2.4;let scene_FLAPS_1578:f64=6.0;let scene_GRID_1580:Record1639=new Record1639(-(24.0),-(22.0),48.0,40.0);
let scene_FRAMES_1582:Array<Record1604|null>=[$object8025(-(58.0),8.0,[-(112.0),-(76.0),-(38.0)],[9.0,11.0,9.0],1.0),$object8026(-(18.0),9.0,[-(40.0),-(12.0),16.0],[10.0,11.0,9.0],0.0),$object8027(28.0,8.0,[50.0,72.0,94.0],[9.0,10.0,8.0],-(2.0)),$object8028(-(42.0),6.0,[-(66.0),-(38.0),-(10.0)],[7.0,8.0,6.0],-(1.0))];
let scene_rad_1584:((a0:f64)=>f64)=scene_fn1588;
let scene_frameAt_1598:((a0:f64)=>f64)=scene_fn1602;
function $array7867(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object7868():Record473{const r=new Record473();return r;}
function $get7870(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7871(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7873(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7877(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push7878(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object7879():Record514{const r=new Record514();return r;}
function $get7881(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7883(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object7885(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object7888(a0:f64):Record2264{const r=new Record2264();r.v_length=a0;return r;}
function $from7890(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array7892(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7893(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7894(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7896(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7897(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7898(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7899(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7900(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7901():Record3184{const r=new Record3184();return r;}
function $array7902(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7909(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7911(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7914(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7916(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7919(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7921(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7924(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7925(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7926(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7930(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object7932(a0:f64,a1:f64,a2:f64):Record6199{const r=new Record6199();r.v_x=a0;r.v_y=a1;r.v_vx=a2;return r;}
function $get7933(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7934(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7935(a:Array<f64>,cb:((a0:f64,a1:f64,a2:Array<f64>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get7937(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7938(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7939(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7940(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7941(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7942(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7943(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7944(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object7936(a0:Array<f64>|null,a1:Array<f64>|null,a2:Array<Array<f64>|null>,a3:Array<f64>|null,a4:Array<Array<f64>|null>):Record6378{const r=new Record6378();r.v_sh=a0;r.v_wr=a1;r.v_tips=a2;r.v_hip=a3;r.v_poly=a4;return r;}
function $get7945(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7946(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7947(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7948(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7949(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7950(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7951(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7952(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7953(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7954(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7957(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7958(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7959(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7960(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7961(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7964(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7965(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7966(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7967(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7968(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7969(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7970(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7973(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7974(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7975(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7976(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7977(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7978(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7979(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7980(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7981(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7982(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7983(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7984(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7986(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7989(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7990(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7992(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7993(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7994(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7995(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7996(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7997(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7998(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8000(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8001(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8002(a:Array<Record1604|null>,i:f64):Record1604|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1604>(0);}
function $get8005(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle8006(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get8007(a:Array<Record1604|null>,i:f64):Record1604|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1604>(0);}
function $get8008(a:Array<Record1604|null>,i:f64):Record1604|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record1604>(0);}
function $get8009(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8012(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8013(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8014(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8017(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8018(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8019(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8020(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8021(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8022(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8023(a0:f64,a1:f64,a2:f64):Record2341{const r=new Record2341();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object8024(a0:f64,a1:f64,a2:f64):Record2353{const r=new Record2353();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object8025(a0:f64,a1:f64,a2:Array<f64>,a3:Array<f64>,a4:f64):Record1604|null{const r=new Record1604();r.v_arm=a0;r.v_al=a1;r.v_f=a2;r.v_fl=a3;r.v_lift=a4;return r;}
function $object8026(a0:f64,a1:f64,a2:Array<f64>,a3:Array<f64>,a4:f64):Record1604|null{const r=new Record1604();r.v_arm=a0;r.v_al=a1;r.v_f=a2;r.v_fl=a3;r.v_lift=a4;return r;}
function $object8027(a0:f64,a1:f64,a2:Array<f64>,a3:Array<f64>,a4:f64):Record1604|null{const r=new Record1604();r.v_arm=a0;r.v_al=a1;r.v_f=a2;r.v_fl=a3;r.v_lift=a4;return r;}
function $object8028(a0:f64,a1:f64,a2:Array<f64>,a3:Array<f64>,a4:f64):Record1604|null{const r=new Record1604();r.v_arm=a0;r.v_al=a1;r.v_f=a2;r.v_fl=a3;r.v_lift=a4;return r;}
function $store8033(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8034(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8035(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8036(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8037(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8038(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get8041(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8043(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8045(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8047(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8049(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8051(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8053(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8055(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8063():Record1346{const r=new Record1346();return r;}
function $get8065(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object8066():Record5082{const r=new Record5082();return r;}
function $get8069(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get8072(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8076(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8078(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8080(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8082(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8084(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8086(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8087(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8091(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8093(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8095(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8097(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8098(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8100(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8102(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8103(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8104(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8106(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8108(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8110(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8115(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8116(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8117(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8118(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8119(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8121(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8123(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8125(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8130(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8131(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8132(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8133(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8134(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8135(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8136(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8138(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get8139(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8140(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8141(a0:f64,a1:f64):Record3664{const r=new Record3664();r.v_a=a0;r.v_t=a1;return r;}
function $object8143(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2398|null,a12:f64,a13:f64):Record2398|null{const r=new Record2398();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get8145(a:Array<Record2398|null>,i:f64):Record2398|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2398>(0);}
function $array8152(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8154(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8155(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8156(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8157(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8158(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8159():Record2363{const r=new Record2363();return r;}

export function drawNative(time:f64):void{const o=new Record1774();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_eyes=[f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26])))];o.v_seed=PARAM[1];scene_draw_1574(canvas,time%2.4,o);}
