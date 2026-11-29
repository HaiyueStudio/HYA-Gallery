import type {Effect,Parameter} from './catalog.ts';
import {WEATHER_META} from './weather-meta.ts';
const entries:Record<string,[string,string,string[],number]>={
  rain:['夜幕细雨','远近雨幕随阵风掠过，湿地映出碎光；落雨激起冠状水花、细滴和相互交叠的波纹。',['雨','细雨','雨幕','水花','下雨'],1.4],
  snow:['静夜飘雪','三层远近雪片随风飘落、翻转，部分落在起伏雪堆上停留，冷雾与雪面明暗缓缓变化。',['雪','飘雪','下雪','积雪','冬夜'],2],
  blizzard:['怒风暴雪','强风卷起远近雪线、旋转雪片和低空雪雾，风墙与地面飞雪层层交错。',['暴雪','风雪','雪暴','暴风雪'],1.5],
  storm:['雷雨风暴','云幕翻涌，分叉先导雷形成双重回击；云内闪电照亮远近雨线和湿地倒影。',['雷雨','风暴','闪电','打雷','暴雨'],3],
  fog:['月色流雾','三层月光雾岸缓慢交错，噪声扭曲形成团状浓淡，薄雾的峰沿泛光，前景细雾掠过。',['雾','薄雾','浓雾','迷雾','雾气'],2],
  clouds:['银月流云','带明暗切面的云层缓慢掠过月轮，银色边缘随月光变化，星光从云隙间透出。',['云','云层','流云','月亮','月夜'],2],
  aurora:['极夜光幕','绿紫光幕折叠起伏，亮边、细束、分级光带与柔和辉光在闪烁星空中缓缓流动。',['极光','北极光','光幕','星空'],2],
  'shooting-stars':['群星流火','流星划过闪烁星野，白色彗首拖出金粉尾迹；大流星闪耀碎裂，残留光烟扭转渐隐。',['流星','流星雨','群星','星野'],2.4],
  'god-rays':['林隙天光','倾斜光柱随风呼吸，亮芯与细束分层铺向地面；微尘进入光束时显现发亮。',['天光','光柱','光束','日光','丁达尔'],1.8],
  fireflies:['夏夜流萤','远近萤火各自明灭，近景萤虫振翅、拖出短光迹，草叶随风摆动并承接萤光。',['萤火虫','流萤','萤火','草地','夏夜'],2],
  'cherry-blossoms':['春风落樱','花瓣随春风翻面、回旋，近景花瓣掠过亮面，整朵樱花旋转飘落，地面散落静止花瓣。',['樱花','花瓣','落樱','春风','飘花'],2],
  'falling-leaves':['秋风落叶','红金秋叶在不同深度旋转飘零，叶脉与明暗面随翻转显露，落地后堆积在微光里。',['落叶','秋叶','秋天','秋风','红叶'],2],
};
const ramps:Record<string,string>={palette:'天气色阶',upper:'极光紫幕色阶',reds:'红叶色阶',golds:'金叶色阶',grass:'草地色阶',sky:'星空色阶',bolt:'闪电色阶'};
export const WEATHER_EFFECTS:Effect[]=Object.entries(WEATHER_META).map(([id,meta])=>{
  const [name,description,aliases,posterTime]=entries[id.split('/')[1]],parameters:Parameter[]=[{key:'light',label:'光照强度',type:'number',default:1,min:0,max:2,step:.05}];
  for(const [key,value]of Object.entries(meta.options)){
    if(key==='seed')parameters.push({key,label:'随机种子',type:'number',default:value as number,min:1,max:999999,step:1});
    else if(key==='density')parameters.push({key,label:'雨滴密度',type:'number',default:value as number,min:.5,max:1.5,step:.1});
    else if(Array.isArray(value))value.forEach((color,i)=>parameters.push({key:key+i,label:`${ramps[key]} ${i+1}`,type:'color',default:color}));
  }
  return {id,name,description,english:meta.name,category:'weather',categoryName:'天气',tags:[...meta.tags,...aliases,'天气','原版','精细','原生'],color:'#8caff5',duration:meta.duration,loop:meta.loop,posterTime,parameters,sourceMatched:true,nativeBackend:'wasm-rgba'};
});
