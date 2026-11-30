// Native port of critters/ghost; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2332{v_length:f64=NaN;}
class Record3252{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record1723{v_a:f64=NaN;v_t:f64=NaN;}
class Record6243{v_x:f64=NaN;v_y:f64=NaN;}
class Record1624{v_x0:f64=NaN;v_y0:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_c:Uint32Array=changetype<Uint32Array>(0);v_a:Float32Array=changetype<Float32Array>(0);v_tag:Uint8Array=changetype<Uint8Array>(0);v_o:Record1723=changetype<Record1723>(0);v_d:Uint8Array|null=changetype<Uint8Array>(0);constructor(shared_x0_858:f64=NaN,shared_y0_859:f64=NaN,shared_w_860:f64=NaN,shared_h_861:f64=NaN){(this.v_x0 = Math.floor(shared_x0_858));
(this.v_y0 = Math.floor(shared_y0_859));
(this.v_w = shared_w_860);
(this.v_h = shared_h_861);
(this.v_c = new Uint32Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_a = new Float32Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_tag = new Uint8Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_o = $object8097(1.0,0.0));}
idx(shared_x_869:f64=NaN,shared_y_870:f64=NaN):f64{let shared_ix_872:f64=(f64(Math.floor(shared_x_869)) - f64(this.v_x0));let shared_iy_874:f64=(f64(Math.floor(shared_y_870)) - f64(this.v_y0));
return (($logical7987=($logical7986=($logical7985=(shared_ix_872 < f64(0.0)),$logical7985?true:(shared_iy_874 < f64(0.0))),$logical7986?true:(shared_ix_872 >= f64(this.v_w))),$logical7987?true:(shared_iy_874 >= f64(this.v_h)))?-(1.0):(f64((f64(shared_iy_874) * f64(this.v_w))) + f64(shared_ix_872)));
return NaN;}
set(shared_x_885:f64=NaN,shared_y_886:f64=NaN,shared_c_887:f64=NaN,shared_a_888:f64=1.0,shared_tag_889:f64=0.0):void{let shared_i_891:f64=this.idx(shared_x_885,shared_y_886);
if(truth(($logical7988=(shared_i_891 >= f64(0.0)),$logical7988?shared_c_887:0.0)))((($store7989(this.v_c,shared_i_891,shared_c_887)) , ($store7990(this.v_a,shared_i_891,shared_a_888))) , ($store7991(this.v_tag,shared_i_891,shared_tag_889)));}
get(shared_x_899:f64=NaN,shared_y_900:f64=NaN):f64{let shared_i_902:f64=this.idx(shared_x_899,shared_y_900);
return ((shared_i_902 < f64(0.0))?0.0:$get7992(this.v_c,shared_i_902));
return NaN;}
tagAt(shared_x_910:f64=NaN,shared_y_911:f64=NaN):f64{let shared_i_913:f64=this.idx(shared_x_910,shared_y_911);
return ((shared_i_913 < f64(0.0))?0.0:$get7993(this.v_tag,shared_i_913));
return NaN;}
erase(shared_x_921:f64=NaN,shared_y_922:f64=NaN):void{let shared_i_924:f64=this.idx(shared_x_921,shared_y_922);
if((shared_i_924 >= f64(0.0)))$store7994(this.v_c,shared_i_924,0.0);}
shade(shared_x0_935:f64=NaN,shared_y0_936:f64=NaN,shared_x1_937:f64=NaN,shared_y1_938:f64=NaN,shared_fn_939:((a0:f64,a1:f64,a2:Record1723)=>f64)=changetype<((a0:f64,a1:f64,a2:Record1723)=>f64)>(0)):void{let shared_o_941:Record1723=this.v_o;
{let shared_y_943:f64=Math.floor(shared_y0_936);for(;(shared_y_943 <= f64(Math.floor(shared_y1_938)));shared_y_943++){let shared_x_945:f64=Math.floor(shared_x0_935);for(;(shared_x_945 <= f64(Math.floor(shared_x1_937)));shared_x_945++){(shared_o_941.v_a = 1.0);
(shared_o_941.v_t = 0.0);
let shared_c_947:f64=shared_fn_939((f64(shared_x_945) + f64(0.5)),(f64(shared_y_943) + f64(0.5)),shared_o_941);
if(truth(shared_c_947))this.set(shared_x_945,shared_y_943,shared_c_947,shared_o_941.v_a,shared_o_941.v_t);}}}}
ellipse_N($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=1.0):void{shared_cx_959=$arg0;shared_cy_960=$arg1;shared_rx_961=$arg2;shared_ry_962=$arg3;shared_c_963=$arg4;shared_a_964=$arg5;if(($logical7995=(shared_rx_961 <= f64(0.0)),$logical7995?true:(shared_ry_962 <= f64(0.0))))return;
this.shade((f64(shared_cx_959) - f64(shared_rx_961)),(f64(shared_cy_960) - f64(shared_ry_962)),(f64(shared_cx_959) + f64(shared_rx_961)),(f64(shared_cy_960) + f64(shared_ry_962)),shared_fn970);}
ellipse_F($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg5:f64=1.0):void{shared_cx_989=$arg0;shared_cy_990=$arg1;shared_rx_991=$arg2;shared_ry_992=$arg3;shared_c_993=$arg4;shared_a_994=$arg5;if(($logical7996=(shared_rx_991 <= f64(0.0)),$logical7996?true:(shared_ry_992 <= f64(0.0))))return;
this.shade((f64(shared_cx_989) - f64(shared_rx_991)),(f64(shared_cy_990) - f64(shared_ry_992)),(f64(shared_cx_989) + f64(shared_rx_991)),(f64(shared_cy_990) + f64(shared_ry_992)),shared_fn1000);}
line_N(shared_x0_1019:f64=NaN,shared_y0_1020:f64=NaN,shared_x1_1021:f64=NaN,shared_y1_1022:f64=NaN,shared_c_1023:f64=NaN,shared_a_1024:f64=1.0):void{let shared_n_1026:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1021) - f64(shared_x0_1019))),Math.abs((f64(shared_y1_1022) - f64(shared_y0_1020))))));
{let shared_i_1028:f64=0.0;for(;(shared_i_1028 <= f64(shared_n_1026));shared_i_1028++)this.set((f64(shared_x0_1019) + f64((f64(((f64(((f64(shared_x1_1021) - f64(shared_x0_1019)))) * f64(shared_i_1028)))) / f64(shared_n_1026)))),(f64(shared_y0_1020) + f64((f64(((f64(((f64(shared_y1_1022) - f64(shared_y0_1020)))) * f64(shared_i_1028)))) / f64(shared_n_1026)))),shared_c_1023,shared_a_1024);}}
line_F(shared_x0_1040:f64=NaN,shared_y0_1041:f64=NaN,shared_x1_1042:f64=NaN,shared_y1_1043:f64=NaN,shared_c_1044:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_1045:f64=1.0):void{let shared_n_1047:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1042) - f64(shared_x0_1040))),Math.abs((f64(shared_y1_1043) - f64(shared_y0_1041))))));
{let shared_i_1049:f64=0.0;for(;(shared_i_1049 <= f64(shared_n_1047));shared_i_1049++)this.set((f64(shared_x0_1040) + f64((f64(((f64(((f64(shared_x1_1042) - f64(shared_x0_1040)))) * f64(shared_i_1049)))) / f64(shared_n_1047)))),(f64(shared_y0_1041) + f64((f64(((f64(((f64(shared_y1_1043) - f64(shared_y0_1041)))) * f64(shared_i_1049)))) / f64(shared_n_1047)))),shared_c_1044((f64(shared_i_1049) / f64(shared_n_1047))),shared_a_1045);}}
tube_NN(shared_pts_1059:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1060:f64=NaN,$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1061=$arg2;shared_a_1062=$arg3;{let shared_k_1064:f64=1.0;for(;(shared_k_1064 < f64(shared_pts_1059.length));shared_k_1064++){const $bind7998:Array<f64>|null=$get7997(shared_pts_1059,(f64(shared_k_1064) - f64(1.0)));let shared_ax_1067:f64=$bind7998![0];let shared_ay_1069:f64=$bind7998![1];const $bind8000:Array<f64>|null=$get7999(shared_pts_1059,shared_k_1064);let shared_bx_1072:f64=$bind8000![0];let shared_by_1074:f64=$bind8000![1];let shared_L_1076:f64=Math.max(1.0,hypot((f64(shared_bx_1072) - f64(shared_ax_1067)),(f64(shared_by_1074) - f64(shared_ay_1069))));
{let shared_s_1078:f64=0.0;for(;(shared_s_1078 <= f64(shared_L_1076));(shared_s_1078 += 0.5)){let shared_u_1080:f64=(f64(((f64((f64(shared_k_1064) - f64(1.0))) + f64((f64(shared_s_1078) / f64(shared_L_1076)))))) / f64(((f64(shared_pts_1059.length) - f64(1.0)))));shared_rr_1082=shared_r_1060;
shared_x_1084=(f64(shared_ax_1067) + f64((f64(((f64(((f64(shared_bx_1072) - f64(shared_ax_1067)))) * f64(shared_s_1078)))) / f64(shared_L_1076))));shared_y_1086=(f64(shared_ay_1069) + f64((f64(((f64(((f64(shared_by_1074) - f64(shared_ay_1069)))) * f64(shared_s_1078)))) / f64(shared_L_1076))));
if((shared_rr_1082 < f64(0.75))){this.set(shared_x_1084,shared_y_1086,shared_c_1061,shared_a_1062);
continue;}
this.shade((f64(shared_x_1084) - f64(shared_rr_1082)),(f64(shared_y_1086) - f64(shared_rr_1082)),(f64(shared_x_1084) + f64(shared_rr_1082)),(f64(shared_y_1086) + f64(shared_rr_1082)),shared_fn1092);}}}}}
tube_FN(shared_pts_1107:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1108:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1109=$arg2;shared_a_1110=$arg3;{let shared_k_1112:f64=1.0;for(;(shared_k_1112 < f64(shared_pts_1107.length));shared_k_1112++){const $bind8002:Array<f64>|null=$get8001(shared_pts_1107,(f64(shared_k_1112) - f64(1.0)));let shared_ax_1115:f64=$bind8002![0];let shared_ay_1117:f64=$bind8002![1];const $bind8004:Array<f64>|null=$get8003(shared_pts_1107,shared_k_1112);let shared_bx_1120:f64=$bind8004![0];let shared_by_1122:f64=$bind8004![1];let shared_L_1124:f64=Math.max(1.0,hypot((f64(shared_bx_1120) - f64(shared_ax_1115)),(f64(shared_by_1122) - f64(shared_ay_1117))));
{let shared_s_1126:f64=0.0;for(;(shared_s_1126 <= f64(shared_L_1124));(shared_s_1126 += 0.5)){let shared_u_1128:f64=(f64(((f64((f64(shared_k_1112) - f64(1.0))) + f64((f64(shared_s_1126) / f64(shared_L_1124)))))) / f64(((f64(shared_pts_1107.length) - f64(1.0)))));shared_rr_1130=shared_r_1108(shared_u_1128);
shared_x_1132=(f64(shared_ax_1115) + f64((f64(((f64(((f64(shared_bx_1120) - f64(shared_ax_1115)))) * f64(shared_s_1126)))) / f64(shared_L_1124))));shared_y_1134=(f64(shared_ay_1117) + f64((f64(((f64(((f64(shared_by_1122) - f64(shared_ay_1117)))) * f64(shared_s_1126)))) / f64(shared_L_1124))));
if((shared_rr_1130 < f64(0.75))){this.set(shared_x_1132,shared_y_1134,shared_c_1109,shared_a_1110);
continue;}
this.shade((f64(shared_x_1132) - f64(shared_rr_1130)),(f64(shared_y_1134) - f64(shared_rr_1130)),(f64(shared_x_1132) + f64(shared_rr_1130)),(f64(shared_y_1134) + f64(shared_rr_1130)),shared_fn1140);}}}}}
tube_NF(shared_pts_1155:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1156:f64=NaN,$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1157=$arg2;shared_a_1158=$arg3;{let shared_k_1160:f64=1.0;for(;(shared_k_1160 < f64(shared_pts_1155.length));shared_k_1160++){const $bind8006:Array<f64>|null=$get8005(shared_pts_1155,(f64(shared_k_1160) - f64(1.0)));let shared_ax_1163:f64=$bind8006![0];let shared_ay_1165:f64=$bind8006![1];const $bind8008:Array<f64>|null=$get8007(shared_pts_1155,shared_k_1160);let shared_bx_1168:f64=$bind8008![0];let shared_by_1170:f64=$bind8008![1];let shared_L_1172:f64=Math.max(1.0,hypot((f64(shared_bx_1168) - f64(shared_ax_1163)),(f64(shared_by_1170) - f64(shared_ay_1165))));
{let shared_s_1174:f64=0.0;for(;(shared_s_1174 <= f64(shared_L_1172));(shared_s_1174 += 0.5)){shared_u_1176=(f64(((f64((f64(shared_k_1160) - f64(1.0))) + f64((f64(shared_s_1174) / f64(shared_L_1172)))))) / f64(((f64(shared_pts_1155.length) - f64(1.0)))));shared_rr_1178=shared_r_1156;
shared_x_1180=(f64(shared_ax_1163) + f64((f64(((f64(((f64(shared_bx_1168) - f64(shared_ax_1163)))) * f64(shared_s_1174)))) / f64(shared_L_1172))));shared_y_1182=(f64(shared_ay_1165) + f64((f64(((f64(((f64(shared_by_1170) - f64(shared_ay_1165)))) * f64(shared_s_1174)))) / f64(shared_L_1172))));
if((shared_rr_1178 < f64(0.75))){this.set(shared_x_1180,shared_y_1182,shared_c_1157(shared_u_1176,0.0),shared_a_1158);
continue;}
this.shade((f64(shared_x_1180) - f64(shared_rr_1178)),(f64(shared_y_1182) - f64(shared_rr_1178)),(f64(shared_x_1180) + f64(shared_rr_1178)),(f64(shared_y_1182) + f64(shared_rr_1178)),shared_fn1188);}}}}}
tube_FF(shared_pts_1203:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1204:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1205=$arg2;shared_a_1206=$arg3;{let shared_k_1208:f64=1.0;for(;(shared_k_1208 < f64(shared_pts_1203.length));shared_k_1208++){const $bind8010:Array<f64>|null=$get8009(shared_pts_1203,(f64(shared_k_1208) - f64(1.0)));let shared_ax_1211:f64=$bind8010![0];let shared_ay_1213:f64=$bind8010![1];const $bind8012:Array<f64>|null=$get8011(shared_pts_1203,shared_k_1208);let shared_bx_1216:f64=$bind8012![0];let shared_by_1218:f64=$bind8012![1];let shared_L_1220:f64=Math.max(1.0,hypot((f64(shared_bx_1216) - f64(shared_ax_1211)),(f64(shared_by_1218) - f64(shared_ay_1213))));
{let shared_s_1222:f64=0.0;for(;(shared_s_1222 <= f64(shared_L_1220));(shared_s_1222 += 0.5)){shared_u_1224=(f64(((f64((f64(shared_k_1208) - f64(1.0))) + f64((f64(shared_s_1222) / f64(shared_L_1220)))))) / f64(((f64(shared_pts_1203.length) - f64(1.0)))));shared_rr_1226=shared_r_1204(shared_u_1224);
shared_x_1228=(f64(shared_ax_1211) + f64((f64(((f64(((f64(shared_bx_1216) - f64(shared_ax_1211)))) * f64(shared_s_1222)))) / f64(shared_L_1220))));shared_y_1230=(f64(shared_ay_1213) + f64((f64(((f64(((f64(shared_by_1218) - f64(shared_ay_1213)))) * f64(shared_s_1222)))) / f64(shared_L_1220))));
if((shared_rr_1226 < f64(0.75))){this.set(shared_x_1228,shared_y_1230,shared_c_1205(shared_u_1224,0.0),shared_a_1206);
continue;}
this.shade((f64(shared_x_1228) - f64(shared_rr_1226)),(f64(shared_y_1230) - f64(shared_rr_1226)),(f64(shared_x_1228) + f64(shared_rr_1226)),(f64(shared_y_1230) + f64(shared_rr_1226)),shared_fn1236);}}}}}
poly_N($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:f64=NaN,$arg2:f64=1.0):void{shared_pts_1250=$arg0;shared_c_1251=$arg1;shared_a_1252=$arg2;let shared_x0_1254:f64=Infinity;let shared_y0_1256:f64=Infinity;let shared_x1_1258:f64=-(Infinity);let shared_y1_1260:f64=-(Infinity);
{const $items8013=shared_pts_1250;for(let $i8014:i32=0;$i8014<$items8013.length;$i8014++){const $bind8015:Array<f64>|null=$items8013[$i8014];let shared_x_1263:f64=$bind8015![0];let shared_y_1265:f64=$bind8015![1];(((((shared_x0_1254 = Math.min(shared_x0_1254,shared_x_1263))) , ((shared_x1_1258 = Math.max(shared_x1_1258,shared_x_1263)))) , ((shared_y0_1256 = Math.min(shared_y0_1256,shared_y_1265)))) , ((shared_y1_1260 = Math.max(shared_y1_1260,shared_y_1265))));}}
shared_n_1267=shared_pts_1250.length;
this.shade(shared_x0_1254,shared_y0_1256,shared_x1_1258,shared_y1_1260,shared_fn1273);}
poly_F($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg2:f64=1.0):void{shared_pts_1301=$arg0;shared_c_1302=$arg1;shared_a_1303=$arg2;let shared_x0_1305:f64=Infinity;let shared_y0_1307:f64=Infinity;let shared_x1_1309:f64=-(Infinity);let shared_y1_1311:f64=-(Infinity);
{const $items8016=shared_pts_1301;for(let $i8017:i32=0;$i8017<$items8016.length;$i8017++){const $bind8018:Array<f64>|null=$items8016[$i8017];let shared_x_1314:f64=$bind8018![0];let shared_y_1316:f64=$bind8018![1];(((((shared_x0_1305 = Math.min(shared_x0_1305,shared_x_1314))) , ((shared_x1_1309 = Math.max(shared_x1_1309,shared_x_1314)))) , ((shared_y0_1307 = Math.min(shared_y0_1307,shared_y_1316)))) , ((shared_y1_1311 = Math.max(shared_y1_1311,shared_y_1316))));}}
shared_n_1318=shared_pts_1301.length;
this.shade(shared_x0_1305,shared_y0_1307,shared_x1_1309,shared_y1_1311,shared_fn1324);}
sprite($arg0:Array<string>=changetype<Array<string>>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:Record1348=$object8019()):void{shared_rows_1354=$arg0;shared_pal_1355=$arg1;shared_X_1356=$arg2;shared_Y_1357=$arg3;const $bind8020:Record1348=$arg4;shared_ax_1359=(isNaN($bind8020.v_ax)?0.0:$bind8020.v_ax);shared_ay_1361=(isNaN($bind8020.v_ay)?0.0:$bind8020.v_ay);shared_sx_1363=(isNaN($bind8020.v_sx)?1.0:$bind8020.v_sx);shared_sy_1365=(isNaN($bind8020.v_sy)?1.0:$bind8020.v_sy);let shared_rot_1367:f64=(isNaN($bind8020.v_rot)?0.0:$bind8020.v_rot);shared_flip_1369=($bind8020.has_v_flip?$bind8020.v_flip:false);shared_H_1371=shared_rows_1354.length;shared_W_1373=$get8021(shared_rows_1354,0.0).length;let shared_cache_1375:Record5150=$object8022();
shared_col_1377=shared_fn1381;
if(($logical8024=($logical8023=(shared_sx_1363 == 1.0),$logical8023?(shared_sy_1365 == 1.0):false),$logical8024?(shared_rot_1367 == 0.0):false)){{let shared_r_1384:f64=0.0;for(;(shared_r_1384 < f64(shared_H_1371));shared_r_1384++){let shared_q_1386:f64=0.0;for(;(shared_q_1386 < f64(shared_W_1373));shared_q_1386++){let shared_ch_1388:string=$get8025(shared_rows_1354,shared_r_1384)[i32((shared_flip_1369?(f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_q_1386)):shared_q_1386))];
if(($logical8026=(shared_ch_1388 == "."),$logical8026?true:(shared_ch_1388 == " ")))continue;
let shared_c_1390:f64=shared_col_1377(shared_ch_1388);
if(truth(shared_c_1390))this.set((f64(round((f64(shared_X_1356) - f64(((shared_flip_1369?(f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_ax_1359)):shared_ax_1359)))))) + f64(shared_q_1386)),(f64(round((f64(shared_Y_1357) - f64(shared_ay_1361)))) + f64(shared_r_1384)),shared_c_1390);}}}
return;}
shared_cs_1392=cos(shared_rot_1367);shared_sn_1394=sin(shared_rot_1367);
let shared_R_1396:f64=(f64(hypot((f64(Math.max(shared_ax_1359,(f64(shared_W_1373) - f64(shared_ax_1359)))) * f64(Math.abs(shared_sx_1363))),(f64(Math.max(shared_ay_1361,(f64(shared_H_1371) - f64(shared_ay_1361)))) * f64(Math.abs(shared_sy_1365))))) + f64(1.0));
this.shade((f64(shared_X_1356) - f64(shared_R_1396)),(f64(shared_Y_1357) - f64(shared_R_1396)),(f64(shared_X_1356) + f64(shared_R_1396)),(f64(shared_Y_1357) + f64(shared_R_1396)),shared_fn1401);}
depths(shared_max_1424:f64=4.0):Uint8Array|null{const $bind8027:Record1624=this;let shared_w_1427:f64=$bind8027.v_w;let shared_h_1429:f64=$bind8027.v_h;let shared_c_1431:Uint32Array=$bind8027.v_c;let shared_d_1433:Uint8Array|null=new Uint8Array(i32((f64(shared_w_1427) * f64(shared_h_1429))));let shared_q_1435:Array<f64>=[];
{let shared_i_1437:f64=0.0;for(;(shared_i_1437 < f64((f64(shared_w_1427) * f64(shared_h_1429))));shared_i_1437++){if(!(truth($get8028(shared_c_1431,shared_i_1437))))continue;
let shared_x_1439:f64=(f64(shared_i_1437) % f64(shared_w_1427));let shared_y_1441:f64=f64(i32(i64(((f64(shared_i_1437) / f64(shared_w_1427)))))|i32(i64(0.0)));
if(($logical8039=($logical8037=($logical8035=($logical8033=($logical8031=($logical8030=($logical8029=(shared_x_1439 == 0.0),$logical8029?true:(shared_y_1441 == 0.0)),$logical8030?true:(shared_x_1439 == (f64(shared_w_1427) - f64(1.0)))),$logical8031?true:(shared_y_1441 == (f64(shared_h_1429) - f64(1.0)))),$logical8033?true:!(truth($get8032(shared_c_1431,(f64(shared_i_1437) - f64(1.0)))))),$logical8035?true:!(truth($get8034(shared_c_1431,(f64(shared_i_1437) + f64(1.0)))))),$logical8037?true:!(truth($get8036(shared_c_1431,(f64(shared_i_1437) - f64(shared_w_1427)))))),$logical8039?true:!(truth($get8038(shared_c_1431,(f64(shared_i_1437) + f64(shared_w_1427)))))))(($store8040(shared_d_1433,shared_i_1437,1.0)) , shared_q_1435.push(shared_i_1437));}}
{let shared_k_1443:f64=0.0;for(;(shared_k_1443 < f64(shared_q_1435.length));shared_k_1443++){let shared_i_1445:f64=$get8042(shared_q_1435,shared_k_1443);let shared_v_1447:f64=$get8043(shared_d_1433,shared_i_1445);
if((shared_v_1447 >= f64(shared_max_1424)))continue;
{const $items8044=[(f64(shared_i_1445) - f64(1.0)),(f64(shared_i_1445) + f64(1.0)),(f64(shared_i_1445) - f64(shared_w_1427)),(f64(shared_i_1445) + f64(shared_w_1427))];for(let $i8045:i32=0;$i8045<$items8044.length;$i8045++){let shared_j_1449:f64=$items8044[$i8045];if(($logical8050=($logical8048=($logical8046=(shared_j_1449 >= f64(0.0)),$logical8046?(shared_j_1449 < f64((f64(shared_w_1427) * f64(shared_h_1429)))):false),$logical8048?$get8047(shared_c_1431,shared_j_1449):0.0),truth($logical8050)?!(truth($get8049(shared_d_1433,shared_j_1449))):false))(($store8051(shared_d_1433,shared_j_1449,(f64(shared_v_1447) + f64(1.0)))) , shared_q_1435.push(shared_j_1449));}}}}
{let shared_i_1451:f64=0.0;for(;(shared_i_1451 < f64((f64(shared_w_1427) * f64(shared_h_1429))));shared_i_1451++)if(($logical8055=$get8053(shared_c_1431,shared_i_1451),truth($logical8055)?!(truth($get8054(shared_d_1433,shared_i_1451))):false))$store8056(shared_d_1433,shared_i_1451,shared_max_1424);}
(this.v_d = shared_d_1433);
return shared_d_1433;
return changetype<Uint8Array>(0);}
depth(shared_x_1459:f64=NaN,shared_y_1460:f64=NaN):f64{let shared_i_1462:f64=this.idx(shared_x_1459,shared_y_1460);
return (($logical8057=(shared_i_1462 < f64(0.0)),$logical8057?true:!((this.v_d!=null)))?0.0:$get8058(this.v_d,shared_i_1462));
return NaN;}
outline_N(shared_c_1470:f64=NaN,shared_a_1471:f64=1.0):void{let shared_src_1473:Uint32Array=this.v_c.slice();let shared_w_1475:f64=this.v_w;let shared_h_1477:f64=this.v_h;let shared_fn_1479:bool=false;
{let shared_y_1481:f64=0.0;for(;(shared_y_1481 < f64(shared_h_1477));shared_y_1481++){let shared_x_1483:f64=0.0;for(;(shared_x_1483 < f64(shared_w_1475));shared_x_1483++){let shared_i_1485:f64=(f64((f64(shared_y_1481) * f64(shared_w_1475))) + f64(shared_x_1483));
if(truth($get8059(shared_src_1473,shared_i_1485)))continue;
let shared_l_1487:f64=($logical8061=(shared_x_1483 > f64(0.0)),$logical8061?$get8060(shared_src_1473,(f64(shared_i_1485) - f64(1.0))):0.0);let shared_r_1489:f64=($logical8063=(shared_x_1483 < f64((f64(shared_w_1475) - f64(1.0)))),$logical8063?$get8062(shared_src_1473,(f64(shared_i_1485) + f64(1.0))):0.0);let shared_u_1491:f64=($logical8065=(shared_y_1481 > f64(0.0)),$logical8065?$get8064(shared_src_1473,(f64(shared_i_1485) - f64(shared_w_1475))):0.0);let shared_d_1493:f64=($logical8067=(shared_y_1481 < f64((f64(shared_h_1477) - f64(1.0)))),$logical8067?$get8066(shared_src_1473,(f64(shared_i_1485) + f64(shared_w_1475))):0.0);
if(!(truth((($logical8070=($logical8069=($logical8068=shared_l_1487,truth($logical8068)?$logical8068:shared_r_1489),truth($logical8069)?$logical8069:shared_u_1491),truth($logical8070)?$logical8070:shared_d_1493)))))continue;
let shared_col_1495:f64=shared_c_1470;
if(truth(shared_col_1495))((($store8071(this.v_c,shared_i_1485,shared_col_1495)) , ($store8072(this.v_a,shared_i_1485,shared_a_1471))) , ($store8073(this.v_tag,shared_i_1485,255.0)));}}}}
outline_F(shared_c_1503:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0),shared_a_1504:f64=1.0):void{let shared_src_1506:Uint32Array=this.v_c.slice();let shared_w_1508:f64=this.v_w;let shared_h_1510:f64=this.v_h;let shared_fn_1512:bool=true;
{let shared_y_1514:f64=0.0;for(;(shared_y_1514 < f64(shared_h_1510));shared_y_1514++){let shared_x_1516:f64=0.0;for(;(shared_x_1516 < f64(shared_w_1508));shared_x_1516++){let shared_i_1518:f64=(f64((f64(shared_y_1514) * f64(shared_w_1508))) + f64(shared_x_1516));
if(truth($get8074(shared_src_1506,shared_i_1518)))continue;
let shared_l_1520:f64=($logical8076=(shared_x_1516 > f64(0.0)),$logical8076?$get8075(shared_src_1506,(f64(shared_i_1518) - f64(1.0))):0.0);let shared_r_1522:f64=($logical8078=(shared_x_1516 < f64((f64(shared_w_1508) - f64(1.0)))),$logical8078?$get8077(shared_src_1506,(f64(shared_i_1518) + f64(1.0))):0.0);let shared_u_1524:f64=($logical8080=(shared_y_1514 > f64(0.0)),$logical8080?$get8079(shared_src_1506,(f64(shared_i_1518) - f64(shared_w_1508))):0.0);let shared_d_1526:f64=($logical8082=(shared_y_1514 < f64((f64(shared_h_1510) - f64(1.0)))),$logical8082?$get8081(shared_src_1506,(f64(shared_i_1518) + f64(shared_w_1508))):0.0);
if(!(truth((($logical8085=($logical8084=($logical8083=shared_l_1520,truth($logical8083)?$logical8083:shared_r_1522),truth($logical8084)?$logical8084:shared_u_1524),truth($logical8085)?$logical8085:shared_d_1526)))))continue;
let shared_col_1528:f64=shared_c_1503((f64(this.v_x0) + f64(shared_x_1516)),(f64(this.v_y0) + f64(shared_y_1514)),(f64(((truth(shared_l_1520)?1.0:0.0))) - f64(((truth(shared_r_1522)?1.0:0.0)))),(f64(((truth(shared_u_1524)?1.0:0.0))) - f64(((truth(shared_d_1526)?1.0:0.0)))));
if(truth(shared_col_1528))((($store8086(this.v_c,shared_i_1518,shared_col_1528)) , ($store8087(this.v_a,shared_i_1518,shared_a_1504))) , ($store8088(this.v_tag,shared_i_1518,255.0)));}}}}
recolor(shared_fn_1535:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)>(0)):void{{let shared_i_1537:f64=0.0;for(;(shared_i_1537 < f64((f64(this.v_w) * f64(this.v_h))));shared_i_1537++){if(!(truth($get8089(this.v_c,shared_i_1537))))continue;
$store8094(this.v_c,shared_i_1537,($logical8093=shared_fn_1535((f64(this.v_x0) + f64(((f64(shared_i_1537) % f64(this.v_w))))),(f64(this.v_y0) + f64((f64(i32(i64(((f64(shared_i_1537) / f64(this.v_w)))))|i32(i64(0.0)))))),$get8090(this.v_c,shared_i_1537),$get8091(this.v_a,shared_i_1537),$get8092(this.v_tag,shared_i_1537)),truth($logical8093)?$logical8093:0.0));}}}
draw(shared_p_1546:Writer=changetype<Writer>(0),shared_fade_1547:f64=1.0,shared_dx_1548:f64=0.0,shared_dy_1549:f64=0.0):void{let shared_X_1551:f64=(f64(this.v_x0) + f64(round(shared_dx_1548)));let shared_Y_1553:f64=(f64(this.v_y0) + f64(round(shared_dy_1549)));
{let shared_y_1555:f64=0.0;for(;(shared_y_1555 < f64(this.v_h));shared_y_1555++){let shared_x_1557:f64=0.0;for(;(shared_x_1557 < f64(this.v_w));shared_x_1557++){let shared_i_1559:f64=(f64((f64(shared_y_1555) * f64(this.v_w))) + f64(shared_x_1557));let shared_c_1561:f64=$get8095(this.v_c,shared_i_1559);
if(!(truth(shared_c_1561)))continue;
let shared_a_1563:f64=$get8096(this.v_a,shared_i_1559);
if((shared_a_1563 >= f64(0.999)))shared_p_1546.dot((f64(shared_X_1551) + f64(shared_x_1557)),(f64(shared_Y_1553) + f64(shared_y_1555)),shared_c_1561,shared_fade_1547);else shared_p_1546.blend((f64(shared_X_1551) + f64(shared_x_1557)),(f64(shared_Y_1553) + f64(shared_y_1555)),shared_c_1561,(f64(shared_a_1563) * f64(shared_fade_1547)));}}}}
clear():Record1624{this.v_c.fill(colorBits(0.0));
this.v_tag.fill(u8(0.0));
(this.v_d = null);
return this;
return changetype<Record1624>(0);}}
class Record1843{v_palette:Array<f64>=changetype<Array<f64>>(0);v_hover:f64=NaN;v_seed:f64=NaN;}
class Record6845{v_inside:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);v_off:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_top:f64=NaN;}
class Record6419{v_j:f64=NaN;v_u:f64=NaN;v_d:f64=NaN;}
class support_Class619{v_list:Array<Record2466|null>=changetype<Array<Record2466|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2431=$object8115()){(this.v_list = []);
(this.v_ground = ($nullish8116=support_opts_625.v_ground,($nullish8116==null?(support_fn628):$nullish8116)));}
add(support_b_635:Record2466|null=changetype<Record2466>(0)):void{let support_life_637:f64=($nullish8098=support_b_635!.v_life,(isNaN($nullish8098)?1.0:$nullish8098));
this.v_list.push($object8099(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2466|null=$get8101(this.v_list,support_i_649);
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
if(($logical8103=($logical8102=(support_b_651!.v_g <= f64(0.0)),$logical8102?true:(support_b_651!.v_y < f64(support_floor_653))),$logical8103?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical8104=(support_b_651!.v_bounce > f64(0.0)),$logical8104?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items8105=this.v_list;for(let $i8106:i32=0;$i8106<$items8105.length;$i8106++){let support_b_663:Record2466|null=$items8105[$i8106];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array8108(((($nullish8109=support_b_663!.v_ramp,($nullish8109==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish8109))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get8110(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get8111(support_R_673,(f64(support_n_675) - f64(1.0))):$get8112(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get8113(support_R_673,(f64(support_n_675) - f64(3.0))):$get8114(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2409{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2421{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1348{v_ax:f64=NaN;v_ay:f64=NaN;v_sx:f64=NaN;v_sy:f64=NaN;v_rot:f64=NaN;v_flip:bool=false;has_v_flip:bool=false;}
class Record5150{}
class Record2466{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2431{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical7874:bool=false;
let $logical7883:f64=NaN;
let $logical7884:f64=NaN;
let $logical7903:bool=false;
let $nullish7911:f64=NaN;
let $nullish7912:f64=NaN;
let $logical7913:bool=false;
let $logical7914:bool=false;
let $logical7915:bool=false;
let $logical7916:bool=false;
let $logical7918:bool=false;
let $logical7920:bool=false;
let $logical7921:bool=false;
let $logical7926:bool=false;
let $logical7931:bool=false;
let $logical7935:bool=false;
let $logical7936:bool=false;
let $logical7937:bool=false;
let $logical7939:bool=false;
let $logical7940:bool=false;
let $logical7941:bool=false;
let $logical7943:bool=false;
let $logical7946:bool=false;
let $logical7947:bool=false;
let $logical7950:bool=false;
let $logical7951:bool=false;
let $logical7952:bool=false;
let $logical7953:bool=false;
let $logical7954:bool=false;
let $logical7955:bool=false;
let $logical7956:bool=false;
let $logical7957:bool=false;
let $logical7958:bool=false;
let $logical7960:bool=false;
let $logical7985:bool=false;
let $logical7986:bool=false;
let $logical7987:bool=false;
let $logical7988:bool=false;
let $logical7995:bool=false;
let $logical7996:bool=false;
let $logical8023:bool=false;
let $logical8024:bool=false;
let $logical8026:bool=false;
let $logical8029:bool=false;
let $logical8030:bool=false;
let $logical8031:bool=false;
let $logical8033:bool=false;
let $logical8035:bool=false;
let $logical8037:bool=false;
let $logical8039:bool=false;
let $logical8046:bool=false;
let $logical8048:bool=false;
let $logical8050:f64=NaN;
let $logical8055:f64=NaN;
let $logical8057:bool=false;
let $logical8061:bool=false;
let $logical8063:bool=false;
let $logical8065:bool=false;
let $logical8067:bool=false;
let $logical8068:f64=NaN;
let $logical8069:f64=NaN;
let $logical8070:f64=NaN;
let $logical8076:bool=false;
let $logical8078:bool=false;
let $logical8080:bool=false;
let $logical8082:bool=false;
let $logical8083:f64=NaN;
let $logical8084:f64=NaN;
let $logical8085:f64=NaN;
let $logical8093:f64=NaN;
let $nullish8098:f64=NaN;
let $logical8102:bool=false;
let $logical8103:bool=false;
let $logical8104:bool=false;
let $nullish8107:Array<f64>=changetype<Array<f64>>(0);
let $nullish8109:Array<f64>=changetype<Array<f64>>(0);
let $nullish8116:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_C_1755:Array<f64>=changetype<Array<f64>>(0);
let scene_t_1753:f64=NaN;
let scene_o_1751:Record1843=changetype<Record1843>(0);
let scene_p_1749:Writer=changetype<Writer>(0);
let scene_lit_1711:((a0:f64,a1:f64,a2:f64)=>bool)=changetype<((a0:f64,a1:f64,a2:f64)=>bool)>(0);
let scene_ly_1709:f64=NaN;
let scene_lx_1707:f64=NaN;
let scene_any_1698:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_arm_1683:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_inside_1668:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_lobe_1655:((a0:f64)=>Record6419)=changetype<((a0:f64)=>Record6419)>(0);
let scene_off_1648:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_LW_1646:f64=NaN;
let scene_HW_1644:f64=NaN;
let scene_NL_1642:f64=NaN;
let scene_ph_1640:f64=NaN;
let scene_top_1638:f64=NaN;
let scene_lagX_1636:f64=NaN;
let scene_C_1633:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical7874=(numbers_t_415 <= f64(numbers_t0_416)),$logical7874?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array7875((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object7876()):Array<Array<f64>|null>{const $bind7877:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind7877.v_jag)?0.22:$bind7877.v_jag);let shape_depth_485:f64=(isNaN($bind7877.v_depth)?5.0:$bind7877.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get7878(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind7880:Array<f64>|null=$get7879(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind7880![0];let shape_ay_498:f64=$bind7880![1];const $bind7882:Array<f64>|null=$get7881(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind7882![0];let shape_by_503:f64=$bind7882![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push7886(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical7883=shape_L_509,truth($logical7883)?$logical7883:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical7884=shape_L_509,truth($logical7884)?$logical7884:1.0)))))) * f64(shape_off_511))))],$get7885(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object7887()):Array<Array<Array<f64>|null>>{const $bind7888:Record514=$arg2;let shape_count_521:f64=(isNaN($bind7888.v_count)?3.0:$bind7888.v_count);let shape_len_523:f64=(isNaN($bind7888.v_len)?20.0:$bind7888.v_len);let shape_jag_525:f64=(isNaN($bind7888.v_jag)?0.3:$bind7888.v_jag);let shape_spread_527:f64=(isNaN($bind7888.v_spread)?0.9:$bind7888.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind7890:Array<f64>|null=$get7889(shape_path_519,shape_i_533);let shape_x_536:f64=$bind7890![0];let shape_y_538:f64=$bind7890![1];const $bind7892:Array<f64>|null=$get7891(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind7892![0];let shape_py_543:f64=$bind7892![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object7893(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from7898(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array7900((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get7901(support_R_707,(f64(support_n_709) - f64(2.0))):$get7902(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical7903=(support_r_739 <= f64(0.0)),$logical7903?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array7904((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get7905(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get7906(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get7907(support_R_750,(f64(support_n_752) - f64(3.0))):$get7908(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record3252=$object7909()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array7910((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish7911=support_opts_786.v_a,(isNaN($nullish7911)?1.0:$nullish7911));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish7912=support_opts_786.v_glint,(isNaN($nullish7912)?-(1.0):$nullish7912));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical7916=($logical7914=($logical7913=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical7913?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical7914?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical7916?true:(($logical7915=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical7915?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get7917(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical7918=(support_glint_805 >= f64(0.0)),$logical7918?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get7919(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical7921=($logical7920=(support_u_816 >= f64(0.0)),$logical7920?(support_u_816 <= f64(1.0)):false),$logical7921?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn844(shared_t_845:f64=NaN,shared_D_846:f64=NaN,shared_seed_847:f64=1.0):f64{return wrap((f64(shared_t_845) + f64((f64((f64(((f64(shared_seed_847) - f64(1.0)))) * f64(0.618))) * f64(shared_D_846)))),shared_D_846);
return NaN;}
function shared_fn970(shared_x_971:f64=NaN,shared_y_972:f64=NaN,shared_o_973:Record1723=changetype<Record1723>(0)):f64{let shared_nx_975:f64=(f64(((f64(shared_x_971) - f64(shared_cx_959)))) / f64(shared_rx_961));let shared_ny_977:f64=(f64(((f64(shared_y_972) - f64(shared_cy_960)))) / f64(shared_ry_962));
if(((f64((f64(shared_nx_975) * f64(shared_nx_975))) + f64((f64(shared_ny_977) * f64(shared_ny_977)))) > f64(1.0)))return 0.0;
(shared_o_973.v_a = shared_a_964);
return shared_c_963;
return NaN;}
function shared_fn1000(shared_x_1001:f64=NaN,shared_y_1002:f64=NaN,shared_o_1003:Record1723=changetype<Record1723>(0)):f64{let shared_nx_1005:f64=(f64(((f64(shared_x_1001) - f64(shared_cx_989)))) / f64(shared_rx_991));let shared_ny_1007:f64=(f64(((f64(shared_y_1002) - f64(shared_cy_990)))) / f64(shared_ry_992));
if(((f64((f64(shared_nx_1005) * f64(shared_nx_1005))) + f64((f64(shared_ny_1007) * f64(shared_ny_1007)))) > f64(1.0)))return 0.0;
(shared_o_1003.v_a = shared_a_994);
return shared_c_993(shared_nx_1005,shared_ny_1007);
return NaN;}
function shared_fn1092(shared_px_1093:f64=NaN,shared_py_1094:f64=NaN,shared_o_1095:Record1723=changetype<Record1723>(0)):f64{let shared_d_1097:f64=(f64(hypot((f64(shared_px_1093) - f64(shared_x_1084)),(f64(shared_py_1094) - f64(shared_y_1086)))) / f64(shared_rr_1082));
(shared_o_1095.v_a = shared_a_1062);
return ((shared_d_1097 > f64(1.0))?0.0:shared_c_1061);
return NaN;}
function shared_fn1140(shared_px_1141:f64=NaN,shared_py_1142:f64=NaN,shared_o_1143:Record1723=changetype<Record1723>(0)):f64{let shared_d_1145:f64=(f64(hypot((f64(shared_px_1141) - f64(shared_x_1132)),(f64(shared_py_1142) - f64(shared_y_1134)))) / f64(shared_rr_1130));
(shared_o_1143.v_a = shared_a_1110);
return ((shared_d_1145 > f64(1.0))?0.0:shared_c_1109);
return NaN;}
function shared_fn1188(shared_px_1189:f64=NaN,shared_py_1190:f64=NaN,shared_o_1191:Record1723=changetype<Record1723>(0)):f64{let shared_d_1193:f64=(f64(hypot((f64(shared_px_1189) - f64(shared_x_1180)),(f64(shared_py_1190) - f64(shared_y_1182)))) / f64(shared_rr_1178));
(shared_o_1191.v_a = shared_a_1158);
return ((shared_d_1193 > f64(1.0))?0.0:shared_c_1157(shared_u_1176,shared_d_1193));
return NaN;}
function shared_fn1236(shared_px_1237:f64=NaN,shared_py_1238:f64=NaN,shared_o_1239:Record1723=changetype<Record1723>(0)):f64{let shared_d_1241:f64=(f64(hypot((f64(shared_px_1237) - f64(shared_x_1228)),(f64(shared_py_1238) - f64(shared_y_1230)))) / f64(shared_rr_1226));
(shared_o_1239.v_a = shared_a_1206);
return ((shared_d_1241 > f64(1.0))?0.0:shared_c_1205(shared_u_1224,shared_d_1241));
return NaN;}
function shared_fn1273(shared_x_1274:f64=NaN,shared_y_1275:f64=NaN,shared_o_1276:Record1723=changetype<Record1723>(0)):f64{let shared_inside_1278:bool=false;
{let shared_i_1280:f64=0.0;let shared_j_1282:f64=(f64(shared_n_1267) - f64(1.0));for(;(shared_i_1280 < f64(shared_n_1267));(shared_j_1282 = shared_i_1280++)){const $bind7923:Array<f64>|null=$get7922(shared_pts_1250,shared_i_1280);let shared_xi_1285:f64=$bind7923![0];let shared_yi_1287:f64=$bind7923![1];const $bind7925:Array<f64>|null=$get7924(shared_pts_1250,shared_j_1282);let shared_xj_1290:f64=$bind7925![0];let shared_yj_1292:f64=$bind7925![1];
if(($logical7926=((shared_yi_1287 > f64(shared_y_1275)) != (shared_yj_1292 > f64(shared_y_1275))),$logical7926?(shared_x_1274 < f64((f64((f64(((f64(((f64(shared_xj_1290) - f64(shared_xi_1285)))) * f64(((f64(shared_y_1275) - f64(shared_yi_1287))))))) / f64(((f64(shared_yj_1292) - f64(shared_yi_1287)))))) + f64(shared_xi_1285)))):false))(shared_inside_1278 = !(shared_inside_1278));}}
(shared_o_1276.v_a = shared_a_1252);
return (shared_inside_1278?(shared_c_1251):0.0);
return NaN;}
function shared_fn1324(shared_x_1325:f64=NaN,shared_y_1326:f64=NaN,shared_o_1327:Record1723=changetype<Record1723>(0)):f64{let shared_inside_1329:bool=false;
{let shared_i_1331:f64=0.0;let shared_j_1333:f64=(f64(shared_n_1318) - f64(1.0));for(;(shared_i_1331 < f64(shared_n_1318));(shared_j_1333 = shared_i_1331++)){const $bind7928:Array<f64>|null=$get7927(shared_pts_1301,shared_i_1331);let shared_xi_1336:f64=$bind7928![0];let shared_yi_1338:f64=$bind7928![1];const $bind7930:Array<f64>|null=$get7929(shared_pts_1301,shared_j_1333);let shared_xj_1341:f64=$bind7930![0];let shared_yj_1343:f64=$bind7930![1];
if(($logical7931=((shared_yi_1338 > f64(shared_y_1326)) != (shared_yj_1343 > f64(shared_y_1326))),$logical7931?(shared_x_1325 < f64((f64((f64(((f64(((f64(shared_xj_1341) - f64(shared_xi_1336)))) * f64(((f64(shared_y_1326) - f64(shared_yi_1338))))))) / f64(((f64(shared_yj_1343) - f64(shared_yi_1338)))))) + f64(shared_xi_1336)))):false))(shared_inside_1329 = !(shared_inside_1329));}}
(shared_o_1327.v_a = shared_a_1303);
return (shared_inside_1329?(shared_c_1302(shared_x_1325,shared_y_1326)):0.0);
return NaN;}
function shared_fn1381(shared_ch_1382:string=""):f64{return (isNaN($get7933(shared_pal_1355,shared_ch_1382))?0.0:hex($get7934(shared_pal_1355,shared_ch_1382)));
return NaN;}
function shared_fn1401(shared_x_1402:f64=NaN,shared_y_1403:f64=NaN,$arg2:Record1723=changetype<Record1723>(0)):f64{let shared_dx_1405:f64=(f64(shared_x_1402) - f64(shared_X_1356));let shared_dy_1407:f64=(f64(shared_y_1403) - f64(shared_Y_1357));let shared_u_1409:f64=(f64(((f64((f64(shared_dx_1405) * f64(shared_cs_1392))) + f64((f64(shared_dy_1407) * f64(shared_sn_1394)))))) / f64(shared_sx_1363));let shared_v_1411:f64=(f64(((f64((f64(-(shared_dx_1405)) * f64(shared_sn_1394))) + f64((f64(shared_dy_1407) * f64(shared_cs_1392)))))) / f64(shared_sy_1365));
let shared_q_1413:f64=Math.floor((f64(shared_ax_1359) + f64(shared_u_1409)));let shared_r_1415:f64=Math.floor((f64(shared_ay_1361) + f64(shared_v_1411)));
if(($logical7937=($logical7936=($logical7935=(shared_q_1413 < f64(0.0)),$logical7935?true:(shared_r_1415 < f64(0.0))),$logical7936?true:(shared_q_1413 >= f64(shared_W_1373))),$logical7937?true:(shared_r_1415 >= f64(shared_H_1371))))return 0.0;
if(shared_flip_1369)(shared_q_1413 = (f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_q_1413)));
let shared_ch_1417:string=$get7938(shared_rows_1354,shared_r_1415)[i32(shared_q_1413)];
return (($logical7939=(shared_ch_1417 == "."),$logical7939?true:(shared_ch_1417 == " "))?0.0:shared_col_1377(shared_ch_1417));
return NaN;}
function shared_shadow_836(shared_p_1579:Writer=changetype<Writer>(0),shared_cx_1580:f64=NaN,shared_cy_1581:f64=NaN,shared_rx_1582:f64=NaN,shared_ry_1583:f64=NaN,shared_c_1584:f64=NaN,shared_a_1585:f64=NaN):void{if(($logical7941=($logical7940=(shared_rx_1582 <= f64(0.0)),$logical7940?true:(shared_ry_1583 <= f64(0.0))),$logical7941?true:(shared_a_1585 <= f64(0.0))))return;
{let shared_y_1587:f64=Math.floor((f64(shared_cy_1581) - f64(shared_ry_1583)));for(;(shared_y_1587 <= f64(Math.ceil((f64(shared_cy_1581) + f64(shared_ry_1583)))));shared_y_1587++){let shared_x_1589:f64=Math.floor((f64(shared_cx_1580) - f64(shared_rx_1582)));for(;(shared_x_1589 <= f64(Math.ceil((f64(shared_cx_1580) + f64(shared_rx_1582)))));shared_x_1589++){let shared_d_1591:f64=(f64(pow(((f64(((f64((f64(shared_x_1589) + f64(0.5))) - f64(shared_cx_1580)))) / f64(shared_rx_1582))),2.0)) + f64(pow(((f64(((f64((f64(shared_y_1587) + f64(0.5))) - f64(shared_cy_1581)))) / f64(shared_ry_1583))),2.0)));
if((shared_d_1591 < f64(1.0)))shared_p_1579.blend(shared_x_1589,shared_y_1587,shared_c_1584,(f64(shared_a_1585) * f64(pow(((f64(1.0) - f64(shared_d_1591))),0.7))));}}}}
function scene_at_1593(scene_t_1613:f64=NaN,scene_hover_1614:f64=NaN):Record6243{let scene_a_1616:f64=(f64(((f64(scene_t_1613) / f64(scene_D_1603)))) * f64(TAU));
return $object7942((f64(4.0) * f64(sin(scene_a_1616))),(f64(-(scene_hover_1614)) - f64((f64(3.0) * f64(sin((f64((f64(2.0) * f64(scene_a_1616))) + f64(0.8))))))));
return changetype<Record6243>(0);}
function scene_halfW_1595(scene_h_1621:f64=NaN):f64{let scene_top_1623:f64=(f64((f64(2.0) * f64(scene_R_1607))) + f64(9.0));
if(($logical7943=(scene_h_1621 > f64(scene_top_1623)),$logical7943?true:(scene_h_1621 < f64(-(1.0)))))return -(1.0);
if((scene_h_1621 > f64((f64(scene_top_1623) - f64(scene_R_1607)))))return Math.sqrt(Math.max(0.0,(f64((f64(scene_R_1607) * f64(scene_R_1607))) - f64(pow(((f64(scene_h_1621) - f64(((f64(scene_top_1623) - f64(scene_R_1607)))))),2.0)))));
return lerp((f64(scene_R_1607) + f64(2.2)),scene_R_1607,pow(((f64(scene_h_1621) / f64(((f64(scene_top_1623) - f64(scene_R_1607)))))),0.7));
return NaN;}
function scene_sheet_1597(scene_g_1632:Record1624=changetype<Record1624>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_t_1634:f64=NaN,scene_o_1635:Record1843=changetype<Record1843>(0),$arg4:f64=NaN):Record6845{scene_C_1633=$arg1;scene_lagX_1636=$arg4;scene_g_1632.clear();
scene_top_1638=(f64((f64(2.0) * f64(scene_R_1607))) + f64(9.0));scene_ph_1640=(f64((f64(((f64(scene_t_1634) / f64(scene_D_1603)))) * f64(TAU))) * f64(2.0));scene_NL_1642=4.0;scene_HW_1644=(f64(scene_R_1607) + f64(2.2));scene_LW_1646=(f64(((f64(2.0) * f64(scene_HW_1644)))) / f64(scene_NL_1642));
scene_off_1648=scene_fn1652;
scene_lobe_1655=scene_fn1659;
scene_inside_1668=scene_fn1673;
scene_arm_1683=scene_fn1688;
scene_any_1698=scene_fn1703;
scene_lx_1707=-(9.0);scene_ly_1709=(f64(-(scene_top_1638)) - f64(1.0));
scene_lit_1711=scene_fn1717;
scene_g_1632.shade(-(19.0),(f64(-(scene_top_1638)) - f64(2.0)),19.0,5.0,scene_fn1726);
return $object7944(scene_inside_1668,scene_off_1648,scene_top_1638);
return changetype<Record6845>(0);}
function scene_fn1652(scene_h_1653:f64=NaN):f64{return (f64(scene_lagX_1636) * f64(pow(((f64(1.0) - f64(clamp((f64(scene_h_1653) / f64(scene_top_1638)))))),1.4)));
return NaN;}
function scene_fn1659(scene_X_1660:f64=NaN):Record6419{let scene_j_1662:f64=clamp(Math.floor((f64(((f64(scene_X_1660) + f64(scene_HW_1644)))) / f64(scene_LW_1646))),0.0,(f64(scene_NL_1642) - f64(1.0)));let scene_c_1664:f64=(f64(-(scene_HW_1644)) + f64((f64(((f64(scene_j_1662) + f64(0.5)))) * f64(scene_LW_1646))));let scene_u_1666:f64=(f64(((f64(scene_X_1660) - f64(scene_c_1664)))) / f64(((f64(scene_LW_1646) / f64(2.0)))));
return $object7945(scene_j_1662,scene_u_1666,(f64(((f64(2.2) + f64((f64(1.1) * f64(sin((f64(scene_ph_1640) - f64((f64(scene_j_1662) * f64(1.5))))))))))) * f64(Math.sqrt(Math.max(0.0,(f64(1.0) - f64((f64(scene_u_1666) * f64(scene_u_1666)))))))));
return changetype<Record6419>(0);}
function scene_fn1673(scene_x_1674:f64=NaN,scene_y_1675:f64=NaN):bool{let scene_h_1677:f64=-(scene_y_1675);let scene_X_1679:f64=(f64(scene_x_1674) - f64(scene_off_1648(scene_h_1677)));
if(($logical7946=(scene_h_1677 < f64(0.0)),$logical7946?(-(scene_h_1677) > f64(scene_lobe_1655(scene_X_1679).v_d)):false))return false;
let scene_hw_1681:f64=scene_halfW_1595(Math.max(0.0,scene_h_1677));
return ($logical7947=(scene_hw_1681 >= f64(0.0)),$logical7947?(Math.abs(scene_X_1679) <= f64(scene_hw_1681)):false);
return false;}
function scene_fn1688(scene_x_1689:f64=NaN,scene_y_1690:f64=NaN):bool{{const $items7948=[-(1.0),1.0];for(let $i7949:i32=0;$i7949<$items7948.length;$i7949++){let scene_s_1692:f64=$items7948[$i7949];{let scene_ax_1694:f64=(f64((f64(scene_s_1692) * f64(((f64(scene_R_1607) + f64(1.2)))))) + f64(scene_off_1648(13.0)));let scene_ay_1696:f64=(f64(-(13.0)) + f64((f64(1.6) * f64(sin((f64(scene_ph_1640) + f64((f64(scene_s_1692) * f64(1.3)))))))));
if(((f64(pow(((f64(((f64(scene_x_1689) - f64(scene_ax_1694)))) / f64(3.0))),2.0)) + f64(pow(((f64(((f64(scene_y_1690) - f64(scene_ay_1696)))) / f64(2.2))),2.0))) <= f64(1.0)))return true;}}}
return false;
return false;}
function scene_fn1703(scene_x_1704:f64=NaN,scene_y_1705:f64=NaN):bool{return ($logical7950=scene_inside_1668(scene_x_1704,scene_y_1705),$logical7950?true:scene_arm_1683(scene_x_1704,scene_y_1705));
return false;}
function scene_fn1717(scene_x_1718:f64=NaN,scene_y_1719:f64=NaN,scene_k_1720:f64=NaN):bool{return scene_any_1698((f64(scene_lx_1707) + f64((f64(((f64(scene_x_1718) - f64(scene_lx_1707)))) / f64(scene_k_1720)))),(f64(scene_ly_1709) + f64((f64(((f64(scene_y_1719) - f64(scene_ly_1709)))) / f64(scene_k_1720)))));
return false;}
function scene_fn1726(scene_x_1727:f64=NaN,scene_y_1728:f64=NaN,scene_o2_1729:Record1723=changetype<Record1723>(0)):f64{if(!(scene_any_1698(scene_x_1727,scene_y_1728)))return 0.0;
let scene_h_1731:f64=-(scene_y_1728);let scene_X_1733:f64=(f64(scene_x_1727) - f64(scene_off_1648(scene_h_1731)));
let scene_i_1735:f64=(scene_lit_1711(scene_x_1727,scene_y_1728,0.62)?5.0:4.0);
if(!(scene_any_1698((f64(scene_x_1727) + f64(2.4)),(f64(scene_y_1728) + f64(1.8)))))(scene_i_1735 = 3.0);
if(($logical7951=!(scene_any_1698((f64(scene_x_1727) + f64(1.2)),(f64(scene_y_1728) + f64(1.0)))),$logical7951?(scene_X_1733 > f64(2.0)):false))(scene_i_1735 = 2.0);
if(($logical7954=($logical7953=($logical7952=(scene_h_1731 > f64((f64((f64(scene_top_1638) - f64(scene_R_1607))) - f64(2.0)))),$logical7952?(scene_X_1733 < f64(1.0)):false),$logical7953?!(scene_any_1698((f64(scene_x_1727) - f64(1.5)),(f64(scene_y_1728) - f64(1.5)))):false),$logical7954?scene_any_1698((f64(scene_x_1727) - f64(0.6)),(f64(scene_y_1728) - f64(0.6))):false))(scene_i_1735 = 6.0);
if((scene_h_1731 < f64(1.0))){let scene_L_1737:Record6419=scene_lobe_1655(scene_X_1733);
if(($logical7955=(scene_L_1737.v_u > f64(0.1)),$logical7955?true:(-(scene_h_1731) > f64((f64(scene_L_1737.v_d) - f64(1.2))))))(scene_i_1735 = Math.min(scene_i_1735,3.0));}
if(($logical7956=(scene_h_1731 < f64(7.0)),$logical7956?(scene_h_1731 >= f64(-(0.5))):false)){{let scene_j_1739:f64=1.0;for(;(scene_j_1739 < f64(scene_NL_1642));scene_j_1739++){let scene_cx_1741:f64=(f64((f64(-(scene_HW_1644)) + f64((f64(scene_j_1739) * f64(scene_LW_1646))))) + f64((f64(0.6) * f64(sin((f64(scene_ph_1640) - f64(scene_j_1739)))))));let scene_w_1743:f64=(f64(((f64(7.0) - f64(scene_h_1731)))) * f64(0.09));
if((Math.abs((f64(scene_X_1733) - f64(scene_cx_1741))) <= f64((f64(scene_w_1743) + f64(0.3)))))(scene_i_1735 = Math.min(scene_i_1735,3.0));else if(($logical7958=($logical7957=((f64(scene_cx_1741) - f64(scene_X_1733)) > f64((f64(scene_w_1743) + f64(0.3)))),$logical7957?((f64(scene_cx_1741) - f64(scene_X_1733)) < f64((f64(scene_w_1743) + f64(1.3)))):false),$logical7958?(scene_i_1735 == 4.0):false))(scene_i_1735 = 5.0);}}}
(scene_o2_1729.v_a = ((scene_h_1731 < f64(2.0))?0.86:0.95));
return $get7959(scene_C_1633,scene_i_1735);
return NaN;}
function scene_draw_1599($arg0:Writer=changetype<Writer>(0),scene_time_1750:f64=NaN,$arg2:Record1843=changetype<Record1843>(0)):void{scene_p_1749=$arg0;scene_o_1751=$arg2;scene_t_1753=shared_shift_838(scene_time_1750,scene_D_1603,scene_o_1751.v_seed);scene_C_1755=fit(scene_o_1751.v_palette,7.0);let scene_S_1757:Record6243=scene_at_1593(scene_t_1753,scene_o_1751.v_hover);let scene_lagX_1759:f64=(f64(scene_at_1593((f64(scene_t_1753) - f64(0.3)),scene_o_1751.v_hover).v_x) - f64(scene_S_1757.v_x));
let scene_g_1761:Record1624=scene_GRID_1605;
let scene_sh_1763:Record6845=scene_sheet_1597(scene_g_1761,scene_C_1755,scene_t_1753,scene_o_1751,scene_lagX_1759);let scene_top_1765:f64=scene_sh_1763.v_top;
let scene_look_1767:f64=((wrap(scene_t_1753,scene_D_1603) < f64(0.7))?0.0:((wrap(scene_t_1753,scene_D_1603) < f64(1.3))?1.0:((wrap(scene_t_1753,scene_D_1603) < f64(1.9))?-(1.0):0.0)));let scene_blink_1769:bool=($logical7960=(wrap(scene_t_1753,scene_D_1603) > f64(1.95)),$logical7960?(wrap(scene_t_1753,scene_D_1603) < f64(2.03)):false);
let scene_ey_1771:f64=(f64((f64(-(scene_top_1765)) + f64(scene_R_1607))) - f64(1.0));let scene_mo_1773:f64=(f64(0.5) + f64((f64(0.5) * f64(sin((f64((f64(((f64(scene_t_1753) / f64(scene_D_1603)))) * f64(TAU))) * f64(2.0)))))));
{const $items7961=[-(1.0),1.0];for(let $i7962:i32=0;$i7962<$items7961.length;$i7962++){let scene_s_1775:f64=$items7961[$i7962];{let scene_ex_1777:f64=(f64((f64((f64(scene_s_1775) * f64(4.0))) - f64((((scene_s_1775 > f64(0.0))?1.0:0.0))))) + f64(scene_look_1767));
if(scene_blink_1769)(scene_g_1761.set(scene_ex_1777,(f64(scene_ey_1771) + f64(2.0)),$get7963(scene_C_1755,1.0)) , scene_g_1761.set((f64(scene_ex_1777) + f64(1.0)),(f64(scene_ey_1771) + f64(2.0)),$get7964(scene_C_1755,1.0)));else {{let scene_k_1779:f64=0.0;for(;(scene_k_1779 < f64(4.0));scene_k_1779++)(scene_g_1761.set(scene_ex_1777,(f64(scene_ey_1771) + f64(scene_k_1779)),$get7965(scene_C_1755,0.0)) , scene_g_1761.set((f64(scene_ex_1777) + f64(1.0)),(f64(scene_ey_1771) + f64(scene_k_1779)),$get7966(scene_C_1755,0.0)));}
scene_g_1761.set((f64(scene_ex_1777) + f64((((scene_look_1767 < f64(0.0))?0.0:1.0)))),scene_ey_1771,$get7967(scene_C_1755,2.0));}}}}
let scene_my_1781:f64=(f64(scene_ey_1771) + f64(6.0));
scene_g_1761.set((f64(scene_look_1767) - f64(1.0)),scene_my_1781,$get7968(scene_C_1755,1.0));
scene_g_1761.set(scene_look_1767,scene_my_1781,$get7969(scene_C_1755,1.0));
if((scene_mo_1773 > f64(0.4)))(scene_g_1761.set((f64(scene_look_1767) - f64(1.0)),(f64(scene_my_1781) + f64(1.0)),$get7970(scene_C_1755,0.0)) , scene_g_1761.set(scene_look_1767,(f64(scene_my_1781) + f64(1.0)),$get7971(scene_C_1755,0.0)));
scene_g_1761.outline_F(scene_fn1788,0.95);
scene_g_1761.draw(scene_p_1749,1.0,scene_S_1757.v_x,scene_S_1757.v_y);
$cycle7972(scene_t_1753,scene_D_1603,12.0,(f64((f64(scene_o_1751.v_seed) * f64(3.0))) + f64(1.0)),scene_fn1796,scene_fn1804);
scene_p_1749.glow(scene_S_1757.v_x,(f64(scene_S_1757.v_y) - f64((f64(scene_top_1765) * f64(0.55)))),54.0,$get7973(scene_C_1755,3.0),0.3);
scene_p_1749.glow((f64(scene_S_1757.v_x) - f64(3.0)),(f64(scene_S_1757.v_y) - f64((f64(scene_top_1765) * f64(0.72)))),14.0,$get7974(scene_C_1755,5.0),0.12);}
function scene_fn1788(scene_x_1789:f64=NaN,scene_y_1790:f64=NaN,scene_nx_1791:f64=NaN,scene_ny_1792:f64=NaN):f64{return (((scene_ny_1792 > f64(0.0))?$get7975(scene_C_1755,2.0):$get7976(scene_C_1755,1.0)));
return NaN;}
function scene_fn1796(scene_r_1797:Rng=changetype<Rng>(0)):f64{return scene_r_1797.range(1.0,1.7);
return NaN;}
function scene_fn1804(scene_age_1805:f64=NaN,scene_L_1806:f64=NaN,scene_r_1807:Rng=changetype<Rng>(0),scene_i_1808:f64=NaN):void{let scene_S0_1810:Record6243=scene_at_1593(wrap((f64(scene_t_1753) - f64(scene_age_1805)),scene_D_1603),scene_o_1751.v_hover);let scene_k_1812:f64=(f64(scene_age_1805) / f64(scene_L_1806));let scene_x0_1814:f64=(f64(scene_S0_1810.v_x) + f64(scene_r_1807.range(-(10.0),10.0)));let scene_y0_1816:f64=(f64(scene_S0_1810.v_y) + f64(1.5));
let scene_x_1818:f64=(f64(scene_x0_1814) + f64((f64(sin((f64((f64(scene_age_1805) * f64(2.2))) + f64(scene_i_1808)))) * f64(2.4))));let scene_y_1820:f64=(f64((f64(scene_y0_1816) + f64((f64(scene_r_1807.range(5.0,11.0)) * f64(scene_age_1805))))) - f64((f64((f64(3.0) * f64(scene_age_1805))) * f64(scene_age_1805))));
let scene_a_1822:f64=(f64(Math.min(1.0,(f64(scene_k_1812) * f64(6.0)))) * f64(Math.min(1.0,(f64(((f64(1.0) - f64(scene_k_1812)))) * f64(2.2)))));let scene_tw_1824:f64=(f64(0.6) + f64((f64(0.4) * f64(sin((f64((f64(scene_age_1805) * f64(8.0))) + f64((f64(scene_i_1808) * f64(1.7)))))))));
scene_p_1749.dot(scene_x_1818,scene_y_1820,((scene_tw_1824 > f64(0.8))?$get7977(scene_C_1755,6.0):$get7978(scene_C_1755,5.0)),scene_a_1822);
if(scene_r_1807.chance(0.3))scene_p_1749.dot(scene_x_1818,(f64(scene_y_1820) - f64(1.0)),$get7979(scene_C_1755,4.0),(f64(scene_a_1822) * f64(0.7)));
scene_p_1749.glow(scene_x_1818,scene_y_1820,7.0,$get7980(scene_C_1755,4.0),(f64((f64(0.42) * f64(scene_a_1822))) * f64(scene_tw_1824)));}
function scene_drawBack_1601(scene_p_1830:Writer=changetype<Writer>(0),scene_time_1831:f64=NaN,scene_o_1832:Record1843=changetype<Record1843>(0)):void{let scene_t_1834:f64=shared_shift_838(scene_time_1831,scene_D_1603,scene_o_1832.v_seed);let scene_C_1836:Array<f64>=fit(scene_o_1832.v_palette,7.0);let scene_S_1838:Record6243=scene_at_1593(scene_t_1834,scene_o_1832.v_hover);let scene_hgt_1840:f64=clamp((f64(((f64(-(scene_S_1838.v_y)) - f64(8.0)))) / f64(16.0)));
shared_shadow_836(scene_p_1830,scene_S_1838.v_x,0.0,(f64(11.0) - f64((f64(3.0) * f64(scene_hgt_1840)))),1.6,$get7981(scene_C_1836,0.0),(f64(0.55) - f64((f64(0.2) * f64(scene_hgt_1840)))));
{let scene_x_1842:f64=-(24.0);for(;(scene_x_1842 <= f64(24.0));(scene_x_1842 += 6.0))scene_p_1830.glow((f64(scene_S_1838.v_x) + f64(scene_x_1842)),-(1.0),16.0,$get7982(scene_C_1836,4.0),(f64((f64(0.14) * f64(((f64(1.0) - f64((f64(Math.abs(scene_x_1842)) / f64(34.0)))))))) * f64(((f64(1.0) - f64((f64(0.4) * f64(scene_hgt_1840))))))));}}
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
let support_PF_615:Record2409=$object7983(1.0,2.0,4.0);
let support_B_617:Record2421=$object7984(0.0,1.0,2.0);
let shared_shift_838:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn844;
let scene_D_1603:f64=2.4;let scene_GRID_1605:Record1624=new Record1624(-(20.0),-(40.0),40.0,46.0);let scene_R_1607:f64=10.5;
function $array7875(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object7876():Record473{const r=new Record473();return r;}
function $get7878(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7879(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7881(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7885(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push7886(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object7887():Record514{const r=new Record514();return r;}
function $get7889(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7891(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object7893(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object7896(a0:f64):Record2332{const r=new Record2332();r.v_length=a0;return r;}
function $from7898(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array7900(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7901(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7902(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7904(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7905(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7906(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7907(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7908(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7909():Record3252{const r=new Record3252();return r;}
function $array7910(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7917(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7919(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7922(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7924(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7927(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7929(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7932(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7933(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7934(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7938(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object7942(a0:f64,a1:f64):Record6243{const r=new Record6243();r.v_x=a0;r.v_y=a1;return r;}
function $object7944(a0:((a0:f64,a1:f64)=>bool),a1:((a0:f64)=>f64),a2:f64):Record6845{const r=new Record6845();r.v_inside=a0;r.v_off=a1;r.v_top=a2;return r;}
function $object7945(a0:f64,a1:f64,a2:f64):Record6419{const r=new Record6419();r.v_j=a0;r.v_u=a1;r.v_d=a2;return r;}
function $get7959(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7963(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7964(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7965(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7966(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7967(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7968(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7969(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7970(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7971(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle7972(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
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
function $object7983(a0:f64,a1:f64,a2:f64):Record2409{const r=new Record2409();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object7984(a0:f64,a1:f64,a2:f64):Record2421{const r=new Record2421();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $store7989(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store7990(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store7991(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get7992(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7993(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store7994(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get7997(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7999(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8001(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8003(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8005(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8007(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8009(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8011(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8019():Record1348{const r=new Record1348();return r;}
function $get8021(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object8022():Record5150{const r=new Record5150();return r;}
function $get8025(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get8028(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8032(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8034(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8036(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8038(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8040(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8042(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8043(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8047(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8049(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8051(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8053(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8054(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8056(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8058(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8059(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8060(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8062(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8064(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8066(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8071(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8072(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8073(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8074(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8075(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8077(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8079(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8081(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8086(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8087(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8088(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8089(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8090(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8091(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8092(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8094(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get8095(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8096(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8097(a0:f64,a1:f64):Record1723{const r=new Record1723();r.v_a=a0;r.v_t=a1;return r;}
function $object8099(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2466|null,a12:f64,a13:f64):Record2466|null{const r=new Record2466();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get8101(a:Array<Record2466|null>,i:f64):Record2466|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2466>(0);}
function $array8108(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8110(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8111(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8112(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8113(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8114(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8115():Record2431{const r=new Record2431();return r;}

export function drawNative(time:f64):void{const o=new Record1843();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_hover=PARAM[6];o.v_seed=PARAM[1];scene_drawBack_1601(canvas,time%2.4,o);scene_draw_1599(canvas,time%2.4,o);}
