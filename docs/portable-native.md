# 水、近战与转场的原生实现

本轮完成水 12 项、近战 12 项、转场 10 项，共 34 项。原版固定在 `patch-gg/pixelfx@5294518ce7c72e48b6100a744596e0acf57f2826`。水的喷泉与转场的焚尽替换旧原型；近战从待迁移目录转入正式目录。全库现在为 117 项，其中 103 项原版精细还原、2 项独立角色/靶子、12 项几何与轨道原型。其余 83 项 HYA 与迁移前逐字节一致。

## 实现与素材范围

生产 HYA 保存独立 WASM 算法、参数和源信息，由公开的 `org.haiyue.procedural-raster@1` 组件执行。每项只有一个实时程序化组件，零图片资源、零动画轨道。没有 spritesheet、帧图、动画图片、预烘焙像素矩形或 pixelfx effect-id 回调。源码只在开发期结构化降级为有类型的 AssemblyScript；运行时不读取原版 JS，也不包含 JS 解释器。

| 类别 | 数量 | 保留的原版逻辑 |
| --- | ---: | --- |
| 水 | 12 | 折射水泡、波峰明暗、反弹水滴、水冠、粒子落水涟漪、瀑布条纹与泡沫、间歇泉伞状水头、卷浪和旋流 |
| 近战 | 12 | 倾斜刀弧与锥面反解、刀缘色阶、点状余迹、交叉/连续斩击、火花、地裂、烟尘、落地弹跳碎石与幽丝 |
| 转场 | 10 | 百叶、双噪声燃烧前沿、显像管压缩、菱格、故障条带、光圈、像素溶解、碎玻璃几何、斜切与星形光圈 |

近战使用原版 `createFx` 的纯特效逻辑。人物、武器表演与木人桩不内嵌；原版 `act` 的角色招式、受击停顿和震屏不混入纯技能。通过 Gallery 的独立角色预览或游戏示例的角色 HYA 组合使用；技能文件不随角色改变。背景层和前景层合成为单张纯特效输出，不承诺原版人物表演的穿插遮挡。水滴源、落石与瀑布岩台保留原版可编辑开关。

水与近战保持原版每像素的逻辑单位，并为几何参数范围添加透明留边，原点元数据包含留边；独立游戏按原点对齐。

所有转场使用原版 320 × 180、左上原点，保留闭合、停留和揭开的时间。`covered` cue 已逐项验证触发帧全屏 alpha 为 255，可作为场景切换时机；`reveal` cue 按原版阶段发出。改变转场焦点不会改变逻辑画布。

## 可编辑参数与导出

Gallery 沿用现有 UI 组件，支持分类、中英文模糊搜索、颜色阶梯、seed、光照、几何参数、布尔开关和转场焦点坐标。模糊匹配同分时优先匹配英文名称，`sowrd` 和 `water jte` 能找到对应刀光和水流。

新素材采用 recipe version 13，HYA 容器统一 v3。HYA/preset 可恢复参数并校验精确重建；共享 `.hyap` 包可提取独立 HYA，ZIP 不包含参考动画。34 项单文件约 30.2–62.6 KiB，全库 ZIP 为 5,044,387 字节、238 个条目，HYAP 为 4,897,827 字节。

## 验收证据

- [CPU 逐帧报告](portable-native-cpu-acceptance.json)：34 项 × 默认/组合改参/数值最小值/数值最大值，共 136 组、8,240 帧；另有 816 次回拨、跨段和重复 seek、816 次非整帧时间/阶段边界采样，以及 34 次运行中参数重置。原始 RGBA 通道差异为零。
- [真实 WebGPU 报告](portable-native-gpu-acceptance.json)：34 项完整周期、34 项改参采样，2,196 帧比较加 18 次循环回绕，共 2,214 次。采用独立原版 JS 与原生 HYA 在同一 Chrome 中渲染、静态纹理校准后比较，最大通道误差 1，最大平均误差约 0.000402；门槛保持最大 2、平均小于 0.02。
- 时钟遵循引擎 Worker 的累加固定步长，循环完整周期不重复终点；另单独测试回绕。避免帧号除法与累加时间之间的浮点边界差异影响对照。
- 自动化测试共 472 项通过，包含来源与模块哈希、当前 HYA 往返、全库资源、无图集策略、模糊搜索、83 项字节回归和转场完整覆盖。

[默认关键帧的 HYA/原版并排图](portable-native-comparison.png)供目视核对。媒体的 6 组流程与含实际 VSCode Live Server 包的 5 种路径已通过，分别见[媒体验收](portable-native-media-acceptance.json)与[路径验收](portable-native-path-acceptance.json)。每条路径均加载全部 117 项 HYA。Gallery 与独立游戏 29 组功能场景、媒体 6 组和路径 5 组，共 40 组浏览器场景已全部通过，包含全部 117 项渲染/调参/导入导出、新 34 项冷导入与双实例、独立角色、自定义 PNG 和镜像原点对齐。详见[综合验收](portable-native-acceptance.json)与[功能浏览器报告](portable-native-browser-acceptance.json)。浏览器功能场景在相同产品源码与相同应用构建上分段完成，仅修正旧计数断言和 Worker 异步生命周期等待；原失败报告保留在 docs/archive/，没有计入通过项。参考图像仅用于比较，不进入 HYA 或生产 ZIP。

## 运行成本与复现

WASM 内存上限 16 MiB、函数表上限 4,096。真实 WebGPU 验收中的单实例 WASM 内存峰值为 4 MiB。连续播放复用模拟状态；回拨与改参重建状态。燃烧转场初始化需要计算两套噪声场和排序，首帧仍比简单刀光更重：本机该项加载首帧约 340 ms，完整周期平均原生计算约 12 ms，初始化峰值约 292 ms。CPU 报告记录每个变体的运行时间，GPU 报告另记录每帧 CPU、首帧耗时和资源状态；时间受机器与并发验收影响。

复用兄弟目录 Engine/UI 的公开包导出，本轮没有修改它们的源码。

```powershell
npm run build:portable
npm run test:portable-native
npm run test:portable-gpu
npm run typecheck
npm test
npm run generate
npm run build
npm run test:browser
npm run test:paths
```

开发期原版文件清单与精确 Git blob 校验保存在 `vendor/pixelfx/UPSTREAM.json`；原生源码、共享实现与 WASM 的 SHA-256 保存在 `native/water`、`native/melee`、`native/transitions` 各自的 `manifest.json`。生产浏览器只包含静态元数据与原生程序，不导入 `vendor/pixelfx`。
