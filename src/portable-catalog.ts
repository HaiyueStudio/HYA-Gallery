import type {Effect,Parameter} from './catalog.ts';
import {WATER_META} from './water-meta.ts';
import {TRANSITIONS_META} from './transitions-meta.ts';
export interface PortableMeta {name:string;description:string;duration:number;loop:boolean;fps:number;tags:readonly string[];options:Record<string,unknown>;viewport:{size:readonly number[];origin:readonly number[]};detachedActors:boolean;}
const posters:Record<string,number>={'drip':.6,'geyser':1.8,'splash':.5,'wave-crash':1,'hammer-smash':.24,'heavy-cleave':.4,'scythe-reap':.4,'whip-crack':.3,'burn-away':.8,'shatter-wipe':2.05,'iris':.5,'crt-off':.3};
const labels:Record<string,string>={height:'高度',width:'水幕宽度',length:'长度',radius:'半径',reach:'突刺距离',source:'显示滴水源',stone:'石块',ledge:'显示瀑布岩台',palette:'主色阶',sparks:'火花色阶',outline:'冲击描边',color:'覆盖颜色',split:'色散颜色',focus:'焦点'};
export function makePortableEffects(meta:Record<string,PortableMeta>,names:Record<string,[string,string]>,aliases:Record<string,string[]>={}):Effect[]{return Object.entries(meta).map(([id,m])=>{
 const key=id.split('/')[1],category=id.split('/')[0],categoryName=({water:'水',melee:'近战',transitions:'转场',arcane:'法术',holy:'神圣',spawn:'登场与消散',pickups:'道具',status:'状态'})[category]!,[name,description]=names[key],parameters:Parameter[]=[{key:'light',label:'光照强度',type:'number',default:1,min:0,max:2,step:.05}];
 for(const [k,v] of Object.entries(m.options)){
  if(k==='seed')parameters.push({key:k,label:'随机种子',type:'number',default:v as number,min:1,max:999999,step:1});
  else if(Array.isArray(v))v.forEach((item,i)=>parameters.push(typeof item==='number'?{key:k+i,label:`${labels[k]} ${i===0?'X':'Y'}`,type:'number',default:item,min:0,max:i===0?320:180,step:1,unit:'px'}:{key:k+i,label:`${labels[k]??k} ${i+1}`,type:'color',default:item}));
  else if(typeof v==='number')parameters.push({key:k,label:labels[k]??k,type:'number',default:v,min:Math.round(v*.65),max:Math.round(v*1.4),step:1,unit:'px'});
  else if(typeof v==='boolean')parameters.push({key:k,label:labels[k]??k,type:'boolean',default:v});
  else parameters.push({key:k,label:k==='stone'?'碎石颜色':labels[k]??k,type:'color',default:v as string});
 }
 return {id,name,english:m.name,category,categoryName,description,tags:[...m.tags,...(aliases[key]??[]),categoryName,name,'原版','精细','原生','纯特效'],color:category==='water'?'#87ddff':category==='melee'?'#bdaaff':'#ffbc83',duration:m.duration+(m.loop?0:1/m.fps),loop:m.loop,posterTime:posters[key]??Math.min(m.duration*.3,.5),parameters,sourceMatched:true,nativeBackend:'wasm-rgba'};
});}
export const WATER_EFFECTS=makePortableEffects(WATER_META,{
 bubbles:['浮升水泡','气泡折射暗面与高光，大小气泡浮升、轻摆并在水面破裂。'],
 drip:['滴水涟漪','水珠从滴水源拉长脱落，撞击水面后溅起小滴，倾斜涟漪向外扩散。'],
 fountain:['泉涌水花','连续水柱按抛物线喷出，水滴分裂、回落并激起水面泡沫与涟漪。'],
 geyser:['沸腾间歇泉','水池鼓动后白热水柱冲起，条纹上涌，伞状泡沫翻滚，雨滴与蒸汽逐渐回落。'],
 'rain-splash':['雨滴溅水','雨滴击中地面，水冠、反弹小滴与断续水环交错出现。'],
 ripples:['静水涟漪','低视角水面随环形波峰起伏，迎光面、背光面和波峰闪点依次显现。'],
 splash:['落石水花','重物落水后水冠掀起，细水舌断成水滴，泡沫与涟漪渐渐散开。'],
 'water-jet':['高压水流','条纹水束向前喷射，喷口闪光、飞溅小滴与末端泡沫随水流翻涌。'],
 'water-orb':['悬浮水球','透明水球内流线回旋，折射阴影、高光和环绕水滴随时间变化。'],
 waterfall:['碎光瀑布','瀑布沿岩台跌落，分层条纹下流，撞击处翻起泡沫、水滴和薄雾。'],
 'wave-crash':['卷浪拍岸','浪头卷起、透光并破碎，泡沫沿落点铺开，水滴飞出后回落。'],
 whirlpool:['深蓝漩涡','水面旋臂向漩涡核心收束，泡沫、碎光与明暗水纹保持旋转层次。'],
});
export const TRANSITION_EFFECTS=makePortableEffects(TRANSITIONS_META,{
 blinds:['百叶转场','条带依次合拢并完全覆盖屏幕，停留后以错开的节奏揭开。'],
 'burn-away':['焚尽转场','噪声火线从四周烧入，焦壳、烟缕与余烬翻涌，再从中心烧开。'],
 'crt-off':['显像管关机','画面压成亮线和光点后熄灭，停留后重新展开并掠过扫描亮带。'],
 'diamond-wipe':['菱格转场','菱形格点扩张、拼成整屏覆盖，再依次缩退并留下闪光。'],
 'glitch-wipe':['故障转场','横向故障条带伴随色散错位遮住屏幕，停留后撕裂揭开。'],
 iris:['光圈转场','暖色光圈收束到聚光焦点，闭合闪耀，随后由白热边缘向外展开。'],
 'pixel-dissolve':['像素溶解','有序噪声驱动像素块逐步覆盖，再以发光边缘与收缩亮心消散。'],
 'shatter-wipe':['碎玻璃转场','玻璃屏落下弹跳，裂纹从撞击点扩散，随后碎成带反光边缘的翻转玻璃片。'],
 'slash-wipe':['斩切转场','斜向刀光切开遮罩，两半画面滑移并分离，刀缘与碎屑渐渐消失。'],
 'star-iris':['星形光圈','旋转星形光圈合拢覆盖屏幕，短暂停留后从中心闪开。'],
});
