// Native port of critters/snake; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2316{v_length:f64=NaN;}
class Record3236{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3716{v_a:f64=NaN;v_t:f64=NaN;}
class Record1706{v_x0:f64=NaN;v_y0:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_c:Uint32Array=changetype<Uint32Array>(0);v_a:Float32Array=changetype<Float32Array>(0);v_tag:Uint8Array=changetype<Uint8Array>(0);v_o:Record3716=changetype<Record3716>(0);v_d:Uint8Array|null=changetype<Uint8Array>(0);constructor(shared_x0_858:f64=NaN,shared_y0_859:f64=NaN,shared_w_860:f64=NaN,shared_h_861:f64=NaN){(this.v_x0 = Math.floor(shared_x0_858));
(this.v_y0 = Math.floor(shared_y0_859));
(this.v_w = shared_w_860);
(this.v_h = shared_h_861);
(this.v_c = new Uint32Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_a = new Float32Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_tag = new Uint8Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_o = $object7962(1.0,0.0));}
idx(shared_x_869:f64=NaN,shared_y_870:f64=NaN):f64{let shared_ix_872:f64=(f64(Math.floor(shared_x_869)) - f64(this.v_x0));let shared_iy_874:f64=(f64(Math.floor(shared_y_870)) - f64(this.v_y0));
return (($logical7852=($logical7851=($logical7850=(shared_ix_872 < f64(0.0)),$logical7850?true:(shared_iy_874 < f64(0.0))),$logical7851?true:(shared_ix_872 >= f64(this.v_w))),$logical7852?true:(shared_iy_874 >= f64(this.v_h)))?-(1.0):(f64((f64(shared_iy_874) * f64(this.v_w))) + f64(shared_ix_872)));
return NaN;}
set(shared_x_885:f64=NaN,shared_y_886:f64=NaN,shared_c_887:f64=NaN,shared_a_888:f64=1.0,shared_tag_889:f64=0.0):void{let shared_i_891:f64=this.idx(shared_x_885,shared_y_886);
if(truth(($logical7853=(shared_i_891 >= f64(0.0)),$logical7853?shared_c_887:0.0)))((($store7854(this.v_c,shared_i_891,shared_c_887)) , ($store7855(this.v_a,shared_i_891,shared_a_888))) , ($store7856(this.v_tag,shared_i_891,shared_tag_889)));}
get(shared_x_899:f64=NaN,shared_y_900:f64=NaN):f64{let shared_i_902:f64=this.idx(shared_x_899,shared_y_900);
return ((shared_i_902 < f64(0.0))?0.0:$get7857(this.v_c,shared_i_902));
return NaN;}
tagAt(shared_x_910:f64=NaN,shared_y_911:f64=NaN):f64{let shared_i_913:f64=this.idx(shared_x_910,shared_y_911);
return ((shared_i_913 < f64(0.0))?0.0:$get7858(this.v_tag,shared_i_913));
return NaN;}
erase(shared_x_921:f64=NaN,shared_y_922:f64=NaN):void{let shared_i_924:f64=this.idx(shared_x_921,shared_y_922);
if((shared_i_924 >= f64(0.0)))$store7859(this.v_c,shared_i_924,0.0);}
shade(shared_x0_935:f64=NaN,shared_y0_936:f64=NaN,shared_x1_937:f64=NaN,shared_y1_938:f64=NaN,shared_fn_939:((a0:f64,a1:f64,a2:Record3716)=>f64)=changetype<((a0:f64,a1:f64,a2:Record3716)=>f64)>(0)):void{let shared_o_941:Record3716=this.v_o;
{let shared_y_943:f64=Math.floor(shared_y0_936);for(;(shared_y_943 <= f64(Math.floor(shared_y1_938)));shared_y_943++){let shared_x_945:f64=Math.floor(shared_x0_935);for(;(shared_x_945 <= f64(Math.floor(shared_x1_937)));shared_x_945++){(shared_o_941.v_a = 1.0);
(shared_o_941.v_t = 0.0);
let shared_c_947:f64=shared_fn_939((f64(shared_x_945) + f64(0.5)),(f64(shared_y_943) + f64(0.5)),shared_o_941);
if(truth(shared_c_947))this.set(shared_x_945,shared_y_943,shared_c_947,shared_o_941.v_a,shared_o_941.v_t);}}}}
ellipse_N($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=1.0):void{shared_cx_959=$arg0;shared_cy_960=$arg1;shared_rx_961=$arg2;shared_ry_962=$arg3;shared_c_963=$arg4;shared_a_964=$arg5;if(($logical7860=(shared_rx_961 <= f64(0.0)),$logical7860?true:(shared_ry_962 <= f64(0.0))))return;
this.shade((f64(shared_cx_959) - f64(shared_rx_961)),(f64(shared_cy_960) - f64(shared_ry_962)),(f64(shared_cx_959) + f64(shared_rx_961)),(f64(shared_cy_960) + f64(shared_ry_962)),shared_fn970);}
ellipse_F($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg5:f64=1.0):void{shared_cx_989=$arg0;shared_cy_990=$arg1;shared_rx_991=$arg2;shared_ry_992=$arg3;shared_c_993=$arg4;shared_a_994=$arg5;if(($logical7861=(shared_rx_991 <= f64(0.0)),$logical7861?true:(shared_ry_992 <= f64(0.0))))return;
this.shade((f64(shared_cx_989) - f64(shared_rx_991)),(f64(shared_cy_990) - f64(shared_ry_992)),(f64(shared_cx_989) + f64(shared_rx_991)),(f64(shared_cy_990) + f64(shared_ry_992)),shared_fn1000);}
line_N(shared_x0_1019:f64=NaN,shared_y0_1020:f64=NaN,shared_x1_1021:f64=NaN,shared_y1_1022:f64=NaN,shared_c_1023:f64=NaN,shared_a_1024:f64=1.0):void{let shared_n_1026:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1021) - f64(shared_x0_1019))),Math.abs((f64(shared_y1_1022) - f64(shared_y0_1020))))));
{let shared_i_1028:f64=0.0;for(;(shared_i_1028 <= f64(shared_n_1026));shared_i_1028++)this.set((f64(shared_x0_1019) + f64((f64(((f64(((f64(shared_x1_1021) - f64(shared_x0_1019)))) * f64(shared_i_1028)))) / f64(shared_n_1026)))),(f64(shared_y0_1020) + f64((f64(((f64(((f64(shared_y1_1022) - f64(shared_y0_1020)))) * f64(shared_i_1028)))) / f64(shared_n_1026)))),shared_c_1023,shared_a_1024);}}
line_F(shared_x0_1040:f64=NaN,shared_y0_1041:f64=NaN,shared_x1_1042:f64=NaN,shared_y1_1043:f64=NaN,shared_c_1044:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_1045:f64=1.0):void{let shared_n_1047:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1042) - f64(shared_x0_1040))),Math.abs((f64(shared_y1_1043) - f64(shared_y0_1041))))));
{let shared_i_1049:f64=0.0;for(;(shared_i_1049 <= f64(shared_n_1047));shared_i_1049++)this.set((f64(shared_x0_1040) + f64((f64(((f64(((f64(shared_x1_1042) - f64(shared_x0_1040)))) * f64(shared_i_1049)))) / f64(shared_n_1047)))),(f64(shared_y0_1041) + f64((f64(((f64(((f64(shared_y1_1043) - f64(shared_y0_1041)))) * f64(shared_i_1049)))) / f64(shared_n_1047)))),shared_c_1044((f64(shared_i_1049) / f64(shared_n_1047))),shared_a_1045);}}
tube_NN(shared_pts_1059:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1060:f64=NaN,$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1061=$arg2;shared_a_1062=$arg3;{let shared_k_1064:f64=1.0;for(;(shared_k_1064 < f64(shared_pts_1059.length));shared_k_1064++){const $bind7863:Array<f64>|null=$get7862(shared_pts_1059,(f64(shared_k_1064) - f64(1.0)));let shared_ax_1067:f64=$bind7863![0];let shared_ay_1069:f64=$bind7863![1];const $bind7865:Array<f64>|null=$get7864(shared_pts_1059,shared_k_1064);let shared_bx_1072:f64=$bind7865![0];let shared_by_1074:f64=$bind7865![1];let shared_L_1076:f64=Math.max(1.0,hypot((f64(shared_bx_1072) - f64(shared_ax_1067)),(f64(shared_by_1074) - f64(shared_ay_1069))));
{let shared_s_1078:f64=0.0;for(;(shared_s_1078 <= f64(shared_L_1076));(shared_s_1078 += 0.5)){let shared_u_1080:f64=(f64(((f64((f64(shared_k_1064) - f64(1.0))) + f64((f64(shared_s_1078) / f64(shared_L_1076)))))) / f64(((f64(shared_pts_1059.length) - f64(1.0)))));shared_rr_1082=shared_r_1060;
shared_x_1084=(f64(shared_ax_1067) + f64((f64(((f64(((f64(shared_bx_1072) - f64(shared_ax_1067)))) * f64(shared_s_1078)))) / f64(shared_L_1076))));shared_y_1086=(f64(shared_ay_1069) + f64((f64(((f64(((f64(shared_by_1074) - f64(shared_ay_1069)))) * f64(shared_s_1078)))) / f64(shared_L_1076))));
if((shared_rr_1082 < f64(0.75))){this.set(shared_x_1084,shared_y_1086,shared_c_1061,shared_a_1062);
continue;}
this.shade((f64(shared_x_1084) - f64(shared_rr_1082)),(f64(shared_y_1086) - f64(shared_rr_1082)),(f64(shared_x_1084) + f64(shared_rr_1082)),(f64(shared_y_1086) + f64(shared_rr_1082)),shared_fn1092);}}}}}
tube_FN(shared_pts_1107:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1108:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1109=$arg2;shared_a_1110=$arg3;{let shared_k_1112:f64=1.0;for(;(shared_k_1112 < f64(shared_pts_1107.length));shared_k_1112++){const $bind7867:Array<f64>|null=$get7866(shared_pts_1107,(f64(shared_k_1112) - f64(1.0)));let shared_ax_1115:f64=$bind7867![0];let shared_ay_1117:f64=$bind7867![1];const $bind7869:Array<f64>|null=$get7868(shared_pts_1107,shared_k_1112);let shared_bx_1120:f64=$bind7869![0];let shared_by_1122:f64=$bind7869![1];let shared_L_1124:f64=Math.max(1.0,hypot((f64(shared_bx_1120) - f64(shared_ax_1115)),(f64(shared_by_1122) - f64(shared_ay_1117))));
{let shared_s_1126:f64=0.0;for(;(shared_s_1126 <= f64(shared_L_1124));(shared_s_1126 += 0.5)){let shared_u_1128:f64=(f64(((f64((f64(shared_k_1112) - f64(1.0))) + f64((f64(shared_s_1126) / f64(shared_L_1124)))))) / f64(((f64(shared_pts_1107.length) - f64(1.0)))));shared_rr_1130=shared_r_1108(shared_u_1128);
shared_x_1132=(f64(shared_ax_1115) + f64((f64(((f64(((f64(shared_bx_1120) - f64(shared_ax_1115)))) * f64(shared_s_1126)))) / f64(shared_L_1124))));shared_y_1134=(f64(shared_ay_1117) + f64((f64(((f64(((f64(shared_by_1122) - f64(shared_ay_1117)))) * f64(shared_s_1126)))) / f64(shared_L_1124))));
if((shared_rr_1130 < f64(0.75))){this.set(shared_x_1132,shared_y_1134,shared_c_1109,shared_a_1110);
continue;}
this.shade((f64(shared_x_1132) - f64(shared_rr_1130)),(f64(shared_y_1134) - f64(shared_rr_1130)),(f64(shared_x_1132) + f64(shared_rr_1130)),(f64(shared_y_1134) + f64(shared_rr_1130)),shared_fn1140);}}}}}
tube_NF(shared_pts_1155:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1156:f64=NaN,$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1157=$arg2;shared_a_1158=$arg3;{let shared_k_1160:f64=1.0;for(;(shared_k_1160 < f64(shared_pts_1155.length));shared_k_1160++){const $bind7871:Array<f64>|null=$get7870(shared_pts_1155,(f64(shared_k_1160) - f64(1.0)));let shared_ax_1163:f64=$bind7871![0];let shared_ay_1165:f64=$bind7871![1];const $bind7873:Array<f64>|null=$get7872(shared_pts_1155,shared_k_1160);let shared_bx_1168:f64=$bind7873![0];let shared_by_1170:f64=$bind7873![1];let shared_L_1172:f64=Math.max(1.0,hypot((f64(shared_bx_1168) - f64(shared_ax_1163)),(f64(shared_by_1170) - f64(shared_ay_1165))));
{let shared_s_1174:f64=0.0;for(;(shared_s_1174 <= f64(shared_L_1172));(shared_s_1174 += 0.5)){shared_u_1176=(f64(((f64((f64(shared_k_1160) - f64(1.0))) + f64((f64(shared_s_1174) / f64(shared_L_1172)))))) / f64(((f64(shared_pts_1155.length) - f64(1.0)))));shared_rr_1178=shared_r_1156;
shared_x_1180=(f64(shared_ax_1163) + f64((f64(((f64(((f64(shared_bx_1168) - f64(shared_ax_1163)))) * f64(shared_s_1174)))) / f64(shared_L_1172))));shared_y_1182=(f64(shared_ay_1165) + f64((f64(((f64(((f64(shared_by_1170) - f64(shared_ay_1165)))) * f64(shared_s_1174)))) / f64(shared_L_1172))));
if((shared_rr_1178 < f64(0.75))){this.set(shared_x_1180,shared_y_1182,shared_c_1157(shared_u_1176,0.0),shared_a_1158);
continue;}
this.shade((f64(shared_x_1180) - f64(shared_rr_1178)),(f64(shared_y_1182) - f64(shared_rr_1178)),(f64(shared_x_1180) + f64(shared_rr_1178)),(f64(shared_y_1182) + f64(shared_rr_1178)),shared_fn1188);}}}}}
tube_FF(shared_pts_1203:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1204:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1205=$arg2;shared_a_1206=$arg3;{let shared_k_1208:f64=1.0;for(;(shared_k_1208 < f64(shared_pts_1203.length));shared_k_1208++){const $bind7875:Array<f64>|null=$get7874(shared_pts_1203,(f64(shared_k_1208) - f64(1.0)));let shared_ax_1211:f64=$bind7875![0];let shared_ay_1213:f64=$bind7875![1];const $bind7877:Array<f64>|null=$get7876(shared_pts_1203,shared_k_1208);let shared_bx_1216:f64=$bind7877![0];let shared_by_1218:f64=$bind7877![1];let shared_L_1220:f64=Math.max(1.0,hypot((f64(shared_bx_1216) - f64(shared_ax_1211)),(f64(shared_by_1218) - f64(shared_ay_1213))));
{let shared_s_1222:f64=0.0;for(;(shared_s_1222 <= f64(shared_L_1220));(shared_s_1222 += 0.5)){shared_u_1224=(f64(((f64((f64(shared_k_1208) - f64(1.0))) + f64((f64(shared_s_1222) / f64(shared_L_1220)))))) / f64(((f64(shared_pts_1203.length) - f64(1.0)))));shared_rr_1226=shared_r_1204(shared_u_1224);
shared_x_1228=(f64(shared_ax_1211) + f64((f64(((f64(((f64(shared_bx_1216) - f64(shared_ax_1211)))) * f64(shared_s_1222)))) / f64(shared_L_1220))));shared_y_1230=(f64(shared_ay_1213) + f64((f64(((f64(((f64(shared_by_1218) - f64(shared_ay_1213)))) * f64(shared_s_1222)))) / f64(shared_L_1220))));
if((shared_rr_1226 < f64(0.75))){this.set(shared_x_1228,shared_y_1230,shared_c_1205(shared_u_1224,0.0),shared_a_1206);
continue;}
this.shade((f64(shared_x_1228) - f64(shared_rr_1226)),(f64(shared_y_1230) - f64(shared_rr_1226)),(f64(shared_x_1228) + f64(shared_rr_1226)),(f64(shared_y_1230) + f64(shared_rr_1226)),shared_fn1236);}}}}}
poly_N($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:f64=NaN,$arg2:f64=1.0):void{shared_pts_1250=$arg0;shared_c_1251=$arg1;shared_a_1252=$arg2;let shared_x0_1254:f64=Infinity;let shared_y0_1256:f64=Infinity;let shared_x1_1258:f64=-(Infinity);let shared_y1_1260:f64=-(Infinity);
{const $items7878=shared_pts_1250;for(let $i7879:i32=0;$i7879<$items7878.length;$i7879++){const $bind7880:Array<f64>|null=$items7878[$i7879];let shared_x_1263:f64=$bind7880![0];let shared_y_1265:f64=$bind7880![1];(((((shared_x0_1254 = Math.min(shared_x0_1254,shared_x_1263))) , ((shared_x1_1258 = Math.max(shared_x1_1258,shared_x_1263)))) , ((shared_y0_1256 = Math.min(shared_y0_1256,shared_y_1265)))) , ((shared_y1_1260 = Math.max(shared_y1_1260,shared_y_1265))));}}
shared_n_1267=shared_pts_1250.length;
this.shade(shared_x0_1254,shared_y0_1256,shared_x1_1258,shared_y1_1260,shared_fn1273);}
poly_F($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg2:f64=1.0):void{shared_pts_1301=$arg0;shared_c_1302=$arg1;shared_a_1303=$arg2;let shared_x0_1305:f64=Infinity;let shared_y0_1307:f64=Infinity;let shared_x1_1309:f64=-(Infinity);let shared_y1_1311:f64=-(Infinity);
{const $items7881=shared_pts_1301;for(let $i7882:i32=0;$i7882<$items7881.length;$i7882++){const $bind7883:Array<f64>|null=$items7881[$i7882];let shared_x_1314:f64=$bind7883![0];let shared_y_1316:f64=$bind7883![1];(((((shared_x0_1305 = Math.min(shared_x0_1305,shared_x_1314))) , ((shared_x1_1309 = Math.max(shared_x1_1309,shared_x_1314)))) , ((shared_y0_1307 = Math.min(shared_y0_1307,shared_y_1316)))) , ((shared_y1_1311 = Math.max(shared_y1_1311,shared_y_1316))));}}
shared_n_1318=shared_pts_1301.length;
this.shade(shared_x0_1305,shared_y0_1307,shared_x1_1309,shared_y1_1311,shared_fn1324);}
sprite($arg0:Array<string>=changetype<Array<string>>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:Record1348=$object7884()):void{shared_rows_1354=$arg0;shared_pal_1355=$arg1;shared_X_1356=$arg2;shared_Y_1357=$arg3;const $bind7885:Record1348=$arg4;shared_ax_1359=(isNaN($bind7885.v_ax)?0.0:$bind7885.v_ax);shared_ay_1361=(isNaN($bind7885.v_ay)?0.0:$bind7885.v_ay);shared_sx_1363=(isNaN($bind7885.v_sx)?1.0:$bind7885.v_sx);shared_sy_1365=(isNaN($bind7885.v_sy)?1.0:$bind7885.v_sy);let shared_rot_1367:f64=(isNaN($bind7885.v_rot)?0.0:$bind7885.v_rot);shared_flip_1369=($bind7885.has_v_flip?$bind7885.v_flip:false);shared_H_1371=shared_rows_1354.length;shared_W_1373=$get7886(shared_rows_1354,0.0).length;let shared_cache_1375:Record5134=$object7887();
shared_col_1377=shared_fn1381;
if(($logical7889=($logical7888=(shared_sx_1363 == 1.0),$logical7888?(shared_sy_1365 == 1.0):false),$logical7889?(shared_rot_1367 == 0.0):false)){{let shared_r_1384:f64=0.0;for(;(shared_r_1384 < f64(shared_H_1371));shared_r_1384++){let shared_q_1386:f64=0.0;for(;(shared_q_1386 < f64(shared_W_1373));shared_q_1386++){let shared_ch_1388:string=$get7890(shared_rows_1354,shared_r_1384)[i32((shared_flip_1369?(f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_q_1386)):shared_q_1386))];
if(($logical7891=(shared_ch_1388 == "."),$logical7891?true:(shared_ch_1388 == " ")))continue;
let shared_c_1390:f64=shared_col_1377(shared_ch_1388);
if(truth(shared_c_1390))this.set((f64(round((f64(shared_X_1356) - f64(((shared_flip_1369?(f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_ax_1359)):shared_ax_1359)))))) + f64(shared_q_1386)),(f64(round((f64(shared_Y_1357) - f64(shared_ay_1361)))) + f64(shared_r_1384)),shared_c_1390);}}}
return;}
shared_cs_1392=cos(shared_rot_1367);shared_sn_1394=sin(shared_rot_1367);
let shared_R_1396:f64=(f64(hypot((f64(Math.max(shared_ax_1359,(f64(shared_W_1373) - f64(shared_ax_1359)))) * f64(Math.abs(shared_sx_1363))),(f64(Math.max(shared_ay_1361,(f64(shared_H_1371) - f64(shared_ay_1361)))) * f64(Math.abs(shared_sy_1365))))) + f64(1.0));
this.shade((f64(shared_X_1356) - f64(shared_R_1396)),(f64(shared_Y_1357) - f64(shared_R_1396)),(f64(shared_X_1356) + f64(shared_R_1396)),(f64(shared_Y_1357) + f64(shared_R_1396)),shared_fn1401);}
depths(shared_max_1424:f64=4.0):Uint8Array|null{const $bind7892:Record1706=this;let shared_w_1427:f64=$bind7892.v_w;let shared_h_1429:f64=$bind7892.v_h;let shared_c_1431:Uint32Array=$bind7892.v_c;let shared_d_1433:Uint8Array|null=new Uint8Array(i32((f64(shared_w_1427) * f64(shared_h_1429))));let shared_q_1435:Array<f64>=[];
{let shared_i_1437:f64=0.0;for(;(shared_i_1437 < f64((f64(shared_w_1427) * f64(shared_h_1429))));shared_i_1437++){if(!(truth($get7893(shared_c_1431,shared_i_1437))))continue;
let shared_x_1439:f64=(f64(shared_i_1437) % f64(shared_w_1427));let shared_y_1441:f64=f64(i32(i64(((f64(shared_i_1437) / f64(shared_w_1427)))))|i32(i64(0.0)));
if(($logical7904=($logical7902=($logical7900=($logical7898=($logical7896=($logical7895=($logical7894=(shared_x_1439 == 0.0),$logical7894?true:(shared_y_1441 == 0.0)),$logical7895?true:(shared_x_1439 == (f64(shared_w_1427) - f64(1.0)))),$logical7896?true:(shared_y_1441 == (f64(shared_h_1429) - f64(1.0)))),$logical7898?true:!(truth($get7897(shared_c_1431,(f64(shared_i_1437) - f64(1.0)))))),$logical7900?true:!(truth($get7899(shared_c_1431,(f64(shared_i_1437) + f64(1.0)))))),$logical7902?true:!(truth($get7901(shared_c_1431,(f64(shared_i_1437) - f64(shared_w_1427)))))),$logical7904?true:!(truth($get7903(shared_c_1431,(f64(shared_i_1437) + f64(shared_w_1427)))))))(($store7905(shared_d_1433,shared_i_1437,1.0)) , shared_q_1435.push(shared_i_1437));}}
{let shared_k_1443:f64=0.0;for(;(shared_k_1443 < f64(shared_q_1435.length));shared_k_1443++){let shared_i_1445:f64=$get7907(shared_q_1435,shared_k_1443);let shared_v_1447:f64=$get7908(shared_d_1433,shared_i_1445);
if((shared_v_1447 >= f64(shared_max_1424)))continue;
{const $items7909=[(f64(shared_i_1445) - f64(1.0)),(f64(shared_i_1445) + f64(1.0)),(f64(shared_i_1445) - f64(shared_w_1427)),(f64(shared_i_1445) + f64(shared_w_1427))];for(let $i7910:i32=0;$i7910<$items7909.length;$i7910++){let shared_j_1449:f64=$items7909[$i7910];if(($logical7915=($logical7913=($logical7911=(shared_j_1449 >= f64(0.0)),$logical7911?(shared_j_1449 < f64((f64(shared_w_1427) * f64(shared_h_1429)))):false),$logical7913?$get7912(shared_c_1431,shared_j_1449):0.0),truth($logical7915)?!(truth($get7914(shared_d_1433,shared_j_1449))):false))(($store7916(shared_d_1433,shared_j_1449,(f64(shared_v_1447) + f64(1.0)))) , shared_q_1435.push(shared_j_1449));}}}}
{let shared_i_1451:f64=0.0;for(;(shared_i_1451 < f64((f64(shared_w_1427) * f64(shared_h_1429))));shared_i_1451++)if(($logical7920=$get7918(shared_c_1431,shared_i_1451),truth($logical7920)?!(truth($get7919(shared_d_1433,shared_i_1451))):false))$store7921(shared_d_1433,shared_i_1451,shared_max_1424);}
(this.v_d = shared_d_1433);
return shared_d_1433;
return changetype<Uint8Array>(0);}
depth(shared_x_1459:f64=NaN,shared_y_1460:f64=NaN):f64{let shared_i_1462:f64=this.idx(shared_x_1459,shared_y_1460);
return (($logical7922=(shared_i_1462 < f64(0.0)),$logical7922?true:!((this.v_d!=null)))?0.0:$get7923(this.v_d,shared_i_1462));
return NaN;}
outline_N(shared_c_1470:f64=NaN,shared_a_1471:f64=1.0):void{let shared_src_1473:Uint32Array=this.v_c.slice();let shared_w_1475:f64=this.v_w;let shared_h_1477:f64=this.v_h;let shared_fn_1479:bool=false;
{let shared_y_1481:f64=0.0;for(;(shared_y_1481 < f64(shared_h_1477));shared_y_1481++){let shared_x_1483:f64=0.0;for(;(shared_x_1483 < f64(shared_w_1475));shared_x_1483++){let shared_i_1485:f64=(f64((f64(shared_y_1481) * f64(shared_w_1475))) + f64(shared_x_1483));
if(truth($get7924(shared_src_1473,shared_i_1485)))continue;
let shared_l_1487:f64=($logical7926=(shared_x_1483 > f64(0.0)),$logical7926?$get7925(shared_src_1473,(f64(shared_i_1485) - f64(1.0))):0.0);let shared_r_1489:f64=($logical7928=(shared_x_1483 < f64((f64(shared_w_1475) - f64(1.0)))),$logical7928?$get7927(shared_src_1473,(f64(shared_i_1485) + f64(1.0))):0.0);let shared_u_1491:f64=($logical7930=(shared_y_1481 > f64(0.0)),$logical7930?$get7929(shared_src_1473,(f64(shared_i_1485) - f64(shared_w_1475))):0.0);let shared_d_1493:f64=($logical7932=(shared_y_1481 < f64((f64(shared_h_1477) - f64(1.0)))),$logical7932?$get7931(shared_src_1473,(f64(shared_i_1485) + f64(shared_w_1475))):0.0);
if(!(truth((($logical7935=($logical7934=($logical7933=shared_l_1487,truth($logical7933)?$logical7933:shared_r_1489),truth($logical7934)?$logical7934:shared_u_1491),truth($logical7935)?$logical7935:shared_d_1493)))))continue;
let shared_col_1495:f64=shared_c_1470;
if(truth(shared_col_1495))((($store7936(this.v_c,shared_i_1485,shared_col_1495)) , ($store7937(this.v_a,shared_i_1485,shared_a_1471))) , ($store7938(this.v_tag,shared_i_1485,255.0)));}}}}
outline_F(shared_c_1503:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0),shared_a_1504:f64=1.0):void{let shared_src_1506:Uint32Array=this.v_c.slice();let shared_w_1508:f64=this.v_w;let shared_h_1510:f64=this.v_h;let shared_fn_1512:bool=true;
{let shared_y_1514:f64=0.0;for(;(shared_y_1514 < f64(shared_h_1510));shared_y_1514++){let shared_x_1516:f64=0.0;for(;(shared_x_1516 < f64(shared_w_1508));shared_x_1516++){let shared_i_1518:f64=(f64((f64(shared_y_1514) * f64(shared_w_1508))) + f64(shared_x_1516));
if(truth($get7939(shared_src_1506,shared_i_1518)))continue;
let shared_l_1520:f64=($logical7941=(shared_x_1516 > f64(0.0)),$logical7941?$get7940(shared_src_1506,(f64(shared_i_1518) - f64(1.0))):0.0);let shared_r_1522:f64=($logical7943=(shared_x_1516 < f64((f64(shared_w_1508) - f64(1.0)))),$logical7943?$get7942(shared_src_1506,(f64(shared_i_1518) + f64(1.0))):0.0);let shared_u_1524:f64=($logical7945=(shared_y_1514 > f64(0.0)),$logical7945?$get7944(shared_src_1506,(f64(shared_i_1518) - f64(shared_w_1508))):0.0);let shared_d_1526:f64=($logical7947=(shared_y_1514 < f64((f64(shared_h_1510) - f64(1.0)))),$logical7947?$get7946(shared_src_1506,(f64(shared_i_1518) + f64(shared_w_1508))):0.0);
if(!(truth((($logical7950=($logical7949=($logical7948=shared_l_1520,truth($logical7948)?$logical7948:shared_r_1522),truth($logical7949)?$logical7949:shared_u_1524),truth($logical7950)?$logical7950:shared_d_1526)))))continue;
let shared_col_1528:f64=shared_c_1503((f64(this.v_x0) + f64(shared_x_1516)),(f64(this.v_y0) + f64(shared_y_1514)),(f64(((truth(shared_l_1520)?1.0:0.0))) - f64(((truth(shared_r_1522)?1.0:0.0)))),(f64(((truth(shared_u_1524)?1.0:0.0))) - f64(((truth(shared_d_1526)?1.0:0.0)))));
if(truth(shared_col_1528))((($store7951(this.v_c,shared_i_1518,shared_col_1528)) , ($store7952(this.v_a,shared_i_1518,shared_a_1504))) , ($store7953(this.v_tag,shared_i_1518,255.0)));}}}}
recolor(shared_fn_1535:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)>(0)):void{{let shared_i_1537:f64=0.0;for(;(shared_i_1537 < f64((f64(this.v_w) * f64(this.v_h))));shared_i_1537++){if(!(truth($get7954(this.v_c,shared_i_1537))))continue;
$store7959(this.v_c,shared_i_1537,($logical7958=shared_fn_1535((f64(this.v_x0) + f64(((f64(shared_i_1537) % f64(this.v_w))))),(f64(this.v_y0) + f64((f64(i32(i64(((f64(shared_i_1537) / f64(this.v_w)))))|i32(i64(0.0)))))),$get7955(this.v_c,shared_i_1537),$get7956(this.v_a,shared_i_1537),$get7957(this.v_tag,shared_i_1537)),truth($logical7958)?$logical7958:0.0));}}}
draw(shared_p_1546:Writer=changetype<Writer>(0),shared_fade_1547:f64=1.0,shared_dx_1548:f64=0.0,shared_dy_1549:f64=0.0):void{let shared_X_1551:f64=(f64(this.v_x0) + f64(round(shared_dx_1548)));let shared_Y_1553:f64=(f64(this.v_y0) + f64(round(shared_dy_1549)));
{let shared_y_1555:f64=0.0;for(;(shared_y_1555 < f64(this.v_h));shared_y_1555++){let shared_x_1557:f64=0.0;for(;(shared_x_1557 < f64(this.v_w));shared_x_1557++){let shared_i_1559:f64=(f64((f64(shared_y_1555) * f64(this.v_w))) + f64(shared_x_1557));let shared_c_1561:f64=$get7960(this.v_c,shared_i_1559);
if(!(truth(shared_c_1561)))continue;
let shared_a_1563:f64=$get7961(this.v_a,shared_i_1559);
if((shared_a_1563 >= f64(0.999)))shared_p_1546.dot((f64(shared_X_1551) + f64(shared_x_1557)),(f64(shared_Y_1553) + f64(shared_y_1555)),shared_c_1561,shared_fade_1547);else shared_p_1546.blend((f64(shared_X_1551) + f64(shared_x_1557)),(f64(shared_Y_1553) + f64(shared_y_1555)),shared_c_1561,(f64(shared_a_1563) * f64(shared_fade_1547)));}}}}
clear():Record1706{this.v_c.fill(colorBits(0.0));
this.v_tag.fill(u8(0.0));
(this.v_d = null);
return this;
return changetype<Record1706>(0);}}
class Record1826{v_palette:Array<f64>=changetype<Array<f64>>(0);v_belly:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class support_Class619{v_list:Array<Record2450|null>=changetype<Array<Record2450|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2415=$object7980()){(this.v_list = []);
(this.v_ground = ($nullish7981=support_opts_625.v_ground,($nullish7981==null?(support_fn628):$nullish7981)));}
add(support_b_635:Record2450|null=changetype<Record2450>(0)):void{let support_life_637:f64=($nullish7963=support_b_635!.v_life,(isNaN($nullish7963)?1.0:$nullish7963));
this.v_list.push($object7964(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2450|null=$get7966(this.v_list,support_i_649);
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
if(($logical7968=($logical7967=(support_b_651!.v_g <= f64(0.0)),$logical7967?true:(support_b_651!.v_y < f64(support_floor_653))),$logical7968?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical7969=(support_b_651!.v_bounce > f64(0.0)),$logical7969?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items7970=this.v_list;for(let $i7971:i32=0;$i7971<$items7970.length;$i7971++){let support_b_663:Record2450|null=$items7970[$i7971];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array7973(((($nullish7974=support_b_663!.v_ramp,($nullish7974==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish7974))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get7975(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get7976(support_R_673,(f64(support_n_675) - f64(1.0))):$get7977(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get7978(support_R_673,(f64(support_n_675) - f64(3.0))):$get7979(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class shared_Class1570{v_ps:Particles=changetype<Particles>(0);constructor(shared_opts_1576:Record6118=$object7985()){(this.v_ps = new Particles(new Rng(1.0),null,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],0));}
begin(shared_t_1583:f64=NaN):shared_Class1570{(this.v_ps.list.length=i32(0.0));
(this.v_ps.t = shared_t_1583);
return this;
return changetype<shared_Class1570>(0);}
add(shared_k_1600:f64=NaN,shared_x_1601:f64=NaN,shared_y_1602:f64=NaN,shared_vx_1603:f64=NaN,shared_vy_1604:f64=NaN,shared_age_1605:f64=NaN,shared_life_1606:f64=NaN,shared_col_1607:f64=WHITE,shared_size_1608:f64=1.0,shared_flag_1609:f64=0.0,shared_seed_1610:f64=0.0):void{if(($logical7982=(shared_age_1605 < f64(0.0)),$logical7982?true:(shared_age_1605 >= f64(shared_life_1606))))return;
this.v_ps.list.push($object7983(shared_k_1600,shared_x_1601,shared_y_1602,shared_vx_1603,shared_vy_1604,(f64(shared_life_1606) - f64(shared_age_1605)),shared_life_1606,(truth(shared_col_1607)?hex(shared_col_1607):0.0),shared_size_1608,shared_seed_1610,0.0,shared_flag_1609));}
draw(shared_p_1617:Writer=changetype<Writer>(0),shared_layer_1618:f64=NaN):void{this.v_ps.draw(shared_layer_1618);}}
class Record2393{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2405{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1348{v_ax:f64=NaN;v_ay:f64=NaN;v_sx:f64=NaN;v_sy:f64=NaN;v_rot:f64=NaN;v_flip:bool=false;has_v_flip:bool=false;}
class Record5134{}
class Record2450{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2415{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
class Record6118{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
let $logical7744:bool=false;
let $logical7753:f64=NaN;
let $logical7754:f64=NaN;
let $logical7773:bool=false;
let $nullish7781:f64=NaN;
let $nullish7782:f64=NaN;
let $logical7783:bool=false;
let $logical7784:bool=false;
let $logical7785:bool=false;
let $logical7786:bool=false;
let $logical7788:bool=false;
let $logical7790:bool=false;
let $logical7791:bool=false;
let $logical7796:bool=false;
let $logical7801:bool=false;
let $logical7805:bool=false;
let $logical7806:bool=false;
let $logical7807:bool=false;
let $logical7809:bool=false;
let $logical7810:bool=false;
let $logical7811:bool=false;
let $logical7814:bool=false;
let $logical7820:bool=false;
let $logical7821:bool=false;
let $logical7824:bool=false;
let $logical7825:bool=false;
let $logical7828:bool=false;
let $logical7829:bool=false;
let $logical7845:bool=false;
let $logical7850:bool=false;
let $logical7851:bool=false;
let $logical7852:bool=false;
let $logical7853:bool=false;
let $logical7860:bool=false;
let $logical7861:bool=false;
let $logical7888:bool=false;
let $logical7889:bool=false;
let $logical7891:bool=false;
let $logical7894:bool=false;
let $logical7895:bool=false;
let $logical7896:bool=false;
let $logical7898:bool=false;
let $logical7900:bool=false;
let $logical7902:bool=false;
let $logical7904:bool=false;
let $logical7911:bool=false;
let $logical7913:bool=false;
let $logical7915:f64=NaN;
let $logical7920:f64=NaN;
let $logical7922:bool=false;
let $logical7926:bool=false;
let $logical7928:bool=false;
let $logical7930:bool=false;
let $logical7932:bool=false;
let $logical7933:f64=NaN;
let $logical7934:f64=NaN;
let $logical7935:f64=NaN;
let $logical7941:bool=false;
let $logical7943:bool=false;
let $logical7945:bool=false;
let $logical7947:bool=false;
let $logical7948:f64=NaN;
let $logical7949:f64=NaN;
let $logical7950:f64=NaN;
let $logical7958:f64=NaN;
let $nullish7963:f64=NaN;
let $logical7967:bool=false;
let $logical7968:bool=false;
let $logical7969:bool=false;
let $nullish7972:Array<f64>=changetype<Array<f64>>(0);
let $nullish7974:Array<f64>=changetype<Array<f64>>(0);
let $nullish7981:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let $logical7982:bool=false;
let scene_sw_1785:shared_Class1570=changetype<shared_Class1570>(0);
let scene_t_1765:f64=NaN;
let scene_hy_1744:f64=NaN;
let scene_hx_1742:f64=NaN;
let scene_B_1715:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1714:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical7744=(numbers_t_415 <= f64(numbers_t0_416)),$logical7744?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array7745((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object7746()):Array<Array<f64>|null>{const $bind7747:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind7747.v_jag)?0.22:$bind7747.v_jag);let shape_depth_485:f64=(isNaN($bind7747.v_depth)?5.0:$bind7747.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get7748(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind7750:Array<f64>|null=$get7749(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind7750![0];let shape_ay_498:f64=$bind7750![1];const $bind7752:Array<f64>|null=$get7751(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind7752![0];let shape_by_503:f64=$bind7752![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push7756(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical7753=shape_L_509,truth($logical7753)?$logical7753:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical7754=shape_L_509,truth($logical7754)?$logical7754:1.0)))))) * f64(shape_off_511))))],$get7755(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object7757()):Array<Array<Array<f64>|null>>{const $bind7758:Record514=$arg2;let shape_count_521:f64=(isNaN($bind7758.v_count)?3.0:$bind7758.v_count);let shape_len_523:f64=(isNaN($bind7758.v_len)?20.0:$bind7758.v_len);let shape_jag_525:f64=(isNaN($bind7758.v_jag)?0.3:$bind7758.v_jag);let shape_spread_527:f64=(isNaN($bind7758.v_spread)?0.9:$bind7758.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind7760:Array<f64>|null=$get7759(shape_path_519,shape_i_533);let shape_x_536:f64=$bind7760![0];let shape_y_538:f64=$bind7760![1];const $bind7762:Array<f64>|null=$get7761(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind7762![0];let shape_py_543:f64=$bind7762![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object7763(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from7768(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array7770((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get7771(support_R_707,(f64(support_n_709) - f64(2.0))):$get7772(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical7773=(support_r_739 <= f64(0.0)),$logical7773?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array7774((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get7775(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get7776(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get7777(support_R_750,(f64(support_n_752) - f64(3.0))):$get7778(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record3236=$object7779()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array7780((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish7781=support_opts_786.v_a,(isNaN($nullish7781)?1.0:$nullish7781));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish7782=support_opts_786.v_glint,(isNaN($nullish7782)?-(1.0):$nullish7782));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical7786=($logical7784=($logical7783=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical7783?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical7784?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical7786?true:(($logical7785=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical7785?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get7787(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical7788=(support_glint_805 >= f64(0.0)),$logical7788?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get7789(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical7791=($logical7790=(support_u_816 >= f64(0.0)),$logical7790?(support_u_816 <= f64(1.0)):false),$logical7791?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn844(shared_t_845:f64=NaN,shared_D_846:f64=NaN,shared_seed_847:f64=1.0):f64{return wrap((f64(shared_t_845) + f64((f64((f64(((f64(shared_seed_847) - f64(1.0)))) * f64(0.618))) * f64(shared_D_846)))),shared_D_846);
return NaN;}
function shared_fn970(shared_x_971:f64=NaN,shared_y_972:f64=NaN,shared_o_973:Record3716=changetype<Record3716>(0)):f64{let shared_nx_975:f64=(f64(((f64(shared_x_971) - f64(shared_cx_959)))) / f64(shared_rx_961));let shared_ny_977:f64=(f64(((f64(shared_y_972) - f64(shared_cy_960)))) / f64(shared_ry_962));
if(((f64((f64(shared_nx_975) * f64(shared_nx_975))) + f64((f64(shared_ny_977) * f64(shared_ny_977)))) > f64(1.0)))return 0.0;
(shared_o_973.v_a = shared_a_964);
return shared_c_963;
return NaN;}
function shared_fn1000(shared_x_1001:f64=NaN,shared_y_1002:f64=NaN,shared_o_1003:Record3716=changetype<Record3716>(0)):f64{let shared_nx_1005:f64=(f64(((f64(shared_x_1001) - f64(shared_cx_989)))) / f64(shared_rx_991));let shared_ny_1007:f64=(f64(((f64(shared_y_1002) - f64(shared_cy_990)))) / f64(shared_ry_992));
if(((f64((f64(shared_nx_1005) * f64(shared_nx_1005))) + f64((f64(shared_ny_1007) * f64(shared_ny_1007)))) > f64(1.0)))return 0.0;
(shared_o_1003.v_a = shared_a_994);
return shared_c_993(shared_nx_1005,shared_ny_1007);
return NaN;}
function shared_fn1092(shared_px_1093:f64=NaN,shared_py_1094:f64=NaN,shared_o_1095:Record3716=changetype<Record3716>(0)):f64{let shared_d_1097:f64=(f64(hypot((f64(shared_px_1093) - f64(shared_x_1084)),(f64(shared_py_1094) - f64(shared_y_1086)))) / f64(shared_rr_1082));
(shared_o_1095.v_a = shared_a_1062);
return ((shared_d_1097 > f64(1.0))?0.0:shared_c_1061);
return NaN;}
function shared_fn1140(shared_px_1141:f64=NaN,shared_py_1142:f64=NaN,shared_o_1143:Record3716=changetype<Record3716>(0)):f64{let shared_d_1145:f64=(f64(hypot((f64(shared_px_1141) - f64(shared_x_1132)),(f64(shared_py_1142) - f64(shared_y_1134)))) / f64(shared_rr_1130));
(shared_o_1143.v_a = shared_a_1110);
return ((shared_d_1145 > f64(1.0))?0.0:shared_c_1109);
return NaN;}
function shared_fn1188(shared_px_1189:f64=NaN,shared_py_1190:f64=NaN,shared_o_1191:Record3716=changetype<Record3716>(0)):f64{let shared_d_1193:f64=(f64(hypot((f64(shared_px_1189) - f64(shared_x_1180)),(f64(shared_py_1190) - f64(shared_y_1182)))) / f64(shared_rr_1178));
(shared_o_1191.v_a = shared_a_1158);
return ((shared_d_1193 > f64(1.0))?0.0:shared_c_1157(shared_u_1176,shared_d_1193));
return NaN;}
function shared_fn1236(shared_px_1237:f64=NaN,shared_py_1238:f64=NaN,shared_o_1239:Record3716=changetype<Record3716>(0)):f64{let shared_d_1241:f64=(f64(hypot((f64(shared_px_1237) - f64(shared_x_1228)),(f64(shared_py_1238) - f64(shared_y_1230)))) / f64(shared_rr_1226));
(shared_o_1239.v_a = shared_a_1206);
return ((shared_d_1241 > f64(1.0))?0.0:shared_c_1205(shared_u_1224,shared_d_1241));
return NaN;}
function shared_fn1273(shared_x_1274:f64=NaN,shared_y_1275:f64=NaN,shared_o_1276:Record3716=changetype<Record3716>(0)):f64{let shared_inside_1278:bool=false;
{let shared_i_1280:f64=0.0;let shared_j_1282:f64=(f64(shared_n_1267) - f64(1.0));for(;(shared_i_1280 < f64(shared_n_1267));(shared_j_1282 = shared_i_1280++)){const $bind7793:Array<f64>|null=$get7792(shared_pts_1250,shared_i_1280);let shared_xi_1285:f64=$bind7793![0];let shared_yi_1287:f64=$bind7793![1];const $bind7795:Array<f64>|null=$get7794(shared_pts_1250,shared_j_1282);let shared_xj_1290:f64=$bind7795![0];let shared_yj_1292:f64=$bind7795![1];
if(($logical7796=((shared_yi_1287 > f64(shared_y_1275)) != (shared_yj_1292 > f64(shared_y_1275))),$logical7796?(shared_x_1274 < f64((f64((f64(((f64(((f64(shared_xj_1290) - f64(shared_xi_1285)))) * f64(((f64(shared_y_1275) - f64(shared_yi_1287))))))) / f64(((f64(shared_yj_1292) - f64(shared_yi_1287)))))) + f64(shared_xi_1285)))):false))(shared_inside_1278 = !(shared_inside_1278));}}
(shared_o_1276.v_a = shared_a_1252);
return (shared_inside_1278?(shared_c_1251):0.0);
return NaN;}
function shared_fn1324(shared_x_1325:f64=NaN,shared_y_1326:f64=NaN,shared_o_1327:Record3716=changetype<Record3716>(0)):f64{let shared_inside_1329:bool=false;
{let shared_i_1331:f64=0.0;let shared_j_1333:f64=(f64(shared_n_1318) - f64(1.0));for(;(shared_i_1331 < f64(shared_n_1318));(shared_j_1333 = shared_i_1331++)){const $bind7798:Array<f64>|null=$get7797(shared_pts_1301,shared_i_1331);let shared_xi_1336:f64=$bind7798![0];let shared_yi_1338:f64=$bind7798![1];const $bind7800:Array<f64>|null=$get7799(shared_pts_1301,shared_j_1333);let shared_xj_1341:f64=$bind7800![0];let shared_yj_1343:f64=$bind7800![1];
if(($logical7801=((shared_yi_1338 > f64(shared_y_1326)) != (shared_yj_1343 > f64(shared_y_1326))),$logical7801?(shared_x_1325 < f64((f64((f64(((f64(((f64(shared_xj_1341) - f64(shared_xi_1336)))) * f64(((f64(shared_y_1326) - f64(shared_yi_1338))))))) / f64(((f64(shared_yj_1343) - f64(shared_yi_1338)))))) + f64(shared_xi_1336)))):false))(shared_inside_1329 = !(shared_inside_1329));}}
(shared_o_1327.v_a = shared_a_1303);
return (shared_inside_1329?(shared_c_1302(shared_x_1325,shared_y_1326)):0.0);
return NaN;}
function shared_fn1381(shared_ch_1382:string=""):f64{return (isNaN($get7803(shared_pal_1355,shared_ch_1382))?0.0:hex($get7804(shared_pal_1355,shared_ch_1382)));
return NaN;}
function shared_fn1401(shared_x_1402:f64=NaN,shared_y_1403:f64=NaN,$arg2:Record3716=changetype<Record3716>(0)):f64{let shared_dx_1405:f64=(f64(shared_x_1402) - f64(shared_X_1356));let shared_dy_1407:f64=(f64(shared_y_1403) - f64(shared_Y_1357));let shared_u_1409:f64=(f64(((f64((f64(shared_dx_1405) * f64(shared_cs_1392))) + f64((f64(shared_dy_1407) * f64(shared_sn_1394)))))) / f64(shared_sx_1363));let shared_v_1411:f64=(f64(((f64((f64(-(shared_dx_1405)) * f64(shared_sn_1394))) + f64((f64(shared_dy_1407) * f64(shared_cs_1392)))))) / f64(shared_sy_1365));
let shared_q_1413:f64=Math.floor((f64(shared_ax_1359) + f64(shared_u_1409)));let shared_r_1415:f64=Math.floor((f64(shared_ay_1361) + f64(shared_v_1411)));
if(($logical7807=($logical7806=($logical7805=(shared_q_1413 < f64(0.0)),$logical7805?true:(shared_r_1415 < f64(0.0))),$logical7806?true:(shared_q_1413 >= f64(shared_W_1373))),$logical7807?true:(shared_r_1415 >= f64(shared_H_1371))))return 0.0;
if(shared_flip_1369)(shared_q_1413 = (f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_q_1413)));
let shared_ch_1417:string=$get7808(shared_rows_1354,shared_r_1415)[i32(shared_q_1413)];
return (($logical7809=(shared_ch_1417 == "."),$logical7809?true:(shared_ch_1417 == " "))?0.0:shared_col_1377(shared_ch_1417));
return NaN;}
function shared_shadow_836(shared_p_1629:Writer=changetype<Writer>(0),shared_cx_1630:f64=NaN,shared_cy_1631:f64=NaN,shared_rx_1632:f64=NaN,shared_ry_1633:f64=NaN,shared_c_1634:f64=NaN,shared_a_1635:f64=NaN):void{if(($logical7811=($logical7810=(shared_rx_1632 <= f64(0.0)),$logical7810?true:(shared_ry_1633 <= f64(0.0))),$logical7811?true:(shared_a_1635 <= f64(0.0))))return;
{let shared_y_1637:f64=Math.floor((f64(shared_cy_1631) - f64(shared_ry_1633)));for(;(shared_y_1637 <= f64(Math.ceil((f64(shared_cy_1631) + f64(shared_ry_1633)))));shared_y_1637++){let shared_x_1639:f64=Math.floor((f64(shared_cx_1630) - f64(shared_rx_1632)));for(;(shared_x_1639 <= f64(Math.ceil((f64(shared_cx_1630) + f64(shared_rx_1632)))));shared_x_1639++){let shared_d_1641:f64=(f64(pow(((f64(((f64((f64(shared_x_1639) + f64(0.5))) - f64(shared_cx_1630)))) / f64(shared_rx_1632))),2.0)) + f64(pow(((f64(((f64((f64(shared_y_1637) + f64(0.5))) - f64(shared_cy_1631)))) / f64(shared_ry_1633))),2.0)));
if((shared_d_1641 < f64(1.0)))shared_p_1629.blend(shared_x_1639,shared_y_1637,shared_c_1634,(f64(shared_a_1635) * f64(pow(((f64(1.0) - f64(shared_d_1641))),0.7))));}}}}
function scene_lift_1643(scene_u_1675:f64=NaN,scene_t_1676:f64=NaN):f64{let scene_wave_1678:f64=pow(Math.max(0.0,sin((f64((f64(scene_K_1667) * f64(scene_u_1675))) - f64((f64(scene_W_1669) * f64(scene_t_1676)))))),0.85);let scene_env_1680:f64=(f64(smooth(8.0,18.0,scene_u_1675)) * f64(((f64(1.0) - f64(smooth((f64(scene_LEN_1657) - f64(14.0)),(f64(scene_LEN_1657) - f64(2.0)),scene_u_1675))))));
let scene_neck_1682:f64=((scene_u_1675 < f64(12.0))?(f64(6.0) * f64(pow(((f64(1.0) - f64((f64(scene_u_1675) / f64(12.0))))),2.0))):0.0);
return (f64((f64((f64(7.0) * f64(scene_wave_1678))) * f64(scene_env_1680))) + f64(scene_neck_1682));
return NaN;}
function scene_fn1688(scene_u_1689:f64=NaN):f64{return (((scene_u_1689 < f64(6.0))?3.3:lerp(3.4,0.6,pow(((f64(((f64(scene_u_1689) - f64(6.0)))) / f64(((f64(scene_LEN_1657) - f64(6.0)))))),1.3))));
return NaN;}
function scene_fn1695(scene_t_1696:f64=NaN):f64{return (f64(0.8) * f64(sin((f64(scene_W_1669) * f64(scene_t_1696)))));
return NaN;}
function scene_tongue_1645(scene_t_1701:f64=NaN):f64{{const $items7812=[0.3,1.5];for(let $i7813:i32=0;$i7813<$items7812.length;$i7813++){let scene_t0_1703:f64=$items7812[$i7813];{let scene_k_1705:f64=(f64(((f64(scene_t_1701) - f64(scene_t0_1703)))) / f64(0.5));
if(($logical7814=(scene_k_1705 >= f64(0.0)),$logical7814?(scene_k_1705 < f64(1.0)):false))return pow(Math.max(0.0,sin((f64((f64(scene_k_1705) * f64(Math.PI))) * f64(3.0)))),0.6);}}}
return 0.0;
return NaN;}
function scene_snake_1647(scene_g_1713:Record1706=changetype<Record1706>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),scene_t_1716:f64=NaN):void{scene_C_1714=$arg1;scene_B_1715=$arg2;scene_g_1713.clear();
let scene_hb_1718:f64=scene_bob_1691(scene_t_1716);
{let scene_u_1720:f64=scene_LEN_1657;for(;(scene_u_1720 >= f64(2.0));(scene_u_1720 -= 0.5)){let scene_x_1722:f64=(f64(scene_HEAD_1655) - f64(scene_u_1720));let scene_r0_1724:f64=scene_radius_1684(scene_u_1720);let scene_cy_1726:f64=(f64((f64(-(scene_r0_1724)) - f64(scene_lift_1643(scene_u_1720,scene_t_1716)))) + f64((((scene_u_1720 < f64(12.0))?(f64(scene_hb_1718) * f64(((f64(1.0) - f64((f64(scene_u_1720) / f64(12.0))))))):0.0))));let scene_hump_1728:f64=scene_lift_1643(scene_u_1720,scene_t_1716);
let scene_slope_1730:f64=((f64(scene_lift_1643((f64(scene_u_1720) + f64(0.5)),scene_t_1716)) - f64(scene_lift_1643((f64(scene_u_1720) - f64(0.5)),scene_t_1716))));let scene_r_1732:f64=(f64(scene_r0_1724) * f64(Math.sqrt((f64(1.0) + f64((f64(scene_slope_1730) * f64(scene_slope_1730)))))));
{let scene_y_1734:f64=Math.floor((f64(scene_cy_1726) - f64(scene_r_1732)));for(;(scene_y_1734 <= f64(Math.ceil((f64(scene_cy_1726) + f64(scene_r_1732)))));scene_y_1734++){let scene_v_1736:f64=(f64(((f64((f64(scene_y_1734) + f64(0.5))) - f64(scene_cy_1726)))) / f64(scene_r_1732));
if((Math.abs(scene_v_1736) > f64(1.0)))continue;
let scene_c_1738:f64=((scene_v_1736 < f64(-(0.5)))?$get7815(scene_C_1714,4.0):((scene_v_1736 < f64(0.1))?$get7816(scene_C_1714,3.0):((scene_v_1736 < f64(0.45))?$get7817(scene_C_1714,2.0):((scene_v_1736 < f64(0.8))?$get7818(scene_B_1715,1.0):$get7819(scene_B_1715,0.0)))));
let scene_dm_1740:f64=(f64((f64(Math.abs((f64(((f64(((f64(scene_u_1720) + f64(2.0)))) % f64(7.0)))) - f64(3.5)))) / f64(3.5))) + f64((f64(Math.abs((f64(scene_v_1736) + f64(0.25)))) / f64(0.55))));
if(($logical7821=($logical7820=(scene_dm_1740 < f64(0.85)),$logical7820?(scene_v_1736 < f64(0.35)):false),$logical7821?(scene_u_1720 > f64(4.0)):false))(scene_c_1738 = ((scene_dm_1740 < f64(0.5))?$get7822(scene_C_1714,1.0):$get7823(scene_C_1714,2.0)));
if(($logical7825=($logical7824=(scene_v_1736 < f64(-(0.62))),$logical7824?(scene_hump_1728 > f64(4.5)):false),$logical7825?(scene_dm_1740 >= f64(0.85)):false))(scene_c_1738 = ((scene_hump_1728 > f64(6.0))?$get7826(scene_C_1714,6.0):$get7827(scene_C_1714,5.0)));
if(($logical7829=($logical7828=(scene_v_1736 > f64(0.45)),$logical7828?(scene_v_1736 < f64(0.8)):false),$logical7829?((f64(Math.floor(scene_u_1720)) % f64(3.0)) == 0.0):false))(scene_c_1738 = $get7830(scene_B_1715,2.0));
scene_g_1713.set(scene_x_1722,scene_y_1734,scene_c_1738);}}}}
scene_hx_1742=(f64(scene_HEAD_1655) + f64(2.0));scene_hy_1744=(f64(-(9.5)) + f64(scene_hb_1718));
scene_g_1713.shade((f64(scene_hx_1742) - f64(5.0)),(f64(scene_hy_1744) - f64(4.0)),(f64(scene_hx_1742) + f64(6.0)),(f64(scene_hy_1744) + f64(4.0)),scene_fn1749);
scene_g_1713.line_N((f64(scene_hx_1742) - f64(1.0)),(f64(scene_hy_1744) + f64(1.5)),(f64(scene_hx_1742) + f64(5.0)),(f64(scene_hy_1744) + f64(1.2)),$get7831(scene_C_1714,1.0));
scene_g_1713.set((f64(scene_hx_1742) + f64(1.0)),(f64(scene_hy_1744) - f64(2.0)),$get7832(scene_C_1714,0.0));
scene_g_1713.set((f64(scene_hx_1742) + f64(2.0)),(f64(scene_hy_1744) - f64(2.0)),$get7833(scene_B_1715,2.0));
scene_g_1713.set((f64(scene_hx_1742) + f64(1.0)),(f64(scene_hy_1744) - f64(1.0)),$get7834(scene_B_1715,2.0));
scene_g_1713.set((f64(scene_hx_1742) + f64(2.0)),(f64(scene_hy_1744) - f64(1.0)),$get7835(scene_C_1714,0.0));
scene_g_1713.set((f64(scene_hx_1742) + f64(1.0)),(f64(scene_hy_1744) - f64(3.0)),$get7836(scene_C_1714,6.0));
scene_g_1713.set((f64(scene_hx_1742) + f64(5.0)),(f64(scene_hy_1744) - f64(1.0)),$get7837(scene_C_1714,1.0));
scene_g_1713.outline_N($get7838(scene_C_1714,0.0));}
function scene_fn1749(scene_x_1750:f64=NaN,scene_y_1751:f64=NaN,$arg2:Record3716=changetype<Record3716>(0)):f64{let scene_dx_1753:f64=(f64(((f64(scene_x_1750) - f64(scene_hx_1742)))) / f64((((scene_x_1750 > f64(scene_hx_1742))?5.6:4.6))));let scene_dy_1755:f64=(f64(((f64(scene_y_1751) - f64(scene_hy_1744)))) / f64(((f64(3.6) - f64((f64(Math.max(0.0,(f64(scene_x_1750) - f64(scene_hx_1742)))) * f64(0.18)))))));
if(((f64((f64(scene_dx_1753) * f64(scene_dx_1753))) + f64((f64(scene_dy_1755) * f64(scene_dy_1755)))) > f64(1.0)))return 0.0;
if((scene_dy_1755 > f64(0.55)))return $get7839(scene_B_1715,1.0);
return ((scene_dy_1755 < f64(-(0.3)))?(((scene_dx_1753 < f64(0.3))?$get7840(scene_C_1714,5.0):$get7841(scene_C_1714,4.0))):$get7842(scene_C_1714,3.0));
return NaN;}
function scene_draw_1649(scene_p_1761:Writer=changetype<Writer>(0),scene_time_1762:f64=NaN,scene_o_1763:Record1826=changetype<Record1826>(0)):void{scene_t_1765=shared_shift_838(scene_time_1762,scene_D_1653,scene_o_1763.v_seed);let scene_C_1767:Array<f64>=fit(scene_o_1763.v_palette,7.0);let scene_B_1769:Array<f64>=fit(scene_o_1763.v_belly,3.0);let scene_hb_1771:f64=scene_bob_1691(scene_t_1765);
let scene_e_1773:f64=scene_tongue_1645(scene_t_1765);let scene_tx_1775:f64=(f64(scene_HEAD_1655) + f64(7.5));let scene_ty_1777:f64=(f64(-(8.2)) + f64(scene_hb_1771));
if((scene_e_1773 > f64(0.05))){let scene_L_1779:f64=(f64(7.0) * f64(scene_e_1773));let scene_wig_1781:f64=(f64((f64(sin((f64(scene_t_1765) * f64(60.0)))) * f64(0.6))) * f64(scene_e_1773));
scene_p_1761.line(scene_tx_1775,scene_ty_1777,(f64(scene_tx_1775) + f64(scene_L_1779)),(f64(scene_ty_1777) + f64(scene_wig_1781)),scene_TONGUE_1663);
if((scene_L_1779 > f64(3.0)))(scene_p_1761.px((f64((f64(scene_tx_1775) + f64(scene_L_1779))) + f64(1.0)),(f64((f64(scene_ty_1777) + f64(scene_wig_1781))) - f64(1.0)),scene_TONGUE_1663) , scene_p_1761.px((f64((f64(scene_tx_1775) + f64(scene_L_1779))) + f64(1.0)),(f64((f64(scene_ty_1777) + f64(scene_wig_1781))) + f64(1.0)),scene_TONGUE_1663));}
let scene_g_1783:Record1706=scene_GRID_1659;
scene_snake_1647(scene_g_1783,scene_C_1767,scene_B_1769,scene_t_1765);
scene_g_1783.draw(scene_p_1761);
scene_sw_1785=scene_SWARM_1661.begin(scene_t_1765);
$cycle7843(scene_t_1765,scene_D_1653,26.0,(f64((f64(scene_o_1763.v_seed) * f64(7.0))) + f64(1.0)),scene_fn1789,scene_fn1796);
scene_sw_1785.draw(scene_p_1761,NaN);
scene_p_1761.glow((f64(scene_HEAD_1655) + f64(3.5)),(f64(-(11.0)) + f64(scene_hb_1771)),4.0,$get7844(scene_B_1769,2.0),0.35);}
function scene_fn1789(scene_r_1790:Rng=changetype<Rng>(0)):f64{return scene_r_1790.range(0.6,1.1);
return NaN;}
function scene_fn1796(scene_age_1797:f64=NaN,scene_L_1798:f64=NaN,scene_r_1799:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_born_1801:f64=wrap((f64(scene_t_1765) - f64(scene_age_1797)),scene_D_1653);let scene_m_1803:f64=scene_r_1799.int(0.0,2.0);let scene_u_1805:f64=(f64(((f64((f64(Math.PI) + f64((f64(scene_W_1669) * f64(scene_born_1801))))) + f64((f64(scene_m_1803) * f64(TAU)))))) / f64(scene_K_1667));
if(($logical7845=(scene_u_1805 < f64(18.0)),$logical7845?true:(scene_u_1805 > f64((f64(scene_LEN_1657) - f64(10.0))))))return;
let scene_x_1807:f64=(f64((f64((f64(scene_HEAD_1655) - f64(scene_u_1805))) + f64(scene_r_1799.range(-(2.0),2.0)))) - f64((f64(scene_r_1799.range(6.0,16.0)) * f64(scene_age_1797))));
scene_sw_1785.add(8.0,scene_x_1807,(f64(-(0.5)) - f64((f64(scene_age_1797) * f64(scene_r_1799.range(3.0,8.0))))),0.0,0.0,scene_age_1797,scene_L_1798,scene_DUST_1665,scene_r_1799.range(1.8,3.4));}
function scene_drawBack_1651(scene_p_1813:Writer=changetype<Writer>(0),scene_time_1814:f64=NaN,scene_o_1815:Record1826=changetype<Record1826>(0)):void{let scene_t_1817:f64=shared_shift_838(scene_time_1814,scene_D_1653,scene_o_1815.v_seed);let scene_C_1819:Array<f64>=fit(scene_o_1815.v_palette,7.0);
{let scene_u_1821:f64=2.0;for(;(scene_u_1821 <= f64(scene_LEN_1657));(scene_u_1821 += 2.0)){let scene_h_1823:f64=scene_lift_1643(scene_u_1821,scene_t_1817);let scene_r_1825:f64=scene_radius_1684(scene_u_1821);
shared_shadow_836(scene_p_1813,(f64(scene_HEAD_1655) - f64(scene_u_1821)),-(0.2),(f64(2.2) + f64((f64(scene_r_1825) * f64(0.4)))),1.2,$get7846(scene_C_1819,0.0),(f64((f64(0.5) * f64(((f64(1.0) - f64(clamp((f64(scene_h_1823) / f64(10.0))))))))) + f64(0.1)));}}
shared_shadow_836(scene_p_1813,(f64(scene_HEAD_1655) + f64(2.0)),-(0.2),5.0,1.2,$get7847(scene_C_1819,0.0),0.35);}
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
let support_PF_615:Record2393=$object7848(1.0,2.0,4.0);
let support_B_617:Record2405=$object7849(0.0,1.0,2.0);
let shared_shift_838:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn844;
let scene_D_1653:f64=2.4;let scene_HEAD_1655:f64=30.0;let scene_LEN_1657:f64=70.0;let scene_GRID_1659:Record1706=new Record1706(-(44.0),-(24.0),88.0,26.0);let scene_SWARM_1661:shared_Class1570=new shared_Class1570();
let scene_TONGUE_1663:f64=hex(-11915032.0);let scene_DUST_1665:f64=hex(-7176310.0);
let scene_K_1667:f64=(f64(TAU) / f64(30.0));let scene_W_1669:f64=(f64(((f64(TAU) * f64(2.0)))) / f64(scene_D_1653));
let scene_radius_1684:((a0:f64)=>f64)=scene_fn1688;
let scene_bob_1691:((a0:f64)=>f64)=scene_fn1695;
function $array7745(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object7746():Record473{const r=new Record473();return r;}
function $get7748(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7749(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7751(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7755(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push7756(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object7757():Record514{const r=new Record514();return r;}
function $get7759(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7761(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object7763(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object7766(a0:f64):Record2316{const r=new Record2316();r.v_length=a0;return r;}
function $from7768(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array7770(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7771(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7772(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array7774(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7775(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7776(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7777(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7778(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7779():Record3236{const r=new Record3236();return r;}
function $array7780(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7787(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7789(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7792(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7794(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7797(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7799(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7802(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7803(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7804(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7808(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get7815(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7816(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7817(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7818(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7819(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7822(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7823(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7826(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7827(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7830(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7831(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7832(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7833(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7834(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7835(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7836(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7837(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7838(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7839(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7840(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7841(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7842(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle7843(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get7844(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7846(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7847(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7848(a0:f64,a1:f64,a2:f64):Record2393{const r=new Record2393();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object7849(a0:f64,a1:f64,a2:f64):Record2405{const r=new Record2405();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $store7854(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store7855(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store7856(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get7857(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7858(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store7859(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get7862(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7864(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7866(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7868(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7870(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7872(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7874(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get7876(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object7884():Record1348{const r=new Record1348();return r;}
function $get7886(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object7887():Record5134{const r=new Record5134();return r;}
function $get7890(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get7893(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7897(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7899(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7901(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7903(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store7905(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get7907(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7908(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7912(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7914(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store7916(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get7918(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7919(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store7921(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get7923(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7924(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7925(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7927(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7929(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7931(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store7936(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store7937(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store7938(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get7939(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7940(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7942(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7944(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7946(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store7951(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store7952(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store7953(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get7954(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7955(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7956(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7957(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store7959(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get7960(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7961(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7962(a0:f64,a1:f64):Record3716{const r=new Record3716();r.v_a=a0;r.v_t=a1;return r;}
function $object7964(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2450|null,a12:f64,a13:f64):Record2450|null{const r=new Record2450();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get7966(a:Array<Record2450|null>,i:f64):Record2450|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2450>(0);}
function $array7973(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get7975(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7976(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7977(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7978(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get7979(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object7980():Record2415{const r=new Record2415();return r;}
function $object7983(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Particle{const r=new Particle();r.k=i32(a0);r.x=a1;r.y=a2;r.vx=a3;r.vy=a4;r.life=a5;r.max=a6;r.col=colorBits(a7);r.size=a8;r.seed=a9;r.delay=a10;r.flag=i32(a11);return r;}
function $object7985():Record6118{const r=new Record6118();return r;}
function $object7986(a0:Rng,a1:Record6118):Record6118{const r=new Record6118();r.v_rng=a0;if(a1!.v_rng!=null){r.v_rng=a1!.v_rng;}if(a1!.v_sparks!=null){r.v_sparks=a1!.v_sparks;}if(a1!.v_ground!=null){r.v_ground=a1!.v_ground;}if(!isNaN(a1!.v_haze)){r.v_haze=a1!.v_haze;}return r;}

export function drawNative(time:f64):void{const o=new Record1826();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_belly=[f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25])))];o.v_seed=PARAM[1];scene_drawBack_1651(canvas,time%2.4,o);scene_draw_1649(canvas,time%2.4,o);}
