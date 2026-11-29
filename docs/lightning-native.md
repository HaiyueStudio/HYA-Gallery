# 雷电十一项原生还原

雷电十一项全部使用标准 HYA 的 org.haiyue.procedural-raster@1，保存有界 WASM 算法与可编辑参数。兄弟目录 Engine 在 Worker 内实时计算，每实例复用一张 WebGPU 输出纹理；不使用 spritesheet、图片帧序列或逐帧像素几何。Gallery 使用兄弟目录 UI 的现有组件，没有修改 Engine/UI 源码。

| 素材 | ID | 默认 HYA |
| --- | --- | --- |
| 球形闪电 | lightning/ball-lightning | 39.6 KiB |
| 连锁闪电 | lightning/chain-lightning | 54.9 KiB |
| 雷能蓄力 | lightning/charge-up | 57.3 KiB |
| 感电状态 | lightning/electrified | 41.4 KiB |
| 裂空雷击 | lightning/lightning-strike | 60.1 KiB |
| 等离子球 | lightning/plasma-ball | 37.6 KiB |
| 攀升电弧 | lightning/spark-arc | 43.2 KiB |
| 雷暴云 | lightning/storm-cloud | 47.0 KiB |
| 特斯拉线圈 | lightning/tesla-coil | 49.1 KiB |
| 震雷冲击 | lightning/thunderclap | 57.7 KiB |
| 电击命中 | lightning/zap-hit | 51.1 KiB |

原版固定于 patch-gg/pixelfx 提交 5294518ce7c72e48b6100a744596e0acf57f2826。12 份雷电源码连同既有源码共 78 份 Git blob SHA-1 已校验。HYA 包含完整 MIT 及 AssemblyScript 运行库 Apache-2.0 许可。

## 保留的细节

- 电弧：逐级中点位移、两级分叉与变细、最大层级网格上色，保留暗晕、浅色电体、白芯及折点光照的重叠次序。
- 裂空雷击：旋转符印、暗场、阶梯先导与上行流光、三次回击、闪烁、回击前的飞跃亮点、逐段冷却和通道崩解；地面 Lichtenberg 树状裂痕由电白冷却为炽热焦痕。
- 连锁与电击：逐跳命中、每两帧重击、节点接地、断链余迹、蕨状灼痕和多次变向的细火花。
- 球形闪电与蓄力：闭合游走轨迹、渐缩尾迹、表皮电弧、蓄力脉冲加速、向内旋入光丝、分叉释放、按地平面裁切的冲击环。
- 玻璃球与线圈：电丝远近层、玻璃接触分枝、壳面弧形高光、底座分面；钢环由运行时几何计算 Float32 法线、漫反射与镜面高光，接受左右电弧照明；铜线逐行着色。
- 雷暴云：随周期噪声呼吸的融合云团场、场梯度光照、内部放电、破碎云底、被闪光照亮的斜雨与溅水。
- 攀升电弧和震雷：电极逐段升温冷却、弧线拉伸熄断、臭氧烟雾及熔滴；震雷包含贴地远近冲击环、翻滚烟尘、碎石、接地电束与冷却焦痕。

模拟保留原版 120 Hz 子步、累计时钟、随机消耗次序、Float32 舍入、抖动透明和光合成顺序。原生模块与共享依赖的 SHA-256 位于 native/lightning/manifest.json。没有存储动画帧；比较 PNG 仅存在于 .artifacts 验收目录，生产 ZIP 只包含 HYA、preset、清单和通知。

## 角色与游戏接入

技能使用原版 createFx 的纯效果时钟，人物底图、木桩和完整招式的停顿/震屏不混入技能。感电轮廓和蓄力/震雷的短暂闪光保留为技能覆盖层，使用可替换静态轮廓，不绘制人物底图。其余电极、玻璃球和线圈机械部件属于原版道具效果。

Gallery 的“预览角色”和独立 consumer.html 可以叠加、切换独立角色 HYA；技能导出字节不受预览角色影响。感电、雷能蓄力和震雷冲击可用“替换轮廓 PNG”自定义覆盖层；相同 PNG 可在“独立演示角色”中导出角色 HYA，再分别载入游戏。PNG 的 64×96、2 MB 上限及 24×38 裁边拟合规则与冰霜一致，保留透明空洞。HYA/preset 保存静态输入并验证按字节重建。

公开 Animation2DComponent/System/RenderSystem 可直接播放资源，不依赖 Gallery 编译器或 pixelfx JS。按 AUTHORING.origin 对齐角色与技能，转换至引擎世界坐标时反转 Y 差；示例见 [consumer.ts](../src/consumer.ts)、[preview.ts](../src/preview.ts) 与[冰霜角色拆分说明](ice-native.md)。

## 验收

CPU 默认与编辑后各 806 帧，自定义轮廓另 200 帧，共 1,812 帧全部 RGBA 字节一致。独立参考直接执行固定提交的原版 JS，与原生模块不共享动效绘制代码。另有数值最小/最大、全部色阶、自定义空洞、事件前后时刻、任意绝对时间和倒序 seek 检查。

实际 GPU 共 1,063 次对照全部通过（11 项完整默认时间线、11 项调参采样、3 项自定义轮廓完整时间线及循环回绕）。最大单通道误差 1/255，最大全画面平均误差 1.37061e-5/255。另有 299 项测试通过，5 种入口路径和 50 项天气尺寸回归通过。

浏览器共 26 组独立流程通过，使用同一份应用构建：20 组全量基线、3 组雷电/自定义输入、3 组异步角色复验。期间只修正验收脚本的滑块帧号、歧义搜索、闪光取样时刻和异步 Worker 等待，没有改变应用或生成素材。各轮时间、源码指纹及原始中止原因均保存在综合验收记录中。

GPU 和浏览器最终结果见 [GPU 逐帧记录](lightning-native-gpu-acceptance.json)、[CPU 逐帧记录](lightning-native-acceptance.json)、[Gallery/独立游戏验收](native-acceptance.json) 与[入口路径验收](native-path-acceptance.json)。GPU 比较使用同一 Chrome 独立执行原始 JS，静态纹理校准后核对实际 WebGPU 画布；阈值为预乘 RGBA 单通道误差 ≤2/255、全画面平均 <0.02/255，同时检查可见/空白帧一致。

当前后端是 CPU WASM + GPU 纹理绘制，不是 GPU 计算 shader；本轮 CPU 并行运行采样不作为独占性能基准。线性内存实测 2–4 MiB，上限 16 MiB，函数表有界；首帧、CPU 时间与 Worker 释放记录保存在验收结果中。

~~~powershell
npm run build:lightning
node --experimental-strip-types scripts/generate.ts
npm run typecheck
npm test
npm run build
npm run test:lightning-native
npm run test:lightning-gpu
npm run test:browser
npm run test:paths
~~~

并排参考画面见 [.artifacts/native-lightning/comparison.png](../.artifacts/native-lightning/comparison.png)。

原粗略裂空雷击已被替换，其余既有 52 份 HYA 字节保持不变。正式素材共 63 项，仍有 16 项原型与 12 项待迁移近战；本轮不将它们计为精细还原。
