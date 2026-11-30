# 法术、神圣、登场、道具与状态

本批覆盖固定原版 `patch-gg/pixelfx@5294518ce7c72e48b6100a744596e0acf57f2826` 的 56 项效果，替换同名的 5 个原型。正式库共 168 项：159 项原版原生还原、2 项独立角色/靶子、7 项几何与轨道原型。原有其余 112 项 HYA 保持逐字节一致。

| Gallery 分类 | 数量 | 内容 |
| --- | ---: | --- |
| 法术 | 12 | 光束、追踪飞弹、奥术球、闪现进出、施法法阵、法力爆发、传送门、符文阵、蓄能、群星坠落、时间静止 |
| 神圣 | 10 | 祝福、护盾、圣羽、光环、群体治疗、治疗莲瓣、圣光柱、复活羽翼、天罚、圣日 |
| 登场与消散 | 10 | 金币掉落、粒化、焚烧溶解、孵化、烟团、重生、碎裂、灵魂升起、传送门登场、召唤显形 |
| 道具 | 11 | 宝箱、金币、收集爆闪、破碎晶体、宝石、爱心、钥匙、珍宝光柱、药瓶、能量星、经验光球 |
| 状态 | 13 | 流血、灼烧、魅惑、混乱、诅咒、冰冻、疾行、石化、中毒、狂怒、睡眠、迟缓、眩晕 |

所有条目使用现有 UI 组件，支持分类、中文/英文模糊搜索、参数预览、逐帧与跳转、镜像、HYA 和预设导入导出。光照、随机种子、各级色阶及原版提供的尺寸/数量/风向等参数均可编辑。画布与原点按原版尺寸设置，并为光晕和可编辑尺寸留出边距。

## HYA 中保存什么

每项 HYA v3 保存一个 `org.haiyue.procedural-raster@1` 原生模块及参数。算法在隔离 Worker 中以 WASM 计算，标准 Haiyue 播放器用 WebGPU 绘制每个实例复用的一张输出纹理。生产文档没有图片资源、动画帧或逐帧轨道；也不依赖 pixelfx JS、Gallery 回调或 effect ID 分发器。

符文、问号和字母来自静态字形输入；金币、宝石、药瓶和宝箱的造型、切面、液面、受光、描边在运行时计算。离屏临时图层只保存当前计算中的几何结果，再做描边或切面修饰，不保存动画帧。程序源代码与构建清单位于 `native/arcane`、`native/holy`、`native/spawn`、`native/pickups`、`native/status`，共享实现位于 `native/magic`。

移植保留了原版的 30 Hz 时间采样、120 Hz 仿真、随机数消费顺序、加色与半透明合成、像素取整、布尔值的数值运算、颜色符号与可选参数的语义。独立的形状函数保留各自参数，心形内外环和多个尺寸字形不会覆盖彼此。自写的适应性稳定归并排序对照 [V8 的公开 TimSort 实现](https://github.com/v8/v8/blob/13.6.233/third_party/v8/builtins/array-sort.tq) 保留比较调用顺序，原版随机比较器在更宽的自定义轮廓上也保持相同随机数时序。

本批沿用兄弟目录 Engine/UI 的公共包导出，没有修改两者源码，也没有新增专用运行时扩展。

## 自定义角色和独立游戏

25 项读取角色形状或颜色的效果支持“替换轮廓 PNG”：闪现进出、5 项神圣效果、5 项登场/消散效果及全部 13 项状态。PNG 去除透明外边后，以最近邻缩放至 24×38 的创作范围，保持孔洞和颜色；自定义角色的眼部按输入像素检测。HYA 和预设保留静态输入，可冷导入继续编辑。

技能不自动附加角色底图。变色、石化、闪现、碎裂等效果使用输入轮廓计算着色或碎片；狂怒在晃动时重绘输入形体。需要完整人物时，在 Gallery 的“预览角色”或独立游戏的角色选择中组合独立角色 HYA，技能导出的字节不随预览角色改变。

原版狂怒的地裂缓存只以 seed 为键，多个不同轮廓在同一 JS 模块中会复用旧地裂。原生 HYA 按实例隔离，换角色后重新计算；CPU 参考验收对每组变体冷加载固定原版模块，避免把这一缓存污染当作角色的正确结果。

独立接入示例位于 [examples/game-consumer](../examples/game-consumer/index.html)。用标准 Animation2DComponent/System/RenderSystem 加载 HYA 即可；支持本地 HYA、共享 `.hyap`、双实例、替换角色及销毁后的资源释放。

## 验收资料

- [完整 CPU 验收](magic-native-cpu-acceptance.json)：249 组、19,033 帧、1,494 次跳转/重复采样、1,494 个非网格时间点、56 次参数重置；RGBA 零差异。
- [浏览器 GPU 逐帧对照](magic-native-gpu-acceptance.json)：118 组、5,069 次比较，覆盖 62 个完整周期；最大通道误差 1，模块采样峰值 4 MiB。包含默认完整周期、修改参数及自定义角色；用同一浏览器独立计算原版，再通过静态纹理校准 GPU 合成。
- [Gallery 与独立游戏](magic-native-browser-acceptance.json) 30 组、[媒体流程](magic-native-media-acceptance.json) 6 组、[Live Server/路径](magic-native-path-acceptance.json) 5 组，共 41 组通过。覆盖全部 168 项渲染与改参、本批 56 项冷导入、25 项自定义轮廓、独立角色组合、双实例和资源释放。
- [综合验收](magic-native-acceptance.json)：校验源文件、模块、最终构建、HYA、ZIP 和 HYAP 的摘要，核对原有 112 项字节不变及生产包不包含参考实现。

509 项自动测试和类型检查通过。浏览器记录合并的是同一份应用源码与最终构建上的通过场景，逐项验证测试正文和共用辅助函数一致；测试修正只涉及旧原型控件名称、第二实例的可见帧等待，以及闪现离场在缩成亮线前的轮廓采样时间。综合报告保留各次运行的来源摘要。

[56 项默认关键帧对照图](magic-native-comparison.png)以及[法术](magic-arcane-comparison.png)、[神圣](magic-holy-comparison.png)、[登场](magic-spawn-comparison.png)、[道具](magic-pickups-comparison.png)、[状态](magic-status-comparison.png)分类图已生成并目视核对。

参考截图仅用于验收，生产 ZIP 不包含它们。库的 7 项原型仍未计为原版精细还原。

```sh
npm run build:magic
npm run test:magic-native
npm run test:magic-gpu
npm test
npm run generate
npm run build
```
