import type {Effect,Parameter} from './catalog.ts';
import {MELEE_META} from './melee-meta.ts';
import {makePortableEffects} from './portable-catalog.ts';
const chinese:Record<string,[string,string]>={
  'sword-slash':['弦月刀光','倾斜弦月两帧掠过，内侧回声、刀尖闪光、冷却色阶与落地火花。'],
  'spin-slash':['回旋斩','倾斜刀环绕过身体，后半圈压暗，闭环瞬间闪白，再抖动消散。'],
  'double-slash':['交叉双斩','下斩接上斩，交点闪白爆光，火花与点状十字残痕逐渐消退。'],
  thrust:['破空突刺','细长速度束汇聚尖端，四角星、穿刺环与火花同时爆开。'],
  'claw-swipe':['三重爪击','三道爪痕依次撕落，白热转橙红，裂痕两端收拢并留下热屑。'],
  'dagger-flurry':['匕首连击','多个角度的小弦月快速连斩，最后一记大斩伴随闪光与火花。'],
  'hammer-smash':['重锤撼地','重锤落地，放射冲击、力场穹顶、裂地、弹跳碎石与滚动尘雾。'],
  'heavy-cleave':['烈焰重劈','头顶蓄光，厚重焰弧加速砸地，留下发光裂纹、碎砾与上升余烬。'],
  'scythe-reap':['幽镰收割','暗色巨大弦月拖着苍白刀缘，尾部撕裂成卷曲幽丝与冷雾。'],
  'spear-sweep':['长枪横扫','低位扁长弦月从腿后绕到身前，沿地面卷起尘土与碎砾。'],
  uppercut:['升龙重击','刀弧从地面升起，顶端漫画冲击星配以粗描边、爆发线与星芒。'],
  'whip-crack':['裂空鞭击','鞭环沿长度加速传递，鞭梢翻转爆响，激起气环、火花与烟尘。'],
};
const aliases:Record<string,string[]>={'sword-slash':['剑','斩击','月牙','刀光'],'spin-slash':['剑','旋转','刀环'],'double-slash':['剑','交叉','双斩'],thrust:['突刺','刺击','矛','枪'],'claw-swipe':['爪','抓痕','野兽'],'dagger-flurry':['匕首','连斩'],'hammer-smash':['锤','重击','冲击波'],'heavy-cleave':['斧','重劈','焰弧'],'scythe-reap':['镰刀','幽灵','死亡'],'spear-sweep':['枪','矛','长柄','横扫'],uppercut:['上勾拳','升龙','击飞'],'whip-crack':['鞭','鞭击','鞭子']};
export const MELEE_EFFECTS:Effect[]=makePortableEffects(MELEE_META,chinese,aliases);
