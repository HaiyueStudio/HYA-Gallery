import type {Effect,Parameter} from './catalog.ts';
import {MELEE_SOURCES,meleeSpec} from './compiler/melee-source.js';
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
export const MELEE_EFFECTS:Effect[]=Object.entries(MELEE_SOURCES).map(([id,mod])=>{
  const key=id.split('/')[1],[name,description]=chinese[key],spec=meleeSpec(id),opts=mod.meta.options;
  const parameters:Parameter[]=[{key:'performance',label:'完整招式（角色与受击目标）',type:'boolean',default:true}];
  for(const k of ['radius','reach','length'])if(typeof opts[k]==='number')parameters.push({key:k,label:({radius:'刀光半径',reach:'突刺距离',length:'鞭身长度'})[k]!,type:'number',default:opts[k] as number,min:Math.round((opts[k] as number)*.65),max:Math.round((opts[k] as number)*1.4),step:1,unit:'px'});
  parameters.push({key:'light',label:'光照强度',type:'number',default:1,min:0,max:2,step:.05},{key:'seed',label:'随机种子',type:'number',default:opts.seed as number,min:1,max:999999,step:1});
  for(const k of ['palette','sparks'])if(Array.isArray(opts[k]))(opts[k] as string[]).forEach((color,i)=>parameters.push({key:k+i,label:`${k==='palette'?'刀光色阶':'火花色阶'} ${i+1}`,type:'color',default:color}));
  for(const k of ['stone','outline'])if(typeof opts[k]==='string')parameters.push({key:k,label:k==='stone'?'碎石颜色':'冲击描边',type:'color',default:opts[k] as string});
  return {id,name,english:mod.meta.name,category:'melee',categoryName:'近战',description,tags:[...mod.meta.tags,...aliases[key],'原版','精细','近战',name],color:(opts.palette as string[])[3],duration:spec.duration,loop:false,posterTime:Math.min(spec.duration,(spec.hitTimes.at(-1)??spec.windup+.1)+.04),parameters,sourceMatched:true};
});
