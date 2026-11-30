// Native port of critters/eyeball; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2378{v_length:f64=NaN;}
class Record3298{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3778{v_a:f64=NaN;v_t:f64=NaN;}
class Record6443{v_x:f64=NaN;v_y:f64=NaN;}
class Record1672{v_x0:f64=NaN;v_y0:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_c:Uint32Array=changetype<Uint32Array>(0);v_a:Float32Array=changetype<Float32Array>(0);v_tag:Uint8Array=changetype<Uint8Array>(0);v_o:Record3778=changetype<Record3778>(0);v_d:Uint8Array|null=changetype<Uint8Array>(0);constructor(shared_x0_858:f64=NaN,shared_y0_859:f64=NaN,shared_w_860:f64=NaN,shared_h_861:f64=NaN){(this.v_x0 = Math.floor(shared_x0_858));
(this.v_y0 = Math.floor(shared_y0_859));
(this.v_w = shared_w_860);
(this.v_h = shared_h_861);
(this.v_c = new Uint32Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_a = new Float32Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_tag = new Uint8Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_o = $object8720(1.0,0.0));}
idx(shared_x_869:f64=NaN,shared_y_870:f64=NaN):f64{let shared_ix_872:f64=(f64(Math.floor(shared_x_869)) - f64(this.v_x0));let shared_iy_874:f64=(f64(Math.floor(shared_y_870)) - f64(this.v_y0));
return (($logical8610=($logical8609=($logical8608=(shared_ix_872 < f64(0.0)),$logical8608?true:(shared_iy_874 < f64(0.0))),$logical8609?true:(shared_ix_872 >= f64(this.v_w))),$logical8610?true:(shared_iy_874 >= f64(this.v_h)))?-(1.0):(f64((f64(shared_iy_874) * f64(this.v_w))) + f64(shared_ix_872)));
return NaN;}
set(shared_x_885:f64=NaN,shared_y_886:f64=NaN,shared_c_887:f64=NaN,shared_a_888:f64=1.0,shared_tag_889:f64=0.0):void{let shared_i_891:f64=this.idx(shared_x_885,shared_y_886);
if(truth(($logical8611=(shared_i_891 >= f64(0.0)),$logical8611?shared_c_887:0.0)))((($store8612(this.v_c,shared_i_891,shared_c_887)) , ($store8613(this.v_a,shared_i_891,shared_a_888))) , ($store8614(this.v_tag,shared_i_891,shared_tag_889)));}
get(shared_x_899:f64=NaN,shared_y_900:f64=NaN):f64{let shared_i_902:f64=this.idx(shared_x_899,shared_y_900);
return ((shared_i_902 < f64(0.0))?0.0:$get8615(this.v_c,shared_i_902));
return NaN;}
tagAt(shared_x_910:f64=NaN,shared_y_911:f64=NaN):f64{let shared_i_913:f64=this.idx(shared_x_910,shared_y_911);
return ((shared_i_913 < f64(0.0))?0.0:$get8616(this.v_tag,shared_i_913));
return NaN;}
erase(shared_x_921:f64=NaN,shared_y_922:f64=NaN):void{let shared_i_924:f64=this.idx(shared_x_921,shared_y_922);
if((shared_i_924 >= f64(0.0)))$store8617(this.v_c,shared_i_924,0.0);}
shade(shared_x0_935:f64=NaN,shared_y0_936:f64=NaN,shared_x1_937:f64=NaN,shared_y1_938:f64=NaN,shared_fn_939:((a0:f64,a1:f64,a2:Record3778)=>f64)=changetype<((a0:f64,a1:f64,a2:Record3778)=>f64)>(0)):void{let shared_o_941:Record3778=this.v_o;
{let shared_y_943:f64=Math.floor(shared_y0_936);for(;(shared_y_943 <= f64(Math.floor(shared_y1_938)));shared_y_943++){let shared_x_945:f64=Math.floor(shared_x0_935);for(;(shared_x_945 <= f64(Math.floor(shared_x1_937)));shared_x_945++){(shared_o_941.v_a = 1.0);
(shared_o_941.v_t = 0.0);
let shared_c_947:f64=shared_fn_939((f64(shared_x_945) + f64(0.5)),(f64(shared_y_943) + f64(0.5)),shared_o_941);
if(truth(shared_c_947))this.set(shared_x_945,shared_y_943,shared_c_947,shared_o_941.v_a,shared_o_941.v_t);}}}}
ellipse_N($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=1.0):void{shared_cx_959=$arg0;shared_cy_960=$arg1;shared_rx_961=$arg2;shared_ry_962=$arg3;shared_c_963=$arg4;shared_a_964=$arg5;if(($logical8618=(shared_rx_961 <= f64(0.0)),$logical8618?true:(shared_ry_962 <= f64(0.0))))return;
this.shade((f64(shared_cx_959) - f64(shared_rx_961)),(f64(shared_cy_960) - f64(shared_ry_962)),(f64(shared_cx_959) + f64(shared_rx_961)),(f64(shared_cy_960) + f64(shared_ry_962)),shared_fn970);}
ellipse_F($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg5:f64=1.0):void{shared_cx_989=$arg0;shared_cy_990=$arg1;shared_rx_991=$arg2;shared_ry_992=$arg3;shared_c_993=$arg4;shared_a_994=$arg5;if(($logical8619=(shared_rx_991 <= f64(0.0)),$logical8619?true:(shared_ry_992 <= f64(0.0))))return;
this.shade((f64(shared_cx_989) - f64(shared_rx_991)),(f64(shared_cy_990) - f64(shared_ry_992)),(f64(shared_cx_989) + f64(shared_rx_991)),(f64(shared_cy_990) + f64(shared_ry_992)),shared_fn1000);}
line_N(shared_x0_1019:f64=NaN,shared_y0_1020:f64=NaN,shared_x1_1021:f64=NaN,shared_y1_1022:f64=NaN,shared_c_1023:f64=NaN,shared_a_1024:f64=1.0):void{let shared_n_1026:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1021) - f64(shared_x0_1019))),Math.abs((f64(shared_y1_1022) - f64(shared_y0_1020))))));
{let shared_i_1028:f64=0.0;for(;(shared_i_1028 <= f64(shared_n_1026));shared_i_1028++)this.set((f64(shared_x0_1019) + f64((f64(((f64(((f64(shared_x1_1021) - f64(shared_x0_1019)))) * f64(shared_i_1028)))) / f64(shared_n_1026)))),(f64(shared_y0_1020) + f64((f64(((f64(((f64(shared_y1_1022) - f64(shared_y0_1020)))) * f64(shared_i_1028)))) / f64(shared_n_1026)))),shared_c_1023,shared_a_1024);}}
line_F(shared_x0_1040:f64=NaN,shared_y0_1041:f64=NaN,shared_x1_1042:f64=NaN,shared_y1_1043:f64=NaN,shared_c_1044:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_1045:f64=1.0):void{let shared_n_1047:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1042) - f64(shared_x0_1040))),Math.abs((f64(shared_y1_1043) - f64(shared_y0_1041))))));
{let shared_i_1049:f64=0.0;for(;(shared_i_1049 <= f64(shared_n_1047));shared_i_1049++)this.set((f64(shared_x0_1040) + f64((f64(((f64(((f64(shared_x1_1042) - f64(shared_x0_1040)))) * f64(shared_i_1049)))) / f64(shared_n_1047)))),(f64(shared_y0_1041) + f64((f64(((f64(((f64(shared_y1_1043) - f64(shared_y0_1041)))) * f64(shared_i_1049)))) / f64(shared_n_1047)))),shared_c_1044((f64(shared_i_1049) / f64(shared_n_1047))),shared_a_1045);}}
tube_NN(shared_pts_1059:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1060:f64=NaN,$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1061=$arg2;shared_a_1062=$arg3;{let shared_k_1064:f64=1.0;for(;(shared_k_1064 < f64(shared_pts_1059.length));shared_k_1064++){const $bind8621:Array<f64>|null=$get8620(shared_pts_1059,(f64(shared_k_1064) - f64(1.0)));let shared_ax_1067:f64=$bind8621![0];let shared_ay_1069:f64=$bind8621![1];const $bind8623:Array<f64>|null=$get8622(shared_pts_1059,shared_k_1064);let shared_bx_1072:f64=$bind8623![0];let shared_by_1074:f64=$bind8623![1];let shared_L_1076:f64=Math.max(1.0,hypot((f64(shared_bx_1072) - f64(shared_ax_1067)),(f64(shared_by_1074) - f64(shared_ay_1069))));
{let shared_s_1078:f64=0.0;for(;(shared_s_1078 <= f64(shared_L_1076));(shared_s_1078 += 0.5)){let shared_u_1080:f64=(f64(((f64((f64(shared_k_1064) - f64(1.0))) + f64((f64(shared_s_1078) / f64(shared_L_1076)))))) / f64(((f64(shared_pts_1059.length) - f64(1.0)))));shared_rr_1082=shared_r_1060;
shared_x_1084=(f64(shared_ax_1067) + f64((f64(((f64(((f64(shared_bx_1072) - f64(shared_ax_1067)))) * f64(shared_s_1078)))) / f64(shared_L_1076))));shared_y_1086=(f64(shared_ay_1069) + f64((f64(((f64(((f64(shared_by_1074) - f64(shared_ay_1069)))) * f64(shared_s_1078)))) / f64(shared_L_1076))));
if((shared_rr_1082 < f64(0.75))){this.set(shared_x_1084,shared_y_1086,shared_c_1061,shared_a_1062);
continue;}
this.shade((f64(shared_x_1084) - f64(shared_rr_1082)),(f64(shared_y_1086) - f64(shared_rr_1082)),(f64(shared_x_1084) + f64(shared_rr_1082)),(f64(shared_y_1086) + f64(shared_rr_1082)),shared_fn1092);}}}}}
tube_FN(shared_pts_1107:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1108:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1109=$arg2;shared_a_1110=$arg3;{let shared_k_1112:f64=1.0;for(;(shared_k_1112 < f64(shared_pts_1107.length));shared_k_1112++){const $bind8625:Array<f64>|null=$get8624(shared_pts_1107,(f64(shared_k_1112) - f64(1.0)));let shared_ax_1115:f64=$bind8625![0];let shared_ay_1117:f64=$bind8625![1];const $bind8627:Array<f64>|null=$get8626(shared_pts_1107,shared_k_1112);let shared_bx_1120:f64=$bind8627![0];let shared_by_1122:f64=$bind8627![1];let shared_L_1124:f64=Math.max(1.0,hypot((f64(shared_bx_1120) - f64(shared_ax_1115)),(f64(shared_by_1122) - f64(shared_ay_1117))));
{let shared_s_1126:f64=0.0;for(;(shared_s_1126 <= f64(shared_L_1124));(shared_s_1126 += 0.5)){let shared_u_1128:f64=(f64(((f64((f64(shared_k_1112) - f64(1.0))) + f64((f64(shared_s_1126) / f64(shared_L_1124)))))) / f64(((f64(shared_pts_1107.length) - f64(1.0)))));shared_rr_1130=shared_r_1108(shared_u_1128);
shared_x_1132=(f64(shared_ax_1115) + f64((f64(((f64(((f64(shared_bx_1120) - f64(shared_ax_1115)))) * f64(shared_s_1126)))) / f64(shared_L_1124))));shared_y_1134=(f64(shared_ay_1117) + f64((f64(((f64(((f64(shared_by_1122) - f64(shared_ay_1117)))) * f64(shared_s_1126)))) / f64(shared_L_1124))));
if((shared_rr_1130 < f64(0.75))){this.set(shared_x_1132,shared_y_1134,shared_c_1109,shared_a_1110);
continue;}
this.shade((f64(shared_x_1132) - f64(shared_rr_1130)),(f64(shared_y_1134) - f64(shared_rr_1130)),(f64(shared_x_1132) + f64(shared_rr_1130)),(f64(shared_y_1134) + f64(shared_rr_1130)),shared_fn1140);}}}}}
tube_NF(shared_pts_1155:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1156:f64=NaN,$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1157=$arg2;shared_a_1158=$arg3;{let shared_k_1160:f64=1.0;for(;(shared_k_1160 < f64(shared_pts_1155.length));shared_k_1160++){const $bind8629:Array<f64>|null=$get8628(shared_pts_1155,(f64(shared_k_1160) - f64(1.0)));let shared_ax_1163:f64=$bind8629![0];let shared_ay_1165:f64=$bind8629![1];const $bind8631:Array<f64>|null=$get8630(shared_pts_1155,shared_k_1160);let shared_bx_1168:f64=$bind8631![0];let shared_by_1170:f64=$bind8631![1];let shared_L_1172:f64=Math.max(1.0,hypot((f64(shared_bx_1168) - f64(shared_ax_1163)),(f64(shared_by_1170) - f64(shared_ay_1165))));
{let shared_s_1174:f64=0.0;for(;(shared_s_1174 <= f64(shared_L_1172));(shared_s_1174 += 0.5)){shared_u_1176=(f64(((f64((f64(shared_k_1160) - f64(1.0))) + f64((f64(shared_s_1174) / f64(shared_L_1172)))))) / f64(((f64(shared_pts_1155.length) - f64(1.0)))));shared_rr_1178=shared_r_1156;
shared_x_1180=(f64(shared_ax_1163) + f64((f64(((f64(((f64(shared_bx_1168) - f64(shared_ax_1163)))) * f64(shared_s_1174)))) / f64(shared_L_1172))));shared_y_1182=(f64(shared_ay_1165) + f64((f64(((f64(((f64(shared_by_1170) - f64(shared_ay_1165)))) * f64(shared_s_1174)))) / f64(shared_L_1172))));
if((shared_rr_1178 < f64(0.75))){this.set(shared_x_1180,shared_y_1182,shared_c_1157(shared_u_1176,0.0),shared_a_1158);
continue;}
this.shade((f64(shared_x_1180) - f64(shared_rr_1178)),(f64(shared_y_1182) - f64(shared_rr_1178)),(f64(shared_x_1180) + f64(shared_rr_1178)),(f64(shared_y_1182) + f64(shared_rr_1178)),shared_fn1188);}}}}}
tube_FF(shared_pts_1203:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1204:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1205=$arg2;shared_a_1206=$arg3;{let shared_k_1208:f64=1.0;for(;(shared_k_1208 < f64(shared_pts_1203.length));shared_k_1208++){const $bind8633:Array<f64>|null=$get8632(shared_pts_1203,(f64(shared_k_1208) - f64(1.0)));let shared_ax_1211:f64=$bind8633![0];let shared_ay_1213:f64=$bind8633![1];const $bind8635:Array<f64>|null=$get8634(shared_pts_1203,shared_k_1208);let shared_bx_1216:f64=$bind8635![0];let shared_by_1218:f64=$bind8635![1];let shared_L_1220:f64=Math.max(1.0,hypot((f64(shared_bx_1216) - f64(shared_ax_1211)),(f64(shared_by_1218) - f64(shared_ay_1213))));
{let shared_s_1222:f64=0.0;for(;(shared_s_1222 <= f64(shared_L_1220));(shared_s_1222 += 0.5)){shared_u_1224=(f64(((f64((f64(shared_k_1208) - f64(1.0))) + f64((f64(shared_s_1222) / f64(shared_L_1220)))))) / f64(((f64(shared_pts_1203.length) - f64(1.0)))));shared_rr_1226=shared_r_1204(shared_u_1224);
shared_x_1228=(f64(shared_ax_1211) + f64((f64(((f64(((f64(shared_bx_1216) - f64(shared_ax_1211)))) * f64(shared_s_1222)))) / f64(shared_L_1220))));shared_y_1230=(f64(shared_ay_1213) + f64((f64(((f64(((f64(shared_by_1218) - f64(shared_ay_1213)))) * f64(shared_s_1222)))) / f64(shared_L_1220))));
if((shared_rr_1226 < f64(0.75))){this.set(shared_x_1228,shared_y_1230,shared_c_1205(shared_u_1224,0.0),shared_a_1206);
continue;}
this.shade((f64(shared_x_1228) - f64(shared_rr_1226)),(f64(shared_y_1230) - f64(shared_rr_1226)),(f64(shared_x_1228) + f64(shared_rr_1226)),(f64(shared_y_1230) + f64(shared_rr_1226)),shared_fn1236);}}}}}
poly_N($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:f64=NaN,$arg2:f64=1.0):void{shared_pts_1250=$arg0;shared_c_1251=$arg1;shared_a_1252=$arg2;let shared_x0_1254:f64=Infinity;let shared_y0_1256:f64=Infinity;let shared_x1_1258:f64=-(Infinity);let shared_y1_1260:f64=-(Infinity);
{const $items8636=shared_pts_1250;for(let $i8637:i32=0;$i8637<$items8636.length;$i8637++){const $bind8638:Array<f64>|null=$items8636[$i8637];let shared_x_1263:f64=$bind8638![0];let shared_y_1265:f64=$bind8638![1];(((((shared_x0_1254 = Math.min(shared_x0_1254,shared_x_1263))) , ((shared_x1_1258 = Math.max(shared_x1_1258,shared_x_1263)))) , ((shared_y0_1256 = Math.min(shared_y0_1256,shared_y_1265)))) , ((shared_y1_1260 = Math.max(shared_y1_1260,shared_y_1265))));}}
shared_n_1267=shared_pts_1250.length;
this.shade(shared_x0_1254,shared_y0_1256,shared_x1_1258,shared_y1_1260,shared_fn1273);}
poly_F($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg2:f64=1.0):void{shared_pts_1301=$arg0;shared_c_1302=$arg1;shared_a_1303=$arg2;let shared_x0_1305:f64=Infinity;let shared_y0_1307:f64=Infinity;let shared_x1_1309:f64=-(Infinity);let shared_y1_1311:f64=-(Infinity);
{const $items8639=shared_pts_1301;for(let $i8640:i32=0;$i8640<$items8639.length;$i8640++){const $bind8641:Array<f64>|null=$items8639[$i8640];let shared_x_1314:f64=$bind8641![0];let shared_y_1316:f64=$bind8641![1];(((((shared_x0_1305 = Math.min(shared_x0_1305,shared_x_1314))) , ((shared_x1_1309 = Math.max(shared_x1_1309,shared_x_1314)))) , ((shared_y0_1307 = Math.min(shared_y0_1307,shared_y_1316)))) , ((shared_y1_1311 = Math.max(shared_y1_1311,shared_y_1316))));}}
shared_n_1318=shared_pts_1301.length;
this.shade(shared_x0_1305,shared_y0_1307,shared_x1_1309,shared_y1_1311,shared_fn1324);}
sprite($arg0:Array<string>=changetype<Array<string>>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:Record1348=$object8642()):void{shared_rows_1354=$arg0;shared_pal_1355=$arg1;shared_X_1356=$arg2;shared_Y_1357=$arg3;const $bind8643:Record1348=$arg4;shared_ax_1359=(isNaN($bind8643.v_ax)?0.0:$bind8643.v_ax);shared_ay_1361=(isNaN($bind8643.v_ay)?0.0:$bind8643.v_ay);shared_sx_1363=(isNaN($bind8643.v_sx)?1.0:$bind8643.v_sx);shared_sy_1365=(isNaN($bind8643.v_sy)?1.0:$bind8643.v_sy);let shared_rot_1367:f64=(isNaN($bind8643.v_rot)?0.0:$bind8643.v_rot);shared_flip_1369=($bind8643.has_v_flip?$bind8643.v_flip:false);shared_H_1371=shared_rows_1354.length;shared_W_1373=$get8644(shared_rows_1354,0.0).length;let shared_cache_1375:Record5196=$object8645();
shared_col_1377=shared_fn1381;
if(($logical8647=($logical8646=(shared_sx_1363 == 1.0),$logical8646?(shared_sy_1365 == 1.0):false),$logical8647?(shared_rot_1367 == 0.0):false)){{let shared_r_1384:f64=0.0;for(;(shared_r_1384 < f64(shared_H_1371));shared_r_1384++){let shared_q_1386:f64=0.0;for(;(shared_q_1386 < f64(shared_W_1373));shared_q_1386++){let shared_ch_1388:string=$get8648(shared_rows_1354,shared_r_1384)[i32((shared_flip_1369?(f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_q_1386)):shared_q_1386))];
if(($logical8649=(shared_ch_1388 == "."),$logical8649?true:(shared_ch_1388 == " ")))continue;
let shared_c_1390:f64=shared_col_1377(shared_ch_1388);
if(truth(shared_c_1390))this.set((f64(round((f64(shared_X_1356) - f64(((shared_flip_1369?(f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_ax_1359)):shared_ax_1359)))))) + f64(shared_q_1386)),(f64(round((f64(shared_Y_1357) - f64(shared_ay_1361)))) + f64(shared_r_1384)),shared_c_1390);}}}
return;}
shared_cs_1392=cos(shared_rot_1367);shared_sn_1394=sin(shared_rot_1367);
let shared_R_1396:f64=(f64(hypot((f64(Math.max(shared_ax_1359,(f64(shared_W_1373) - f64(shared_ax_1359)))) * f64(Math.abs(shared_sx_1363))),(f64(Math.max(shared_ay_1361,(f64(shared_H_1371) - f64(shared_ay_1361)))) * f64(Math.abs(shared_sy_1365))))) + f64(1.0));
this.shade((f64(shared_X_1356) - f64(shared_R_1396)),(f64(shared_Y_1357) - f64(shared_R_1396)),(f64(shared_X_1356) + f64(shared_R_1396)),(f64(shared_Y_1357) + f64(shared_R_1396)),shared_fn1401);}
depths(shared_max_1424:f64=4.0):Uint8Array|null{const $bind8650:Record1672=this;let shared_w_1427:f64=$bind8650.v_w;let shared_h_1429:f64=$bind8650.v_h;let shared_c_1431:Uint32Array=$bind8650.v_c;let shared_d_1433:Uint8Array|null=new Uint8Array(i32((f64(shared_w_1427) * f64(shared_h_1429))));let shared_q_1435:Array<f64>=[];
{let shared_i_1437:f64=0.0;for(;(shared_i_1437 < f64((f64(shared_w_1427) * f64(shared_h_1429))));shared_i_1437++){if(!(truth($get8651(shared_c_1431,shared_i_1437))))continue;
let shared_x_1439:f64=(f64(shared_i_1437) % f64(shared_w_1427));let shared_y_1441:f64=f64(i32(i64(((f64(shared_i_1437) / f64(shared_w_1427)))))|i32(i64(0.0)));
if(($logical8662=($logical8660=($logical8658=($logical8656=($logical8654=($logical8653=($logical8652=(shared_x_1439 == 0.0),$logical8652?true:(shared_y_1441 == 0.0)),$logical8653?true:(shared_x_1439 == (f64(shared_w_1427) - f64(1.0)))),$logical8654?true:(shared_y_1441 == (f64(shared_h_1429) - f64(1.0)))),$logical8656?true:!(truth($get8655(shared_c_1431,(f64(shared_i_1437) - f64(1.0)))))),$logical8658?true:!(truth($get8657(shared_c_1431,(f64(shared_i_1437) + f64(1.0)))))),$logical8660?true:!(truth($get8659(shared_c_1431,(f64(shared_i_1437) - f64(shared_w_1427)))))),$logical8662?true:!(truth($get8661(shared_c_1431,(f64(shared_i_1437) + f64(shared_w_1427)))))))(($store8663(shared_d_1433,shared_i_1437,1.0)) , shared_q_1435.push(shared_i_1437));}}
{let shared_k_1443:f64=0.0;for(;(shared_k_1443 < f64(shared_q_1435.length));shared_k_1443++){let shared_i_1445:f64=$get8665(shared_q_1435,shared_k_1443);let shared_v_1447:f64=$get8666(shared_d_1433,shared_i_1445);
if((shared_v_1447 >= f64(shared_max_1424)))continue;
{const $items8667=[(f64(shared_i_1445) - f64(1.0)),(f64(shared_i_1445) + f64(1.0)),(f64(shared_i_1445) - f64(shared_w_1427)),(f64(shared_i_1445) + f64(shared_w_1427))];for(let $i8668:i32=0;$i8668<$items8667.length;$i8668++){let shared_j_1449:f64=$items8667[$i8668];if(($logical8673=($logical8671=($logical8669=(shared_j_1449 >= f64(0.0)),$logical8669?(shared_j_1449 < f64((f64(shared_w_1427) * f64(shared_h_1429)))):false),$logical8671?$get8670(shared_c_1431,shared_j_1449):0.0),truth($logical8673)?!(truth($get8672(shared_d_1433,shared_j_1449))):false))(($store8674(shared_d_1433,shared_j_1449,(f64(shared_v_1447) + f64(1.0)))) , shared_q_1435.push(shared_j_1449));}}}}
{let shared_i_1451:f64=0.0;for(;(shared_i_1451 < f64((f64(shared_w_1427) * f64(shared_h_1429))));shared_i_1451++)if(($logical8678=$get8676(shared_c_1431,shared_i_1451),truth($logical8678)?!(truth($get8677(shared_d_1433,shared_i_1451))):false))$store8679(shared_d_1433,shared_i_1451,shared_max_1424);}
(this.v_d = shared_d_1433);
return shared_d_1433;
return changetype<Uint8Array>(0);}
depth(shared_x_1459:f64=NaN,shared_y_1460:f64=NaN):f64{let shared_i_1462:f64=this.idx(shared_x_1459,shared_y_1460);
return (($logical8680=(shared_i_1462 < f64(0.0)),$logical8680?true:!((this.v_d!=null)))?0.0:$get8681(this.v_d,shared_i_1462));
return NaN;}
outline_N(shared_c_1470:f64=NaN,shared_a_1471:f64=1.0):void{let shared_src_1473:Uint32Array=this.v_c.slice();let shared_w_1475:f64=this.v_w;let shared_h_1477:f64=this.v_h;let shared_fn_1479:bool=false;
{let shared_y_1481:f64=0.0;for(;(shared_y_1481 < f64(shared_h_1477));shared_y_1481++){let shared_x_1483:f64=0.0;for(;(shared_x_1483 < f64(shared_w_1475));shared_x_1483++){let shared_i_1485:f64=(f64((f64(shared_y_1481) * f64(shared_w_1475))) + f64(shared_x_1483));
if(truth($get8682(shared_src_1473,shared_i_1485)))continue;
let shared_l_1487:f64=($logical8684=(shared_x_1483 > f64(0.0)),$logical8684?$get8683(shared_src_1473,(f64(shared_i_1485) - f64(1.0))):0.0);let shared_r_1489:f64=($logical8686=(shared_x_1483 < f64((f64(shared_w_1475) - f64(1.0)))),$logical8686?$get8685(shared_src_1473,(f64(shared_i_1485) + f64(1.0))):0.0);let shared_u_1491:f64=($logical8688=(shared_y_1481 > f64(0.0)),$logical8688?$get8687(shared_src_1473,(f64(shared_i_1485) - f64(shared_w_1475))):0.0);let shared_d_1493:f64=($logical8690=(shared_y_1481 < f64((f64(shared_h_1477) - f64(1.0)))),$logical8690?$get8689(shared_src_1473,(f64(shared_i_1485) + f64(shared_w_1475))):0.0);
if(!(truth((($logical8693=($logical8692=($logical8691=shared_l_1487,truth($logical8691)?$logical8691:shared_r_1489),truth($logical8692)?$logical8692:shared_u_1491),truth($logical8693)?$logical8693:shared_d_1493)))))continue;
let shared_col_1495:f64=shared_c_1470;
if(truth(shared_col_1495))((($store8694(this.v_c,shared_i_1485,shared_col_1495)) , ($store8695(this.v_a,shared_i_1485,shared_a_1471))) , ($store8696(this.v_tag,shared_i_1485,255.0)));}}}}
outline_F(shared_c_1503:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0),shared_a_1504:f64=1.0):void{let shared_src_1506:Uint32Array=this.v_c.slice();let shared_w_1508:f64=this.v_w;let shared_h_1510:f64=this.v_h;let shared_fn_1512:bool=true;
{let shared_y_1514:f64=0.0;for(;(shared_y_1514 < f64(shared_h_1510));shared_y_1514++){let shared_x_1516:f64=0.0;for(;(shared_x_1516 < f64(shared_w_1508));shared_x_1516++){let shared_i_1518:f64=(f64((f64(shared_y_1514) * f64(shared_w_1508))) + f64(shared_x_1516));
if(truth($get8697(shared_src_1506,shared_i_1518)))continue;
let shared_l_1520:f64=($logical8699=(shared_x_1516 > f64(0.0)),$logical8699?$get8698(shared_src_1506,(f64(shared_i_1518) - f64(1.0))):0.0);let shared_r_1522:f64=($logical8701=(shared_x_1516 < f64((f64(shared_w_1508) - f64(1.0)))),$logical8701?$get8700(shared_src_1506,(f64(shared_i_1518) + f64(1.0))):0.0);let shared_u_1524:f64=($logical8703=(shared_y_1514 > f64(0.0)),$logical8703?$get8702(shared_src_1506,(f64(shared_i_1518) - f64(shared_w_1508))):0.0);let shared_d_1526:f64=($logical8705=(shared_y_1514 < f64((f64(shared_h_1510) - f64(1.0)))),$logical8705?$get8704(shared_src_1506,(f64(shared_i_1518) + f64(shared_w_1508))):0.0);
if(!(truth((($logical8708=($logical8707=($logical8706=shared_l_1520,truth($logical8706)?$logical8706:shared_r_1522),truth($logical8707)?$logical8707:shared_u_1524),truth($logical8708)?$logical8708:shared_d_1526)))))continue;
let shared_col_1528:f64=shared_c_1503((f64(this.v_x0) + f64(shared_x_1516)),(f64(this.v_y0) + f64(shared_y_1514)),(f64(((truth(shared_l_1520)?1.0:0.0))) - f64(((truth(shared_r_1522)?1.0:0.0)))),(f64(((truth(shared_u_1524)?1.0:0.0))) - f64(((truth(shared_d_1526)?1.0:0.0)))));
if(truth(shared_col_1528))((($store8709(this.v_c,shared_i_1518,shared_col_1528)) , ($store8710(this.v_a,shared_i_1518,shared_a_1504))) , ($store8711(this.v_tag,shared_i_1518,255.0)));}}}}
recolor(shared_fn_1535:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)>(0)):void{{let shared_i_1537:f64=0.0;for(;(shared_i_1537 < f64((f64(this.v_w) * f64(this.v_h))));shared_i_1537++){if(!(truth($get8712(this.v_c,shared_i_1537))))continue;
$store8717(this.v_c,shared_i_1537,($logical8716=shared_fn_1535((f64(this.v_x0) + f64(((f64(shared_i_1537) % f64(this.v_w))))),(f64(this.v_y0) + f64((f64(i32(i64(((f64(shared_i_1537) / f64(this.v_w)))))|i32(i64(0.0)))))),$get8713(this.v_c,shared_i_1537),$get8714(this.v_a,shared_i_1537),$get8715(this.v_tag,shared_i_1537)),truth($logical8716)?$logical8716:0.0));}}}
draw(shared_p_1546:Writer=changetype<Writer>(0),shared_fade_1547:f64=1.0,shared_dx_1548:f64=0.0,shared_dy_1549:f64=0.0):void{let shared_X_1551:f64=(f64(this.v_x0) + f64(round(shared_dx_1548)));let shared_Y_1553:f64=(f64(this.v_y0) + f64(round(shared_dy_1549)));
{let shared_y_1555:f64=0.0;for(;(shared_y_1555 < f64(this.v_h));shared_y_1555++){let shared_x_1557:f64=0.0;for(;(shared_x_1557 < f64(this.v_w));shared_x_1557++){let shared_i_1559:f64=(f64((f64(shared_y_1555) * f64(this.v_w))) + f64(shared_x_1557));let shared_c_1561:f64=$get8718(this.v_c,shared_i_1559);
if(!(truth(shared_c_1561)))continue;
let shared_a_1563:f64=$get8719(this.v_a,shared_i_1559);
if((shared_a_1563 >= f64(0.999)))shared_p_1546.dot((f64(shared_X_1551) + f64(shared_x_1557)),(f64(shared_Y_1553) + f64(shared_y_1555)),shared_c_1561,shared_fade_1547);else shared_p_1546.blend((f64(shared_X_1551) + f64(shared_x_1557)),(f64(shared_Y_1553) + f64(shared_y_1555)),shared_c_1561,(f64(shared_a_1563) * f64(shared_fade_1547)));}}}}
clear():Record1672{this.v_c.fill(colorBits(0.0));
this.v_tag.fill(u8(0.0));
(this.v_d = null);
return this;
return changetype<Record1672>(0);}}
class Record1883{v_palette:Array<f64>=changetype<Array<f64>>(0);v_flesh:Array<f64>=changetype<Array<f64>>(0);v_iris:Array<f64>=changetype<Array<f64>>(0);v_hover:f64=NaN;v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record2512|null>=changetype<Array<Record2512|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2477=$object8738()){(this.v_list = []);
(this.v_ground = ($nullish8739=support_opts_625.v_ground,($nullish8739==null?(support_fn628):$nullish8739)));}
add(support_b_635:Record2512|null=changetype<Record2512>(0)):void{let support_life_637:f64=($nullish8721=support_b_635!.v_life,(isNaN($nullish8721)?1.0:$nullish8721));
this.v_list.push($object8722(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2512|null=$get8724(this.v_list,support_i_649);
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
if(($logical8726=($logical8725=(support_b_651!.v_g <= f64(0.0)),$logical8725?true:(support_b_651!.v_y < f64(support_floor_653))),$logical8726?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical8727=(support_b_651!.v_bounce > f64(0.0)),$logical8727?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items8728=this.v_list;for(let $i8729:i32=0;$i8729<$items8728.length;$i8729++){let support_b_663:Record2512|null=$items8728[$i8729];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array8731(((($nullish8732=support_b_663!.v_ramp,($nullish8732==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish8732))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get8733(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get8734(support_R_673,(f64(support_n_675) - f64(1.0))):$get8735(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get8736(support_R_673,(f64(support_n_675) - f64(3.0))):$get8737(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2455{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2467{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1348{v_ax:f64=NaN;v_ay:f64=NaN;v_sx:f64=NaN;v_sy:f64=NaN;v_rot:f64=NaN;v_flip:bool=false;has_v_flip:bool=false;}
class Record5196{}
class Record2512{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2477{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical8466:bool=false;
let $logical8475:f64=NaN;
let $logical8476:f64=NaN;
let $logical8495:bool=false;
let $nullish8503:f64=NaN;
let $nullish8504:f64=NaN;
let $logical8505:bool=false;
let $logical8506:bool=false;
let $logical8507:bool=false;
let $logical8508:bool=false;
let $logical8510:bool=false;
let $logical8512:bool=false;
let $logical8513:bool=false;
let $logical8518:bool=false;
let $logical8523:bool=false;
let $logical8527:bool=false;
let $logical8528:bool=false;
let $logical8529:bool=false;
let $logical8531:bool=false;
let $logical8532:bool=false;
let $logical8533:bool=false;
let $logical8536:bool=false;
let $logical8541:bool=false;
let $logical8568:bool=false;
let $logical8592:bool=false;
let $logical8593:Array<f64>|null=changetype<Array<f64>>(0);
let $logical8600:bool=false;
let $logical8608:bool=false;
let $logical8609:bool=false;
let $logical8610:bool=false;
let $logical8611:bool=false;
let $logical8618:bool=false;
let $logical8619:bool=false;
let $logical8646:bool=false;
let $logical8647:bool=false;
let $logical8649:bool=false;
let $logical8652:bool=false;
let $logical8653:bool=false;
let $logical8654:bool=false;
let $logical8656:bool=false;
let $logical8658:bool=false;
let $logical8660:bool=false;
let $logical8662:bool=false;
let $logical8669:bool=false;
let $logical8671:bool=false;
let $logical8673:f64=NaN;
let $logical8678:f64=NaN;
let $logical8680:bool=false;
let $logical8684:bool=false;
let $logical8686:bool=false;
let $logical8688:bool=false;
let $logical8690:bool=false;
let $logical8691:f64=NaN;
let $logical8692:f64=NaN;
let $logical8693:f64=NaN;
let $logical8699:bool=false;
let $logical8701:bool=false;
let $logical8703:bool=false;
let $logical8705:bool=false;
let $logical8706:f64=NaN;
let $logical8707:f64=NaN;
let $logical8708:f64=NaN;
let $logical8716:f64=NaN;
let $nullish8721:f64=NaN;
let $logical8725:bool=false;
let $logical8726:bool=false;
let $logical8727:bool=false;
let $nullish8730:Array<f64>=changetype<Array<f64>>(0);
let $nullish8732:Array<f64>=changetype<Array<f64>>(0);
let $nullish8739:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_cy_1820:f64=NaN;
let scene_cx_1818:f64=NaN;
let scene_r_1816:f64=NaN;
let scene_Fl_1802:Array<f64>=changetype<Array<f64>>(0);
let scene_t_1798:f64=NaN;
let scene_flit_1764:((a0:f64,a1:f64,a2:f64)=>bool)=changetype<((a0:f64,a1:f64,a2:f64)=>bool)>(0);
let scene_dn_1762:f64=NaN;
let scene_up_1760:f64=NaN;
let scene_pr_1739:f64=NaN;
let scene_ir_1737:f64=NaN;
let scene_fy_1735:f64=NaN;
let scene_fx_1733:f64=NaN;
let scene_lit_1697:((a0:f64,a1:f64,a2:f64)=>bool)=changetype<((a0:f64,a1:f64,a2:f64)=>bool)>(0);
let scene_ly_1691:f64=NaN;
let scene_lx_1689:f64=NaN;
let scene_I_1684:Array<f64>=changetype<Array<f64>>(0);
let scene_Fl_1683:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1682:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical8466=(numbers_t_415 <= f64(numbers_t0_416)),$logical8466?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array8467((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object8468()):Array<Array<f64>|null>{const $bind8469:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind8469.v_jag)?0.22:$bind8469.v_jag);let shape_depth_485:f64=(isNaN($bind8469.v_depth)?5.0:$bind8469.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get8470(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind8472:Array<f64>|null=$get8471(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind8472![0];let shape_ay_498:f64=$bind8472![1];const $bind8474:Array<f64>|null=$get8473(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind8474![0];let shape_by_503:f64=$bind8474![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push8478(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical8475=shape_L_509,truth($logical8475)?$logical8475:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical8476=shape_L_509,truth($logical8476)?$logical8476:1.0)))))) * f64(shape_off_511))))],$get8477(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object8479()):Array<Array<Array<f64>|null>>{const $bind8480:Record514=$arg2;let shape_count_521:f64=(isNaN($bind8480.v_count)?3.0:$bind8480.v_count);let shape_len_523:f64=(isNaN($bind8480.v_len)?20.0:$bind8480.v_len);let shape_jag_525:f64=(isNaN($bind8480.v_jag)?0.3:$bind8480.v_jag);let shape_spread_527:f64=(isNaN($bind8480.v_spread)?0.9:$bind8480.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind8482:Array<f64>|null=$get8481(shape_path_519,shape_i_533);let shape_x_536:f64=$bind8482![0];let shape_y_538:f64=$bind8482![1];const $bind8484:Array<f64>|null=$get8483(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind8484![0];let shape_py_543:f64=$bind8484![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object8485(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from8490(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array8492((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get8493(support_R_707,(f64(support_n_709) - f64(2.0))):$get8494(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical8495=(support_r_739 <= f64(0.0)),$logical8495?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array8496((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get8497(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get8498(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get8499(support_R_750,(f64(support_n_752) - f64(3.0))):$get8500(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record3298=$object8501()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array8502((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish8503=support_opts_786.v_a,(isNaN($nullish8503)?1.0:$nullish8503));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish8504=support_opts_786.v_glint,(isNaN($nullish8504)?-(1.0):$nullish8504));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical8508=($logical8506=($logical8505=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical8505?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical8506?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical8508?true:(($logical8507=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical8507?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get8509(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical8510=(support_glint_805 >= f64(0.0)),$logical8510?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get8511(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical8513=($logical8512=(support_u_816 >= f64(0.0)),$logical8512?(support_u_816 <= f64(1.0)):false),$logical8513?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn844(shared_t_845:f64=NaN,shared_D_846:f64=NaN,shared_seed_847:f64=1.0):f64{return wrap((f64(shared_t_845) + f64((f64((f64(((f64(shared_seed_847) - f64(1.0)))) * f64(0.618))) * f64(shared_D_846)))),shared_D_846);
return NaN;}
function shared_fn970(shared_x_971:f64=NaN,shared_y_972:f64=NaN,shared_o_973:Record3778=changetype<Record3778>(0)):f64{let shared_nx_975:f64=(f64(((f64(shared_x_971) - f64(shared_cx_959)))) / f64(shared_rx_961));let shared_ny_977:f64=(f64(((f64(shared_y_972) - f64(shared_cy_960)))) / f64(shared_ry_962));
if(((f64((f64(shared_nx_975) * f64(shared_nx_975))) + f64((f64(shared_ny_977) * f64(shared_ny_977)))) > f64(1.0)))return 0.0;
(shared_o_973.v_a = shared_a_964);
return shared_c_963;
return NaN;}
function shared_fn1000(shared_x_1001:f64=NaN,shared_y_1002:f64=NaN,shared_o_1003:Record3778=changetype<Record3778>(0)):f64{let shared_nx_1005:f64=(f64(((f64(shared_x_1001) - f64(shared_cx_989)))) / f64(shared_rx_991));let shared_ny_1007:f64=(f64(((f64(shared_y_1002) - f64(shared_cy_990)))) / f64(shared_ry_992));
if(((f64((f64(shared_nx_1005) * f64(shared_nx_1005))) + f64((f64(shared_ny_1007) * f64(shared_ny_1007)))) > f64(1.0)))return 0.0;
(shared_o_1003.v_a = shared_a_994);
return shared_c_993(shared_nx_1005,shared_ny_1007);
return NaN;}
function shared_fn1092(shared_px_1093:f64=NaN,shared_py_1094:f64=NaN,shared_o_1095:Record3778=changetype<Record3778>(0)):f64{let shared_d_1097:f64=(f64(hypot((f64(shared_px_1093) - f64(shared_x_1084)),(f64(shared_py_1094) - f64(shared_y_1086)))) / f64(shared_rr_1082));
(shared_o_1095.v_a = shared_a_1062);
return ((shared_d_1097 > f64(1.0))?0.0:shared_c_1061);
return NaN;}
function shared_fn1140(shared_px_1141:f64=NaN,shared_py_1142:f64=NaN,shared_o_1143:Record3778=changetype<Record3778>(0)):f64{let shared_d_1145:f64=(f64(hypot((f64(shared_px_1141) - f64(shared_x_1132)),(f64(shared_py_1142) - f64(shared_y_1134)))) / f64(shared_rr_1130));
(shared_o_1143.v_a = shared_a_1110);
return ((shared_d_1145 > f64(1.0))?0.0:shared_c_1109);
return NaN;}
function shared_fn1188(shared_px_1189:f64=NaN,shared_py_1190:f64=NaN,shared_o_1191:Record3778=changetype<Record3778>(0)):f64{let shared_d_1193:f64=(f64(hypot((f64(shared_px_1189) - f64(shared_x_1180)),(f64(shared_py_1190) - f64(shared_y_1182)))) / f64(shared_rr_1178));
(shared_o_1191.v_a = shared_a_1158);
return ((shared_d_1193 > f64(1.0))?0.0:shared_c_1157(shared_u_1176,shared_d_1193));
return NaN;}
function shared_fn1236(shared_px_1237:f64=NaN,shared_py_1238:f64=NaN,shared_o_1239:Record3778=changetype<Record3778>(0)):f64{let shared_d_1241:f64=(f64(hypot((f64(shared_px_1237) - f64(shared_x_1228)),(f64(shared_py_1238) - f64(shared_y_1230)))) / f64(shared_rr_1226));
(shared_o_1239.v_a = shared_a_1206);
return ((shared_d_1241 > f64(1.0))?0.0:shared_c_1205(shared_u_1224,shared_d_1241));
return NaN;}
function shared_fn1273(shared_x_1274:f64=NaN,shared_y_1275:f64=NaN,shared_o_1276:Record3778=changetype<Record3778>(0)):f64{let shared_inside_1278:bool=false;
{let shared_i_1280:f64=0.0;let shared_j_1282:f64=(f64(shared_n_1267) - f64(1.0));for(;(shared_i_1280 < f64(shared_n_1267));(shared_j_1282 = shared_i_1280++)){const $bind8515:Array<f64>|null=$get8514(shared_pts_1250,shared_i_1280);let shared_xi_1285:f64=$bind8515![0];let shared_yi_1287:f64=$bind8515![1];const $bind8517:Array<f64>|null=$get8516(shared_pts_1250,shared_j_1282);let shared_xj_1290:f64=$bind8517![0];let shared_yj_1292:f64=$bind8517![1];
if(($logical8518=((shared_yi_1287 > f64(shared_y_1275)) != (shared_yj_1292 > f64(shared_y_1275))),$logical8518?(shared_x_1274 < f64((f64((f64(((f64(((f64(shared_xj_1290) - f64(shared_xi_1285)))) * f64(((f64(shared_y_1275) - f64(shared_yi_1287))))))) / f64(((f64(shared_yj_1292) - f64(shared_yi_1287)))))) + f64(shared_xi_1285)))):false))(shared_inside_1278 = !(shared_inside_1278));}}
(shared_o_1276.v_a = shared_a_1252);
return (shared_inside_1278?(shared_c_1251):0.0);
return NaN;}
function shared_fn1324(shared_x_1325:f64=NaN,shared_y_1326:f64=NaN,shared_o_1327:Record3778=changetype<Record3778>(0)):f64{let shared_inside_1329:bool=false;
{let shared_i_1331:f64=0.0;let shared_j_1333:f64=(f64(shared_n_1318) - f64(1.0));for(;(shared_i_1331 < f64(shared_n_1318));(shared_j_1333 = shared_i_1331++)){const $bind8520:Array<f64>|null=$get8519(shared_pts_1301,shared_i_1331);let shared_xi_1336:f64=$bind8520![0];let shared_yi_1338:f64=$bind8520![1];const $bind8522:Array<f64>|null=$get8521(shared_pts_1301,shared_j_1333);let shared_xj_1341:f64=$bind8522![0];let shared_yj_1343:f64=$bind8522![1];
if(($logical8523=((shared_yi_1338 > f64(shared_y_1326)) != (shared_yj_1343 > f64(shared_y_1326))),$logical8523?(shared_x_1325 < f64((f64((f64(((f64(((f64(shared_xj_1341) - f64(shared_xi_1336)))) * f64(((f64(shared_y_1326) - f64(shared_yi_1338))))))) / f64(((f64(shared_yj_1343) - f64(shared_yi_1338)))))) + f64(shared_xi_1336)))):false))(shared_inside_1329 = !(shared_inside_1329));}}
(shared_o_1327.v_a = shared_a_1303);
return (shared_inside_1329?(shared_c_1302(shared_x_1325,shared_y_1326)):0.0);
return NaN;}
function shared_fn1381(shared_ch_1382:string=""):f64{return (isNaN($get8525(shared_pal_1355,shared_ch_1382))?0.0:hex($get8526(shared_pal_1355,shared_ch_1382)));
return NaN;}
function shared_fn1401(shared_x_1402:f64=NaN,shared_y_1403:f64=NaN,$arg2:Record3778=changetype<Record3778>(0)):f64{let shared_dx_1405:f64=(f64(shared_x_1402) - f64(shared_X_1356));let shared_dy_1407:f64=(f64(shared_y_1403) - f64(shared_Y_1357));let shared_u_1409:f64=(f64(((f64((f64(shared_dx_1405) * f64(shared_cs_1392))) + f64((f64(shared_dy_1407) * f64(shared_sn_1394)))))) / f64(shared_sx_1363));let shared_v_1411:f64=(f64(((f64((f64(-(shared_dx_1405)) * f64(shared_sn_1394))) + f64((f64(shared_dy_1407) * f64(shared_cs_1392)))))) / f64(shared_sy_1365));
let shared_q_1413:f64=Math.floor((f64(shared_ax_1359) + f64(shared_u_1409)));let shared_r_1415:f64=Math.floor((f64(shared_ay_1361) + f64(shared_v_1411)));
if(($logical8529=($logical8528=($logical8527=(shared_q_1413 < f64(0.0)),$logical8527?true:(shared_r_1415 < f64(0.0))),$logical8528?true:(shared_q_1413 >= f64(shared_W_1373))),$logical8529?true:(shared_r_1415 >= f64(shared_H_1371))))return 0.0;
if(shared_flip_1369)(shared_q_1413 = (f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_q_1413)));
let shared_ch_1417:string=$get8530(shared_rows_1354,shared_r_1415)[i32(shared_q_1413)];
return (($logical8531=(shared_ch_1417 == "."),$logical8531?true:(shared_ch_1417 == " "))?0.0:shared_col_1377(shared_ch_1417));
return NaN;}
function shared_shadow_836(shared_p_1579:Writer=changetype<Writer>(0),shared_cx_1580:f64=NaN,shared_cy_1581:f64=NaN,shared_rx_1582:f64=NaN,shared_ry_1583:f64=NaN,shared_c_1584:f64=NaN,shared_a_1585:f64=NaN):void{if(($logical8533=($logical8532=(shared_rx_1582 <= f64(0.0)),$logical8532?true:(shared_ry_1583 <= f64(0.0))),$logical8533?true:(shared_a_1585 <= f64(0.0))))return;
{let shared_y_1587:f64=Math.floor((f64(shared_cy_1581) - f64(shared_ry_1583)));for(;(shared_y_1587 <= f64(Math.ceil((f64(shared_cy_1581) + f64(shared_ry_1583)))));shared_y_1587++){let shared_x_1589:f64=Math.floor((f64(shared_cx_1580) - f64(shared_rx_1582)));for(;(shared_x_1589 <= f64(Math.ceil((f64(shared_cx_1580) + f64(shared_rx_1582)))));shared_x_1589++){let shared_d_1591:f64=(f64(pow(((f64(((f64((f64(shared_x_1589) + f64(0.5))) - f64(shared_cx_1580)))) / f64(shared_rx_1582))),2.0)) + f64(pow(((f64(((f64((f64(shared_y_1587) + f64(0.5))) - f64(shared_cy_1581)))) / f64(shared_ry_1583))),2.0)));
if((shared_d_1591 < f64(1.0)))shared_p_1579.blend(shared_x_1589,shared_y_1587,shared_c_1584,(f64(shared_a_1585) * f64(pow(((f64(1.0) - f64(shared_d_1591))),0.7))));}}}}
function scene_look_1593(scene_t_1620:f64=NaN):Array<f64>{let scene_i_1622:f64=(f64(scene_LOOKS_1615.length) - f64(1.0));
while(($logical8536=(scene_i_1622 > f64(0.0)),$logical8536?(scene_t_1620 < f64($get8534($get8535(scene_LOOKS_1615,scene_i_1622),0.0))):false))scene_i_1622--;
const $bind8538:Array<f64>|null=$get8537(scene_LOOKS_1615,scene_i_1622);let scene_t0_1625:f64=$bind8538![0];let scene_x1_1627:f64=$bind8538![1];let scene_y1_1629:f64=$bind8538![2];const $bind8540:Array<f64>|null=$get8539(scene_LOOKS_1615,(f64(((f64((f64(scene_i_1622) + f64(scene_LOOKS_1615.length))) - f64(1.0)))) % f64(scene_LOOKS_1615.length)));let scene_x0_1632:f64=$bind8540![1];let scene_y0_1634:f64=$bind8540![2];let scene_u_1636:f64=ease_outBack(clamp((f64(((f64(scene_t_1620) - f64(scene_t0_1625)))) / f64(0.08))),2.2);
return [lerp(scene_x0_1632,scene_x1_1627,scene_u_1636),lerp(scene_y0_1634,scene_y1_1629,scene_u_1636)];
return changetype<Array<f64>>(0);}
function scene_fn1642(scene_t_1643:f64=NaN):f64{return ((($logical8541=(scene_t_1643 > f64(1.74)),$logical8541?(scene_t_1643 < f64(1.92)):false)?sin((f64(Math.PI) * f64(((f64(((f64(scene_t_1643) - f64(1.74)))) / f64(0.18)))))):0.0));
return NaN;}
function scene_at_1595(scene_t_1649:f64=NaN,scene_hover_1650:f64=NaN):Record6443{let scene_a_1652:f64=(f64(((f64(scene_t_1649) / f64(scene_D_1605)))) * f64(TAU));
return $object8542((f64(1.5) * f64(sin(scene_a_1652))),(f64(-(scene_hover_1650)) - f64((f64(3.0) * f64(sin((f64((f64(2.0) * f64(scene_a_1652))) + f64(0.4))))))));
return changetype<Record6443>(0);}
function scene_veins_1597(scene_seed_1657:f64=NaN):Array<Array<Array<f64>>>{let scene_out_1659:Array<Array<Array<f64>>>=[];let scene_r_1661:Rng=rng(scene_seed_1657,77.0);
{let scene_i_1663:f64=0.0;for(;(scene_i_1663 < f64(7.0));scene_i_1663++){let scene_a_1665:f64=(f64((f64(((f64(scene_i_1663) / f64(7.0)))) * f64(TAU))) + f64(scene_r_1661.range(-(0.3),0.3)));let scene_d_1667:f64=(f64(scene_R_1611) - f64(0.5));
let scene_pts_1669:Array<Array<f64>>=[[(f64(cos(scene_a_1665)) * f64(scene_d_1667)),(f64(sin(scene_a_1665)) * f64(scene_d_1667))]];
{let scene_k_1671:f64=0.0;for(;(scene_k_1671 < f64(4.0));scene_k_1671++){(scene_a_1665 += scene_r_1661.range(-(0.35),0.35));
(scene_d_1667 -= scene_r_1661.range(1.2,2.1));
scene_pts_1669.push([(f64(cos(scene_a_1665)) * f64(scene_d_1667)),(f64(sin(scene_a_1665)) * f64(scene_d_1667))]);}}
scene_out_1659.push(scene_pts_1669);}}
return scene_out_1659;
return changetype<Array<Array<Array<f64>>>>(0);}
function scene_eye_1599(scene_g_1681:Record1672=changetype<Record1672>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:Array<f64>=changetype<Array<f64>>(0),scene_t_1685:f64=NaN,scene_seed_1686:f64=NaN):void{scene_C_1682=$arg1;scene_Fl_1683=$arg2;scene_I_1684=$arg3;scene_g_1681.clear();
const $bind8545:Array<f64>=scene_look_1593(scene_t_1685);scene_lx_1689=$bind8545[0];scene_ly_1691=$bind8545[1];let scene_L_1693:f64=scene_lid_1638(scene_t_1685);let scene_V_1695:Array<Array<Array<f64>>>=scene_veins_1597(scene_seed_1686);
scene_lit_1697=scene_fn1703;
scene_g_1681.shade(-(scene_R_1611),-(scene_R_1611),scene_R_1611,scene_R_1611,scene_fn1711);
{const $items8546=scene_V_1695;for(let $i8547:i32=0;$i8547<$items8546.length;$i8547++){let scene_pts_1717:Array<Array<f64>>=$items8546[$i8547];{let scene_sh_1719:Array<Array<f64>|null>=$array8548((scene_pts_1717)!,scene_fn1723);
{let scene_k_1729:f64=1.0;for(;(scene_k_1729 < f64(scene_sh_1719.length));scene_k_1729++)scene_g_1681.line_N($get8549($get8550(scene_sh_1719,(f64(scene_k_1729) - f64(1.0))),0.0),$get8551($get8552(scene_sh_1719,(f64(scene_k_1729) - f64(1.0))),1.0),$get8553($get8554(scene_sh_1719,scene_k_1729),0.0),$get8555($get8556(scene_sh_1719,scene_k_1729),1.0),((scene_k_1729 < f64(2.0))?scene_VEIN_1613:mix(scene_VEIN_1613,$get8557(scene_C_1682,3.0),0.45)));}}}}
let scene_off_1731:f64=hypot(scene_lx_1689,scene_ly_1691);scene_fx_1733=(f64(1.0) - f64((f64((f64(0.32) * f64(pow(((f64(Math.abs(scene_lx_1689)) / f64(scene_R_1611))),1.4)))) * f64(3.0))));scene_fy_1735=(f64(1.0) - f64((f64((f64(0.32) * f64(pow(((f64(Math.abs(scene_ly_1691)) / f64(scene_R_1611))),1.4)))) * f64(3.0))));
scene_ir_1737=6.4;scene_pr_1739=(f64(2.0) + f64((f64(0.4) * f64(sin((f64((f64(((f64(scene_t_1685) / f64(scene_D_1605)))) * f64(TAU))) * f64(2.0)))))));
scene_g_1681.shade((f64((f64(scene_lx_1689) - f64(scene_ir_1737))) - f64(1.0)),(f64((f64(scene_ly_1691) - f64(scene_ir_1737))) - f64(1.0)),(f64((f64(scene_lx_1689) + f64(scene_ir_1737))) + f64(1.0)),(f64((f64(scene_ly_1691) + f64(scene_ir_1737))) + f64(1.0)),scene_fn1744);
if((scene_L_1693 < f64(0.5)))(((scene_g_1681.set(-(4.0),-(5.0),$get8558(scene_C_1682,5.0)) , scene_g_1681.set(-(3.0),-(5.0),$get8559(scene_C_1682,5.0))) , scene_g_1681.set(-(4.0),-(4.0),$get8560(scene_C_1682,5.0))) , scene_g_1681.set(1.0,-(2.0),$get8561(scene_C_1682,5.0)));
scene_up_1760=lerp((f64(-(scene_R_1611)) + f64(3.0)),(f64(scene_R_1611) * f64(0.42)),scene_L_1693);scene_dn_1762=lerp((f64(scene_R_1611) - f64(2.2)),(f64(scene_R_1611) * f64(0.42)),scene_L_1693);
scene_flit_1764=scene_fn1770;
scene_g_1681.shade((f64(-(scene_R_1611)) - f64(1.0)),(f64(-(scene_R_1611)) - f64(1.0)),(f64(scene_R_1611) + f64(1.0)),(f64(scene_R_1611) + f64(1.0)),scene_fn1778);
scene_g_1681.outline_N($get8562(scene_C_1682,0.0));}
function scene_fn1703(scene_x_1704:f64=NaN,scene_y_1705:f64=NaN,scene_k_1706:f64=NaN):bool{return (hypot((f64(-(4.0)) + f64((f64(((f64(scene_x_1704) + f64(4.0)))) / f64(scene_k_1706)))),(f64(-(4.5)) + f64((f64(((f64(scene_y_1705) + f64(4.5)))) / f64(scene_k_1706))))) <= f64(scene_R_1611));
return false;}
function scene_fn1711(scene_x_1712:f64=NaN,scene_y_1713:f64=NaN,$arg2:Record3778=changetype<Record3778>(0)):f64{let scene_d_1715:f64=hypot(scene_x_1712,scene_y_1713);
if((scene_d_1715 > f64(scene_R_1611)))return 0.0;
if(!(((hypot((f64(scene_x_1712) + f64(2.0)),(f64(scene_y_1713) + f64(2.2))) <= f64(scene_R_1611)))))return $get8563(scene_C_1682,2.0);
return (scene_lit_1697(scene_x_1712,scene_y_1713,0.5)?$get8564(scene_C_1682,5.0):(scene_lit_1697(scene_x_1712,scene_y_1713,0.8)?$get8565(scene_C_1682,4.0):$get8566(scene_C_1682,3.0)));
return NaN;}
function scene_fn1723($arg0:Array<f64>=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>>=changetype<Array<Array<f64>>>(0)):Array<f64>|null{const $bind8567:Array<f64>=$arg0;let scene_x_1725:f64=$bind8567[0];let scene_y_1727:f64=$bind8567[1];return [(f64(scene_x_1725) + f64((f64((f64(scene_lx_1689) * f64(0.35))) * f64(((f64(1.0) - f64((f64(hypot(scene_x_1725,scene_y_1727)) / f64(scene_R_1611))))))))),(f64(scene_y_1727) + f64((f64((f64(scene_ly_1691) * f64(0.35))) * f64(((f64(1.0) - f64((f64(hypot(scene_x_1725,scene_y_1727)) / f64(scene_R_1611)))))))))];
return changetype<Array<f64>>(0);}
function scene_fn1744(scene_x_1745:f64=NaN,scene_y_1746:f64=NaN,$arg2:Record3778=changetype<Record3778>(0)):f64{let scene_dx_1748:f64=(f64(((f64(scene_x_1745) - f64(scene_lx_1689)))) / f64(((f64(scene_ir_1737) * f64(scene_fx_1733)))));let scene_dy_1750:f64=(f64(((f64(scene_y_1746) - f64(scene_ly_1691)))) / f64(((f64(scene_ir_1737) * f64(scene_fy_1735)))));let scene_d_1752:f64=hypot(scene_dx_1748,scene_dy_1750);
if(($logical8568=(scene_d_1752 > f64(1.0)),$logical8568?true:(hypot(scene_x_1745,scene_y_1746) > f64((f64(scene_R_1611) - f64(0.5))))))return 0.0;
let scene_pd_1754:f64=hypot((f64(((f64(scene_x_1745) - f64(scene_lx_1689)))) / f64(scene_fx_1733)),(f64(((f64(scene_y_1746) - f64(scene_ly_1691)))) / f64(scene_fy_1735)));
if((scene_pd_1754 < f64(scene_pr_1739)))return $get8569(scene_C_1682,0.0);
if((scene_d_1752 > f64(0.86)))return $get8570(scene_I_1684,0.0);
let scene_ang_1756:f64=atan2(scene_dy_1750,scene_dx_1748);let scene_streak_1758:bool=(sin((f64((f64(scene_ang_1756) * f64(9.0))) + f64((f64(scene_d_1752) * f64(4.0))))) > f64(0.5));
if((scene_d_1752 < f64(0.5)))return (scene_streak_1758?$get8571(scene_I_1684,4.0):$get8572(scene_I_1684,3.0));
if((scene_d_1752 < f64(0.7)))return (scene_streak_1758?$get8573(scene_I_1684,3.0):$get8574(scene_I_1684,2.0));
return (scene_streak_1758?$get8575(scene_I_1684,2.0):$get8576(scene_I_1684,1.0));
return NaN;}
function scene_fn1770(scene_x_1771:f64=NaN,scene_y_1772:f64=NaN,scene_k_1773:f64=NaN):bool{return (hypot((f64(-(4.0)) + f64((f64(((f64(scene_x_1771) + f64(4.0)))) / f64(scene_k_1773)))),(f64(-(5.0)) + f64((f64(((f64(scene_y_1772) + f64(5.0)))) / f64(scene_k_1773))))) <= f64((f64(scene_R_1611) + f64(0.6))));
return false;}
function scene_fn1778(scene_x_1779:f64=NaN,scene_y_1780:f64=NaN,$arg2:Record3778=changetype<Record3778>(0)):f64{let scene_d_1782:f64=hypot(scene_x_1779,scene_y_1780);
if((scene_d_1782 > f64((f64(scene_R_1611) + f64(0.6)))))return 0.0;
let scene_ue_1784:f64=(f64(scene_up_1760) + f64((f64(1.8) * f64(pow(((f64(scene_x_1779) / f64(scene_R_1611))),2.0)))));let scene_de_1786:f64=(f64(scene_dn_1762) - f64((f64(1.4) * f64(pow(((f64(scene_x_1779) / f64(scene_R_1611))),2.0)))));
let scene_tone_1788:f64=(!(((hypot((f64(scene_x_1779) + f64(2.0)),(f64(scene_y_1780) + f64(2.2))) <= f64((f64(scene_R_1611) + f64(0.6))))))?$get8577(scene_Fl_1683,1.0):(scene_flit_1764(scene_x_1779,scene_y_1780,0.55)?$get8578(scene_Fl_1683,4.0):(scene_flit_1764(scene_x_1779,scene_y_1780,0.85)?$get8579(scene_Fl_1683,3.0):$get8580(scene_Fl_1683,2.0))));
if((scene_y_1780 < f64(scene_ue_1784)))return ((scene_y_1780 > f64((f64(scene_ue_1784) - f64(1.2))))?$get8581(scene_Fl_1683,0.0):scene_tone_1788);
if((scene_y_1780 > f64(scene_de_1786)))return ((scene_y_1780 < f64((f64(scene_de_1786) + f64(1.1))))?$get8582(scene_Fl_1683,0.0):((scene_tone_1788 == $get8583(scene_Fl_1683,4.0))?$get8584(scene_Fl_1683,3.0):scene_tone_1788));
return 0.0;
return NaN;}
function scene_draw_1601(scene_p_1794:Writer=changetype<Writer>(0),scene_time_1795:f64=NaN,scene_o_1796:Record1883=changetype<Record1883>(0)):void{scene_t_1798=shared_shift_838(scene_time_1795,scene_D_1605,scene_o_1796.v_seed);let scene_C_1800:Array<f64>=fit(scene_o_1796.v_palette,6.0);scene_Fl_1802=fit(scene_o_1796.v_flesh,5.0);let scene_I_1804:Array<f64>=fit(scene_o_1796.v_iris,5.0);let scene_S_1806:Record6443=scene_at_1595(scene_t_1798,scene_o_1796.v_hover);
let scene_ng_1808:Record1672=scene_NERVE_1609.clear();
{let scene_s_1810:f64=0.0;for(;(scene_s_1810 <= f64(20.0));(scene_s_1810 += 0.5)){let scene_B_1812:Record6443=scene_at_1595((f64(scene_t_1798) - f64((f64(scene_s_1810) * f64(0.035)))),scene_o_1796.v_hover);let scene_sw_1814:f64=(f64((f64(2.6) * f64(pow(((f64(scene_s_1810) / f64(20.0))),1.3)))) * f64(sin((f64((f64((f64(((f64(scene_t_1798) / f64(scene_D_1605)))) * f64(TAU))) * f64(2.0))) - f64((f64(scene_s_1810) * f64(0.16)))))));scene_r_1816=lerp(2.0,0.6,(f64(scene_s_1810) / f64(20.0)));
scene_cx_1818=(f64((f64(scene_B_1812.v_x) + f64(1.0))) + f64(scene_sw_1814));scene_cy_1820=(f64((f64((f64(scene_B_1812.v_y) + f64(scene_R_1611))) - f64(2.0))) + f64(scene_s_1810));
scene_ng_1808.shade((f64((f64(scene_cx_1818) - f64(scene_r_1816))) - f64(1.0)),(f64(scene_cy_1820) - f64(1.0)),(f64((f64(scene_cx_1818) + f64(scene_r_1816))) + f64(1.0)),(f64(scene_cy_1820) + f64(1.0)),scene_fn1825);}}
scene_ng_1808.outline_N($get8585(scene_Fl_1802,0.0));
scene_ng_1808.draw(scene_p_1794);
let scene_g_1831:Record1672=scene_GRID_1607;
scene_eye_1599(scene_g_1831,scene_C_1800,scene_Fl_1802,scene_I_1804,scene_t_1798,scene_o_1796.v_seed);
scene_g_1831.draw(scene_p_1794,1.0,scene_S_1806.v_x,scene_S_1806.v_y);
const $bind8586:Array<f64>=scene_look_1593(scene_t_1798);let scene_lx_1834:f64=$bind8586[0];let scene_ly_1836:f64=$bind8586[1];let scene_snap_1838:f64=$variadic8587($array8588((scene_LOOKS_1615)!,scene_fn1842));
let scene_open_1846:f64=(f64(1.0) - f64(scene_lid_1638(scene_t_1798)));
scene_p_1794.glow((f64(scene_S_1806.v_x) + f64(scene_lx_1834)),(f64(scene_S_1806.v_y) + f64(scene_ly_1836)),15.0,$get8589(scene_I_1804,3.0),(f64(((f64(0.5) + f64((f64(0.3) * f64(scene_snap_1838)))))) * f64(scene_open_1846)));
scene_p_1794.glow((f64(scene_S_1806.v_x) + f64(scene_lx_1834)),(f64(scene_S_1806.v_y) + f64(scene_ly_1836)),5.0,$get8590(scene_I_1804,4.0),(f64(0.4) * f64(scene_open_1846)));
scene_p_1794.glow(scene_S_1806.v_x,scene_S_1806.v_y,50.0,$get8591(scene_I_1804,1.0),0.3);
{let scene_i_1848:f64=0.0;for(;(scene_i_1848 < f64(8.0));scene_i_1848++){let scene_sp_1850:f64=(f64(((truth((f64(scene_i_1848) % f64(2.0)))?1.0:-(1.0)))) * f64(((truth((f64(scene_i_1848) % f64(3.0)))?1.0:2.0))));let scene_a0_1852:f64=(f64(((f64(scene_i_1848) * f64(TAU)))) / f64(8.0));let scene_rr_1854:f64=(f64(19.0) + f64((f64(((f64(scene_i_1848) % f64(3.0)))) * f64(2.0))));
let scene_prev_1856:Array<f64>|null=null;
{let scene_k_1858:f64=5.0;for(;(scene_k_1858 >= f64(0.0));scene_k_1858--){let scene_a_1860:f64=(f64((f64((f64((f64(((f64(scene_t_1798) / f64(scene_D_1605)))) * f64(TAU))) * f64(scene_sp_1850))) + f64(scene_a0_1852))) - f64((f64((f64(scene_sp_1850) * f64(scene_k_1858))) * f64(0.035))));let scene_z_1862:f64=sin(scene_a_1860);let scene_x_1864:f64=(f64(scene_S_1806.v_x) + f64((f64(cos(scene_a_1860)) * f64(scene_rr_1854))));let scene_y_1866:f64=(f64((f64(scene_S_1806.v_y) + f64((f64(scene_z_1862) * f64(5.0))))) - f64((f64(cos(scene_a_1860)) * f64(3.0))));
if(($logical8592=(scene_z_1862 < f64(0.0)),$logical8592?(hypot((f64(scene_x_1864) - f64(scene_S_1806.v_x)),(f64(scene_y_1866) - f64(scene_S_1806.v_y))) < f64((f64(scene_R_1611) + f64(1.0)))):false)){(scene_prev_1856 = null);
continue;}
if(($logical8593=scene_prev_1856,(changetype<usize>($logical8593)!=0)?(scene_k_1858 > f64(0.0)):false))scene_p_1794.line($get8594(scene_prev_1856,0.0),$get8595(scene_prev_1856,1.0),scene_x_1864,scene_y_1866,$get8596(scene_I_1804,2.0),(f64(0.4) + f64((f64(((f64(5.0) - f64(scene_k_1858)))) * f64(0.12)))));
if((scene_k_1858 == 0.0))(scene_p_1794.px(scene_x_1864,scene_y_1866,((scene_z_1862 > f64(0.0))?$get8597(scene_I_1804,4.0):$get8598(scene_I_1804,3.0))) , scene_p_1794.glow(scene_x_1864,scene_y_1866,5.0,$get8599(scene_I_1804,3.0),0.45));
(scene_prev_1856 = [scene_x_1864,scene_y_1866]);}}}}}
function scene_fn1825(scene_x_1826:f64=NaN,scene_y_1827:f64=NaN,$arg2:Record3778=changetype<Record3778>(0)):f64{let scene_v_1829:f64=(f64(((f64(scene_x_1826) - f64(scene_cx_1818)))) / f64(Math.max(0.6,scene_r_1816)));
if(($logical8600=(Math.abs(scene_v_1829) > f64(1.0)),$logical8600?true:(Math.abs((f64(scene_y_1827) - f64(scene_cy_1820))) > f64(0.5))))return 0.0;
return ((scene_v_1829 < f64(-(0.35)))?$get8601(scene_Fl_1802,4.0):((scene_v_1829 < f64(0.4))?$get8602(scene_Fl_1802,3.0):$get8603(scene_Fl_1802,2.0)));
return NaN;}
function scene_fn1842($arg0:Array<f64>|null=changetype<Array<f64>>(0),$arg1:f64=NaN,$arg2:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0)):f64{const $bind8604:Array<f64>|null=$arg0;let scene_t0_1844:f64=$bind8604![0];return Math.max(0.0,(f64(1.0) - f64((f64(Math.abs((f64(wrap((f64((f64(scene_t_1798) - f64(scene_t0_1844))) + f64((f64(scene_D_1605) / f64(2.0)))),scene_D_1605)) - f64((f64(scene_D_1605) / f64(2.0)))))) / f64(0.2)))));
return NaN;}
function scene_drawBack_1603(scene_p_1872:Writer=changetype<Writer>(0),scene_time_1873:f64=NaN,scene_o_1874:Record1883=changetype<Record1883>(0)):void{let scene_t_1876:f64=shared_shift_838(scene_time_1873,scene_D_1605,scene_o_1874.v_seed);let scene_I_1878:Array<f64>=fit(scene_o_1874.v_iris,5.0);let scene_S_1880:Record6443=scene_at_1595(scene_t_1876,scene_o_1874.v_hover);
shared_shadow_836(scene_p_1872,scene_S_1880.v_x,0.0,10.0,1.5,hex(-15594995.0),0.5);
{let scene_x_1882:f64=-(26.0);for(;(scene_x_1882 <= f64(26.0));(scene_x_1882 += 6.0))scene_p_1872.glow((f64(scene_S_1880.v_x) + f64(scene_x_1882)),-(1.0),18.0,$get8605(scene_I_1878,2.0),(f64(0.15) * f64(((f64(1.0) - f64((f64(Math.abs(scene_x_1882)) / f64(34.0))))))));}}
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
let support_PF_615:Record2455=$object8606(1.0,2.0,4.0);
let support_B_617:Record2467=$object8607(0.0,1.0,2.0);
let shared_shift_838:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn844;
let scene_D_1605:f64=3.2;let scene_GRID_1607:Record1672=new Record1672(-(18.0),-(18.0),36.0,38.0);let scene_NERVE_1609:Record1672=new Record1672(-(20.0),-(70.0),40.0,64.0);let scene_R_1611:f64=13.0;let scene_VEIN_1613:f64=hex(-12965180.0);
let scene_LOOKS_1615:Array<Array<f64>|null>=[[0.0,0.0,0.0],[0.55,4.2,-(1.2)],[1.15,-(4.4),0.8],[1.95,1.2,3.4],[2.5,-(2.0),-(3.4)],[3.0,0.0,0.0]];
let scene_lid_1638:((a0:f64)=>f64)=scene_fn1642;
function $array8467(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object8468():Record473{const r=new Record473();return r;}
function $get8470(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8471(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8473(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8477(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push8478(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object8479():Record514{const r=new Record514();return r;}
function $get8481(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8483(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8485(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object8488(a0:f64):Record2378{const r=new Record2378();r.v_length=a0;return r;}
function $from8490(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array8492(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8493(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8494(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array8496(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8497(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8498(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8499(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8500(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8501():Record3298{const r=new Record3298();return r;}
function $array8502(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8509(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8511(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8514(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8516(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8519(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8521(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8524(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8525(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8526(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8530(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get8534(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8535(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8537(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8539(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8542(a0:f64,a1:f64):Record6443{const r=new Record6443();r.v_x=a0;r.v_y=a1;return r;}
function $array8548(a:Array<Array<f64>>,cb:((a0:Array<f64>,a1:f64,a2:Array<Array<f64>>)=>Array<f64>|null)):Array<Array<f64>|null>{const out=new Array<Array<f64>|null>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get8549(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8550(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8551(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8552(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8553(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8554(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8555(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8556(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8557(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8558(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8559(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8560(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8561(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8562(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8563(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8564(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8565(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8566(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8569(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8570(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8571(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8572(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8573(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8574(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8575(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8576(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8577(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8578(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8579(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8580(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8581(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8582(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8583(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8584(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8585(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $variadic8587(a:Array<f64>):f64{let r:f64=-Infinity;for(let i:i32=0;i<a.length;i++)r=Math.max(r,a[i]);return r;}
function $array8588(a:Array<Array<f64>|null>,cb:((a0:Array<f64>|null,a1:f64,a2:Array<Array<f64>|null>)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i],f64(i),a));return out;}
function $get8589(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8590(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8591(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8594(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8595(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8596(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8597(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8598(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8599(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8601(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8602(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8603(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8605(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8606(a0:f64,a1:f64,a2:f64):Record2455{const r=new Record2455();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object8607(a0:f64,a1:f64,a2:f64):Record2467{const r=new Record2467();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $store8612(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8613(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8614(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8615(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8616(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8617(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get8620(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8622(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8624(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8626(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8628(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8630(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8632(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get8634(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object8642():Record1348{const r=new Record1348();return r;}
function $get8644(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object8645():Record5196{const r=new Record5196();return r;}
function $get8648(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get8651(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8655(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8657(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8659(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8661(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8663(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8665(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8666(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8670(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8672(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8674(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8676(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8677(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8679(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8681(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8682(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8683(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8685(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8687(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8689(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8694(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8695(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8696(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8697(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8698(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8700(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8702(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8704(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8709(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store8710(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store8711(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get8712(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8713(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8714(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8715(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store8717(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get8718(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8719(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8720(a0:f64,a1:f64):Record3778{const r=new Record3778();r.v_a=a0;r.v_t=a1;return r;}
function $object8722(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2512|null,a12:f64,a13:f64):Record2512|null{const r=new Record2512();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get8724(a:Array<Record2512|null>,i:f64):Record2512|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2512>(0);}
function $array8731(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get8733(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8734(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8735(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8736(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get8737(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object8738():Record2477{const r=new Record2477();return r;}

export function drawNative(time:f64):void{const o=new Record1883();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21])))];o.v_flesh=[f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26])))];o.v_iris=[f64(i32(u32(PARAM[27]))),f64(i32(u32(PARAM[28]))),f64(i32(u32(PARAM[29]))),f64(i32(u32(PARAM[30]))),f64(i32(u32(PARAM[31])))];o.v_hover=PARAM[6];o.v_seed=PARAM[1];scene_drawBack_1603(canvas,time%3.2,o);scene_draw_1601(canvas,time%3.2,o);}
