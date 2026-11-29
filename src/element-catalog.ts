import type {Effect,Parameter} from './catalog.ts';
import {SHADOW_META} from './shadow-meta.ts';
import {EXPLOSIONS_META} from './explosions-meta.ts';
const names:Record<string,[string,string,string[]]>={
 'black-hole':['靛夜黑洞','倾斜吸积盘环绕黑色核心，迎面蓝移、引力透镜和碎屑吞入随时间流转。',['黑洞','吸积盘','吞噬','引力']],
 curse:['骷印诅咒','光点旋入，骨印盖落并燃起眼焰，裂纹扩散后碎裂；紫光沿独立角色轮廓灌注。',['诅咒','骷髅','骨印','状态','自定义角色']],
 'dark-explosion':['湮灭暗爆','核心蓄力吸入光屑，黑星切开闪爆，带焰球体崩塌，碎片落地后溶为烟缕。',['暗爆','湮灭','塌缩','暗黑爆炸']],
 eclipse:['蚀月光冕','黑月遮断光线，珍珠色光冕、径向流光和边缘亮珠持续翻涌。',['日蚀','月蚀','光冕']],
 'grasping-hands':['深渊魔手','四只关节魔手从墨池伸出，手掌与指爪逐段收握，再没入涟漪。',['魔手','鬼手','抓握','深渊']],
 'hex-sigil':['禁咒符印','咒印逐笔绘成，七枚异形符文发亮，能量脉冲后碎成暗屑。',['符印','咒印','禁咒','符文']],
 'life-steal':['猩红汲取','血色灵珠弯曲追入目标，拖尾随飞行缩短，落点溅出血滴并沿轮廓闪光。',['吸血','生命窃取','汲取','自定义角色']],
 'necro-skulls':['幽冥骷环','五颗骷髅沿立体轨道绕行，远近遮挡、冷焰和残影随深度变化。',['骷髅','亡灵','死灵','环绕']],
 'shadow-flames':['幽影黑焰','分层噪声驱动破碎焰舌，暗心吸光，烟雾与余烬从火冠脱离。',['暗焰','黑焰','影焰']],
 'shadow-tendrils':['深渊触须','七条弹性触须从墨池生长、甩动和回缩，吸盘、脉动亮纹和水滴保持深度层次。',['触须','触手','深渊']],
 'soul-drain':['幽魂吸取','灵魂沿弯曲流线被吸入刻面容器，幽魂面孔、收束轨迹和落点闪光逐层呈现。',['吸魂','灵魂','吸取','容器']],
 'void-orb':['虚空涡球','对数旋涡在球内流动，双重透镜扭曲背景，亮边与飞屑被黑色中心吞没。',['虚空','涡球','黑球']],
 'barrel-explosion':['燃油桶爆炸','钢桶抖动、桶盖鼓起后炸裂，桶壁和桶盖翻飞，燃油飞溅并在地面持续燃烧。',['油桶','燃油','桶盖','碎片']],
 'big-explosion':['连爆蘑菇云','三段爆炸递次升起，翻卷火球冷却成蘑菇烟云，熔岩碎块落地扬尘并留下余火。',['大爆炸','连爆','蘑菇云','碎石']],
 'cartoon-pow':['漫画爆点','锯齿爆星带网点阴影冲入，文字逐字落下并挤压弹动，动作线和小星点向外飞散。',['漫画','爆点','文字','卡通','POW']],
 'dirt-explosion':['破土爆破','埋地爆破掀起 V 形泥土，土块落地碎裂并扬起尘土，地面留下分层弹坑。',['泥土','破土','爆破','弹坑']],
 'firework-burst':['星芒烟花','球形星束先燃金色再转彩色，冷却拖尾下垂，星头依次爆出延迟白点与悬浮闪屑。',['烟花','球形','焰火','庆典']],
 'firework-rocket':['棕榈烟花','火箭沿金色尾迹升空，重星束弯成棕榈枝，带厚拖尾、悬浮闪屑与末端爆点。',['烟花','火箭','棕榈','庆典']],
 grenade:['手雷爆破','手雷抛入、弹跳并滚停，引信加速闪烁后炸出高速弹片、火球、烟雾和焦痕。',['手雷','弹片','引信','榴弹']],
 implosion:['虚空内爆','光丝与砂屑加速旋入，暗球收缩到炽白一点；短暂停顿后迸出星芒和双层冲击环。',['内爆','收缩','塌缩','能量']],
 nuke:['核爆云冠','白光闪帧后火球升起，翻卷云冠由细烟柱托起，凝结白裙掠过，尘浪沿地面扩散。',['核爆','蘑菇云','云冠','冲击波']],
 'plasma-explosion':['等离子爆发','白芯冲出青蓝与紫色壳层，湍流细丝扭动，倾斜冲击环与分叉电弧逐次消散。',['等离子','电浆','能量','科幻']],
 'small-explosion':['地面爆炸','闪白、冲击环和火球连成一次地面爆炸，烟柱、火星、碎石与燃烧残片逐渐冷却。',['爆炸','火球','碎石','地面']],
 'smoke-bomb':['忍法烟雾弹','烟雾弹落地弹跳，引信爆开后厚烟贴地滚出，逐团膨胀、升起，再飘散成薄雾。',['烟雾弹','忍术','烟雾','消失']],
};
const posters:Record<string,number>={'black-hole':1.3,curse:1,'dark-explosion':.7,eclipse:.7,'grasping-hands':1.3,'hex-sigil':1.7,'life-steal':.8,'necro-skulls':.6,'shadow-flames':.6,'shadow-tendrils':1.4,'soul-drain':1.4,'void-orb':.8,'barrel-explosion':1,'big-explosion':.7,'cartoon-pow':.25,'dirt-explosion':.4,'firework-burst':.8,'firework-rocket':1.4,grenade:1.8,implosion:.3,nuke:1.4,'plasma-explosion':.15,'small-explosion':.25,'smoke-bomb':1.6};
const labels:Record<string,string>={palette:'主色阶',rock:'岩屑色阶',bone:'骨骼色阶',pearl:'光冕色阶',soul:'灵魂色阶',barrel:'桶身色阶',stone:'石块颜色',fire:'火焰色阶',core:'金芯色阶',tips:'末端色阶',body:'弹体色阶',dust:'尘土颜色',accent:'辉光色阶',canister:'罐体色阶',sparks:'火花色阶'};
export const ELEMENT_EFFECTS:Effect[]=Object.entries({...SHADOW_META,...EXPLOSIONS_META}).map(([id,meta])=>{const key=id.split('/')[1],category=id.split('/')[0],[name,description,aliases]=names[key],parameters:Parameter[]=[{key:'light',label:'光照强度',type:'number',default:1,min:0,max:2,step:.05}];for(const [key,value]of Object.entries(meta.options)){if(key==='dark')continue; // Declared but unused by the pinned life-steal implementation.
 if(key==='seed')parameters.push({key,label:'随机种子',type:'number',default:value as number,min:1,max:999999,step:1});else if(key==='size')parameters.push({key,label:'爆炸尺寸',type:'number',default:value as number,min:.6,max:1.4,step:.05});else if(Array.isArray(value))value.forEach((color,i)=>parameters.push({key:key+i,label:`${labels[key]} ${i+1}`,type:'color',default:color}));else parameters.push({key,label:key==='text'?'漫画文字':labels[key],type:key==='text'?'text':'color',default:value});}return {id,name,english:meta.name,category,categoryName:category==='shadow'?'黑暗':'爆炸',description,tags:[...meta.tags,...aliases,category==='shadow'?'黑暗':'爆炸','原版','精细','原生','纯特效'],color:category==='shadow'?'#bc8eff':'#ffbc83',duration:meta.duration+(meta.loop?0:1/meta.fps),loop:meta.loop,posterTime:posters[key],parameters,sourceMatched:true,nativeBackend:'wasm-rgba'};});
