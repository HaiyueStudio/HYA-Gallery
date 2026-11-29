> 历史图集方案，已停止正式交付。本文的帧图集验收不代表原生实现通过；当前状态见 [原生迁移方案](native-migration.md)。

# 近战效果精细还原

本轮将近战从一个近似刀光原型替换为原版的全部 12 项。源码固定为 pixelfx 提交 `5294518ce7c72e48b6100a744596e0acf57f2826`，副本和逐文件 Git blob SHA 位于 `vendor/pixelfx/UPSTREAM.json`。原始文件保持不变；没有包含 Patch Pixel 字体。

| 动效 | 保留的主要细节 |
| --- | --- |
| 弦月刀光 sword-slash | 倾斜弦月、内侧回声、刀尖闪光、白热到深蓝的冷却、落地火花 |
| 回旋斩 spin-slash | 身后暗面、身前亮面、倾斜闭环、白闪、点状消散 |
| 交叉双斩 double-slash | 两段交叉刀光、交点爆光、十字残痕、两次停顿 |
| 破空突刺 thrust | 多束刺线、长四角星、穿刺环、速度线 |
| 三重爪击 claw-swipe | 三道错时爪痕、裂口收缩、橙红冷却、热屑与滴落 |
| 匕首连击 dagger-flurry | 多角度小斩、连续短停顿、收尾大斩与爆光 |
| 重锤撼地 hammer-smash | 重锤轨迹、冲击穹顶、地裂、碎石弹跳、扬尘 |
| 烈焰重劈 heavy-cleave | 蓄光、加速重弧、砸地白闪、发光地裂、烟尘与余烬 |
| 幽镰收割 scythe-reap | 巨大暗弧、苍白刃缘、尾部撕裂、幽丝与冷雾 |
| 长枪横扫 spear-sweep | 低位长弧、前后层次、贴地扬尘与碎砾 |
| 升龙重击 uppercut | 上升刀弧、漫画冲击星、粗描边、放射线与星芒 |
| 裂空鞭击 whip-crack | 加速传递的鞭环、鞭梢翻转、爆响、气环与烟尘 |

Gallery 保留所有原始刀光和火花色阶，可修改 seed、光照、碎石/描边颜色及原版提供的半径、突刺距离、鞭长。默认“完整招式”包含原版像素角色、蓄力、残影、受击木桩、落尘、命中停顿和震屏。关闭该开关导出纯特效，用于游戏自己的角色；两种模式的画布、时长、原点和事件随素材保存。

绘制使用原版 `createAct` / `createFx`、Painter、粒子模拟和骨骼逻辑。与原版 Gallery 一样每秒更新 30 次；`createFx` 内部再细分到约 120 Hz。完整招式时长包含蓄力、按 30 Hz 实际执行的停顿和恢复，因而长于原版 meta 中仅特效本身的 duration。

## HYA 表达与接入

这批效果使用内嵌 PNG 图集和标准 `sprite2d.uvRectTrack`，元数据为 `representation: embedded-atlas`、`fidelity: upstream-frames`。导出仍是单个 HYA，不需要旁置图片、pixelfx 运行时或自定义 Engine handler。修改参数会重新运行原始逻辑并烘焙所有帧。原版骨骼缓存使用近似姿势键，首次生成顺序会影响极少量像素；初始化时按固定顺序预热全部近战姿势，保证调参和浏览顺序不影响输出。默认资源优先读取已经生成的 HYA，保留其字节并减少重复生成。

透明度和光照采用原版透明 PNG 导出所使用的 `composite(frame, rgba, null)`。图集保留它的像素结果；它把光照合进透明 RGBA，因此在不同背景上的混合不等同于原版运行时对背景再逐层做加色合成。当前 Engine 公共 sprite2d 接口没有图集逐层加色和最近邻采样配置，本轮没有修改兄弟仓库或引入私有接口。

为保持像素清晰，示例播放器以 HYA 原始像素尺寸渲染 GPU 画布，再通过 `image-rendering: pixelated` 放大。游戏可以采用同样的低分辨率画布或渲染视图；在高分辨率画布中任意缩放 sprite 时，当前 Engine 的线性采样可能使边缘变软。缩放和镜像仍可在 Gallery 中预览。

单文件 HYA 的可选创作元数据包含源提交、路径、完整/纯效果模式、帧率、帧数、原始招式时序以及 MIT 许可。整包同时附 `THIRD_PARTY_NOTICES.txt`。原版停顿和震屏已经烘焙，游戏不要再次施加同一段停顿。

HYA 画布按常规从左上角计坐标，创作元数据的 `origin` 标记角色脚下的攻击原点。附着到游戏角色时，令 `facing` 为 1 或 -1、缩放为 `zoom`：实体位置取 `角色位置 + [facing * zoom * (canvas.width / 2 - origin[0]), zoom * (canvas.height / 2 - origin[1])]`，`scaleX = facing * zoom`、`scaleY = zoom`。这样镜像后脚下的攻击原点仍与角色对齐。

## 验证

- `npm test`：逐文件上游源码校验；12 项 × 两种模式的所有导出帧，与独立调用原始 API 得到的参考帧逐像素比较，必须完全相同；另有格式、导入、许可和资源边界检查。
- `npm run test:melee`：独立 Chrome + WebGPU 播放实际 HYA，在蓄力、各次命中和恢复等时刻对照原版参考帧。允许 GPU 透明混合的每通道最多 2 级舍入差，平均绝对差须低于 0.02。报告为 `docs/melee-acceptance.json`，左右参考 PNG 位于 `.artifacts/melee-qa/`。
- `npm run test:browser`：完整 Gallery 和独立消费页回归，包括 32 项渲染、修改、下载、可编辑导入、12 项完整/纯效果切换、分类搜索、移动端、角色和 ZIP。

其他 20 项仍为早期重制原型，本轮精细还原范围为近战分类。
