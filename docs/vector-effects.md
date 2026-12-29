# HYA Gallery 原创矢量特效

图库收录 **1,000 个特效**，包括 756 个矢量特效与 244 个像素特效。另有 2 个独立角色与靶子，供预览时叠加使用。资源包共 1,002 项，均可单独导出。

## 先看动作

运行 `npm run dev`，在终端给出的地址打开图库。试试搜索「武器 劈砍」「拖尾」或「落雷」，也可以输入下表中的中文名，拖动时间轴或点按逐帧按钮。选定效果后复制地址，可以直接定位到同一素材。

![刀剑与武器特效的 HYA 播放器画面](vector-effects-preview.png)

| 类型 | 可以先看 | 观察要点 |
| --- | --- | --- |
| 刀剑斩击、异形兵器、命中与爆破 | 月下燕返、风雷双斧、火星炸裂 | 刃口与尾迹宽度、第二击的时间、碎屑外抛 |
| 秘法与召唤、守护与回复、花木与精灵 | 六芒星咒、圣光印记、万花归心 | 旋转方向、符文显现、花瓣展开 |
| 烈焰与熔铸、寒冰与晶体、水流与深海 | 焦土喷涌、极夜流光、深海宝珠 | 火焰摆动、极光错峰、抛物线水滴 |
| 岩土与沙暴、风暴与雷击、星界与时空 | 沙海沉日、霹雳落地、行星摇篮 | 远近沙丘、闪电回闪、星环遮挡 |
| 幽冥与咒术、射击与弹幕、机甲与电子 | 傀儡牵丝、孔雀开屏、维修协议 | 纸面具与针雨、扇形弹道、收束光束 |
| 水墨与纸艺、循环光环、宝物与反馈 | 墨龙出卷、寒夜庇护、宝箱开锁 | 卷轴展开、循环接缝、奖励出现时机 |

![元素与星界技能的 HYA 播放器画面](vector-elements-preview.png)

## 制作思路

- 参考 [Unity Visual Effect Graph 示例](https://github.com/Unity-Technologies/VisualEffectGraph-Samples) 的拖尾、魔法效果分层。斩击把宽刃、细亮边和命中火花分开控制。
- 参考 [Unreal Engine Niagara 的事件与响应](https://dev.epicgames.com/documentation/en-us/unreal-engine/events-and-event-handlers-in-niagara-effects-for-unreal-engine) 和[拖尾示例](https://dev.epicgames.com/documentation/en-us/unreal-engine/how-to-create-a-ribbon-effect-in-niagara-for-unreal-engine)。水弹落地先聚成水珠，再在落点触发水花与涟漪。HYA 用预先编排的时间和位置表达联动，游戏中的碰撞判定由接入方处理。
- 参考 [Godot 粒子拖尾](https://docs.godotengine.org/en/stable/tutorials/3d/particles/trails.html) 的分段和宽度控制。沿曲线用相邻采样点求切线，再沿法线展开左右边界，避免转弯处分裂。

图形和动作均在本项目中编写。上述链接用作设计参考。成品采用 2D 矢量路径、渐变、叠加混合与关键帧，未导入外部引擎的素材、着色器或运行库。

## 编辑与扩展

[动作清单](../src/vfx/scores.ts) 分 18 类，每类 42 个。共有 124 种可组合的图形与动作。每条记录包含中文名、英文标识、调色板和按前后顺序排列的图层。例如第一条记录为

```text
月下燕返 swallow-return tide crescent-14 reverse24*76~9 flare-14*49@64,-16
```

- `crescent-14` 将第一道弧光转动 −14°。
- `reverse24*76~9` 将回斩旋转 24° 并缩至 76%，延后总时长的 9%。
- `flare-14*49@64,-16` 把命中闪光缩至 49%，相对中心向右移动 64、向上移动 16 个设计单位。

[编排器](../src/vfx/compose.ts) 使用 320 × 180 设计坐标、60 fps 时间基准和起势、主击、消散三个提示点。可编辑主色、高光色、展开幅度、粒子密度和种子。相同参数可重建相同二进制。42 个[循环光环](../src/vfx/aura.ts)在动作消退时保留持续运动的底层。

单个新增 HYA 的中位大小为 21,212 字节，最大为 51,260 字节。默认资源包读取预先生成的文件，修改后的 ZIP 和 HYAP 在后台线程中生成，保留当前选中项的编辑结果。单个 HYA 的上限为 32 MiB，HYAP 共享包的上限为 64 MiB，可容纳额外媒体。每次筛选首批展示 48 项，后续按帧补齐。素材切换保留已有卡片。

## 复测

在具备同级 Engine、UI 构建产物和 WebGPU 浏览器的工作区执行以下命令。图库的 GitHub Pages 构建使用仓库内运行时。

```powershell
node --experimental-strip-types scripts/generate.ts
npm run typecheck
npm test
npm run build:pages
$env:ALL_MOTION='1'
node --experimental-strip-types scripts/vfx-gpu.mjs chrome
node --experimental-strip-types scripts/vfx-gpu.mjs msedge
node --experimental-strip-types scripts/vfx-gallery.mjs chrome
node --experimental-strip-types scripts/vfx-gallery.mjs msedge
node --experimental-strip-types scripts/vfx-review.mjs chrome
```

- 单测检查原版字节基线、可编辑往返、循环首尾值和参数变化。去除颜色、随机种子、角度、位置、缩放、时间与图层顺序后，756 个动作的图层组合仍各不相同。
- GPU 测试比较起势和主击，回到主击后要求截图相同。循环项额外检查接缝处画面非空和截图大小变化。该检查只采样关键时刻。
- 网页测试覆盖搜索、中途切换像素与矢量、预设参数修改、重新载入、移动布局和独立消费端。下载默认包时若静态服务返回空内容，会改由浏览器后台生成。测试比对 ZIP、HYAP 的默认文件和修改后包内的 1,002 份 HYA。
- 构图复核需要 FFmpeg，可通过环境变量 `FFMPEG` 指定程序。脚本把主击截图缩为 32 × 18 灰度图，扣除背景后计算余弦相似度。分数用于找出值得复查的组合。相同主题仍会共享一些图形和运动方式。主击截图无法衡量整个动作的节奏和手感。

生产包只包含 HYA、预设、清单与说明。静态预览图和测试截图不参与播放。
