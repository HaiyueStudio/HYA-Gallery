import type {Effect,Parameter} from './catalog.ts';
import {LIGHTNING_META} from './lightning-meta.ts';
const names:Record<string,[string,string,string[]]>={
 'ball-lightning':['球形闪电','游走电浆球拖出冷却尾迹，表面电弧持续重击，接近地面时向下放电并溅起火花。',['电球','雷球','球状闪电','尾迹']],
 'chain-lightning':['连锁闪电','电弧从施法点依次跃向三个命中节点，节点闪白、接地放电，连接通道闪烁后断裂冷却。',['连锁','链式','跳跃','弹射']],
 'charge-up':['雷能蓄力','能量光丝旋入核心，脉冲逐渐加速；释放时分叉电弧、冲击环和星芒向外爆散。',['蓄力','充能','释放','施法']],
 electrified:['感电状态','沿可替换轮廓闪烁的冷光、电弧与周期电击，带接地火花；不包含角色底图。',['感电','触电','麻痹','状态','自定义角色']],
 'lightning-strike':['裂空雷击','地面符印蓄能、暗场与阶梯先导，三次回击贯穿天空，地裂电弧、灼热焦痕和冷却通道逐渐消散。',['落雷','雷击','闪电','法阵','地裂']],
 'plasma-ball':['等离子球','玻璃球内电丝随周期噪声游走，接触处裂成细指，玻璃高光与底座反光层次分明。',['等离子','电浆','玻璃球','灯具']],
 'spark-arc':['攀升电弧','电弧沿两根电极攀升、拉长、熄断；金属逐段发热冷却，伴随臭氧雾与熔滴。',['电极','攀升','雅各布天梯','电弧']],
 'storm-cloud':['雷暴云','噪声驱动融合云团与破碎云底，内部闪光照亮雨丝，周期落雷击地溅起火花。',['雷云','乌云','暴雨','雷暴','天气']],
 'tesla-coil':['特斯拉线圈','铜线与钢制圆环抛出成簇分叉电弧，实时光照映亮金属；接地雷击留下焦痕、烟雾与弹跳火花。',['特斯拉','线圈','机器','电塔']],
 thunderclap:['震雷冲击','分叉雷束向外迸射，贴地冲击环掀起尘土与碎石，落点焦痕逐渐冷却。',['震雷','雷震','冲击波','范围攻击']],
 'zap-hit':['电击命中','接触电弧瞬间跃入命中点，细密放电结与蕨状灼痕扩散，曲折火花改变方向后消散。',['命中','电击','击中','灼痕']],
};
const posters:Record<string,number>={'ball-lightning':2.1,'chain-lightning':.4,'charge-up':1.67,electrified:.1,'lightning-strike':.8,'plasma-ball':.5,'spark-arc':.8,'storm-cloud':1.8,'tesla-coil':.5,thunderclap:.2,'zap-hit':.1};
const numbers:Record<string,{label:string;min:number;max:number;step:number}>={charge:{label:'蓄力时间',min:.8,max:2,step:.05},reach:{label:'震雷范围',min:68,max:146,step:1},tendrils:{label:'电丝数量',min:4,max:16,step:1}};
const ramps:Record<string,string>={palette:'雷电色阶',sparks:'电火花色阶',cloud:'雷云色阶',rain:'雨丝色阶',copper:'铜线色阶',steel:'钢环色阶'};
export const LIGHTNING_EFFECTS:Effect[]=Object.entries(LIGHTNING_META).map(([id,meta])=>{const key=id.split('/')[1],[name,description,aliases]=names[key],parameters:Parameter[]=[{key:'light',label:'光照强度',type:'number',default:1,min:0,max:2,step:.05}];for(const [key,value]of Object.entries(meta.options)){if(key==='seed')parameters.push({key,label:'随机种子',type:'number',default:value as number,min:1,max:999999,step:1});else if(typeof value==='number')parameters.push({key,...numbers[key],type:'number',default:value});else value.forEach((color,i)=>parameters.push({key:key+i,label:`${ramps[key]} ${i+1}`,type:'color',default:color}));}return {id,name,english:meta.name,category:'lightning',categoryName:'雷电',description,tags:[...meta.tags,...aliases,'雷电','电','原版','精细','纯特效','原生'],color:'#a6abff',duration:meta.duration+(meta.loop?0:1/meta.fps),loop:meta.loop,posterTime:posters[key],parameters,sourceMatched:true,nativeBackend:'wasm-rgba'};});
