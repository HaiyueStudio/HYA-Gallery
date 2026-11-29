import type {Effect,Parameter} from './catalog.ts';
import {ICE_META} from './ice-meta.ts';
const names:Record<string,[string,string,string[]]>={
  freeze:['霜晶冻结','霜线从脚下蔓延，沿输入轮廓攀升（不含人物底图）；冰封切面依次凝结、扫光、开裂，最后爆碎解冻。',['冻结','冰封','冰冻','状态','轮廓','自定义角色']],
  'frost-nova':['冰霜新星','寒霜汇聚成旋转雪花，三圈远近冰晶向外绽放，霜雪落地后逐渐消融。',['新星','冰环','范围攻击','法术']],
  'ice-spikes':['裂地冰刺','霜线先行，成簇锯齿冰刃依次破土；扫光、颤动与白闪后崩落为翻滚碎片。',['冰刺','地刺','冰刃','波浪']],
  'ice-shatter':['冰块碎裂','透明冰块内部裂纹逐次传播，切面闪白后沿裂面爆开，碎片弹跳滑行并逐渐消失。',['碎裂','破冰','冰块','碎片']],
  'icicle-fall':['坠落冰锥','悬挂冰锥滴水、颤动、断根下坠；撞地后裂成多面碎片和冰尘。',['冰锥','坠落','落冰','撞击']],
  'snowflake-burst':['雪花爆散','六臂雪花聚光后爆散，分枝雪片旋转、翻面、闪烁，最终飘落堆积并消融。',['雪花','爆散','飘雪','霜雪']],
  'ice-crystal':['悬浮冰晶','带真实切面的冰晶缓慢旋转与浮动，顶面、棱线和内部冷光随朝向变化。',['冰晶','水晶','悬浮','切面']],
  'ice-lance':['寒冰长枪','多面冰枪向右飞行，核心光脉冲、剥离气环和逐渐变细的冰霜尾迹相互叠合。',['冰枪','长枪','弹丸','尾迹']],
  'frost-breath':['极寒吐息','周期湍流驱动半透明寒流，冷雾向外膨胀下沉，风线和翻滚冰晶穿行其中。',['吐息','寒流','冰雾','寒风']],
  'blizzard-vortex':['暴雪旋涡','远近雪带环绕倾斜漏斗轴旋转，雪片、冷雾和冰光逐层向上流动。',['暴雪','旋涡','冰龙卷','风雪']],
};
const numbers:Record<string,{label:string;step:number;min?:number;max?:number}>={height:{label:'冰晶高度',step:1},reach:{label:'冰霜范围',step:1},length:{label:'冰枪长度',step:1},count:{label:'雪花数量',step:1,min:4,max:16},spread:{label:'寒流散角',step:.01,min:.12,max:.32},power:{label:'寒流强度',step:.05,min:.5,max:1.5}};
const posters:Record<string,number>={freeze:1.5,'frost-nova':1.25,'ice-spikes':.85,'ice-shatter':.78,'icicle-fall':1.15,'snowflake-burst':.48,'ice-crystal':1.1,'ice-lance':.35,'frost-breath':.55,'blizzard-vortex':.85};
export const ICE_EFFECTS:Effect[]=Object.entries(ICE_META).map(([id,meta])=>{
  const key=id.split('/')[1],[name,description,aliases]=names[key],spec=meta,parameters:Parameter[]=[];
  parameters.push({key:'light',label:'光照强度',type:'number',default:1,min:0,max:2,step:.05});
  for(const [key,value]of Object.entries(meta.options)){
    if(key==='seed')parameters.push({key,label:'随机种子',type:'number',default:value as number,min:1,max:999999,step:1});
    else if(typeof value==='number'){const n=numbers[key];parameters.push({key,label:n.label,type:'number',default:value,min:n.min??Math.round(value*.65/n.step)*n.step,max:n.max??Math.round(value*1.4/n.step)*n.step,step:n.step});}
    else if(Array.isArray(value))value.forEach((color,i)=>parameters.push({key:key+i,label:`冰霜色阶 ${i+1}`,type:'color',default:color}));
  }
  return {id,name,english:meta.name,category:'ice',categoryName:'冰霜',description,tags:[...meta.tags,...aliases,'冰','冰霜','原版','精细','纯特效','原生'],color:'#62c8f4',duration:spec.duration+(spec.loop?0:1/spec.fps),loop:spec.loop,posterTime:posters[key],parameters,sourceMatched:true,nativeBackend:'wasm-rgba'};
});
