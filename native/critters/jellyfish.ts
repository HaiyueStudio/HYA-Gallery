// Native port of critters/jellyfish; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2585{v_length:f64=NaN;}
class Record3505{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3985{v_a:f64=NaN;v_t:f64=NaN;}
class Record6799{v_x:f64=NaN;v_y:f64=NaN;v_c:f64=NaN;v_W:f64=NaN;v_H:f64=NaN;}
class Record7988{v_back:bool=false;has_v_back:bool=false;v_pts:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);}
class shared_Class849{v_x0:f64=NaN;v_y0:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_c:Uint32Array=changetype<Uint32Array>(0);v_a:Float32Array=changetype<Float32Array>(0);v_tag:Uint8Array=changetype<Uint8Array>(0);v_o:Record3985=changetype<Record3985>(0);v_d:Uint8Array|null=changetype<Uint8Array>(0);constructor(shared_x0_858:f64=NaN,shared_y0_859:f64=NaN,shared_w_860:f64=NaN,shared_h_861:f64=NaN){(this.v_x0 = Math.floor(shared_x0_858));
(this.v_y0 = Math.floor(shared_y0_859));
(this.v_w = shared_w_860);
(this.v_h = shared_h_861);
(this.v_c = new Uint32Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_a = new Float32Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_tag = new Uint8Array(i32((f64(shared_w_860) * f64(shared_h_861)))));
(this.v_o = $object9900(1.0,0.0));}
idx(shared_x_869:f64=NaN,shared_y_870:f64=NaN):f64{let shared_ix_872:f64=(f64(Math.floor(shared_x_869)) - f64(this.v_x0));let shared_iy_874:f64=(f64(Math.floor(shared_y_870)) - f64(this.v_y0));
return (($logical9790=($logical9789=($logical9788=(shared_ix_872 < f64(0.0)),$logical9788?true:(shared_iy_874 < f64(0.0))),$logical9789?true:(shared_ix_872 >= f64(this.v_w))),$logical9790?true:(shared_iy_874 >= f64(this.v_h)))?-(1.0):(f64((f64(shared_iy_874) * f64(this.v_w))) + f64(shared_ix_872)));
return NaN;}
set(shared_x_885:f64=NaN,shared_y_886:f64=NaN,shared_c_887:f64=NaN,shared_a_888:f64=1.0,shared_tag_889:f64=0.0):void{let shared_i_891:f64=this.idx(shared_x_885,shared_y_886);
if(truth(($logical9791=(shared_i_891 >= f64(0.0)),$logical9791?shared_c_887:0.0)))((($store9792(this.v_c,shared_i_891,shared_c_887)) , ($store9793(this.v_a,shared_i_891,shared_a_888))) , ($store9794(this.v_tag,shared_i_891,shared_tag_889)));}
get(shared_x_899:f64=NaN,shared_y_900:f64=NaN):f64{let shared_i_902:f64=this.idx(shared_x_899,shared_y_900);
return ((shared_i_902 < f64(0.0))?0.0:$get9795(this.v_c,shared_i_902));
return NaN;}
tagAt(shared_x_910:f64=NaN,shared_y_911:f64=NaN):f64{let shared_i_913:f64=this.idx(shared_x_910,shared_y_911);
return ((shared_i_913 < f64(0.0))?0.0:$get9796(this.v_tag,shared_i_913));
return NaN;}
erase(shared_x_921:f64=NaN,shared_y_922:f64=NaN):void{let shared_i_924:f64=this.idx(shared_x_921,shared_y_922);
if((shared_i_924 >= f64(0.0)))$store9797(this.v_c,shared_i_924,0.0);}
shade(shared_x0_935:f64=NaN,shared_y0_936:f64=NaN,shared_x1_937:f64=NaN,shared_y1_938:f64=NaN,shared_fn_939:((a0:f64,a1:f64,a2:Record3985)=>f64)=changetype<((a0:f64,a1:f64,a2:Record3985)=>f64)>(0)):void{let shared_o_941:Record3985=this.v_o;
{let shared_y_943:f64=Math.floor(shared_y0_936);for(;(shared_y_943 <= f64(Math.floor(shared_y1_938)));shared_y_943++){let shared_x_945:f64=Math.floor(shared_x0_935);for(;(shared_x_945 <= f64(Math.floor(shared_x1_937)));shared_x_945++){(shared_o_941.v_a = 1.0);
(shared_o_941.v_t = 0.0);
let shared_c_947:f64=shared_fn_939((f64(shared_x_945) + f64(0.5)),(f64(shared_y_943) + f64(0.5)),shared_o_941);
if(truth(shared_c_947))this.set(shared_x_945,shared_y_943,shared_c_947,shared_o_941.v_a,shared_o_941.v_t);}}}}
ellipse_N($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=1.0):void{shared_cx_959=$arg0;shared_cy_960=$arg1;shared_rx_961=$arg2;shared_ry_962=$arg3;shared_c_963=$arg4;shared_a_964=$arg5;if(($logical9798=(shared_rx_961 <= f64(0.0)),$logical9798?true:(shared_ry_962 <= f64(0.0))))return;
this.shade((f64(shared_cx_959) - f64(shared_rx_961)),(f64(shared_cy_960) - f64(shared_ry_962)),(f64(shared_cx_959) + f64(shared_rx_961)),(f64(shared_cy_960) + f64(shared_ry_962)),shared_fn970);}
ellipse_F($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg5:f64=1.0):void{shared_cx_989=$arg0;shared_cy_990=$arg1;shared_rx_991=$arg2;shared_ry_992=$arg3;shared_c_993=$arg4;shared_a_994=$arg5;if(($logical9799=(shared_rx_991 <= f64(0.0)),$logical9799?true:(shared_ry_992 <= f64(0.0))))return;
this.shade((f64(shared_cx_989) - f64(shared_rx_991)),(f64(shared_cy_990) - f64(shared_ry_992)),(f64(shared_cx_989) + f64(shared_rx_991)),(f64(shared_cy_990) + f64(shared_ry_992)),shared_fn1000);}
line_N(shared_x0_1019:f64=NaN,shared_y0_1020:f64=NaN,shared_x1_1021:f64=NaN,shared_y1_1022:f64=NaN,shared_c_1023:f64=NaN,shared_a_1024:f64=1.0):void{let shared_n_1026:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1021) - f64(shared_x0_1019))),Math.abs((f64(shared_y1_1022) - f64(shared_y0_1020))))));
{let shared_i_1028:f64=0.0;for(;(shared_i_1028 <= f64(shared_n_1026));shared_i_1028++)this.set((f64(shared_x0_1019) + f64((f64(((f64(((f64(shared_x1_1021) - f64(shared_x0_1019)))) * f64(shared_i_1028)))) / f64(shared_n_1026)))),(f64(shared_y0_1020) + f64((f64(((f64(((f64(shared_y1_1022) - f64(shared_y0_1020)))) * f64(shared_i_1028)))) / f64(shared_n_1026)))),shared_c_1023,shared_a_1024);}}
line_F(shared_x0_1040:f64=NaN,shared_y0_1041:f64=NaN,shared_x1_1042:f64=NaN,shared_y1_1043:f64=NaN,shared_c_1044:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_1045:f64=1.0):void{let shared_n_1047:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1042) - f64(shared_x0_1040))),Math.abs((f64(shared_y1_1043) - f64(shared_y0_1041))))));
{let shared_i_1049:f64=0.0;for(;(shared_i_1049 <= f64(shared_n_1047));shared_i_1049++)this.set((f64(shared_x0_1040) + f64((f64(((f64(((f64(shared_x1_1042) - f64(shared_x0_1040)))) * f64(shared_i_1049)))) / f64(shared_n_1047)))),(f64(shared_y0_1041) + f64((f64(((f64(((f64(shared_y1_1043) - f64(shared_y0_1041)))) * f64(shared_i_1049)))) / f64(shared_n_1047)))),shared_c_1044((f64(shared_i_1049) / f64(shared_n_1047))),shared_a_1045);}}
tube_NN(shared_pts_1059:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1060:f64=NaN,$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1061=$arg2;shared_a_1062=$arg3;{let shared_k_1064:f64=1.0;for(;(shared_k_1064 < f64(shared_pts_1059.length));shared_k_1064++){const $bind9801:Array<f64>|null=$get9800(shared_pts_1059,(f64(shared_k_1064) - f64(1.0)));let shared_ax_1067:f64=$bind9801![0];let shared_ay_1069:f64=$bind9801![1];const $bind9803:Array<f64>|null=$get9802(shared_pts_1059,shared_k_1064);let shared_bx_1072:f64=$bind9803![0];let shared_by_1074:f64=$bind9803![1];let shared_L_1076:f64=Math.max(1.0,hypot((f64(shared_bx_1072) - f64(shared_ax_1067)),(f64(shared_by_1074) - f64(shared_ay_1069))));
{let shared_s_1078:f64=0.0;for(;(shared_s_1078 <= f64(shared_L_1076));(shared_s_1078 += 0.5)){let shared_u_1080:f64=(f64(((f64((f64(shared_k_1064) - f64(1.0))) + f64((f64(shared_s_1078) / f64(shared_L_1076)))))) / f64(((f64(shared_pts_1059.length) - f64(1.0)))));shared_rr_1082=shared_r_1060;
shared_x_1084=(f64(shared_ax_1067) + f64((f64(((f64(((f64(shared_bx_1072) - f64(shared_ax_1067)))) * f64(shared_s_1078)))) / f64(shared_L_1076))));shared_y_1086=(f64(shared_ay_1069) + f64((f64(((f64(((f64(shared_by_1074) - f64(shared_ay_1069)))) * f64(shared_s_1078)))) / f64(shared_L_1076))));
if((shared_rr_1082 < f64(0.75))){this.set(shared_x_1084,shared_y_1086,shared_c_1061,shared_a_1062);
continue;}
this.shade((f64(shared_x_1084) - f64(shared_rr_1082)),(f64(shared_y_1086) - f64(shared_rr_1082)),(f64(shared_x_1084) + f64(shared_rr_1082)),(f64(shared_y_1086) + f64(shared_rr_1082)),shared_fn1092);}}}}}
tube_FN(shared_pts_1107:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1108:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1109=$arg2;shared_a_1110=$arg3;{let shared_k_1112:f64=1.0;for(;(shared_k_1112 < f64(shared_pts_1107.length));shared_k_1112++){const $bind9805:Array<f64>|null=$get9804(shared_pts_1107,(f64(shared_k_1112) - f64(1.0)));let shared_ax_1115:f64=$bind9805![0];let shared_ay_1117:f64=$bind9805![1];const $bind9807:Array<f64>|null=$get9806(shared_pts_1107,shared_k_1112);let shared_bx_1120:f64=$bind9807![0];let shared_by_1122:f64=$bind9807![1];let shared_L_1124:f64=Math.max(1.0,hypot((f64(shared_bx_1120) - f64(shared_ax_1115)),(f64(shared_by_1122) - f64(shared_ay_1117))));
{let shared_s_1126:f64=0.0;for(;(shared_s_1126 <= f64(shared_L_1124));(shared_s_1126 += 0.5)){let shared_u_1128:f64=(f64(((f64((f64(shared_k_1112) - f64(1.0))) + f64((f64(shared_s_1126) / f64(shared_L_1124)))))) / f64(((f64(shared_pts_1107.length) - f64(1.0)))));shared_rr_1130=shared_r_1108(shared_u_1128);
shared_x_1132=(f64(shared_ax_1115) + f64((f64(((f64(((f64(shared_bx_1120) - f64(shared_ax_1115)))) * f64(shared_s_1126)))) / f64(shared_L_1124))));shared_y_1134=(f64(shared_ay_1117) + f64((f64(((f64(((f64(shared_by_1122) - f64(shared_ay_1117)))) * f64(shared_s_1126)))) / f64(shared_L_1124))));
if((shared_rr_1130 < f64(0.75))){this.set(shared_x_1132,shared_y_1134,shared_c_1109,shared_a_1110);
continue;}
this.shade((f64(shared_x_1132) - f64(shared_rr_1130)),(f64(shared_y_1134) - f64(shared_rr_1130)),(f64(shared_x_1132) + f64(shared_rr_1130)),(f64(shared_y_1134) + f64(shared_rr_1130)),shared_fn1140);}}}}}
tube_NF(shared_pts_1155:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1156:f64=NaN,$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1157=$arg2;shared_a_1158=$arg3;{let shared_k_1160:f64=1.0;for(;(shared_k_1160 < f64(shared_pts_1155.length));shared_k_1160++){const $bind9809:Array<f64>|null=$get9808(shared_pts_1155,(f64(shared_k_1160) - f64(1.0)));let shared_ax_1163:f64=$bind9809![0];let shared_ay_1165:f64=$bind9809![1];const $bind9811:Array<f64>|null=$get9810(shared_pts_1155,shared_k_1160);let shared_bx_1168:f64=$bind9811![0];let shared_by_1170:f64=$bind9811![1];let shared_L_1172:f64=Math.max(1.0,hypot((f64(shared_bx_1168) - f64(shared_ax_1163)),(f64(shared_by_1170) - f64(shared_ay_1165))));
{let shared_s_1174:f64=0.0;for(;(shared_s_1174 <= f64(shared_L_1172));(shared_s_1174 += 0.5)){shared_u_1176=(f64(((f64((f64(shared_k_1160) - f64(1.0))) + f64((f64(shared_s_1174) / f64(shared_L_1172)))))) / f64(((f64(shared_pts_1155.length) - f64(1.0)))));shared_rr_1178=shared_r_1156;
shared_x_1180=(f64(shared_ax_1163) + f64((f64(((f64(((f64(shared_bx_1168) - f64(shared_ax_1163)))) * f64(shared_s_1174)))) / f64(shared_L_1172))));shared_y_1182=(f64(shared_ay_1165) + f64((f64(((f64(((f64(shared_by_1170) - f64(shared_ay_1165)))) * f64(shared_s_1174)))) / f64(shared_L_1172))));
if((shared_rr_1178 < f64(0.75))){this.set(shared_x_1180,shared_y_1182,shared_c_1157(shared_u_1176,0.0),shared_a_1158);
continue;}
this.shade((f64(shared_x_1180) - f64(shared_rr_1178)),(f64(shared_y_1182) - f64(shared_rr_1178)),(f64(shared_x_1180) + f64(shared_rr_1178)),(f64(shared_y_1182) + f64(shared_rr_1178)),shared_fn1188);}}}}}
tube_FF(shared_pts_1203:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1204:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1205=$arg2;shared_a_1206=$arg3;{let shared_k_1208:f64=1.0;for(;(shared_k_1208 < f64(shared_pts_1203.length));shared_k_1208++){const $bind9813:Array<f64>|null=$get9812(shared_pts_1203,(f64(shared_k_1208) - f64(1.0)));let shared_ax_1211:f64=$bind9813![0];let shared_ay_1213:f64=$bind9813![1];const $bind9815:Array<f64>|null=$get9814(shared_pts_1203,shared_k_1208);let shared_bx_1216:f64=$bind9815![0];let shared_by_1218:f64=$bind9815![1];let shared_L_1220:f64=Math.max(1.0,hypot((f64(shared_bx_1216) - f64(shared_ax_1211)),(f64(shared_by_1218) - f64(shared_ay_1213))));
{let shared_s_1222:f64=0.0;for(;(shared_s_1222 <= f64(shared_L_1220));(shared_s_1222 += 0.5)){shared_u_1224=(f64(((f64((f64(shared_k_1208) - f64(1.0))) + f64((f64(shared_s_1222) / f64(shared_L_1220)))))) / f64(((f64(shared_pts_1203.length) - f64(1.0)))));shared_rr_1226=shared_r_1204(shared_u_1224);
shared_x_1228=(f64(shared_ax_1211) + f64((f64(((f64(((f64(shared_bx_1216) - f64(shared_ax_1211)))) * f64(shared_s_1222)))) / f64(shared_L_1220))));shared_y_1230=(f64(shared_ay_1213) + f64((f64(((f64(((f64(shared_by_1218) - f64(shared_ay_1213)))) * f64(shared_s_1222)))) / f64(shared_L_1220))));
if((shared_rr_1226 < f64(0.75))){this.set(shared_x_1228,shared_y_1230,shared_c_1205(shared_u_1224,0.0),shared_a_1206);
continue;}
this.shade((f64(shared_x_1228) - f64(shared_rr_1226)),(f64(shared_y_1230) - f64(shared_rr_1226)),(f64(shared_x_1228) + f64(shared_rr_1226)),(f64(shared_y_1230) + f64(shared_rr_1226)),shared_fn1236);}}}}}
poly_N($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:f64=NaN,$arg2:f64=1.0):void{shared_pts_1250=$arg0;shared_c_1251=$arg1;shared_a_1252=$arg2;let shared_x0_1254:f64=Infinity;let shared_y0_1256:f64=Infinity;let shared_x1_1258:f64=-(Infinity);let shared_y1_1260:f64=-(Infinity);
{const $items9816=shared_pts_1250;for(let $i9817:i32=0;$i9817<$items9816.length;$i9817++){const $bind9818:Array<f64>|null=$items9816[$i9817];let shared_x_1263:f64=$bind9818![0];let shared_y_1265:f64=$bind9818![1];(((((shared_x0_1254 = Math.min(shared_x0_1254,shared_x_1263))) , ((shared_x1_1258 = Math.max(shared_x1_1258,shared_x_1263)))) , ((shared_y0_1256 = Math.min(shared_y0_1256,shared_y_1265)))) , ((shared_y1_1260 = Math.max(shared_y1_1260,shared_y_1265))));}}
shared_n_1267=shared_pts_1250.length;
this.shade(shared_x0_1254,shared_y0_1256,shared_x1_1258,shared_y1_1260,shared_fn1273);}
poly_F($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg2:f64=1.0):void{shared_pts_1301=$arg0;shared_c_1302=$arg1;shared_a_1303=$arg2;let shared_x0_1305:f64=Infinity;let shared_y0_1307:f64=Infinity;let shared_x1_1309:f64=-(Infinity);let shared_y1_1311:f64=-(Infinity);
{const $items9819=shared_pts_1301;for(let $i9820:i32=0;$i9820<$items9819.length;$i9820++){const $bind9821:Array<f64>|null=$items9819[$i9820];let shared_x_1314:f64=$bind9821![0];let shared_y_1316:f64=$bind9821![1];(((((shared_x0_1305 = Math.min(shared_x0_1305,shared_x_1314))) , ((shared_x1_1309 = Math.max(shared_x1_1309,shared_x_1314)))) , ((shared_y0_1307 = Math.min(shared_y0_1307,shared_y_1316)))) , ((shared_y1_1311 = Math.max(shared_y1_1311,shared_y_1316))));}}
shared_n_1318=shared_pts_1301.length;
this.shade(shared_x0_1305,shared_y0_1307,shared_x1_1309,shared_y1_1311,shared_fn1324);}
sprite($arg0:Array<string>=changetype<Array<string>>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:Record1348=$object9822()):void{shared_rows_1354=$arg0;shared_pal_1355=$arg1;shared_X_1356=$arg2;shared_Y_1357=$arg3;const $bind9823:Record1348=$arg4;shared_ax_1359=(isNaN($bind9823.v_ax)?0.0:$bind9823.v_ax);shared_ay_1361=(isNaN($bind9823.v_ay)?0.0:$bind9823.v_ay);shared_sx_1363=(isNaN($bind9823.v_sx)?1.0:$bind9823.v_sx);shared_sy_1365=(isNaN($bind9823.v_sy)?1.0:$bind9823.v_sy);let shared_rot_1367:f64=(isNaN($bind9823.v_rot)?0.0:$bind9823.v_rot);shared_flip_1369=($bind9823.has_v_flip?$bind9823.v_flip:false);shared_H_1371=shared_rows_1354.length;shared_W_1373=$get9824(shared_rows_1354,0.0).length;let shared_cache_1375:Record5403=$object9825();
shared_col_1377=shared_fn1381;
if(($logical9827=($logical9826=(shared_sx_1363 == 1.0),$logical9826?(shared_sy_1365 == 1.0):false),$logical9827?(shared_rot_1367 == 0.0):false)){{let shared_r_1384:f64=0.0;for(;(shared_r_1384 < f64(shared_H_1371));shared_r_1384++){let shared_q_1386:f64=0.0;for(;(shared_q_1386 < f64(shared_W_1373));shared_q_1386++){let shared_ch_1388:string=$get9828(shared_rows_1354,shared_r_1384)[i32((shared_flip_1369?(f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_q_1386)):shared_q_1386))];
if(($logical9829=(shared_ch_1388 == "."),$logical9829?true:(shared_ch_1388 == " ")))continue;
let shared_c_1390:f64=shared_col_1377(shared_ch_1388);
if(truth(shared_c_1390))this.set((f64(round((f64(shared_X_1356) - f64(((shared_flip_1369?(f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_ax_1359)):shared_ax_1359)))))) + f64(shared_q_1386)),(f64(round((f64(shared_Y_1357) - f64(shared_ay_1361)))) + f64(shared_r_1384)),shared_c_1390);}}}
return;}
shared_cs_1392=cos(shared_rot_1367);shared_sn_1394=sin(shared_rot_1367);
let shared_R_1396:f64=(f64(hypot((f64(Math.max(shared_ax_1359,(f64(shared_W_1373) - f64(shared_ax_1359)))) * f64(Math.abs(shared_sx_1363))),(f64(Math.max(shared_ay_1361,(f64(shared_H_1371) - f64(shared_ay_1361)))) * f64(Math.abs(shared_sy_1365))))) + f64(1.0));
this.shade((f64(shared_X_1356) - f64(shared_R_1396)),(f64(shared_Y_1357) - f64(shared_R_1396)),(f64(shared_X_1356) + f64(shared_R_1396)),(f64(shared_Y_1357) + f64(shared_R_1396)),shared_fn1401);}
depths(shared_max_1424:f64=4.0):Uint8Array|null{const $bind9830:shared_Class849=this;let shared_w_1427:f64=$bind9830.v_w;let shared_h_1429:f64=$bind9830.v_h;let shared_c_1431:Uint32Array=$bind9830.v_c;let shared_d_1433:Uint8Array|null=new Uint8Array(i32((f64(shared_w_1427) * f64(shared_h_1429))));let shared_q_1435:Array<f64>=[];
{let shared_i_1437:f64=0.0;for(;(shared_i_1437 < f64((f64(shared_w_1427) * f64(shared_h_1429))));shared_i_1437++){if(!(truth($get9831(shared_c_1431,shared_i_1437))))continue;
let shared_x_1439:f64=(f64(shared_i_1437) % f64(shared_w_1427));let shared_y_1441:f64=f64(i32(i64(((f64(shared_i_1437) / f64(shared_w_1427)))))|i32(i64(0.0)));
if(($logical9842=($logical9840=($logical9838=($logical9836=($logical9834=($logical9833=($logical9832=(shared_x_1439 == 0.0),$logical9832?true:(shared_y_1441 == 0.0)),$logical9833?true:(shared_x_1439 == (f64(shared_w_1427) - f64(1.0)))),$logical9834?true:(shared_y_1441 == (f64(shared_h_1429) - f64(1.0)))),$logical9836?true:!(truth($get9835(shared_c_1431,(f64(shared_i_1437) - f64(1.0)))))),$logical9838?true:!(truth($get9837(shared_c_1431,(f64(shared_i_1437) + f64(1.0)))))),$logical9840?true:!(truth($get9839(shared_c_1431,(f64(shared_i_1437) - f64(shared_w_1427)))))),$logical9842?true:!(truth($get9841(shared_c_1431,(f64(shared_i_1437) + f64(shared_w_1427)))))))(($store9843(shared_d_1433,shared_i_1437,1.0)) , shared_q_1435.push(shared_i_1437));}}
{let shared_k_1443:f64=0.0;for(;(shared_k_1443 < f64(shared_q_1435.length));shared_k_1443++){let shared_i_1445:f64=$get9845(shared_q_1435,shared_k_1443);let shared_v_1447:f64=$get9846(shared_d_1433,shared_i_1445);
if((shared_v_1447 >= f64(shared_max_1424)))continue;
{const $items9847=[(f64(shared_i_1445) - f64(1.0)),(f64(shared_i_1445) + f64(1.0)),(f64(shared_i_1445) - f64(shared_w_1427)),(f64(shared_i_1445) + f64(shared_w_1427))];for(let $i9848:i32=0;$i9848<$items9847.length;$i9848++){let shared_j_1449:f64=$items9847[$i9848];if(($logical9853=($logical9851=($logical9849=(shared_j_1449 >= f64(0.0)),$logical9849?(shared_j_1449 < f64((f64(shared_w_1427) * f64(shared_h_1429)))):false),$logical9851?$get9850(shared_c_1431,shared_j_1449):0.0),truth($logical9853)?!(truth($get9852(shared_d_1433,shared_j_1449))):false))(($store9854(shared_d_1433,shared_j_1449,(f64(shared_v_1447) + f64(1.0)))) , shared_q_1435.push(shared_j_1449));}}}}
{let shared_i_1451:f64=0.0;for(;(shared_i_1451 < f64((f64(shared_w_1427) * f64(shared_h_1429))));shared_i_1451++)if(($logical9858=$get9856(shared_c_1431,shared_i_1451),truth($logical9858)?!(truth($get9857(shared_d_1433,shared_i_1451))):false))$store9859(shared_d_1433,shared_i_1451,shared_max_1424);}
(this.v_d = shared_d_1433);
return shared_d_1433;
return changetype<Uint8Array>(0);}
depth(shared_x_1459:f64=NaN,shared_y_1460:f64=NaN):f64{let shared_i_1462:f64=this.idx(shared_x_1459,shared_y_1460);
return (($logical9860=(shared_i_1462 < f64(0.0)),$logical9860?true:!((this.v_d!=null)))?0.0:$get9861(this.v_d,shared_i_1462));
return NaN;}
outline_N(shared_c_1470:f64=NaN,shared_a_1471:f64=1.0):void{let shared_src_1473:Uint32Array=this.v_c.slice();let shared_w_1475:f64=this.v_w;let shared_h_1477:f64=this.v_h;let shared_fn_1479:bool=false;
{let shared_y_1481:f64=0.0;for(;(shared_y_1481 < f64(shared_h_1477));shared_y_1481++){let shared_x_1483:f64=0.0;for(;(shared_x_1483 < f64(shared_w_1475));shared_x_1483++){let shared_i_1485:f64=(f64((f64(shared_y_1481) * f64(shared_w_1475))) + f64(shared_x_1483));
if(truth($get9862(shared_src_1473,shared_i_1485)))continue;
let shared_l_1487:f64=($logical9864=(shared_x_1483 > f64(0.0)),$logical9864?$get9863(shared_src_1473,(f64(shared_i_1485) - f64(1.0))):0.0);let shared_r_1489:f64=($logical9866=(shared_x_1483 < f64((f64(shared_w_1475) - f64(1.0)))),$logical9866?$get9865(shared_src_1473,(f64(shared_i_1485) + f64(1.0))):0.0);let shared_u_1491:f64=($logical9868=(shared_y_1481 > f64(0.0)),$logical9868?$get9867(shared_src_1473,(f64(shared_i_1485) - f64(shared_w_1475))):0.0);let shared_d_1493:f64=($logical9870=(shared_y_1481 < f64((f64(shared_h_1477) - f64(1.0)))),$logical9870?$get9869(shared_src_1473,(f64(shared_i_1485) + f64(shared_w_1475))):0.0);
if(!(truth((($logical9873=($logical9872=($logical9871=shared_l_1487,truth($logical9871)?$logical9871:shared_r_1489),truth($logical9872)?$logical9872:shared_u_1491),truth($logical9873)?$logical9873:shared_d_1493)))))continue;
let shared_col_1495:f64=shared_c_1470;
if(truth(shared_col_1495))((($store9874(this.v_c,shared_i_1485,shared_col_1495)) , ($store9875(this.v_a,shared_i_1485,shared_a_1471))) , ($store9876(this.v_tag,shared_i_1485,255.0)));}}}}
outline_F(shared_c_1503:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0),shared_a_1504:f64=1.0):void{let shared_src_1506:Uint32Array=this.v_c.slice();let shared_w_1508:f64=this.v_w;let shared_h_1510:f64=this.v_h;let shared_fn_1512:bool=true;
{let shared_y_1514:f64=0.0;for(;(shared_y_1514 < f64(shared_h_1510));shared_y_1514++){let shared_x_1516:f64=0.0;for(;(shared_x_1516 < f64(shared_w_1508));shared_x_1516++){let shared_i_1518:f64=(f64((f64(shared_y_1514) * f64(shared_w_1508))) + f64(shared_x_1516));
if(truth($get9877(shared_src_1506,shared_i_1518)))continue;
let shared_l_1520:f64=($logical9879=(shared_x_1516 > f64(0.0)),$logical9879?$get9878(shared_src_1506,(f64(shared_i_1518) - f64(1.0))):0.0);let shared_r_1522:f64=($logical9881=(shared_x_1516 < f64((f64(shared_w_1508) - f64(1.0)))),$logical9881?$get9880(shared_src_1506,(f64(shared_i_1518) + f64(1.0))):0.0);let shared_u_1524:f64=($logical9883=(shared_y_1514 > f64(0.0)),$logical9883?$get9882(shared_src_1506,(f64(shared_i_1518) - f64(shared_w_1508))):0.0);let shared_d_1526:f64=($logical9885=(shared_y_1514 < f64((f64(shared_h_1510) - f64(1.0)))),$logical9885?$get9884(shared_src_1506,(f64(shared_i_1518) + f64(shared_w_1508))):0.0);
if(!(truth((($logical9888=($logical9887=($logical9886=shared_l_1520,truth($logical9886)?$logical9886:shared_r_1522),truth($logical9887)?$logical9887:shared_u_1524),truth($logical9888)?$logical9888:shared_d_1526)))))continue;
let shared_col_1528:f64=shared_c_1503((f64(this.v_x0) + f64(shared_x_1516)),(f64(this.v_y0) + f64(shared_y_1514)),(f64(((truth(shared_l_1520)?1.0:0.0))) - f64(((truth(shared_r_1522)?1.0:0.0)))),(f64(((truth(shared_u_1524)?1.0:0.0))) - f64(((truth(shared_d_1526)?1.0:0.0)))));
if(truth(shared_col_1528))((($store9889(this.v_c,shared_i_1518,shared_col_1528)) , ($store9890(this.v_a,shared_i_1518,shared_a_1504))) , ($store9891(this.v_tag,shared_i_1518,255.0)));}}}}
recolor(shared_fn_1535:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)>(0)):void{{let shared_i_1537:f64=0.0;for(;(shared_i_1537 < f64((f64(this.v_w) * f64(this.v_h))));shared_i_1537++){if(!(truth($get9892(this.v_c,shared_i_1537))))continue;
$store9897(this.v_c,shared_i_1537,($logical9896=shared_fn_1535((f64(this.v_x0) + f64(((f64(shared_i_1537) % f64(this.v_w))))),(f64(this.v_y0) + f64((f64(i32(i64(((f64(shared_i_1537) / f64(this.v_w)))))|i32(i64(0.0)))))),$get9893(this.v_c,shared_i_1537),$get9894(this.v_a,shared_i_1537),$get9895(this.v_tag,shared_i_1537)),truth($logical9896)?$logical9896:0.0));}}}
draw(shared_p_1546:Writer=changetype<Writer>(0),shared_fade_1547:f64=1.0,shared_dx_1548:f64=0.0,shared_dy_1549:f64=0.0):void{let shared_X_1551:f64=(f64(this.v_x0) + f64(round(shared_dx_1548)));let shared_Y_1553:f64=(f64(this.v_y0) + f64(round(shared_dy_1549)));
{let shared_y_1555:f64=0.0;for(;(shared_y_1555 < f64(this.v_h));shared_y_1555++){let shared_x_1557:f64=0.0;for(;(shared_x_1557 < f64(this.v_w));shared_x_1557++){let shared_i_1559:f64=(f64((f64(shared_y_1555) * f64(this.v_w))) + f64(shared_x_1557));let shared_c_1561:f64=$get9898(this.v_c,shared_i_1559);
if(!(truth(shared_c_1561)))continue;
let shared_a_1563:f64=$get9899(this.v_a,shared_i_1559);
if((shared_a_1563 >= f64(0.999)))shared_p_1546.dot((f64(shared_X_1551) + f64(shared_x_1557)),(f64(shared_Y_1553) + f64(shared_y_1555)),shared_c_1561,shared_fade_1547);else shared_p_1546.blend((f64(shared_X_1551) + f64(shared_x_1557)),(f64(shared_Y_1553) + f64(shared_y_1555)),shared_c_1561,(f64(shared_a_1563) * f64(shared_fade_1547)));}}}}
clear():shared_Class849{this.v_c.fill(colorBits(0.0));
this.v_tag.fill(u8(0.0));
(this.v_d = null);
return this;
return changetype<shared_Class849>(0);}}
class Record2095{v_palette:Array<f64>=changetype<Array<f64>>(0);v_glow:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class Record8396{v_back:bool=false;has_v_back:bool=false;v_i:f64=NaN;v_pts:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);}
class support_Class619{v_list:Array<Record2719|null>=changetype<Array<Record2719|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2684=$object9918()){(this.v_list = []);
(this.v_ground = ($nullish9919=support_opts_625.v_ground,($nullish9919==null?(support_fn628):$nullish9919)));}
add(support_b_635:Record2719|null=changetype<Record2719>(0)):void{let support_life_637:f64=($nullish9901=support_b_635!.v_life,(isNaN($nullish9901)?1.0:$nullish9901));
this.v_list.push($object9902(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2719|null=$get9904(this.v_list,support_i_649);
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
if(($logical9906=($logical9905=(support_b_651!.v_g <= f64(0.0)),$logical9905?true:(support_b_651!.v_y < f64(support_floor_653))),$logical9906?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical9907=(support_b_651!.v_bounce > f64(0.0)),$logical9907?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items9908=this.v_list;for(let $i9909:i32=0;$i9909<$items9908.length;$i9909++){let support_b_663:Record2719|null=$items9908[$i9909];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array9911(((($nullish9912=support_b_663!.v_ramp,($nullish9912==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish9912))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get9913(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get9914(support_R_673,(f64(support_n_675) - f64(1.0))):$get9915(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get9916(support_R_673,(f64(support_n_675) - f64(3.0))):$get9917(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2662{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2674{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1348{v_ax:f64=NaN;v_ay:f64=NaN;v_sx:f64=NaN;v_sy:f64=NaN;v_rot:f64=NaN;v_flip:bool=false;has_v_flip:bool=false;}
class Record5403{}
class Record2719{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2684{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical9623:bool=false;
let $logical9632:f64=NaN;
let $logical9633:f64=NaN;
let $logical9652:bool=false;
let $nullish9660:f64=NaN;
let $nullish9661:f64=NaN;
let $logical9662:bool=false;
let $logical9663:bool=false;
let $logical9664:bool=false;
let $logical9665:bool=false;
let $logical9667:bool=false;
let $logical9669:bool=false;
let $logical9670:bool=false;
let $logical9675:bool=false;
let $logical9680:bool=false;
let $logical9684:bool=false;
let $logical9685:bool=false;
let $logical9686:bool=false;
let $logical9688:bool=false;
let $logical9694:bool=false;
let $logical9707:bool=false;
let $logical9710:bool=false;
let $logical9711:bool=false;
let $logical9714:bool=false;
let $logical9717:bool=false;
let $logical9720:bool=false;
let $logical9721:bool=false;
let $logical9722:bool=false;
let $logical9755:bool=false;
let $logical9756:bool=false;
let $logical9762:bool=false;
let $logical9766:bool=false;
let $logical9788:bool=false;
let $logical9789:bool=false;
let $logical9790:bool=false;
let $logical9791:bool=false;
let $logical9798:bool=false;
let $logical9799:bool=false;
let $logical9826:bool=false;
let $logical9827:bool=false;
let $logical9829:bool=false;
let $logical9832:bool=false;
let $logical9833:bool=false;
let $logical9834:bool=false;
let $logical9836:bool=false;
let $logical9838:bool=false;
let $logical9840:bool=false;
let $logical9842:bool=false;
let $logical9849:bool=false;
let $logical9851:bool=false;
let $logical9853:f64=NaN;
let $logical9858:f64=NaN;
let $logical9860:bool=false;
let $logical9864:bool=false;
let $logical9866:bool=false;
let $logical9868:bool=false;
let $logical9870:bool=false;
let $logical9871:f64=NaN;
let $logical9872:f64=NaN;
let $logical9873:f64=NaN;
let $logical9879:bool=false;
let $logical9881:bool=false;
let $logical9883:bool=false;
let $logical9885:bool=false;
let $logical9886:f64=NaN;
let $logical9887:f64=NaN;
let $logical9888:f64=NaN;
let $logical9896:f64=NaN;
let $nullish9901:f64=NaN;
let $logical9905:bool=false;
let $logical9906:bool=false;
let $logical9907:bool=false;
let $nullish9910:Array<f64>=changetype<Array<f64>>(0);
let $nullish9912:Array<f64>=changetype<Array<f64>>(0);
let $nullish9919:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_q_2007:f64=NaN;
let scene_q_1994:f64=NaN;
let scene_G_1965:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1963:Array<f64>=changetype<Array<f64>>(0);
let scene_p_1957:Writer=changetype<Writer>(0);
let scene_ly_1736:f64=NaN;
let scene_lx_1734:f64=NaN;
let scene_ih_1732:f64=NaN;
let scene_iw_1730:f64=NaN;
let scene_inside_1702:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_by_1700:f64=NaN;
let scene_bx_1698:f64=NaN;
let scene_g_1696:shared_Class849=changetype<shared_Class849>(0);
let scene_B_1693:Record6799=changetype<Record6799>(0);
let scene_C_1691:Array<f64>=changetype<Array<f64>>(0);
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical9623=(numbers_t_415 <= f64(numbers_t0_416)),$logical9623?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array9624((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object9625()):Array<Array<f64>|null>{const $bind9626:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind9626.v_jag)?0.22:$bind9626.v_jag);let shape_depth_485:f64=(isNaN($bind9626.v_depth)?5.0:$bind9626.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get9627(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind9629:Array<f64>|null=$get9628(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind9629![0];let shape_ay_498:f64=$bind9629![1];const $bind9631:Array<f64>|null=$get9630(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind9631![0];let shape_by_503:f64=$bind9631![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push9635(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical9632=shape_L_509,truth($logical9632)?$logical9632:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical9633=shape_L_509,truth($logical9633)?$logical9633:1.0)))))) * f64(shape_off_511))))],$get9634(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object9636()):Array<Array<Array<f64>|null>>{const $bind9637:Record514=$arg2;let shape_count_521:f64=(isNaN($bind9637.v_count)?3.0:$bind9637.v_count);let shape_len_523:f64=(isNaN($bind9637.v_len)?20.0:$bind9637.v_len);let shape_jag_525:f64=(isNaN($bind9637.v_jag)?0.3:$bind9637.v_jag);let shape_spread_527:f64=(isNaN($bind9637.v_spread)?0.9:$bind9637.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind9639:Array<f64>|null=$get9638(shape_path_519,shape_i_533);let shape_x_536:f64=$bind9639![0];let shape_y_538:f64=$bind9639![1];const $bind9641:Array<f64>|null=$get9640(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind9641![0];let shape_py_543:f64=$bind9641![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object9642(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from9647(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array9649((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get9650(support_R_707,(f64(support_n_709) - f64(2.0))):$get9651(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical9652=(support_r_739 <= f64(0.0)),$logical9652?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array9653((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get9654(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get9655(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get9656(support_R_750,(f64(support_n_752) - f64(3.0))):$get9657(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record3505=$object9658()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array9659((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish9660=support_opts_786.v_a,(isNaN($nullish9660)?1.0:$nullish9660));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish9661=support_opts_786.v_glint,(isNaN($nullish9661)?-(1.0):$nullish9661));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical9665=($logical9663=($logical9662=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical9662?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical9663?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical9665?true:(($logical9664=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical9664?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get9666(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical9667=(support_glint_805 >= f64(0.0)),$logical9667?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get9668(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical9670=($logical9669=(support_u_816 >= f64(0.0)),$logical9669?(support_u_816 <= f64(1.0)):false),$logical9670?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn844(shared_t_845:f64=NaN,shared_D_846:f64=NaN,shared_seed_847:f64=1.0):f64{return wrap((f64(shared_t_845) + f64((f64((f64(((f64(shared_seed_847) - f64(1.0)))) * f64(0.618))) * f64(shared_D_846)))),shared_D_846);
return NaN;}
function shared_fn970(shared_x_971:f64=NaN,shared_y_972:f64=NaN,shared_o_973:Record3985=changetype<Record3985>(0)):f64{let shared_nx_975:f64=(f64(((f64(shared_x_971) - f64(shared_cx_959)))) / f64(shared_rx_961));let shared_ny_977:f64=(f64(((f64(shared_y_972) - f64(shared_cy_960)))) / f64(shared_ry_962));
if(((f64((f64(shared_nx_975) * f64(shared_nx_975))) + f64((f64(shared_ny_977) * f64(shared_ny_977)))) > f64(1.0)))return 0.0;
(shared_o_973.v_a = shared_a_964);
return shared_c_963;
return NaN;}
function shared_fn1000(shared_x_1001:f64=NaN,shared_y_1002:f64=NaN,shared_o_1003:Record3985=changetype<Record3985>(0)):f64{let shared_nx_1005:f64=(f64(((f64(shared_x_1001) - f64(shared_cx_989)))) / f64(shared_rx_991));let shared_ny_1007:f64=(f64(((f64(shared_y_1002) - f64(shared_cy_990)))) / f64(shared_ry_992));
if(((f64((f64(shared_nx_1005) * f64(shared_nx_1005))) + f64((f64(shared_ny_1007) * f64(shared_ny_1007)))) > f64(1.0)))return 0.0;
(shared_o_1003.v_a = shared_a_994);
return shared_c_993(shared_nx_1005,shared_ny_1007);
return NaN;}
function shared_fn1092(shared_px_1093:f64=NaN,shared_py_1094:f64=NaN,shared_o_1095:Record3985=changetype<Record3985>(0)):f64{let shared_d_1097:f64=(f64(hypot((f64(shared_px_1093) - f64(shared_x_1084)),(f64(shared_py_1094) - f64(shared_y_1086)))) / f64(shared_rr_1082));
(shared_o_1095.v_a = shared_a_1062);
return ((shared_d_1097 > f64(1.0))?0.0:shared_c_1061);
return NaN;}
function shared_fn1140(shared_px_1141:f64=NaN,shared_py_1142:f64=NaN,shared_o_1143:Record3985=changetype<Record3985>(0)):f64{let shared_d_1145:f64=(f64(hypot((f64(shared_px_1141) - f64(shared_x_1132)),(f64(shared_py_1142) - f64(shared_y_1134)))) / f64(shared_rr_1130));
(shared_o_1143.v_a = shared_a_1110);
return ((shared_d_1145 > f64(1.0))?0.0:shared_c_1109);
return NaN;}
function shared_fn1188(shared_px_1189:f64=NaN,shared_py_1190:f64=NaN,shared_o_1191:Record3985=changetype<Record3985>(0)):f64{let shared_d_1193:f64=(f64(hypot((f64(shared_px_1189) - f64(shared_x_1180)),(f64(shared_py_1190) - f64(shared_y_1182)))) / f64(shared_rr_1178));
(shared_o_1191.v_a = shared_a_1158);
return ((shared_d_1193 > f64(1.0))?0.0:shared_c_1157(shared_u_1176,shared_d_1193));
return NaN;}
function shared_fn1236(shared_px_1237:f64=NaN,shared_py_1238:f64=NaN,shared_o_1239:Record3985=changetype<Record3985>(0)):f64{let shared_d_1241:f64=(f64(hypot((f64(shared_px_1237) - f64(shared_x_1228)),(f64(shared_py_1238) - f64(shared_y_1230)))) / f64(shared_rr_1226));
(shared_o_1239.v_a = shared_a_1206);
return ((shared_d_1241 > f64(1.0))?0.0:shared_c_1205(shared_u_1224,shared_d_1241));
return NaN;}
function shared_fn1273(shared_x_1274:f64=NaN,shared_y_1275:f64=NaN,shared_o_1276:Record3985=changetype<Record3985>(0)):f64{let shared_inside_1278:bool=false;
{let shared_i_1280:f64=0.0;let shared_j_1282:f64=(f64(shared_n_1267) - f64(1.0));for(;(shared_i_1280 < f64(shared_n_1267));(shared_j_1282 = shared_i_1280++)){const $bind9672:Array<f64>|null=$get9671(shared_pts_1250,shared_i_1280);let shared_xi_1285:f64=$bind9672![0];let shared_yi_1287:f64=$bind9672![1];const $bind9674:Array<f64>|null=$get9673(shared_pts_1250,shared_j_1282);let shared_xj_1290:f64=$bind9674![0];let shared_yj_1292:f64=$bind9674![1];
if(($logical9675=((shared_yi_1287 > f64(shared_y_1275)) != (shared_yj_1292 > f64(shared_y_1275))),$logical9675?(shared_x_1274 < f64((f64((f64(((f64(((f64(shared_xj_1290) - f64(shared_xi_1285)))) * f64(((f64(shared_y_1275) - f64(shared_yi_1287))))))) / f64(((f64(shared_yj_1292) - f64(shared_yi_1287)))))) + f64(shared_xi_1285)))):false))(shared_inside_1278 = !(shared_inside_1278));}}
(shared_o_1276.v_a = shared_a_1252);
return (shared_inside_1278?(shared_c_1251):0.0);
return NaN;}
function shared_fn1324(shared_x_1325:f64=NaN,shared_y_1326:f64=NaN,shared_o_1327:Record3985=changetype<Record3985>(0)):f64{let shared_inside_1329:bool=false;
{let shared_i_1331:f64=0.0;let shared_j_1333:f64=(f64(shared_n_1318) - f64(1.0));for(;(shared_i_1331 < f64(shared_n_1318));(shared_j_1333 = shared_i_1331++)){const $bind9677:Array<f64>|null=$get9676(shared_pts_1301,shared_i_1331);let shared_xi_1336:f64=$bind9677![0];let shared_yi_1338:f64=$bind9677![1];const $bind9679:Array<f64>|null=$get9678(shared_pts_1301,shared_j_1333);let shared_xj_1341:f64=$bind9679![0];let shared_yj_1343:f64=$bind9679![1];
if(($logical9680=((shared_yi_1338 > f64(shared_y_1326)) != (shared_yj_1343 > f64(shared_y_1326))),$logical9680?(shared_x_1325 < f64((f64((f64(((f64(((f64(shared_xj_1341) - f64(shared_xi_1336)))) * f64(((f64(shared_y_1326) - f64(shared_yi_1338))))))) / f64(((f64(shared_yj_1343) - f64(shared_yi_1338)))))) + f64(shared_xi_1336)))):false))(shared_inside_1329 = !(shared_inside_1329));}}
(shared_o_1327.v_a = shared_a_1303);
return (shared_inside_1329?(shared_c_1302(shared_x_1325,shared_y_1326)):0.0);
return NaN;}
function shared_fn1381(shared_ch_1382:string=""):f64{return (isNaN($get9682(shared_pal_1355,shared_ch_1382))?0.0:hex($get9683(shared_pal_1355,shared_ch_1382)));
return NaN;}
function shared_fn1401(shared_x_1402:f64=NaN,shared_y_1403:f64=NaN,$arg2:Record3985=changetype<Record3985>(0)):f64{let shared_dx_1405:f64=(f64(shared_x_1402) - f64(shared_X_1356));let shared_dy_1407:f64=(f64(shared_y_1403) - f64(shared_Y_1357));let shared_u_1409:f64=(f64(((f64((f64(shared_dx_1405) * f64(shared_cs_1392))) + f64((f64(shared_dy_1407) * f64(shared_sn_1394)))))) / f64(shared_sx_1363));let shared_v_1411:f64=(f64(((f64((f64(-(shared_dx_1405)) * f64(shared_sn_1394))) + f64((f64(shared_dy_1407) * f64(shared_cs_1392)))))) / f64(shared_sy_1365));
let shared_q_1413:f64=Math.floor((f64(shared_ax_1359) + f64(shared_u_1409)));let shared_r_1415:f64=Math.floor((f64(shared_ay_1361) + f64(shared_v_1411)));
if(($logical9686=($logical9685=($logical9684=(shared_q_1413 < f64(0.0)),$logical9684?true:(shared_r_1415 < f64(0.0))),$logical9685?true:(shared_q_1413 >= f64(shared_W_1373))),$logical9686?true:(shared_r_1415 >= f64(shared_H_1371))))return 0.0;
if(shared_flip_1369)(shared_q_1413 = (f64((f64(shared_W_1373) - f64(1.0))) - f64(shared_q_1413)));
let shared_ch_1417:string=$get9687(shared_rows_1354,shared_r_1415)[i32(shared_q_1413)];
return (($logical9688=(shared_ch_1417 == "."),$logical9688?true:(shared_ch_1417 == " "))?0.0:shared_col_1377(shared_ch_1417));
return NaN;}
function shared_bubble_836(shared_p_1578:Writer=changetype<Writer>(0),shared_cx_1579:f64=NaN,shared_cy_1580:f64=NaN,shared_r_1581:f64=NaN,shared_cols_1582:Array<f64>=changetype<Array<f64>>(0),shared_a_1583:f64=1.0,shared_wob_1584:f64=0.0):void{const $bind9689:Array<f64>=shared_cols_1582;let shared_HI_1587:f64=$bind9689[0];let shared_LIT_1589:f64=$bind9689[1];let shared_RIM_1591:f64=$bind9689[2];let shared_SHADE_1593:f64=$bind9689[3];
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
function scene_squeeze_1619(scene_u_1650:f64=NaN):f64{if((scene_u_1650 < f64(0.16)))return ease_outCubic((f64(scene_u_1650) / f64(0.16)));
if((scene_u_1650 < f64(0.22)))return 1.0;
if((scene_u_1650 < f64(0.72)))return lerp(1.0,-(0.14),ease_inOutSine((f64(((f64(scene_u_1650) - f64(0.22)))) / f64(0.5))));
return lerp(-(0.14),0.0,ease_inOutSine((f64(((f64(scene_u_1650) - f64(0.72)))) / f64(0.28))));
return NaN;}
function scene_lift_1621(scene_u_1655:f64=NaN):f64{return ((scene_u_1655 < f64(0.42))?(f64(-(6.0)) * f64(ease_outCubic(numbers_seg_397(scene_u_1655,0.04,0.42)))):(f64(-(6.0)) + f64((f64(6.0) * f64(ease_inOutSine((f64(((f64(scene_u_1655) - f64(0.42)))) / f64(0.58))))))));
return NaN;}
function scene_bell_1623(scene_t_1660:f64=NaN):Record6799{(scene_t_1660 = wrap(scene_t_1660,scene_D_1637));
let scene_u_1662:f64=(f64(((f64(scene_t_1660) % f64(scene_BEAT_1639)))) / f64(scene_BEAT_1639));let scene_c_1664:f64=scene_squeeze_1619(scene_u_1662);
return $object9690((f64(2.0) * f64(sin((f64(((f64(scene_t_1660) / f64(scene_D_1637)))) * f64(TAU))))),scene_lift_1621(scene_u_1662),scene_c_1664,(f64(scene_W0_1643) * f64(((f64(1.0) - f64((f64(0.3) * f64(scene_c_1664))))))),(f64(scene_H0_1645) * f64(((f64(1.0) + f64((f64(0.24) * f64(scene_c_1664))))))));
return changetype<Record6799>(0);}
function scene_halfW_1625(scene_h_1670:f64=NaN,scene_B_1671:Record6799=changetype<Record6799>(0)):f64{if((scene_h_1670 > f64(scene_B_1671.v_H)))return -(1.0);
let scene_hw_1673:f64=(f64(((f64(scene_B_1671.v_W) / f64(2.0)))) * f64(Math.sqrt(Math.max(0.0,(f64(1.0) - f64(pow(((f64(Math.max(0.0,scene_h_1670)) / f64(scene_B_1671.v_H))),2.0)))))));
if((scene_h_1670 < f64((f64(scene_B_1671.v_H) * f64(0.3)))))(scene_hw_1673 -= (f64((f64(scene_B_1671.v_c) * f64(2.4))) * f64(((f64(1.0) - f64((f64(scene_h_1670) / f64(((f64(scene_B_1671.v_H) * f64(0.3)))))))))));
return scene_hw_1673;
return NaN;}
function scene_fn1680(scene_dx_1681:f64=NaN,scene_B_1682:Record6799=changetype<Record6799>(0)):f64{return (f64(1.1) * f64(Math.max(0.0,sin((f64((f64((f64(((f64(scene_dx_1681) / f64(((f64(scene_B_1682.v_W) / f64(2.0))))))) * f64(Math.PI))) * f64(4.0))) + f64((f64(Math.PI) / f64(2.0))))))));
return NaN;}
function scene_drawBell_1627(scene_p_1690:Writer=changetype<Writer>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),scene_G_1692:Array<f64>=changetype<Array<f64>>(0),$arg3:Record6799=changetype<Record6799>(0),scene_t_1694:f64=NaN):void{scene_C_1691=$arg1;scene_B_1693=$arg3;scene_g_1696=scene_GRID_1641.clear();scene_bx_1698=round(scene_B_1693.v_x);scene_by_1700=round(scene_B_1693.v_y);
scene_inside_1702=scene_fn1707;
scene_g_1696.shade(-(20.0),-(26.0),20.0,3.0,scene_fn1721);
scene_g_1696.depths(4.0);
scene_iw_1730=(f64(scene_B_1693.v_W) * f64(0.36));scene_ih_1732=(f64(scene_B_1693.v_H) * f64(0.66));scene_lx_1734=(f64(scene_B_1693.v_x) - f64((f64(scene_B_1693.v_W) * f64(0.22))));scene_ly_1736=(f64(scene_B_1693.v_y) - f64((f64(scene_B_1693.v_H) * f64(0.78))));
scene_g_1696.recolor(scene_fn1744);
{const $items9691=[-(0.62),0.62];for(let $i9692:i32=0;$i9692<$items9691.length;$i9692++){let scene_s_1775:f64=$items9691[$i9692];{{let scene_h_1777:f64=2.0;for(;(scene_h_1777 < f64((f64(scene_B_1693.v_H) - f64(2.0))));scene_h_1777++){let scene_hw_1779:f64=scene_halfW_1625(scene_h_1777,scene_B_1693);let scene_x_1781:f64=(f64(scene_B_1693.v_x) + f64((f64((f64(scene_s_1775) * f64(scene_hw_1779))) * f64(0.9))));let scene_y_1783:f64=(f64(scene_B_1693.v_y) - f64(scene_h_1777));
if((scene_g_1696.depth((f64(scene_x_1781) - f64(scene_bx_1698)),(f64(scene_y_1783) - f64(scene_by_1700))) >= f64(3.0)))scene_g_1696.set((f64(scene_x_1781) - f64(scene_bx_1698)),(f64(scene_y_1783) - f64(scene_by_1700)),$get9693(scene_C_1691,4.0),0.5);}}}}}
let scene_pulse_1785:f64=(f64(0.5) + f64((f64(0.5) * f64(scene_B_1693.v_c))));let scene_cy_1787:f64=(f64(scene_B_1693.v_y) - f64((f64(scene_B_1693.v_H) * f64(0.42))));let scene_rx_1789:f64=(f64(scene_B_1693.v_W) * f64(0.2));let scene_ry_1791:f64=(f64(scene_B_1693.v_H) * f64(0.2));
{let scene_y_1793:f64=Math.floor((f64(scene_cy_1787) - f64(scene_ry_1791)));for(;(scene_y_1793 <= f64((f64(scene_cy_1787) + f64(scene_ry_1791))));scene_y_1793++){let scene_x_1795:f64=Math.floor((f64(scene_B_1693.v_x) - f64(scene_rx_1789)));for(;(scene_x_1795 <= f64((f64(scene_B_1693.v_x) + f64(scene_rx_1789))));scene_x_1795++){let scene_d_1797:f64=(f64(pow(((f64(((f64((f64(scene_x_1795) + f64(0.5))) - f64(scene_B_1693.v_x)))) / f64(scene_rx_1789))),2.0)) + f64(pow(((f64(((f64((f64(scene_y_1793) + f64(0.5))) - f64(scene_cy_1787)))) / f64(scene_ry_1791))),2.0)));
if(($logical9694=(scene_d_1797 > f64(1.0)),$logical9694?true:(scene_g_1696.depth((f64(scene_x_1795) - f64(scene_bx_1698)),(f64(scene_y_1793) - f64(scene_by_1700))) < f64(2.0))))continue;
scene_g_1696.set((f64(scene_x_1795) - f64(scene_bx_1698)),(f64(scene_y_1793) - f64(scene_by_1700)),((scene_d_1797 < f64(0.3))?$get9695(scene_C_1691,6.0):((scene_d_1797 < f64(0.65))?$get9696(scene_C_1691,5.0):$get9697(scene_C_1691,4.0))),((scene_d_1797 < f64(0.3))?0.9:0.6));}}}
scene_g_1696.outline_F(scene_fn1804,0.9);
scene_g_1696.draw(scene_p_1690,1.0,scene_bx_1698,scene_by_1700);
scene_p_1690.glow(scene_B_1693.v_x,(f64(scene_B_1693.v_y) - f64((f64(scene_B_1693.v_H) * f64(0.45)))),(f64(30.0) + f64((f64(6.0) * f64(scene_B_1693.v_c)))),$get9698(scene_C_1691,4.0),(f64(0.22) + f64((f64(0.12) * f64(scene_pulse_1785)))));
scene_p_1690.glow(scene_B_1693.v_x,(f64(scene_B_1693.v_y) - f64((f64(scene_B_1693.v_H) * f64(0.45)))),11.0,$get9699(scene_C_1691,6.0),(f64(0.14) + f64((f64(0.16) * f64(scene_pulse_1785)))));
{const $items9700=[-(1.0),1.0];for(let $i9701:i32=0;$i9701<$items9700.length;$i9701++){let scene_s_1810:f64=$items9700[$i9701];{const $items9702=[0.14,0.42,0.78];for(let $i9703:i32=0;$i9703<$items9702.length;$i9703++){let scene_q_1812:f64=$items9702[$i9703];{let scene_x_1814:f64=(f64(scene_B_1693.v_x) + f64((f64((f64(scene_s_1810) * f64(scene_halfW_1625(0.5,scene_B_1693)))) * f64(scene_q_1812))));let scene_y_1816:f64=(f64(scene_B_1693.v_y) + f64(1.0));let scene_tw_1818:f64=(f64(0.6) + f64((f64(0.4) * f64(sin((f64((f64((f64((f64(((f64(scene_t_1694) / f64(scene_D_1637)))) * f64(TAU))) * f64(3.0))) + f64((f64(scene_q_1812) * f64(9.0))))) + f64(scene_s_1810)))))));
scene_p_1690.px(scene_x_1814,scene_y_1816,((scene_tw_1818 > f64(0.85))?$get9704(scene_G_1692,3.0):$get9705(scene_G_1692,2.0)));
scene_p_1690.glow(scene_x_1814,scene_y_1816,4.0,$get9706(scene_G_1692,2.0),(f64(0.4) * f64(scene_tw_1818)));}}}}}}
function scene_fn1707(scene_x_1708:f64=NaN,scene_y_1709:f64=NaN):bool{let scene_dx_1711:f64=(f64(scene_x_1708) - f64(scene_B_1693.v_x));let scene_h_1713:f64=(f64(scene_B_1693.v_y) - f64(scene_y_1709));
if((scene_h_1713 < f64(-(scene_scallop_1675(scene_dx_1711,scene_B_1693)))))return false;
let scene_hw_1715:f64=scene_halfW_1625(Math.max(0.0,scene_h_1713),scene_B_1693);
return ($logical9707=(scene_hw_1715 >= f64(0.0)),$logical9707?(Math.abs(scene_dx_1711) <= f64(scene_hw_1715)):false);
return false;}
function scene_fn1721(scene_x_1722:f64=NaN,scene_y_1723:f64=NaN,scene_o_1724:Record3985=changetype<Record3985>(0)):f64{let scene_X_1726:f64=(f64(scene_x_1722) + f64(scene_bx_1698));let scene_Y_1728:f64=(f64(scene_y_1723) + f64(scene_by_1700));
if(!(scene_inside_1702(scene_X_1726,scene_Y_1728)))return 0.0;
(scene_o_1724.v_t = 1.0);
return $get9708(scene_C_1691,3.0);
return NaN;}
function scene_fn1744(scene_x_1745:f64=NaN,scene_y_1746:f64=NaN,scene_c_1747:f64=NaN,scene_a_1748:f64=NaN,scene_tag_1749:f64=NaN):f64{if((scene_tag_1749 != 1.0))return scene_c_1747;
let scene_X_1751:f64=(f64((f64(scene_x_1745) + f64(scene_bx_1698))) + f64(0.5));let scene_Y_1753:f64=(f64((f64(scene_y_1746) + f64(scene_by_1700))) + f64(0.5));let scene_d_1755:f64=scene_g_1696.depth(scene_x_1745,scene_y_1746);let scene_dx_1757:f64=(f64(scene_X_1751) - f64(scene_B_1693.v_x));let scene_h_1759:f64=(f64(scene_B_1693.v_y) - f64(scene_Y_1753));let scene_v_1761:f64=(f64(scene_h_1759) / f64(scene_B_1693.v_H));
let scene_i_1763:f64=scene_g_1696.idx(scene_x_1745,scene_y_1746);
let scene_col_1765:f64=$get9709(scene_C_1691,3.0);let scene_al_1767:f64=(f64(0.26) + f64((f64(0.2) * f64(clamp(scene_v_1761)))));
let scene_ie_1769:f64=(f64(pow(((f64(scene_dx_1757) / f64(scene_iw_1730))),2.0)) + f64(pow(((f64(Math.max(0.0,scene_h_1759)) / f64(scene_ih_1732))),2.0)));
if(($logical9711=($logical9710=(scene_ie_1769 > f64(0.8)),$logical9710?(scene_ie_1769 < f64(1.12)):false),$logical9711?(scene_h_1759 > f64(0.5)):false))(((scene_col_1765 = $get9712(scene_C_1691,4.0))) , ((scene_al_1767 = 0.55)));
if((scene_h_1759 < f64(1.0)))(((scene_col_1765 = $get9713(scene_C_1691,5.0))) , ((scene_al_1767 = 0.85)));
if((scene_d_1755 == 2.0))(((scene_col_1765 = (($logical9714=(scene_v_1761 > f64(0.5)),$logical9714?(scene_dx_1757 < f64(0.0)):false)?$get9715(scene_C_1691,5.0):$get9716(scene_C_1691,4.0)))) , ((scene_al_1767 = 0.75)));
if((scene_d_1755 == 1.0))(((scene_col_1765 = (($logical9717=(scene_dx_1757 < f64(0.0)),$logical9717?(scene_v_1761 > f64(0.25)):false)?$get9718(scene_C_1691,6.0):$get9719(scene_C_1691,5.0)))) , ((scene_al_1767 = 0.92)));
let scene_gx_1771:f64=(f64(scene_X_1751) - f64(scene_lx_1734));let scene_gy_1773:f64=(f64(scene_Y_1753) - f64(scene_ly_1736));
if(($logical9722=($logical9721=($logical9720=(scene_d_1755 == 2.0),$logical9720?(scene_dx_1757 < f64(-(1.0))):false),$logical9721?(scene_v_1761 > f64(0.45)):false),$logical9722?((f64((f64(scene_gx_1771) * f64(scene_gx_1771))) + f64((f64(scene_gy_1773) * f64(scene_gy_1773)))) < f64(26.0)):false))(((scene_col_1765 = $get9723(scene_C_1691,7.0))) , ((scene_al_1767 = 1.0)));
$store9724(scene_g_1696.v_a,scene_i_1763,scene_al_1767);
return scene_col_1765;
return NaN;}
function scene_fn1804(scene_x_1805:f64=NaN,scene_y_1806:f64=NaN,scene_nx_1807:f64=NaN,scene_ny_1808:f64=NaN):f64{return (((scene_ny_1808 > f64(0.0))?0.0:$get9725(scene_C_1691,1.0)));
return NaN;}
function scene_strand_1629(scene_t_1830:f64=NaN,scene_off_1831:((a0:Record6799)=>Array<f64>)=changetype<((a0:Record6799)=>Array<f64>)>(0),scene_len_1832:f64=NaN,scene_step_1833:f64=NaN,scene_lag_1834:f64=NaN,scene_sway_1835:f64=NaN,scene_ph_1836:f64=NaN,scene_pull_1837:f64=NaN):Array<Array<f64>|null>{let scene_pts_1839:Array<Array<f64>|null>=[];let scene_B1_1841:Record6799=scene_bell_1623(scene_t_1830);let scene_o1_1843:Array<f64>=scene_off_1831(scene_B1_1841);
{let scene_s_1845:f64=0.0;for(;(scene_s_1845 <= f64(scene_len_1832));(scene_s_1845 += scene_step_1833)){let scene_B_1847:Record6799=scene_bell_1623((f64(scene_t_1830) - f64((f64(scene_s_1845) * f64(scene_lag_1834)))));let scene_relax_1849:f64=(f64(1.0) - f64(clamp(scene_B_1847.v_c)));let scene_ox_1851:f64=lerp($get9726(scene_o1_1843,0.0),$get9727(scene_off_1831(scene_B_1847),0.0),0.4);
let scene_w_1853:f64=(f64((f64(((f64(0.3) + f64((f64(scene_s_1845) * f64(scene_sway_1835)))))) * f64(((f64(0.55) + f64((f64(0.65) * f64(scene_relax_1849)))))))) * f64(sin((f64((f64((f64((f64(((f64(scene_t_1830) / f64(scene_D_1637)))) * f64(TAU))) * f64(2.0))) - f64((f64(scene_s_1845) * f64(0.11))))) + f64(scene_ph_1836)))));
scene_pts_1839.push([(f64((f64((f64(scene_B_1847.v_x) + f64(scene_ox_1851))) + f64(scene_w_1853))) + f64((f64((f64(scene_ox_1851) * f64(scene_s_1845))) * f64(((f64((f64(0.009) * f64(scene_relax_1849))) - f64((f64((f64(0.005) * f64(scene_pull_1837))) * f64(scene_B_1847.v_c))))))))),(f64((f64(scene_B_1847.v_y) + f64($get9728(scene_o1_1843,1.0)))) + f64((f64(scene_s_1845) * f64(((f64(0.88) + f64((f64(0.05) * f64(scene_B_1847.v_c)))))))))]);}}
return scene_pts_1839;
return changetype<Array<Array<f64>|null>>(0);}
function scene_drawTentacle_1631(scene_p_1863:Writer=changetype<Writer>(0),scene_C_1864:Array<f64>=changetype<Array<f64>>(0),scene_G_1865:Array<f64>=changetype<Array<f64>>(0),scene_pts_1866:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),scene_back_1867:bool=false,scene_t_1868:f64=NaN,scene_i_1869:f64=NaN):void{let scene_n_1871:f64=scene_pts_1866.length;
{let scene_k_1873:f64=1.0;for(;(scene_k_1873 < f64(scene_n_1871));scene_k_1873++){let scene_u_1875:f64=(f64(scene_k_1873) / f64(((f64(scene_n_1871) - f64(1.0)))));const $bind9731:Array<f64>|null=$get9730(scene_pts_1866,(f64(scene_k_1873) - f64(1.0)));let scene_x0_1878:f64=$bind9731![0];let scene_y0_1880:f64=$bind9731![1];const $bind9733:Array<f64>|null=$get9732(scene_pts_1866,scene_k_1873);let scene_x1_1883:f64=$bind9733![0];let scene_y1_1885:f64=$bind9733![1];
let scene_c_1887:f64=(scene_back_1867?(((scene_u_1875 < f64(0.3))?$get9734(scene_C_1864,3.0):((scene_u_1875 < f64(0.7))?$get9735(scene_C_1864,2.0):$get9736(scene_C_1864,1.0)))):((scene_u_1875 < f64(0.2))?$get9737(scene_C_1864,5.0):((scene_u_1875 < f64(0.45))?$get9738(scene_C_1864,4.0):((scene_u_1875 < f64(0.78))?$get9739(scene_C_1864,3.0):$get9740(scene_C_1864,2.0)))));
scene_p_1863.line(scene_x0_1878,scene_y0_1880,scene_x1_1883,scene_y1_1885,scene_c_1887);}}
if(scene_back_1867)return;
{let scene_k_1889:f64=3.0;for(;(scene_k_1889 < f64(scene_n_1871));(scene_k_1889 += 4.0)){let scene_tw_1891:f64=sin((f64((f64((f64((f64(((f64(scene_t_1868) / f64(scene_D_1637)))) * f64(TAU))) * f64(2.0))) - f64((f64(scene_k_1889) * f64(0.5))))) + f64((f64(scene_i_1869) * f64(1.7)))));
if((scene_tw_1891 < f64(0.3)))continue;
const $bind9742:Array<f64>|null=$get9741(scene_pts_1866,scene_k_1889);let scene_x_1894:f64=$bind9742![0];let scene_y_1896:f64=$bind9742![1];
scene_p_1863.px(scene_x_1894,scene_y_1896,((scene_tw_1891 > f64(0.8))?$get9743(scene_G_1865,3.0):$get9744(scene_G_1865,2.0)));
scene_p_1863.glow(scene_x_1894,scene_y_1896,3.5,$get9745(scene_G_1865,2.0),(f64(0.35) * f64(scene_tw_1891)));}}}
function scene_drawArms_1633(scene_p_1906:Writer=changetype<Writer>(0),scene_C_1907:Array<f64>=changetype<Array<f64>>(0),scene_list_1908:Array<Record7988>=changetype<Array<Record7988>>(0),scene_back_1909:bool=false):void{let scene_g_1911:shared_Class849=scene_ARMS_1898.clear();let scene_a_1913:f64=(scene_back_1909?0.6:0.88);
{const $items9746=scene_list_1908;for(let $i9747:i32=0;$i9747<$items9746.length;$i9747++){let scene_arm_1915:Record7988=$items9746[$i9747];{if((scene_arm_1915.v_back != scene_back_1909))continue;
let scene_pts_1917:Array<Array<f64>|null>=scene_arm_1915.v_pts;let scene_n_1919:f64=scene_pts_1917.length;
let scene_lastRow_1921:f64=-(1000000000.0);
{let scene_k_1923:f64=1.0;for(;(scene_k_1923 < f64(scene_n_1919));scene_k_1923++){const $bind9749:Array<f64>|null=$get9748(scene_pts_1917,(f64(scene_k_1923) - f64(1.0)));let scene_x0_1926:f64=$bind9749![0];let scene_y0_1928:f64=$bind9749![1];const $bind9751:Array<f64>|null=$get9750(scene_pts_1917,scene_k_1923);let scene_x1_1931:f64=$bind9751![0];let scene_y1_1933:f64=$bind9751![1];let scene_m_1935:f64=Math.max(1.0,Math.ceil((f64(Math.abs((f64(scene_y1_1933) - f64(scene_y0_1928)))) * f64(2.0))));
{let scene_j_1937:f64=0.0;for(;(scene_j_1937 < f64(scene_m_1935));scene_j_1937++){let scene_q_1939:f64=(f64(scene_j_1937) / f64(scene_m_1935));let scene_x_1941:f64=lerp(scene_x0_1926,scene_x1_1931,scene_q_1939);let scene_y_1943:f64=lerp(scene_y0_1928,scene_y1_1933,scene_q_1939);let scene_u_1945:f64=(f64(((f64((f64(scene_k_1923) - f64(1.0))) + f64(scene_q_1939)))) / f64(((f64(scene_n_1919) - f64(1.0)))));let scene_wd_1947:f64=lerp(2.2,0.6,scene_u_1945);
{let scene_i_1949:f64=-(Math.ceil(scene_wd_1947));for(;(scene_i_1949 <= f64(Math.ceil(scene_wd_1947)));scene_i_1949++){if((Math.abs(scene_i_1949) > f64((f64(scene_wd_1947) + f64(0.2)))))continue;
scene_g_1911.set((f64(scene_x_1941) + f64(scene_i_1949)),scene_y_1943,((scene_i_1949 < f64(0.0))?$get9752(scene_C_1907,(scene_back_1909?4.0:6.0)):((scene_i_1949 > f64(0.0))?$get9753(scene_C_1907,(scene_back_1909?2.0:4.0)):$get9754(scene_C_1907,(scene_back_1909?3.0:5.0)))),scene_a_1913);}}
let scene_row_1951:f64=Math.floor(scene_y_1943);
if(($logical9756=($logical9755=(scene_row_1951 != scene_lastRow_1921),$logical9755?((f64(scene_row_1951) % f64(3.0)) == 0.0):false),$logical9756?(scene_u_1945 < f64(0.85)):false))scene_g_1911.set((f64(scene_x_1941) + f64(((truth((f64(((f64(scene_row_1951) / f64(3.0)))) % f64(2.0)))?(f64(-(scene_wd_1947)) - f64(1.2)):(f64(scene_wd_1947) + f64(1.2)))))),scene_y_1943,$get9757(scene_C_1907,(scene_back_1909?4.0:6.0)),scene_a_1913);
(scene_lastRow_1921 = scene_row_1951);}}}}}}}
scene_g_1911.draw(scene_p_1906);}
function scene_draw_1635($arg0:Writer=changetype<Writer>(0),scene_time_1958:f64=NaN,scene_o_1959:Record2095=changetype<Record2095>(0)):void{scene_p_1957=$arg0;let scene_t_1961:f64=shared_shift_838(scene_time_1958,scene_D_1637,scene_o_1959.v_seed);scene_C_1963=fit(scene_o_1959.v_palette,8.0);scene_G_1965=fit(scene_o_1959.v_glow,4.0);let scene_B_1967:Record6799=scene_bell_1623(scene_t_1961);
$cycle9758(scene_t_1961,scene_D_1637,16.0,(f64((f64(scene_o_1959.v_seed) * f64(5.0))) + f64(1.0)),scene_D_1637,scene_fn1973);
let scene_tents_1986:Array<Record8396>=[];let scene_arms_1988:Array<Record7988>=[];
{let scene_i_1990:f64=0.0;for(;(scene_i_1990 < f64(9.0));scene_i_1990++){let scene_r_1992:Rng=rng(scene_o_1959.v_seed,scene_i_1990,4.0);scene_q_1994=(f64((f64(-(0.88)) + f64((f64(((f64(1.76) * f64(scene_i_1990)))) / f64(8.0))))) + f64(scene_r_1992.range(-(0.05),0.05)));let scene_back_1996:bool=((f64(scene_i_1990) % f64(2.0)) == 1.0);
scene_tents_1986.push($object9759(scene_back_1996,scene_i_1990,scene_strand_1629(scene_t_1961,scene_fn2000,scene_r_1992.range(36.0,50.0),1.5,0.022,0.065,scene_r_1992.range(0.0,TAU),1.0)));}}
{let scene_i_2003:f64=0.0;for(;(scene_i_2003 < f64(4.0));scene_i_2003++){let scene_r_2005:Rng=rng(scene_o_1959.v_seed,scene_i_2003,9.0);scene_q_2007=$get9761([-(0.32),-(0.1),0.12,0.3],scene_i_2003);let scene_back_2009:bool=($logical9762=(scene_i_2003 == 1.0),$logical9762?true:(scene_i_2003 == 2.0));
scene_arms_1988.push($object9763(scene_back_2009,scene_strand_1629(scene_t_1961,scene_fn2013,scene_r_2005.range(20.0,27.0),1.0,0.03,0.06,(f64(scene_r_2005.range(0.0,TAU)) + f64(scene_i_2003)),0.4)));}}
{let scene_b_2016:f64=0.0;for(;(scene_b_2016 < f64(2.0));scene_b_2016++){let scene_age_2018:f64=wrap((f64((f64(scene_t_1961) - f64((f64(scene_b_2016) * f64(scene_BEAT_1639))))) - f64(0.05)),scene_D_1637);
if((scene_age_2018 > f64(0.9)))continue;
let scene_B0_2020:Record6799=scene_bell_1623((f64((f64(scene_b_2016) * f64(scene_BEAT_1639))) + f64(0.05)));let scene_e_2022:f64=ease_outCubic((f64(scene_age_2018) / f64(0.9)));let scene_k_2024:f64=(f64(1.0) - f64((f64(scene_age_2018) / f64(0.9))));
let scene_cx_2026:f64=scene_B0_2020.v_x;let scene_cy_2028:f64=(f64((f64(scene_B0_2020.v_y) + f64(3.0))) + f64((f64(14.0) * f64(scene_e_2022))));let scene_rx_2030:f64=(f64((f64(scene_B0_2020.v_W) * f64(0.32))) + f64((f64(9.0) * f64(scene_e_2022))));let scene_ry_2032:f64=(f64(1.5) + f64((f64(2.5) * f64(scene_e_2022))));
{let scene_j_2034:f64=0.0;for(;(scene_j_2034 < f64(8.0));scene_j_2034++){let scene_a_2036:f64=(f64((f64(((f64(scene_j_2034) / f64(8.0)))) * f64(TAU))) + f64((f64(scene_e_2022) * f64(0.8))));
scene_p_1957.glow((f64(scene_cx_2026) + f64((f64(cos(scene_a_2036)) * f64(scene_rx_2030)))),(f64(scene_cy_2028) + f64((f64(sin(scene_a_2036)) * f64(scene_ry_2032)))),(f64(5.0) + f64((f64(3.0) * f64(scene_e_2022)))),$get9765(scene_C_1963,5.0),(f64(0.14) * f64(scene_k_2024)));}}
{let scene_j_2038:f64=0.0;for(;(scene_j_2038 < f64(7.0));scene_j_2038++){let scene_a_2040:f64=(f64((f64((f64(((f64(scene_j_2038) / f64(7.0)))) * f64(TAU))) + f64((f64(scene_e_2022) * f64(2.4))))) + f64(scene_b_2016));let scene_x_2042:f64=(f64(scene_cx_2026) + f64((f64((f64(cos(scene_a_2040)) * f64(scene_rx_2030))) * f64(1.05))));let scene_y_2044:f64=(f64((f64(scene_cy_2028) + f64((f64((f64(sin(scene_a_2040)) * f64(scene_ry_2032))) * f64(1.4))))) - f64((f64(cos((f64(scene_a_2040) * f64(2.0)))) * f64(0.6))));
if(truth(($logical9766=(scene_k_2024 < f64(0.15)),$logical9766?(f64(scene_j_2038) % f64(2.0)):0.0)))continue;
scene_p_1957.dot(scene_x_2042,scene_y_2044,((sin(scene_a_2040) > f64(0.0))?$get9767(scene_G_1965,3.0):$get9768(scene_G_1965,2.0)),Math.min(1.0,(f64(scene_k_2024) * f64(2.5))));
scene_p_1957.glow(scene_x_2042,scene_y_2044,3.0,$get9769(scene_G_1965,2.0),(f64(0.3) * f64(scene_k_2024)));}}
{let scene_i_2046:f64=0.0;for(;(scene_i_2046 < f64(4.0));scene_i_2046++){let scene_r_2048:Rng=rng(scene_o_1959.v_seed,scene_b_2016,scene_i_2046,13.0);let scene_L_2050:f64=scene_r_2048.range(1.4,2.2);let scene_ag_2052:f64=wrap((f64((f64((f64(scene_t_1961) - f64((f64(scene_b_2016) * f64(scene_BEAT_1639))))) - f64(0.08))) - f64((f64(scene_i_2046) * f64(0.04)))),scene_D_1637);
if((scene_ag_2052 > f64(scene_L_2050)))continue;
let scene_rad_2054:f64=scene_r_2048.range(0.6,1.5);let scene_sx_2056:f64=scene_r_2048.sign();let scene_x_2058:f64=(f64(scene_B0_2020.v_x) + f64((f64(scene_sx_2056) * f64(((f64((f64((f64(scene_B0_2020.v_W) * f64(0.4))) + f64(scene_r_2048.range(0.0,4.0)))) + f64((f64(scene_ag_2052) * f64(scene_r_2048.range(4.0,10.0))))))))));let scene_y_2060:f64=(f64((f64((f64(scene_B0_2020.v_y) + f64(2.0))) - f64((f64(((f64(14.0) + f64((f64(10.0) * f64(scene_rad_2054)))))) * f64(scene_ag_2052))))) + f64((f64(6.0) * f64(exp((f64(-(scene_ag_2052)) * f64(4.0)))))));
if((scene_y_2060 < f64(-(33.0))))continue;
shared_bubble_836(scene_p_1957,(f64(scene_x_2058) + f64((f64(sin((f64((f64(scene_ag_2052) * f64(5.0))) + f64(scene_i_2046)))) * f64(0.8)))),scene_y_2060,scene_rad_2054,[$get9770(scene_G_1965,3.0),$get9771(scene_G_1965,3.0),$get9772(scene_G_1965,2.0),$get9773(scene_G_1965,1.0)],Math.min(Math.min(Math.min(1.0,(f64(scene_ag_2052) * f64(6.0))),(f64(((f64(scene_L_2050) - f64(scene_ag_2052)))) * f64(3.0))),(f64(((f64(scene_y_2060) + f64(33.0)))) / f64(6.0))));}}}}
{const $items9774=scene_tents_1986;for(let $i9775:i32=0;$i9775<$items9774.length;$i9775++){let scene_a_2062:Record8396=$items9774[$i9775];if(scene_a_2062.v_back)scene_drawTentacle_1631(scene_p_1957,scene_C_1963,scene_G_1965,scene_a_2062.v_pts,true,scene_t_1961,scene_a_2062.v_i);}}
scene_drawArms_1633(scene_p_1957,scene_C_1963,scene_arms_1988,true);
scene_drawBell_1627(scene_p_1957,scene_C_1963,scene_G_1965,scene_B_1967,scene_t_1961);
scene_drawArms_1633(scene_p_1957,scene_C_1963,scene_arms_1988,false);
{const $items9776=scene_tents_1986;for(let $i9777:i32=0;$i9777<$items9776.length;$i9777++){let scene_a_2064:Record8396=$items9776[$i9777];if(!(scene_a_2064.v_back))scene_drawTentacle_1631(scene_p_1957,scene_C_1963,scene_G_1965,scene_a_2064.v_pts,false,scene_t_1961,scene_a_2064.v_i);}}
$cycle9778(scene_t_1961,scene_D_1637,7.0,(f64((f64(scene_o_1959.v_seed) * f64(5.0))) + f64(2.0)),scene_fn2068,scene_fn2075);
scene_p_1957.glow(scene_B_1967.v_x,(f64(scene_B_1967.v_y) + f64(6.0)),58.0,$get9779(scene_C_1963,3.0),0.14);}
function scene_fn1973(scene_age_1974:f64=NaN,scene_L_1975:f64=NaN,scene_r_1976:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_x_1978:f64=(f64(scene_r_1976.range(-(42.0),42.0)) + f64((f64(sin((f64((f64(scene_age_1974) * f64(0.8))) + f64((f64(scene_r_1976.next()) * f64(6.0)))))) * f64(3.0))));let scene_y_1980:f64=(f64(scene_r_1976.range(-(34.0),66.0)) + f64((f64(scene_age_1974) * f64(scene_r_1976.range(1.0,4.0)))));
let scene_tw_1982:f64=sin((f64((f64(scene_age_1974) * f64(2.2))) + f64((f64(scene_r_1976.next()) * f64(6.0)))));let scene_a_1984:f64=(f64(Math.min(Math.min(1.0,(f64(scene_age_1974) * f64(2.0))),(f64(((f64(scene_L_1975) - f64(scene_age_1974)))) * f64(2.0)))) * f64(((f64(0.35) + f64((f64(0.35) * f64(scene_tw_1982)))))));
scene_p_1957.dot(scene_x_1978,scene_y_1980,((scene_tw_1982 > f64(0.8))?$get9780(scene_G_1965,2.0):$get9781(scene_C_1963,3.0)),scene_a_1984);}
function scene_fn2000(scene_b_2001:Record6799=changetype<Record6799>(0)):Array<f64>{return [(f64(scene_q_1994) * f64(scene_halfW_1625(0.5,scene_b_2001))),0.5];
return changetype<Array<f64>>(0);}
function scene_fn2013(scene_b_2014:Record6799=changetype<Record6799>(0)):Array<f64>{return [(f64((f64(scene_q_2007) * f64(scene_b_2014.v_W))) * f64(0.5)),-(1.0)];
return changetype<Array<f64>>(0);}
function scene_fn2068(scene_r_2069:Rng=changetype<Rng>(0)):f64{return scene_r_2069.range(1.8,3.0);
return NaN;}
function scene_fn2075(scene_age_2076:f64=NaN,scene_L_2077:f64=NaN,scene_r_2078:Rng=changetype<Rng>(0),$arg3:f64=NaN):void{let scene_rad_2080:f64=(scene_r_2078.chance(0.6)?scene_r_2078.range(0.6,1.4):scene_r_2078.range(1.6,2.6));let scene_x0_2082:f64=scene_r_2078.range(-(30.0),30.0);let scene_y0_2084:f64=scene_r_2078.range(10.0,70.0);let scene_v_2086:f64=(f64(20.0) + f64((f64(13.0) * f64(scene_rad_2080))));
let scene_end_2088:f64=Math.min(scene_L_2077,(f64(((f64(scene_y0_2084) + f64(30.0)))) / f64(scene_v_2086)));
if((scene_age_2076 > f64(scene_end_2088)))return;
let scene_ph_2090:f64=(f64(scene_r_2078.next()) * f64(TAU));let scene_x_2092:f64=(f64(scene_x0_2082) + f64((f64(sin((f64((f64(scene_age_2076) * f64(((f64(4.0) + f64((f64(2.0) / f64(scene_rad_2080)))))))) + f64(scene_ph_2090)))) * f64(((f64(0.6) + f64((f64(scene_rad_2080) * f64(0.8)))))))));let scene_y_2094:f64=(f64(scene_y0_2084) - f64((f64(scene_v_2086) * f64(scene_age_2076))));
shared_bubble_836(scene_p_1957,scene_x_2092,scene_y_2094,scene_rad_2080,[$get9782(scene_G_1965,3.0),$get9783(scene_G_1965,3.0),$get9784(scene_G_1965,2.0),$get9785(scene_G_1965,1.0)],Math.min(Math.min(1.0,(f64(scene_age_2076) * f64(3.0))),(f64(((f64(scene_end_2088) - f64(scene_age_2076)))) * f64(3.0))),(f64(0.1) * f64(sin((f64((f64(scene_age_2076) * f64(9.0))) + f64(scene_ph_2090))))));}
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
let support_PF_615:Record2662=$object9786(1.0,2.0,4.0);
let support_B_617:Record2674=$object9787(0.0,1.0,2.0);
let shared_shift_838:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn844;
let scene_D_1637:f64=3.2;let scene_BEAT_1639:f64=(f64(scene_D_1637) / f64(2.0));let scene_GRID_1641:shared_Class849=new shared_Class849(-(22.0),-(28.0),44.0,36.0);let scene_W0_1643:f64=32.0;let scene_H0_1645:f64=18.0;
let scene_scallop_1675:((a0:f64,a1:Record6799)=>f64)=scene_fn1680;
let scene_ARMS_1898:shared_Class849=new shared_Class849(-(40.0),-(40.0),80.0,100.0);
function $array9624(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object9625():Record473{const r=new Record473();return r;}
function $get9627(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9628(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9630(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9634(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push9635(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object9636():Record514{const r=new Record514();return r;}
function $get9638(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9640(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object9642(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object9645(a0:f64):Record2585{const r=new Record2585();r.v_length=a0;return r;}
function $from9647(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array9649(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9650(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9651(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array9653(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9654(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9655(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9656(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9657(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9658():Record3505{const r=new Record3505();return r;}
function $array9659(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9666(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9668(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9671(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9673(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9676(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9678(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9681(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9682(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9683(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9687(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object9690(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64):Record6799{const r=new Record6799();r.v_x=a0;r.v_y=a1;r.v_c=a2;r.v_W=a3;r.v_H=a4;return r;}
function $get9693(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9695(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9696(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9697(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9698(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9699(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9704(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9705(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9706(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9708(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9709(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9712(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9713(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9715(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9716(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9718(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9719(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9723(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9724(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $get9725(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9726(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9727(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9728(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9730(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9732(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9734(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9735(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9736(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9737(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9738(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9739(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9740(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9741(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9743(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9744(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9745(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9748(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9750(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9752(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9753(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9754(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9757(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle9758(t:f64,D:f64,n:f64,S:f64,life:f64,draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life;for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $object9759(a0:bool,a1:f64,a2:Array<Array<f64>|null>):Record8396{const r=new Record8396();r.v_back=a0;r.has_v_back=true;r.v_i=a1;r.v_pts=a2;return r;}
function $get9761(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9763(a0:bool,a1:Array<Array<f64>|null>):Record7988{const r=new Record7988();r.v_back=a0;r.has_v_back=true;r.v_pts=a1;return r;}
function $get9765(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9767(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9768(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9769(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9770(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9771(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9772(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9773(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $cycle9778(t:f64,D:f64,n:f64,S:f64,life:((a0:Rng)=>f64),draw:((a0:f64,a1:f64,a2:Rng,a3:f64)=>void)):void{for(let i:i32=0;i<i32(n);i++){const g=rng(S,f64(i),911),born=g.next()*D,L=life(g);for(let age=wrap(t-born,D);age<L;age+=D)draw(age,L,rng(S,f64(i)),f64(i));}}
function $get9779(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9780(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9781(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9782(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9783(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9784(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9785(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9786(a0:f64,a1:f64,a2:f64):Record2662{const r=new Record2662();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object9787(a0:f64,a1:f64,a2:f64):Record2674{const r=new Record2674();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $store9792(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store9793(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store9794(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get9795(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9796(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9797(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get9800(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9802(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9804(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9806(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9808(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9810(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9812(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9814(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object9822():Record1348{const r=new Record1348();return r;}
function $get9824(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object9825():Record5403{const r=new Record5403();return r;}
function $get9828(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get9831(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9835(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9837(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9839(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9841(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9843(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get9845(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9846(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9850(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9852(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9854(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get9856(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9857(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9859(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get9861(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9862(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9863(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9865(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9867(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9869(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9874(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store9875(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store9876(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get9877(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9878(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9880(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9882(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9884(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9889(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store9890(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store9891(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get9892(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9893(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9894(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9895(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9897(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get9898(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9899(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9900(a0:f64,a1:f64):Record3985{const r=new Record3985();r.v_a=a0;r.v_t=a1;return r;}
function $object9902(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2719|null,a12:f64,a13:f64):Record2719|null{const r=new Record2719();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get9904(a:Array<Record2719|null>,i:f64):Record2719|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2719>(0);}
function $array9911(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9913(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9914(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9915(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9916(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9917(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9918():Record2684{const r=new Record2684();return r;}

export function drawNative(time:f64):void{const o=new Record2095();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22]))),f64(i32(u32(PARAM[23])))];o.v_glow=[f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25]))),f64(i32(u32(PARAM[26]))),f64(i32(u32(PARAM[27])))];o.v_seed=PARAM[1];scene_draw_1635(canvas,time%3.2,o);}
