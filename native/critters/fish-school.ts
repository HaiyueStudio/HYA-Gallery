// Native port of critters/fish-school; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2349{v_length:f64=NaN;}
class Record3269{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3749{v_a:f64=NaN;v_t:f64=NaN;}
class Record1632{v_x0:f64=NaN;v_y0:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_c:Uint32Array=changetype<Uint32Array>(0);v_a:Float32Array=changetype<Float32Array>(0);v_tag:Uint8Array=changetype<Uint8Array>(0);v_o:Record3749=changetype<Record3749>(0);v_d:Uint8Array|null=changetype<Uint8Array>(0);constructor(shared_x0_858:f64=NaN,shared_y0_859:f64=NaN,shared_w_860:f64=NaN,shared_h_861:f64=NaN){(this.v_x0 = Math.floor(shared_x0_858));
(this.v_y0 = Math.floor(shared_y0_859));
(this.v_w = shared_w_860);
(this.v_h = shared_h_861);
(this.v_c = new Uint32Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_a = new Float32Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_tag = new Uint8Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_o = $object8427(1.0,0.0));}
idx(shared_x_869:f64=NaN,shared_y_870:f64=NaN):f64{let shared_ix_872:f64=(f64(Math.floor(shared_x_869)) - f64(this.v_x0));let shared_iy_874:f64=(f64(Math.floor(shared_y_870)) - f64(this.v_y0));
return (($logical8317=($logical8316=($logical8315=(shared_ix_872 < f64(0.0)),$logical8315?true:(shared_iy_874 < f64(0.0))),$logical8316?true:(shared_ix_872 >= f64(this.v_w))),$logical8317?true:(shared_iy_874 >= f64(this.v_h)))?-(1.0):(f64((f64(shared_iy_874) * f64(this.v_w))) + f64(shared_ix_872)));
return NaN;}
set(shared_x_885:f64=NaN,shared_y_886:f64=NaN,shared_c_887:f64=NaN,shared_a_888:f64=1.0,shared_tag_889:f64=0.0):void{let shared_i_891:f64=this.idx(shared_x_885,shared_y_886);
if(truth(($logical8318=(shared_i_891 >= f64(0.0)),$logical8318?shared_c_887:0.0)))((($store8319(this.v_c,shared_i_891,shared_c_887)) , ($store8320(this.v_a,shared_i_891,shared_a_888))) , ($store8321(this.v_tag,shared_i_891,shared_tag_889)));}
get(shared_x_899:f64=NaN,shared_y_900:f64=NaN):f64{let shared_i_902:f64=this.idx(shared_x_899,shared_y_900);
return ((shared_i_902 < f64(0.0))?0.0:$get8322(this.v_c,shared_i_902));
return NaN;}
tagAt(shared_x_910:f64=NaN,shared_y_911:f64=NaN):f64{let shared_i_913:f64=this.idx(shared_x_910,shared_y_911);
return ((shared_i_913 < f64(0.0))?0.0:$get8323(this.v_tag,shared_i_913));
return NaN;}
erase(shared_x_921:f64=NaN,shared_y_922:f64=NaN):void{let shared_i_924:f64=this.idx(shared_x_921,shared_y_922);
if((shared_i_924 >= f64(0.0)))$store8324(this.v_c,shared_i_924,0.0);}
shade(shared_x0_935:f64=NaN,shared_y0_936:f64=NaN,shared_x1_937:f64=NaN,shared_y1_938:f64=NaN,shared_fn_939:((a0:f64,a1:f64,a2:Record3749)=>f64)=changetype<((a0:f64,a1:f64,a2:Record3749)=>f64)>(0)):void{let shared_o_941:Record3749=this.v_o;
{let shared_y_943:f64=Math.floor(shared_y0_936);for(;(shared_y_943 <= f64(Math.floor(shared_y1_938)));shared_y_943++){let shared_x_945:f64=Math.floor(shared_x0_935);for(;(shared_x_945 <= f64(Math.floor(shared_x1_937)));shared_x_945++){(shared_o_941.v_a = 1.0);
(shared_o_941.v_t = 0.0);
let shared_c_947:f64=shared_fn_939((f64(shared_x_945) + f64(0.5)),(f64(shared_y_943) + f64(0.5)),shared_o_941);
if(truth(shared_c_947))this.set(shared_x_945,shared_y_943,shared_c_947,shared_o_941.v_a,shared_o_941.v_t);}}}}
ellipse_N($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=1.0):void{shared_cx_959=$arg0;shared_cy_960=$arg1;shared_rx_961=$arg2;shared_ry_962=$arg3;shared_c_963=$arg4;shared_a_964=$arg5;if(($logical8325=(shared_rx_961 <= f64(0.0)),$logical8325?true:(shared_ry_962 <= f64(0.0))))return;
this.shade((f64(shared_cx_959) - f64(shared_rx_961)),(f64(shared_cy_960) - f64(shared_ry_962)),(f64(shared_cx_959) + f64(shared_rx_961)),(f64(shared_cy_960) + f64(shared_ry_962)),shared_fn970);}
ellipse_F($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg5:f64=1.0):void{shared_cx_989=$arg0;shared_cy_990=$arg1;shared_rx_991=$arg2;shared_ry_992=$arg3;shared_c_993=$arg4;shared_a_994=$arg5;if(($logical8326=(shared_rx_991 <= f64(0.0)),$logical8326?true:(shared_ry_992 <= f64(0.0))))return;
this.shade((f64(shared_cx_989) - f64(shared_rx_991)),(f64(shared_cy_990) - f64(shared_ry_992)),(f64(shared_cx_989) + f64(shared_rx_991)),(f64(shared_cy_990) + f64(shared_ry_992)),shared_fn1000);}
line_N(shared_x0_1019:f64=NaN,shared_y0_1020:f64=NaN,shared_x1_1021:f64=NaN,shared_y1_1022:f64=NaN,shared_c_1023:f64=NaN,shared_a_1024:f64=1.0):void{let shared_n_1026:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1021) - f64(shared_x0_1019))),Math.abs((f64(shared_y1_1022) - f64(shared_y0_1020))))));
{let shared_i_1028:f64=0.0;for(;(shared_i_1028 <= f64(shared_n_1026));shared_i_1028++)this.set((f64(shared_x0_1019) + f64((f64(((f64(((f64(shared_x1_1021) - f64(shared_x0_1019)))) * f64(shared_i_1028)))) / f64(shared_n_1026)))),(f64(shared_y0_1020) + f64((f64(((f64(((f64(shared_y1_1022) - f64(shared_y0_1020)))) * f64(shared_i_1028)))) / f64(shared_n_1026)))),shared_c_1023,shared_a_1024);}}
line_F(shared_x0_1040:f64=NaN,shared_y0_1041:f64=NaN,shared_x1_1042:f64=NaN,shared_y1_1043:f64=NaN,shared_c_1044:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_1045:f64=1.0):void{let shared_n_1047:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1042) - f64(shared_x0_1040))),Math.abs((f64(shared_y1_1043) - f64(shared_y0_1041))))));
{let shared_i_1049:f64=0.0;for(;(shared_i_1049 <= f64(shared_n_1047));shared_i_1049++)this.set((f64(shared_x0_1040) + f64((f64(((f64(((f64(shared_x1_1042) - f64(shared_x0_1040)))) * f64(shared_i_1049)))) / f64(shared_n_1047)))),(f64(shared_y0_1041) + f64((f64(((f64(((f64(shared_y1_1043) - f64(shared_y0_1041)))) * f64(shared_i_1049)))) / f64(shared_n_1047)))),shared_c_1044((f64(shared_i_1049) / f64(shared_n_1047))),shared_a_1045);}}
tube_NN(shared_pts_1059:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1060:f64=NaN,$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1061=$arg2;shared_a_1062=$arg3;{let shared_k_1064:f64=1.0;for(;(shared_k_1064 < f64(shared_pts_1059.length));shared_k_1064++){const $bind8328:Array<f64>|null=$get8327(shared_pts_1059,(f64(shared_k_1064) - f64(1.0)));let shared_ax_1067:f64=$bind8328![0];let shared_ay_1069:f64=$bind8328![1];const $bind8330:Array<f64>|null=$get8329(shared_pts_1059,shared_k_1064);let shared_bx_1072:f64=$bind8330![0];let shared_by_1074:f64=$bind8330![1];let shared_L_1076:f64=Math.max(1.0,hypot((f64(shared_bx_1072) - f64(shared_ax_1067)),(f64(shared_by_1074) - f64(shared_ay_1069))));
{let shared_s_1078:f64=0.0;for(;(shared_s_1078 <= f64(shared_L_1076));(shared_s_1078 += 0.5)){let shared_u_1080:f64=(f64(((f64((f64(shared_k_1064) - f64(1.0))) + f64((f64(shared_s_1078) / f64(shared_L_1076)))))) / f64(((f64(shared_pts_1059.length) - f64(1.0)))));shared_rr_1082=shared_r_1060;
shared_x_1084=(f64(shared_ax_1067) + f64((f64(((f64(((f64(shared_bx_1072) - f64(shared_ax_1067)))) * f64(shared_s_1078)))) / f64(shared_L_1076))));shared_y_1086=(f64(shared_ay_1069) + f64((f64(((f64(((f64(shared_by_1074) - f64(shared_ay_1069)))) * f64(shared_s_1078)))) / f64(shared_L_1076))));
if((shared_rr_1082 < f64(0.75))){this.set(shared_x_1084,shared_y_1086,shared_c_1061,shared_a_1062);
continue;}
this.shade((f64(shared_x_1084) - f64(shared_rr_1082)),(f64(shared_y_1086) - f64(shared_rr_1082)),(f64(shared_x_1084) + f64(shared_rr_1082)),(f64(shared_y_1086) + f64(shared_rr_1082)),shared_fn1092);}}}}}
tube_FN(shared_pts_1107:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1108:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1109=$arg2;shared_a_1110=$arg3;{let shared_k_1112:f64=1.0;for(;(shared_k_1112 < f64(shared_pts_1107.length));shared_k_1112++){const $bind8332:Array<f64>|null=$get8331(shared_pts_1107,(f64(shared_k_1112) - f64(1.0)));let shared_ax_1115:f64=$bind8332![0];let shared_ay_1117:f64=$bind8332![1];const $bind8334:Array<f64>|null=$get8333(shared_pts_1107,shared_k_1112);let shared_bx_1120:f64=$bind8334![0];let shared_by_1122:f64=$bind8334![1];let shared_L_1124:f64=Math.max(1.0,hypot((f64(shared_bx_1120) - f64(shared_ax_1115)),(f64(shared_by_1122) - f64(shared_ay_1117))));
{let shared_s_1126:f64=0.0;for(;(shared_s_1126 <= f64(shared_L_1124));(shared_s_1126 += 0.5)){let shared_u_1128:f64=(f64(((f64((f64(shared_k_1112) - f64(1.0))) + f64((f64(shared_s_1126) / f64(shared_L_1124)))))) / f64(((f64(shared_pts_1107.length) - f64(1.0)))));shared_rr_1130=shared_r_1108(shared_u_1128);
shared_x_1132=(f64(shared_ax_1115) + f64((f64(((f64(((f64(shared_bx_1120) - f64(shared_ax_1115)))) * f64(shared_s_1126)))) / f64(shared_L_1124))));shared_y_1134=(f64(shared_ay_1117) + f64((f64(((f64(((f64(shared_by_1122) - f64(shared_ay_1117)))) * f64(shared_s_1126)))) / f64(shared_L_1124))));
if((shared_rr_1130 < f64(0.75))){this.set(shared_x_1132,shared_y_1134,shared_c_1109,shared_a_1110);
continue;}
this.shade((f64(shared_x_1132) - f64(shared_rr_1130)),(f64(shared_y_1134) - f64(shared_rr_1130)),(f64(shared_x_1132) + f64(shared_rr_1130)),(f64(shared_y_1134) + f64(shared_rr_1130)),shared_fn1140);}}}}}
tube_NF(shared_pts_1155:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1156:f64=NaN,$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1157=$arg2;shared_a_1158=$arg3;{let shared_k_1160:f64=1.0;for(;(shared_k_1160 < f64(shared_pts_1155.length));shared_k_1160++){const $bind8336:Array<f64>|null=$get8335(shared_pts_1155,(f64(shared_k_1160) - f64(1.0)));let shared_ax_1163:f64=$bind8336![0];let shared_ay_1165:f64=$bind8336![1];const $bind8338:Array<f64>|null=$get8337(shared_pts_1155,shared_k_1160);let shared_bx_1168:f64=$bind8338![0];let shared_by_1170:f64=$bind8338![1];let shared_L_1172:f64=Math.max(1.0,hypot((f64(shared_bx_1168) - f64(shared_ax_1163)),(f64(shared_by_1170) - f64(shared_ay_1165))));
{let shared_s_1174:f64=0.0;for(;(shared_s_1174 <= f64(shared_L_1172));(shared_s_1174 += 0.5)){shared_u_1176=(f64(((f64((f64(shared_k_1160) - f64(1.0))) + f64((f64(shared_s_1174) / f64(shared_L_1172)))))) / f64(((f64(shared_pts_1155.length) - f64(1.0)))));shared_rr_1178=shared_r_1156;
shared_x_1180=(f64(shared_ax_1163) + f64((f64(((f64(((f64(shared_bx_1168) - f64(shared_ax_1163)))) * f64(shared_s_1174)))) / f64(shared_L_1172))));shared_y_1182=(f64(shared_ay_1165) + f64((f64(((f64(((f64(shared_by_1170) - f64(shared_ay_1165)))) * f64(shared_s_1174)))) / f64(shared_L_1172))));
if((shared_rr_1178 < f64(0.75))){this.set(shared_x_1180,shared_y_1182,shared_c_1157(shared_u_1176,0.0),shared_a_1158);
continue;}
this.shade((f64(shared_x_1180) - f64(shared_rr_1178)),(f64(shared_y_1182) - f64(shared_rr_1178)),(f64(shared_x_1180) + f64(shared_rr_1178)),(f64(shared_y_1182) + f64(shared_rr_1178)),shared_fn1188);}}}}}
tube_FF(shared_pts_1203:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1204:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1205=$arg2;shared_a_1206=$arg3;{let shared_k_1208:f64=1.0;for(;(shared_k_1208 < f64(shared_pts_1203.length));shared_k_1208++){const $bind8340:Array<f64>|null=$get8339(shared_pts_1203,(f64(shared_k_1208) - f64(1.0)));let shared_ax_1211:f64=$bind8340![0];let shared_ay_1213:f64=$bind8340![1];const $bind8342:Array<f64>|null=$get8341(shared_pts_1203,shared_k_1208);let shared_bx_1216:f64=$bind8342![0];let shared_by_1218:f64=$bind8342![1];let shared_L_1220:f64=Math.max(1.0,hypot((f64(shared_bx_1216) - f64(shared_ax_1211)),(f64(shared_by_1218) - f64(shared_ay_1213))));
{let shared_s_1222:f64=0.0;for(;(shared_s_1222 <= f64(shared_L_1220));(shared_s_1222 += 0.5)){shared_u_1224=(f64(((f64((f64(shared_k_1208) - f64(1.0))) + f64((f64(shared_s_1222) / f64(shared_L_1220)))))) / f64(((f64(shared_pts_1203.length) - f64(1.0)))));shared_rr_1226=shared_r_1204(shared_u_1224);
shared_x_1228=(f64(shared_ax_1211) + f64((f64(((f64(((f64(shared_bx_1216) - f64(shared_ax_1211)))) * f64(shared_s_1222)))) / f64(shared_L_1220))));shared_y_1230=(f64(shared_ay_1213) + f64((f64(((f64(((f64(shared_by_1218) - f64(shared_ay_1213)))) * f64(shared_s_1222)))) / f64(shared_L_1220))));
if((shared_rr_1226 < f64(0.75))){this.set(shared_x_1228,shared_y_1230,shared_c_1205(shared_u_1224,0.0),shared_a_1206);
continue;}
this.shade((f64(shared_x_1228) - f64(shared_rr_1226)),(f64(shared_y_1230) - f64(shared_rr_1226)),(f64(shared_x_1228) + f64(shared_rr_1226)),(f64(shared_y_1230) + f64(shared_rr_1226)),shared_fn1236);}}}}}
poly_N($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:f64=NaN,$arg2:f64=1.0):void{shared_pts_1250=$arg0;shared_c_1251=$arg1;shared_a_1252=$arg2;let shared_x0_1254:f64=Infinity;let shared_y0_1256:f64=Infinity;let shared_x1_1258:f64=-(Infinity);let shared_y1_1260:f64=-(Infinity);
{const $items8343=shared_pts_1250;for(let $i8344:i32=0;$i8344<$items8343.length;$i8344++){const $bind8345:Array<f64>|null=$items8343[$i8344];let shared_x_1263:f64=$bind8345![0];let shared_y_1265:f64=$bind8345![1];(((((shared_x0_1254 = Math.min(shared_x0_1254,shared_x_1263))) , ((shared_x1_1258 = Math.max(shared_x1_1258,shared_x_1263)))) , ((shared_y0_1256 = Math.min(shared_y0_1256,shared_y_1265)))) , ((shared_y1_1260 = Math.max(shared_y1_1260,shared_y_1265))));}}
shared_n_1267=shared_pts_1250.length;
this.shade(shared_x0_1254,shared_y0_1256,shared_x1_1258,shared_y1_1260,shared_fn1273);}
poly_F($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg2:f64=1.0):void{shared_pts_1301=$arg0;shared_c_1302=$arg1;shared_a_1303=$arg2;let shared_x0_1305:f64=Infinity;let shared_y0_1307:f64=Infinity;let shared_x1_1309:f64=-(Infinity);let shared_y1_1311:f64=-(Infinity);
{const $items8346=shared_pts_1301;for(let $i8347:i32=0;$i8347<$items8346.length;$i8347++){const $bind8348:Array<f64>|null=$items8346[$i8347];let shared_x_1314:f64=$bind8348![0];let shared_y_1316:f64=$bind8348![1];(((((shared_x0_1305 = Math.min(shared_x0_1305,shared_x_1314))) , ((shared_x1_1309 = Math.max(shared_x1_1309,shared_x_1314)))) , ((shared_y0_1307 = Math.min(shared_y0_1307,shared_y_1316)))) , ((shared_y1_1311 = Math.max(shared_y1_1311,shared_y_1316))));}}
shared_n_1318=shared_pts_1301.length;
this.shade(shared_x0_1305,shared_y0_1307,shared_x1_1309,shared_y1_1311,shared_fn1324);}
sprite($arg0:Array<string>=changetype<Array<string>>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:Record1348=$object8349()):void{shared_rows_1354=$arg0;shared_pal_1355=$arg1;shared_X_1356=$arg2;shared_Y_1357=$arg3;const $bind8350:Record1348=$arg4;shared_ax_1359=(isNaN($bind8350.v_ax)?0.0:$bind8350.v_ax);shared_ay_1361=(isNaN($bind8350.v_ay)?0.0:$bind8350.v_ay);shared_sx_1363=(isNaN($bind8350.v_sx)?1.0:$bind8350.v_sx);shared_sy_1365=(isNaN($bind8350.v_sy)?1.0:$bind8350.v_sy);let shared_rot_1367:f64=(isNaN($bind8350.v_rot)?0.0:$bind8350.v_rot);shared_flip_1369=($bind8350.has_v_flip?$bind8350.v_flip:false);shared_H_1371=shared_rows_1354.length;shared_W_1373=$get8351(shared_rows_1354,0.0).length;let shared_cache_1375:Record5167=$object8352();
shared_col_1377=shared_fn1381;
if(($logical8354=($logical8353=(shared_sx_1363 == 1.0),$logical8353?(shared_sy_1365 == 1.0):false),$logical8354?(shared_rot_1367 == 0.0):false)){{let shared_r_1384:f64=0.0;for(;(shared_r_1384 < f64(shared_H_1371));shared_r_1384++){let shared_q_1386:f64=0.0;for(;(shared_q_1386 < f64(shared_W_1373));shared_q_1386++){let shared_ch_1388:string=$get8355(shared_rows_1354,shared_r_1384)[i32((shared_flip_1369?(f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_q_1386)):shared_q_1386))];
if(($logical8356=(shared_ch_1388 == "."),$logical8356?true:(shared_ch_1388 == " ")))continue;
let shared_c_1390:f64=shared_col_1377(shared_ch_1388);
if(truth(shared_c_1390))this.set((f64(round((f64(shared_X_1356) - f64(((shared_flip_1369?(f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_ax_1359)):shared_ax_1359)))))) + f64(shared_q_1386)),(f64(round((f64(shared_Y_1357) - f64(shared_ay_1361)))) + f64(shared_r_1384)),shared_c_1390);}}}
return;}
shared_cs_1392=cos(shared_rot_1367);shared_sn_1394=sin(shared_rot_1367);
let shared_R_1396:f64=(f64(hypot((f64(Math.max(shared_ax_1359,(f64(shared_W_1373) - f64(shared_ax_1359)))) * f64(Math.abs(shared_sx_1363))),(f64(Math.max(shared_ay_1361,(f64(shared_H_1371) - f64(shared_ay_1361)))) * f64(Math.abs(shared_sy_1365))))) + f64(1.0));
this.shade((f64(shared_X_1356) - f64(shared_R_1396)),(f64(shared_Y_1357) - f64(shared_R_1396)),(f64(shared_X_1356) + f64(shared_R_1396)),(f64(shared_Y_1357) + f64(shared_R_1396)),shared_fn1401);}
depths(shared_max_1424:f64=4.0):Uint8Array|null{const $bind8357:Record1632=this;let shared_w_1427:f64=$bind8357.v_w;let shared_h_1429:f64=$bind8357.v_h;let shared_c_1431:Uint32Array=$bind8357.v_c;let shared_d_1433:Uint8Array|null=new Uint8Array(i32((f64(shared_w_1427) * f64(shared_h_1429))));let shared_q_1435:Array<f64>=[];
{let shared_i_1437:f64=0.0;for(;(shared_i_1437 < f64((f64(shared_w_1427) * f64(shared_h_1429))));shared_i_1437++){if(!(truth($get8358(shared_c_1431,shared_i_1437))))continue;
let shared_x_1439:f64=(f64(shared_i_1437) % f64(shared_w_1427));let shared_y_1441:f64=f64(i32(i64(((f64(shared_i_1437) / f64(shared_w_1427)))))|i32(i64(0.0)));
if(($logical8369=($logical8367=($logical8365=($logical8363=($logical8361=($logical8360=($logical8359=(shared_x_1439 == 0.0),$logical8359?true:(shared_y_1441 == 0.0)),$logical8360?true:(shared_x_1439 == (f64(shared_w_1427) - f64(1.0)))),$logical8361?true:(shared_y_1441 == (f64(shared_h_1429) - f64(1.0)))),$logical8363?true:!(truth($get8362(shared_c_1431,(f64(shared_i_1437) - f64(1.0)))))),$logical8365?true:!(truth($get8364(shared_c_1431,(f64(shared_i_1437) + f64(1.0)))))),$logical8367?true:!(truth($get8366(shared_c_1431,(f64(shared_i_1437) - f64(shared_w_1427)))))),$logical8369?true:!(truth($get8368(shared_c_1431,(f64(shared_i_1437) + f64(shared_w_1427)))))))(($store8370(shared_d_1433,shared_i_1437,1.0)) , shared_q_1435.push(shared_i_1437));}}
{let shared_k_1443:f64=0.0;for(;(shared_k_1443 < f64(shared_q_1435.length));shared_k_1443++){let shared_i_1445:f64=$get8372(shared_q_1435,shared_k_1443);let shared_v_1447:f64=$get8373(shared_d_1433,shared_i_1445);
if((shared_v_1447 >= f64(shared_max_1424)))continue;
{const $items8374=[(f64(shared_i_1445) - f64(1.0)),(f64(shared_i_1445) + f64(1.0)),(f64(shared_i_1445) - f64(shared_w_1427)),(f64(shared_i_1445) + f64(shared_w_1427))];for(let $i8375:i32=0;$i8375<$items8374.length;$i8375++){let shared_j_1449:f64=$items8374[$i8375];if(($logical8380=($logical8378=($logical8376=(shared_j_1449 >= f64(0.0)),$logical8376?(shared_j_1449 < f64((f64(shared_w_1427) * f64(shared_h_1429)))):false),$logical8378?$get8377(shared_c_1431,shared_j_1449):0.0),truth($logical8380)?!(truth($get8379(shared_d_1433,shared_j_1449))):false))(($store8381(shared_d_1433,shared_j_1449,(f64(shared_v_1447) + f64(1.0)))) , shared_q_1435.push(shared_j_1449));}}}}
{let shared_i_1451:f64=0.0;for(;(shared_i_1451 < f64((f64(shared_w_1427) * f64(shared_h_1429))));shared_i_1451++)if(($logical8385=$get8383(shared_c_1431,shared_i_1451),truth($logical8385)?!(truth($get8384(shared_d_1433,shared_i_1451))):false))$store8386(shared_d_1433,shared_i_1451,shared_max_1424);}
(this.v_d = shared_d_1433);
return shared_d_1433;
return changetype<Uint8Array>(0);}
depth(shared_x_1459:f64=NaN,shared_y_1460:f64=NaN):f64{let shared_i_1462:f64=this.idx(shared_x_1459,shared_y_1460);
return (($logical8387=(shared_i_1462 < f64(0.0)),$logical8387?true:!((this.v_d!=null)))?0.0:$get8388(this.v_d,shared_i_1462));
return NaN;}
outline_N(shared_c_1470:f64=NaN,shared_a_1471:f64=1.0):void{let shared_src_1473:Uint32Array=this.v_c.slice();let shared_w_1475:f64=this.v_w;let shared_h_1477:f64=this.v_h;let shared_fn_1479:bool=false;
{let shared_y_1481:f64=0.0;for(;(shared_y_1481 < f64(shared_h_1477));shared_y_1481++){let shared_x_1483:f64=0.0;for(;(shared_x_1483 < f64(shared_w_1475));shared_x_1483++){let shared_i_1485:f64=(f64((f64(shared_y_1481) * f64(shared_w_1475))) + f64(shared_x_1483));
if(truth($get8389(shared_src_1473,shared_i_1485)))continue;
let shared_l_1487:f64=($logical8391=(shared_x_1483 > f64(0.0)),$logical8391?$get8390(shared_src_1473,(f64(shared_i_1485) - f64(1.0))):0.0);let shared_r_1489:f64=($logical8393=(shared_x_1483 < f64((f64(shared_w_1475) - f64(1.0)))),$logical8393?$get8392(shared_src_1473,(f64(shared_i_1485) + f64(1.0))):0.0);let shared_u_1491:f64=($logical8395=(shared_y_1481 > f64(0.0)),$logical8395?$get8394(shared_src_1473,(f64(shared_i_1485) - f64(shared_w_1475))):0.0);let shared_d_1493:f64=($logical8397=(shared_y_1481 < f64((f64(shared_h_1477) - f64(1.0)))),$logical8397?$get8396(shared_src_1473,(f64(shared_i_1485) + f64(shared_w_1475))):0.0);
if(!(truth((($logical8400=($logical8399=($logical8398=shared_l_1487,truth($logical8398)?$logical8398:shared_r_1489),truth($logical8399)?$logical8399:shared_u_1491),truth($logical8400)?$logical8400:shared_d_1493)))))continue;
let shared_col_1495:f64=shared_c_1470;
if(truth(shared_col_1495))((($store8401(this.v_c,shared_i_1485,shared_col_1495)) , ($store8402(this.v_a,shared_i_1485,shared_a_1471))) , ($store8403(this.v_tag,shared_i_1485,255.0)));}}}}
outline_F(shared_c_1503:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0),shared_a_1504:f64=1.0):void{let shared_src_1506:Uint32Array=this.v_c.slice();let shared_w_1508:f64=this.v_w;let shared_h_1510:f64=this.v_h;let shared_fn_1512:bool=true;
{let shared_y_1514:f64=0.0;for(;(shared_y_1514 < f64(shared_h_1510));shared_y_1514++){let shared_x_1516:f64=0.0;for(;(shared_x_1516 < f64(shared_w_1508));shared_x_1516++){let shared_i_1518:f64=(f64((f64(shared_y_1514) * f64(shared_w_1508))) + f64(shared_x_1516));
if(truth($get8404(shared_src_1506,shared_i_1518)))continue;
let shared_l_1520:f64=($logical8406=(shared_x_1516 > f64(0.0)),$logical8406?$get8405(shared_src_1506,(f64(shared_i_1518) - f64(1.0))):0.0);let shared_r_1522:f64=($logical8408=(shared_x_1516 < f64((f64(shared_w_1508) - f64(1.0)))),$logical8408?$get8407(shared_src_1506,(f64(shared_i_1518) + f64(1.0))):0.0);let shared_u_1524:f64=($logical8410=(shared_y_1514 > f64(0.0)),$logical8410?$get8409(shared_src_1506,(f64(shared_i_1518) - f64(shared_w_1508))):0.0);let shared_d_1526:f64=($logical8412=(shared_y_1514 < f64((f64(shared_h_1510) - f64(1.0)))),$logical8412?$get8411(shared_src_1506,(f64(shared_i_1518) + f64(shared_w_1508))):0.0);
if(!(truth((($logical8415=($logical8414=($logical8413=shared_l_1520,truth($logical8413)?$logical8413:shared_r_1522),truth($logical8414)?$logical8414:shared_u_1524),truth($logical8415)?$logical8415:shared_d_1526)))))continue;
let shared_col_1528:f64=shared_c_1503((f64(this.v_x0) + f64(shared_x_1516)),(f64(this.v_y0) + f64(shared_y_1514)),(f64(((truth(shared_l_1520)?1.0:0.0))) - f64(((truth(shared_r_1522)?1.0:0.0)))),(f64(((truth(shared_u_1524)?1.0:0.0))) - f64(((truth(shared_d_1526)?1.0:0.0)))));
if(truth(shared_col_1528))((($store8416(this.v_c,shared_i_1518,shared_col_1528)) , ($store8417(this.v_a,shared_i_1518,shared_a_1504))) , ($store8418(this.v_tag,shared_i_1518,255.0)));}}}}
recolor(shared_fn_1535:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)>(0)):void{{let shared_i_1537:f64=0.0;for(;(shared_i_1537 < f64((f64(this.v_w) * f64(this.v_h))));shared_i_1537++){if(!(truth($get8419(this.v_c,shared_i_1537))))continue;
$store8424(this.v_c,shared_i_1537,($logical8423=shared_fn_1535((f64(this.v_x0) + f64(((f64(shared_i_1537) % f64(this.v_w))))),(f64(this.v_y0) + f64((f64(i32(i64(((f64(shared_i_1537) / f64(this.v_w)))))|i32(i64(0.0)))))),$get8420(this.v_c,shared_i_1537),$get8421(this.v_a,shared_i_1537),$get8422(this.v_tag,shared_i_1537)),truth($logical8423)?$logical8423:0.0));}}}
draw(shared_p_1546:Writer=changetype<Writer>(0),shared_fade_1547:f64=1.0,shared_dx_1548:f64=0.0,shared_dy_1549:f64=0.0):void{let shared_X_1551:f64=(f64(this.v_x0) + f64(round(shared_dx_1548)));let shared_Y_1553:f64=(f64(this.v_y0) + f64(round(shared_dy_1549)));
{let shared_y_1555:f64=0.0;for(;(shared_y_1555 < f64(this.v_h));shared_y_1555++){let shared_x_1557:f64=0.0;for(;(shared_x_1557 < f64(this.v_w));shared_x_1557++){let shared_i_1559:f64=(f64((f64(shared_y_1555) * f64(this.v_w))) + f64(shared_x_1557));let shared_c_1561:f64=$get8425(this.v_c,shared_i_1559);
if(!(truth(shared_c_1561)))continue;
let shared_a_1563:f64=$get8426(this.v_a,shared_i_1559);
if((shared_a_1563 >= f64(0.999)))shared_p_1546.dot((f64(shared_X_1551) + f64(shared_x_1557)),(f64(shared_Y_1553) + f64(shared_y_1555)),shared_c_1561,shared_fade_1547);else shared_p_1546.blend((f64(shared_X_1551) + f64(shared_x_1557)),(f64(shared_Y_1553) + f64(shared_y_1555)),shared_c_1561,(f64(shared_a_1563) * f64(shared_fade_1547)));}}}}
clear():Record1632{this.v_c.fill(colorBits(0.0));
this.v_tag.fill(u8(0.0));
(this.v_d = null);
return this;
return changetype<Record1632>(0);}}
class Record7195{v_x:f64=NaN;v_y:f64=NaN;v_dart:f64=NaN;}
class Record1859{v_palette:Array<f64>=changetype<Array<f64>>(0);v_stripe:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record2483|null>=changetype<Array<Record2483|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2448=$object8445()){(this.v_list = []);
(this.v_ground = ($nullish8446=support_opts_625.v_ground,($nullish8446==null?(support_fn628):$nullish8446)));}
add(support_b_635:Record2483|null=changetype<Record2483>(0)):void{let support_life_637:f64=($nullish8428=support_b_635!.v_life,(isNaN($nullish8428)?1.0:$nullish8428));
this.v_list.push($object8429(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2483|null=$get8431(this.v_list,support_i_649);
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
if(($logical8433=($logical8432=(support_b_651!.v_g <= f64(0.0)),$logical8432?true:(support_b_651!.v_y < f64(support_floor_653))),$logical8433?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical8434=(support_b_651!.v_bounce > f64(0.0)),$logical8434?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items8435=this.v_list;for(let $i8436:i32=0;$i8436<$items8435.length;$i8436++){let support_b_663:Record2483|null=$items8435[$i8436];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array8438(((($nullish8439=support_b_663!.v_ramp,($nullish8439==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish8439))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get8440(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get8441(support_R_673,(f64(support_n_675) - f64(1.0))):$get8442(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get8443(support_R_673,(f64(support_n_675) - f64(3.0))):$get8444(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2426{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2438{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1348{v_ax:f64=NaN;v_ay:f64=NaN;v_sx:f64=NaN;v_sy:f64=NaN;v_rot:f64=NaN;v_flip:bool=false;has_v_flip:bool=false;}
class Record5167{}
class Record2483{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2448{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical8194:bool=false;
let $logical8203:f64=NaN;
let $logical8204:f64=NaN;
let $logical8223:bool=false;
let $nullish8231:f64=NaN;
let $nullish8232:f64=NaN;
let $logical8233:bool=false;
let $logical8234:bool=false;
let $logical8235:bool=false;
let $logical8236:bool=false;
let $logical8238:bool=false;
let $logical8240:bool=false;
let $logical8241:bool=false;
let $logical8246:bool=false;
let $logical8251:bool=false;
let $logical8255:bool=false;
let $logical8256:bool=false;
let $logical8257:bool=false;
let $logical8259:bool=false;
let $logical8270:bool=false;
let $logical8271:bool=false;
let $logical8272:bool=false;
let $logical8273:bool=false;
let $logical8274:bool=false;
let $logical8277:bool=false;
let $logical8290:bool=false;
let $logical8315:bool=false;
let $logical8316:bool=false;
let $logical8317:bool=false;
let $logical8318:bool=false;
let $logical8325:bool=false;
let $logical8326:bool=false;
let $logical8353:bool=false;
let $logical8354:bool=false;
let $logical8356:bool=false;
let $logical8359:bool=false;
let $logical8360:bool=false;
let $logical8361:bool=false;
let $logical8363:bool=false;
let $logical8365:bool=false;
let $logical8367:bool=false;
let $logical8369:bool=false;
let $logical8376:bool=false;
let $logical8378:bool=false;
let $logical8380:f64=NaN;
let $logical8385:f64=NaN;
let $logical8387:bool=false;
let $logical8391:bool=false;
let $logical8393:bool=false;
let $logical8395:bool=false;
let $logical8397:bool=false;
let $logical8398:f64=NaN;
let $logical8399:f64=NaN;
let $logical8400:f64=NaN;
let $logical8406:bool=false;
let $logical8408:bool=false;
let $logical8410:bool=false;
let $logical8412:bool=false;
let $logical8413:f64=NaN;
let $logical8414:f64=NaN;
let $logical8415:f64=NaN;
let $logical8423:f64=NaN;
let $nullish8428:f64=NaN;
let $logical8432:bool=false;
let $logical8433:bool=false;
let $logical8434:bool=false;
let $nullish8437:Array<f64>=changetype<Array<f64>>(0);
let $nullish8439:Array<f64>=changetype<Array<f64>>(0);
let $nullish8446:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_back_1812:bool=false;
let scene_g_1801:Record1632=changetype<Record1632>(0);
let scene_Sp_1799:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1797:Array<f64>=changetype<Array<f64>>(0);
let scene_t_1795:f64=NaN;
let scene_p_1791:Writer=changetype<Writer>(0);
let scene_ta_1700:f64=NaN;
let scene_tb_1698:f64=NaN;
let scene_hh_1674:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_prof_1667:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_bend_1660:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_amp_1658:f64=NaN;
let scene_w_1656:f64=NaN;
let scene_H_1652:f64=NaN;
let scene_L_1650:f64=NaN;
let scene_Sp_1644:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1643:Array<f64>=changetype<Array<f64>>(0);
let shared_sn_1394:f64=NaN;
let shared_cs_1392:f64=NaN;
let shared_col_1377:((a0:string)=>f64)=changetype<((a0:string)=>f64)>(0);
let shared_W_1373:f64=NaN;
let shared_H_1371:f64=NaN;
let shared_flip_1369:bool=false;
let shared_sy_1365:f64=NaN;
let shared_sx_1363:f64=NaN;
let shared_ay_1361:f64=NaN;
let shared_ax_1359:f64=NaN;
let shared_Y_1357:f64=NaN;
let shared_X_1356:f64=NaN;
let shared_pal_1355:Array<f64>=changetype<Array<f64>>(0);
let shared_rows_1354:Array<string>=changetype<Array<string>>(0);
let shared_n_1318:f64=NaN;
let shared_a_1303:f64=NaN;
let shared_c_1302:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_pts_1301:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_n_1267:f64=NaN;
let shared_a_1252:f64=NaN;
let shared_c_1251:f64=NaN;
let shared_pts_1250:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_y_1230:f64=NaN;
let shared_x_1228:f64=NaN;
let shared_rr_1226:f64=NaN;
let shared_u_1224:f64=NaN;
let shared_a_1206:f64=NaN;
let shared_c_1205:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_y_1182:f64=NaN;
let shared_x_1180:f64=NaN;
let shared_rr_1178:f64=NaN;
let shared_u_1176:f64=NaN;
let shared_a_1158:f64=NaN;
let shared_c_1157:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_y_1134:f64=NaN;
let shared_x_1132:f64=NaN;
let shared_rr_1130:f64=NaN;
let shared_a_1110:f64=NaN;
let shared_c_1109:f64=NaN;
let shared_y_1086:f64=NaN;
let shared_x_1084:f64=NaN;
let shared_rr_1082:f64=NaN;
let shared_a_1062:f64=NaN;
let shared_c_1061:f64=NaN;
let shared_a_994:f64=NaN;
let shared_c_993:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_ry_992:f64=NaN;
let shared_rx_991:f64=NaN;
let shared_cy_990:f64=NaN;
let shared_cx_989:f64=NaN;
let shared_a_964:f64=NaN;
let shared_c_963:f64=NaN;
let shared_ry_962:f64=NaN;
let shared_rx_961:f64=NaN;
let shared_cy_960:f64=NaN;
let shared_cx_959:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical8194=(numbers_t_415 <= f64(numbers_t0_416)),$logical8194?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array8195((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object8196()):Array<Array<f64>|null>{const $bind8197:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind8197.v_jag)?0.22:$bind8197.v_jag);let shape_depth_485:f64=(isNaN($bind8197.v_depth)?5.0:$bind8197.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get8198(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind8200:Array<f64>|null=$get8199(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind8200![0];let shape_ay_498:f64=$bind8200![1];const $bind8202:Array<f64>|null=$get8201(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind8202![0];let shape_by_503:f64=$bind8202![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push8206(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical8203=shape_L_509,truth($logical8203)?$logical8203:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical8204=shape_L_509,truth($logical8204)?$logical8204:1.0)))))) * f64(shape_off_511))))],$get8205(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object8207()):Array<Array<Array<f64>|null>>{const $bind8208:Record514=$arg2;let shape_count_521:f64=(isNaN($bind8208.v_count)?3.0:$bind8208.v_count);let shape_len_523:f64=(isNaN($bind8208.v_len)?20.0:$bind8208.v_len);let shape_jag_525:f64=(isNaN($bind8208.v_jag)?0.3:$bind8208.v_jag);let shape_spread_527:f64=(isNaN($bind8208.v_spread)?0.9:$bind8208.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind8210:Array<f64>|null=$get8209(shape_path_519,shape_i_533);let shape_x_536:f64=$bind8210![0];let shape_y_538:f64=$bind8210![1];const $bind8212:Array<f64>|null=$get8211(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind8212![0];let shape_py_543:f64=$bind8212![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object8213(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from8218(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array8220((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get8221(support_R_707,(f64(support_n_709) - f64(2.0))):$get8222(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical8223=(support_r_739 <= f64(0.0)),$logical8223?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array8224((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get8225(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get8226(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get8227(support_R_750,(f64(support_n_752) - f64(3.0))):$get8228(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record3269=$object8229()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array8230((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish8231=support_opts_786.v_a,(isNaN($nullish8231)?1.0:$nullish8231));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish8232=support_opts_786.v_glint,(isNaN($nullish8232)?-(1.0):$nullish8232));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical8236=($logical8234=($logical8233=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical8233?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical8234?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical8236?true:(($logical8235=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical8235?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get8237(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical8238=(support_glint_805 >= f64(0.0)),$logical8238?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get8239(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical8241=($logical8240=(support_u_816 >= f64(0.0)),$logical8240?(support_u_816 <= f64(1.0)):false),$logical8241?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn844(shared_t_845:f64=NaN,shared_D_846:f64=NaN,shared_seed_847:f64=1.0):f64{return wrap((f64(shared_t_845) + f64((f64((f64(((f64(shared_seed_847) - f64(1.0)))) * f64(0.618))) * f64(shared_D_846)))),shared_D_846);
return NaN;}
function shared_fn970(shared_x_971:f64=NaN,shared_y_972:f64=NaN,shared_o_973:Record3749=changetype<Record3749>(0)):f64{let shared_nx_975:f64=(f64(((f64(shared_x_971) - f64(shared_cx_959)))) / f64(shared_rx_961));let shared_ny_977:f64=(f64(((f64(shared_y_972) - f64(shared_cy_960)))) / f64(shared_ry_962));
if(((f64((f64(shared_nx_975) * f64(shared_nx_975))) + f64((f64(shared_ny_977) * f64(shared_ny_977)))) > f64(1.0)))return 0.0;
(shared_o_973.v_a = shared_a_964);
return shared_c_963;
return NaN;}
function shared_fn1000(shared_x_1001:f64=NaN,shared_y_1002:f64=NaN,shared_o_1003:Record3749=changetype<Record3749>(0)):f64{let shared_nx_1005:f64=(f64(((f64(shared_x_1001) - f64(shared_cx_989)))) / f64(shared_rx_991));let shared_ny_1007:f64=(f64(((f64(shared_y_1002) - f64(shared_cy_990)))) / f64(shared_ry_992));
if(((f64((f64(shared_nx_1005) * f64(shared_nx_1005))) + f64((f64(shared_ny_1007) * f64(shared_ny_1007)))) > f64(1.0)))return 0.0;
(shared_o_1003.v_a = shared_a_994);
return shared_c_993(shared_nx_1005,shared_ny_1007);
return NaN;}
function shared_fn1092(shared_px_1093:f64=NaN,shared_py_1094:f64=NaN,shared_o_1095:Record3749=changetype<Record3749>(0)):f64{let shared_d_1097:f64=(f64(hypot((f64(shared_px_1093) - f64(shared_x_1084)),(f64(shared_py_1094) - f64(shared_y_1086)))) / f64(shared_rr_1082));
(shared_o_1095.v_a = shared_a_1062);
return ((shared_d_1097 > f64(1.0))?0.0:shared_c_1061);
return NaN;}
function shared_fn1140(shared_px_1141:f64=NaN,shared_py_1142:f64=NaN,shared_o_1143:Record3749=changetype<Record3749>(0)):f64{let shared_d_1145:f64=(f64(hypot((f64(shared_px_1141) - f64(shared_x_1132)),(f64(shared_py_1142) - f64(shared_y_1134)))) / f64(shared_rr_1130));
(shared_o_1143.v_a = shared_a_1110);
return ((shared_d_1145 > f64(1.0))?0.0:shared_c_1109);
return NaN;}
function shared_fn1188(shared_px_1189:f64=NaN,shared_py_1190:f64=NaN,shared_o_1191:Record3749=changetype<Record3749>(0)):f64{let shared_d_1193:f64=(f64(hypot((f64(shared_px_1189) - f64(shared_x_1180)),(f64(shared_py_1190) - f64(shared_y_1182)))) / f64(shared_rr_1178));
(shared_o_1191.v_a = shared_a_1158);
return ((shared_d_1193 > f64(1.0))?0.0:shared_c_1157(shared_u_1176,shared_d_1193));
return NaN;}
function shared_fn1236(shared_px_1237:f64=NaN,shared_py_1238:f64=NaN,shared_o_1239:Record3749=changetype<Record3749>(0)):f64{let shared_d_1241:f64=(f64(hypot((f64(shared_px_1237) - f64(shared_x_1228)),(f64(shared_py_1238) - f64(shared_y_1230)))) / f64(shared_rr_1226));
(shared_o_1239.v_a = shared_a_1206);
return ((shared_d_1241 > f64(1.0))?0.0:shared_c_1205(shared_u_1224,shared_d_1241));
return NaN;}
function shared_fn1273(shared_x_1274:f64=NaN,shared_y_1275:f64=NaN,shared_o_1276:Record3749=changetype<Record3749>(0)):f64{let shared_inside_1278:bool=false;
{let shared_i_1280:f64=0.0;let shared_j_1282:f64=(f64(shared_n_1267) - f64(1.0));for(;(shared_i_1280 < f64(shared_n_1267));(shared_j_1282 = shared_i_1280++)){const $bind8243:Array<f64>|null=$get8242(shared_pts_1250,shared_i_1280);let shared_xi_1285:f64=$bind8243![0];let shared_yi_1287:f64=$bind8243![1];const $bind8245:Array<f64>|null=$get8244(shared_pts_1250,shared_j_1282);let shared_xj_1290:f64=$bind8245![0];let shared_yj_1292:f64=$bind8245![1];
if(($logical8246=((shared_yi_1287 > f64(shared_y_1275)) != (shared_yj_1292 > f64(shared_y_1275))),$logical8246?(shared_x_1274 < f64((f64((f64(((f64(((f64(shared_xj_1290) - f64(shared_xi_1285)))) * f64(((f64(shared_y_1275) - f64(shared_yi_1287))))))) / f64(((f64(shared_yj_1292) - f64(shared_yi_1287)))))) + f64(shared_xi_1285)))):false))(shared_inside_1278 = !(shared_inside_1278));}}
(shared_o_1276.v_a = shared_a_1252);
return (shared_inside_1278?(shared_c_1251):0.0);
return NaN;}
function shared_fn1324(shared_x_1325:f64=NaN,shared_y_1326:f64=NaN,shared_o_1327:Record3749=changetype<Record3749>(0)):f64{let shared_inside_1329:bool=false;
{let shared_i_1331:f64=0.0;let shared_j_1333:f64=(f64(shared_n_1318) - f64(1.0));for(;(shared_i_1331 < f64(shared_n_1318));(shared_j_1333 = shared_i_1331++)){const $bind8248:Array<f64>|null=$get8247(shared_pts_1301,shared_i_1331);let shared_xi_1336:f64=$bind8248![0];let shared_yi_1338:f64=$bind8248![1];const $bind8250:Array<f64>|null=$get8249(shared_pts_1301,shared_j_1333);let shared_xj_1341:f64=$bind8250![0];let shared_yj_1343:f64=$bind8250![1];
if(($logical8251=((shared_yi_1338 > f64(shared_y_1326)) != (shared_yj_1343 > f64(shared_y_1326))),$logical8251?(shared_x_1325 < f64((f64((f64(((f64(((f64(shared_xj_1341) - f64(shared_xi_1336)))) * f64(((f64(shared_y_1326) - f64(shared_yi_1338))))))) / f64(((f64(shared_yj_1343) - f64(shared_yi_1338)))))) + f64(shared_xi_1336)))):false))(shared_inside_1329 = !(shared_inside_1329));}}
(shared_o_1327.v_a = shared_a_1303);
return (shared_inside_1329?(shared_c_1302(shared_x_1325,shared_y_1326)):0.0);
return NaN;}
function shared_fn1381(shared_ch_1382:string=""):f64{return (isNaN($get8253(shared_pal_1355,shared_ch_1382))?0.0:hex($get8254(shared_pal_1355,shared_ch_1382)));
return NaN;}
function shared_fn1401(shared_x_1402:f64=NaN,shared_y_1403:f64=NaN,$arg2:Record3749=changetype<Record3749>(0)):f64{let shared_dx_1405:f64=(f64(shared_x_1402) - f64(shared_X_1356));let shared_dy_1407:f64=(f64(shared_y_1403) - f64(shared_Y_1357));let shared_u_1409:f64=(f64(((f64((f64(shared_dx_1405) * f64(shared_cs_1392))) + f64((f64(shared_dy_1407) * f64(shared_sn_1394)))))) / f64(shared_sx_1363));let shared_v_1411:f64=(f64(((f64((f64(-(shared_dx_1405)) * f64(shared_sn_1394))) + f64((f64(shared_dy_1407) * f64(shared_cs_1392)))))) / f64(shared_sy_1365));
let shared_q_1413:f64=Math.floor((f64(shared_ax_1359) + f64(shared_u_1409)));let shared_r_1415:f64=Math.floor((f64(shared_ay_1361) + f64(shared_v_1411)));
if(($logical8257=($logical8256=($logical8255=(shared_q_1413 < f64(0.0)),$logical8255?true:(shared_r_1415 < f64(0.0))),$logical8256?true:(shared_q_1413 >= f64(shared_W_1373))),$logical8257?true:(shared_r_1415 >= f64(shared_H_1371))))return 0.0;
if(shared_flip_1369)(shared_q_1413 = (f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_q_1413)));
let shared_ch_1417:string=$get8258(shared_rows_1354,shared_r_1415)[i32(shared_q_1413)];
return (($logical8259=(shared_ch_1417 == "."),$logical8259?true:(shared_ch_1417 == " "))?0.0:shared_col_1377(shared_ch_1417));
return NaN;}
function shared_bubble_836(shared_p_1578:Writer=changetype<Writer>(0),shared_cx_1579:f64=NaN,shared_cy_1580:f64=NaN,shared_r_1581:f64=NaN,shared_cols_1582:Array<f64>=changetype<Array<f64>>(0),shared_a_1583:f64=1.0,shared_wob_1584:f64=0.0):void{const $bind8260:Array<f64>=shared_cols_1582;let shared_HI_1587:f64=$bind8260[0];let shared_LIT_1589:f64=$bind8260[1];let shared_RIM_1591:f64=$bind8260[2];let shared_SHADE_1593:f64=$bind8260[3];
if((shared_r_1581 < f64(0.9)))return shared_p_1578.dot(shared_cx_1579,shared_cy_1580,((shared_r_1581 < f64(0.7))?shared_RIM_1591:shared_LIT_1589),shared_a_1583);
if((shared_r_1581 < f64(1.5))){let shared_px_1595:f64=Math.floor(shared_cx_1579);let shared_py_1597:f64=Math.floor(shared_cy_1580);
shared_p_1578.dot(shared_px_1595,shared_py_1597,shared_HI_1587,shared_a_1583);
shared_p_1578.dot((f64(shared_px_1595) + f64(1.0)),shared_py_1597,shared_LIT_1589,shared_a_1583);
shared_p_1578.dot(shared_px_1595,(f64(shared_py_1597) + f64(1.0)),shared_RIM_1591,shared_a_1583);
shared_p_1578.dot((f64(shared_px_1595) + f64(1.0)),(f64(shared_py_1597) + f64(1.0)),shared_SHADE_1593,shared_a_1583);
shared_p_1578.glow((f64(shared_cx_1579) + f64(0.5)),(f64(shared_cy_1580) + f64(0.5)),3.0,shared_LIT_1589,(f64(0.12) * f64(shared_a_1583)));
return;}
let shared_rx_1599:f64=(f64(shared_r_1581) * f64(((f64(1.0) + f64(shared_wob_1584)))));let shared_ry_1601:f64=(f64(shared_r_1581) * f64(((f64(1.0) - f64(shared_wob_1584)))));
{let shared_y_1603:f64=Math.floor((f64((f64(shared_cy_1580) - f64(shared_ry_1601))) - f64(1.0)));for(;(shared_y_1603 <= f64(Math.ceil((f64((f64(shared_cy_1580) + f64(shared_ry_1601))) + f64(1.0)))));shared_y_1603++){let shared_x_1605:f64=Math.floor((f64((f64(shared_cx_1579) - f64(shared_rx_1599))) - f64(1.0)));for(;(shared_x_1605 <= f64(Math.ceil((f64((f64(shared_cx_1579) + f64(shared_rx_1599))) + f64(1.0)))));shared_x_1605++){let shared_dx_1607:f64=(f64(((f64((f64(shared_x_1605) + f64(0.5))) - f64(shared_cx_1579)))) / f64(shared_rx_1599));let shared_dy_1609:f64=(f64(((f64((f64(shared_y_1603) + f64(0.5))) - f64(shared_cy_1580)))) / f64(shared_ry_1601));let shared_d_1611:f64=(f64(Math.sqrt((f64((f64(shared_dx_1607) * f64(shared_dx_1607))) + f64((f64(shared_dy_1609) * f64(shared_dy_1609)))))) * f64(shared_r_1581));
if((shared_d_1611 > f64((f64(shared_r_1581) + f64(0.5)))))continue;
let shared_l_1613:f64=(f64((f64(((f64(-(shared_dx_1607)) - f64(shared_dy_1609)))) / f64(Math.SQRT2))) / f64(Math.max(0.01,(f64(shared_d_1611) / f64(shared_r_1581)))));
if((shared_d_1611 > f64((f64(shared_r_1581) - f64(0.6)))))shared_p_1578.dot(shared_x_1605,shared_y_1603,((shared_l_1613 > f64(0.45))?shared_LIT_1589:((shared_l_1613 < f64(-(0.55)))?shared_SHADE_1593:shared_RIM_1591)),shared_a_1583);}}}
let shared_hx_1615:f64=round((f64(shared_cx_1579) - f64((f64(shared_rx_1599) * f64(0.45)))));let shared_hy_1617:f64=round((f64(shared_cy_1580) - f64((f64(shared_ry_1601) * f64(0.45)))));
shared_p_1578.dot(shared_hx_1615,shared_hy_1617,shared_HI_1587,shared_a_1583);
if((shared_r_1581 >= f64(2.5)))(shared_p_1578.dot((f64(shared_hx_1615) + f64(1.0)),shared_hy_1617,shared_LIT_1589,shared_a_1583) , shared_p_1578.dot(shared_hx_1615,(f64(shared_hy_1617) + f64(1.0)),shared_LIT_1589,shared_a_1583));
if((shared_r_1581 >= f64(2.0)))shared_p_1578.dot(round((f64(shared_cx_1579) + f64((f64(shared_rx_1599) * f64(0.5))))),round((f64(shared_cy_1580) + f64((f64(shared_ry_1601) * f64(0.5))))),shared_LIT_1589,shared_a_1583);
shared_p_1578.glow(shared_cx_1579,shared_cy_1580,(f64((f64(shared_r_1581) * f64(2.4))) + f64(2.0)),shared_RIM_1591,(f64(0.14) * f64(shared_a_1583)));}
function scene_fish_1619(scene_g_1642:Record1632=changetype<Record1632>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),scene_s_1645:f64=NaN,scene_t_1646:f64=NaN,scene_ph_1647:f64=NaN,scene_dart_1648:f64=NaN):void{scene_C_1643=$arg1;scene_Sp_1644=$arg2;scene_g_1642.clear();
scene_L_1650=(f64(15.0) * f64(scene_s_1645));scene_H_1652=(f64(8.0) * f64(scene_s_1645));let scene_beats_1654:f64=(f64(12.0) + f64((((scene_dart_1648 > f64(0.0))?6.0:0.0))));scene_w_1656=(f64((f64((f64(((f64(scene_t_1646) / f64(scene_D_1627)))) * f64(TAU))) * f64(scene_beats_1654))) + f64((f64(scene_ph_1647) * f64(TAU))));
scene_amp_1658=(f64(((f64(1.3) + f64((f64(1.2) * f64(scene_dart_1648)))))) * f64(scene_s_1645));scene_bend_1660=scene_fn1664;
scene_prof_1667=scene_fn1671;
scene_hh_1674=scene_fn1678;
scene_g_1642.shade(-(scene_L_1650),-(scene_H_1652),0.0,scene_H_1652,scene_fn1685);
scene_tb_1698=scene_bend_1660(1.0);scene_ta_1700=(f64(Math.atan((f64((f64((f64(scene_amp_1658) * f64(1.8))) * f64(0.9))) * f64(cos((f64(scene_w_1656) - f64(4.0))))))) * f64(0.8));let scene_TL_1702:f64=(f64(6.0) * f64(scene_s_1645));let scene_hb_1704:f64=scene_hh_1674(1.0);
let scene_rot_1706:((a0:f64,a1:f64)=>Array<f64>|null)=scene_fn1711;
scene_g_1642.poly_F([scene_rot_1706(-(0.5),-(scene_hb_1704)),scene_rot_1706(scene_TL_1702,(f64(-(scene_hb_1704)) - f64((f64(3.4) * f64(scene_s_1645))))),scene_rot_1706((f64(scene_TL_1702) * f64(0.62)),0.0),scene_rot_1706(scene_TL_1702,(f64(scene_hb_1704) + f64((f64(3.4) * f64(scene_s_1645))))),scene_rot_1706(-(0.5),scene_hb_1704)],scene_fn1718,0.88);
let scene_d0_1722:f64=0.34;let scene_d1_1724:f64=0.66;
scene_g_1642.poly_F([[(f64(-(scene_d0_1722)) * f64(scene_L_1650)),(f64((f64(scene_bend_1660(scene_d0_1722)) - f64(scene_hh_1674(scene_d0_1722)))) + f64(0.5))],[(f64(-(((f64(scene_d0_1722) + f64(0.08))))) * f64(scene_L_1650)),(f64((f64(scene_bend_1660(scene_d0_1722)) - f64(scene_hh_1674(scene_d0_1722)))) - f64((f64(3.6) * f64(scene_s_1645))))],[(f64(-(scene_d1_1724)) * f64(scene_L_1650)),(f64((f64(scene_bend_1660(scene_d1_1724)) - f64(scene_hh_1674(scene_d1_1724)))) + f64(0.5))]],scene_fn1728,0.85);
let scene_pf_1731:f64=(f64(sin((f64(scene_w_1656) * f64(0.5)))) * f64(1.2));
scene_g_1642.set((f64(-(0.34)) * f64(scene_L_1650)),(f64((f64(scene_bend_1660(0.34)) + f64((f64(1.5) * f64(scene_s_1645))))) + f64((f64(scene_pf_1731) * f64(0.3)))),$get8261(scene_C_1643,4.0),0.85);
scene_g_1642.set((f64((f64(-(0.34)) * f64(scene_L_1650))) - f64(1.0)),(f64((f64(scene_bend_1660(0.34)) + f64((f64(2.0) * f64(scene_s_1645))))) + f64((f64(scene_pf_1731) * f64(0.6)))),$get8262(scene_C_1643,4.0),0.85);
{let scene_y_1733:f64=-(2.0);for(;(scene_y_1733 <= f64(1.0));scene_y_1733++)scene_g_1642.set((f64(-(0.26)) * f64(scene_L_1650)),(f64(scene_bend_1660(0.26)) + f64((f64(scene_y_1733) * f64(scene_s_1645)))),$get8263(scene_C_1643,2.0));}
let scene_ex_1735:f64=(f64((f64(-(0.13)) * f64(scene_L_1650))) - f64(1.0));let scene_ey_1737:f64=(f64(scene_bend_1660(0.13)) - f64((f64(0.25) * f64(scene_H_1652))));
scene_g_1642.set(scene_ex_1735,scene_ey_1737,$get8264(scene_C_1643,0.0));
scene_g_1642.set((f64(scene_ex_1735) + f64(1.0)),scene_ey_1737,$get8265(scene_C_1643,0.0));
scene_g_1642.set(scene_ex_1735,(f64(scene_ey_1737) + f64(1.0)),$get8266(scene_C_1643,1.0));
scene_g_1642.set((f64(scene_ex_1735) + f64(1.0)),(f64(scene_ey_1737) + f64(1.0)),$get8267(scene_C_1643,0.0));
scene_g_1642.set((f64(scene_ex_1735) + f64(1.0)),scene_ey_1737,$get8268(scene_C_1643,6.0));
scene_g_1642.outline_N($get8269(scene_C_1643,0.0));}
function scene_fn1664(scene_u_1665:f64=NaN):f64{return (f64((f64(scene_amp_1658) * f64(pow(scene_u_1665,1.8)))) * f64(sin((f64(scene_w_1656) - f64((f64(4.0) * f64(scene_u_1665)))))));
return NaN;}
function scene_fn1671(scene_u_1672:f64=NaN):f64{return (((scene_u_1672 < f64(0.3))?Math.sqrt((f64(scene_u_1672) / f64(0.3))):(f64(1.0) - f64((f64(pow(((f64(((f64(scene_u_1672) - f64(0.3)))) / f64(0.7))),1.5)) * f64(0.72))))));
return NaN;}
function scene_fn1678(scene_u_1679:f64=NaN):f64{return (f64(((f64(scene_H_1652) / f64(2.0)))) * f64(scene_prof_1667(scene_u_1679)));
return NaN;}
function scene_fn1685(scene_x_1686:f64=NaN,scene_y_1687:f64=NaN,scene_o_1688:Record3749=changetype<Record3749>(0)):f64{let scene_u_1690:f64=(f64(-(scene_x_1686)) / f64(scene_L_1650));let scene_dy_1692:f64=(f64(scene_y_1687) - f64(scene_bend_1660(scene_u_1690)));let scene_h_1694:f64=scene_hh_1674(scene_u_1690);
if(($logical8271=($logical8270=(scene_u_1690 < f64(0.0)),$logical8270?true:(scene_u_1690 > f64(1.0))),$logical8271?true:(Math.abs(scene_dy_1692) > f64(scene_h_1694))))return 0.0;
let scene_v_1696:f64=(f64(scene_dy_1692) / f64(scene_h_1694));
if(($logical8274=($logical8273=($logical8272=(scene_v_1696 > f64(-(0.12))),$logical8272?(scene_v_1696 < f64(0.12)):false),$logical8273?(scene_u_1690 > f64(0.22)):false),$logical8274?(scene_u_1690 < f64(0.92)):false))return ((scene_u_1690 < f64(0.3))?$get8275(scene_Sp_1644,1.0):$get8276(scene_Sp_1644,((scene_v_1696 < f64(0.0))?2.0:1.0)));
if((scene_v_1696 < f64(-(0.6))))return (($logical8277=(scene_u_1690 < f64(0.5)),$logical8277?(scene_v_1696 < f64(-(0.8))):false)?$get8278(scene_C_1643,3.0):$get8279(scene_C_1643,2.0));
if((scene_v_1696 < f64(-(0.12))))return $get8280(scene_C_1643,3.0);
if((scene_v_1696 < f64(0.5)))return $get8281(scene_C_1643,4.0);
return ((scene_v_1696 > f64(0.86))?$get8282(scene_C_1643,4.0):$get8283(scene_C_1643,5.0));
return NaN;}
function scene_fn1711(scene_dx_1712:f64=NaN,scene_dy_1713:f64=NaN):Array<f64>|null{return [-(((f64((f64(scene_L_1650) + f64((f64(scene_dx_1712) * f64(cos(scene_ta_1700)))))) - f64((f64(scene_dy_1713) * f64(sin(scene_ta_1700))))))),(f64((f64(scene_tb_1698) + f64((f64(scene_dx_1712) * f64(sin(scene_ta_1700)))))) + f64((f64(scene_dy_1713) * f64(cos(scene_ta_1700)))))];
return changetype<Array<f64>>(0);}
function scene_fn1718(scene_x_1719:f64=NaN,scene_y_1720:f64=NaN):f64{return (((scene_y_1720 < f64((f64(scene_tb_1698) - f64(1.0))))?$get8284(scene_C_1643,4.0):$get8285(scene_C_1643,3.0)));
return NaN;}
function scene_fn1728(scene_x_1729:f64=NaN,$arg1:f64=NaN):f64{return ((truth((f64(round(scene_x_1729)) % f64(2.0)))?$get8286(scene_C_1643,3.0):$get8287(scene_C_1643,4.0)));
return NaN;}
function scene_place_1621(scene_f_1744:Array<f64>|null=changetype<Array<f64>>(0),scene_i_1745:f64=NaN,scene_t_1746:f64=NaN):Record7195{const $bind8288:Array<f64>|null=scene_f_1744;let scene_bx_1749:f64=$bind8288![0];let scene_by_1751:f64=$bind8288![1];let scene_ph_1753:f64=$bind8288![4];let scene_a_1755:f64=(f64(((f64(scene_t_1746) / f64(scene_D_1627)))) * f64(TAU));
let scene_dt_1757:f64=wrap((f64(scene_t_1746) - f64((f64(((f64((f64(scene_i_1745) * f64(0.71))) * f64(scene_D_1627)))) % f64(scene_D_1627)))),scene_D_1627);let scene_dart_1759:f64=((scene_i_1745 == 4.0)?(((scene_dt_1757 < f64(0.25))?ease_outCubic((f64(scene_dt_1757) / f64(0.25))):((scene_dt_1757 < f64(1.6))?(f64(1.0) - f64(ease_inOutSine((f64(((f64(scene_dt_1757) - f64(0.25)))) / f64(1.35))))):0.0))):0.0);
return $object8289((f64((f64(scene_bx_1749) + f64((f64(3.0) * f64(sin((f64(scene_a_1755) + f64((f64(scene_ph_1753) * f64(TAU)))))))))) + f64((f64(8.0) * f64(scene_dart_1759)))),(f64(scene_by_1751) + f64((f64(1.8) * f64(sin((f64((f64(2.0) * f64(scene_a_1755))) + f64((f64(scene_ph_1753) * f64(5.0))))))))),(($logical8290=(scene_i_1745 == 4.0),$logical8290?(scene_dt_1757 < f64(0.6)):false)?(f64(1.0) - f64((f64(scene_dt_1757) / f64(0.6)))):0.0));
return changetype<Record7195>(0);}
function scene_caustics_1623(scene_p_1765:Writer=changetype<Writer>(0),scene_C_1766:Array<f64>=changetype<Array<f64>>(0),scene_t_1767:f64=NaN):void{let scene_a_1769:f64=(f64(((f64(scene_t_1767) / f64(scene_D_1627)))) * f64(TAU));
{let scene_y_1771:f64=-(38.0);for(;(scene_y_1771 < f64(38.0));scene_y_1771++){let scene_x_1773:f64=-(66.0);for(;(scene_x_1773 < f64(66.0));scene_x_1773++){let scene_fall_1775:f64=(f64(clamp((f64(1.0) - f64(((f64(pow(((f64(scene_x_1773) / f64(64.0))),2.0)) + f64(pow(((f64(scene_y_1771) / f64(40.0))),2.0)))))))) * f64(((f64(0.6) + f64((f64(0.4) * f64(clamp((f64((f64(-(scene_y_1771)) / f64(40.0))) + f64(0.6))))))))));
if((scene_fall_1775 <= f64(0.0)))continue;
let scene_u_1777:f64=(f64((f64(scene_x_1773) * f64(0.16))) + f64((f64(1.9) * f64(sin((f64((f64(scene_y_1771) * f64(0.12))) + f64(scene_a_1769)))))));let scene_v_1779:f64=(f64((f64(scene_y_1771) * f64(0.19))) + f64((f64(1.9) * f64(sin((f64((f64(scene_x_1773) * f64(0.1))) - f64(scene_a_1769)))))));
let scene_n1_1781:f64=(f64(sin(scene_u_1777)) + f64(sin(scene_v_1779)));let scene_sh_1783:f64=(f64(0.75) + f64((f64(0.25) * f64(sin((f64((f64((f64(scene_x_1773) * f64(0.05))) - f64((f64(scene_y_1771) * f64(0.04))))) + f64((f64(2.0) * f64(scene_a_1769)))))))));
let scene_f_1785:f64=(f64((f64(Math.max(0.0,(f64(1.0) - f64((f64(Math.abs(scene_n1_1781)) * f64(5.0)))))) * f64(scene_fall_1775))) * f64(scene_sh_1783));
if((scene_f_1785 > f64(0.55)))scene_p_1765.light(scene_x_1773,scene_y_1771,$get8291(scene_C_1766,4.0),0.3);else if((scene_f_1785 > f64(0.25)))scene_p_1765.light(scene_x_1773,scene_y_1771,$get8292(scene_C_1766,3.0),0.14);}}}}
function scene_draw_1625($arg0:Writer=changetype<Writer>(0),scene_time_1792:f64=NaN,scene_o_1793:Record1859=changetype<Record1859>(0)):void{scene_p_1791=$arg0;scene_t_1795=shared_shift_838(scene_time_1792,scene_D_1627,scene_o_1793.v_seed);scene_C_1797=fit(scene_o_1793.v_palette,7.0);scene_Sp_1799=fit(scene_o_1793.v_stripe,3.0);scene_g_1801=scene_GRID_1629;
{const $items8293=[[-(30.0),10.0,0.0],[14.0,7.0,2.1],[44.0,12.0,4.0]];for(let $i8294:i32=0;$i8294<$items8293.length;$i8294++){const $bind8295:Array<f64>=$items8293[$i8294];let scene_x0_1804:f64=$bind8295[0];let scene_w_1806:f64=$bind8295[1];let scene_ph_1808:f64=$bind8295[2];{let scene_sw_1810:f64=(f64(sin((f64((f64(((f64(scene_t_1795) / f64(scene_D_1627)))) * f64(TAU))) + f64(scene_ph_1808)))) * f64(4.0));
scene_p_1791.glowLine((f64((f64(scene_x0_1804) + f64(scene_sw_1810))) - f64(12.0)),-(40.0),(f64((f64(scene_x0_1804) + f64(scene_sw_1810))) + f64(8.0)),40.0,scene_w_1806,$get8296(scene_C_1797,4.0),0.05);}}}
{const $items8297=[true,false];for(let $i8298:i32=0;$i8298<$items8297.length;$i8298++){scene_back_1812=$items8297[$i8298];$array8299((scene_SCHOOL_1631)!,scene_fn1817);}}
$cycle8300(scene_t_1795,scene_D_1627,9.0,(f64((f64(scene_o_1793.v_seed) * f64(13.0))) + f64(1.0)),scene_fn1834,scene_fn1842);
scene_caustics_1623(scene_p_1791,scene_C_1797,scene_t_1795);
scene_p_1791.glow(0.0,-(8.0),74.0,$get8301(scene_C_1797,2.0),0.2);
scene_p_1791.glow(-(6.0),-(18.0),40.0,$get8302(scene_C_1797,3.0),0.1);}
function scene_fn1817(scene_f_1818:Array<f64>|null=changetype<Array<f64>>(0),scene_i_1819:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):void{if(($get8303(scene_f_1818,3.0) != scene_back_1812))return;
let scene_P_1821:Record7195=scene_place_1621(scene_f_1818,scene_i_1819,scene_t_1795);
scene_fish_1619(scene_g_1801,scene_C_1797,scene_Sp_1799,$get8304(scene_f_1818,2.0),scene_t_1795,$get8305(scene_f_1818,4.0),scene_P_1821.v_dart);
if(scene_back_1812){scene_g_1801.recolor(scene_fn1827);}
scene_g_1801.draw(scene_p_1791,1.0,scene_P_1821.v_x,scene_P_1821.v_y);}
function scene_fn1827(scene_x_1828:f64=NaN,scene_y_1829:f64=NaN,scene_c_1830:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN):f64{return mix(scene_c_1830,$get8306(scene_C_1797,1.0),0.42);
return NaN;}
function scene_fn1834(scene_r_1835:Rng=changetype<Rng>(0)):f64{return scene_r_1835.range(1.6,2.6);
return NaN;}
function scene_fn1842(scene_age_1843:f64=NaN,scene_L_1844:f64=NaN,scene_r_1845:Rng=changetype<Rng>(0),scene_i_1846:f64=NaN):void{let scene_f_1848:Array<f64>|null=$get8307(scene_SCHOOL_1631,(f64(scene_i_1846) % f64(scene_SCHOOL_1631.length)));let scene_P_1850:Record7195=scene_place_1621(scene_f_1848,(f64(scene_i_1846) % f64(scene_SCHOOL_1631.length)),wrap((f64(scene_t_1795) - f64(scene_age_1843)),scene_D_1627));let scene_rad_1852:f64=(f64(scene_r_1845.range(0.6,1.6)) * f64($get8308(scene_f_1848,2.0)));
let scene_ph_1854:f64=(f64(scene_r_1845.next()) * f64(TAU));let scene_x_1856:f64=(f64((f64(scene_P_1850.v_x) + f64(1.0))) + f64((f64(sin((f64((f64(scene_age_1843) * f64(((f64(4.0) + f64((f64(2.0) / f64(scene_rad_1852)))))))) + f64(scene_ph_1854)))) * f64(((f64(0.5) + f64((f64(scene_rad_1852) * f64(0.7)))))))));let scene_y_1858:f64=(f64((f64(scene_P_1850.v_y) - f64(1.0))) - f64((f64(((f64(16.0) + f64((f64(12.0) * f64(scene_rad_1852)))))) * f64(scene_age_1843))));
if((scene_y_1858 < f64(-(38.0))))return;
shared_bubble_836(scene_p_1791,scene_x_1856,scene_y_1858,scene_rad_1852,[$get8309(scene_C_1797,6.0),$get8310(scene_C_1797,5.0),$get8311(scene_C_1797,4.0),$get8312(scene_C_1797,3.0)],Math.min(Math.min(Math.min(1.0,(f64(scene_age_1843) * f64(4.0))),(f64(((f64(scene_L_1844) - f64(scene_age_1843)))) * f64(3.0))),(f64(((f64(scene_y_1858) + f64(38.0)))) / f64(4.0))));}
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
let support_PF_615:Record2426=$object8313(1.0,2.0,4.0);
let support_B_617:Record2438=$object8314(0.0,1.0,2.0);
let shared_shift_838:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn844;
let scene_D_1627:f64=4.8;let scene_GRID_1629:Record1632=new Record1632(-(28.0),-(12.0),34.0,24.0);
let scene_SCHOOL_1631:Array<Array<f64>|null>=[[-(34.0),-(16.0),0.72,true,0.1],[2.0,-(20.0),0.68,true,0.55],[30.0,-(10.0),0.7,true,0.3],[-(22.0),4.0,1.0,false,0.8],[12.0,-(4.0),1.0,false,0.2],[-(40.0),-(2.0),0.95,false,0.45],[26.0,14.0,0.96,false,0.65]];
function $array8195(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object8196():Record473{const r=new Record473();return r;}
function $get8198(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8199(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8201(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8205(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push8206(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object8207():Record514{const r=new Record514();return r;}
function $get8209(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8211(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8213(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object8216(a0:f64):Record2349{const r=new Record2349();r.v_length=a0;return r;}
function $from8218(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array8220(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8221(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8222(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array8224(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8225(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8226(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8227(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8228(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8229():Record3269{const r=new Record3269();return r;}
function $array8230(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8237(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8239(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8242(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8244(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8247(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8249(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8252(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8253(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8254(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8258(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get8261(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8262(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8263(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8264(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8265(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8266(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8267(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8268(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8269(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8275(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8276(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8278(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8279(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8280(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8281(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8282(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8283(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8284(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8285(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8286(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8287(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8289(a0:f64,a1:f64,a2:f64):Record7195{const r=new Record7195();r.v_x=a0;r.v_y=a1;r.v_dart=a2;return r;}
function $get8291(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8292(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8296(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array8299(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>void)):void{for(let i:i32=0;i<a.length;i++)cb(a[i],f64(i),a);}
function $cycle8300(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get8301(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8302(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8303(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8304(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8305(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8306(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8307(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8308(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8309(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8310(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8311(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8312(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8313(a0:f64,a1:f64,a2:f64):Record2426{const r=new Record2426();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object8314(a0:f64,a1:f64,a2:f64):Record2438{const r=new Record2438();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $store8319(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8320(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8321(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8322(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8323(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8324(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get8327(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8329(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8331(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8333(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8335(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8337(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8339(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8341(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8349():Record1348{const r=new Record1348();return r;}
function $get8351(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object8352():Record5167{const r=new Record5167();return r;}
function $get8355(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get8358(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8362(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8364(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8366(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8368(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8370(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8372(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8373(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8377(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8379(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8381(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8383(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8384(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8386(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8388(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8389(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8390(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8392(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8394(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8396(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8401(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8402(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8403(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8404(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8405(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8407(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8409(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8411(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8416(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8417(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8418(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8419(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8420(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8421(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8422(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8424(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get8425(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8426(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8427(a0:f64,a1:f64):Record3749{const r=new Record3749();r.v_a=a0;r.v_t=a1;return r;}
function $object8429(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2483|null,a12:f64,a13:f64):Record2483|null{const r=new Record2483();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get8431(a:Array<Record2483|null>,i:f64):Record2483|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2483>(0);}
function $array8438(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8440(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8441(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8442(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8443(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8444(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8445():Record2448{const r=new Record2448();return r;}

export function drawNative(time:f64):void{const o=new Record1859();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_stripe=[f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25])))];o.v_seed=PARAM[1];scene_draw_1625(canvas,time%4.8,o);}
