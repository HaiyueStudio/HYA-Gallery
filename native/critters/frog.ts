// Native port of critters/frog; MIT/Hugo Duprez. No stored frames.
import {parameterText,stableSort,colorBits,hypot3,parseNumber,ScratchFrame,createFrame,PARAM,configure,parameters,output,dimensions,composite,canvas,field,pixels,ScalarField,PixelWriter,Writer,MaskActor,MaskBits,actorInput,luma,drawActor,PaintValue,Particle,Particles,Lights,Rng,rng,truth,noop,WHITE,TAU,OUTLINE,SMOKE_RAMP,hash,rand,noise,noise2,fbm,tileNoise,tileFbm,loopNoise,clamp,smooth,wrap,round,sin,cos,exp,pow,hypot,atan2,hex,fit,at,blend,mix,scale,rgb,lerp,fly,flyV,sparkle,clipTo,lifeLeft,jsString,ease_inQuad,ease_outQuad,ease_inOutQuad,ease_inCubic,ease_outCubic,ease_inOutCubic,ease_inQuart,ease_outQuart,ease_inExpo,ease_outExpo,ease_inSine,ease_outSine,ease_inOutSine,ease_inBack,ease_outBack} from '../complete/runtime';
class Record468{v_next:(()=>f64)=changetype<(()=>f64)>(0);}
class Record473{v_jag:f64=NaN;v_depth:f64=NaN;}
class Record514{v_count:f64=NaN;v_len:f64=NaN;v_jag:f64=NaN;v_spread:f64=NaN;}
class Record2489{v_length:f64=NaN;}
class Record3409{v_a:f64=NaN;v_glint:f64=NaN;v_white:f64=NaN;}
class Record3885{v_x:f64=NaN;v_y:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_landed:bool=false;has_v_landed:bool=false;v_at:f64=NaN;v_lx:f64=NaN;}
class Record4014{v_a:f64=NaN;v_t:f64=NaN;}
class Record1758{v_rot:f64=NaN;v_sq:f64=NaN;v_shut:f64=NaN;v_leg:f64=NaN;v_air:bool=false;has_v_air:bool=false;v_throat:f64=NaN;v_by:f64=NaN;}
class Record1755{v_x0:f64=NaN;v_y0:f64=NaN;v_w:f64=NaN;v_h:f64=NaN;v_c:Uint32Array=changetype<Uint32Array>(0);v_a:Float32Array=changetype<Float32Array>(0);v_tag:Uint8Array=changetype<Uint8Array>(0);v_o:Record4014=changetype<Record4014>(0);v_d:Uint8Array|null=changetype<Uint8Array>(0);constructor(shared_x0_890:f64=NaN,shared_y0_891:f64=NaN,shared_w_892:f64=NaN,shared_h_893:f64=NaN){(this.v_x0 = Math.floor(shared_x0_890));
(this.v_y0 = Math.floor(shared_y0_891));
(this.v_w = shared_w_892);
(this.v_h = shared_h_893);
(this.v_c = new Uint32Array(i32((f64(shared_w_892) * f64(shared_h_893)))));
(this.v_a = new Float32Array(i32((f64(shared_w_892) * f64(shared_h_893)))));
(this.v_tag = new Uint8Array(i32((f64(shared_w_892) * f64(shared_h_893)))));
(this.v_o = $object9348(1.0,0.0));}
idx(shared_x_901:f64=NaN,shared_y_902:f64=NaN):f64{let shared_ix_904:f64=(f64(Math.floor(shared_x_901)) - f64(this.v_x0));let shared_iy_906:f64=(f64(Math.floor(shared_y_902)) - f64(this.v_y0));
return (($logical9238=($logical9237=($logical9236=(shared_ix_904 < f64(0.0)),$logical9236?true:(shared_iy_906 < f64(0.0))),$logical9237?true:(shared_ix_904 >= f64(this.v_w))),$logical9238?true:(shared_iy_906 >= f64(this.v_h)))?-(1.0):(f64((f64(shared_iy_906) * f64(this.v_w))) + f64(shared_ix_904)));
return NaN;}
set(shared_x_917:f64=NaN,shared_y_918:f64=NaN,shared_c_919:f64=NaN,shared_a_920:f64=1.0,shared_tag_921:f64=0.0):void{let shared_i_923:f64=this.idx(shared_x_917,shared_y_918);
if(truth(($logical9239=(shared_i_923 >= f64(0.0)),$logical9239?shared_c_919:0.0)))((($store9240(this.v_c,shared_i_923,shared_c_919)) , ($store9241(this.v_a,shared_i_923,shared_a_920))) , ($store9242(this.v_tag,shared_i_923,shared_tag_921)));}
get(shared_x_931:f64=NaN,shared_y_932:f64=NaN):f64{let shared_i_934:f64=this.idx(shared_x_931,shared_y_932);
return ((shared_i_934 < f64(0.0))?0.0:$get9243(this.v_c,shared_i_934));
return NaN;}
tagAt(shared_x_942:f64=NaN,shared_y_943:f64=NaN):f64{let shared_i_945:f64=this.idx(shared_x_942,shared_y_943);
return ((shared_i_945 < f64(0.0))?0.0:$get9244(this.v_tag,shared_i_945));
return NaN;}
erase(shared_x_953:f64=NaN,shared_y_954:f64=NaN):void{let shared_i_956:f64=this.idx(shared_x_953,shared_y_954);
if((shared_i_956 >= f64(0.0)))$store9245(this.v_c,shared_i_956,0.0);}
shade(shared_x0_967:f64=NaN,shared_y0_968:f64=NaN,shared_x1_969:f64=NaN,shared_y1_970:f64=NaN,shared_fn_971:((a0:f64,a1:f64,a2:Record4014)=>f64)=changetype<((a0:f64,a1:f64,a2:Record4014)=>f64)>(0)):void{let shared_o_973:Record4014=this.v_o;
{let shared_y_975:f64=Math.floor(shared_y0_968);for(;(shared_y_975 <= f64(Math.floor(shared_y1_970)));shared_y_975++){let shared_x_977:f64=Math.floor(shared_x0_967);for(;(shared_x_977 <= f64(Math.floor(shared_x1_969)));shared_x_977++){(shared_o_973.v_a = 1.0);
(shared_o_973.v_t = 0.0);
let shared_c_979:f64=shared_fn_971((f64(shared_x_977) + f64(0.5)),(f64(shared_y_975) + f64(0.5)),shared_o_973);
if(truth(shared_c_979))this.set(shared_x_977,shared_y_975,shared_c_979,shared_o_973.v_a,shared_o_973.v_t);}}}}
ellipse_N($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=1.0):void{shared_cx_991=$arg0;shared_cy_992=$arg1;shared_rx_993=$arg2;shared_ry_994=$arg3;shared_c_995=$arg4;shared_a_996=$arg5;if(($logical9246=(shared_rx_993 <= f64(0.0)),$logical9246?true:(shared_ry_994 <= f64(0.0))))return;
this.shade((f64(shared_cx_991) - f64(shared_rx_993)),(f64(shared_cy_992) - f64(shared_ry_994)),(f64(shared_cx_991) + f64(shared_rx_993)),(f64(shared_cy_992) + f64(shared_ry_994)),shared_fn1002);}
ellipse_F($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg5:f64=1.0):void{shared_cx_1021=$arg0;shared_cy_1022=$arg1;shared_rx_1023=$arg2;shared_ry_1024=$arg3;shared_c_1025=$arg4;shared_a_1026=$arg5;if(($logical9247=(shared_rx_1023 <= f64(0.0)),$logical9247?true:(shared_ry_1024 <= f64(0.0))))return;
this.shade((f64(shared_cx_1021) - f64(shared_rx_1023)),(f64(shared_cy_1022) - f64(shared_ry_1024)),(f64(shared_cx_1021) + f64(shared_rx_1023)),(f64(shared_cy_1022) + f64(shared_ry_1024)),shared_fn1032);}
line_N(shared_x0_1051:f64=NaN,shared_y0_1052:f64=NaN,shared_x1_1053:f64=NaN,shared_y1_1054:f64=NaN,shared_c_1055:f64=NaN,shared_a_1056:f64=1.0):void{let shared_n_1058:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1053) - f64(shared_x0_1051))),Math.abs((f64(shared_y1_1054) - f64(shared_y0_1052))))));
{let shared_i_1060:f64=0.0;for(;(shared_i_1060 <= f64(shared_n_1058));shared_i_1060++)this.set((f64(shared_x0_1051) + f64((f64(((f64(((f64(shared_x1_1053) - f64(shared_x0_1051)))) * f64(shared_i_1060)))) / f64(shared_n_1058)))),(f64(shared_y0_1052) + f64((f64(((f64(((f64(shared_y1_1054) - f64(shared_y0_1052)))) * f64(shared_i_1060)))) / f64(shared_n_1058)))),shared_c_1055,shared_a_1056);}}
line_F(shared_x0_1072:f64=NaN,shared_y0_1073:f64=NaN,shared_x1_1074:f64=NaN,shared_y1_1075:f64=NaN,shared_c_1076:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),shared_a_1077:f64=1.0):void{let shared_n_1079:f64=Math.max(1.0,Math.ceil(Math.max(Math.abs((f64(shared_x1_1074) - f64(shared_x0_1072))),Math.abs((f64(shared_y1_1075) - f64(shared_y0_1073))))));
{let shared_i_1081:f64=0.0;for(;(shared_i_1081 <= f64(shared_n_1079));shared_i_1081++)this.set((f64(shared_x0_1072) + f64((f64(((f64(((f64(shared_x1_1074) - f64(shared_x0_1072)))) * f64(shared_i_1081)))) / f64(shared_n_1079)))),(f64(shared_y0_1073) + f64((f64(((f64(((f64(shared_y1_1075) - f64(shared_y0_1073)))) * f64(shared_i_1081)))) / f64(shared_n_1079)))),shared_c_1076((f64(shared_i_1081) / f64(shared_n_1079))),shared_a_1077);}}
tube_NN(shared_pts_1091:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1092:f64=NaN,$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1093=$arg2;shared_a_1094=$arg3;{let shared_k_1096:f64=1.0;for(;(shared_k_1096 < f64(shared_pts_1091.length));shared_k_1096++){const $bind9249:Array<f64>|null=$get9248(shared_pts_1091,(f64(shared_k_1096) - f64(1.0)));let shared_ax_1099:f64=$bind9249![0];let shared_ay_1101:f64=$bind9249![1];const $bind9251:Array<f64>|null=$get9250(shared_pts_1091,shared_k_1096);let shared_bx_1104:f64=$bind9251![0];let shared_by_1106:f64=$bind9251![1];let shared_L_1108:f64=Math.max(1.0,hypot((f64(shared_bx_1104) - f64(shared_ax_1099)),(f64(shared_by_1106) - f64(shared_ay_1101))));
{let shared_s_1110:f64=0.0;for(;(shared_s_1110 <= f64(shared_L_1108));(shared_s_1110 += 0.5)){let shared_u_1112:f64=(f64(((f64((f64(shared_k_1096) - f64(1.0))) + f64((f64(shared_s_1110) / f64(shared_L_1108)))))) / f64(((f64(shared_pts_1091.length) - f64(1.0)))));shared_rr_1114=shared_r_1092;
shared_x_1116=(f64(shared_ax_1099) + f64((f64(((f64(((f64(shared_bx_1104) - f64(shared_ax_1099)))) * f64(shared_s_1110)))) / f64(shared_L_1108))));shared_y_1118=(f64(shared_ay_1101) + f64((f64(((f64(((f64(shared_by_1106) - f64(shared_ay_1101)))) * f64(shared_s_1110)))) / f64(shared_L_1108))));
if((shared_rr_1114 < f64(0.75))){this.set(shared_x_1116,shared_y_1118,shared_c_1093,shared_a_1094);
continue;}
this.shade((f64(shared_x_1116) - f64(shared_rr_1114)),(f64(shared_y_1118) - f64(shared_rr_1114)),(f64(shared_x_1116) + f64(shared_rr_1114)),(f64(shared_y_1118) + f64(shared_rr_1114)),shared_fn1124);}}}}}
tube_FN(shared_pts_1139:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1140:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:f64=NaN,$arg3:f64=1.0):void{shared_c_1141=$arg2;shared_a_1142=$arg3;{let shared_k_1144:f64=1.0;for(;(shared_k_1144 < f64(shared_pts_1139.length));shared_k_1144++){const $bind9253:Array<f64>|null=$get9252(shared_pts_1139,(f64(shared_k_1144) - f64(1.0)));let shared_ax_1147:f64=$bind9253![0];let shared_ay_1149:f64=$bind9253![1];const $bind9255:Array<f64>|null=$get9254(shared_pts_1139,shared_k_1144);let shared_bx_1152:f64=$bind9255![0];let shared_by_1154:f64=$bind9255![1];let shared_L_1156:f64=Math.max(1.0,hypot((f64(shared_bx_1152) - f64(shared_ax_1147)),(f64(shared_by_1154) - f64(shared_ay_1149))));
{let shared_s_1158:f64=0.0;for(;(shared_s_1158 <= f64(shared_L_1156));(shared_s_1158 += 0.5)){let shared_u_1160:f64=(f64(((f64((f64(shared_k_1144) - f64(1.0))) + f64((f64(shared_s_1158) / f64(shared_L_1156)))))) / f64(((f64(shared_pts_1139.length) - f64(1.0)))));shared_rr_1162=shared_r_1140(shared_u_1160);
shared_x_1164=(f64(shared_ax_1147) + f64((f64(((f64(((f64(shared_bx_1152) - f64(shared_ax_1147)))) * f64(shared_s_1158)))) / f64(shared_L_1156))));shared_y_1166=(f64(shared_ay_1149) + f64((f64(((f64(((f64(shared_by_1154) - f64(shared_ay_1149)))) * f64(shared_s_1158)))) / f64(shared_L_1156))));
if((shared_rr_1162 < f64(0.75))){this.set(shared_x_1164,shared_y_1166,shared_c_1141,shared_a_1142);
continue;}
this.shade((f64(shared_x_1164) - f64(shared_rr_1162)),(f64(shared_y_1166) - f64(shared_rr_1162)),(f64(shared_x_1164) + f64(shared_rr_1162)),(f64(shared_y_1166) + f64(shared_rr_1162)),shared_fn1172);}}}}}
tube_NF(shared_pts_1187:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1188:f64=NaN,$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1189=$arg2;shared_a_1190=$arg3;{let shared_k_1192:f64=1.0;for(;(shared_k_1192 < f64(shared_pts_1187.length));shared_k_1192++){const $bind9257:Array<f64>|null=$get9256(shared_pts_1187,(f64(shared_k_1192) - f64(1.0)));let shared_ax_1195:f64=$bind9257![0];let shared_ay_1197:f64=$bind9257![1];const $bind9259:Array<f64>|null=$get9258(shared_pts_1187,shared_k_1192);let shared_bx_1200:f64=$bind9259![0];let shared_by_1202:f64=$bind9259![1];let shared_L_1204:f64=Math.max(1.0,hypot((f64(shared_bx_1200) - f64(shared_ax_1195)),(f64(shared_by_1202) - f64(shared_ay_1197))));
{let shared_s_1206:f64=0.0;for(;(shared_s_1206 <= f64(shared_L_1204));(shared_s_1206 += 0.5)){shared_u_1208=(f64(((f64((f64(shared_k_1192) - f64(1.0))) + f64((f64(shared_s_1206) / f64(shared_L_1204)))))) / f64(((f64(shared_pts_1187.length) - f64(1.0)))));shared_rr_1210=shared_r_1188;
shared_x_1212=(f64(shared_ax_1195) + f64((f64(((f64(((f64(shared_bx_1200) - f64(shared_ax_1195)))) * f64(shared_s_1206)))) / f64(shared_L_1204))));shared_y_1214=(f64(shared_ay_1197) + f64((f64(((f64(((f64(shared_by_1202) - f64(shared_ay_1197)))) * f64(shared_s_1206)))) / f64(shared_L_1204))));
if((shared_rr_1210 < f64(0.75))){this.set(shared_x_1212,shared_y_1214,shared_c_1189(shared_u_1208,0.0),shared_a_1190);
continue;}
this.shade((f64(shared_x_1212) - f64(shared_rr_1210)),(f64(shared_y_1214) - f64(shared_rr_1210)),(f64(shared_x_1212) + f64(shared_rr_1210)),(f64(shared_y_1214) + f64(shared_rr_1210)),shared_fn1220);}}}}}
tube_FF(shared_pts_1235:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),shared_r_1236:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0),$arg2:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg3:f64=1.0):void{shared_c_1237=$arg2;shared_a_1238=$arg3;{let shared_k_1240:f64=1.0;for(;(shared_k_1240 < f64(shared_pts_1235.length));shared_k_1240++){const $bind9261:Array<f64>|null=$get9260(shared_pts_1235,(f64(shared_k_1240) - f64(1.0)));let shared_ax_1243:f64=$bind9261![0];let shared_ay_1245:f64=$bind9261![1];const $bind9263:Array<f64>|null=$get9262(shared_pts_1235,shared_k_1240);let shared_bx_1248:f64=$bind9263![0];let shared_by_1250:f64=$bind9263![1];let shared_L_1252:f64=Math.max(1.0,hypot((f64(shared_bx_1248) - f64(shared_ax_1243)),(f64(shared_by_1250) - f64(shared_ay_1245))));
{let shared_s_1254:f64=0.0;for(;(shared_s_1254 <= f64(shared_L_1252));(shared_s_1254 += 0.5)){shared_u_1256=(f64(((f64((f64(shared_k_1240) - f64(1.0))) + f64((f64(shared_s_1254) / f64(shared_L_1252)))))) / f64(((f64(shared_pts_1235.length) - f64(1.0)))));shared_rr_1258=shared_r_1236(shared_u_1256);
shared_x_1260=(f64(shared_ax_1243) + f64((f64(((f64(((f64(shared_bx_1248) - f64(shared_ax_1243)))) * f64(shared_s_1254)))) / f64(shared_L_1252))));shared_y_1262=(f64(shared_ay_1245) + f64((f64(((f64(((f64(shared_by_1250) - f64(shared_ay_1245)))) * f64(shared_s_1254)))) / f64(shared_L_1252))));
if((shared_rr_1258 < f64(0.75))){this.set(shared_x_1260,shared_y_1262,shared_c_1237(shared_u_1256,0.0),shared_a_1238);
continue;}
this.shade((f64(shared_x_1260) - f64(shared_rr_1258)),(f64(shared_y_1262) - f64(shared_rr_1258)),(f64(shared_x_1260) + f64(shared_rr_1258)),(f64(shared_y_1262) + f64(shared_rr_1258)),shared_fn1268);}}}}}
poly_N($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:f64=NaN,$arg2:f64=1.0):void{shared_pts_1282=$arg0;shared_c_1283=$arg1;shared_a_1284=$arg2;let shared_x0_1286:f64=Infinity;let shared_y0_1288:f64=Infinity;let shared_x1_1290:f64=-(Infinity);let shared_y1_1292:f64=-(Infinity);
{const $items9264=shared_pts_1282;for(let $i9265:i32=0;$i9265<$items9264.length;$i9265++){const $bind9266:Array<f64>|null=$items9264[$i9265];let shared_x_1295:f64=$bind9266![0];let shared_y_1297:f64=$bind9266![1];(((((shared_x0_1286 = Math.min(shared_x0_1286,shared_x_1295))) , ((shared_x1_1290 = Math.max(shared_x1_1290,shared_x_1295)))) , ((shared_y0_1288 = Math.min(shared_y0_1288,shared_y_1297)))) , ((shared_y1_1292 = Math.max(shared_y1_1292,shared_y_1297))));}}
shared_n_1299=shared_pts_1282.length;
this.shade(shared_x0_1286,shared_y0_1288,shared_x1_1290,shared_y1_1292,shared_fn1305);}
poly_F($arg0:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg1:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0),$arg2:f64=1.0):void{shared_pts_1333=$arg0;shared_c_1334=$arg1;shared_a_1335=$arg2;let shared_x0_1337:f64=Infinity;let shared_y0_1339:f64=Infinity;let shared_x1_1341:f64=-(Infinity);let shared_y1_1343:f64=-(Infinity);
{const $items9267=shared_pts_1333;for(let $i9268:i32=0;$i9268<$items9267.length;$i9268++){const $bind9269:Array<f64>|null=$items9267[$i9268];let shared_x_1346:f64=$bind9269![0];let shared_y_1348:f64=$bind9269![1];(((((shared_x0_1337 = Math.min(shared_x0_1337,shared_x_1346))) , ((shared_x1_1341 = Math.max(shared_x1_1341,shared_x_1346)))) , ((shared_y0_1339 = Math.min(shared_y0_1339,shared_y_1348)))) , ((shared_y1_1343 = Math.max(shared_y1_1343,shared_y_1348))));}}
shared_n_1350=shared_pts_1333.length;
this.shade(shared_x0_1337,shared_y0_1339,shared_x1_1341,shared_y1_1343,shared_fn1356);}
sprite($arg0:Array<string>=changetype<Array<string>>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:f64=NaN,$arg3:f64=NaN,$arg4:Record1380=$object9270()):void{shared_rows_1386=$arg0;shared_pal_1387=$arg1;shared_X_1388=$arg2;shared_Y_1389=$arg3;const $bind9271:Record1380=$arg4;shared_ax_1391=(isNaN($bind9271.v_ax)?0.0:$bind9271.v_ax);shared_ay_1393=(isNaN($bind9271.v_ay)?0.0:$bind9271.v_ay);shared_sx_1395=(isNaN($bind9271.v_sx)?1.0:$bind9271.v_sx);shared_sy_1397=(isNaN($bind9271.v_sy)?1.0:$bind9271.v_sy);let shared_rot_1399:f64=(isNaN($bind9271.v_rot)?0.0:$bind9271.v_rot);shared_flip_1401=($bind9271.has_v_flip?$bind9271.v_flip:false);shared_H_1403=shared_rows_1386.length;shared_W_1405=$get9272(shared_rows_1386,0.0).length;let shared_cache_1407:Record5432=$object9273();
shared_col_1409=shared_fn1413;
if(($logical9275=($logical9274=(shared_sx_1395 == 1.0),$logical9274?(shared_sy_1397 == 1.0):false),$logical9275?(shared_rot_1399 == 0.0):false)){{let shared_r_1416:f64=0.0;for(;(shared_r_1416 < f64(shared_H_1403));shared_r_1416++){let shared_q_1418:f64=0.0;for(;(shared_q_1418 < f64(shared_W_1405));shared_q_1418++){let shared_ch_1420:string=$get9276(shared_rows_1386,shared_r_1416)[i32((shared_flip_1401?(f64((f64(shared_W_1405) - f64(1.0))) - f64(shared_q_1418)):shared_q_1418))];
if(($logical9277=(shared_ch_1420 == "."),$logical9277?true:(shared_ch_1420 == " ")))continue;
let shared_c_1422:f64=shared_col_1409(shared_ch_1420);
if(truth(shared_c_1422))this.set((f64(round((f64(shared_X_1388) - f64(((shared_flip_1401?(f64((f64(shared_W_1405) - f64(1.0))) - f64(shared_ax_1391)):shared_ax_1391)))))) + f64(shared_q_1418)),(f64(round((f64(shared_Y_1389) - f64(shared_ay_1393)))) + f64(shared_r_1416)),shared_c_1422);}}}
return;}
shared_cs_1424=cos(shared_rot_1399);shared_sn_1426=sin(shared_rot_1399);
let shared_R_1428:f64=(f64(hypot((f64(Math.max(shared_ax_1391,(f64(shared_W_1405) - f64(shared_ax_1391)))) * f64(Math.abs(shared_sx_1395))),(f64(Math.max(shared_ay_1393,(f64(shared_H_1403) - f64(shared_ay_1393)))) * f64(Math.abs(shared_sy_1397))))) + f64(1.0));
this.shade((f64(shared_X_1388) - f64(shared_R_1428)),(f64(shared_Y_1389) - f64(shared_R_1428)),(f64(shared_X_1388) + f64(shared_R_1428)),(f64(shared_Y_1389) + f64(shared_R_1428)),shared_fn1433);}
depths(shared_max_1456:f64=4.0):Uint8Array|null{const $bind9278:Record1755=this;let shared_w_1459:f64=$bind9278.v_w;let shared_h_1461:f64=$bind9278.v_h;let shared_c_1463:Uint32Array=$bind9278.v_c;let shared_d_1465:Uint8Array|null=new Uint8Array(i32((f64(shared_w_1459) * f64(shared_h_1461))));let shared_q_1467:Array<f64>=[];
{let shared_i_1469:f64=0.0;for(;(shared_i_1469 < f64((f64(shared_w_1459) * f64(shared_h_1461))));shared_i_1469++){if(!(truth($get9279(shared_c_1463,shared_i_1469))))continue;
let shared_x_1471:f64=(f64(shared_i_1469) % f64(shared_w_1459));let shared_y_1473:f64=f64(i32(i64(((f64(shared_i_1469) / f64(shared_w_1459)))))|i32(i64(0.0)));
if(($logical9290=($logical9288=($logical9286=($logical9284=($logical9282=($logical9281=($logical9280=(shared_x_1471 == 0.0),$logical9280?true:(shared_y_1473 == 0.0)),$logical9281?true:(shared_x_1471 == (f64(shared_w_1459) - f64(1.0)))),$logical9282?true:(shared_y_1473 == (f64(shared_h_1461) - f64(1.0)))),$logical9284?true:!(truth($get9283(shared_c_1463,(f64(shared_i_1469) - f64(1.0)))))),$logical9286?true:!(truth($get9285(shared_c_1463,(f64(shared_i_1469) + f64(1.0)))))),$logical9288?true:!(truth($get9287(shared_c_1463,(f64(shared_i_1469) - f64(shared_w_1459)))))),$logical9290?true:!(truth($get9289(shared_c_1463,(f64(shared_i_1469) + f64(shared_w_1459)))))))(($store9291(shared_d_1465,shared_i_1469,1.0)) , shared_q_1467.push(shared_i_1469));}}
{let shared_k_1475:f64=0.0;for(;(shared_k_1475 < f64(shared_q_1467.length));shared_k_1475++){let shared_i_1477:f64=$get9293(shared_q_1467,shared_k_1475);let shared_v_1479:f64=$get9294(shared_d_1465,shared_i_1477);
if((shared_v_1479 >= f64(shared_max_1456)))continue;
{const $items9295=[(f64(shared_i_1477) - f64(1.0)),(f64(shared_i_1477) + f64(1.0)),(f64(shared_i_1477) - f64(shared_w_1459)),(f64(shared_i_1477) + f64(shared_w_1459))];for(let $i9296:i32=0;$i9296<$items9295.length;$i9296++){let shared_j_1481:f64=$items9295[$i9296];if(($logical9301=($logical9299=($logical9297=(shared_j_1481 >= f64(0.0)),$logical9297?(shared_j_1481 < f64((f64(shared_w_1459) * f64(shared_h_1461)))):false),$logical9299?$get9298(shared_c_1463,shared_j_1481):0.0),truth($logical9301)?!(truth($get9300(shared_d_1465,shared_j_1481))):false))(($store9302(shared_d_1465,shared_j_1481,(f64(shared_v_1479) + f64(1.0)))) , shared_q_1467.push(shared_j_1481));}}}}
{let shared_i_1483:f64=0.0;for(;(shared_i_1483 < f64((f64(shared_w_1459) * f64(shared_h_1461))));shared_i_1483++)if(($logical9306=$get9304(shared_c_1463,shared_i_1483),truth($logical9306)?!(truth($get9305(shared_d_1465,shared_i_1483))):false))$store9307(shared_d_1465,shared_i_1483,shared_max_1456);}
(this.v_d = shared_d_1465);
return shared_d_1465;
return changetype<Uint8Array>(0);}
depth(shared_x_1491:f64=NaN,shared_y_1492:f64=NaN):f64{let shared_i_1494:f64=this.idx(shared_x_1491,shared_y_1492);
return (($logical9308=(shared_i_1494 < f64(0.0)),$logical9308?true:!((this.v_d!=null)))?0.0:$get9309(this.v_d,shared_i_1494));
return NaN;}
outline_N(shared_c_1502:f64=NaN,shared_a_1503:f64=1.0):void{let shared_src_1505:Uint32Array=this.v_c.slice();let shared_w_1507:f64=this.v_w;let shared_h_1509:f64=this.v_h;let shared_fn_1511:bool=false;
{let shared_y_1513:f64=0.0;for(;(shared_y_1513 < f64(shared_h_1509));shared_y_1513++){let shared_x_1515:f64=0.0;for(;(shared_x_1515 < f64(shared_w_1507));shared_x_1515++){let shared_i_1517:f64=(f64((f64(shared_y_1513) * f64(shared_w_1507))) + f64(shared_x_1515));
if(truth($get9310(shared_src_1505,shared_i_1517)))continue;
let shared_l_1519:f64=($logical9312=(shared_x_1515 > f64(0.0)),$logical9312?$get9311(shared_src_1505,(f64(shared_i_1517) - f64(1.0))):0.0);let shared_r_1521:f64=($logical9314=(shared_x_1515 < f64((f64(shared_w_1507) - f64(1.0)))),$logical9314?$get9313(shared_src_1505,(f64(shared_i_1517) + f64(1.0))):0.0);let shared_u_1523:f64=($logical9316=(shared_y_1513 > f64(0.0)),$logical9316?$get9315(shared_src_1505,(f64(shared_i_1517) - f64(shared_w_1507))):0.0);let shared_d_1525:f64=($logical9318=(shared_y_1513 < f64((f64(shared_h_1509) - f64(1.0)))),$logical9318?$get9317(shared_src_1505,(f64(shared_i_1517) + f64(shared_w_1507))):0.0);
if(!(truth((($logical9321=($logical9320=($logical9319=shared_l_1519,truth($logical9319)?$logical9319:shared_r_1521),truth($logical9320)?$logical9320:shared_u_1523),truth($logical9321)?$logical9321:shared_d_1525)))))continue;
let shared_col_1527:f64=shared_c_1502;
if(truth(shared_col_1527))((($store9322(this.v_c,shared_i_1517,shared_col_1527)) , ($store9323(this.v_a,shared_i_1517,shared_a_1503))) , ($store9324(this.v_tag,shared_i_1517,255.0)));}}}}
outline_F(shared_c_1535:((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64)=>f64)>(0),shared_a_1536:f64=1.0):void{let shared_src_1538:Uint32Array=this.v_c.slice();let shared_w_1540:f64=this.v_w;let shared_h_1542:f64=this.v_h;let shared_fn_1544:bool=true;
{let shared_y_1546:f64=0.0;for(;(shared_y_1546 < f64(shared_h_1542));shared_y_1546++){let shared_x_1548:f64=0.0;for(;(shared_x_1548 < f64(shared_w_1540));shared_x_1548++){let shared_i_1550:f64=(f64((f64(shared_y_1546) * f64(shared_w_1540))) + f64(shared_x_1548));
if(truth($get9325(shared_src_1538,shared_i_1550)))continue;
let shared_l_1552:f64=($logical9327=(shared_x_1548 > f64(0.0)),$logical9327?$get9326(shared_src_1538,(f64(shared_i_1550) - f64(1.0))):0.0);let shared_r_1554:f64=($logical9329=(shared_x_1548 < f64((f64(shared_w_1540) - f64(1.0)))),$logical9329?$get9328(shared_src_1538,(f64(shared_i_1550) + f64(1.0))):0.0);let shared_u_1556:f64=($logical9331=(shared_y_1546 > f64(0.0)),$logical9331?$get9330(shared_src_1538,(f64(shared_i_1550) - f64(shared_w_1540))):0.0);let shared_d_1558:f64=($logical9333=(shared_y_1546 < f64((f64(shared_h_1542) - f64(1.0)))),$logical9333?$get9332(shared_src_1538,(f64(shared_i_1550) + f64(shared_w_1540))):0.0);
if(!(truth((($logical9336=($logical9335=($logical9334=shared_l_1552,truth($logical9334)?$logical9334:shared_r_1554),truth($logical9335)?$logical9335:shared_u_1556),truth($logical9336)?$logical9336:shared_d_1558)))))continue;
let shared_col_1560:f64=shared_c_1535((f64(this.v_x0) + f64(shared_x_1548)),(f64(this.v_y0) + f64(shared_y_1546)),(f64(((truth(shared_l_1552)?1.0:0.0))) - f64(((truth(shared_r_1554)?1.0:0.0)))),(f64(((truth(shared_u_1556)?1.0:0.0))) - f64(((truth(shared_d_1558)?1.0:0.0)))));
if(truth(shared_col_1560))((($store9337(this.v_c,shared_i_1550,shared_col_1560)) , ($store9338(this.v_a,shared_i_1550,shared_a_1536))) , ($store9339(this.v_tag,shared_i_1550,255.0)));}}}}
recolor(shared_fn_1567:((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)=changetype<((a0:f64,a1:f64,a2:f64,a3:f64,a4:f64)=>f64)>(0)):void{{let shared_i_1569:f64=0.0;for(;(shared_i_1569 < f64((f64(this.v_w) * f64(this.v_h))));shared_i_1569++){if(!(truth($get9340(this.v_c,shared_i_1569))))continue;
$store9345(this.v_c,shared_i_1569,($logical9344=shared_fn_1567((f64(this.v_x0) + f64(((f64(shared_i_1569) % f64(this.v_w))))),(f64(this.v_y0) + f64((f64(i32(i64(((f64(shared_i_1569) / f64(this.v_w)))))|i32(i64(0.0)))))),$get9341(this.v_c,shared_i_1569),$get9342(this.v_a,shared_i_1569),$get9343(this.v_tag,shared_i_1569)),truth($logical9344)?$logical9344:0.0));}}}
draw(shared_p_1578:Writer=changetype<Writer>(0),shared_fade_1579:f64=1.0,shared_dx_1580:f64=0.0,shared_dy_1581:f64=0.0):void{let shared_X_1583:f64=(f64(this.v_x0) + f64(round(shared_dx_1580)));let shared_Y_1585:f64=(f64(this.v_y0) + f64(round(shared_dy_1581)));
{let shared_y_1587:f64=0.0;for(;(shared_y_1587 < f64(this.v_h));shared_y_1587++){let shared_x_1589:f64=0.0;for(;(shared_x_1589 < f64(this.v_w));shared_x_1589++){let shared_i_1591:f64=(f64((f64(shared_y_1587) * f64(this.v_w))) + f64(shared_x_1589));let shared_c_1593:f64=$get9346(this.v_c,shared_i_1591);
if(!(truth(shared_c_1593)))continue;
let shared_a_1595:f64=$get9347(this.v_a,shared_i_1591);
if((shared_a_1595 >= f64(0.999)))shared_p_1578.dot((f64(shared_X_1583) + f64(shared_x_1589)),(f64(shared_Y_1585) + f64(shared_y_1587)),shared_c_1593,shared_fade_1579);else shared_p_1578.blend((f64(shared_X_1583) + f64(shared_x_1589)),(f64(shared_Y_1585) + f64(shared_y_1587)),shared_c_1593,(f64(shared_a_1595) * f64(shared_fade_1579)));}}}}
clear():Record1755{this.v_c.fill(colorBits(0.0));
this.v_tag.fill(u8(0.0));
(this.v_d = null);
return this;
return changetype<Record1755>(0);}}
class Record1999{v_palette:Array<f64>=changetype<Array<f64>>(0);v_belly:Array<f64>=changetype<Array<f64>>(0);v_seed:f64=NaN;}
class shared_Class1602{v_ps:Particles=changetype<Particles>(0);constructor(shared_opts_1608:Record6416=$object9352()){(this.v_ps = new Particles(new Rng(1.0),null,[0xffa6f3ff,0xff6be2ff,0xff2a8aff,0xff1d56f2],0));}
begin(shared_t_1615:f64=NaN):shared_Class1602{(this.v_ps.list.length=i32(0.0));
(this.v_ps.t = shared_t_1615);
return this;
return changetype<shared_Class1602>(0);}
add(shared_k_1632:f64=NaN,shared_x_1633:f64=NaN,shared_y_1634:f64=NaN,shared_vx_1635:f64=NaN,shared_vy_1636:f64=NaN,shared_age_1637:f64=NaN,shared_life_1638:f64=NaN,shared_col_1639:f64=WHITE,shared_size_1640:f64=1.0,shared_flag_1641:f64=0.0,shared_seed_1642:f64=0.0):void{if(($logical9349=(shared_age_1637 < f64(0.0)),$logical9349?true:(shared_age_1637 >= f64(shared_life_1638))))return;
this.v_ps.list.push($object9350(shared_k_1632,shared_x_1633,shared_y_1634,shared_vx_1635,shared_vy_1636,(f64(shared_life_1638) - f64(shared_age_1637)),shared_life_1638,(truth(shared_col_1639)?hex(shared_col_1639):0.0),shared_size_1640,shared_seed_1642,0.0,shared_flag_1641));}
draw(shared_p_1649:Writer=changetype<Writer>(0),shared_layer_1650:f64=NaN):void{this.v_ps.draw(shared_layer_1650);}}
class support_Class619{v_list:Array<Record2623|null>=changetype<Array<Record2623|null>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);constructor(support_opts_625:Record2588=$object9371()){(this.v_list = []);
(this.v_ground = ($nullish9372=support_opts_625.v_ground,($nullish9372==null?(support_fn628):$nullish9372)));}
add(support_b_635:Record2623|null=changetype<Record2623>(0)):void{let support_life_637:f64=($nullish9354=support_b_635!.v_life,(isNaN($nullish9354)?1.0:$nullish9354));
this.v_list.push($object9355(support_B_617.v_SHARD,0.0,0.0,0.0,0.0,1.0,WHITE,1.0,0.0,0.0,false,support_b_635,support_life_637,support_life_637));}
get count():f64{return this.v_list.length;
return NaN;}
update(support_dt_647:f64=NaN):void{{let support_i_649:f64=(f64(this.v_list.length) - f64(1.0));for(;(support_i_649 >= f64(0.0));support_i_649--){let support_b_651:Record2623|null=$get9357(this.v_list,support_i_649);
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
if(($logical9359=($logical9358=(support_b_651!.v_g <= f64(0.0)),$logical9358?true:(support_b_651!.v_y < f64(support_floor_653))),$logical9359?true:(support_sp_655 <= f64(0.0))))continue;
(support_b_651!.v_y = (f64(support_floor_653) - f64(0.01)));
if((support_b_651!.v_kind == support_B_617.v_DRIP))(support_b_651!.v_life = 0.0);else if(($logical9360=(support_b_651!.v_bounce > f64(0.0)),$logical9360?(support_sp_655 > f64(70.0)):false))((((support_b_651!.v_vy = (f64(-(support_sp_655)) * f64(support_b_651!.v_bounce)))) , ((support_b_651!.v_vx *= 0.7))) , ((support_b_651!.v_va *= 0.6)));else (((support_b_651!.v_rest = true)) , ((support_b_651!.v_vx = (support_b_651!.v_vy = 0.0))));}}}
draw(support_p_661:Writer=changetype<Writer>(0)):void{{const $items9361=this.v_list;for(let $i9362:i32=0;$i9362<$items9361.length;$i9362++){let support_b_663:Record2623|null=$items9361[$i9362];{let support_a_665:f64=Math.min(1.0,(f64(support_b_663!.v_life) / f64(0.4)));let support_ca_667:f64=cos(support_b_663!.v_a);let support_sa_669:f64=sin(support_b_663!.v_a);
if((support_b_663!.v_kind == support_B_617.v_SHARD)){{let support_d_671:f64=(f64(-(support_b_663!.v_s)) / f64(2.0));for(;(support_d_671 <= f64((f64(support_b_663!.v_s) / f64(2.0))));(support_d_671 += 0.5))support_p_661.dot((f64(support_b_663!.v_x) + f64((f64(support_ca_667) * f64(support_d_671)))),(f64(support_b_663!.v_y) + f64((f64(support_sa_669) * f64(support_d_671)))),((support_d_671 > f64((f64((f64(support_b_663!.v_s) / f64(2.0))) - f64(0.6))))?WHITE:hex(support_b_663!.v_c)),support_a_665);}}else if((support_b_663!.v_kind == support_B_617.v_DRIP)){support_p_661.dot(support_b_663!.v_x,support_b_663!.v_y,hex(support_b_663!.v_c),support_a_665);
support_p_661.dot(support_b_663!.v_x,(f64(support_b_663!.v_y) - f64(1.0)),hex(support_b_663!.v_c),(f64(support_a_665) * f64(0.5)));}else {let support_R_673:Array<f64>=$array9364(((($nullish9365=support_b_663!.v_ramp,($nullish9365==null?[-13623268.0,-10073542.0,-5732754.0,-2309976.0,-3352.0]:$nullish9365))))!,hex);let support_n_675:f64=support_R_673.length;
let support_x_677:f64=round(support_b_663!.v_x);let support_y_679:f64=round(support_b_663!.v_y);let support_r_681:f64=(f64(Math.ceil(support_b_663!.v_s)) + f64(1.0));
{let support_py_683:f64=-(support_r_681);for(;(support_py_683 <= f64(support_r_681));support_py_683++){let support_px_685:f64=-(support_r_681);for(;(support_px_685 <= f64(support_r_681));support_px_685++){let support_u_687:f64=(f64((f64(((f64(support_px_685) + f64(0.5)))) * f64(support_ca_667))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_sa_669))));let support_v_689:f64=(f64((f64(-(((f64(support_px_685) + f64(0.5))))) * f64(support_sa_669))) + f64((f64(((f64(support_py_683) + f64(0.5)))) * f64(support_ca_667))));
let support_d_691:f64=(f64((f64(Math.abs(support_u_687)) / f64(support_b_663!.v_s))) + f64((f64(Math.abs(support_v_689)) / f64(((f64(support_b_663!.v_s) * f64(0.62)))))));
if((support_d_691 > f64(1.3)))continue;
support_p_661.dot((f64(support_x_677) + f64(support_px_685)),(f64(support_y_679) + f64(support_py_683)),((support_d_691 > f64(1.0))?$get9366(support_R_673,0.0):((support_v_689 < f64(0.0))?(((support_u_687 < f64(0.0))?$get9367(support_R_673,(f64(support_n_675) - f64(1.0))):$get9368(support_R_673,(f64(support_n_675) - f64(2.0))))):((support_u_687 < f64(0.0))?$get9369(support_R_673,(f64(support_n_675) - f64(3.0))):$get9370(support_R_673,Math.max(1.0,(f64(support_n_675) - f64(4.0))))))),support_a_665);}}}}}}}}}
class Record2566{v_SMOKES:f64=NaN;v_BIG:f64=NaN;v_BACK:f64=NaN;}
class Record2578{v_SHARD:f64=NaN;v_CHUNK:f64=NaN;v_DRIP:f64=NaN;}
class Record1380{v_ax:f64=NaN;v_ay:f64=NaN;v_sx:f64=NaN;v_sy:f64=NaN;v_rot:f64=NaN;v_flip:bool=false;has_v_flip:bool=false;}
class Record5432{}
class Record6416{v_rng:Rng=changetype<Rng>(0);v_sparks:Array<f64>=changetype<Array<f64>>(0);v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);v_haze:f64=NaN;}
class Record2623{v_kind:f64=NaN;v_vx:f64=NaN;v_vy:f64=NaN;v_a:f64=NaN;v_va:f64=NaN;v_s:f64=NaN;v_c:f64=NaN;v_g:f64=NaN;v_drag:f64=NaN;v_bounce:f64=NaN;v_rest:bool=false;has_v_rest:bool=false;v_life:f64=NaN;v_max:f64=NaN;v_x:f64=NaN;v_y:f64=NaN;v_ramp:Array<f64>=changetype<Array<f64>>(0);}
class Record2588{v_ground:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);}
let $logical9065:bool=false;
let $logical9074:f64=NaN;
let $logical9075:f64=NaN;
let $logical9094:bool=false;
let $nullish9102:f64=NaN;
let $nullish9103:f64=NaN;
let $logical9104:bool=false;
let $logical9105:bool=false;
let $logical9106:bool=false;
let $logical9107:bool=false;
let $logical9109:bool=false;
let $logical9111:bool=false;
let $logical9112:bool=false;
let $logical9119:bool=false;
let $logical9124:bool=false;
let $logical9128:bool=false;
let $logical9129:bool=false;
let $logical9130:bool=false;
let $logical9132:bool=false;
let $logical9133:bool=false;
let $logical9134:bool=false;
let $logical9138:bool=false;
let $logical9139:bool=false;
let $logical9140:bool=false;
let $logical9141:bool=false;
let $logical9143:bool=false;
let $logical9144:bool=false;
let $logical9155:f64=NaN;
let $logical9183:bool=false;
let $logical9185:bool=false;
let $logical9188:bool=false;
let $logical9190:bool=false;
let $logical9194:bool=false;
let $logical9215:bool=false;
let $logical9236:bool=false;
let $logical9237:bool=false;
let $logical9238:bool=false;
let $logical9239:bool=false;
let $logical9246:bool=false;
let $logical9247:bool=false;
let $logical9274:bool=false;
let $logical9275:bool=false;
let $logical9277:bool=false;
let $logical9280:bool=false;
let $logical9281:bool=false;
let $logical9282:bool=false;
let $logical9284:bool=false;
let $logical9286:bool=false;
let $logical9288:bool=false;
let $logical9290:bool=false;
let $logical9297:bool=false;
let $logical9299:bool=false;
let $logical9301:f64=NaN;
let $logical9306:f64=NaN;
let $logical9308:bool=false;
let $logical9312:bool=false;
let $logical9314:bool=false;
let $logical9316:bool=false;
let $logical9318:bool=false;
let $logical9319:f64=NaN;
let $logical9320:f64=NaN;
let $logical9321:f64=NaN;
let $logical9327:bool=false;
let $logical9329:bool=false;
let $logical9331:bool=false;
let $logical9333:bool=false;
let $logical9334:f64=NaN;
let $logical9335:f64=NaN;
let $logical9336:f64=NaN;
let $logical9344:f64=NaN;
let $logical9349:bool=false;
let $nullish9354:f64=NaN;
let $logical9358:bool=false;
let $logical9359:bool=false;
let $logical9360:bool=false;
let $nullish9363:Array<f64>=changetype<Array<f64>>(0);
let $nullish9365:Array<f64>=changetype<Array<f64>>(0);
let $nullish9372:((a0:f64)=>f64)=changetype<((a0:f64)=>f64)>(0);
let scene_lit_1808:((a0:f64,a1:f64,a2:f64)=>bool)=changetype<((a0:f64,a1:f64,a2:f64)=>bool)>(0);
let scene_inEye_1799:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_inBody_1790:((a0:f64,a1:f64)=>bool)=changetype<((a0:f64,a1:f64)=>bool)>(0);
let scene_local_1777:((a0:f64,a1:f64)=>Array<f64>)=changetype<((a0:f64,a1:f64)=>Array<f64>)>(0);
let scene_sy_1775:f64=NaN;
let scene_sx_1773:f64=NaN;
let scene_sn_1771:f64=NaN;
let scene_cs_1769:f64=NaN;
let scene_Pz_1766:Record1758=changetype<Record1758>(0);
let scene_Bl_1765:Array<f64>=changetype<Array<f64>>(0);
let scene_C_1764:Array<f64>=changetype<Array<f64>>(0);
let shared_sn_1426:f64=NaN;
let shared_cs_1424:f64=NaN;
let shared_col_1409:((a0:string)=>f64)=changetype<((a0:string)=>f64)>(0);
let shared_W_1405:f64=NaN;
let shared_H_1403:f64=NaN;
let shared_flip_1401:bool=false;
let shared_sy_1397:f64=NaN;
let shared_sx_1395:f64=NaN;
let shared_ay_1393:f64=NaN;
let shared_ax_1391:f64=NaN;
let shared_Y_1389:f64=NaN;
let shared_X_1388:f64=NaN;
let shared_pal_1387:Array<f64>=changetype<Array<f64>>(0);
let shared_rows_1386:Array<string>=changetype<Array<string>>(0);
let shared_n_1350:f64=NaN;
let shared_a_1335:f64=NaN;
let shared_c_1334:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_pts_1333:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_n_1299:f64=NaN;
let shared_a_1284:f64=NaN;
let shared_c_1283:f64=NaN;
let shared_pts_1282:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0);
let shared_y_1262:f64=NaN;
let shared_x_1260:f64=NaN;
let shared_rr_1258:f64=NaN;
let shared_u_1256:f64=NaN;
let shared_a_1238:f64=NaN;
let shared_c_1237:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_y_1214:f64=NaN;
let shared_x_1212:f64=NaN;
let shared_rr_1210:f64=NaN;
let shared_u_1208:f64=NaN;
let shared_a_1190:f64=NaN;
let shared_c_1189:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_y_1166:f64=NaN;
let shared_x_1164:f64=NaN;
let shared_rr_1162:f64=NaN;
let shared_a_1142:f64=NaN;
let shared_c_1141:f64=NaN;
let shared_y_1118:f64=NaN;
let shared_x_1116:f64=NaN;
let shared_rr_1114:f64=NaN;
let shared_a_1094:f64=NaN;
let shared_c_1093:f64=NaN;
let shared_a_1026:f64=NaN;
let shared_c_1025:((a0:f64,a1:f64)=>f64)=changetype<((a0:f64,a1:f64)=>f64)>(0);
let shared_ry_1024:f64=NaN;
let shared_rx_1023:f64=NaN;
let shared_cy_1022:f64=NaN;
let shared_cx_1021:f64=NaN;
let shared_a_996:f64=NaN;
let shared_c_995:f64=NaN;
let shared_ry_994:f64=NaN;
let shared_rx_993:f64=NaN;
let shared_cy_992:f64=NaN;
let shared_cx_991:f64=NaN;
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
function numbers_fn414(numbers_t_415:f64=NaN,numbers_t0_416:f64=NaN,numbers_t1_417:f64=NaN):f64{return ((($logical9065=(numbers_t_415 <= f64(numbers_t0_416)),$logical9065?true:(numbers_t_415 >= f64(numbers_t1_417)))?0.0:sin((f64(Math.PI) * f64(numbers_seg_397(numbers_t_415,numbers_t0_416,numbers_t1_417))))));
return NaN;}
function numbers_fn423(numbers_x_424:f64=NaN):f64{return (f64(1.0) - f64(Math.abs((f64(wrap(numbers_x_424,2.0)) - f64(1.0)))));
return NaN;}
function numbers_fn433(numbers_x0_434:f64=NaN,numbers_y0_435:f64=NaN,numbers_x1_436:f64=NaN,numbers_y1_437:f64=NaN):f64{return hypot((f64(numbers_x1_436) - f64(numbers_x0_434)),(f64(numbers_y1_437) - f64(numbers_y0_435)));
return NaN;}
function numbers_fn446(numbers_x0_447:f64=NaN,numbers_y0_448:f64=NaN,numbers_x1_449:f64=NaN,numbers_y1_450:f64=NaN):f64{return atan2((f64(numbers_y1_450) - f64(numbers_y0_448)),(f64(numbers_x1_449) - f64(numbers_x0_447)));
return NaN;}
function color_fn456(color_list_457:Array<f64>=changetype<Array<f64>>(0)):Array<f64>{return $array9066((color_list_457)!,hex);
return changetype<Array<f64>>(0);}
function shape_bolt_459(shape_r_477:Record468=changetype<Record468>(0),shape_x0_478:f64=NaN,shape_y0_479:f64=NaN,shape_x1_480:f64=NaN,shape_y1_481:f64=NaN,$arg5:Record473=$object9067()):Array<Array<f64>|null>{const $bind9068:Record473=$arg5;let shape_jag_483:f64=(isNaN($bind9068.v_jag)?0.22:$bind9068.v_jag);let shape_depth_485:f64=(isNaN($bind9068.v_depth)?5.0:$bind9068.v_depth);let shape_pts_487:Array<Array<f64>|null>=[[shape_x0_478,shape_y0_479],[shape_x1_480,shape_y1_481]];
{let shape_d_489:f64=0.0;for(;(shape_d_489 < f64(shape_depth_485));shape_d_489++){let shape_next_491:Array<Array<f64>|null>=[$get9069(shape_pts_487,0.0)];
{let shape_i_493:f64=1.0;for(;(shape_i_493 < f64(shape_pts_487.length));shape_i_493++){const $bind9071:Array<f64>|null=$get9070(shape_pts_487,(f64(shape_i_493) - f64(1.0)));let shape_ax_496:f64=$bind9071![0];let shape_ay_498:f64=$bind9071![1];const $bind9073:Array<f64>|null=$get9072(shape_pts_487,shape_i_493);let shape_bx_501:f64=$bind9073![0];let shape_by_503:f64=$bind9073![1];let shape_dx_505:f64=(f64(shape_bx_501) - f64(shape_ax_496));let shape_dy_507:f64=(f64(shape_by_503) - f64(shape_ay_498));let shape_L_509:f64=hypot(shape_dx_505,shape_dy_507);
let shape_off_511:f64=(f64((f64(((f64((f64(shape_r_477.v_next()) * f64(2.0))) - f64(1.0)))) * f64(shape_jag_483))) * f64(shape_L_509));
$push9077(shape_next_491,[(f64((f64(((f64(shape_ax_496) + f64(shape_bx_501)))) / f64(2.0))) + f64((f64(((f64(-(shape_dy_507)) / f64((($logical9074=shape_L_509,truth($logical9074)?$logical9074:1.0)))))) * f64(shape_off_511)))),(f64((f64(((f64(shape_ay_498) + f64(shape_by_503)))) / f64(2.0))) + f64((f64(((f64(shape_dx_505) / f64((($logical9075=shape_L_509,truth($logical9075)?$logical9075:1.0)))))) * f64(shape_off_511))))],$get9076(shape_pts_487,shape_i_493));}}
(shape_pts_487 = shape_next_491);}}
return shape_pts_487;
return changetype<Array<Array<f64>|null>>(0);}
function shape_forks_461(shape_r_518:Record468=changetype<Record468>(0),shape_path_519:Array<Array<f64>|null>=changetype<Array<Array<f64>|null>>(0),$arg2:Record514=$object9078()):Array<Array<Array<f64>|null>>{const $bind9079:Record514=$arg2;let shape_count_521:f64=(isNaN($bind9079.v_count)?3.0:$bind9079.v_count);let shape_len_523:f64=(isNaN($bind9079.v_len)?20.0:$bind9079.v_len);let shape_jag_525:f64=(isNaN($bind9079.v_jag)?0.3:$bind9079.v_jag);let shape_spread_527:f64=(isNaN($bind9079.v_spread)?0.9:$bind9079.v_spread);let shape_out_529:Array<Array<Array<f64>|null>>=[];
{let shape_k_531:f64=0.0;for(;(shape_k_531 < f64(shape_count_521));shape_k_531++){let shape_i_533:f64=(f64(1.0) + f64(Math.floor((f64(shape_r_518.v_next()) * f64(((f64(shape_path_519.length) - f64(2.0))))))));const $bind9081:Array<f64>|null=$get9080(shape_path_519,shape_i_533);let shape_x_536:f64=$bind9081![0];let shape_y_538:f64=$bind9081![1];const $bind9083:Array<f64>|null=$get9082(shape_path_519,(f64(shape_i_533) - f64(1.0)));let shape_px_541:f64=$bind9083![0];let shape_py_543:f64=$bind9083![1];
let shape_a_545:f64=(f64(atan2((f64(shape_y_538) - f64(shape_py_543)),(f64(shape_x_536) - f64(shape_px_541)))) + f64((f64((f64((((shape_r_518.v_next() < 0.5)?-(1.0):1.0))) * f64(shape_spread_527))) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))))));
let shape_l_547:f64=(f64(shape_len_523) * f64(((f64(0.4) + f64((f64(0.6) * f64(shape_r_518.v_next())))))));
shape_out_529.push(shape_bolt_459(shape_r_518,shape_x_536,shape_y_538,(f64(shape_x_536) + f64((f64(cos(shape_a_545)) * f64(shape_l_547)))),(f64(shape_y_538) + f64((f64(sin(shape_a_545)) * f64(shape_l_547)))),$object9084(shape_jag_525,3.0)));}}
return shape_out_529;
return changetype<Array<Array<Array<f64>|null>>>(0);}
function shape_star_463(shape_cx_557:f64=NaN,shape_cy_558:f64=NaN,shape_r0_559:f64=NaN,shape_r1_560:f64=NaN,shape_n_561:f64=5.0,shape_rot_562:f64=(f64(-(Math.PI)) / f64(2.0))):Array<Array<f64>>{let shape_pts_564:Array<Array<f64>>=[];
{let shape_i_566:f64=0.0;for(;(shape_i_566 < f64((f64(shape_n_561) * f64(2.0))));shape_i_566++){let shape_a_568:f64=(f64(shape_rot_562) + f64((f64(((f64(shape_i_566) * f64(Math.PI)))) / f64(shape_n_561))));let shape_r_570:f64=(truth((f64(shape_i_566) % f64(2.0)))?shape_r0_559:shape_r1_560);
shape_pts_564.push([(f64(shape_cx_557) + f64((f64(cos(shape_a_568)) * f64(shape_r_570)))),(f64(shape_cy_558) + f64((f64(sin(shape_a_568)) * f64(shape_r_570))))]);}}
return shape_pts_564;
return changetype<Array<Array<f64>>>(0);}
function shape_ngon_465($arg0:f64=NaN,$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=6.0,$arg4:f64=0.0):Array<Array<f64>>{shape_cx_579=$arg0;shape_cy_580=$arg1;shape_r_581=$arg2;shape_n_582=$arg3;shape_rot_583=$arg4;return $from9089(shape_n_582,shape_fn588);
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
let support_R_707:Array<f64>=$array9091((support_ramp_705)!,hex);let support_n_709:f64=support_R_707.length;
{let support_i_711:f64=0.0;for(;(support_i_711 < f64(8.0));support_i_711++){let support_an_713:f64=(f64(((f64(support_i_711) * f64(Math.PI)))) / f64(4.0));let support_len_715:f64=(((f64(support_i_711) % f64(4.0)) == 0.0)?support_L_703:(((f64(support_i_711) % f64(2.0)) == 0.0)?(f64(support_L_703) * f64(0.6)):(f64(support_L_703) * f64(0.3))));let support_ca_717:f64=cos(support_an_713);let support_sa_719:f64=sin(support_an_713);
{let support_d_721:f64=0.0;for(;(support_d_721 <= f64(support_len_715));(support_d_721 += 0.5)){let support_u_723:f64=(f64(support_d_721) / f64(support_len_715));
support_p_700.dot((f64(support_x_701) + f64((f64(support_ca_717) * f64(support_d_721)))),(f64(support_y_702) + f64((f64(support_sa_719) * f64(support_d_721)))),((support_u_723 < f64(0.35))?WHITE:((support_u_723 < f64(0.7))?$get9092(support_R_707,(f64(support_n_709) - f64(2.0))):$get9093(support_R_707,(f64(support_n_709) - f64(3.0))))),((support_u_723 < f64(0.6))?1.0:(f64((f64((f64(support_k_704) * f64(1.5))) * f64(((f64(1.0) - f64(support_u_723)))))) + f64(0.2))));}}}}}
function support_band_609(support_p_736:Writer=changetype<Writer>(0),support_cx_737:f64=NaN,support_cy_738:f64=NaN,support_r_739:f64=NaN,support_sy_740:f64=NaN,support_th_741:f64=NaN,support_k_742:f64=NaN,support_ramp_743:Array<f64>=changetype<Array<f64>>(0),support_keep_744:((a0:f64)=>bool)=support_fn747,support_hot_748:bool=false):void{if(($logical9094=(support_r_739 <= f64(0.0)),$logical9094?true:(support_k_742 <= f64(0.0))))return;
let support_R_750:Array<f64>=$array9095((support_ramp_743)!,hex);let support_n_752:f64=support_R_750.length;
{let support_j_754:f64=0.0;let support_m_756:f64=Math.ceil((f64((f64(support_r_739) * f64(TAU))) * f64(1.2)));for(;(support_j_754 < f64(support_m_756));support_j_754++){let support_ang_758:f64=(f64(((f64(support_j_754) / f64(support_m_756)))) * f64(TAU));let support_ca_760:f64=cos(support_ang_758);let support_sa_762:f64=sin(support_ang_758);
if(!(support_keep_744(support_ang_758)))continue;
{let support_o_764:f64=support_th_741;for(;(support_o_764 >= f64(0.0));(support_o_764 -= 0.5)){let support_u_766:f64=(f64(support_o_764) / f64(support_th_741));let support_c_768:f64=((support_u_766 < f64(0.15))?((support_hot_748?WHITE:$get9096(support_R_750,(f64(support_n_752) - f64(1.0))))):((support_u_766 < f64(0.4))?$get9097(support_R_750,(f64(support_n_752) - f64(2.0))):((support_u_766 < f64(0.7))?$get9098(support_R_750,(f64(support_n_752) - f64(3.0))):$get9099(support_R_750,(f64(support_n_752) - f64(4.0))))));
support_p_736.dot((f64(support_cx_737) + f64((f64(support_ca_760) * f64(((f64(support_r_739) - f64(support_o_764))))))),(f64(support_cy_738) + f64((f64((f64(support_sa_762) * f64(((f64(support_r_739) - f64(support_o_764)))))) * f64(support_sy_740)))),support_c_768,(f64(support_k_742) * f64((((support_u_766 < f64(0.4))?1.2:(f64(1.15) - f64(support_u_766)))))));}}}}}
function support_fn747($arg0:f64=NaN):bool{return true;
return false;}
function support_crystal_611(support_p_779:Writer=changetype<Writer>(0),$arg1:f64=NaN,$arg2:f64=NaN,$arg3:f64=NaN,$arg4:f64=NaN,$arg5:f64=NaN,support_ramp_785:Array<f64>=changetype<Array<f64>>(0),support_opts_786:Record3409=$object9100()):void{support_x_780=$arg1;support_base_781=$arg2;support_h_782=$arg3;support_w_783=$arg4;support_lean_784=$arg5;if((support_h_782 < f64(1.5)))return;
support_R_788=$array9101((support_ramp_785)!,hex);support_n_790=support_R_788.length;let support_C_792:((a0:f64)=>f64)=support_fn796;
let support_a_799:f64=($nullish9102=support_opts_786.v_a,(isNaN($nullish9102)?1.0:$nullish9102));let support_top_801:f64=(f64(support_base_781) - f64(support_h_782));let support_ridge0_803:f64=(f64(support_x_780) - f64((f64(support_w_783) * f64(0.14))));let support_glint_805:f64=($nullish9103=support_opts_786.v_glint,(isNaN($nullish9103)?-(1.0):$nullish9103));
let support_inside_807:((a0:f64,a1:f64)=>bool)=support_fn812;
{let support_py_818:f64=(f64(Math.floor(support_top_801)) - f64(1.0));for(;(support_py_818 < f64(Math.ceil(support_base_781)));support_py_818++){let support_px_820:f64=Math.floor((f64((f64((f64(support_x_780) - f64((f64(support_w_783) / f64(2.0))))) - f64(Math.abs(support_lean_784)))) - f64(2.0)));for(;(support_px_820 <= f64(Math.ceil((f64((f64((f64(support_x_780) + f64((f64(support_w_783) / f64(2.0))))) + f64(Math.abs(support_lean_784)))) + f64(2.0)))));support_px_820++){if(!(support_inside_807(support_px_820,support_py_818))){if(($logical9107=($logical9105=($logical9104=support_inside_807((f64(support_px_820) - f64(1.0)),support_py_818),$logical9104?true:support_inside_807((f64(support_px_820) + f64(1.0)),support_py_818)),$logical9105?true:support_inside_807(support_px_820,(f64(support_py_818) + f64(1.0)))),$logical9107?true:(($logical9106=support_inside_807(support_px_820,(f64(support_py_818) - f64(1.0))),$logical9106?(support_py_818 < f64((f64(support_base_781) - f64(1.0)))):false))))support_p_779.dot(support_px_820,support_py_818,$get9108(support_R_788,0.0),support_a_799);
continue;}
if(truth(support_opts_786.v_white)){support_p_779.dot(support_px_820,support_py_818,WHITE,support_a_799);
continue;}
let support_u_822:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_818) + f64(0.5))))))) / f64(support_h_782));let support_rx_824:f64=(f64(support_ridge0_803) + f64((f64(((f64((f64(support_x_780) + f64(support_lean_784))) - f64(support_ridge0_803)))) * f64(support_u_822))));let support_c_826:f64=(f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_822))));let support_hw_828:f64=(f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_822)))))) + f64(0.35));let support_fx_830:f64=(f64(support_px_820) + f64(0.5));
let support_col_832:f64=((support_u_822 > f64(0.9))?WHITE:((Math.abs((f64(support_fx_830) - f64(support_rx_824))) < f64(0.55))?support_C_792(1.0):((support_fx_830 < f64(support_rx_824))?((((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))) < f64(1.0))?support_C_792(1.0):(((f64(((f64(support_fx_830) - f64(((f64(support_c_826) - f64(support_hw_828))))))) / f64(Math.max(1.0,(f64(support_rx_824) - f64(((f64(support_c_826) - f64(support_hw_828)))))))) > f64(0.55))?support_C_792(2.0):support_C_792(3.0)))):(((f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_fx_830)) < f64(1.2))?support_C_792(Math.min((f64(support_n_790) - f64(2.0)),6.0)):(((f64(((f64(support_fx_830) - f64(support_rx_824)))) / f64(Math.max(1.0,(f64((f64(support_c_826) + f64(support_hw_828))) - f64(support_rx_824))))) > f64(0.5))?support_C_792(5.0):support_C_792(4.0))))));
if(($logical9109=(support_glint_805 >= f64(0.0)),$logical9109?(support_fx_830 <= f64((f64(support_rx_824) + f64(0.6)))):false)){let support_g_834:f64=Math.abs((f64(support_u_822) - f64(support_glint_805)));
if((support_g_834 < f64(0.05)))(support_col_832 = WHITE);else if((support_g_834 < f64(0.1)))(support_col_832 = support_C_792(1.0));}
support_p_779.dot(support_px_820,support_py_818,support_col_832,support_a_799);}}}}
function support_fn796(support_i_797:f64=NaN):f64{return $get9110(support_R_788,Math.max(0.0,(f64((f64(support_n_790) - f64(1.0))) - f64(support_i_797))));
return NaN;}
function support_fn812(support_px_813:f64=NaN,support_py_814:f64=NaN):bool{let support_u_816:f64=(f64(((f64(support_base_781) - f64(((f64(support_py_814) + f64(0.5))))))) / f64(support_h_782));
return ($logical9112=($logical9111=(support_u_816 >= f64(0.0)),$logical9111?(support_u_816 <= f64(1.0)):false),$logical9112?(Math.abs((f64((f64(support_px_813) + f64(0.5))) - f64(((f64(support_x_780) + f64((f64(support_lean_784) * f64(support_u_816)))))))) <= f64((f64((f64(((f64(support_w_783) / f64(2.0)))) * f64(((f64(1.0) - f64(support_u_816)))))) + f64(0.35)))):false);
return false;}
function shared_fn846(shared_t_847:f64=NaN,shared_D_848:f64=NaN,shared_seed_849:f64=1.0):f64{return wrap((f64(shared_t_847) + f64((f64((f64(((f64(shared_seed_849) - f64(1.0)))) * f64(0.618))) * f64(shared_D_848)))),shared_D_848);
return NaN;}
function shared_fn857(shared_age_858:f64=NaN,shared_hz_859:f64=NaN,shared_damp_860:f64=NaN):f64{return (((shared_age_858 < f64(0.0))?0.0:(f64(exp((f64(-(shared_age_858)) * f64(shared_damp_860)))) * f64(cos((f64((f64(shared_age_858) * f64(shared_hz_859))) * f64(TAU)))))));
return NaN;}
function shared_toss_836(shared_x_871:f64=NaN,shared_y_872:f64=NaN,shared_vx_873:f64=NaN,shared_vy_874:f64=NaN,shared_age_875:f64=NaN,shared_g_876:f64=NaN,shared_floor_877:f64=0.0):Record3885{let shared_tl_879:f64=((shared_g_876 > f64(0.0))?(f64(((f64(-(shared_vy_874)) + f64(Math.sqrt(Math.max(0.0,(f64((f64(shared_vy_874) * f64(shared_vy_874))) + f64((f64((f64(2.0) * f64(shared_g_876))) * f64(((f64(shared_floor_877) - f64(shared_y_872))))))))))))) / f64(shared_g_876)):Infinity);
if((shared_age_875 < f64(shared_tl_879)))return $object9113((f64(shared_x_871) + f64((f64(shared_vx_873) * f64(shared_age_875)))),(f64((f64(shared_y_872) + f64((f64(shared_vy_874) * f64(shared_age_875))))) + f64((f64((f64((f64(0.5) * f64(shared_g_876))) * f64(shared_age_875))) * f64(shared_age_875)))),shared_vx_873,(f64(shared_vy_874) + f64((f64(shared_g_876) * f64(shared_age_875)))),false,shared_tl_879,(f64(shared_x_871) + f64((f64(shared_vx_873) * f64(shared_tl_879)))));
return $object9114((f64(shared_x_871) + f64((f64(shared_vx_873) * f64(shared_tl_879)))),shared_floor_877,0.0,0.0,true,shared_tl_879,(f64(shared_x_871) + f64((f64(shared_vx_873) * f64(shared_tl_879)))));
return changetype<Record3885>(0);}
function shared_fn1002(shared_x_1003:f64=NaN,shared_y_1004:f64=NaN,shared_o_1005:Record4014=changetype<Record4014>(0)):f64{let shared_nx_1007:f64=(f64(((f64(shared_x_1003) - f64(shared_cx_991)))) / f64(shared_rx_993));let shared_ny_1009:f64=(f64(((f64(shared_y_1004) - f64(shared_cy_992)))) / f64(shared_ry_994));
if(((f64((f64(shared_nx_1007) * f64(shared_nx_1007))) + f64((f64(shared_ny_1009) * f64(shared_ny_1009)))) > f64(1.0)))return 0.0;
(shared_o_1005.v_a = shared_a_996);
return shared_c_995;
return NaN;}
function shared_fn1032(shared_x_1033:f64=NaN,shared_y_1034:f64=NaN,shared_o_1035:Record4014=changetype<Record4014>(0)):f64{let shared_nx_1037:f64=(f64(((f64(shared_x_1033) - f64(shared_cx_1021)))) / f64(shared_rx_1023));let shared_ny_1039:f64=(f64(((f64(shared_y_1034) - f64(shared_cy_1022)))) / f64(shared_ry_1024));
if(((f64((f64(shared_nx_1037) * f64(shared_nx_1037))) + f64((f64(shared_ny_1039) * f64(shared_ny_1039)))) > f64(1.0)))return 0.0;
(shared_o_1035.v_a = shared_a_1026);
return shared_c_1025(shared_nx_1037,shared_ny_1039);
return NaN;}
function shared_fn1124(shared_px_1125:f64=NaN,shared_py_1126:f64=NaN,shared_o_1127:Record4014=changetype<Record4014>(0)):f64{let shared_d_1129:f64=(f64(hypot((f64(shared_px_1125) - f64(shared_x_1116)),(f64(shared_py_1126) - f64(shared_y_1118)))) / f64(shared_rr_1114));
(shared_o_1127.v_a = shared_a_1094);
return ((shared_d_1129 > f64(1.0))?0.0:shared_c_1093);
return NaN;}
function shared_fn1172(shared_px_1173:f64=NaN,shared_py_1174:f64=NaN,shared_o_1175:Record4014=changetype<Record4014>(0)):f64{let shared_d_1177:f64=(f64(hypot((f64(shared_px_1173) - f64(shared_x_1164)),(f64(shared_py_1174) - f64(shared_y_1166)))) / f64(shared_rr_1162));
(shared_o_1175.v_a = shared_a_1142);
return ((shared_d_1177 > f64(1.0))?0.0:shared_c_1141);
return NaN;}
function shared_fn1220(shared_px_1221:f64=NaN,shared_py_1222:f64=NaN,shared_o_1223:Record4014=changetype<Record4014>(0)):f64{let shared_d_1225:f64=(f64(hypot((f64(shared_px_1221) - f64(shared_x_1212)),(f64(shared_py_1222) - f64(shared_y_1214)))) / f64(shared_rr_1210));
(shared_o_1223.v_a = shared_a_1190);
return ((shared_d_1225 > f64(1.0))?0.0:shared_c_1189(shared_u_1208,shared_d_1225));
return NaN;}
function shared_fn1268(shared_px_1269:f64=NaN,shared_py_1270:f64=NaN,shared_o_1271:Record4014=changetype<Record4014>(0)):f64{let shared_d_1273:f64=(f64(hypot((f64(shared_px_1269) - f64(shared_x_1260)),(f64(shared_py_1270) - f64(shared_y_1262)))) / f64(shared_rr_1258));
(shared_o_1271.v_a = shared_a_1238);
return ((shared_d_1273 > f64(1.0))?0.0:shared_c_1237(shared_u_1256,shared_d_1273));
return NaN;}
function shared_fn1305(shared_x_1306:f64=NaN,shared_y_1307:f64=NaN,shared_o_1308:Record4014=changetype<Record4014>(0)):f64{let shared_inside_1310:bool=false;
{let shared_i_1312:f64=0.0;let shared_j_1314:f64=(f64(shared_n_1299) - f64(1.0));for(;(shared_i_1312 < f64(shared_n_1299));(shared_j_1314 = shared_i_1312++)){const $bind9116:Array<f64>|null=$get9115(shared_pts_1282,shared_i_1312);let shared_xi_1317:f64=$bind9116![0];let shared_yi_1319:f64=$bind9116![1];const $bind9118:Array<f64>|null=$get9117(shared_pts_1282,shared_j_1314);let shared_xj_1322:f64=$bind9118![0];let shared_yj_1324:f64=$bind9118![1];
if(($logical9119=((shared_yi_1319 > f64(shared_y_1307)) != (shared_yj_1324 > f64(shared_y_1307))),$logical9119?(shared_x_1306 < f64((f64((f64(((f64(((f64(shared_xj_1322) - f64(shared_xi_1317)))) * f64(((f64(shared_y_1307) - f64(shared_yi_1319))))))) / f64(((f64(shared_yj_1324) - f64(shared_yi_1319)))))) + f64(shared_xi_1317)))):false))(shared_inside_1310 = !(shared_inside_1310));}}
(shared_o_1308.v_a = shared_a_1284);
return (shared_inside_1310?(shared_c_1283):0.0);
return NaN;}
function shared_fn1356(shared_x_1357:f64=NaN,shared_y_1358:f64=NaN,shared_o_1359:Record4014=changetype<Record4014>(0)):f64{let shared_inside_1361:bool=false;
{let shared_i_1363:f64=0.0;let shared_j_1365:f64=(f64(shared_n_1350) - f64(1.0));for(;(shared_i_1363 < f64(shared_n_1350));(shared_j_1365 = shared_i_1363++)){const $bind9121:Array<f64>|null=$get9120(shared_pts_1333,shared_i_1363);let shared_xi_1368:f64=$bind9121![0];let shared_yi_1370:f64=$bind9121![1];const $bind9123:Array<f64>|null=$get9122(shared_pts_1333,shared_j_1365);let shared_xj_1373:f64=$bind9123![0];let shared_yj_1375:f64=$bind9123![1];
if(($logical9124=((shared_yi_1370 > f64(shared_y_1358)) != (shared_yj_1375 > f64(shared_y_1358))),$logical9124?(shared_x_1357 < f64((f64((f64(((f64(((f64(shared_xj_1373) - f64(shared_xi_1368)))) * f64(((f64(shared_y_1358) - f64(shared_yi_1370))))))) / f64(((f64(shared_yj_1375) - f64(shared_yi_1370)))))) + f64(shared_xi_1368)))):false))(shared_inside_1361 = !(shared_inside_1361));}}
(shared_o_1359.v_a = shared_a_1335);
return (shared_inside_1361?(shared_c_1334(shared_x_1357,shared_y_1358)):0.0);
return NaN;}
function shared_fn1413(shared_ch_1414:string=""):f64{return (isNaN($get9126(shared_pal_1387,shared_ch_1414))?0.0:hex($get9127(shared_pal_1387,shared_ch_1414)));
return NaN;}
function shared_fn1433(shared_x_1434:f64=NaN,shared_y_1435:f64=NaN,$arg2:Record4014=changetype<Record4014>(0)):f64{let shared_dx_1437:f64=(f64(shared_x_1434) - f64(shared_X_1388));let shared_dy_1439:f64=(f64(shared_y_1435) - f64(shared_Y_1389));let shared_u_1441:f64=(f64(((f64((f64(shared_dx_1437) * f64(shared_cs_1424))) + f64((f64(shared_dy_1439) * f64(shared_sn_1426)))))) / f64(shared_sx_1395));let shared_v_1443:f64=(f64(((f64((f64(-(shared_dx_1437)) * f64(shared_sn_1426))) + f64((f64(shared_dy_1439) * f64(shared_cs_1424)))))) / f64(shared_sy_1397));
let shared_q_1445:f64=Math.floor((f64(shared_ax_1391) + f64(shared_u_1441)));let shared_r_1447:f64=Math.floor((f64(shared_ay_1393) + f64(shared_v_1443)));
if(($logical9130=($logical9129=($logical9128=(shared_q_1445 < f64(0.0)),$logical9128?true:(shared_r_1447 < f64(0.0))),$logical9129?true:(shared_q_1445 >= f64(shared_W_1405))),$logical9130?true:(shared_r_1447 >= f64(shared_H_1403))))return 0.0;
if(shared_flip_1401)(shared_q_1445 = (f64((f64(shared_W_1405) - f64(1.0))) - f64(shared_q_1445)));
let shared_ch_1449:string=$get9131(shared_rows_1386,shared_r_1447)[i32(shared_q_1445)];
return (($logical9132=(shared_ch_1449 == "."),$logical9132?true:(shared_ch_1449 == " "))?0.0:shared_col_1409(shared_ch_1449));
return NaN;}
function shared_shadow_838(shared_p_1661:Writer=changetype<Writer>(0),shared_cx_1662:f64=NaN,shared_cy_1663:f64=NaN,shared_rx_1664:f64=NaN,shared_ry_1665:f64=NaN,shared_c_1666:f64=NaN,shared_a_1667:f64=NaN):void{if(($logical9134=($logical9133=(shared_rx_1664 <= f64(0.0)),$logical9133?true:(shared_ry_1665 <= f64(0.0))),$logical9134?true:(shared_a_1667 <= f64(0.0))))return;
{let shared_y_1669:f64=Math.floor((f64(shared_cy_1663) - f64(shared_ry_1665)));for(;(shared_y_1669 <= f64(Math.ceil((f64(shared_cy_1663) + f64(shared_ry_1665)))));shared_y_1669++){let shared_x_1671:f64=Math.floor((f64(shared_cx_1662) - f64(shared_rx_1664)));for(;(shared_x_1671 <= f64(Math.ceil((f64(shared_cx_1662) + f64(shared_rx_1664)))));shared_x_1671++){let shared_d_1673:f64=(f64(pow(((f64(((f64((f64(shared_x_1671) + f64(0.5))) - f64(shared_cx_1662)))) / f64(shared_rx_1664))),2.0)) + f64(pow(((f64(((f64((f64(shared_y_1669) + f64(0.5))) - f64(shared_cy_1663)))) / f64(shared_ry_1665))),2.0)));
if((shared_d_1673 < f64(1.0)))shared_p_1661.blend(shared_x_1671,shared_y_1669,shared_c_1666,(f64(shared_a_1667) * f64(pow(((f64(1.0) - f64(shared_d_1673))),0.7))));}}}}
function scene_pose_1675(scene_t_1718:f64=NaN):Record1758{let scene_by_1720:f64=0.0;let scene_rot_1722:f64=0.0;let scene_sq_1724:f64=0.0;let scene_leg_1726:f64=0.0;let scene_throat_1728:f64=0.0;let scene_shut_1730:f64=0.0;
let scene_age_1732:f64=wrap((f64(scene_t_1718) - f64(scene_T_LAND_1695)),scene_D_1685);
{const $items9135=[[0.05,0.45],[0.5,0.85],[1.75,1.95]];for(let $i9136:i32=0;$i9136<$items9135.length;$i9136++){const $bind9137:Array<f64>=$items9135[$i9136];let scene_a_1735:f64=$bind9137[0];let scene_b_1737:f64=$bind9137[1];if(($logical9138=(scene_t_1718 > f64(scene_a_1735)),$logical9138?(scene_t_1718 < f64(scene_b_1737)):false))(scene_throat_1728 = (f64(pow(sin((f64(Math.PI) * f64(((f64(((f64(scene_t_1718) - f64(scene_a_1735)))) / f64(((f64(scene_b_1737) - f64(scene_a_1735))))))))),0.7)) * f64((((scene_a_1735 > f64(1.0))?0.6:1.0)))));}}
if(($logical9139=(scene_t_1718 > f64(0.88)),$logical9139?(scene_t_1718 < f64(0.95)):false))(scene_shut_1730 = 1.0);
if(($logical9140=(scene_t_1718 >= f64(scene_T_CROUCH_1691)),$logical9140?(scene_t_1718 < f64(scene_T_UP_1693)):false)){let scene_u_1739:f64=ease_inOutSine(numbers_seg_397(scene_t_1718,scene_T_CROUCH_1691,scene_T_UP_1693));
(scene_sq_1724 = (f64(-(0.18)) * f64(scene_u_1739)));
(scene_rot_1722 = (f64(-(0.12)) * f64(scene_u_1739)));}else if(($logical9141=(scene_t_1718 >= f64(scene_T_UP_1693)),$logical9141?(scene_t_1718 < f64(scene_T_LAND_1695)):false)){let scene_q_1741:f64=(f64(((f64(scene_t_1718) - f64(scene_T_UP_1693)))) / f64(((f64(scene_T_LAND_1695) - f64(scene_T_UP_1693)))));
(scene_by_1720 = (f64((f64((f64(-(scene_HOP_1703)) * f64(4.0))) * f64(scene_q_1741))) * f64(((f64(1.0) - f64(scene_q_1741))))));
(scene_rot_1722 = lerp(0.42,-(0.25),scene_q_1741));
(scene_sq_1724 = lerp(0.18,0.02,Math.min(1.0,(f64(scene_q_1741) * f64(2.0)))));
(scene_leg_1726 = ((scene_q_1741 < f64(0.75))?1.0:(f64(1.0) - f64((f64(((f64(scene_q_1741) - f64(0.75)))) / f64(0.25))))));}else {(scene_sq_1724 = (f64(-(0.24)) * f64(shared_spring_851(scene_age_1732,2.4,6.5))));
(scene_rot_1722 = (f64(-(0.08)) * f64(exp((f64(-(scene_age_1732)) * f64(6.0))))));}
return $object9142(scene_by_1720,scene_rot_1722,scene_sq_1724,scene_leg_1726,scene_throat_1728,scene_shut_1730,($logical9143=(scene_t_1718 >= f64(scene_T_UP_1693)),$logical9143?(scene_t_1718 < f64(scene_T_LAND_1695)):false));
return changetype<Record1758>(0);}
function scene_fly_1677(scene_t_1746:f64=NaN):Array<f64>|null{if(($logical9144=(scene_t_1746 > f64(scene_T_SNAP_1697)),$logical9144?(scene_t_1746 < f64(scene_T_BACK_1699)):false))return null;
let scene_a_1748:f64=(f64((f64(((f64(scene_t_1746) / f64(scene_D_1685)))) * f64(TAU))) * f64(3.0));let scene_home_1750:Array<f64>|null=[(f64(16.0) + f64((f64(6.0) * f64(sin(scene_a_1748))))),(f64(-(40.0)) + f64((f64(3.0) * f64(sin((f64(2.0) * f64(scene_a_1748)))))))];
let scene_inn_1752:f64=wrap((f64(scene_t_1746) - f64(scene_T_BACK_1699)),scene_D_1685);
if((scene_inn_1752 < f64(0.45))){let scene_u_1754:f64=ease_outCubic((f64(scene_inn_1752) / f64(0.45)));
return [lerp(-(52.0),$get9145(scene_home_1750,0.0),scene_u_1754),(f64(lerp(-(46.0),$get9146(scene_home_1750,1.0),scene_u_1754)) + f64((f64(sin((f64(scene_inn_1752) * f64(30.0)))) * f64(1.5))))];}
return scene_home_1750;
return changetype<Array<f64>>(0);}
function scene_frog_1679(scene_g_1763:Record1755=changetype<Record1755>(0),$arg1:Array<f64>=changetype<Array<f64>>(0),$arg2:Array<f64>=changetype<Array<f64>>(0),$arg3:Record1758=changetype<Record1758>(0),scene_t_1767:f64=NaN):void{scene_C_1764=$arg1;scene_Bl_1765=$arg2;scene_Pz_1766=$arg3;scene_g_1763.clear();
scene_cs_1769=cos(scene_Pz_1766.v_rot);scene_sn_1771=sin(scene_Pz_1766.v_rot);scene_sx_1773=(f64(1.0) + f64((f64(scene_Pz_1766.v_sq) * f64(-(0.6)))));scene_sy_1775=(f64(1.0) + f64(scene_Pz_1766.v_sq));
scene_local_1777=scene_fn1782;
scene_inBody_1790=scene_fn1795;
scene_inEye_1799=scene_fn1804;
scene_lit_1808=scene_fn1814;
scene_g_1763.shade(-(15.0),-(22.0),15.0,1.0,scene_fn1822);
let scene_legs_1840:Array<Array<Array<f64>|null>>=[];
if((scene_Pz_1766.v_leg < f64(0.5))){scene_g_1763.ellipse_F(-(7.5),(f64(-(4.5)) + f64((f64(((f64(1.0) - f64(scene_sy_1775)))) * f64(3.0)))),5.0,3.6,scene_fn1845);
scene_legs_1840.push([[-(4.0),-(1.5)],[-(9.0),-(1.0)],[-(3.0),-(0.5)],[4.0,-(0.5)]]);}else {let scene_ex_1849:f64=(f64(-(8.0)) - f64((f64(10.0) * f64(scene_Pz_1766.v_leg))));let scene_ey_1851:f64=(f64(4.0) + f64((f64(6.0) * f64(scene_Pz_1766.v_leg))));
scene_legs_1840.push([[-(6.0),-(5.0)],[-(10.0),0.0],[scene_ex_1849,scene_ey_1851],[(f64(scene_ex_1849) - f64(5.0)),(f64(scene_ey_1851) + f64(2.0))]]);}
{const $items9149=scene_legs_1840;for(let $i9150:i32=0;$i9150<$items9149.length;$i9150++){let scene_L_1853:Array<Array<f64>|null>=$items9149[$i9150];{scene_g_1763.tube_FF(scene_L_1853,scene_fn1857,scene_fn1863);
const $bind9152:Array<f64>|null=$get9151(scene_L_1853,(f64(scene_L_1853.length) - f64(1.0)));let scene_fx_1868:f64=$bind9152![0];let scene_fy_1870:f64=$bind9152![1];const $bind9154:Array<f64>|null=$get9153(scene_L_1853,(f64(scene_L_1853.length) - f64(2.0)));let scene_px_1873:f64=$bind9154![0];let scene_py_1875:f64=$bind9154![1];let scene_dx_1877:f64=(f64(scene_fx_1868) - f64(scene_px_1873));let scene_dy_1879:f64=(f64(scene_fy_1870) - f64(scene_py_1875));let scene_l_1881:f64=($logical9155=hypot(scene_dx_1877,scene_dy_1879),truth($logical9155)?$logical9155:1.0);
{const $items9156=[-(1.0),0.0,1.0];for(let $i9157:i32=0;$i9157<$items9156.length;$i9157++){let scene_k_1883:f64=$items9156[$i9157];scene_g_1763.line_N(scene_fx_1868,scene_fy_1870,(f64((f64(scene_fx_1868) + f64((f64(((f64(scene_dx_1877) / f64(scene_l_1881)))) * f64(2.0))))) - f64((f64((f64(((f64(scene_dy_1879) / f64(scene_l_1881)))) * f64(scene_k_1883))) * f64(1.6)))),(f64((f64(scene_fy_1870) + f64((f64(((f64(scene_dy_1879) / f64(scene_l_1881)))) * f64(2.0))))) + f64((f64((f64(((f64(scene_dx_1877) / f64(scene_l_1881)))) * f64(scene_k_1883))) * f64(1.6)))),$get9158(scene_C_1764,3.0));}}}}}
if(!(truth(scene_Pz_1766.v_shut))){const $bind9159:Array<f64>=[4.6,-(14.4)];let scene_gx_1886:f64=$bind9159[0];let scene_gy_1888:f64=$bind9159[1];let scene_X_1890:f64=(f64((f64(scene_gx_1886) * f64(scene_cs_1769))) - f64((f64((f64(((f64(scene_gy_1888) + f64(7.0)))) * f64(scene_sn_1771))) * f64(1.0))));let scene_Y_1892:f64=(f64((f64((f64(scene_gx_1886) * f64(scene_sn_1771))) + f64((f64(((f64(scene_gy_1888) + f64(7.0)))) * f64(scene_cs_1769))))) - f64(7.0));
scene_g_1763.set(scene_X_1890,scene_Y_1892,$get9160(scene_C_1764,6.0));}
{let scene_u_1894:f64=3.0;for(;(scene_u_1894 <= f64(11.0));scene_u_1894++){let scene_v_1896:f64=(f64(-(7.8)) + f64((f64(((f64(scene_u_1894) - f64(3.0)))) * f64(0.05))));let scene_X_1898:f64=(f64((f64(((f64(scene_u_1894) * f64(scene_sx_1773)))) * f64(scene_cs_1769))) - f64((f64(((f64(((f64(scene_v_1896) + f64(7.0)))) * f64(scene_sy_1775)))) * f64(scene_sn_1771))));let scene_Y_1900:f64=(f64((f64((f64(((f64(scene_u_1894) * f64(scene_sx_1773)))) * f64(scene_sn_1771))) + f64((f64(((f64(((f64(scene_v_1896) + f64(7.0)))) * f64(scene_sy_1775)))) * f64(scene_cs_1769))))) - f64(7.0));
scene_g_1763.set(scene_X_1898,scene_Y_1900,$get9161(scene_C_1764,1.0));}}
let scene_fl_1902:Array<Array<f64>|null>=(scene_Pz_1766.v_air?[[7.0,-(4.0)],[9.0,-(1.0)]]:[[7.0,-(4.0)],[8.0,-(0.5)]]);
scene_g_1763.line_N($get9162($get9163(scene_fl_1902,0.0),0.0),$get9164($get9165(scene_fl_1902,0.0),1.0),$get9166($get9167(scene_fl_1902,1.0),0.0),$get9168($get9169(scene_fl_1902,1.0),1.0),$get9170(scene_C_1764,3.0));
scene_g_1763.set((f64($get9171($get9172(scene_fl_1902,1.0),0.0)) + f64(1.0)),$get9173($get9174(scene_fl_1902,1.0),1.0),$get9175(scene_C_1764,3.0));
scene_g_1763.set((f64($get9176($get9177(scene_fl_1902,1.0),0.0)) - f64(1.0)),$get9178($get9179(scene_fl_1902,1.0),1.0),$get9180(scene_C_1764,3.0));
if((scene_Pz_1766.v_throat > f64(0.05))){let scene_r_1904:f64=(f64(0.8) + f64((f64(2.8) * f64(scene_Pz_1766.v_throat))));let scene_cx_1906:f64=7.0;let scene_cy_1908:f64=(f64(-(5.2)) + f64((f64(scene_r_1904) * f64(0.25))));
scene_g_1763.ellipse_F(scene_cx_1906,scene_cy_1908,(f64(scene_r_1904) * f64(1.1)),scene_r_1904,scene_fn1913,0.9);
scene_g_1763.set((f64(scene_cx_1906) - f64((f64(scene_r_1904) * f64(0.4)))),(f64(scene_cy_1908) - f64((f64(scene_r_1904) * f64(0.45)))),$get9181(scene_C_1764,6.0));}
scene_g_1763.outline_N($get9182(scene_C_1764,0.0));}
function scene_fn1782(scene_x_1783:f64=NaN,scene_y_1784:f64=NaN):Array<f64>{let scene_dx_1786:f64=scene_x_1783;let scene_dy_1788:f64=(f64(scene_y_1784) + f64(7.0));
return [(f64(((f64((f64(scene_dx_1786) * f64(scene_cs_1769))) + f64((f64(scene_dy_1788) * f64(scene_sn_1771)))))) / f64(scene_sx_1773)),(f64((f64(((f64((f64(-(scene_dx_1786)) * f64(scene_sn_1771))) + f64((f64(scene_dy_1788) * f64(scene_cs_1769)))))) / f64(scene_sy_1775))) - f64(7.0))];
return changetype<Array<f64>>(0);}
function scene_fn1795(scene_x_1796:f64=NaN,scene_y_1797:f64=NaN):bool{return ($logical9183=((f64(pow(((f64(((f64(scene_x_1796) + f64(1.0)))) / f64(10.5))),2.0)) + f64(pow(((f64(((f64(scene_y_1797) + f64(7.0)))) / f64(6.0))),2.0))) <= f64(1.0)),$logical9183?true:((f64(pow(((f64(((f64(scene_x_1796) - f64(6.0)))) / f64(6.2))),2.0)) + f64(pow(((f64(((f64(scene_y_1797) + f64(8.6)))) / f64(4.8))),2.0))) <= f64(1.0)));
return false;}
function scene_fn1804(scene_x_1805:f64=NaN,scene_y_1806:f64=NaN):bool{return ((f64(pow(((f64(scene_x_1805) - f64(5.5))),2.0)) + f64(pow(((f64(scene_y_1806) + f64(13.2))),2.0))) <= f64(pow(3.2,2.0)));
return false;}
function scene_fn1814(scene_x_1815:f64=NaN,scene_y_1816:f64=NaN,scene_k_1817:f64=NaN):bool{return scene_inBody_1790((f64(-(4.0)) + f64((f64(((f64(scene_x_1815) + f64(4.0)))) / f64(scene_k_1817)))),(f64(-(13.0)) + f64((f64(((f64(scene_y_1816) + f64(13.0)))) / f64(scene_k_1817)))));
return false;}
function scene_fn1822(scene_x_1823:f64=NaN,scene_y_1824:f64=NaN,$arg2:Record4014=changetype<Record4014>(0)):f64{const $bind9184:Array<f64>=scene_local_1777(scene_x_1823,scene_y_1824);let scene_u_1827:f64=$bind9184[0];let scene_v_1829:f64=$bind9184[1];
if(($logical9185=!(scene_inBody_1790(scene_u_1827,scene_v_1829)),$logical9185?!(scene_inEye_1799(scene_u_1827,scene_v_1829)):false))return 0.0;
if(scene_inEye_1799(scene_u_1827,scene_v_1829)){let scene_d_1831:f64=hypot((f64(scene_u_1827) - f64(5.5)),(f64(scene_v_1829) - f64((f64(13.2) * f64(-(1.0))))));
if(truth(scene_Pz_1766.v_shut))return ((scene_v_1829 < f64(-(13.2)))?$get9186(scene_C_1764,4.0):$get9187(scene_C_1764,3.0));
if(($logical9188=(Math.abs((f64(scene_v_1829) + f64(13.0))) < f64(0.7)),$logical9188?(Math.abs((f64(scene_u_1827) - f64(6.0))) < f64(1.8)):false))return $get9189(scene_C_1764,0.0);
if(($logical9190=(scene_u_1827 < f64(4.7)),$logical9190?(scene_v_1829 < f64(-(14.0))):false))return $get9191(scene_EYE_1705,2.0);
return ((scene_d_1831 < f64(2.4))?$get9192(scene_EYE_1705,1.0):$get9193(scene_EYE_1705,0.0));}
if(($logical9194=(scene_v_1829 > f64(-(5.0))),$logical9194?(scene_u_1827 > f64(-(6.0))):false))return ((scene_v_1829 > f64(-(3.0)))?$get9195(scene_Bl_1765,1.0):$get9196(scene_Bl_1765,2.0));
{const $items9197=[[-(5.0),-(10.0),1.6],[0.0,-(11.5),1.3],[-(8.0),-(7.0),1.2],[3.0,-(12.5),0.9]];for(let $i9198:i32=0;$i9198<$items9197.length;$i9198++){const $bind9199:Array<f64>=$items9197[$i9198];let scene_px_1834:f64=$bind9199[0];let scene_py_1836:f64=$bind9199[1];let scene_r_1838:f64=$bind9199[2];if((hypot((f64(scene_u_1827) - f64(scene_px_1834)),(f64(scene_v_1829) - f64(scene_py_1836))) < f64(scene_r_1838)))return $get9200(scene_C_1764,2.0);}}
if(!(scene_inBody_1790((f64(scene_u_1827) + f64(2.0)),(f64(scene_v_1829) + f64(2.4)))))return $get9201(scene_C_1764,2.0);
return (scene_lit_1808(scene_u_1827,scene_v_1829,0.5)?$get9202(scene_C_1764,5.0):(scene_lit_1808(scene_u_1827,scene_v_1829,0.8)?$get9203(scene_C_1764,4.0):$get9204(scene_C_1764,3.0)));
return NaN;}
function scene_fn1845(scene_nx_1846:f64=NaN,scene_ny_1847:f64=NaN):f64{return ((((f64((f64(scene_nx_1846) * f64(-(0.6)))) + f64((f64(scene_ny_1847) * f64(-(0.8))))) > f64(0.35))?$get9205(scene_C_1764,4.0):((scene_ny_1847 > f64(0.4))?$get9206(scene_C_1764,2.0):$get9207(scene_C_1764,3.0))));
return NaN;}
function scene_fn1857(scene_u_1858:f64=NaN):f64{return lerp(2.0,0.7,scene_u_1858);
return NaN;}
function scene_fn1863(scene_u_1864:f64=NaN,scene_v_1865:f64=NaN):f64{return (((scene_v_1865 > f64(0.55))?$get9208(scene_C_1764,2.0):((scene_u_1864 > f64(0.66))?$get9209(scene_C_1764,3.0):$get9210(scene_C_1764,4.0))));
return NaN;}
function scene_fn1913(scene_nx_1914:f64=NaN,scene_ny_1915:f64=NaN):f64{return ((((f64((f64(scene_nx_1914) * f64(-(0.6)))) + f64((f64(scene_ny_1915) * f64(-(0.8))))) > f64(0.55))?$get9211(scene_Bl_1765,2.0):((scene_ny_1915 > f64(0.5))?$get9212(scene_Bl_1765,1.0):mix($get9213(scene_Bl_1765,2.0),$get9214(scene_C_1764,5.0),0.4))));
return NaN;}
function scene_draw_1681(scene_p_1921:Writer=changetype<Writer>(0),scene_time_1922:f64=NaN,scene_o_1923:Record1999=changetype<Record1999>(0)):void{let scene_t_1925:f64=shared_shift_840(scene_time_1922,scene_D_1685,scene_o_1923.v_seed);let scene_C_1927:Array<f64>=fit(scene_o_1923.v_palette,7.0);let scene_Bl_1929:Array<f64>=fit(scene_o_1923.v_belly,3.0);let scene_Pz_1931:Record1758=scene_pose_1675(scene_t_1925);
let scene_g_1933:Record1755=scene_GRID_1687;
scene_frog_1679(scene_g_1933,scene_C_1927,scene_Bl_1929,scene_Pz_1931,scene_t_1925);
scene_g_1933.draw(scene_p_1921,1.0,0.0,round(scene_Pz_1931.v_by));
let scene_ts_1935:f64=(f64(((f64((f64(scene_t_1925) - f64(scene_T_SNAP_1697))) + f64(0.06)))) / f64(0.14));
if(($logical9215=(scene_ts_1935 > f64(0.0)),$logical9215?(scene_ts_1935 < f64(1.0)):false)){let scene_f_1937:Array<f64>|null=scene_fly_1677((f64(scene_T_SNAP_1697) - f64(0.001)));let scene_e_1939:f64=sin((f64(Math.PI) * f64(scene_ts_1935)));let scene_mx_1941:f64=11.0;let scene_my_1943:f64=(f64(scene_Pz_1931.v_by) - f64(8.0));
let scene_x1_1945:f64=lerp(scene_mx_1941,$get9216(scene_f_1937,0.0),scene_e_1939);let scene_y1_1947:f64=lerp(scene_my_1943,$get9217(scene_f_1937,1.0),scene_e_1939);
scene_p_1921.line(scene_mx_1941,scene_my_1943,scene_x1_1945,scene_y1_1947,scene_TONGUE_1707);
scene_p_1921.line(scene_mx_1941,(f64(scene_my_1943) + f64(1.0)),scene_x1_1945,(f64(scene_y1_1947) + f64(1.0)),mix(scene_TONGUE_1707,$get9218(scene_C_1927,0.0),0.4));
scene_p_1921.circle(scene_x1_1945,scene_y1_1947,1.4,scene_TONGUE_1707);}
let scene_f_1949:Array<f64>|null=scene_fly_1677(scene_t_1925);
if((scene_f_1949!=null)){let scene_flap_1951:bool=(sin((f64(scene_t_1925) * f64(90.0))) > f64(0.0));
scene_p_1921.px($get9219(scene_f_1949,0.0),$get9220(scene_f_1949,1.0),scene_FLY_1709);
scene_p_1921.px((f64($get9221(scene_f_1949,0.0)) + f64(1.0)),$get9222(scene_f_1949,1.0),scene_FLY_1709);
scene_p_1921.dot($get9223(scene_f_1949,0.0),(f64($get9224(scene_f_1949,1.0)) - f64(((scene_flap_1951?1.0:0.0)))),scene_WINGS_1711,0.8);
scene_p_1921.dot((f64($get9225(scene_f_1949,0.0)) + f64(1.0)),(f64($get9226(scene_f_1949,1.0)) - f64(((scene_flap_1951?0.0:1.0)))),scene_WINGS_1711,0.8);
scene_p_1921.glow($get9227(scene_f_1949,0.0),$get9228(scene_f_1949,1.0),3.0,scene_WINGS_1711,0.15);}
let scene_sw_1953:shared_Class1602=scene_SWARM_1689.begin(scene_t_1925);
{const $items9229=[[scene_T_UP_1693,7.0,0.6],[scene_T_LAND_1695,18.0,1.0]];for(let $i9230:i32=0;$i9230<$items9229.length;$i9230++){const $bind9231:Array<f64>=$items9229[$i9230];let scene_t0_1956:f64=$bind9231[0];let scene_n_1958:f64=$bind9231[1];let scene_pow_1960:f64=$bind9231[2];{let scene_age_1962:f64=wrap((f64(scene_t_1925) - f64(scene_t0_1956)),scene_D_1685);
{let scene_i_1964:f64=0.0;for(;(scene_i_1964 < f64(scene_n_1958));scene_i_1964++){let scene_r_1966:Rng=rng(scene_o_1923.v_seed,scene_i_1964,(f64(scene_t0_1956) * f64(100.0)));let scene_L_1968:f64=(f64(scene_r_1966.range(0.6,1.1)) * f64(scene_pow_1960));
if((scene_age_1962 > f64(scene_L_1968)))continue;
let scene_s_1970:f64=scene_r_1966.sign();let scene_v_1972:f64=(f64(scene_r_1966.range(24.0,70.0)) * f64(scene_pow_1960));let scene_x_1974:f64=(f64(scene_s_1970) * f64(((f64(7.0) + f64((f64(((f64(scene_v_1972) / f64(3.5)))) * f64(((f64(1.0) - f64(exp((f64(-(scene_age_1962)) * f64(3.5)))))))))))));let scene_y_1976:f64=(f64(-(1.5)) - f64((f64(scene_r_1966.range(1.0,5.0)) * f64(scene_age_1962))));
scene_sw_1953.add(8.0,scene_x_1974,scene_y_1976,0.0,0.0,scene_age_1962,scene_L_1968,scene_DUST_1713,(f64(scene_r_1966.range(2.2,4.2)) * f64(((f64(0.65) + f64((f64(0.35) * f64(scene_pow_1960))))))),2.0);}}
if((scene_pow_1960 == 1.0)){let scene_i_1978:f64=0.0;for(;(scene_i_1978 < f64(8.0));scene_i_1978++){let scene_r_1980:Rng=rng(scene_o_1923.v_seed,scene_i_1978,909.0);let scene_b_1982:Record3885=shared_toss_836(scene_r_1980.range(-(8.0),8.0),-(1.0),scene_r_1980.range(-(40.0),40.0),-(scene_r_1980.range(30.0,70.0)),scene_age_1962,700.0,-(0.5));
if((scene_age_1962 < f64(0.7)))scene_p_1921.dot(scene_b_1982.v_x,scene_b_1982.v_y,(truth((f64(scene_i_1978) % f64(2.0)))?hex(-9150358.0):hex(-5992294.0)),(scene_b_1982.v_landed?(f64(1.4) - f64((f64(scene_age_1962) * f64(2.0)))):1.0));}}}}}
scene_sw_1953.draw(scene_p_1921,NaN);}
function scene_drawBack_1683(scene_p_1988:Writer=changetype<Writer>(0),scene_time_1989:f64=NaN,scene_o_1990:Record1999=changetype<Record1999>(0)):void{let scene_t_1992:f64=shared_shift_840(scene_time_1989,scene_D_1685,scene_o_1990.v_seed);let scene_C_1994:Array<f64>=fit(scene_o_1990.v_palette,7.0);let scene_Pz_1996:Record1758=scene_pose_1675(scene_t_1992);let scene_hgt_1998:f64=clamp((f64(-(scene_Pz_1996.v_by)) / f64(scene_HOP_1703)));
shared_shadow_838(scene_p_1988,0.0,-(0.2),(f64(13.0) * f64(((f64(1.0) - f64((f64(0.35) * f64(scene_hgt_1998))))))),1.6,$get9232(scene_C_1994,0.0),(f64(0.6) - f64((f64(0.3) * f64(scene_hgt_1998)))));}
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
let support_PF_615:Record2566=$object9233(1.0,2.0,4.0);
let support_B_617:Record2578=$object9234(0.0,1.0,2.0);
let shared_shift_840:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn846;
let shared_spring_851:((a0:f64,a1:f64,a2:f64)=>f64)=shared_fn857;
let scene_D_1685:f64=2.6;let scene_GRID_1687:Record1755=new Record1755(-(22.0),-(40.0),44.0,44.0);let scene_SWARM_1689:shared_Class1602=new shared_Class1602();
let scene_T_CROUCH_1691:f64=0.95;let scene_T_UP_1693:f64=1.2;let scene_T_LAND_1695:f64=1.62;let scene_T_SNAP_1697:f64=1.4;let scene_T_BACK_1699:f64=1.95;let scene_G_1701:f64=1000.0;let scene_HOP_1703:f64=(f64(((f64(scene_G_1701) * f64(pow(((f64(scene_T_LAND_1695) - f64(scene_T_UP_1693))),2.0))))) / f64(8.0));
let scene_EYE_1705:Array<f64>=$array9235(([-16242118.0,-14641976.0,-10430209.0])!,hex);let scene_TONGUE_1707:f64=hex(-8757016.0);let scene_FLY_1709:f64=hex(-15200236.0);let scene_WINGS_1711:f64=hex(-2043704.0);let scene_DUST_1713:f64=hex(-7176310.0);
function $array9066(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $object9067():Record473{const r=new Record473();return r;}
function $get9069(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9070(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9072(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9076(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $push9077(a:Array<Array<f64>|null>,v0:Array<f64>|null,v1:Array<f64>|null):f64{a.push(v0);a.push(v1);return f64(a.length);}
function $object9078():Record514{const r=new Record514();return r;}
function $get9080(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9082(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object9084(a0:f64,a1:f64):Record473{const r=new Record473();r.v_jag=a0;r.v_depth=a1;return r;}
function $object9087(a0:f64):Record2489{const r=new Record2489();r.v_length=a0;return r;}
function $from9089(n:f64,cb:((a0:f64,a1:f64)=>Array<f64>)):Array<Array<f64>>{const out=new Array<Array<f64>>();for(let i:i32=0;i<i32(n);i++)out.push(cb(NaN,f64(i)));return out;}
function $array9091(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9092(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9093(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $array9095(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9096(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9097(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9098(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9099(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9100():Record3409{const r=new Record3409();return r;}
function $array9101(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9108(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9110(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9113(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool,a5:f64,a6:f64):Record3885{const r=new Record3885();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_landed=a4;r.has_v_landed=true;r.v_at=a5;r.v_lx=a6;return r;}
function $object9114(a0:f64,a1:f64,a2:f64,a3:f64,a4:bool,a5:f64,a6:f64):Record3885{const r=new Record3885();r.v_x=a0;r.v_y=a1;r.v_vx=a2;r.v_vy=a3;r.v_landed=a4;r.has_v_landed=true;r.v_at=a5;r.v_lx=a6;return r;}
function $get9115(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9117(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9120(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9122(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9125(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9126(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9127(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9131(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object9142(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:bool):Record1758{const r=new Record1758();r.v_by=a0;r.v_rot=a1;r.v_sq=a2;r.v_leg=a3;r.v_throat=a4;r.v_shut=a5;r.v_air=a6;r.has_v_air=true;return r;}
function $get9145(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9146(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9151(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9153(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9158(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9160(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9161(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9162(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9163(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9164(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9165(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9166(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9167(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9168(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9169(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9170(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9171(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9172(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9173(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9174(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9175(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9176(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9177(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9178(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9179(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9180(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9181(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9182(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9186(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9187(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9189(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9191(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9192(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9193(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9195(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9196(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9200(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9201(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9202(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9203(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9204(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9205(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9206(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9207(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9208(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9209(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9210(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9211(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9212(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9213(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9214(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9216(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9217(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9218(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9219(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9220(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9221(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9222(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9223(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9224(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9225(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9226(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9227(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9228(a:Array<f64>|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9232(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9233(a0:f64,a1:f64,a2:f64):Record2566{const r=new Record2566();r.v_SMOKES=a0;r.v_BIG=a1;r.v_BACK=a2;return r;}
function $object9234(a0:f64,a1:f64,a2:f64):Record2578{const r=new Record2578();r.v_SHARD=a0;r.v_CHUNK=a1;r.v_DRIP=a2;return r;}
function $array9235(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $store9240(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store9241(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store9242(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get9243(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9244(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9245(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get9248(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9250(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9252(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9254(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9256(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9258(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9260(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $get9262(a:Array<Array<f64>|null>,i:f64):Array<f64>|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Array<f64>>(0);}
function $object9270():Record1380{const r=new Record1380();return r;}
function $get9272(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $object9273():Record5432{const r=new Record5432();return r;}
function $get9276(a:Array<string>,i:f64):string{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:"";}
function $get9279(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9283(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9285(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9287(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9289(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9291(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get9293(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9294(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9298(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9300(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9302(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get9304(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9305(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9307(a:Uint8Array|null,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get9309(a:Uint8Array|null,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9310(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9311(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9313(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9315(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9317(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9322(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store9323(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store9324(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get9325(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9326(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9328(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9330(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9332(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9337(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $store9338(a:Float32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=f32(r);return r;}
function $store9339(a:Uint8Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=u8(r);return r;}
function $get9340(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9341(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9342(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9343(a:Uint8Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $store9345(a:Uint32Array,i:f64,v:f64):f64{const j=i32(i),r=v;a![j]=colorBits(r);return r;}
function $get9346(a:Uint32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9347(a:Float32Array,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9348(a0:f64,a1:f64):Record4014{const r=new Record4014();r.v_a=a0;r.v_t=a1;return r;}
function $object9350(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:f64,a11:f64):Particle{const r=new Particle();r.k=i32(a0);r.x=a1;r.y=a2;r.vx=a3;r.vy=a4;r.life=a5;r.max=a6;r.col=colorBits(a7);r.size=a8;r.seed=a9;r.delay=a10;r.flag=i32(a11);return r;}
function $object9352():Record6416{const r=new Record6416();return r;}
function $object9353(a0:Rng,a1:Record6416):Record6416{const r=new Record6416();r.v_rng=a0;if(a1!.v_rng!=null){r.v_rng=a1!.v_rng;}if(a1!.v_sparks!=null){r.v_sparks=a1!.v_sparks;}if(a1!.v_ground!=null){r.v_ground=a1!.v_ground;}if(!isNaN(a1!.v_haze)){r.v_haze=a1!.v_haze;}return r;}
function $object9355(a0:f64,a1:f64,a2:f64,a3:f64,a4:f64,a5:f64,a6:f64,a7:f64,a8:f64,a9:f64,a10:bool,a11:Record2623|null,a12:f64,a13:f64):Record2623|null{const r=new Record2623();r.v_kind=a0;r.v_vx=a1;r.v_vy=a2;r.v_a=a3;r.v_va=a4;r.v_s=a5;r.v_c=a6;r.v_g=a7;r.v_drag=a8;r.v_bounce=a9;r.v_rest=a10;r.has_v_rest=true;if(!isNaN(a11!.v_kind)){r.v_kind=a11!.v_kind;}if(!isNaN(a11!.v_vx)){r.v_vx=a11!.v_vx;}if(!isNaN(a11!.v_vy)){r.v_vy=a11!.v_vy;}if(!isNaN(a11!.v_a)){r.v_a=a11!.v_a;}if(!isNaN(a11!.v_va)){r.v_va=a11!.v_va;}if(!isNaN(a11!.v_s)){r.v_s=a11!.v_s;}if(!isNaN(a11!.v_c)){r.v_c=a11!.v_c;}if(!isNaN(a11!.v_g)){r.v_g=a11!.v_g;}if(!isNaN(a11!.v_drag)){r.v_drag=a11!.v_drag;}if(!isNaN(a11!.v_bounce)){r.v_bounce=a11!.v_bounce;}if(a11!.has_v_rest){r.v_rest=a11!.v_rest;r.has_v_rest=true;}if(!isNaN(a11!.v_life)){r.v_life=a11!.v_life;}if(!isNaN(a11!.v_max)){r.v_max=a11!.v_max;}if(!isNaN(a11!.v_x)){r.v_x=a11!.v_x;}if(!isNaN(a11!.v_y)){r.v_y=a11!.v_y;}if(a11!.v_ramp!=null){r.v_ramp=a11!.v_ramp;}r.v_life=a12;r.v_max=a13;return r;}
function $get9357(a:Array<Record2623|null>,i:f64):Record2623|null{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:changetype<Record2623>(0);}
function $array9364(a:Array<f64>,cb:((a0:f64)=>f64)):Array<f64>{const out=new Array<f64>();for(let i:i32=0;i<a.length;i++)out.push(cb(a[i]));return out;}
function $get9366(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9367(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9368(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9369(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $get9370(a:Array<f64>,i:f64):f64{return a!=null&&i>=0&&i<a!.length?a![i32(i)]:NaN;}
function $object9371():Record2588{const r=new Record2588();return r;}

export function drawNative(time:f64):void{const o=new Record1999();o.v_palette=[f64(i32(u32(PARAM[16]))),f64(i32(u32(PARAM[17]))),f64(i32(u32(PARAM[18]))),f64(i32(u32(PARAM[19]))),f64(i32(u32(PARAM[20]))),f64(i32(u32(PARAM[21]))),f64(i32(u32(PARAM[22])))];o.v_belly=[f64(i32(u32(PARAM[23]))),f64(i32(u32(PARAM[24]))),f64(i32(u32(PARAM[25])))];o.v_seed=PARAM[1];scene_drawBack_1683(canvas,time%2.6,o);scene_draw_1681(canvas,time%2.6,o);}
