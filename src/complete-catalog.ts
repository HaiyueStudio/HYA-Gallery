import type {Effect,Parameter} from './catalog.ts';
import type {PortableMeta} from './portable-catalog.ts';
import {UI_META} from './ui-meta.ts';
import {MOVES_META} from './moves-meta.ts';
import {SCIFI_META} from './scifi-meta.ts';
import {IMPACTS_META} from './impacts-meta.ts';
import {PROJECTILES_META} from './projectiles-meta.ts';
import {NATURE_META} from './nature-meta.ts';
import {CRITTERS_META} from './critters-meta.ts';
export const COMPLETE_CATEGORIES=['ui','moves','scifi','impacts','projectiles','nature','critters'];
export const COMPLETE_MASK_EFFECTS=['ui/level-up','scifi/glitch','scifi/scanner','scifi/warp-in','scifi/warp-out','impacts/hit-flash'];
export const COMPLETE_META:Record<string,PortableMeta>={...UI_META,...MOVES_META,...SCIFI_META,...IMPACTS_META,...PROJECTILES_META,...NATURE_META,...CRITTERS_META};
const categoryNames:Record<string,string>={ui:'界面反馈',moves:'组合招式',scifi:'科幻',impacts:'命中',projectiles:'弹道',nature:'自然',critters:'小生物'};
const names:Record<string,string>={
 'ui/achievement':'成就解锁','ui/coin-collect':'金币入账','ui/combo-counter':'连击计数','ui/confetti':'庆典彩纸','ui/countdown':'倒数开场','ui/crit-number':'暴击浮字','ui/damage-number':'伤害浮字','ui/exclamation':'警觉标记','ui/health-bar-hit':'血条受击','ui/heart-lost':'失落之心','ui/level-up':'升级光辉','ui/quest-complete':'任务完成',
 'moves/arrow-shot':'弯弓射箭','moves/dash-strike':'疾冲斩击','moves/earth-stomp':'踏地突刺','moves/fireball-throw':'焰弹投掷','moves/ground-pound':'腾空重砸','moves/holy-smite':'召引天罚','moves/ice-lance-throw':'冰枪投掷','moves/lightning-call':'唤雷','moves/meteor-call':'陨星召临','moves/pistol-shots':'手枪连射','moves/rocket-launcher':'火箭发射','moves/sword-combo':'剑刃三连',
 'scifi/emp-blast':'电磁脉冲','scifi/energy-core':'脉动能量核','scifi/force-field':'蜂巢力场','scifi/glitch':'故障残影','scifi/hologram':'全息投影','scifi/jetpack':'推进尾焰','scifi/laser-grid':'激光封锁','scifi/scanner':'轮廓扫描','scifi/teleporter-pad':'传送基座','scifi/tractor-beam':'牵引光束','scifi/warp-in':'跃迁抵达','scifi/warp-out':'跃迁离场',
 'impacts/blunt-hit':'钝击震荡','impacts/bullet-impact':'弹头撞击','impacts/crit-hit':'暴击爆芒','impacts/ground-slam':'震地冲击','impacts/heavy-landing':'重装落地','impacts/hit-flash':'受击闪白','impacts/hit-spark':'命中火星','impacts/impact-frame':'冲击定格','impacts/parry':'瞬光格挡','impacts/ricochet':'跳弹火花','impacts/shield-block':'盾面格挡',
 'projectiles/arrow':'疾行箭矢','projectiles/bullet-tracer':'子弹曳光','projectiles/cannonball':'重炮弹丸','projectiles/energy-disc':'旋刃光盘','projectiles/flare':'升空信号弹','projectiles/homing-missile':'追踪导弹','projectiles/laser-bolt':'迅光弹道','projectiles/magic-missile':'魔法飞弹','projectiles/muzzle-pistol':'手枪枪焰','projectiles/muzzle-shotgun':'霰弹枪焰','projectiles/muzzle-smg':'冲锋枪连焰','projectiles/plasma-shot':'等离子弹','projectiles/rocket':'推进火箭',
 'nature/acid-splash':'酸液飞溅','nature/boulder':'飞驰巨石','nature/earth-spike':'破土岩刺','nature/healing-bloom':'治愈花开','nature/leaf-storm':'回旋叶舞','nature/poison-cloud':'剧毒云团','nature/quake':'地裂震荡','nature/root-snare':'根须缠缚','nature/spore-burst':'孢子绽放','nature/thorns':'荆棘突生','nature/tornado':'卷尘龙卷','nature/toxic-puddle':'腐蚀毒池','nature/vine-whip':'藤蔓鞭击',
 'critters/bat':'夜行蝙蝠','critters/bird':'振翅飞鸟','critters/butterfly':'流光蝶翼','critters/eyeball':'悬浮魔眼','critters/fish-school':'游弋鱼群','critters/flying-skull':'燃焰飞颅','critters/frog':'跃动青蛙','critters/ghost':'漂浮幽灵','critters/jellyfish':'荧光水母','critters/slime':'弹跳史莱姆','critters/snake':'蜿蜒游蛇','critters/wisp':'游曳灵火',
};
const descriptions:Record<string,string>={
 ui:'字形逐像素描边、倒角、阴影与扫光按原版实时绘制，保留挤压回弹、弹跳、闪白和细碎火花。',moves:'保留原版多段技能的启动、飞行、命中与消散时序，角色和靶子独立组合，不写入技能素材。',scifi:'保留扫描线、光束、网格、金属受光与粒子层次，按原版时序实时计算。',impacts:'冲击星芒、分裂光环、尘圈、裂纹与弹跳碎片分层展开，保留短促的逐帧节奏。',projectiles:'弹体、表面反光、尾焰、烟迹、弹壳和飞散碎光按原版几何与物理轨迹生成。',nature:'保留植物生长、流体飞溅、旋转叶片、烟尘、岩石切面及落地回弹细节。',critters:'身体、关节、翅膜、切面、描边和半透明部位在运行时绘制，保留原版循环、弹性和粒子细节。',
};
const details:Record<string,string>={
 'ui/achievement':'金色奖章与绶带依次展开，标题、解锁文字、扫光和细碎闪点在回弹后收束。',
 'ui/coin-collect':'金币旋转并爆开，小金币沿弧线飞向计数器，数值逐个累加，入账处挤压回弹并闪光。',
 'ui/combo-counter':'连击数字与标签快速冲入，拖影、挤压、震动和高光配合下方逐渐耗尽的计时条。',
 'ui/confetti':'多股彩纸按不同时间喷出，纸片翻面、旋转、受重力飘落，前后层交错消散。',
 'ui/countdown':'数字依次弹入，环形刻度随燃烧亮头倒数，最终的开场文字炸开彩色星点。',
 'ui/crit-number':'锯齿爆星托起暴击数值，斜体标签、字面倒角、白闪与扫光按短促节奏显现。',
 'ui/damage-number':'伤害数字从命中火星中弹起，落地挤压、再次轻跳，再一边上浮一边淡出。',
 'ui/exclamation':'警觉叹号弹出并回落，符号表面有亮边和暗面，头顶微光与碎星随后消散。',
 'ui/health-bar-hit':'受击血条短促震动，当前血量与滞后的损失区分别缩退，亮缘和碎屑强化损血反馈。',
 'ui/heart-lost':'血量爱心闪白、挤压并破碎，暗色残影和散开的碎片保留原版翻转与落地细节。',
 'ui/level-up':'升级光柱与地面亮环托起文字，字母逐个落位、弹跳和退出，角色轮廓同步染上暖光。',
 'ui/quest-complete':'绶带和任务文字展开停留，折边受光、逐字回弹、斜向扫光与金色闪点分层出现。',
 'moves/arrow-shot':'箭矢在松弦时飞出，沿原版弹道越过场景，在命中点接上短促火星。',
 'moves/dash-strike':'疾冲后的刀光与命中暴击按原版位置和间隔衔接，角色与靶子可独立组合。',
 'moves/earth-stomp':'踏地释放后，目标脚下的岩刺按原版延迟破土，碎石、扬尘和余光逐次落下。',
 'moves/fireball-throw':'手部火焰蓄能、飞行火球与命中爆炸连成一次攻击，烟尘和余烬保持完整消退过程。',
 'moves/ground-pound':'腾空重砸的落地时刻释放地面冲击，裂纹、尘圈与抛出的石块沿原版时序展开。',
 'moves/holy-smite':'目标位置先被圣光标记，随后天罚落下，冲击波、地裂与碎石逐层散去。',
 'moves/ice-lance-throw':'寒光在手边汇聚，冰枪飞向目标，命中后接上翻转冰晶与冰霜碎屑。',
 'moves/lightning-call':'目标处的引雷符印、先导电弧、连续回击与地面放电按原版节奏衔接。',
 'moves/meteor-call':'施法法阵逐步绘制并喷出光柱，陨石随后砸向目标，留下完整火光、烟羽与余烬。',
 'moves/pistol-shots':'三次枪焰、曳光和撞击火星依次触发，每发保留独立种子、弹壳和烟迹。',
 'moves/rocket-launcher':'发射枪焰接上加速飞行的火箭，命中时释放爆炸，飞行截止和爆点时刻保持原版衔接。',
 'moves/sword-combo':'单斩、交叉双斩和重劈三段刀光逐步前移，地裂、落石与扬尘保持各自时序。',
 'scifi/emp-blast':'电磁核心爆开成断续光环，彩色边缘、放电弧与逸散碎光在余波中冷却。',
 'scifi/energy-core':'能量核在金属笼架中脉动，旋转光环、状态灯、跳跃电弧和落地火星形成连续循环。',
 'scifi/force-field':'球形力场的六角网格、掠过反光与局部撞击依次显现，火星沿护罩表面弹开。',
 'scifi/glitch':'角色轮廓被扫描条切开、错位和分色，滚动、像素块及残影保留原版间歇故障节奏。',
 'scifi/hologram':'投影基座托起半透明几何形体，扫描线、分色边缘、转动切面与抖动亮点实时变化。',
 'scifi/jetpack':'双喷口喷出分层火舌，金属壳体反光、冷却烟气和落下的火星保持无缝循环。',
 'scifi/laser-grid':'金属发射器之间的激光按周期明灭，束芯、光晕和喷口火星保留分层细节。',
 'scifi/scanner':'四角扫描框围住可替换轮廓，扫描线扫过身体，进度文字与十格读数条最终变成确认标记。',
 'scifi/teleporter-pad':'金属传送台上的同心环和状态灯流转，束状光丝与上升粒子形成稳定循环。',
 'scifi/tractor-beam':'飞行器投下牵引光锥，石块旋转悬浮，光束条纹、船体和碎光保留前后遮挡。',
 'scifi/warp-in':'高速光线汇聚成可替换轮廓，扫描亮条、白闪与地面光环逐步冷却。',
 'scifi/warp-out':'轮廓被水平跃迁光带拉伸并带走，条纹拖尾、残形和地面闪光逐次消退。',
 'impacts/blunt-hit':'白热钝击团迅速冷却，描边楔形尖刺伸出再缩回，扁平尘圈和土块随冲击飞散。',
 'impacts/bullet-impact':'弹头撞击迸出定向白热火星，细小碎石翻转下落，撞击痕迹与微光随后冷却。',
 'impacts/crit-hit':'锯齿暴击星骤然放大并回弹，圆环裂成飞散弧段，闪光长刺与弹跳碎片交错散去。',
 'impacts/ground-slam':'地面冲击向两侧推进，发光裂纹、站立冲击前沿、翻滚尘圈与碎岩分层展开。',
 'impacts/heavy-landing':'重装落地在轮廓脚边激起尘圈、反弹石块和短促地面冲击，余尘逐渐抬升。',
 'impacts/hit-flash':'受击亮色沿可替换轮廓分段退去，背侧残影与定向速度线强化击打方向。',
 'impacts/hit-spark':'定向命中星在几个关键帧中变形、断开和冷却，火星沿受击方向飞散。',
 'impacts/impact-frame':'黑白冲击帧与密集速度线瞬间切换，保留原版极短的逐帧爆点。',
 'impacts/parry':'格挡点先闪白，金色十字高光、细长射线与收束光环形成清脆弹反反馈。',
 'impacts/ricochet':'弹头擦过硬面，斜向火星、闪点和细小碎屑沿新的方向弹开。',
 'impacts/shield-block':'盾面受击后亮起冲击环与轮廓反光，金色火星弹开，蓝色余辉沿盾缘消退。',
 'projectiles/arrow':'带有木质箭杆、金属箭头和羽翼的箭矢高速掠过，保留细气流与飞行颤动。',
 'projectiles/bullet-tracer':'细长白热曳光带着受光弹头飞行，短火星和逐渐变薄的烟迹沿后方铺开。',
 'projectiles/cannonball':'铁质炮弹沿抛物线飞行并撞击地面，亮面、烟迹、反弹火星与碎屑各自更新。',
 'projectiles/energy-disc':'带有锯齿边缘的能量盘高速旋转，束芯、环状反光和细碎尾迹随转速变化。',
 'projectiles/flare':'信号弹拖着烟迹升空，绽成悬停红星后持续滴落火星，照亮上方烟羽并逐渐熄灭。',
 'projectiles/homing-missile':'金属导弹沿弯曲轨迹追向目标，尾烟逐段留在空中，命中后接上闪光与碎片。',
 'projectiles/laser-bolt':'高亮激光弹带着尖细束芯掠过，分层尾迹与短暂光环保持原版飞行节奏。',
 'projectiles/magic-missile':'魔法飞弹沿弧线前进，亮芯、螺旋尾迹和逸散光粒在命中时散开。',
 'projectiles/muzzle-pistol':'手枪枪口喷出不对称火舌与白热星芒，黄铜弹壳翻转落地，烟缕随后升起。',
 'projectiles/muzzle-shotgun':'霰弹枪口爆出宽阔火焰和分叉闪芒，厚烟与翻转弹壳在余光中散开。',
 'projectiles/muzzle-smg':'连续枪焰按射速交错出现，弹壳抛落，烟迹和细火星保持循环衔接。',
 'projectiles/plasma-shot':'绿色等离子球飞行时不断拉出液滴状尾迹，亮面、流动外缘和光粒持续更新。',
 'projectiles/rocket':'推进火箭的金属壳、涂装机头和稳定翼实时绘制，尾焰、烟迹与火星按速度展开。',
 'nature/acid-splash':'酸液团撞开成带高光的液滴与薄膜，细滴沿抛物线飞出，落地毒光逐渐消退。',
 'nature/boulder':'多面巨石滚动飞行，切面受光、擦地火星、扬尘与落地碎片随姿态更新。',
 'nature/earth-spike':'岩刺从地面分段顶出，迎光切面、发热缝隙和坠落土块保留生长与退场节奏。',
 'nature/healing-bloom':'花茎抬升并展开多层花瓣，叶片、花心、暖色反光与治愈光粒逐步绽放。',
 'nature/leaf-storm':'不同颜色的叶片在气流中翻面回旋，叶脉、前后遮挡和轮廓反光形成连续叶舞。',
 'nature/poison-cloud':'带毒色反光的云团翻卷扩散，内外烟叶、上升微粒和渐薄边缘保持原版层次。',
 'nature/quake':'地裂沿多段震动逐步张开，岩层下沉，热光、碎石和抬升尘雾随后退去。',
 'nature/root-snare':'根须从脚边破土并沿可替换轮廓缠绕，木质明暗、亮缘、土块与落叶分层显现。',
 'nature/spore-burst':'菌柄托起有受光切面的菌盖，孢子喷出并漂浮，薄雾与闪点在落地前逐渐消退。',
 'nature/thorns':'多根荆棘按不同速度破土生长，尖刺明暗、绿色脉光和飞散土粒随退场逐步熄灭。',
 'nature/tornado':'漏斗风柱带着多层尘带旋转，叶片和碎屑沿气流升降，柱体明暗保留透视层次。',
 'nature/toxic-puddle':'毒池表面起伏并泛出虹彩，气泡破裂、黏液边缘和淡淡毒雾形成连续循环。',
 'nature/vine-whip':'藤蔓从地面盘起后弹性甩出，尖刺、鞭梢爆点、飞溅汁液和脱落叶片按原版时序收回。',
 'critters/bat':'蝙蝠的骨架和翼膜随振翅形变，耳部、眼光、描边与身体摆动保持原版层次。',
 'critters/bird':'飞鸟的近远翅按不同透视拍动，胸羽、尾翼、脚部和轮廓高光随飞行起伏。',
 'critters/butterfly':'双色蝶翼翻面开合，翅脉、斑点、触角与身体摆动在闭合循环中连续变化。',
 'critters/eyeball':'魔眼悬浮转动，虹膜跟随视线移动，眼球高光、血肉尾部和细小血管实时绘制。',
 'critters/fish-school':'鱼群沿错开的轨迹游弋，鱼身、条纹、尾鳍与前后遮挡形成连续群游。',
 'critters/flying-skull':'受光骨颅在火焰中悬浮，火舌逐层合并，烟气、余烬和落地火星保留循环衔接。',
 'critters/frog':'青蛙蓄力、伸腿跃起并挤压落地，身体明暗、腹部、足部与落地扬尘随姿态更新。',
 'critters/ghost':'幽灵沿波动轨迹漂浮，半透明身体、飘动下摆、面部和冷光随循环呼吸变化。',
 'critters/jellyfish':'水母伞体收缩舒展，半透明明暗、发光纹路和多根触须保持弹性摆动。',
 'critters/slime':'史莱姆挤压起跳并弹性落地，果冻体高光、底部反光和飞溅小滴随形体重新计算。',
 'critters/snake':'蛇身沿曲线蜿蜒，背腹配色、鳞面明暗、舌尖和擦地扬尘随身体波动更新。',
 'critters/wisp':'灵火沿闭合轨迹飘游，亮芯、层叠火舌、尾迹与游离光点保留原版细小变化。',
};
const labels:Record<string,string>={light:'光照强度',seed:'随机种子',palette:'主色阶',ribbon:'绶带色阶',title:'标题文字',text:'显示文字',label:'标签文字',word:'结束文字',go:'开场色阶',count:'数量',from:'起始数量',to:'目标比例',fringe:'色散颜色',metal:'金属色阶',sparks:'火花色阶',radius:'半径',split:'分色',length:'长度',hull:'船体色阶',stone:'岩石色阶',width:'宽度',warm:'暖光颜色',dust:'扬尘色阶',clod:'土块颜色',height:'高度',aim:'瞄准角度',reach:'范围',side:'方向',lines:'速度线数量',wood:'木质色阶',steel:'钢刃色阶',wind:'气流颜色',smoke:'烟雾色阶',speed:'飞行速度',size:'尺寸',teeth:'锯齿数量',brass:'黄铜色阶',shell:'弹壳色阶',paint:'涂装色阶',glow:'辉光色阶',petal:'花瓣色阶',heart:'花心色阶',leaves:'叶片色阶',spread:'扩散倍率',cap:'菌盖色阶',stem:'菌柄色阶',soil:'土壤色阶',sheen:'表面虹彩',thorn:'尖刺色阶',eyes:'眼部色阶',breast:'胸羽色阶',spots:'斑点色阶',flesh:'血肉色阶',iris:'虹膜色阶',hover:'悬浮高度',stripe:'条纹色阶',bone:'骨骼色阶',floor:'显示地面',belly:'腹部色阶',hop:'弹跳高度'};
const posters:Record<string,number>={'moves/arrow-shot':.7,'moves/dash-strike':.7,'moves/earth-stomp':.9,'moves/fireball-throw':1.6,'moves/ground-pound':1.0,'moves/holy-smite':.85,'moves/ice-lance-throw':1.2,'moves/lightning-call':.8,'moves/meteor-call':2.6,'moves/pistol-shots':.7,'moves/rocket-launcher':1.4,'moves/sword-combo':1.4,'ui/achievement':1.1,'ui/coin-collect':.9,'ui/level-up':1.5,'ui/quest-complete':1.1,'scifi/scanner':.9,'impacts/crit-hit':.066,'impacts/hit-spark':.033,'impacts/blunt-hit':.033,'impacts/parry':.1,'impacts/impact-frame':.033,'projectiles/laser-bolt':.2,'projectiles/arrow':.2,'projectiles/muzzle-pistol':.033,'projectiles/muzzle-shotgun':.033,'projectiles/muzzle-smg':.1};
export const COMPLETE_EFFECTS:Effect[]=Object.entries(COMPLETE_META).map(([id,m])=>{
 const category=id.split('/')[0],parameters:Parameter[]=category==='moves'?[]:[{key:'light',label:labels.light,type:'number',default:1,min:0,max:2,step:.05}];
 for(const[k,v]of Object.entries(m.options)){
  const label=labels[k]??k;
  if(k==='seed')parameters.push({key:k,label,type:'number',default:v as number,min:1,max:999999,step:1});
  else if(Array.isArray(v))v.forEach((c,i)=>parameters.push({key:k+i,label:label+' '+(i+1),type:'color',default:c}));
  else if(typeof v==='boolean')parameters.push({key:k,label,type:'boolean',default:v});
  else if(typeof v==='number'){
   let min=Math.round(v*.65),max=Math.round(v*1.4),step=1;
   if(v>0&&v<2){min=0;max=v<=1?1:2;step=.05;}
   if(k==='aim'){min=-Math.PI;max=Math.PI;step=.01;}
   if(k==='side'){min=-1;max=1;step=1;}
   if(k==='count'||k==='teeth'||k==='lines'||k==='from'&&id!=='ui/health-bar-hit'){min=Math.max(1,Math.floor(v*.65));max=id==='ui/countdown'?3:Math.max(min+1,Math.ceil(v*1.4));}
   parameters.push({key:k,label:id==='ui/health-bar-hit'?(k==='from'?'起始血量':'目标血量'):label,type:'number',default:v,min,max,step});
  }else parameters.push({key:k,label,type:typeof v==='string'&&v.startsWith('#')?'color':'text',default:v as string,...(typeof v==='string'&&!v.startsWith('#')?{maxLength:24}:{})});
 }
 return {id,name:names[id],english:m.name,category,categoryName:categoryNames[category],description:details[id]??descriptions[category],tags:[...m.tags,...(id==='moves/fireball-throw'?['fire','throw']:[]),categoryNames[category],names[id],'原版','精细','原生'],color:({ui:'#ffca79',moves:'#ffc18a',scifi:'#8ae8ff',impacts:'#ffe066',projectiles:'#ff9a86',nature:'#a8e070',critters:'#b4a2ff'})[category]!,duration:m.duration+(m.loop?0:1/m.fps),loop:m.loop,posterTime:posters[id]??Math.min(m.duration*.3,.5),parameters,sourceMatched:true,nativeBackend:'wasm-rgba'};
});
