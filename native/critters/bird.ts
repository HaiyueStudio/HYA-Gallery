// Native port of critters/bird; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2273{v_length:f64=NaN;}
class Record3193{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3673{v_a:f64=NaN;v_t:f64=NaN;}
class Record1640{v_pts:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_down:bool=false;has_v_down:bool=false;v_u:f64=NaN;}
class Record1655{v_x0:f64=NaN;v_y0:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_c:Uint32Array=changetype<Uint32Array>(0);v_a:Float32Array=changetype<Float32Array>(0);v_tag:Uint8Array=changetype<Uint8Array>(0);v_o:Record3673=changetype<Record3673>(0);v_d:Uint8Array|null=changetype<Uint8Array>(0);constructor(shared_x0_856:f64=NaN,shared_y0_857:f64=NaN,shared_w_858:f64=NaN,shared_h_859:f64=NaN){(this.v_x0 = Math.floor(shared_x0_856));
(this.v_y0 = Math.floor(shared_y0_857));
(this.v_w = shared_w_858);
(this.v_h = shared_h_859);
(this.v_c = new Uint32Array(i32((f64(shared_w_858) * f64(shared_h_859)))));
(this.v_a = new Float32Array(i32((f64(shared_w_858) * f64(shared_h_859)))));
(this.v_tag = new Uint8Array(i32((f64(shared_w_858) * f64(shared_h_859)))));
(this.v_o = $object8328(1.0,0.0));}
idx(shared_x_867:f64=NaN,shared_y_868:f64=NaN):f64{let shared_ix_870:f64=(f64(Math.floor(shared_x_867)) - f64(this.v_x0));let shared_iy_872:f64=(f64(Math.floor(shared_y_868)) - f64(this.v_y0));
return (($logical8218=($logical8217=($logical8216=(shared_ix_870 < f64(0.0)),$logical8216?true:(shared_iy_872 < f64(0.0))),$logical8217?true:(shared_ix_870 >= f64(this.v_w))),$logical8218?true:(shared_iy_872 >= f64(this.v_h)))?-(1.0):(f64((f64(shared_iy_872) * f64(this.v_w))) + f64(shared_ix_870)));
return NaN;}
set(shared_x_883:f64=NaN,shared_y_884:f64=NaN,shared_c_885:f64=NaN,shared_a_886:f64=1.0,shared_tag_887:f64=0.0):void{let shared_i_889:f64=this.idx(shared_x_883,shared_y_884);
if(truth(($logical8219=(shared_i_889 >= f64(0.0)),$logical8219?shared_c_885:0.0)))((($store8220(this.v_c,shared_i_889,shared_c_885)) , ($store8221(this.v_a,shared_i_889,shared_a_886))) , ($store8222(this.v_tag,shared_i_889,shared_tag_887)));}
get(shared_x_897:f64=NaN,shared_y_898:f64=NaN):f64{let shared_i_900:f64=this.idx(shared_x_897,shared_y_898);
return ((shared_i_900 < f64(0.0))?0.0:$get8223(this.v_c,shared_i_900));
return NaN;}
tagAt(shared_x_908:f64=NaN,shared_y_909:f64=NaN):f64{let shared_i_911:f64=this.idx(shared_x_908,shared_y_909);
return ((shared_i_911 < f64(0.0))?0.0:$get8224(this.v_tag,shared_i_911));
return NaN;}
erase(shared_x_919:f64=NaN,shared_y_920:f64=NaN):void{let shared_i_922:f64=this.idx(shared_x_919,shared_y_920);
if((shared_i_922 >= f64(0.0)))$store8225(this.v_c,shared_i_922,0.0);}
shade(shared_x0_933:f64=NaN,shared_y0_934:f64=NaN,shared_x1_935:f64=NaN,shared_y1_936:f64=NaN,shared_fn_937:((a0:f64,a1:f64,a2:Record3673)=>f64)=changetype<((a0:f64,a1:f64,a2:Record3673)=>f64)>(0)):void{let shared_o_939:Record3673=this.v_o;
{let shared_y_941:f64=Math.floor(shared_y0_934);for(;(shared_y_941 <= f64(Math.floor(shared_y1_936)));shared_y_941++){let shared_x_943:f64=Math.floor(shared_x0_933);for(;(shared_x_943 <= f64(Math.floor(shared_x1_935)));shared_x_943++){(shared_o_939.v_a = 1.0);
(shared_o_939.v_t = 0.0);
let shared_c_945:f64=shared_fn_937((f64(shared_x_943) + f64(0.5)),(f64(shared_y_941) + f64(0.5)),shared_o_939);
if(truth(shared_c_945))this.set(shared_x_943,shared_y_941,shared_c_945,shared_o_939.v_a,shared_o_939.v_t);}}}}
ellipse_N($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=1.0):void{shared_cx_957=$arg0;shared_cy_958=$arg1;shared_rx_959=$arg2;shared_ry_960=$arg3;shared_c_961=$arg4;shared_a_962=$arg5;if(($logical8226=(shared_rx_959 <= f64(0.0)),$logical8226?true:(shared_ry_960 <= f64(0.0))))return;
this.shade((f64(shared_cx_957) - f64(shared_rx_959)),(f64(shared_cy_958) - f64(shared_ry_960)),(f64(shared_cx_957) + f64(shared_rx_959)),(f64(shared_cy_958) + f64(shared_ry_960)),shared_fn968);}
ellipse_F($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg5:f64=1.0):void{shared_cx_987=$arg0;shared_cy_988=$arg1;shared_rx_989=$arg2;shared_ry_990=$arg3;shared_c_991=$arg4;shared_a_992=$arg5;if(($logical8227=(shared_rx_989 <= f64(0.0)),$logical8227?true:(shared_ry_990 <= f64(0.0))))return;
this.shade((f64(shared_cx_987) - f64(shared_rx_989)),(f64(shared_cy_988) - f64(shared_ry_990)),(f64(shared_cx_987) + f64(shared_rx_989)),(f64(shared_cy_988) + f64(shared_ry_990)),shared_fn998);}
line_N(shared_x0_1017:f64=NaN,shared_y0_1018:f64=NaN,shared_x1_1019:f64=NaN,shared_y1_1020:f64=NaN,shared_c_1021:f64=NaN,shared_a_1022:f64=1.0):void{let shared_n_1024:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1019) - f64(shared_x0_1017))),Math.abs((f64(shared_y1_1020) - f64(shared_y0_1018))))));
{let shared_i_1026:f64=0.0;for(;(shared_i_1026 <= f64(shared_n_1024));shared_i_1026++)this.set((f64(shared_x0_1017) + f64((f64(((f64(((f64(shared_x1_1019) - f64(shared_x0_1017)))) * f64(shared_i_1026)))) / f64(shared_n_1024)))),(f64(shared_y0_1018) + f64((f64(((f64(((f64(shared_y1_1020) - f64(shared_y0_1018)))) * f64(shared_i_1026)))) / f64(shared_n_1024)))),shared_c_1021,shared_a_1022);}}
line_F(shared_x0_1038:f64=NaN,shared_y0_1039:f64=NaN,shared_x1_1040:f64=NaN,shared_y1_1041:f64=NaN,shared_c_1042:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_1043:f64=1.0):void{let shared_n_1045:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1040) - f64(shared_x0_1038))),Math.abs((f64(shared_y1_1041) - f64(shared_y0_1039))))));
{let shared_i_1047:f64=0.0;for(;(shared_i_1047 <= f64(shared_n_1045));shared_i_1047++)this.set((f64(shared_x0_1038) + f64((f64(((f64(((f64(shared_x1_1040) - f64(shared_x0_1038)))) * f64(shared_i_1047)))) / f64(shared_n_1045)))),(f64(shared_y0_1039) + f64((f64(((f64(((f64(shared_y1_1041) - f64(shared_y0_1039)))) * f64(shared_i_1047)))) / f64(shared_n_1045)))),shared_c_1042((f64(shared_i_1047) / f64(shared_n_1045))),shared_a_1043);}}
tube_NN(shared_pts_1057:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1058:f64=NaN,$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1059=$arg2;shared_a_1060=$arg3;{let shared_k_1062:f64=1.0;for(;(shared_k_1062 < f64(shared_pts_1057.length));shared_k_1062++){const $bind8229:Array<f64>|null=$get8228(shared_pts_1057,(f64(shared_k_1062) - f64(1.0)));let shared_ax_1065:f64=$bind8229![0];let shared_ay_1067:f64=$bind8229![1];const $bind8231:Array<f64>|null=$get8230(shared_pts_1057,shared_k_1062);let shared_bx_1070:f64=$bind8231![0];let shared_by_1072:f64=$bind8231![1];let shared_L_1074:f64=Math.max(1.0,hypot((f64(shared_bx_1070) - f64(shared_ax_1065)),(f64(shared_by_1072) - f64(shared_ay_1067))));
{let shared_s_1076:f64=0.0;for(;(shared_s_1076 <= f64(shared_L_1074));(shared_s_1076 += 0.5)){let shared_u_1078:f64=(f64(((f64((f64(shared_k_1062) - f64(1.0))) + f64((f64(shared_s_1076) / f64(shared_L_1074)))))) / f64(((f64(shared_pts_1057.length) - f64(1.0)))));shared_rr_1080=shared_r_1058;
shared_x_1082=(f64(shared_ax_1065) + f64((f64(((f64(((f64(shared_bx_1070) - f64(shared_ax_1065)))) * f64(shared_s_1076)))) / f64(shared_L_1074))));shared_y_1084=(f64(shared_ay_1067) + f64((f64(((f64(((f64(shared_by_1072) - f64(shared_ay_1067)))) * f64(shared_s_1076)))) / f64(shared_L_1074))));
if((shared_rr_1080 < f64(0.75))){this.set(shared_x_1082,shared_y_1084,shared_c_1059,shared_a_1060);
continue;}
this.shade((f64(shared_x_1082) - f64(shared_rr_1080)),(f64(shared_y_1084) - f64(shared_rr_1080)),(f64(shared_x_1082) + f64(shared_rr_1080)),(f64(shared_y_1084) + f64(shared_rr_1080)),shared_fn1090);}}}}}
tube_FN(shared_pts_1105:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1106:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1107=$arg2;shared_a_1108=$arg3;{let shared_k_1110:f64=1.0;for(;(shared_k_1110 < f64(shared_pts_1105.length));shared_k_1110++){const $bind8233:Array<f64>|null=$get8232(shared_pts_1105,(f64(shared_k_1110) - f64(1.0)));let shared_ax_1113:f64=$bind8233![0];let shared_ay_1115:f64=$bind8233![1];const $bind8235:Array<f64>|null=$get8234(shared_pts_1105,shared_k_1110);let shared_bx_1118:f64=$bind8235![0];let shared_by_1120:f64=$bind8235![1];let shared_L_1122:f64=Math.max(1.0,hypot((f64(shared_bx_1118) - f64(shared_ax_1113)),(f64(shared_by_1120) - f64(shared_ay_1115))));
{let shared_s_1124:f64=0.0;for(;(shared_s_1124 <= f64(shared_L_1122));(shared_s_1124 += 0.5)){let shared_u_1126:f64=(f64(((f64((f64(shared_k_1110) - f64(1.0))) + f64((f64(shared_s_1124) / f64(shared_L_1122)))))) / f64(((f64(shared_pts_1105.length) - f64(1.0)))));shared_rr_1128=shared_r_1106(shared_u_1126);
shared_x_1130=(f64(shared_ax_1113) + f64((f64(((f64(((f64(shared_bx_1118) - f64(shared_ax_1113)))) * f64(shared_s_1124)))) / f64(shared_L_1122))));shared_y_1132=(f64(shared_ay_1115) + f64((f64(((f64(((f64(shared_by_1120) - f64(shared_ay_1115)))) * f64(shared_s_1124)))) / f64(shared_L_1122))));
if((shared_rr_1128 < f64(0.75))){this.set(shared_x_1130,shared_y_1132,shared_c_1107,shared_a_1108);
continue;}
this.shade((f64(shared_x_1130) - f64(shared_rr_1128)),(f64(shared_y_1132) - f64(shared_rr_1128)),(f64(shared_x_1130) + f64(shared_rr_1128)),(f64(shared_y_1132) + f64(shared_rr_1128)),shared_fn1138);}}}}}
tube_NF(shared_pts_1153:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1154:f64=NaN,$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1155=$arg2;shared_a_1156=$arg3;{let shared_k_1158:f64=1.0;for(;(shared_k_1158 < f64(shared_pts_1153.length));shared_k_1158++){const $bind8237:Array<f64>|null=$get8236(shared_pts_1153,(f64(shared_k_1158) - f64(1.0)));let shared_ax_1161:f64=$bind8237![0];let shared_ay_1163:f64=$bind8237![1];const $bind8239:Array<f64>|null=$get8238(shared_pts_1153,shared_k_1158);let shared_bx_1166:f64=$bind8239![0];let shared_by_1168:f64=$bind8239![1];let shared_L_1170:f64=Math.max(1.0,hypot((f64(shared_bx_1166) - f64(shared_ax_1161)),(f64(shared_by_1168) - f64(shared_ay_1163))));
{let shared_s_1172:f64=0.0;for(;(shared_s_1172 <= f64(shared_L_1170));(shared_s_1172 += 0.5)){shared_u_1174=(f64(((f64((f64(shared_k_1158) - f64(1.0))) + f64((f64(shared_s_1172) / f64(shared_L_1170)))))) / f64(((f64(shared_pts_1153.length) - f64(1.0)))));shared_rr_1176=shared_r_1154;
shared_x_1178=(f64(shared_ax_1161) + f64((f64(((f64(((f64(shared_bx_1166) - f64(shared_ax_1161)))) * f64(shared_s_1172)))) / f64(shared_L_1170))));shared_y_1180=(f64(shared_ay_1163) + f64((f64(((f64(((f64(shared_by_1168) - f64(shared_ay_1163)))) * f64(shared_s_1172)))) / f64(shared_L_1170))));
if((shared_rr_1176 < f64(0.75))){this.set(shared_x_1178,shared_y_1180,shared_c_1155(shared_u_1174,0.0),shared_a_1156);
continue;}
this.shade((f64(shared_x_1178) - f64(shared_rr_1176)),(f64(shared_y_1180) - f64(shared_rr_1176)),(f64(shared_x_1178) + f64(shared_rr_1176)),(f64(shared_y_1180) + f64(shared_rr_1176)),shared_fn1186);}}}}}
tube_FF(shared_pts_1201:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1202:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1203=$arg2;shared_a_1204=$arg3;{let shared_k_1206:f64=1.0;for(;(shared_k_1206 < f64(shared_pts_1201.length));shared_k_1206++){const $bind8241:Array<f64>|null=$get8240(shared_pts_1201,(f64(shared_k_1206) - f64(1.0)));let shared_ax_1209:f64=$bind8241![0];let shared_ay_1211:f64=$bind8241![1];const $bind8243:Array<f64>|null=$get8242(shared_pts_1201,shared_k_1206);let shared_bx_1214:f64=$bind8243![0];let shared_by_1216:f64=$bind8243![1];let shared_L_1218:f64=Math.max(1.0,hypot((f64(shared_bx_1214) - f64(shared_ax_1209)),(f64(shared_by_1216) - f64(shared_ay_1211))));
{let shared_s_1220:f64=0.0;for(;(shared_s_1220 <= f64(shared_L_1218));(shared_s_1220 += 0.5)){shared_u_1222=(f64(((f64((f64(shared_k_1206) - f64(1.0))) + f64((f64(shared_s_1220) / f64(shared_L_1218)))))) / f64(((f64(shared_pts_1201.length) - f64(1.0)))));shared_rr_1224=shared_r_1202(shared_u_1222);
shared_x_1226=(f64(shared_ax_1209) + f64((f64(((f64(((f64(shared_bx_1214) - f64(shared_ax_1209)))) * f64(shared_s_1220)))) / f64(shared_L_1218))));shared_y_1228=(f64(shared_ay_1211) + f64((f64(((f64(((f64(shared_by_1216) - f64(shared_ay_1211)))) * f64(shared_s_1220)))) / f64(shared_L_1218))));
if((shared_rr_1224 < f64(0.75))){this.set(shared_x_1226,shared_y_1228,shared_c_1203(shared_u_1222,0.0),shared_a_1204);
continue;}
this.shade((f64(shared_x_1226) - f64(shared_rr_1224)),(f64(shared_y_1228) - f64(shared_rr_1224)),(f64(shared_x_1226) + f64(shared_rr_1224)),(f64(shared_y_1228) + f64(shared_rr_1224)),shared_fn1234);}}}}}
poly_N($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:f64=NaN,$arg2:f64=1.0):void{shared_pts_1248=$arg0;shared_c_1249=$arg1;shared_a_1250=$arg2;let shared_x0_1252:f64=Infinity;let shared_y0_1254:f64=Infinity;let shared_x1_1256:f64=-(Infinity);let shared_y1_1258:f64=-(Infinity);
{const $items8244=shared_pts_1248;for(let $i8245:i32=0;$i8245<$items8244.length;$i8245++){const $bind8246:Array<f64>|null=$items8244[$i8245];let shared_x_1261:f64=$bind8246![0];let shared_y_1263:f64=$bind8246![1];(((((shared_x0_1252 = Math.min(shared_x0_1252,shared_x_1261))) , ((shared_x1_1256 = Math.max(shared_x1_1256,shared_x_1261)))) , ((shared_y0_1254 = Math.min(shared_y0_1254,shared_y_1263)))) , ((shared_y1_1258 = Math.max(shared_y1_1258,shared_y_1263))));}}
shared_n_1265=shared_pts_1248.length;
this.shade(shared_x0_1252,shared_y0_1254,shared_x1_1256,shared_y1_1258,shared_fn1271);}
poly_F($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg2:f64=1.0):void{shared_pts_1299=$arg0;shared_c_1300=$arg1;shared_a_1301=$arg2;let shared_x0_1303:f64=Infinity;let shared_y0_1305:f64=Infinity;let shared_x1_1307:f64=-(Infinity);let shared_y1_1309:f64=-(Infinity);
{const $items8247=shared_pts_1299;for(let $i8248:i32=0;$i8248<$items8247.length;$i8248++){const $bind8249:Array<f64>|null=$items8247[$i8248];let shared_x_1312:f64=$bind8249![0];let shared_y_1314:f64=$bind8249![1];(((((shared_x0_1303 = Math.min(shared_x0_1303,shared_x_1312))) , ((shared_x1_1307 = Math.max(shared_x1_1307,shared_x_1312)))) , ((shared_y0_1305 = Math.min(shared_y0_1305,shared_y_1314)))) , ((shared_y1_1309 = Math.max(shared_y1_1309,shared_y_1314))));}}
shared_n_1316=shared_pts_1299.length;
this.shade(shared_x0_1303,shared_y0_1305,shared_x1_1307,shared_y1_1309,shared_fn1322);}
sprite($arg0:Array<string>=changetype<Array<string>>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:Record1346=$object8250()):void{shared_rows_1352=$arg0;shared_pal_1353=$arg1;shared_X_1354=$arg2;shared_Y_1355=$arg3;const $bind8251:Record1346=$arg4;shared_ax_1357=(isNaN($bind8251.v_ax)?0.0:$bind8251.v_ax);shared_ay_1359=(isNaN($bind8251.v_ay)?0.0:$bind8251.v_ay);shared_sx_1361=(isNaN($bind8251.v_sx)?1.0:$bind8251.v_sx);shared_sy_1363=(isNaN($bind8251.v_sy)?1.0:$bind8251.v_sy);let shared_rot_1365:f64=(isNaN($bind8251.v_rot)?0.0:$bind8251.v_rot);shared_flip_1367=($bind8251.has_v_flip?$bind8251.v_flip:false);shared_H_1369=shared_rows_1352.length;shared_W_1371=$get8252(shared_rows_1352,0.0).length;let shared_cache_1373:Record5091=$object8253();
shared_col_1375=shared_fn1379;
if(($logical8255=($logical8254=(shared_sx_1361 == 1.0),$logical8254?(shared_sy_1363 == 1.0):false),$logical8255?(shared_rot_1365 == 0.0):false)){{let shared_r_1382:f64=0.0;for(;(shared_r_1382 < f64(shared_H_1369));shared_r_1382++){let shared_q_1384:f64=0.0;for(;(shared_q_1384 < f64(shared_W_1371));shared_q_1384++){let shared_ch_1386:string=$get8256(shared_rows_1352,shared_r_1382)[i32((shared_flip_1367?(f64((f64(shared_W_1371) - f64(1.0))) - f64(shared_q_1384)):shared_q_1384))];
if(($logical8257=(shared_ch_1386 == "."),$logical8257?true:(shared_ch_1386 == " ")))continue;
let shared_c_1388:f64=shared_col_1375(shared_ch_1386);
if(truth(shared_c_1388))this.set((f64(round((f64(shared_X_1354) - f64(((shared_flip_1367?(f64((f64(shared_W_1371) - f64(1.0))) - f64(shared_ax_1357)):shared_ax_1357)))))) + f64(shared_q_1384)),(f64(round((f64(shared_Y_1355) - f64(shared_ay_1359)))) + f64(shared_r_1382)),shared_c_1388);}}}
return;}
shared_cs_1390=cos(shared_rot_1365);shared_sn_1392=sin(shared_rot_1365);
let shared_R_1394:f64=(f64(hypot((f64(Math.max(shared_ax_1357,(f64(shared_W_1371) - f64(shared_ax_1357)))) * f64(Math.abs(shared_sx_1361))),(f64(Math.max(shared_ay_1359,(f64(shared_H_1369) - f64(shared_ay_1359)))) * f64(Math.abs(shared_sy_1363))))) + f64(1.0));
this.shade((f64(shared_X_1354) - f64(shared_R_1394)),(f64(shared_Y_1355) - f64(shared_R_1394)),(f64(shared_X_1354) + f64(shared_R_1394)),(f64(shared_Y_1355) + f64(shared_R_1394)),shared_fn1399);}
depths(shared_max_1422:f64=4.0):Uint8Array|null{const $bind8258:Record1655=this;let shared_w_1425:f64=$bind8258.v_w;let shared_h_1427:f64=$bind8258.v_h;let shared_c_1429:Uint32Array=$bind8258.v_c;let shared_d_1431:Uint8Array|null=new Uint8Array(i32((f64(shared_w_1425) * f64(shared_h_1427))));let shared_q_1433:Array<f64>=[];
{let shared_i_1435:f64=0.0;for(;(shared_i_1435 < f64((f64(shared_w_1425) * f64(shared_h_1427))));shared_i_1435++){if(!(truth($get8259(shared_c_1429,shared_i_1435))))continue;
let shared_x_1437:f64=(f64(shared_i_1435) % f64(shared_w_1425));let shared_y_1439:f64=f64(i32(i64(((f64(shared_i_1435) / f64(shared_w_1425)))))|i32(i64(0.0)));
if(($logical8270=($logical8268=($logical8266=($logical8264=($logical8262=($logical8261=($logical8260=(shared_x_1437 == 0.0),$logical8260?true:(shared_y_1439 == 0.0)),$logical8261?true:(shared_x_1437 == (f64(shared_w_1425) - f64(1.0)))),$logical8262?true:(shared_y_1439 == (f64(shared_h_1427) - f64(1.0)))),$logical8264?true:!(truth($get8263(shared_c_1429,(f64(shared_i_1435) - f64(1.0)))))),$logical8266?true:!(truth($get8265(shared_c_1429,(f64(shared_i_1435) + f64(1.0)))))),$logical8268?true:!(truth($get8267(shared_c_1429,(f64(shared_i_1435) - f64(shared_w_1425)))))),$logical8270?true:!(truth($get8269(shared_c_1429,(f64(shared_i_1435) + f64(shared_w_1425)))))))(($store8271(shared_d_1431,shared_i_1435,1.0)) , shared_q_1433.push(shared_i_1435));}}
{let shared_k_1441:f64=0.0;for(;(shared_k_1441 < f64(shared_q_1433.length));shared_k_1441++){let shared_i_1443:f64=$get8273(shared_q_1433,shared_k_1441);let shared_v_1445:f64=$get8274(shared_d_1431,shared_i_1443);
if((shared_v_1445 >= f64(shared_max_1422)))continue;
{const $items8275=[(f64(shared_i_1443) - f64(1.0)),(f64(shared_i_1443) + f64(1.0)),(f64(shared_i_1443) - f64(shared_w_1425)),(f64(shared_i_1443) + f64(shared_w_1425))];for(let $i8276:i32=0;$i8276<$items8275.length;$i8276++){let shared_j_1447:f64=$items8275[$i8276];if(($logical8281=($logical8279=($logical8277=(shared_j_1447 >= f64(0.0)),$logical8277?(shared_j_1447 < f64((f64(shared_w_1425) * f64(shared_h_1427)))):false),$logical8279?$get8278(shared_c_1429,shared_j_1447):0.0),truth($logical8281)?!(truth($get8280(shared_d_1431,shared_j_1447))):false))(($store8282(shared_d_1431,shared_j_1447,(f64(shared_v_1445) + f64(1.0)))) , shared_q_1433.push(shared_j_1447));}}}}
{let shared_i_1449:f64=0.0;for(;(shared_i_1449 < f64((f64(shared_w_1425) * f64(shared_h_1427))));shared_i_1449++)if(($logical8286=$get8284(shared_c_1429,shared_i_1449),truth($logical8286)?!(truth($get8285(shared_d_1431,shared_i_1449))):false))$store8287(shared_d_1431,shared_i_1449,shared_max_1422);}
(this.v_d = shared_d_1431);
return shared_d_1431;
return changetype<Uint8Array>(0);}
depth(shared_x_1457:f64=NaN,shared_y_1458:f64=NaN):f64{let shared_i_1460:f64=this.idx(shared_x_1457,shared_y_1458);
return (($logical8288=(shared_i_1460 < f64(0.0)),$logical8288?true:!((this.v_d!=null)))?0.0:$get8289(this.v_d,shared_i_1460));
return NaN;}
outline_N(shared_c_1468:f64=NaN,shared_a_1469:f64=1.0):void{let shared_src_1471:Uint32Array=this.v_c.slice();let shared_w_1473:f64=this.v_w;let shared_h_1475:f64=this.v_h;let shared_fn_1477:bool=false;
{let shared_y_1479:f64=0.0;for(;(shared_y_1479 < f64(shared_h_1475));shared_y_1479++){let shared_x_1481:f64=0.0;for(;(shared_x_1481 < f64(shared_w_1473));shared_x_1481++){let shared_i_1483:f64=(f64((f64(shared_y_1479) * f64(shared_w_1473))) + f64(shared_x_1481));
if(truth($get8290(shared_src_1471,shared_i_1483)))continue;
let shared_l_1485:f64=($logical8292=(shared_x_1481 > f64(0.0)),$logical8292?$get8291(shared_src_1471,(f64(shared_i_1483) - f64(1.0))):0.0);let shared_r_1487:f64=($logical8294=(shared_x_1481 < f64((f64(shared_w_1473) - f64(1.0)))),$logical8294?$get8293(shared_src_1471,(f64(shared_i_1483) + f64(1.0))):0.0);let shared_u_1489:f64=($logical8296=(shared_y_1479 > f64(0.0)),$logical8296?$get8295(shared_src_1471,(f64(shared_i_1483) - f64(shared_w_1473))):0.0);let shared_d_1491:f64=($logical8298=(shared_y_1479 < f64((f64(shared_h_1475) - f64(1.0)))),$logical8298?$get8297(shared_src_1471,(f64(shared_i_1483) + f64(shared_w_1473))):0.0);
if(!(truth((($logical8301=($logical8300=($logical8299=shared_l_1485,truth($logical8299)?$logical8299:shared_r_1487),truth($logical8300)?$logical8300:shared_u_1489),truth($logical8301)?$logical8301:shared_d_1491)))))continue;
let shared_col_1493:f64=shared_c_1468;
if(truth(shared_col_1493))((($store8302(this.v_c,shared_i_1483,shared_col_1493)) , ($store8303(this.v_a,shared_i_1483,shared_a_1469))) , ($store8304(this.v_tag,shared_i_1483,255.0)));}}}}
outline_F(shared_c_1501:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0),shared_a_1502:f64=1.0):void{let shared_src_1504:Uint32Array=this.v_c.slice();let shared_w_1506:f64=this.v_w;let shared_h_1508:f64=this.v_h;let shared_fn_1510:bool=true;
{let shared_y_1512:f64=0.0;for(;(shared_y_1512 < f64(shared_h_1508));shared_y_1512++){let shared_x_1514:f64=0.0;for(;(shared_x_1514 < f64(shared_w_1506));shared_x_1514++){let shared_i_1516:f64=(f64((f64(shared_y_1512) * f64(shared_w_1506))) + f64(shared_x_1514));
if(truth($get8305(shared_src_1504,shared_i_1516)))continue;
let shared_l_1518:f64=($logical8307=(shared_x_1514 > f64(0.0)),$logical8307?$get8306(shared_src_1504,(f64(shared_i_1516) - f64(1.0))):0.0);let shared_r_1520:f64=($logical8309=(shared_x_1514 < f64((f64(shared_w_1506) - f64(1.0)))),$logical8309?$get8308(shared_src_1504,(f64(shared_i_1516) + f64(1.0))):0.0);let shared_u_1522:f64=($logical8311=(shared_y_1512 > f64(0.0)),$logical8311?$get8310(shared_src_1504,(f64(shared_i_1516) - f64(shared_w_1506))):0.0);let shared_d_1524:f64=($logical8313=(shared_y_1512 < f64((f64(shared_h_1508) - f64(1.0)))),$logical8313?$get8312(shared_src_1504,(f64(shared_i_1516) + f64(shared_w_1506))):0.0);
if(!(truth((($logical8316=($logical8315=($logical8314=shared_l_1518,truth($logical8314)?$logical8314:shared_r_1520),truth($logical8315)?$logical8315:shared_u_1522),truth($logical8316)?$logical8316:shared_d_1524)))))continue;
let shared_col_1526:f64=shared_c_1501((f64(this.v_x0) + f64(shared_x_1514)),(f64(this.v_y0) + f64(shared_y_1512)),(f64(((truth(shared_l_1518)?1.0:0.0))) - f64(((truth(shared_r_1520)?1.0:0.0)))),(f64(((truth(shared_u_1522)?1.0:0.0))) - f64(((truth(shared_d_1524)?1.0:0.0)))));
if(truth(shared_col_1526))((($store8317(this.v_c,shared_i_1516,shared_col_1526)) , ($store8318(this.v_a,shared_i_1516,shared_a_1502))) , ($store8319(this.v_tag,shared_i_1516,255.0)));}}}}
recolor(shared_fn_1533:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)>(0)):void{{let shared_i_1535:f64=0.0;for(;(shared_i_1535 < f64((f64(this.v_w) * f64(this.v_h))));shared_i_1535++){if(!(truth($get8320(this.v_c,shared_i_1535))))continue;
$store8325(this.v_c,shared_i_1535,($logical8324=shared_fn_1533((f64(this.v_x0) + f64(((f64(shared_i_1535) % f64(this.v_w))))),(f64(this.v_y0) + f64((f64(i32(i64(((f64(shared_i_1535) / f64(this.v_w)))))|i32(i64(0.0)))))),$get8321(this.v_c,shared_i_1535),$get8322(this.v_a,shared_i_1535),$get8323(this.v_tag,shared_i_1535)),truth($logical8324)?$logical8324:0.0));}}}
draw(shared_p_1544:Writer=changetype<Writer>(0),shared_fade_1545:f64=1.0,shared_dx_1546:f64=0.0,shared_dy_1547:f64=0.0):void{let shared_X_1549:f64=(f64(this.v_x0) + f64(round(shared_dx_1546)));let shared_Y_1551:f64=(f64(this.v_y0) + f64(round(shared_dy_1547)));
{let shared_y_1553:f64=0.0;for(;(shared_y_1553 < f64(this.v_h));shared_y_1553++){let shared_x_1555:f64=0.0;for(;(shared_x_1555 < f64(this.v_w));shared_x_1555++){let shared_i_1557:f64=(f64((f64(shared_y_1553) * f64(this.v_w))) + f64(shared_x_1555));let shared_c_1559:f64=$get8326(this.v_c,shared_i_1557);
if(!(truth(shared_c_1559)))continue;
let shared_a_1561:f64=$get8327(this.v_a,shared_i_1557);
if((shared_a_1561 >= f64(0.999)))shared_p_1544.dot((f64(shared_X_1549) + f64(shared_x_1555)),(f64(shared_Y_1551) + f64(shared_y_1553)),shared_c_1559,shared_fade_1545);else shared_p_1544.blend((f64(shared_X_1549) + f64(shared_x_1555)),(f64(shared_Y_1551) + f64(shared_y_1553)),shared_c_1559,(f64(shared_a_1561) * f64(shared_fade_1545)));}}}}
clear():Record1655{this.v_c.fill(colorBits(0.0));
this.v_tag.fill(u8(0.0));
(this.v_d = null);
return this;
return changetype<Record1655>(0);}}
class Record1783{v_palette:Array<f64>=changetype<Array<f64>>(0);v_breast:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record2407|null>=changetype<Array<Record2407|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2372=$object8346()){(this.v_list = []);
(this.v_ground = ($nullish8347=support_opts_625.v_ground,($nullish8347==null?(support_fn628):$nullish8347)));}
add(support_b_635:Record2407|null=changetype<Record2407>(0)):void{let support_life_637:f64=($nullish8329=support_b_635!.v_life,(isNaN($nullish8329)?1.0:$nullish8329));
this.v_list.push($object8330(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2407|null=$get8332(this.v_list,support_i_649);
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
if(($logical8334=($logical8333=(support_b_651!.v_g <= f64(0.0)),$logical8333?true:(support_b_651!.v_y < f64(support_floor_653))),$logical8334?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical8335=(support_b_651!.v_bounce > f64(0.0)),$logical8335?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items8336=this.v_list;for(let $i8337:i32=0;$i8337<$items8336.length;$i8337++){let support_b_663:Record2407|null=$items8336[$i8337];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array8339(((($nullish8340=support_b_663!.v_ramp,($nullish8340==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish8340))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get8341(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get8342(support_R_673,(f64(support_n_675) - f64(1.0))):$get8343(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get8344(support_R_673,(f64(support_n_675) - f64(3.0))):$get8345(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2350{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2362{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record6088{v_up:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_mid:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_down:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_fold:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);v_glide:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);}
class Record1346{v_ax:f64=NaN;v_ay:f64=NaN;v_sx:f64=NaN;v_sy:f64=NaN;v_rot:f64=NaN;v_flip:bool=false;has_v_flip:bool=false;}
class Record5091{}
class Record2407{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2372{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical8086:bool=false;
let $logical8095:f64=NaN;
let $logical8096:f64=NaN;
let $logical8115:bool=false;
let $nullish8123:f64=NaN;
let $nullish8124:f64=NaN;
let $logical8125:bool=false;
let $logical8126:bool=false;
let $logical8127:bool=false;
let $logical8128:bool=false;
let $logical8130:bool=false;
let $logical8132:bool=false;
let $logical8133:bool=false;
let $logical8138:bool=false;
let $logical8143:bool=false;
let $logical8147:bool=false;
let $logical8148:bool=false;
let $logical8149:bool=false;
let $logical8151:bool=false;
let $logical8186:bool=false;
let $logical8187:bool=false;
let $logical8189:bool=false;
let $logical8196:bool=false;
let $logical8203:f64=NaN;
let $logical8207:bool=false;
let $logical8216:bool=false;
let $logical8217:bool=false;
let $logical8218:bool=false;
let $logical8219:bool=false;
let $logical8226:bool=false;
let $logical8227:bool=false;
let $logical8254:bool=false;
let $logical8255:bool=false;
let $logical8257:bool=false;
let $logical8260:bool=false;
let $logical8261:bool=false;
let $logical8262:bool=false;
let $logical8264:bool=false;
let $logical8266:bool=false;
let $logical8268:bool=false;
let $logical8270:bool=false;
let $logical8277:bool=false;
let $logical8279:bool=false;
let $logical8281:f64=NaN;
let $logical8286:f64=NaN;
let $logical8288:bool=false;
let $logical8292:bool=false;
let $logical8294:bool=false;
let $logical8296:bool=false;
let $logical8298:bool=false;
let $logical8299:f64=NaN;
let $logical8300:f64=NaN;
let $logical8301:f64=NaN;
let $logical8307:bool=false;
let $logical8309:bool=false;
let $logical8311:bool=false;
let $logical8313:bool=false;
let $logical8314:f64=NaN;
let $logical8315:f64=NaN;
let $logical8316:f64=NaN;
let $logical8324:f64=NaN;
let $nullish8329:f64=NaN;
let $logical8333:bool=false;
let $logical8334:bool=false;
let $logical8335:bool=false;
let $nullish8338:Array<f64>=changetype<Array<f64>>(0);
let $nullish8340:Array<f64>=changetype<Array<f64>>(0);
let $nullish8347:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_edge_1706:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let scene_wp_1704:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let scene_inBody_1677:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_Br_1665:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1664:Array<f64>=changetype<Array<f64>>(0);
let scene_far_1646:bool=false;
let scene_u_1595:f64=NaN;
let scene_b_1594:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical8086=(numbers_t_415 <= f64(numbers_t0_416)),$logical8086?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array8087((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object8088()):Array<Array<f64>|null>{const $bind8089:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind8089.v_jag)?0.22:$bind8089.v_jag);let shape_depth_485:f64=(isNaN($bind8089.v_depth)?5.0:$bind8089.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get8090(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind8092:Array<f64>|null=$get8091(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind8092![0];let shape_ay_498:f64=$bind8092![1];const $bind8094:Array<f64>|null=$get8093(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind8094![0];let shape_by_503:f64=$bind8094![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push8098(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical8095=shape_L_509,truth($logical8095)?$logical8095:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical8096=shape_L_509,truth($logical8096)?$logical8096:1.0)))))) * f64(shape_off_511))))],$get8097(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object8099()):Array<Array<Array<f64>|null>>{const $bind8100:Record514=$arg2;let shape_count_521:f64=(isNaN($bind8100.v_count)?3.0:$bind8100.v_count);let shape_len_523:f64=(isNaN($bind8100.v_len)?20.0:$bind8100.v_len);let shape_jag_525:f64=(isNaN($bind8100.v_jag)?0.3:$bind8100.v_jag);let shape_spread_527:f64=(isNaN($bind8100.v_spread)?0.9:$bind8100.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind8102:Array<f64>|null=$get8101(shape_path_519,shape_i_533);let shape_x_536:f64=$bind8102![0];let shape_y_538:f64=$bind8102![1];const $bind8104:Array<f64>|null=$get8103(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind8104![0];let shape_py_543:f64=$bind8104![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object8105(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from8110(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array8112((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get8113(support_R_707,(f64(support_n_709) - f64(2.0))):$get8114(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical8115=(support_r_739 <= f64(0.0)),$logical8115?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array8116((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get8117(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get8118(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get8119(support_R_750,(f64(support_n_752) - f64(3.0))):$get8120(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record3193=$object8121()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array8122((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish8123=support_opts_786.v_a,(isNaN($nullish8123)?1.0:$nullish8123));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish8124=support_opts_786.v_glint,(isNaN($nullish8124)?-(1.0):$nullish8124));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical8128=($logical8126=($logical8125=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical8125?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical8126?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical8128?true:(($logical8127=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical8127?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get8129(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical8130=(support_glint_805 >= f64(0.0)),$logical8130?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get8131(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical8133=($logical8132=(support_u_816 >= f64(0.0)),$logical8132?(support_u_816 <= f64(1.0)):false),$logical8133?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn842(shared_t_843:f64=NaN,shared_D_844:f64=NaN,shared_seed_845:f64=1.0):f64{return wrap((f64(shared_t_843) + f64((f64((f64(((f64(shared_seed_845) - f64(1.0)))) * f64(0.618))) * f64(shared_D_844)))),shared_D_844);
return NaN;}
function shared_fn968(shared_x_969:f64=NaN,shared_y_970:f64=NaN,shared_o_971:Record3673=changetype<Record3673>(0)):f64{let shared_nx_973:f64=(f64(((f64(shared_x_969) - f64(shared_cx_957)))) / f64(shared_rx_959));let shared_ny_975:f64=(f64(((f64(shared_y_970) - f64(shared_cy_958)))) / f64(shared_ry_960));
if(((f64((f64(shared_nx_973) * f64(shared_nx_973))) + f64((f64(shared_ny_975) * f64(shared_ny_975)))) > f64(1.0)))return 0.0;
(shared_o_971.v_a = shared_a_962);
return shared_c_961;
return NaN;}
function shared_fn998(shared_x_999:f64=NaN,shared_y_1000:f64=NaN,shared_o_1001:Record3673=changetype<Record3673>(0)):f64{let shared_nx_1003:f64=(f64(((f64(shared_x_999) - f64(shared_cx_987)))) / f64(shared_rx_989));let shared_ny_1005:f64=(f64(((f64(shared_y_1000) - f64(shared_cy_988)))) / f64(shared_ry_990));
if(((f64((f64(shared_nx_1003) * f64(shared_nx_1003))) + f64((f64(shared_ny_1005) * f64(shared_ny_1005)))) > f64(1.0)))return 0.0;
(shared_o_1001.v_a = shared_a_992);
return shared_c_991(shared_nx_1003,shared_ny_1005);
return NaN;}
function shared_fn1090(shared_px_1091:f64=NaN,shared_py_1092:f64=NaN,shared_o_1093:Record3673=changetype<Record3673>(0)):f64{let shared_d_1095:f64=(f64(hypot((f64(shared_px_1091) - f64(shared_x_1082)),(f64(shared_py_1092) - f64(shared_y_1084)))) / f64(shared_rr_1080));
(shared_o_1093.v_a = shared_a_1060);
return ((shared_d_1095 > f64(1.0))?0.0:shared_c_1059);
return NaN;}
function shared_fn1138(shared_px_1139:f64=NaN,shared_py_1140:f64=NaN,shared_o_1141:Record3673=changetype<Record3673>(0)):f64{let shared_d_1143:f64=(f64(hypot((f64(shared_px_1139) - f64(shared_x_1130)),(f64(shared_py_1140) - f64(shared_y_1132)))) / f64(shared_rr_1128));
(shared_o_1141.v_a = shared_a_1108);
return ((shared_d_1143 > f64(1.0))?0.0:shared_c_1107);
return NaN;}
function shared_fn1186(shared_px_1187:f64=NaN,shared_py_1188:f64=NaN,shared_o_1189:Record3673=changetype<Record3673>(0)):f64{let shared_d_1191:f64=(f64(hypot((f64(shared_px_1187) - f64(shared_x_1178)),(f64(shared_py_1188) - f64(shared_y_1180)))) / f64(shared_rr_1176));
(shared_o_1189.v_a = shared_a_1156);
return ((shared_d_1191 > f64(1.0))?0.0:shared_c_1155(shared_u_1174,shared_d_1191));
return NaN;}
function shared_fn1234(shared_px_1235:f64=NaN,shared_py_1236:f64=NaN,shared_o_1237:Record3673=changetype<Record3673>(0)):f64{let shared_d_1239:f64=(f64(hypot((f64(shared_px_1235) - f64(shared_x_1226)),(f64(shared_py_1236) - f64(shared_y_1228)))) / f64(shared_rr_1224));
(shared_o_1237.v_a = shared_a_1204);
return ((shared_d_1239 > f64(1.0))?0.0:shared_c_1203(shared_u_1222,shared_d_1239));
return NaN;}
function shared_fn1271(shared_x_1272:f64=NaN,shared_y_1273:f64=NaN,shared_o_1274:Record3673=changetype<Record3673>(0)):f64{let shared_inside_1276:bool=false;
{let shared_i_1278:f64=0.0;let shared_j_1280:f64=(f64(shared_n_1265) - f64(1.0));for(;(shared_i_1278 < f64(shared_n_1265));(shared_j_1280 = shared_i_1278++)){const $bind8135:Array<f64>|null=$get8134(shared_pts_1248,shared_i_1278);let shared_xi_1283:f64=$bind8135![0];let shared_yi_1285:f64=$bind8135![1];const $bind8137:Array<f64>|null=$get8136(shared_pts_1248,shared_j_1280);let shared_xj_1288:f64=$bind8137![0];let shared_yj_1290:f64=$bind8137![1];
if(($logical8138=((shared_yi_1285 > f64(shared_y_1273)) != (shared_yj_1290 > f64(shared_y_1273))),$logical8138?(shared_x_1272 < f64((f64((f64(((f64(((f64(shared_xj_1288) - f64(shared_xi_1283)))) * f64(((f64(shared_y_1273) - f64(shared_yi_1285))))))) / f64(((f64(shared_yj_1290) - f64(shared_yi_1285)))))) + f64(shared_xi_1283)))):false))(shared_inside_1276 = !(shared_inside_1276));}}
(shared_o_1274.v_a = shared_a_1250);
return (shared_inside_1276?(shared_c_1249):0.0);
return NaN;}
function shared_fn1322(shared_x_1323:f64=NaN,shared_y_1324:f64=NaN,shared_o_1325:Record3673=changetype<Record3673>(0)):f64{let shared_inside_1327:bool=false;
{let shared_i_1329:f64=0.0;let shared_j_1331:f64=(f64(shared_n_1316) - f64(1.0));for(;(shared_i_1329 < f64(shared_n_1316));(shared_j_1331 = shared_i_1329++)){const $bind8140:Array<f64>|null=$get8139(shared_pts_1299,shared_i_1329);let shared_xi_1334:f64=$bind8140![0];let shared_yi_1336:f64=$bind8140![1];const $bind8142:Array<f64>|null=$get8141(shared_pts_1299,shared_j_1331);let shared_xj_1339:f64=$bind8142![0];let shared_yj_1341:f64=$bind8142![1];
if(($logical8143=((shared_yi_1336 > f64(shared_y_1324)) != (shared_yj_1341 > f64(shared_y_1324))),$logical8143?(shared_x_1323 < f64((f64((f64(((f64(((f64(shared_xj_1339) - f64(shared_xi_1334)))) * f64(((f64(shared_y_1324) - f64(shared_yi_1336))))))) / f64(((f64(shared_yj_1341) - f64(shared_yi_1336)))))) + f64(shared_xi_1334)))):false))(shared_inside_1327 = !(shared_inside_1327));}}
(shared_o_1325.v_a = shared_a_1301);
return (shared_inside_1327?(shared_c_1300(shared_x_1323,shared_y_1324)):0.0);
return NaN;}
function shared_fn1379(shared_ch_1380:string=""):f64{return (isNaN($get8145(shared_pal_1353,shared_ch_1380))?0.0:hex($get8146(shared_pal_1353,shared_ch_1380)));
return NaN;}
function shared_fn1399(shared_x_1400:f64=NaN,shared_y_1401:f64=NaN,$arg2:Record3673=changetype<Record3673>(0)):f64{let shared_dx_1403:f64=(f64(shared_x_1400) - f64(shared_X_1354));let shared_dy_1405:f64=(f64(shared_y_1401) - f64(shared_Y_1355));let shared_u_1407:f64=(f64(((f64((f64(shared_dx_1403) * f64(shared_cs_1390))) + f64((f64(shared_dy_1405) * f64(shared_sn_1392)))))) / f64(shared_sx_1361));let shared_v_1409:f64=(f64(((f64((f64(-(shared_dx_1403)) * f64(shared_sn_1392))) + f64((f64(shared_dy_1405) * f64(shared_cs_1390)))))) / f64(shared_sy_1363));
let shared_q_1411:f64=Math.floor((f64(shared_ax_1357) + f64(shared_u_1407)));let shared_r_1413:f64=Math.floor((f64(shared_ay_1359) + f64(shared_v_1409)));
if(($logical8149=($logical8148=($logical8147=(shared_q_1411 < f64(0.0)),$logical8147?true:(shared_r_1413 < f64(0.0))),$logical8148?true:(shared_q_1411 >= f64(shared_W_1371))),$logical8149?true:(shared_r_1413 >= f64(shared_H_1369))))return 0.0;
if(shared_flip_1367)(shared_q_1411 = (f64((f64(shared_W_1371) - f64(1.0))) - f64(shared_q_1411)));
let shared_ch_1415:string=$get8150(shared_rows_1352,shared_r_1413)[i32(shared_q_1411)];
return (($logical8151=(shared_ch_1415 == "."),$logical8151?true:(shared_ch_1415 == " "))?0.0:shared_col_1375(shared_ch_1415));
return NaN;}
function scene_fn1592(scene_a_1593:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:f64=NaN):Array<Array<f64>|null>{scene_b_1594=$arg1;scene_u_1595=$arg2;return $array8152((scene_a_1593)!,scene_fn1600);
return changetype<Array<Array<f64>|null>>(0);}
function scene_fn1600($arg0:Array<f64>|null=changetype<Array<f64>>(0),scene_i_1605:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):Array<f64>|null{const $bind8153:Array<f64>|null=$arg0;let scene_x_1602:f64=$bind8153![0];let scene_y_1604:f64=$bind8153![1];return [lerp(scene_x_1602,$get8154($get8155(scene_b_1594,scene_i_1605),0.0),scene_u_1595),lerp(scene_y_1604,$get8156($get8157(scene_b_1594,scene_i_1605),1.0),scene_u_1595)];
return changetype<Array<f64>>(0);}
function scene_wing_1568(scene_t_1614:f64=NaN):Record1640{(scene_t_1614 = wrap(scene_t_1614,scene_D_1576));
if((scene_t_1614 < f64(scene_GLIDE_1609))){let scene_u_1616:f64=(f64(((f64(((f64(scene_t_1614) / f64(scene_GLIDE_1609)))) * f64(scene_FLAPS_1607)))) % f64(1.0));
if((scene_u_1616 < f64(0.4))){let scene_k_1618:f64=ease_inOutSine((f64(scene_u_1616) / f64(0.4)));
return $object8158(((scene_k_1618 < f64(0.5))?scene_mixPose_1586(scene_POSE_1584.v_up,scene_POSE_1584.v_mid,(f64(scene_k_1618) * f64(2.0))):scene_mixPose_1586(scene_POSE_1584.v_mid,scene_POSE_1584.v_down,(f64((f64(scene_k_1618) * f64(2.0))) - f64(1.0)))),true,scene_u_1616);}
let scene_k_1620:f64=ease_inOutSine((f64(((f64(scene_u_1616) - f64(0.4)))) / f64(0.6)));
return $object8159(((scene_k_1620 < f64(0.5))?scene_mixPose_1586(scene_POSE_1584.v_down,scene_POSE_1584.v_fold,(f64(scene_k_1620) * f64(2.0))):scene_mixPose_1586(scene_POSE_1584.v_fold,scene_POSE_1584.v_up,(f64((f64(scene_k_1620) * f64(2.0))) - f64(1.0)))),false,scene_u_1616);}
let scene_g_1622:f64=(f64(((f64(scene_t_1614) - f64(scene_GLIDE_1609)))) / f64(((f64(scene_D_1576) - f64(scene_GLIDE_1609)))));let scene_into_1624:f64=smooth(0.0,0.15,scene_g_1622);let scene_out_1626:f64=smooth(0.85,1.0,scene_g_1622);
return $object8160(scene_mixPose_1586(scene_mixPose_1586(scene_POSE_1584.v_up,scene_POSE_1584.v_glide,scene_into_1624),scene_POSE_1584.v_up,scene_out_1626),false,0.0);
return changetype<Record1640>(0);}
function scene_lift_1570(scene_t_1631:f64=NaN):f64{(scene_t_1631 = wrap(scene_t_1631,scene_D_1576));
let scene_y_1633:f64=0.0;
{let scene_k_1635:f64=0.0;for(;(scene_k_1635 < f64(6.0));scene_k_1635++)if(scene_wing_1568((f64(scene_t_1631) - f64((f64(scene_k_1635) * f64(0.02))))).v_down)(scene_y_1633 -= 0.45);}
if((scene_t_1631 >= f64(scene_GLIDE_1609)))(scene_y_1633 += (f64(2.2) * f64(sin((f64(Math.PI) * f64(((f64(((f64(scene_t_1631) - f64(scene_GLIDE_1609)))) / f64(((f64(scene_D_1576) - f64(scene_GLIDE_1609))))))))))));
return (f64(scene_y_1633) + f64(1.2));
return NaN;}
function scene_fn1644(scene_w_1645:Record1640=changetype<Record1640>(0),$arg1:bool=false):Array<Array<f64>|null>{scene_far_1646=$arg1;return $array8161((scene_w_1645.v_pts)!,scene_fn1650);
return changetype<Array<Array<f64>|null>>(0);}
function scene_fn1650($arg0:Array<f64>|null=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):Array<f64>|null{const $bind8162:Array<f64>|null=$arg0;let scene_x_1652:f64=$bind8162![0];let scene_y_1654:f64=$bind8162![1];return [(f64((f64($get8163(scene_SH_1637,0.0)) + f64(scene_x_1652))) - f64(((scene_far_1646?1.0:0.0)))),(f64((f64($get8164(scene_SH_1637,1.0)) + f64((f64(scene_y_1654) * f64(((scene_far_1646?0.85:1.0))))))) - f64(((scene_far_1646?1.0:0.0))))];
return changetype<Array<f64>>(0);}
function scene_bird_1572(scene_g_1663:Record1655=changetype<Record1655>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),scene_t_1666:f64=NaN,scene_w_1667:Record1640=changetype<Record1640>(0)):void{scene_C_1664=$arg1;scene_Br_1665=$arg2;scene_g_1663.clear();
scene_g_1663.poly_N(scene_wingPts_1639(scene_w_1667,true),$get8165(scene_C_1664,1.0));
let scene_tf_1669:f64=(f64(0.25) + f64((f64(0.35) * f64(sin((f64((f64(((f64(scene_t_1666) / f64(scene_D_1576)))) * f64(TAU))) * f64(2.0)))))));
{let scene_i_1671:f64=0.0;for(;(scene_i_1671 < f64(3.0));scene_i_1671++){let scene_a_1673:f64=(f64((f64(Math.PI) + f64((f64((f64(((f64(scene_i_1671) - f64(1.0)))) * f64(scene_tf_1669))) * f64(0.5))))) + f64(0.1));let scene_L_1675:f64=(f64(9.0) - f64(Math.abs((f64(scene_i_1671) - f64(1.0)))));
scene_g_1663.poly_N([[-(7.0),-(2.4)],[(f64(-(7.0)) + f64((f64(cos(scene_a_1673)) * f64(scene_L_1675)))),(f64((f64(-(1.0)) + f64((f64(sin(scene_a_1673)) * f64(scene_L_1675))))) - f64(1.2))],[(f64(-(7.0)) + f64((f64(cos(scene_a_1673)) * f64(scene_L_1675)))),(f64((f64(-(1.0)) + f64((f64(sin(scene_a_1673)) * f64(scene_L_1675))))) + f64(1.2))],[-(7.0),0.6]],((scene_i_1671 == 0.0)?$get8166(scene_C_1664,3.0):$get8167(scene_C_1664,2.0)));}}
scene_inBody_1677=scene_fn1682;
scene_g_1663.shade(-(10.0),-(9.0),12.0,6.0,scene_fn1689);
scene_g_1663.poly_F([[10.5,-(4.5)],[14.5,-(3.0)],[10.5,-(2.0)]],scene_fn1700);
scene_g_1663.set(8.0,-(4.0),$get8168(scene_C_1664,0.0));
scene_g_1663.set(8.0,-(5.0),$get8169(scene_C_1664,6.0));
scene_g_1663.set(9.0,-(4.0),$get8170(scene_C_1664,0.0));
scene_g_1663.line_N(5.0,-(7.0),9.0,-(6.5),$get8171(scene_C_1664,2.0));
scene_wp_1704=scene_wingPts_1639(scene_w_1667,false);
scene_edge_1706=scene_fn1711;
scene_g_1663.poly_F(scene_wp_1704,scene_fn1740);
{let scene_i_1746:f64=3.0;for(;(scene_i_1746 < f64(7.0));scene_i_1746++)scene_g_1663.line_N($get8172($get8173(scene_wp_1704,1.0),0.0),$get8174($get8175(scene_wp_1704,1.0),1.0),lerp($get8176($get8177(scene_wp_1704,1.0),0.0),$get8178($get8179(scene_wp_1704,scene_i_1746),0.0),0.92),lerp($get8180($get8181(scene_wp_1704,1.0),1.0),$get8182($get8183(scene_wp_1704,scene_i_1746),1.0),0.92),$get8184(scene_C_1664,2.0));}
scene_g_1663.outline_N($get8185(scene_C_1664,0.0));}
function scene_fn1682(scene_x_1683:f64=NaN,scene_y_1684:f64=NaN):bool{return ($logical8186=((f64(pow(((f64(((f64(scene_x_1683) + f64(1.0)))) / f64(8.5))),2.0)) + f64(pow(((f64(scene_y_1684) / f64(5.2))),2.0))) <= f64(1.0)),$logical8186?true:((f64(pow(((f64(scene_x_1683) - f64(6.5))),2.0)) + f64(pow(((f64(scene_y_1684) + f64(3.0))),2.0))) <= f64(pow(4.6,2.0))));
return false;}
function scene_fn1689(scene_x_1690:f64=NaN,scene_y_1691:f64=NaN,$arg2:Record3673=changetype<Record3673>(0)):f64{if(!(scene_inBody_1677(scene_x_1690,scene_y_1691)))return 0.0;
let scene_top_1693:bool=!(scene_inBody_1677(scene_x_1690,(f64(scene_y_1691) - f64(2.2))));let scene_under_1695:bool=!(scene_inBody_1677((f64(scene_x_1690) + f64(0.5)),(f64(scene_y_1691) + f64(1.6))));
if(($logical8187=(scene_y_1691 > f64(-(0.5))),$logical8187?(scene_x_1690 > f64(-(2.5))):false))return (scene_under_1695?$get8188(scene_Br_1665,1.0):(($logical8189=(scene_x_1690 > f64(3.0)),$logical8189?(scene_y_1691 < f64(2.0)):false)?$get8190(scene_Br_1665,3.0):$get8191(scene_Br_1665,2.0)));
if((scene_y_1691 > f64(1.5)))return (scene_under_1695?$get8192(scene_C_1664,4.0):$get8193(scene_C_1664,5.0));
return (scene_top_1693?(((scene_x_1690 > f64(2.0))?$get8194(scene_C_1664,5.0):$get8195(scene_C_1664,4.0))):(($logical8196=(scene_y_1691 < f64(-(3.5))),$logical8196?(scene_x_1690 > f64(3.0)):false)?$get8197(scene_C_1664,4.0):$get8198(scene_C_1664,3.0)));
return NaN;}
function scene_fn1700(scene_x_1701:f64=NaN,scene_y_1702:f64=NaN):f64{return (((scene_y_1702 < f64(-(3.0)))?scene_BEAK_1580:scene_BEAKD_1582));
return NaN;}
function scene_fn1711(scene_x_1712:f64=NaN,scene_y_1713:f64=NaN):f64{let scene_m_1715:f64=Infinity;
{let scene_i_1717:f64=1.0;for(;(scene_i_1717 < f64(3.0));scene_i_1717++){const $bind8200:Array<f64>|null=$get8199(scene_wp_1704,(f64(scene_i_1717) - f64(1.0)));let scene_ax_1720:f64=$bind8200![0];let scene_ay_1722:f64=$bind8200![1];const $bind8202:Array<f64>|null=$get8201(scene_wp_1704,scene_i_1717);let scene_bx_1725:f64=$bind8202![0];let scene_by_1727:f64=$bind8202![1];let scene_dx_1729:f64=(f64(scene_bx_1725) - f64(scene_ax_1720));let scene_dy_1731:f64=(f64(scene_by_1727) - f64(scene_ay_1722));let scene_L2_1733:f64=($logical8203=(f64((f64(scene_dx_1729) * f64(scene_dx_1729))) + f64((f64(scene_dy_1731) * f64(scene_dy_1731)))),truth($logical8203)?$logical8203:1.0);let scene_u_1735:f64=clamp((f64(((f64((f64(((f64(scene_x_1712) - f64(scene_ax_1720)))) * f64(scene_dx_1729))) + f64((f64(((f64(scene_y_1713) - f64(scene_ay_1722)))) * f64(scene_dy_1731)))))) / f64(scene_L2_1733)));
(scene_m_1715 = Math.min(scene_m_1715,hypot((f64((f64(scene_ax_1720) + f64((f64(scene_dx_1729) * f64(scene_u_1735))))) - f64(scene_x_1712)),(f64((f64(scene_ay_1722) + f64((f64(scene_dy_1731) * f64(scene_u_1735))))) - f64(scene_y_1713)))));}}
return scene_m_1715;
return NaN;}
function scene_fn1740(scene_x_1741:f64=NaN,scene_y_1742:f64=NaN):f64{let scene_d_1744:f64=scene_edge_1706(scene_x_1741,scene_y_1742);
return ((scene_d_1744 < f64(1.2))?$get8204(scene_C_1664,5.0):((scene_d_1744 < f64(3.0))?$get8205(scene_C_1664,4.0):$get8206(scene_C_1664,3.0)));
return NaN;}
function scene_draw_1574(scene_p_1752:Writer=changetype<Writer>(0),scene_time_1753:f64=NaN,scene_o_1754:Record1783=changetype<Record1783>(0)):void{let scene_t_1756:f64=shared_shift_836(scene_time_1753,scene_D_1576,scene_o_1754.v_seed);let scene_C_1758:Array<f64>=fit(scene_o_1754.v_palette,7.0);let scene_Br_1760:Array<f64>=fit(scene_o_1754.v_breast,4.0);let scene_w_1762:Record1640=scene_wing_1568(scene_t_1756);let scene_y_1764:f64=scene_lift_1570(scene_t_1756);
let scene_g_1766:Record1655=scene_GRID_1578;
if(($logical8207=scene_w_1762.v_down,$logical8207?(scene_w_1762.v_u > f64(0.1)):false)){let scene_s_1768:f64=(f64(scene_t_1756) - f64(0.05));let scene_ws_1770:Record1640=scene_wing_1568(scene_s_1768);
scene_g_1766.clear();
scene_g_1766.poly_N(scene_wingPts_1639(scene_ws_1770,false),$get8208(scene_C_1758,6.0));
scene_g_1766.v_a.fill(f32(0.42));
scene_g_1766.draw(scene_p_1752,1.0,0.0,round(scene_lift_1570(scene_s_1768)));}
scene_bird_1572(scene_g_1766,scene_C_1758,scene_Br_1760,scene_t_1756,scene_w_1762);
scene_g_1766.draw(scene_p_1752,1.0,0.0,round(scene_y_1764));
let scene_fa_1772:f64=wrap((f64(scene_t_1756) - f64(0.45)),scene_D_1576);
if((scene_fa_1772 < f64(1.8))){let scene_fx_1774:f64=(f64((f64(-(6.0)) - f64((f64(14.0) * f64(scene_fa_1772))))) - f64((f64(3.0) * f64(sin((f64(scene_fa_1772) * f64(5.0)))))));let scene_fy_1776:f64=(f64((f64(4.0) + f64((f64(9.0) * f64(scene_fa_1772))))) + f64((f64((f64(1.5) * f64(cos((f64(scene_fa_1772) * f64(5.0)))))) * f64(scene_fa_1772))));let scene_rock_1778:f64=(f64(sin((f64(scene_fa_1772) * f64(5.0)))) * f64(0.8));
let scene_a_1780:f64=Math.min(1.0,(f64(((f64(1.8) - f64(scene_fa_1772)))) * f64(2.0)));
{let scene_i_1782:f64=-(2.0);for(;(scene_i_1782 <= f64(2.0));scene_i_1782++)scene_p_1752.dot((f64(scene_fx_1774) + f64((f64(scene_i_1782) * f64(cos(scene_rock_1778))))),(f64(scene_fy_1776) + f64((f64((f64(scene_i_1782) * f64(sin(scene_rock_1778)))) * f64(0.8)))),((scene_i_1782 < f64(0.0))?$get8209(scene_C_1758,5.0):$get8210(scene_C_1758,4.0)),scene_a_1780);}
scene_p_1752.dot((f64(scene_fx_1774) + f64((f64(2.6) * f64(cos(scene_rock_1778))))),(f64(scene_fy_1776) + f64((f64((f64(2.6) * f64(sin(scene_rock_1778)))) * f64(0.8)))),$get8211(scene_C_1758,3.0),scene_a_1780);}
scene_p_1752.glow(2.0,(f64(scene_y_1764) - f64(6.0)),16.0,$get8212(scene_C_1758,5.0),0.12);}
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
let support_PF_615:Record2350=$object8213(1.0,2.0,4.0);
let support_B_617:Record2362=$object8214(0.0,1.0,2.0);
let shared_shift_836:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn842;
let scene_D_1576:f64=2.4;let scene_GRID_1578:Record1655=new Record1655(-(26.0),-(26.0),52.0,46.0);let scene_BEAK_1580:f64=hex(-13586192.0);let scene_BEAKD_1582:f64=hex(-15177048.0);
let scene_POSE_1584:Record6088=$object8215([[0.0,0.0],[-(1.0),-(8.0)],[-(5.0),-(15.0)],[-(8.0),-(13.5)],[-(10.5),-(10.5)],[-(11.0),-(7.0)],[-(9.0),-(3.0)],[-(6.0),1.0]],[[0.0,0.0],[-(3.0),-(2.5)],[-(9.0),-(2.5)],[-(10.5),-(0.5)],[-(10.0),1.2],[-(8.5),2.0],[-(7.0),2.2],[-(5.0),2.0]],[[0.0,0.0],[-(1.0),6.0],[-(3.5),12.0],[-(6.0),11.0],[-(7.5),8.5],[-(8.0),6.0],[-(7.0),3.0],[-(5.0),2.0]],[[0.0,0.0],[-(3.0),-(4.0)],[-(10.0),-(5.5)],[-(11.0),-(4.0)],[-(10.0),-(2.5)],[-(8.5),-(1.0)],[-(7.0),0.5],[-(5.0),1.5]],[[0.0,0.0],[-(2.0),-(5.0)],[-(7.0),-(10.0)],[-(10.0),-(9.0)],[-(12.0),-(6.5)],[-(11.5),-(3.5)],[-(9.0),-(1.0)],[-(6.0),1.0]]);
let scene_mixPose_1586:((a0:Array<Array<f64>|null>,a1:Array<Array<f64>|null>,a2:f64)=>Array<Array<f64>|null>)=scene_fn1592;
let scene_FLAPS_1607:f64=4.0;let scene_GLIDE_1609:f64=1.5;
let scene_SH_1637:Array<f64>=[1.0,-(2.0)];
let scene_wingPts_1639:((a0:Record1640,a1:bool)=>Array<Array<f64>|null>)=scene_fn1644;
function $array8087(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object8088():Record473{const r=new Record473();return r;}
function $get8090(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8091(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8093(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8097(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push8098(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object8099():Record514{const r=new Record514();return r;}
function $get8101(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8103(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8105(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object8108(a0:f64):Record2273{const r=new Record2273();r.v_length=a0;return r;}
function $from8110(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array8112(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8113(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8114(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array8116(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8117(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8118(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8119(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8120(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8121():Record3193{const r=new Record3193();return r;}
function $array8122(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8129(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8131(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8134(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8136(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8139(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8141(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8144(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8145(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8146(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8150(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $array8152(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get8154(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8155(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8156(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8157(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8158(a0:Array<Array<f64>|null>,a1:bool,a2:f64):Record1640{const r=new Record1640();r.v_pts=a0;r.v_down=a1;r.has_v_down=true;r.v_u=a2;return r;}
function $object8159(a0:Array<Array<f64>|null>,a1:bool,a2:f64):Record1640{const r=new Record1640();r.v_pts=a0;r.v_down=a1;r.has_v_down=true;r.v_u=a2;return r;}
function $object8160(a0:Array<Array<f64>|null>,a1:bool,a2:f64):Record1640{const r=new Record1640();r.v_pts=a0;r.v_down=a1;r.has_v_down=true;r.v_u=a2;return r;}
function $array8161(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get8163(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8164(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8165(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8166(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8167(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8168(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8169(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8170(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8171(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8172(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8173(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8174(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8175(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8176(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8177(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8178(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8179(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8180(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8181(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8182(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8183(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8184(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8185(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8188(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8190(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8191(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8192(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8193(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8194(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8195(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8197(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8198(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8199(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8201(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8204(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8205(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8206(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8208(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8209(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8210(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8211(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8212(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8213(a0:f64,a1:f64,a2:f64):Record2350{const r=new Record2350();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object8214(a0:f64,a1:f64,a2:f64):Record2362{const r=new Record2362();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $object8215(a0:Array<Array<f64>|null>,a1:Array<Array<f64>|null>,a2:Array<Array<f64>|null>,a3:Array<Array<f64>|null>,a4:Array<Array<f64>|null>):Record6088{const r=new Record6088();r.v_up=a0;r.v_mid=a1;r.v_down=a2;r.v_fold=a3;r.v_glide=a4;return r;}
function $store8220(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8221(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8222(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8223(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8224(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8225(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get8228(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8230(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8232(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8234(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8236(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8238(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8240(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8242(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8250():Record1346{const r=new Record1346();return r;}
function $get8252(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object8253():Record5091{const r=new Record5091();return r;}
function $get8256(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get8259(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8263(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8265(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8267(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8269(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8271(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8273(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8274(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8278(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8280(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8282(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8284(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8285(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8287(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8289(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8290(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8291(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8293(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8295(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8297(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8302(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8303(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8304(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8305(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8306(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8308(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8310(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8312(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8317(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8318(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8319(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8320(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8321(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8322(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8323(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8325(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get8326(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8327(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8328(a0:f64,a1:f64):Record3673{const r=new Record3673();r.v_a=a0;r.v_t=a1;return r;}
function $object8330(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2407|null,a12:f64,a13:f64):Record2407|null{const r=new Record2407();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get8332(a:Array<Record2407|null>,i:f64):Record2407|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2407>(0);}
function $array8339(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8341(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8342(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8343(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8344(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8345(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8346():Record2372{const r=new Record2372();return r;}

export function drawNative(time:f64):void{const o=new Record1783();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_breast=[f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26])))];o.v_seed=PARAM[1];scene_draw_1574(canvas,time%2.4,o);}
