// The first phrase is the inspector label. Additional terms support
// searching by motion or silhouette across categories.
const labels:Record<string,string>={
  crescent:'弧光横斩 劈砍 刀光 拖尾',draw:'拔刀一闪 居合 劈砍 刀光',wheel:'旋斩 回旋 劈砍 拖尾',
  sickle:'弯月斩 弯刀 劈砍',reverse:'回身斩 回旋 劈砍 拖尾',cleave:'纵劈 重斩 劈砍',
  brush:'墨痕斩 毛笔 劈砍 拖尾',lash:'长鞭抽击 鞭子 拖尾',blaze:'火焰斩 燃烧 劈砍',
  riposte:'反击斩 格挡 劈砍',thrust:'疾刺 突进 刺击 拖尾',lance:'枪突 长枪 突刺',
  sabre:'刀光追击 弯刀 劈砍',axe:'战斧挥砍 斧头 劈砍',reaper:'镰刀收割 勾镰 劈砍',chain:'锁链伸展 铁链 缠绕',
  impact:'放射冲击 暴击 命中',bang:'爆裂 火花 爆炸',flare:'星芒闪光 高光 镜头光斑',fracture:'碎裂 裂纹',
  nova:'星爆 爆炸',ripple:'涟漪扩散 水波',shock:'冲击波 震荡',break:'环形破碎 破甲',fault:'地裂 裂缝',
  bolt:'电弧跳跃 闪电 雷击',whirl:'旋涡 卷吸',coil:'盘旋 气旋',arrow:'飞矢 弓箭 拖尾',comet:'彗星掠过 流星 拖尾',
  shuriken:'飞镖旋转 手里剑',seal:'六芒星阵 魔法阵 符文',compass:'罗盘转动 魔法阵',gate:'地面法阵 传送门 召唤',
  pentacle:'五芒星阵 魔法阵 符咒',wings:'羽翼展开 天使 翅膀',bat:'蝠翼展开 恶魔 翅膀',crystal:'晶体浮现 水晶 棱镜',
  orb:'光球凝聚 能量球',moon:'月影 月亮',eye:'魔眼睁开 眼睛 凝视',guard:'盾牌格挡 护盾 防御',cross:'十字回复 治疗 加血',
  crest:'纹章显现 勋章',dome:'弧形护罩 护盾 结界',crown:'王冠显现 加冕',atom:'电子环绕 原子',orbit:'星轨环绕 轨道',
  flower:'花瓣绽放 开花',lotus:'莲花展开 花瓣',clover:'四叶草 幸运',monarch:'彩蝶振翅 蝴蝶',swarm:'群蝶飞舞 蝴蝶',
  vine:'藤蔓生长 缠绕',thorn:'荆棘突刺 尖刺',glacier:'冰柱突起 冰锥',basalt:'岩柱突起 地刺',pyre:'烈火升腾 火焰',
  wisp:'灵火浮动 鬼火',curtain:'火幕铺开 火墙',wave:'卷浪 海浪',silk:'飘带起伏 丝带 拖尾',snow:'雪花展开 寒冰',
  lock:'准星锁定 瞄准',iris:'光圈旋转 镜头',hex:'六边形阵列 六角',rail:'激光贯穿 光束 射线',twin:'双束激光 光束 射线',
  rain:'飞刃落雨 飞刀 弹幕',salvo:'火箭齐射 导弹 弹幕 拖尾',fan:'扇形散射 飞刀 弹幕',tracer:'曳光连射 子弹 弹幕 拖尾',
  honey:'蜂巢阵列 六角 护盾',glitch:'信号错位 故障 干扰',sonar:'声波扩散 雷达',signal:'频谱起伏 波形',drone:'无人机升起 机甲',
  fog:'雾气弥漫 烟雾',ash:'烟尘翻涌 灰烬',cyclone:'龙卷风 气旋',fall:'光雨落下 坠落',ascend:'光柱上升 升级',
  abyss:'黑洞引力 吞噬',quasar:'星核喷流 类星体',stars:'星座连线 星光',skull:'骷髅印记 死亡 中毒',heart:'心形跳动 爱心',
  clock:'时钟转动 时间',hourglass:'沙漏翻转 时间',ghost:'幽灵浮现 鬼魂',warning:'警告闪现 感叹号',
  claw:'爪痕撕裂 撕扯',stroke:'墨迹挥洒 毛笔 泼墨',rake:'多重爪击 连斩',parasol:'纸伞展开 油纸伞',fold:'折扇展开 扇子',
  crane:'纸鹤飞过 折纸',dragon:'游龙腾跃 龙形',bow:'拉弓放弦 弓箭',blade:'长剑显现 武器 剑刃',bell:'钟摆振荡 铃铛',
  key:'钥匙浮现 开锁',diamond:'宝石显现 菱形',splash:'水花飞溅 水滴 喷泉',bubble:'气泡上浮 泡泡',torrent:'急流穿行 水流 拖尾',
  tongue:'火舌摆动 火焰 燃烧',fork:'落雷回闪 闪电 雷击',gale:'疾风回卷 旋风',dunes:'沙丘起伏 沙尘',shards:'晶片飞散 碎片',
  hammer:'战锤砸落 锤击',planet:'行星环绕 星球',warp:'空间折跃 隧道 传送',tentacles:'触手旋卷 深渊',mask:'狐面浮现 面具',
  kunai:'苦无连射 暗器 飞刀',scroll:'卷轴展开 纸张',satellite:'卫星展开 太空',aurora:'极光流动 幕帘',
  sanctuary:'光墙升起 结界 屏障',aureole:'日芒外放 光环',cometbuds:'花蕾旋转 拖尾',repair:'光束收拢 维修'
};
export function describe(brush:string){
  const label=labels[brush];
  if(!label)throw Error('Missing brush description '+brush);
  return label.split(' ');
}
