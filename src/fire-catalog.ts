import type {Effect,Parameter} from './catalog.ts';
import {FIRE_META} from './fire-meta.ts';
const chinese:Record<string,[string,string,string[]]>={
  campfire:['余烬篝火','交叠木柴保留切面年轮、炭化裂缝与炭床；前后火舌脱落为火团、烟羽和落地余烬。',['篝火','营火','木柴','炭火']],
  torch:['壁挂火炬','铁支架铆钉、木柄与沥青绑布，火舌跃动、火团冷却成烟，墙面热光随噪声闪烁。',['火把','火炬','墙灯','地牢']],
  candle:['摇曳烛火','蓝色焰根托住明亮火芯，蜡泪、黄铜烛台和微弱烟丝伴随柔和的周期摆动。',['蜡烛','烛台','烛光','蜡泪']],
  brazier:['铸铁火盆','有厚度与高光的铸铁盆体盛着炽热炭火，火舌、飞火和烟雾分层升起。',['火盆','炭盆','铁盆']],
  'spirit-flame':['幽蓝灵焰','青蓝色半透明火舌与幽光，漂浮微粒沿闭合周期流动，保留轻柔的明暗层次。',['灵火','鬼火','幽火','灵焰']],
  fireball:['流焰火球','翻滚火核、涡旋表面与向后拉长的火舌；尾焰火团冷却成烟，亮屑随速度脱落。',['火球','焰弹','弹丸','尾焰']],
  'fire-breath':['龙息吐焰','锥形火焰从根部喷出，交叠火舌、带阻力的火团与烟雾向外扩散。',['龙息','吐息','吐火','喷火']],
  flamethrower:['炽流喷火器','高压火流在末端渐收上卷，与火团、烟雾自然接续。末端过渡设为 0 可对照原版。',['喷火器','火焰喷射','引火焰','末端','衔接','优化']],
  'fire-tornado':['烈焰龙卷','多层旋转火带与火舌向上收拢，前后层次、上升火团和螺旋烟羽沿周期翻卷。',['火龙卷','龙卷风','旋涡','火旋风']],
  'fire-ring':['焚地火环','脚下白闪后火焰沿地面向外奔涌，远近火舌依次燃起，留下逐渐冷却的焦痕与热屑。',['火环','火圈','新星','范围攻击']],
  'flame-pillar':['裂地炎柱','地裂先行发光，白热火柱脉冲喷发，热流、飞石和余烬上涌，最后塌落为滚烟。',['炎柱','火柱','喷发','地裂']],
  meteor:['陨火坠击','燃烧陨石拖着彗尾俯冲，撞击爆光后抛出碎石和燃烧木屑，灼热陨坑逐渐冷却。',['陨石','流星','陨火','彗星','撞击']],
};
const numbers:Record<string,{label:string;min:number;max:number;step:number}>={height:{label:'火焰高度',min:0,max:0,step:1},radius:{label:'火球半径',min:3,max:8,step:1},reach:{label:'火焰范围',min:0,max:0,step:1},speed:{label:'喷流速度',min:0,max:0,step:10},spread:{label:'吐息散角',min:.12,max:.4,step:.01}};
const labels:Record<string,string>={palette:'火焰色阶',wood:'木材色阶',iron:'铸铁色阶',root:'焰根色阶',wax:'蜡身色阶',brass:'黄铜色阶',pilot:'引火色阶',rock:'陨石色阶'};
export const FIRE_EFFECTS:Effect[]=Object.entries(FIRE_META).map(([id,meta])=>{
  const key=id.split('/')[1],[name,description,aliases]=chinese[key],options=meta.options,parameters:Parameter[]=[];
  if(meta.performance)parameters.push({key:'performance',label:'完整招式（角色与受击目标）',type:'boolean',default:true});
  parameters.push({key:'light',label:'光照强度',type:'number',default:1,min:0,max:2,step:.05});
  for(const [key,value]of Object.entries(options)){
    if(key==='seed')parameters.push({key,label:'随机种子',type:'number',default:value as number,min:1,max:999999,step:1});
    else if(typeof value==='number'){const n=numbers[key];parameters.push({key,label:n.label,type:'number',default:value,min:n.min||Math.round(value*.65),max:n.max||Math.round(value*1.4),step:n.step});}
    else if(Array.isArray(value))value.forEach((color,i)=>parameters.push({key:key+i,label:`${labels[key]} ${i+1}`,type:'color',default:color}));
    else parameters.push({key,label:key==='stone'?'碎石颜色':key,type:'color',default:value});
  }
  if(key==='flamethrower')parameters.push({key:'tipBlend',label:'末端过渡（0 为原版）',type:'number',default:20,min:0,max:40,step:1,unit:'px'});
  const posterTime=key==='fire-ring'?1.25:key==='flame-pillar'?1.1:key==='meteor'?.8:Math.min(1.1,meta.duration*.45);
  return {id,name,english:meta.name,category:'fire',categoryName:'火焰',description,tags:[...meta.tags,...aliases,'火','火焰','原版','精细','原生'],color:(options.palette as string[])[4],duration:(meta.performance?meta.performanceDuration:meta.duration)+(meta.loop?0:1/meta.fps),loop:meta.loop,posterTime,parameters,sourceMatched:true,nativeBackend:'wasm-rgba'};
});
