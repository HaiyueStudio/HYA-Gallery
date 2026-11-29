import {ELEMENT_EFFECTS} from './element-catalog.ts';
import {MELEE_EFFECTS} from './melee-catalog.ts';
import {FIRE_EFFECTS} from './fire-catalog.ts';
import {LIGHTNING_EFFECTS} from './lightning-catalog.ts';
import {ICE_EFFECTS} from './ice-catalog.ts';
import {WEATHER_EFFECTS} from './weather-catalog.ts';
import {ACTOR_EFFECTS} from './actor-catalog.ts';
export type ParameterValue = number | string | boolean;
export type Parameters = Record<string, ParameterValue>;
export interface Parameter {
  key: string; label: string; type: 'number' | 'color' | 'text' | 'boolean';
  default: ParameterValue; min?: number; max?: number; step?: number; unit?: string;
}
export interface Effect {
  id: string; name: string; english: string; category: string; categoryName: string;
  description: string; tags: string[]; color: string; duration: number; loop: boolean;
  posterTime: number; parameters: Parameter[];
  batch?: 2; sourceMatched?: boolean; nativeBackend?: 'wasm-rgba';
}
const seed: Parameter = {key:'seed',label:'随机种子',type:'number',default:7,min:0,max:999999,step:1};
const tone = (color: string): Parameter => ({key:'color',label:'主色调',type:'color',default:color});
const amount = (key:string,label:string,value:number,min:number,max:number,unit=''): Parameter => ({key,label,type:'number',default:value,min,max,step:1,unit});
export const PLANNED_EFFECTS: Effect[] = [
  ...MELEE_EFFECTS,
  ...FIRE_EFFECTS,
  ...ICE_EFFECTS,
  ...LIGHTNING_EFFECTS,
  ...ELEMENT_EFFECTS,
  ...ACTOR_EFFECTS,
  ...WEATHER_EFFECTS,
  {id:'ui/damage-number',name:'暴击浮字',english:'Damage number',category:'ui',categoryName:'界面反馈',description:'数字从命中火花中弹起，轻微挤压回弹，再向上消散。',tags:['伤害','数字','暴击','浮字','damage','number','text','hit'],color:'#ff8e9b',duration:1.5,loop:false,posterTime:.35,parameters:[tone('#ff657f'),{key:'text',label:'伤害文字',type:'text',default:'-128'},amount('size','字形尺寸',4,2,6,'px'),amount('sparks','火花数量',22,0,45),seed]},
  {id:'transitions/burn-away',name:'焚尽转场',english:'Burn away',category:'transitions',categoryName:'转场',description:'炽亮的燃烧边缘从四周合拢，短暂停留，再从中心烧开。',tags:['转场','燃烧','溶解','焚烧','burn','wipe','transition','dissolve'],color:'#ffb575',duration:3,loop:false,posterTime:.82,parameters:[tone('#ff9d48'),amount('roughness','边缘起伏',20,4,38,'px'),amount('embers','飞散余烬',48,8,90),seed]},
  {id:'moves/fireball-throw',name:'焰弹投掷',english:'Fireball throw',category:'moves',categoryName:'组合招式',description:'抬手蓄能，抛出火球。飞行、命中停顿、爆炸与烟尘连成一次攻击。',tags:['组合','火球','投掷','招式','爆炸','fire','fireball','throw','move','projectile'],color:'#ffca79',duration:3.6,loop:false,posterTime:1.2,parameters:[tone('#ff994b'),amount('radius','火球半径',12,6,21,'px'),amount('sparks','爆炸火花',40,12,80),amount('distance','弹道距离',146,95,175,'px'),{key:'actor',label:'显示演示角色',type:'boolean',default:true},seed]},
  {id:'water/fountain',batch:2,name:'泉涌水花',english:'Fountain',category:'water',categoryName:'水',description:'水珠沿抛物线向两侧散开，在池面激起细波与碎光。',tags:['水','喷泉','水花','池水','fountain','water','splash'],color:'#87ddff',duration:3,loop:true,posterTime:1.1,parameters:[tone('#69cffa'),amount('height','喷泉高度',72,38,103,'px'),amount('droplets','水珠数量',42,18,72),seed]},
  {id:'scifi/force-field',batch:2,name:'蜂巢力场',english:'Force field',category:'scifi',categoryName:'科幻',description:'六角网格依次点亮，光环和扫描波围住能量核心。',tags:['科幻','护盾','力场','蜂巢','force','field','shield','scifi'],color:'#91f0ee',duration:3,loop:true,posterTime:1.1,parameters:[tone('#62dedb'),amount('radius','力场半径',47,28,62,'px'),amount('panels','网格数量',19,7,31),seed]},
  {id:'impacts/parry',batch:2,name:'瞬光格挡',english:'Parry',category:'impacts',categoryName:'命中',description:'格挡点闪出十字高光，扇形碎芒与双层冲击波向外展开。',tags:['命中','格挡','弹反','火花','parry','impact','block'],color:'#ffe7a1',duration:1.1,loop:false,posterTime:.2,parameters:[tone('#ffd979'),amount('radius','冲击半径',33,18,49,'px'),amount('sparks','迸射火花',36,16,64),seed]},
  {id:'projectiles/laser-bolt',batch:2,name:'迅光弹道',english:'Laser bolt',category:'projectiles',categoryName:'弹道',description:'明亮能量弹掠过，拉出渐隐曳光，在终点散成短促光屑。',tags:['弹道','激光','能量弹','曳光','laser','bolt','projectile','tracer'],color:'#80eaff',duration:1.6,loop:false,posterTime:.66,parameters:[tone('#5de4ff'),amount('distance','飞行距离',184,110,224,'px'),amount('width','弹芯宽度',5,2,9,'px'),amount('sparks','尾迹光屑',24,10,44),seed]},
  {id:'spawn/respawn-beam',batch:2,name:'星束重生',english:'Respawn beam',category:'spawn',categoryName:'出生与死亡',description:'地面光阵蓄亮，垂直光束降落，角色从星点中逐渐显现。',tags:['出生','重生','复活','光束','respawn','spawn','beam'],color:'#b6c7ff',duration:2.8,loop:false,posterTime:1.1,parameters:[tone('#a3baff'),amount('height','光束高度',111,64,140,'px'),amount('rays','光束数量',14,6,24),{key:'actor',label:'显示演示角色',type:'boolean',default:true},seed]},
  {id:'arcane/rune-circle',batch:2,name:'星轨法阵',english:'Rune circle',category:'arcane',categoryName:'奥术',description:'双层环轨反向流转，几何符文沿外圈排列，星芒在中心呼吸。',tags:['奥术','法阵','符文','魔法','rune','circle','arcane','magic'],color:'#c6a3ff',duration:4,loop:true,posterTime:1.2,parameters:[tone('#b78aff'),amount('radius','法阵半径',54,32,70,'px'),amount('runes','符文数量',12,6,20),seed]},
  {id:'holy/heal',batch:2,name:'澄光治愈',english:'Heal',category:'holy',categoryName:'神圣',description:'柔光从足下升起，十字治愈符号与亮粒绕着角色缓缓浮升。',tags:['神圣','治疗','回复','治愈','heal','holy','health'],color:'#a6ffd9',duration:2.6,loop:false,posterTime:.9,parameters:[tone('#80efba'),amount('rise','浮升高度',65,34,90,'px'),amount('motes','治愈光粒',32,16,56),{key:'actor',label:'显示演示角色',type:'boolean',default:true},seed]},
  {id:'status/poisoned',batch:2,name:'萤毒缠身',english:'Poisoned',category:'status',categoryName:'状态',description:'毒雾在脚边盘绕，气泡沿角色两侧升起，顶上闪着中毒标记。',tags:['状态','中毒','毒','气泡','poisoned','poison','status','debuff'],color:'#b5eb86',duration:3,loop:true,posterTime:1.1,parameters:[tone('#a1df66'),amount('radius','毒雾范围',27,17,40,'px'),amount('bubbles','毒泡数量',24,12,42),{key:'actor',label:'显示演示角色',type:'boolean',default:true},seed]},
  {id:'nature/leaf-storm',batch:2,name:'回旋叶舞',english:'Leaf storm',category:'nature',categoryName:'自然',description:'深浅叶片沿螺旋气流环绕，叶脉闪过，细小花粉散在风中。',tags:['自然','树叶','叶舞','风','leaf','storm','nature','wind'],color:'#a9dc91',duration:4,loop:true,posterTime:1.2,parameters:[tone('#86c86e'),amount('radius','旋风半径',62,35,81,'px'),amount('leaves','叶片数量',36,16,60),seed]},
  {id:'pickups/coin-spin',batch:2,name:'流光金币',english:'Coin spin',category:'pickups',categoryName:'拾取物',description:'金币轻轻浮动并翻转，刻纹掠过亮边，星点围绕拾取物闪烁。',tags:['拾取','金币','金钱','奖励','coin','spin','pickup','loot'],color:'#ffe18a',duration:2.4,loop:true,posterTime:.3,parameters:[tone('#ffd35e'),amount('radius','金币半径',18,11,27,'px'),amount('glints','闪光数量',16,8,30),seed]},
  {id:'critters/butterfly',batch:2,name:'流萤蝶翼',english:'Butterfly',category:'critters',categoryName:'小生物',description:'双色蝶翼轻快开合，触角随身体摆动，翅缘洒出微亮尘点。',tags:['小生物','蝴蝶','蝶翼','飞舞','butterfly','critter','insect'],color:'#efa7ff',duration:3,loop:true,posterTime:.4,parameters:[tone('#d38ce8'),amount('span','蝶翼跨度',29,17,41,'px'),amount('motes','翅缘光尘',20,8,36),seed]},
];
export const PENDING_EFFECTS=PLANNED_EFFECTS.filter(e=>e.sourceMatched&&!e.nativeBackend);
export const EFFECTS=PLANNED_EFFECTS.filter(e=>!e.sourceMatched||e.nativeBackend);
export const CATEGORIES = [...new Map(PLANNED_EFFECTS.map(e=>[e.category,{id:e.category,name:e.categoryName}])).values()];
export function defaults(effect:Effect): Parameters { return Object.fromEntries(effect.parameters.map(p=>[p.key,p.default])); }
export function normalizeParameters(effect:Effect,input:Record<string,unknown> = {}): Parameters {
  const out:Parameters={};
  for(const p of effect.parameters){
    const raw=input[p.key]??p.default;
    if(p.type==='number'){
      const n=Number(raw); if(typeof raw==='string'&&raw.trim()===''||!Number.isFinite(n)) throw new TypeError(`${p.label}必须为有限数字`);
      const step=p.step??1; out[p.key]=Math.max(p.min!,Math.min(p.max!,Math.round(n/step)*step));
    } else if(p.type==='color'){
      if(typeof raw!=='string'||!/^#[0-9a-f]{6}$/i.test(raw))throw new TypeError('颜色必须是六位十六进制色值');out[p.key]=raw.toLowerCase();
    } else if(p.type==='boolean'){
      if(typeof raw!=='boolean')throw new TypeError(`${p.label}必须为布尔值`);out[p.key]=raw;
    } else {
      if(typeof raw!=='string'||raw.length>12||!/^[-+0-9A-Za-z!? .]*$/.test(raw))throw new TypeError('文字限 12 位拉丁字母、数字、空格及 -+!? .');out[p.key]=raw;
    }
  }
  return out;
}
const norm=(s:string)=>s.normalize('NFKC').toLowerCase().trim();
function distance(a:string,b:string):number {
  let prev=Array.from({length:b.length+1},(_,i)=>i),before=prev;
  for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++){next[j]=Math.min(next[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])next[j]=Math.min(next[j],before[j-2]+1);}before=prev;prev=next;}return prev[b.length];
}
export function searchEffects(query:string,category='all',loop='all'):Effect[]{
  const tokens=norm(query).split(/\s+/).filter(Boolean);
  return EFFECTS.filter(e=>(category==='all'||e.category===category)&&(loop==='all'||e.loop===(loop==='loop'))).map(effect=>{
    const fields=[effect.id,effect.name,effect.english,effect.categoryName,...effect.tags,effect.description].map(norm);
    const words=fields.flatMap(f=>f.split(/[\s/\-]+/));let score=0;
    for(const q of tokens){if(fields.some(f=>f===q)){score+=100;continue;}if(fields.some(f=>f.includes(q))){score+=70;continue;}const d=Math.min(...words.map(w=>distance(q,w)));if(q.length>=3&&d<=Math.max(1,Math.floor(q.length*.25)))score+=30-d;else return {effect,score:-1};}
    return {effect,score};
  }).filter(x=>x.score>=0).sort((a,b)=>b.score-a.score).map(x=>x.effect);
}
