// Native port of critters/butterfly; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2321{v_length:f64=NaN;}
class Record3241{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3721{v_a:f64=NaN;v_t:f64=NaN;}
class Record6365{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;}
class Record1725{v_x0:f64=NaN;v_y0:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_c:Uint32Array=changetype<Uint32Array>(0);v_a:Float32Array=changetype<Float32Array>(0);v_tag:Uint8Array=changetype<Uint8Array>(0);v_o:Record3721=changetype<Record3721>(0);v_d:Uint8Array|null=changetype<Uint8Array>(0);constructor(shared_x0_856:f64=NaN,shared_y0_857:f64=NaN,shared_w_858:f64=NaN,shared_h_859:f64=NaN){(this.v_x0 = Math.floor(shared_x0_856));
(this.v_y0 = Math.floor(shared_y0_857));
(this.v_w = shared_w_858);
(this.v_h = shared_h_859);
(this.v_c = new Uint32Array(i32((f64(shared_w_858) * f64(shared_h_859)))));
(this.v_a = new Float32Array(i32((f64(shared_w_858) * f64(shared_h_859)))));
(this.v_tag = new Uint8Array(i32((f64(shared_w_858) * f64(shared_h_859)))));
(this.v_o = $object8146(1.0,0.0));}
idx(shared_x_867:f64=NaN,shared_y_868:f64=NaN):f64{let shared_ix_870:f64=(f64(Math.floor(shared_x_867)) - f64(this.v_x0));let shared_iy_872:f64=(f64(Math.floor(shared_y_868)) - f64(this.v_y0));
return (($logical8036=($logical8035=($logical8034=(shared_ix_870 < f64(0.0)),$logical8034?true:(shared_iy_872 < f64(0.0))),$logical8035?true:(shared_ix_870 >= f64(this.v_w))),$logical8036?true:(shared_iy_872 >= f64(this.v_h)))?-(1.0):(f64((f64(shared_iy_872) * f64(this.v_w))) + f64(shared_ix_870)));
return NaN;}
set(shared_x_883:f64=NaN,shared_y_884:f64=NaN,shared_c_885:f64=NaN,shared_a_886:f64=1.0,shared_tag_887:f64=0.0):void{let shared_i_889:f64=this.idx(shared_x_883,shared_y_884);
if(truth(($logical8037=(shared_i_889 >= f64(0.0)),$logical8037?shared_c_885:0.0)))((($store8038(this.v_c,shared_i_889,shared_c_885)) , ($store8039(this.v_a,shared_i_889,shared_a_886))) , ($store8040(this.v_tag,shared_i_889,shared_tag_887)));}
get(shared_x_897:f64=NaN,shared_y_898:f64=NaN):f64{let shared_i_900:f64=this.idx(shared_x_897,shared_y_898);
return ((shared_i_900 < f64(0.0))?0.0:$get8041(this.v_c,shared_i_900));
return NaN;}
tagAt(shared_x_908:f64=NaN,shared_y_909:f64=NaN):f64{let shared_i_911:f64=this.idx(shared_x_908,shared_y_909);
return ((shared_i_911 < f64(0.0))?0.0:$get8042(this.v_tag,shared_i_911));
return NaN;}
erase(shared_x_919:f64=NaN,shared_y_920:f64=NaN):void{let shared_i_922:f64=this.idx(shared_x_919,shared_y_920);
if((shared_i_922 >= f64(0.0)))$store8043(this.v_c,shared_i_922,0.0);}
shade(shared_x0_933:f64=NaN,shared_y0_934:f64=NaN,shared_x1_935:f64=NaN,shared_y1_936:f64=NaN,shared_fn_937:((a0:f64,a1:f64,a2:Record3721)=>f64)=changetype<((a0:f64,a1:f64,a2:Record3721)=>f64)>(0)):void{let shared_o_939:Record3721=this.v_o;
{let shared_y_941:f64=Math.floor(shared_y0_934);for(;(shared_y_941 <= f64(Math.floor(shared_y1_936)));shared_y_941++){let shared_x_943:f64=Math.floor(shared_x0_933);for(;(shared_x_943 <= f64(Math.floor(shared_x1_935)));shared_x_943++){(shared_o_939.v_a = 1.0);
(shared_o_939.v_t = 0.0);
let shared_c_945:f64=shared_fn_937((f64(shared_x_943) + f64(0.5)),(f64(shared_y_941) + f64(0.5)),shared_o_939);
if(truth(shared_c_945))this.set(shared_x_943,shared_y_941,shared_c_945,shared_o_939.v_a,shared_o_939.v_t);}}}}
ellipse_N($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=1.0):void{shared_cx_957=$arg0;shared_cy_958=$arg1;shared_rx_959=$arg2;shared_ry_960=$arg3;shared_c_961=$arg4;shared_a_962=$arg5;if(($logical8044=(shared_rx_959 <= f64(0.0)),$logical8044?true:(shared_ry_960 <= f64(0.0))))return;
this.shade((f64(shared_cx_957) - f64(shared_rx_959)),(f64(shared_cy_958) - f64(shared_ry_960)),(f64(shared_cx_957) + f64(shared_rx_959)),(f64(shared_cy_958) + f64(shared_ry_960)),shared_fn968);}
ellipse_F($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg5:f64=1.0):void{shared_cx_987=$arg0;shared_cy_988=$arg1;shared_rx_989=$arg2;shared_ry_990=$arg3;shared_c_991=$arg4;shared_a_992=$arg5;if(($logical8045=(shared_rx_989 <= f64(0.0)),$logical8045?true:(shared_ry_990 <= f64(0.0))))return;
this.shade((f64(shared_cx_987) - f64(shared_rx_989)),(f64(shared_cy_988) - f64(shared_ry_990)),(f64(shared_cx_987) + f64(shared_rx_989)),(f64(shared_cy_988) + f64(shared_ry_990)),shared_fn998);}
line_N(shared_x0_1017:f64=NaN,shared_y0_1018:f64=NaN,shared_x1_1019:f64=NaN,shared_y1_1020:f64=NaN,shared_c_1021:f64=NaN,shared_a_1022:f64=1.0):void{let shared_n_1024:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1019) - f64(shared_x0_1017))),Math.abs((f64(shared_y1_1020) - f64(shared_y0_1018))))));
{let shared_i_1026:f64=0.0;for(;(shared_i_1026 <= f64(shared_n_1024));shared_i_1026++)this.set((f64(shared_x0_1017) + f64((f64(((f64(((f64(shared_x1_1019) - f64(shared_x0_1017)))) * f64(shared_i_1026)))) / f64(shared_n_1024)))),(f64(shared_y0_1018) + f64((f64(((f64(((f64(shared_y1_1020) - f64(shared_y0_1018)))) * f64(shared_i_1026)))) / f64(shared_n_1024)))),shared_c_1021,shared_a_1022);}}
line_F(shared_x0_1038:f64=NaN,shared_y0_1039:f64=NaN,shared_x1_1040:f64=NaN,shared_y1_1041:f64=NaN,shared_c_1042:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_1043:f64=1.0):void{let shared_n_1045:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1040) - f64(shared_x0_1038))),Math.abs((f64(shared_y1_1041) - f64(shared_y0_1039))))));
{let shared_i_1047:f64=0.0;for(;(shared_i_1047 <= f64(shared_n_1045));shared_i_1047++)this.set((f64(shared_x0_1038) + f64((f64(((f64(((f64(shared_x1_1040) - f64(shared_x0_1038)))) * f64(shared_i_1047)))) / f64(shared_n_1045)))),(f64(shared_y0_1039) + f64((f64(((f64(((f64(shared_y1_1041) - f64(shared_y0_1039)))) * f64(shared_i_1047)))) / f64(shared_n_1045)))),shared_c_1042((f64(shared_i_1047) / f64(shared_n_1045))),shared_a_1043);}}
tube_NN(shared_pts_1057:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1058:f64=NaN,$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1059=$arg2;shared_a_1060=$arg3;{let shared_k_1062:f64=1.0;for(;(shared_k_1062 < f64(shared_pts_1057.length));shared_k_1062++){const $bind8047:Array<f64>|null=$get8046(shared_pts_1057,(f64(shared_k_1062) - f64(1.0)));let shared_ax_1065:f64=$bind8047![0];let shared_ay_1067:f64=$bind8047![1];const $bind8049:Array<f64>|null=$get8048(shared_pts_1057,shared_k_1062);let shared_bx_1070:f64=$bind8049![0];let shared_by_1072:f64=$bind8049![1];let shared_L_1074:f64=Math.max(1.0,hypot((f64(shared_bx_1070) - f64(shared_ax_1065)),(f64(shared_by_1072) - f64(shared_ay_1067))));
{let shared_s_1076:f64=0.0;for(;(shared_s_1076 <= f64(shared_L_1074));(shared_s_1076 += 0.5)){let shared_u_1078:f64=(f64(((f64((f64(shared_k_1062) - f64(1.0))) + f64((f64(shared_s_1076) / f64(shared_L_1074)))))) / f64(((f64(shared_pts_1057.length) - f64(1.0)))));shared_rr_1080=shared_r_1058;
shared_x_1082=(f64(shared_ax_1065) + f64((f64(((f64(((f64(shared_bx_1070) - f64(shared_ax_1065)))) * f64(shared_s_1076)))) / f64(shared_L_1074))));shared_y_1084=(f64(shared_ay_1067) + f64((f64(((f64(((f64(shared_by_1072) - f64(shared_ay_1067)))) * f64(shared_s_1076)))) / f64(shared_L_1074))));
if((shared_rr_1080 < f64(0.75))){this.set(shared_x_1082,shared_y_1084,shared_c_1059,shared_a_1060);
continue;}
this.shade((f64(shared_x_1082) - f64(shared_rr_1080)),(f64(shared_y_1084) - f64(shared_rr_1080)),(f64(shared_x_1082) + f64(shared_rr_1080)),(f64(shared_y_1084) + f64(shared_rr_1080)),shared_fn1090);}}}}}
tube_FN(shared_pts_1105:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1106:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1107=$arg2;shared_a_1108=$arg3;{let shared_k_1110:f64=1.0;for(;(shared_k_1110 < f64(shared_pts_1105.length));shared_k_1110++){const $bind8051:Array<f64>|null=$get8050(shared_pts_1105,(f64(shared_k_1110) - f64(1.0)));let shared_ax_1113:f64=$bind8051![0];let shared_ay_1115:f64=$bind8051![1];const $bind8053:Array<f64>|null=$get8052(shared_pts_1105,shared_k_1110);let shared_bx_1118:f64=$bind8053![0];let shared_by_1120:f64=$bind8053![1];let shared_L_1122:f64=Math.max(1.0,hypot((f64(shared_bx_1118) - f64(shared_ax_1113)),(f64(shared_by_1120) - f64(shared_ay_1115))));
{let shared_s_1124:f64=0.0;for(;(shared_s_1124 <= f64(shared_L_1122));(shared_s_1124 += 0.5)){let shared_u_1126:f64=(f64(((f64((f64(shared_k_1110) - f64(1.0))) + f64((f64(shared_s_1124) / f64(shared_L_1122)))))) / f64(((f64(shared_pts_1105.length) - f64(1.0)))));shared_rr_1128=shared_r_1106(shared_u_1126);
shared_x_1130=(f64(shared_ax_1113) + f64((f64(((f64(((f64(shared_bx_1118) - f64(shared_ax_1113)))) * f64(shared_s_1124)))) / f64(shared_L_1122))));shared_y_1132=(f64(shared_ay_1115) + f64((f64(((f64(((f64(shared_by_1120) - f64(shared_ay_1115)))) * f64(shared_s_1124)))) / f64(shared_L_1122))));
if((shared_rr_1128 < f64(0.75))){this.set(shared_x_1130,shared_y_1132,shared_c_1107,shared_a_1108);
continue;}
this.shade((f64(shared_x_1130) - f64(shared_rr_1128)),(f64(shared_y_1132) - f64(shared_rr_1128)),(f64(shared_x_1130) + f64(shared_rr_1128)),(f64(shared_y_1132) + f64(shared_rr_1128)),shared_fn1138);}}}}}
tube_NF(shared_pts_1153:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1154:f64=NaN,$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1155=$arg2;shared_a_1156=$arg3;{let shared_k_1158:f64=1.0;for(;(shared_k_1158 < f64(shared_pts_1153.length));shared_k_1158++){const $bind8055:Array<f64>|null=$get8054(shared_pts_1153,(f64(shared_k_1158) - f64(1.0)));let shared_ax_1161:f64=$bind8055![0];let shared_ay_1163:f64=$bind8055![1];const $bind8057:Array<f64>|null=$get8056(shared_pts_1153,shared_k_1158);let shared_bx_1166:f64=$bind8057![0];let shared_by_1168:f64=$bind8057![1];let shared_L_1170:f64=Math.max(1.0,hypot((f64(shared_bx_1166) - f64(shared_ax_1161)),(f64(shared_by_1168) - f64(shared_ay_1163))));
{let shared_s_1172:f64=0.0;for(;(shared_s_1172 <= f64(shared_L_1170));(shared_s_1172 += 0.5)){shared_u_1174=(f64(((f64((f64(shared_k_1158) - f64(1.0))) + f64((f64(shared_s_1172) / f64(shared_L_1170)))))) / f64(((f64(shared_pts_1153.length) - f64(1.0)))));shared_rr_1176=shared_r_1154;
shared_x_1178=(f64(shared_ax_1161) + f64((f64(((f64(((f64(shared_bx_1166) - f64(shared_ax_1161)))) * f64(shared_s_1172)))) / f64(shared_L_1170))));shared_y_1180=(f64(shared_ay_1163) + f64((f64(((f64(((f64(shared_by_1168) - f64(shared_ay_1163)))) * f64(shared_s_1172)))) / f64(shared_L_1170))));
if((shared_rr_1176 < f64(0.75))){this.set(shared_x_1178,shared_y_1180,shared_c_1155(shared_u_1174,0.0),shared_a_1156);
continue;}
this.shade((f64(shared_x_1178) - f64(shared_rr_1176)),(f64(shared_y_1180) - f64(shared_rr_1176)),(f64(shared_x_1178) + f64(shared_rr_1176)),(f64(shared_y_1180) + f64(shared_rr_1176)),shared_fn1186);}}}}}
tube_FF(shared_pts_1201:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1202:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1203=$arg2;shared_a_1204=$arg3;{let shared_k_1206:f64=1.0;for(;(shared_k_1206 < f64(shared_pts_1201.length));shared_k_1206++){const $bind8059:Array<f64>|null=$get8058(shared_pts_1201,(f64(shared_k_1206) - f64(1.0)));let shared_ax_1209:f64=$bind8059![0];let shared_ay_1211:f64=$bind8059![1];const $bind8061:Array<f64>|null=$get8060(shared_pts_1201,shared_k_1206);let shared_bx_1214:f64=$bind8061![0];let shared_by_1216:f64=$bind8061![1];let shared_L_1218:f64=Math.max(1.0,hypot((f64(shared_bx_1214) - f64(shared_ax_1209)),(f64(shared_by_1216) - f64(shared_ay_1211))));
{let shared_s_1220:f64=0.0;for(;(shared_s_1220 <= f64(shared_L_1218));(shared_s_1220 += 0.5)){shared_u_1222=(f64(((f64((f64(shared_k_1206) - f64(1.0))) + f64((f64(shared_s_1220) / f64(shared_L_1218)))))) / f64(((f64(shared_pts_1201.length) - f64(1.0)))));shared_rr_1224=shared_r_1202(shared_u_1222);
shared_x_1226=(f64(shared_ax_1209) + f64((f64(((f64(((f64(shared_bx_1214) - f64(shared_ax_1209)))) * f64(shared_s_1220)))) / f64(shared_L_1218))));shared_y_1228=(f64(shared_ay_1211) + f64((f64(((f64(((f64(shared_by_1216) - f64(shared_ay_1211)))) * f64(shared_s_1220)))) / f64(shared_L_1218))));
if((shared_rr_1224 < f64(0.75))){this.set(shared_x_1226,shared_y_1228,shared_c_1203(shared_u_1222,0.0),shared_a_1204);
continue;}
this.shade((f64(shared_x_1226) - f64(shared_rr_1224)),(f64(shared_y_1228) - f64(shared_rr_1224)),(f64(shared_x_1226) + f64(shared_rr_1224)),(f64(shared_y_1228) + f64(shared_rr_1224)),shared_fn1234);}}}}}
poly_N($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:f64=NaN,$arg2:f64=1.0):void{shared_pts_1248=$arg0;shared_c_1249=$arg1;shared_a_1250=$arg2;let shared_x0_1252:f64=Infinity;let shared_y0_1254:f64=Infinity;let shared_x1_1256:f64=-(Infinity);let shared_y1_1258:f64=-(Infinity);
{const $items8062=shared_pts_1248;for(let $i8063:i32=0;$i8063<$items8062.length;$i8063++){const $bind8064:Array<f64>|null=$items8062[$i8063];let shared_x_1261:f64=$bind8064![0];let shared_y_1263:f64=$bind8064![1];(((((shared_x0_1252 = Math.min(shared_x0_1252,shared_x_1261))) , ((shared_x1_1256 = Math.max(shared_x1_1256,shared_x_1261)))) , ((shared_y0_1254 = Math.min(shared_y0_1254,shared_y_1263)))) , ((shared_y1_1258 = Math.max(shared_y1_1258,shared_y_1263))));}}
shared_n_1265=shared_pts_1248.length;
this.shade(shared_x0_1252,shared_y0_1254,shared_x1_1256,shared_y1_1258,shared_fn1271);}
poly_F($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg2:f64=1.0):void{shared_pts_1299=$arg0;shared_c_1300=$arg1;shared_a_1301=$arg2;let shared_x0_1303:f64=Infinity;let shared_y0_1305:f64=Infinity;let shared_x1_1307:f64=-(Infinity);let shared_y1_1309:f64=-(Infinity);
{const $items8065=shared_pts_1299;for(let $i8066:i32=0;$i8066<$items8065.length;$i8066++){const $bind8067:Array<f64>|null=$items8065[$i8066];let shared_x_1312:f64=$bind8067![0];let shared_y_1314:f64=$bind8067![1];(((((shared_x0_1303 = Math.min(shared_x0_1303,shared_x_1312))) , ((shared_x1_1307 = Math.max(shared_x1_1307,shared_x_1312)))) , ((shared_y0_1305 = Math.min(shared_y0_1305,shared_y_1314)))) , ((shared_y1_1309 = Math.max(shared_y1_1309,shared_y_1314))));}}
shared_n_1316=shared_pts_1299.length;
this.shade(shared_x0_1303,shared_y0_1305,shared_x1_1307,shared_y1_1309,shared_fn1322);}
sprite($arg0:Array<string>=changetype<Array<string>>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:Record1346=$object8068()):void{shared_rows_1352=$arg0;shared_pal_1353=$arg1;shared_X_1354=$arg2;shared_Y_1355=$arg3;const $bind8069:Record1346=$arg4;shared_ax_1357=(isNaN($bind8069.v_ax)?0.0:$bind8069.v_ax);shared_ay_1359=(isNaN($bind8069.v_ay)?0.0:$bind8069.v_ay);shared_sx_1361=(isNaN($bind8069.v_sx)?1.0:$bind8069.v_sx);shared_sy_1363=(isNaN($bind8069.v_sy)?1.0:$bind8069.v_sy);let shared_rot_1365:f64=(isNaN($bind8069.v_rot)?0.0:$bind8069.v_rot);shared_flip_1367=($bind8069.has_v_flip?$bind8069.v_flip:false);shared_H_1369=shared_rows_1352.length;shared_W_1371=$get8070(shared_rows_1352,0.0).length;let shared_cache_1373:Record5139=$object8071();
shared_col_1375=shared_fn1379;
if(($logical8073=($logical8072=(shared_sx_1361 == 1.0),$logical8072?(shared_sy_1363 == 1.0):false),$logical8073?(shared_rot_1365 == 0.0):false)){{let shared_r_1382:f64=0.0;for(;(shared_r_1382 < f64(shared_H_1369));shared_r_1382++){let shared_q_1384:f64=0.0;for(;(shared_q_1384 < f64(shared_W_1371));shared_q_1384++){let shared_ch_1386:string=$get8074(shared_rows_1352,shared_r_1382)[i32((shared_flip_1367?(f64((f64(shared_W_1371) - f64(1.0))) - f64(shared_q_1384)):shared_q_1384))];
if(($logical8075=(shared_ch_1386 == "."),$logical8075?true:(shared_ch_1386 == " ")))continue;
let shared_c_1388:f64=shared_col_1375(shared_ch_1386);
if(truth(shared_c_1388))this.set((f64(round((f64(shared_X_1354) - f64(((shared_flip_1367?(f64((f64(shared_W_1371) - f64(1.0))) - f64(shared_ax_1357)):shared_ax_1357)))))) + f64(shared_q_1384)),(f64(round((f64(shared_Y_1355) - f64(shared_ay_1359)))) + f64(shared_r_1382)),shared_c_1388);}}}
return;}
shared_cs_1390=cos(shared_rot_1365);shared_sn_1392=sin(shared_rot_1365);
let shared_R_1394:f64=(f64(hypot((f64(Math.max(shared_ax_1357,(f64(shared_W_1371) - f64(shared_ax_1357)))) * f64(Math.abs(shared_sx_1361))),(f64(Math.max(shared_ay_1359,(f64(shared_H_1369) - f64(shared_ay_1359)))) * f64(Math.abs(shared_sy_1363))))) + f64(1.0));
this.shade((f64(shared_X_1354) - f64(shared_R_1394)),(f64(shared_Y_1355) - f64(shared_R_1394)),(f64(shared_X_1354) + f64(shared_R_1394)),(f64(shared_Y_1355) + f64(shared_R_1394)),shared_fn1399);}
depths(shared_max_1422:f64=4.0):Uint8Array|null{const $bind8076:Record1725=this;let shared_w_1425:f64=$bind8076.v_w;let shared_h_1427:f64=$bind8076.v_h;let shared_c_1429:Uint32Array=$bind8076.v_c;let shared_d_1431:Uint8Array|null=new Uint8Array(i32((f64(shared_w_1425) * f64(shared_h_1427))));let shared_q_1433:Array<f64>=[];
{let shared_i_1435:f64=0.0;for(;(shared_i_1435 < f64((f64(shared_w_1425) * f64(shared_h_1427))));shared_i_1435++){if(!(truth($get8077(shared_c_1429,shared_i_1435))))continue;
let shared_x_1437:f64=(f64(shared_i_1435) % f64(shared_w_1425));let shared_y_1439:f64=f64(i32(i64(((f64(shared_i_1435) / f64(shared_w_1425)))))|i32(i64(0.0)));
if(($logical8088=($logical8086=($logical8084=($logical8082=($logical8080=($logical8079=($logical8078=(shared_x_1437 == 0.0),$logical8078?true:(shared_y_1439 == 0.0)),$logical8079?true:(shared_x_1437 == (f64(shared_w_1425) - f64(1.0)))),$logical8080?true:(shared_y_1439 == (f64(shared_h_1427) - f64(1.0)))),$logical8082?true:!(truth($get8081(shared_c_1429,(f64(shared_i_1435) - f64(1.0)))))),$logical8084?true:!(truth($get8083(shared_c_1429,(f64(shared_i_1435) + f64(1.0)))))),$logical8086?true:!(truth($get8085(shared_c_1429,(f64(shared_i_1435) - f64(shared_w_1425)))))),$logical8088?true:!(truth($get8087(shared_c_1429,(f64(shared_i_1435) + f64(shared_w_1425)))))))(($store8089(shared_d_1431,shared_i_1435,1.0)) , shared_q_1433.push(shared_i_1435));}}
{let shared_k_1441:f64=0.0;for(;(shared_k_1441 < f64(shared_q_1433.length));shared_k_1441++){let shared_i_1443:f64=$get8091(shared_q_1433,shared_k_1441);let shared_v_1445:f64=$get8092(shared_d_1431,shared_i_1443);
if((shared_v_1445 >= f64(shared_max_1422)))continue;
{const $items8093=[(f64(shared_i_1443) - f64(1.0)),(f64(shared_i_1443) + f64(1.0)),(f64(shared_i_1443) - f64(shared_w_1425)),(f64(shared_i_1443) + f64(shared_w_1425))];for(let $i8094:i32=0;$i8094<$items8093.length;$i8094++){let shared_j_1447:f64=$items8093[$i8094];if(($logical8099=($logical8097=($logical8095=(shared_j_1447 >= f64(0.0)),$logical8095?(shared_j_1447 < f64((f64(shared_w_1425) * f64(shared_h_1427)))):false),$logical8097?$get8096(shared_c_1429,shared_j_1447):0.0),truth($logical8099)?!(truth($get8098(shared_d_1431,shared_j_1447))):false))(($store8100(shared_d_1431,shared_j_1447,(f64(shared_v_1445) + f64(1.0)))) , shared_q_1433.push(shared_j_1447));}}}}
{let shared_i_1449:f64=0.0;for(;(shared_i_1449 < f64((f64(shared_w_1425) * f64(shared_h_1427))));shared_i_1449++)if(($logical8104=$get8102(shared_c_1429,shared_i_1449),truth($logical8104)?!(truth($get8103(shared_d_1431,shared_i_1449))):false))$store8105(shared_d_1431,shared_i_1449,shared_max_1422);}
(this.v_d = shared_d_1431);
return shared_d_1431;
return changetype<Uint8Array>(0);}
depth(shared_x_1457:f64=NaN,shared_y_1458:f64=NaN):f64{let shared_i_1460:f64=this.idx(shared_x_1457,shared_y_1458);
return (($logical8106=(shared_i_1460 < f64(0.0)),$logical8106?true:!((this.v_d!=null)))?0.0:$get8107(this.v_d,shared_i_1460));
return NaN;}
outline_N(shared_c_1468:f64=NaN,shared_a_1469:f64=1.0):void{let shared_src_1471:Uint32Array=this.v_c.slice();let shared_w_1473:f64=this.v_w;let shared_h_1475:f64=this.v_h;let shared_fn_1477:bool=false;
{let shared_y_1479:f64=0.0;for(;(shared_y_1479 < f64(shared_h_1475));shared_y_1479++){let shared_x_1481:f64=0.0;for(;(shared_x_1481 < f64(shared_w_1473));shared_x_1481++){let shared_i_1483:f64=(f64((f64(shared_y_1479) * f64(shared_w_1473))) + f64(shared_x_1481));
if(truth($get8108(shared_src_1471,shared_i_1483)))continue;
let shared_l_1485:f64=($logical8110=(shared_x_1481 > f64(0.0)),$logical8110?$get8109(shared_src_1471,(f64(shared_i_1483) - f64(1.0))):0.0);let shared_r_1487:f64=($logical8112=(shared_x_1481 < f64((f64(shared_w_1473) - f64(1.0)))),$logical8112?$get8111(shared_src_1471,(f64(shared_i_1483) + f64(1.0))):0.0);let shared_u_1489:f64=($logical8114=(shared_y_1479 > f64(0.0)),$logical8114?$get8113(shared_src_1471,(f64(shared_i_1483) - f64(shared_w_1473))):0.0);let shared_d_1491:f64=($logical8116=(shared_y_1479 < f64((f64(shared_h_1475) - f64(1.0)))),$logical8116?$get8115(shared_src_1471,(f64(shared_i_1483) + f64(shared_w_1473))):0.0);
if(!(truth((($logical8119=($logical8118=($logical8117=shared_l_1485,truth($logical8117)?$logical8117:shared_r_1487),truth($logical8118)?$logical8118:shared_u_1489),truth($logical8119)?$logical8119:shared_d_1491)))))continue;
let shared_col_1493:f64=shared_c_1468;
if(truth(shared_col_1493))((($store8120(this.v_c,shared_i_1483,shared_col_1493)) , ($store8121(this.v_a,shared_i_1483,shared_a_1469))) , ($store8122(this.v_tag,shared_i_1483,255.0)));}}}}
outline_F(shared_c_1501:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0),shared_a_1502:f64=1.0):void{let shared_src_1504:Uint32Array=this.v_c.slice();let shared_w_1506:f64=this.v_w;let shared_h_1508:f64=this.v_h;let shared_fn_1510:bool=true;
{let shared_y_1512:f64=0.0;for(;(shared_y_1512 < f64(shared_h_1508));shared_y_1512++){let shared_x_1514:f64=0.0;for(;(shared_x_1514 < f64(shared_w_1506));shared_x_1514++){let shared_i_1516:f64=(f64((f64(shared_y_1512) * f64(shared_w_1506))) + f64(shared_x_1514));
if(truth($get8123(shared_src_1504,shared_i_1516)))continue;
let shared_l_1518:f64=($logical8125=(shared_x_1514 > f64(0.0)),$logical8125?$get8124(shared_src_1504,(f64(shared_i_1516) - f64(1.0))):0.0);let shared_r_1520:f64=($logical8127=(shared_x_1514 < f64((f64(shared_w_1506) - f64(1.0)))),$logical8127?$get8126(shared_src_1504,(f64(shared_i_1516) + f64(1.0))):0.0);let shared_u_1522:f64=($logical8129=(shared_y_1512 > f64(0.0)),$logical8129?$get8128(shared_src_1504,(f64(shared_i_1516) - f64(shared_w_1506))):0.0);let shared_d_1524:f64=($logical8131=(shared_y_1512 < f64((f64(shared_h_1508) - f64(1.0)))),$logical8131?$get8130(shared_src_1504,(f64(shared_i_1516) + f64(shared_w_1506))):0.0);
if(!(truth((($logical8134=($logical8133=($logical8132=shared_l_1518,truth($logical8132)?$logical8132:shared_r_1520),truth($logical8133)?$logical8133:shared_u_1522),truth($logical8134)?$logical8134:shared_d_1524)))))continue;
let shared_col_1526:f64=shared_c_1501((f64(this.v_x0) + f64(shared_x_1514)),(f64(this.v_y0) + f64(shared_y_1512)),(f64(((truth(shared_l_1518)?1.0:0.0))) - f64(((truth(shared_r_1520)?1.0:0.0)))),(f64(((truth(shared_u_1522)?1.0:0.0))) - f64(((truth(shared_d_1524)?1.0:0.0)))));
if(truth(shared_col_1526))((($store8135(this.v_c,shared_i_1516,shared_col_1526)) , ($store8136(this.v_a,shared_i_1516,shared_a_1502))) , ($store8137(this.v_tag,shared_i_1516,255.0)));}}}}
recolor(shared_fn_1533:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)>(0)):void{{let shared_i_1535:f64=0.0;for(;(shared_i_1535 < f64((f64(this.v_w) * f64(this.v_h))));shared_i_1535++){if(!(truth($get8138(this.v_c,shared_i_1535))))continue;
$store8143(this.v_c,shared_i_1535,($logical8142=shared_fn_1533((f64(this.v_x0) + f64(((f64(shared_i_1535) % f64(this.v_w))))),(f64(this.v_y0) + f64((f64(i32(i64(((f64(shared_i_1535) / f64(this.v_w)))))|i32(i64(0.0)))))),$get8139(this.v_c,shared_i_1535),$get8140(this.v_a,shared_i_1535),$get8141(this.v_tag,shared_i_1535)),truth($logical8142)?$logical8142:0.0));}}}
draw(shared_p_1544:Writer=changetype<Writer>(0),shared_fade_1545:f64=1.0,shared_dx_1546:f64=0.0,shared_dy_1547:f64=0.0):void{let shared_X_1549:f64=(f64(this.v_x0) + f64(round(shared_dx_1546)));let shared_Y_1551:f64=(f64(this.v_y0) + f64(round(shared_dy_1547)));
{let shared_y_1553:f64=0.0;for(;(shared_y_1553 < f64(this.v_h));shared_y_1553++){let shared_x_1555:f64=0.0;for(;(shared_x_1555 < f64(this.v_w));shared_x_1555++){let shared_i_1557:f64=(f64((f64(shared_y_1553) * f64(this.v_w))) + f64(shared_x_1555));let shared_c_1559:f64=$get8144(this.v_c,shared_i_1557);
if(!(truth(shared_c_1559)))continue;
let shared_a_1561:f64=$get8145(this.v_a,shared_i_1557);
if((shared_a_1561 >= f64(0.999)))shared_p_1544.dot((f64(shared_X_1549) + f64(shared_x_1555)),(f64(shared_Y_1551) + f64(shared_y_1553)),shared_c_1559,shared_fade_1545);else shared_p_1544.blend((f64(shared_X_1549) + f64(shared_x_1555)),(f64(shared_Y_1551) + f64(shared_y_1553)),shared_c_1559,(f64(shared_a_1561) * f64(shared_fade_1545)));}}}}
clear():Record1725{this.v_c.fill(colorBits(0.0));
this.v_tag.fill(u8(0.0));
(this.v_d = null);
return this;
return changetype<Record1725>(0);}}
class Record1831{v_palette:Array<f64>=changetype<Array<f64>>(0);v_spots:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record2455|null>=changetype<Array<Record2455|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2420=$object8164()){(this.v_list = []);
(this.v_ground = ($nullish8165=support_opts_625.v_ground,($nullish8165==null?(support_fn628):$nullish8165)));}
add(support_b_635:Record2455|null=changetype<Record2455>(0)):void{let support_life_637:f64=($nullish8147=support_b_635!.v_life,(isNaN($nullish8147)?1.0:$nullish8147));
this.v_list.push($object8148(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2455|null=$get8150(this.v_list,support_i_649);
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
if(($logical8152=($logical8151=(support_b_651!.v_g <= f64(0.0)),$logical8151?true:(support_b_651!.v_y < f64(support_floor_653))),$logical8152?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical8153=(support_b_651!.v_bounce > f64(0.0)),$logical8153?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items8154=this.v_list;for(let $i8155:i32=0;$i8155<$items8154.length;$i8155++){let support_b_663:Record2455|null=$items8154[$i8155];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array8157(((($nullish8158=support_b_663!.v_ramp,($nullish8158==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish8158))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get8159(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get8160(support_R_673,(f64(support_n_675) - f64(1.0))):$get8161(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get8162(support_R_673,(f64(support_n_675) - f64(3.0))):$get8163(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2398{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2410{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1346{v_ax:f64=NaN;v_ay:f64=NaN;v_sx:f64=NaN;v_sy:f64=NaN;v_rot:f64=NaN;v_flip:bool=false;has_v_flip:bool=false;}
class Record5139{}
class Record2455{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2420{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical7881:bool=false;
let $logical7890:f64=NaN;
let $logical7891:f64=NaN;
let $logical7910:bool=false;
let $nullish7918:f64=NaN;
let $nullish7919:f64=NaN;
let $logical7920:bool=false;
let $logical7921:bool=false;
let $logical7922:bool=false;
let $logical7923:bool=false;
let $logical7925:bool=false;
let $logical7927:bool=false;
let $logical7928:bool=false;
let $logical7933:bool=false;
let $logical7938:bool=false;
let $logical7942:bool=false;
let $logical7943:bool=false;
let $logical7944:bool=false;
let $logical7946:bool=false;
let $logical7950:bool=false;
let $logical7954:bool=false;
let $logical7963:bool=false;
let $logical7968:f64=NaN;
let $logical7970:bool=false;
let $logical7971:bool=false;
let $logical7977:bool=false;
let $logical7985:bool=false;
let $logical7989:bool=false;
let $logical7990:bool=false;
let $logical8000:bool=false;
let $logical8013:bool=false;
let $logical8015:bool=false;
let $logical8023:bool=false;
let $logical8028:bool=false;
let $logical8029:bool=false;
let $logical8034:bool=false;
let $logical8035:bool=false;
let $logical8036:bool=false;
let $logical8037:bool=false;
let $logical8044:bool=false;
let $logical8045:bool=false;
let $logical8072:bool=false;
let $logical8073:bool=false;
let $logical8075:bool=false;
let $logical8078:bool=false;
let $logical8079:bool=false;
let $logical8080:bool=false;
let $logical8082:bool=false;
let $logical8084:bool=false;
let $logical8086:bool=false;
let $logical8088:bool=false;
let $logical8095:bool=false;
let $logical8097:bool=false;
let $logical8099:f64=NaN;
let $logical8104:f64=NaN;
let $logical8106:bool=false;
let $logical8110:bool=false;
let $logical8112:bool=false;
let $logical8114:bool=false;
let $logical8116:bool=false;
let $logical8117:f64=NaN;
let $logical8118:f64=NaN;
let $logical8119:f64=NaN;
let $logical8125:bool=false;
let $logical8127:bool=false;
let $logical8129:bool=false;
let $logical8131:bool=false;
let $logical8132:f64=NaN;
let $logical8133:f64=NaN;
let $logical8134:f64=NaN;
let $logical8142:f64=NaN;
let $nullish8147:f64=NaN;
let $logical8151:bool=false;
let $logical8152:bool=false;
let $logical8153:bool=false;
let $nullish8156:Array<f64>=changetype<Array<f64>>(0);
let $nullish8158:Array<f64>=changetype<Array<f64>>(0);
let $nullish8165:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_Sp_1794:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1792:Array<f64>=changetype<Array<f64>>(0);
let scene_t_1790:f64=NaN;
let scene_p_1786:Writer=changetype<Writer>(0);
let scene_pts_1743:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let scene_hind_1741:bool=false;
let scene_s_1739:f64=NaN;
let scene_w_1736:f64=NaN;
let scene_Sp_1735:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1734:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical7881=(numbers_t_415 <= f64(numbers_t0_416)),$logical7881?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array7882((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object7883()):Array<Array<f64>|null>{const $bind7884:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind7884.v_jag)?0.22:$bind7884.v_jag);let shape_depth_485:f64=(isNaN($bind7884.v_depth)?5.0:$bind7884.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get7885(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind7887:Array<f64>|null=$get7886(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind7887![0];let shape_ay_498:f64=$bind7887![1];const $bind7889:Array<f64>|null=$get7888(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind7889![0];let shape_by_503:f64=$bind7889![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push7893(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical7890=shape_L_509,truth($logical7890)?$logical7890:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical7891=shape_L_509,truth($logical7891)?$logical7891:1.0)))))) * f64(shape_off_511))))],$get7892(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object7894()):Array<Array<Array<f64>|null>>{const $bind7895:Record514=$arg2;let shape_count_521:f64=(isNaN($bind7895.v_count)?3.0:$bind7895.v_count);let shape_len_523:f64=(isNaN($bind7895.v_len)?20.0:$bind7895.v_len);let shape_jag_525:f64=(isNaN($bind7895.v_jag)?0.3:$bind7895.v_jag);let shape_spread_527:f64=(isNaN($bind7895.v_spread)?0.9:$bind7895.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind7897:Array<f64>|null=$get7896(shape_path_519,shape_i_533);let shape_x_536:f64=$bind7897![0];let shape_y_538:f64=$bind7897![1];const $bind7899:Array<f64>|null=$get7898(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind7899![0];let shape_py_543:f64=$bind7899![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object7900(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from7905(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array7907((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get7908(support_R_707,(f64(support_n_709) - f64(2.0))):$get7909(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical7910=(support_r_739 <= f64(0.0)),$logical7910?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array7911((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get7912(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get7913(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get7914(support_R_750,(f64(support_n_752) - f64(3.0))):$get7915(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record3241=$object7916()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array7917((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish7918=support_opts_786.v_a,(isNaN($nullish7918)?1.0:$nullish7918));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish7919=support_opts_786.v_glint,(isNaN($nullish7919)?-(1.0):$nullish7919));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical7923=($logical7921=($logical7920=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical7920?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical7921?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical7923?true:(($logical7922=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical7922?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get7924(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical7925=(support_glint_805 >= f64(0.0)),$logical7925?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get7926(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical7928=($logical7927=(support_u_816 >= f64(0.0)),$logical7927?(support_u_816 <= f64(1.0)):false),$logical7928?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn842(shared_t_843:f64=NaN,shared_D_844:f64=NaN,shared_seed_845:f64=1.0):f64{return wrap((f64(shared_t_843) + f64((f64((f64(((f64(shared_seed_845) - f64(1.0)))) * f64(0.618))) * f64(shared_D_844)))),shared_D_844);
return NaN;}
function shared_fn968(shared_x_969:f64=NaN,shared_y_970:f64=NaN,shared_o_971:Record3721=changetype<Record3721>(0)):f64{let shared_nx_973:f64=(f64(((f64(shared_x_969) - f64(shared_cx_957)))) / f64(shared_rx_959));let shared_ny_975:f64=(f64(((f64(shared_y_970) - f64(shared_cy_958)))) / f64(shared_ry_960));
if(((f64((f64(shared_nx_973) * f64(shared_nx_973))) + f64((f64(shared_ny_975) * f64(shared_ny_975)))) > f64(1.0)))return 0.0;
(shared_o_971.v_a = shared_a_962);
return shared_c_961;
return NaN;}
function shared_fn998(shared_x_999:f64=NaN,shared_y_1000:f64=NaN,shared_o_1001:Record3721=changetype<Record3721>(0)):f64{let shared_nx_1003:f64=(f64(((f64(shared_x_999) - f64(shared_cx_987)))) / f64(shared_rx_989));let shared_ny_1005:f64=(f64(((f64(shared_y_1000) - f64(shared_cy_988)))) / f64(shared_ry_990));
if(((f64((f64(shared_nx_1003) * f64(shared_nx_1003))) + f64((f64(shared_ny_1005) * f64(shared_ny_1005)))) > f64(1.0)))return 0.0;
(shared_o_1001.v_a = shared_a_992);
return shared_c_991(shared_nx_1003,shared_ny_1005);
return NaN;}
function shared_fn1090(shared_px_1091:f64=NaN,shared_py_1092:f64=NaN,shared_o_1093:Record3721=changetype<Record3721>(0)):f64{let shared_d_1095:f64=(f64(hypot((f64(shared_px_1091) - f64(shared_x_1082)),(f64(shared_py_1092) - f64(shared_y_1084)))) / f64(shared_rr_1080));
(shared_o_1093.v_a = shared_a_1060);
return ((shared_d_1095 > f64(1.0))?0.0:shared_c_1059);
return NaN;}
function shared_fn1138(shared_px_1139:f64=NaN,shared_py_1140:f64=NaN,shared_o_1141:Record3721=changetype<Record3721>(0)):f64{let shared_d_1143:f64=(f64(hypot((f64(shared_px_1139) - f64(shared_x_1130)),(f64(shared_py_1140) - f64(shared_y_1132)))) / f64(shared_rr_1128));
(shared_o_1141.v_a = shared_a_1108);
return ((shared_d_1143 > f64(1.0))?0.0:shared_c_1107);
return NaN;}
function shared_fn1186(shared_px_1187:f64=NaN,shared_py_1188:f64=NaN,shared_o_1189:Record3721=changetype<Record3721>(0)):f64{let shared_d_1191:f64=(f64(hypot((f64(shared_px_1187) - f64(shared_x_1178)),(f64(shared_py_1188) - f64(shared_y_1180)))) / f64(shared_rr_1176));
(shared_o_1189.v_a = shared_a_1156);
return ((shared_d_1191 > f64(1.0))?0.0:shared_c_1155(shared_u_1174,shared_d_1191));
return NaN;}
function shared_fn1234(shared_px_1235:f64=NaN,shared_py_1236:f64=NaN,shared_o_1237:Record3721=changetype<Record3721>(0)):f64{let shared_d_1239:f64=(f64(hypot((f64(shared_px_1235) - f64(shared_x_1226)),(f64(shared_py_1236) - f64(shared_y_1228)))) / f64(shared_rr_1224));
(shared_o_1237.v_a = shared_a_1204);
return ((shared_d_1239 > f64(1.0))?0.0:shared_c_1203(shared_u_1222,shared_d_1239));
return NaN;}
function shared_fn1271(shared_x_1272:f64=NaN,shared_y_1273:f64=NaN,shared_o_1274:Record3721=changetype<Record3721>(0)):f64{let shared_inside_1276:bool=false;
{let shared_i_1278:f64=0.0;let shared_j_1280:f64=(f64(shared_n_1265) - f64(1.0));for(;(shared_i_1278 < f64(shared_n_1265));(shared_j_1280 = shared_i_1278++)){const $bind7930:Array<f64>|null=$get7929(shared_pts_1248,shared_i_1278);let shared_xi_1283:f64=$bind7930![0];let shared_yi_1285:f64=$bind7930![1];const $bind7932:Array<f64>|null=$get7931(shared_pts_1248,shared_j_1280);let shared_xj_1288:f64=$bind7932![0];let shared_yj_1290:f64=$bind7932![1];
if(($logical7933=((shared_yi_1285 > f64(shared_y_1273)) != (shared_yj_1290 > f64(shared_y_1273))),$logical7933?(shared_x_1272 < f64((f64((f64(((f64(((f64(shared_xj_1288) - f64(shared_xi_1283)))) * f64(((f64(shared_y_1273) - f64(shared_yi_1285))))))) / f64(((f64(shared_yj_1290) - f64(shared_yi_1285)))))) + f64(shared_xi_1283)))):false))(shared_inside_1276 = !(shared_inside_1276));}}
(shared_o_1274.v_a = shared_a_1250);
return (shared_inside_1276?(shared_c_1249):0.0);
return NaN;}
function shared_fn1322(shared_x_1323:f64=NaN,shared_y_1324:f64=NaN,shared_o_1325:Record3721=changetype<Record3721>(0)):f64{let shared_inside_1327:bool=false;
{let shared_i_1329:f64=0.0;let shared_j_1331:f64=(f64(shared_n_1316) - f64(1.0));for(;(shared_i_1329 < f64(shared_n_1316));(shared_j_1331 = shared_i_1329++)){const $bind7935:Array<f64>|null=$get7934(shared_pts_1299,shared_i_1329);let shared_xi_1334:f64=$bind7935![0];let shared_yi_1336:f64=$bind7935![1];const $bind7937:Array<f64>|null=$get7936(shared_pts_1299,shared_j_1331);let shared_xj_1339:f64=$bind7937![0];let shared_yj_1341:f64=$bind7937![1];
if(($logical7938=((shared_yi_1336 > f64(shared_y_1324)) != (shared_yj_1341 > f64(shared_y_1324))),$logical7938?(shared_x_1323 < f64((f64((f64(((f64(((f64(shared_xj_1339) - f64(shared_xi_1334)))) * f64(((f64(shared_y_1324) - f64(shared_yi_1336))))))) / f64(((f64(shared_yj_1341) - f64(shared_yi_1336)))))) + f64(shared_xi_1334)))):false))(shared_inside_1327 = !(shared_inside_1327));}}
(shared_o_1325.v_a = shared_a_1301);
return (shared_inside_1327?(shared_c_1300(shared_x_1323,shared_y_1324)):0.0);
return NaN;}
function shared_fn1379(shared_ch_1380:string=""):f64{return (isNaN($get7940(shared_pal_1353,shared_ch_1380))?0.0:hex($get7941(shared_pal_1353,shared_ch_1380)));
return NaN;}
function shared_fn1399(shared_x_1400:f64=NaN,shared_y_1401:f64=NaN,$arg2:Record3721=changetype<Record3721>(0)):f64{let shared_dx_1403:f64=(f64(shared_x_1400) - f64(shared_X_1354));let shared_dy_1405:f64=(f64(shared_y_1401) - f64(shared_Y_1355));let shared_u_1407:f64=(f64(((f64((f64(shared_dx_1403) * f64(shared_cs_1390))) + f64((f64(shared_dy_1405) * f64(shared_sn_1392)))))) / f64(shared_sx_1361));let shared_v_1409:f64=(f64(((f64((f64(-(shared_dx_1403)) * f64(shared_sn_1392))) + f64((f64(shared_dy_1405) * f64(shared_cs_1390)))))) / f64(shared_sy_1363));
let shared_q_1411:f64=Math.floor((f64(shared_ax_1357) + f64(shared_u_1407)));let shared_r_1413:f64=Math.floor((f64(shared_ay_1359) + f64(shared_v_1409)));
if(($logical7944=($logical7943=($logical7942=(shared_q_1411 < f64(0.0)),$logical7942?true:(shared_r_1413 < f64(0.0))),$logical7943?true:(shared_q_1411 >= f64(shared_W_1371))),$logical7944?true:(shared_r_1413 >= f64(shared_H_1369))))return 0.0;
if(shared_flip_1367)(shared_q_1411 = (f64((f64(shared_W_1371) - f64(1.0))) - f64(shared_q_1411)));
let shared_ch_1415:string=$get7945(shared_rows_1352,shared_r_1413)[i32(shared_q_1411)];
return (($logical7946=(shared_ch_1415 == "."),$logical7946?true:(shared_ch_1415 == " "))?0.0:shared_col_1375(shared_ch_1415));
return NaN;}
function scene_flapping_1568(scene_t_1595:f64=NaN):bool{{const $items7947=scene_BURSTS_1590;for(let $i7948:i32=0;$i7948<$items7947.length;$i7948++){const $bind7949:Array<f64>=$items7947[$i7948];let scene_a_1598:f64=$bind7949[0];let scene_b_1600:f64=$bind7949[1];if(($logical7950=(scene_t_1595 >= f64(scene_a_1598)),$logical7950?(scene_t_1595 < f64(scene_b_1600)):false))return true;}}
return false;
return false;}
function scene_fold_1570(scene_t_1605:f64=NaN):f64{(scene_t_1605 = wrap(scene_t_1605,scene_D_1582));
{const $items7951=scene_BURSTS_1590;for(let $i7952:i32=0;$i7952<$items7951.length;$i7952++){const $bind7953:Array<f64>=$items7951[$i7952];let scene_a_1608:f64=$bind7953[0];let scene_b_1610:f64=$bind7953[1];if(($logical7954=(scene_t_1605 >= f64(scene_a_1608)),$logical7954?(scene_t_1605 < f64(scene_b_1610)):false)){let scene_n_1612:f64=round((f64(((f64(scene_b_1610) - f64(scene_a_1608)))) * f64(6.3)));let scene_ph_1614:f64=(f64(((f64(((f64(scene_t_1605) - f64(scene_a_1608)))) / f64(((f64(scene_b_1610) - f64(scene_a_1608))))))) * f64(scene_n_1612));
return (f64(0.14) + f64((f64(0.86) * f64(((f64(0.5) + f64((f64(0.5) * f64(cos((f64(scene_ph_1614) * f64(TAU))))))))))));}}}
return 1.0;
return NaN;}
function scene_at_1572(scene_t_1619:f64=NaN):Record6365{(scene_t_1619 = wrap(scene_t_1619,scene_D_1582));
let scene_a_1621:f64=(f64(((f64(scene_t_1619) / f64(scene_D_1582)))) * f64(TAU));
let scene_lift_1623:f64=0.0;
{const $items7955=scene_BURSTS_1590;for(let $i7956:i32=0;$i7956<$items7955.length;$i7956++){const $bind7957:Array<f64>=$items7955[$i7956];let scene_s_1626:f64=$bind7957[0];let scene_e_1628:f64=$bind7957[1];(scene_lift_1623 += (f64(-(3.0)) * f64(sin((f64(Math.PI) * f64(clamp((f64(((f64(scene_t_1619) - f64(scene_s_1626)))) / f64(((f64(scene_e_1628) - f64(scene_s_1626))))))))))));}}
return $object7958((f64((f64(30.0) * f64(sin(scene_a_1621)))) + f64((f64(6.0) * f64(sin((f64(3.0) * f64(scene_a_1621))))))),(f64((f64(12.0) * f64(sin((f64((f64(2.0) * f64(scene_a_1621))) + f64(0.4)))))) + f64(scene_lift_1623)),cos(scene_a_1621));
return changetype<Record6365>(0);}
function scene_fn1636(scene_pts_1637:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),scene_x_1638:f64=NaN,scene_y_1639:f64=NaN):bool{let scene_inside_1641:bool=false;
{let scene_i_1643:f64=0.0;let scene_j_1645:f64=(f64(scene_pts_1637.length) - f64(1.0));for(;(scene_i_1643 < f64(scene_pts_1637.length));(scene_j_1645 = scene_i_1643++)){const $bind7960:Array<f64>|null=$get7959(scene_pts_1637,scene_i_1643);let scene_xi_1648:f64=$bind7960![0];let scene_yi_1650:f64=$bind7960![1];const $bind7962:Array<f64>|null=$get7961(scene_pts_1637,scene_j_1645);let scene_xj_1653:f64=$bind7962![0];let scene_yj_1655:f64=$bind7962![1];
if(($logical7963=((scene_yi_1650 > f64(scene_y_1639)) != (scene_yj_1655 > f64(scene_y_1639))),$logical7963?(scene_x_1638 < f64((f64((f64(((f64(((f64(scene_xj_1653) - f64(scene_xi_1648)))) * f64(((f64(scene_y_1639) - f64(scene_yi_1650))))))) / f64(((f64(scene_yj_1655) - f64(scene_yi_1650)))))) + f64(scene_xi_1648)))):false))(scene_inside_1641 = !(scene_inside_1641));}}
return scene_inside_1641;
return false;}
function scene_edgeDist_1574(scene_pts_1662:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),scene_x_1663:f64=NaN,scene_y_1664:f64=NaN):f64{let scene_m_1666:f64=Infinity;
{let scene_i_1668:f64=0.0;let scene_j_1670:f64=(f64(scene_pts_1662.length) - f64(1.0));for(;(scene_i_1668 < f64(scene_pts_1662.length));(scene_j_1670 = scene_i_1668++)){const $bind7965:Array<f64>|null=$get7964(scene_pts_1662,scene_j_1670);let scene_ax_1673:f64=$bind7965![0];let scene_ay_1675:f64=$bind7965![1];const $bind7967:Array<f64>|null=$get7966(scene_pts_1662,scene_i_1668);let scene_bx_1678:f64=$bind7967![0];let scene_by_1680:f64=$bind7967![1];let scene_dx_1682:f64=(f64(scene_bx_1678) - f64(scene_ax_1673));let scene_dy_1684:f64=(f64(scene_by_1680) - f64(scene_ay_1675));let scene_L2_1686:f64=($logical7968=(f64((f64(scene_dx_1682) * f64(scene_dx_1682))) + f64((f64(scene_dy_1684) * f64(scene_dy_1684)))),truth($logical7968)?$logical7968:1.0);
let scene_u_1688:f64=clamp((f64(((f64((f64(((f64(scene_x_1663) - f64(scene_ax_1673)))) * f64(scene_dx_1682))) + f64((f64(((f64(scene_y_1664) - f64(scene_ay_1675)))) * f64(scene_dy_1684)))))) / f64(scene_L2_1686)));let scene_px_1690:f64=(f64((f64(scene_ax_1673) + f64((f64(scene_dx_1682) * f64(scene_u_1688))))) - f64(scene_x_1663));let scene_py_1692:f64=(f64((f64(scene_ay_1675) + f64((f64(scene_dy_1684) * f64(scene_u_1688))))) - f64(scene_y_1664));
(scene_m_1666 = Math.min(scene_m_1666,hypot(scene_px_1690,scene_py_1692)));}}
return scene_m_1666;
return NaN;}
function scene_wingColor_1576(scene_C_1703:Array<f64>=changetype<Array<f64>>(0),scene_Sp_1704:Array<f64>=changetype<Array<f64>>(0),scene_hind_1705:bool=false,scene_u_1706:f64=NaN,scene_v_1707:f64=NaN):f64{let scene_pts_1709:Array<Array<f64>|null>=(scene_hind_1705?scene_HIND_1588:scene_FORE_1586);let scene_e_1711:f64=scene_edgeDist_1574(scene_pts_1709,scene_u_1706,scene_v_1707);let scene_r_1713:f64=hypot(scene_u_1706,scene_v_1707);let scene_ang_1715:f64=atan2(scene_v_1707,scene_u_1706);
if((scene_e_1711 < f64(1.0)))return $get7969(scene_C_1703,0.0);
if(!(scene_hind_1705)){if(($logical7971=((f64(scene_u_1706) + f64((f64(scene_v_1707) * f64(-(0.45))))) > f64(14.2)),$logical7971?true:(($logical7970=(scene_r_1713 > f64(12.5)),$logical7970?(scene_v_1707 < f64(-(4.0))):false)))){{const $items7972=scene_FSPOTS_1694;for(let $i7973:i32=0;$i7973<$items7972.length;$i7973++){const $bind7974:Array<f64>=$items7972[$i7973];let scene_sx_1718:f64=$bind7974[0];let scene_sy_1720:f64=$bind7974[1];if((hypot((f64(scene_u_1706) - f64(scene_sx_1718)),(f64(scene_v_1707) - f64(scene_sy_1720))) < f64(0.9)))return $get7975(scene_C_1703,6.0);}}
return $get7976(scene_C_1703,0.0);}}else {if(($logical7977=(scene_e_1711 < f64(2.0)),$logical7977?(scene_r_1713 > f64(8.0)):false))return ((sin((f64(scene_ang_1715) * f64(10.0))) > f64(0.5))?$get7978(scene_C_1703,5.0):$get7979(scene_C_1703,1.0));
let scene_d_1722:f64=hypot((f64(scene_u_1706) - f64(7.6)),(f64(scene_v_1707) - f64(9.4)));
if((scene_d_1722 < f64(0.7)))return $get7980(scene_C_1703,6.0);
if((scene_d_1722 < f64(1.4)))return $get7981(scene_C_1703,0.0);
if((scene_d_1722 < f64(2.2)))return $get7982(scene_Sp_1704,2.0);}
{const $items7983=(scene_hind_1705?[0.5,1.0,1.45]:[-(1.2),-(0.75),-(0.3)]);for(let $i7984:i32=0;$i7984<$items7983.length;$i7984++){let scene_va_1724:f64=$items7983[$i7984];if(($logical7985=((f64(Math.abs((f64(scene_ang_1715) - f64(scene_va_1724)))) * f64(scene_r_1713)) < f64(0.45)),$logical7985?(scene_r_1713 > f64(3.5)):false))return $get7986(scene_C_1703,1.0);}}
if((scene_r_1713 < f64(3.0)))return $get7987(scene_C_1703,2.0);
if((scene_r_1713 < f64(6.0)))return $get7988(scene_C_1703,3.0);
if(($logical7990=($logical7989=!(scene_hind_1705),$logical7989?(scene_e_1711 < f64(2.4)):false),$logical7990?(scene_v_1707 < f64(-(3.0))):false))return $get7991(scene_C_1703,5.0);
return $get7992(scene_C_1703,4.0);
return NaN;}
function scene_butterfly_1578(scene_g_1733:Record1725=changetype<Record1725>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:f64=NaN,scene_t_1737:f64=NaN):void{scene_C_1734=$arg1;scene_Sp_1735=$arg2;scene_w_1736=$arg3;scene_g_1733.clear();
{const $items7993=[-(1.0),1.0];for(let $i7994:i32=0;$i7994<$items7993.length;$i7994++){scene_s_1739=$items7993[$i7994];{const $items7995=[true,false];for(let $i7996:i32=0;$i7996<$items7995.length;$i7996++){scene_hind_1741=$items7995[$i7996];{scene_pts_1743=(scene_hind_1741?scene_HIND_1588:scene_FORE_1586);
scene_g_1733.shade(-(20.0),-(15.0),20.0,16.0,scene_fn1748);}}}}}
scene_g_1733.ellipse_F(0.0,0.5,1.6,2.6,scene_fn1761);
{let scene_y_1765:f64=3.0;for(;(scene_y_1765 < f64(10.0));scene_y_1765++)(scene_g_1733.set(-(1.0),scene_y_1765,((scene_y_1765 < f64(6.0))?$get7997(scene_C_1734,2.0):$get7998(scene_C_1734,1.0))) , ($logical8000=(scene_y_1765 < f64(8.0)),$logical8000?scene_g_1733.set(0.0,scene_y_1765,$get7999(scene_C_1734,1.0)):noop()));}
scene_g_1733.set(-(1.0),-(3.0),$get8001(scene_C_1734,3.0));
scene_g_1733.set(0.0,-(3.0),$get8002(scene_C_1734,2.0));
scene_g_1733.set(-(1.0),-(4.0),$get8003(scene_C_1734,2.0));
scene_g_1733.set(0.0,-(4.0),$get8004(scene_C_1734,1.0));
{const $items8005=[-(1.0),1.0];for(let $i8006:i32=0;$i8006<$items8005.length;$i8006++){let scene_s_1767:f64=$items8005[$i8006];{let scene_tip_1769:Array<f64>=[(f64((f64(scene_s_1767) * f64(4.0))) - f64((((scene_s_1767 > f64(0.0))?0.0:1.0)))),-(9.5)];
scene_g_1733.line_N(((scene_s_1767 > f64(0.0))?0.0:-(1.0)),-(5.0),$get8007(scene_tip_1769,0.0),$get8008(scene_tip_1769,1.0),$get8009(scene_C_1734,2.0));
scene_g_1733.set($get8010(scene_tip_1769,0.0),$get8011(scene_tip_1769,1.0),$get8012(scene_C_1734,6.0));}}}
scene_g_1733.outline_F(scene_fn1776);}
function scene_fn1748(scene_x_1749:f64=NaN,scene_y_1750:f64=NaN,$arg2:Record3721=changetype<Record3721>(0)):f64{if((Math.sign((f64(scene_x_1749) + f64(0.001))) != scene_s_1739))return 0.0;
let scene_u_1752:f64=(f64(((f64(Math.abs(scene_x_1749)) - f64(1.0)))) / f64(scene_w_1736));let scene_v_1754:f64=scene_y_1750;
if(($logical8013=(scene_u_1752 < f64(0.0)),$logical8013?true:!(scene_inPoly_1630(scene_pts_1743,scene_u_1752,scene_v_1754))))return 0.0;
let scene_c_1756:f64=scene_wingColor_1576(scene_C_1734,scene_Sp_1735,scene_hind_1741,scene_u_1752,scene_v_1754);
if(($logical8015=(scene_w_1736 < f64(0.5)),$logical8015?(scene_c_1756 != $get8014(scene_C_1734,0.0)):false))(scene_c_1756 = mix(scene_c_1756,$get8016(scene_C_1734,1.0),(f64(((f64(0.5) - f64(scene_w_1736)))) * f64(1.6))));
return scene_c_1756;
return NaN;}
function scene_fn1761(scene_nx_1762:f64=NaN,scene_ny_1763:f64=NaN):f64{return ((((f64(scene_nx_1762) + f64(scene_ny_1763)) < f64(-(0.4)))?$get8017(scene_C_1734,3.0):$get8018(scene_C_1734,1.0)));
return NaN;}
function scene_fn1776(scene_x_1777:f64=NaN,scene_y_1778:f64=NaN,scene_nx_1779:f64=NaN,scene_ny_1780:f64=NaN):f64{return $get8019(scene_C_1734,0.0);
return NaN;}
function scene_draw_1580($arg0:Writer=changetype<Writer>(0),scene_time_1787:f64=NaN,scene_o_1788:Record1831=changetype<Record1831>(0)):void{scene_p_1786=$arg0;scene_t_1790=shared_shift_836(scene_time_1787,scene_D_1582,scene_o_1788.v_seed);scene_C_1792=fit(scene_o_1788.v_palette,7.0);scene_Sp_1794=fit(scene_o_1788.v_spots,4.0);let scene_S_1796:Record6365=scene_at_1572(scene_t_1790);let scene_w_1798:f64=scene_fold_1570(scene_t_1790);
$cycle8020(scene_t_1790,scene_D_1582,56.0,(f64((f64(scene_o_1788.v_seed) * f64(7.0))) + f64(1.0)),scene_fn1802,scene_fn1810);
let scene_g_1830:Record1725=scene_GRID_1584;
scene_butterfly_1578(scene_g_1830,scene_C_1792,scene_Sp_1794,scene_w_1798,scene_t_1790);
scene_g_1830.draw(scene_p_1786,1.0,scene_S_1796.v_x,scene_S_1796.v_y);
scene_p_1786.glow(scene_S_1796.v_x,scene_S_1796.v_y,38.0,$get8021(scene_C_1792,4.0),(f64(0.16) + f64((f64(0.14) * f64(scene_w_1798)))));
scene_p_1786.glow(scene_S_1796.v_x,scene_S_1796.v_y,12.0,$get8022(scene_C_1792,5.0),(f64(0.12) + f64((f64(0.1) * f64(scene_w_1798)))));}
function scene_fn1802(scene_r_1803:Rng=changetype<Rng>(0)):f64{return scene_r_1803.range(1.0,1.8);
return NaN;}
function scene_fn1810(scene_age_1811:f64=NaN,scene_L_1812:f64=NaN,scene_r_1813:Rng=changetype<Rng>(0),scene_i_1814:f64=NaN):void{let scene_born_1816:f64=wrap((f64(scene_t_1790) - f64(scene_age_1811)),scene_D_1582);let scene_B_1818:Record6365=scene_at_1572(scene_born_1816);let scene_k_1820:f64=(f64(scene_age_1811) / f64(scene_L_1812));
if(($logical8023=!(scene_flapping_1568(scene_born_1816)),$logical8023?scene_r_1813.chance(0.45):false))return;
let scene_x_1822:f64=(f64((f64(scene_B_1818.v_x) + f64(scene_r_1813.range(-(9.0),9.0)))) + f64((f64(sin((f64((f64(scene_age_1811) * f64(3.0))) + f64(scene_i_1814)))) * f64(1.5))));let scene_y_1824:f64=(f64((f64((f64(scene_B_1818.v_y) + f64(scene_r_1813.range(-(4.0),8.0)))) + f64((f64(7.0) * f64(scene_age_1811))))) + f64((f64((f64(3.0) * f64(scene_age_1811))) * f64(scene_age_1811))));
let scene_tw_1826:f64=(f64(0.5) + f64((f64(0.5) * f64(sin((f64((f64(scene_age_1811) * f64(11.0))) + f64((f64(scene_i_1814) * f64(2.1)))))))));let scene_a_1828:f64=(f64(Math.min(1.0,(f64(scene_k_1820) * f64(8.0)))) * f64(((f64(1.0) - f64(scene_k_1820)))));
scene_p_1786.dot(scene_x_1822,scene_y_1824,((scene_tw_1826 > f64(0.7))?$get8024(scene_C_1792,6.0):(scene_r_1813.chance(0.3)?$get8025(scene_Sp_1794,2.0):$get8026(scene_C_1792,5.0))),(f64(scene_a_1828) * f64(1.2)));
scene_p_1786.glow(scene_x_1822,scene_y_1824,6.0,$get8027(scene_C_1792,4.0),(f64((f64(0.5) * f64(scene_a_1828))) * f64(scene_tw_1826)));
if(($logical8029=($logical8028=((f64(scene_i_1814) % f64(9.0)) == 0.0),$logical8028?(scene_tw_1826 > f64(0.85)):false),$logical8029?(scene_k_1820 < f64(0.5)):false))sparkle(scene_p_1786,scene_x_1822,scene_y_1824,2.0,$get8030(scene_C_1792,6.0),$get8031(scene_C_1792,5.0),(f64(0.3) * f64(scene_a_1828)));}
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
let support_PF_615:Record2398=$object8032(1.0,2.0,4.0);
let support_B_617:Record2410=$object8033(0.0,1.0,2.0);
let shared_shift_836:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn842;
let scene_D_1582:f64=3.2;let scene_GRID_1584:Record1725=new Record1725(-(22.0),-(20.0),44.0,40.0);
let scene_FORE_1586:Array<Array<f64>|null>=[[0.0,-(1.0)],[3.0,-(6.0)],[8.0,-(11.0)],[13.0,-(12.5)],[16.5,-(10.5)],[16.5,-(6.0)],[13.0,-(1.5)],[7.0,1.0],[2.0,1.5]];
let scene_HIND_1588:Array<Array<f64>|null>=[[0.0,1.0],[6.0,1.5],[11.0,4.0],[12.5,8.5],[10.5,12.5],[6.5,13.5],[3.0,11.0],[0.5,6.0]];
let scene_BURSTS_1590:Array<Array<f64>>=[[0.0,0.95],[1.5,2.55]];
let scene_inPoly_1630:((a0:Array<Array<f64>|null>,a1:f64,a2:f64)=>bool)=scene_fn1636;
let scene_FSPOTS_1694:Array<Array<f64>>=[[13.2,-(10.2)],[15.2,-(8.4)],[14.6,-(5.6)],[11.6,-(11.4)]];
function $array7882(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object7883():Record473{const r=new Record473();return r;}
function $get7885(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7886(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7888(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7892(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push7893(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object7894():Record514{const r=new Record514();return r;}
function $get7896(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7898(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object7900(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object7903(a0:f64):Record2321{const r=new Record2321();r.v_length=a0;return r;}
function $from7905(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array7907(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7908(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7909(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7911(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7912(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7913(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7914(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7915(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7916():Record3241{const r=new Record3241();return r;}
function $array7917(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7924(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7926(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7929(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7931(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7934(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7936(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7939(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7940(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7941(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7945(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object7958(a0:f64,a1:f64,a2:f64):Record6365{const r=new Record6365();r.v_x=a0;r.v_y=a1;r.v_vx=a2;return r;}
function $get7959(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7961(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7964(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7966(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7969(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7975(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7976(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7978(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7979(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7980(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7981(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7982(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7986(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7987(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7988(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7991(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7992(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7997(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7998(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7999(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8001(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8002(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8003(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8004(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8007(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8008(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8009(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8010(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8011(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8012(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8014(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8016(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8017(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8018(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8019(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle8020(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get8021(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8022(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8024(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8025(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8026(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8027(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8030(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8031(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8032(a0:f64,a1:f64,a2:f64):Record2398{const r=new Record2398();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object8033(a0:f64,a1:f64,a2:f64):Record2410{const r=new Record2410();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $store8038(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8039(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8040(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8041(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8042(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8043(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get8046(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8048(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8050(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8052(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8054(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8056(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8058(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8060(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8068():Record1346{const r=new Record1346();return r;}
function $get8070(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object8071():Record5139{const r=new Record5139();return r;}
function $get8074(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get8077(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8081(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8083(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8085(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8087(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8089(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8091(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8092(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8096(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8098(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8100(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8102(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8103(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8105(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8107(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8108(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8109(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8111(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8113(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8115(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8120(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8121(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8122(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8123(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8124(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8126(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8128(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8130(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8135(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8136(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8137(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8138(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8139(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8140(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8141(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8143(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get8144(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8145(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8146(a0:f64,a1:f64):Record3721{const r=new Record3721();r.v_a=a0;r.v_t=a1;return r;}
function $object8148(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2455|null,a12:f64,a13:f64):Record2455|null{const r=new Record2455();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get8150(a:Array<Record2455|null>,i:f64):Record2455|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2455>(0);}
function $array8157(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8159(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8160(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8161(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8162(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8163(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8164():Record2420{const r=new Record2420();return r;}

export function drawNative(time:f64):void{const o=new Record1831();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_spots=[f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26])))];o.v_seed=PARAM[1];scene_draw_1580(canvas,time%3.2,o);}
