// Parameter order is the stable HYA control slot, independent of the UI.
const slider=(name,min,max,step,initial,unit='')=>({name,min,max,step,initial,unit});
const power=slider('辉光强度',.1,2,.01,1,'×');
const environment=slider('地面环境',0,1,1,0);
const spray=slider('粒子密度',0,1.5,.01,1,'×');
const smoke=slider('烟雾浓度',0,2,.01,1,'×');
export const showcase=[
  {id:'tide',name:'断潮',caption:'水刃劈砍',duration:1.48,pitch:.16,at:.395,
    knobs:[power,slider('劈砍方向',-180,180,1,180,'°'),slider('弧度范围',25,340,1,232,'°'),environment,
      slider('反向挥击',0,1,1,0),slider('刀弧半径',.45,1.07,.01,.84),slider('倾斜角',-70,90,1,12,'°'),slider('挥击时长',.12,.72,.01,.24,'s')],
    poses:[['上挑',180,232,0,12],['下劈',180,186,1,4],['横扫',90,268,1,79],['回身',-30,313,0,47]]},
  {id:'comet',name:'火羽',caption:'爆燃穿云箭',duration:2.55,pitch:.28,at:.86,
    knobs:[power,slider('射击方位',-180,180,1,-9,'°'),slider('抛射高度',0,1.18,.01,.36),environment,
      slider('射程',1.1,3.2,.01,2.49),slider('飞行时长',.3,1.35,.01,.82,'s'),smoke,spray]},
  {id:'judgment',name:'雷裁',caption:'分叉落雷',duration:2.34,pitch:.31,at:.89,
    knobs:[power,slider('落雷偏角',-39,39,1,12,'°'),slider('分支数量',1,17,1,11),environment,
      slider('冲击半径',.4,1.62,.01,1.13),slider('电弧粗细',.32,1.8,.01,1,'×'),smoke,spray]},
  {id:'bloom',name:'花信',caption:'花瓣治愈场',duration:4.24,pitch:.49,at:1.81,
    knobs:[power,slider('花瓣层数',1,4,1,3),slider('盛放半径',.54,1.11,.01,.94),environment,
      slider('旋转速度',-2,2,.01,.43,'×'),slider('升腾高度',.4,1.74,.01,1.29),smoke,spray]},
  {id:'riftcut',name:'蚀隙',caption:'虚空撕裂',duration:3.13,pitch:.22,at:1.24,
    knobs:[power,slider('撕裂方向',-85,85,1,32,'°'),slider('裂口宽度',.3,1.4,.01,.92,'×'),environment,
      slider('引力强度',.2,2,.01,1,'×'),slider('碎片数量',0,82,1,53),smoke,spray]},
].map(entry=>({...entry,arena:true,featured:true}));
export const winter=[
  {id:'glacier',name:'霜脊',caption:'冰川破阵',duration:3.25,pitch:.34,at:1.19,
    knobs:[power,slider('推进方向',-180,180,1,-16,'°'),slider('冰脊高度',.45,1.12,.01,.94,'×'),environment,
      slider('冰簇数量',3,9,1,7),slider('推进时长',.3,1.13,.01,.73,'s'),smoke,spray]},
  {id:'salvo',name:'寒矢',caption:'冰枪齐射',duration:3.24,pitch:.22,at:1.13,
    knobs:[power,slider('射击方位',-180,180,1,14,'°'),slider('冰枪数量',2,7,1,5),environment,
      slider('扇面半径',.26,.94,.01,.76),slider('飞行时长',.28,.82,.01,.54,'s'),smoke,spray]},
  {id:'seal',name:'霰华',caption:'六芒霜印',duration:3.86,pitch:.79,at:1.57,
    knobs:[power,slider('法印半径',.62,1.35,.01,1.12),slider('旋转速度',-2,2,.01,.46,'×'),environment,
      slider('光柱高度',.25,1.62,.01,1.16),slider('蓄力时长',.55,1.65,.01,1.12,'s'),smoke,spray]},
  {id:'aegis',name:'凝镜',caption:'冰盾碎裂',duration:3.58,pitch:.24,at:1.59,
    knobs:[power,slider('受击方位',-180,180,1,32,'°'),slider('护盾半径',.54,1.12,.01,.97),environment,
      slider('受击仰角',-28,72,1,17,'°'),slider('受击时刻',.79,1.73,.01,1.32,'s'),smoke,spray]},
  {id:'whiteout',name:'凛风',caption:'暴雪龙卷',duration:4.12,pitch:.29,at:1.88,
    knobs:[power,slider('风眼半径',.48,1.18,.01,.92),slider('旋转速度',-1.8,1.8,.01,1,'×'),environment,
      slider('冰刃数量',3,12,1,8),slider('爆散时刻',2.1,2.94,.01,2.64,'s'),smoke,spray]}
].map(entry=>({...entry,lib:'winter',arena:true,featured:true,winter:true}));
// The optional pitch also opts the effect into the world-space camera.
export const skills = [...showcase,...winter,
  {id:'eruption',name:'焚星坠地',duration:5.5,pitch:.405,arena:true,lib:'vapor'},
  {id:'hoarfrost',name:'霜华千刃',duration:4.85,pitch:.50,arena:true,lib:'prism'},
  {id:'rift', name:'蚀星引力场', duration:5.8, pitch:.22},
  {id:'blades', name:'回天剑阵', duration:4.4, pitch:.34},
  {id:'vortex', name:'苍雷龙卷', duration:3.65, pitch:.14},
  {id:'ward', name:'六棱力场', duration:3.5, pitch:.22},
  {id:'cut', name:'环身三连斩', duration:2.5, pitch:.33},
  {id:'ice', name:'霜晶突刺', duration:3.8, pitch:.31, lib:'prism'},
  {id:'burst', name:'熔核爆破', duration:3.15, pitch:.18, lib:'vapor'},
];
