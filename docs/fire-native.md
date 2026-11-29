# 火焰十二项：原生程序化 HYA

本轮迁移篝火、火炬、蜡烛、火盆、灵焰、火球、龙息、喷火器、火龙卷、火环、炎柱和陨火坠击。使用此前补齐的本地 Engine org.haiyue.procedural-raster@1，不增加 Gallery 专属播放器或 pixelfx effect ID 回调。本轮没有修改 Engine/UI，依赖仍指向兄弟目录。

HYA 内保存编译后的 WASM 算法、参数和创作元数据。标准 Animation2D 播放器在实例独占的 Worker 中计算当前画面，再上传到一张复用纹理；不使用 spritesheet、图片帧序列、预渲染动画帧或帧图式几何。WASM 不包含 JavaScript 解释器或上游运行时代码。

| 动效 | 稳定 ID | 原版细节 | 默认 HYA |
| --- | --- | --- | --- |
| 余烬篝火 | fire/campfire | 木柴年轮、交叠遮挡、炭化裂缝、炭床、前后火舌、烟羽、落地弹跳火花 | 46.2 KiB |
| 壁挂火炬 | fire/torch | 铆钉铁架、木纹、绑布、沥青褶皱中的炭火、墙面闪光 | 42.0 KiB |
| 摇曳烛火 | fire/candle | 蓝色焰根、冷静火芯、蜡泪滑落凝结、黄铜烛台、轻烟与尘点 | 37.2 KiB |
| 铸铁火盆 | fire/brazier | 三脚架、盆沿厚度、铆钉、高光、炭堆、分层火焰、减速游走的飞火 | 45.3 KiB |
| 幽蓝灵焰 | fire/spirit-flame | 空心暗部、明亮外缘、上行波纹、侧卷、半透明光烟、闪烁冷光屑 | 33.5 KiB |
| 流焰火球 | fire/fireball | 涡旋火核、迎风亮边、冠状火舌、后掠尾焰、火团冷却成烟 | 42.0 KiB |
| 龙息吐焰 | fire/fire-breath | 呼吸摆动、锥形火团、边缘提前冷却、撕裂火舌、白热高速条纹 | 40.4 KiB |
| 炽流喷火器 | fire/flamethrower | 引火蓝焰、输送脉冲、咳喷、燃油滴落、卷曲火团与烟雾接续 | 41.8 KiB |
| 烈焰龙卷 | fire/fire-tornado | 螺旋表面热带、顶部解体火丝、前后环绕飞火、底部旋转火环 | 37.8 KiB |
| 焚地火环 | fire/fire-ring | 蓄力、外扩前锋、远近火舌、冷却焦痕、角色动作、命中停顿、震屏、稻草靶反馈 | 88.0 KiB |
| 裂地炎柱 | fire/flame-pillar | 分叉地裂、白热柱脉冲、亮丝、冠状火舌、喷石、烟尘与塌落 | 52.9 KiB |
| 陨火坠击 | fire/meteor | 加速坠落、灼热岩面、彗尾、爆光、碎石与燃烧木屑、落点起火、陨坑冷却 | 53.7 KiB |

以上均为一个原生组件、零图片资源、零动画轨道；体积包含完整运行库许可。火环角色由原版 IK、刚体深度栅格、色阶、接缝和轮廓算法实时生成，稻草靶也由图元生成。为保持原版量化姿态缓存的确定性，仅保留 32 份“首次写入的姿态输入”记录（手脚目标、身体参数），没有保存姿态图片、网格快照或逐帧像素数据。

## 模式与时间

喷火器保留此前的末端衔接优化，tipBlend 默认为 20 px。优化使喷流渐收上卷，火团从同一路径出生，并在火焰冷却末期与烟雾重叠；tipBlend=0 严格使用原版路径。两种模式均有独立原生逐帧对照，分别标记 upstream-native-refined 和 upstream-native。

火环默认保留完整演出，可关闭“完整招式”导出纯特效。演出沿用原版 30 Hz 招式时钟、12 Hz 手脚姿态阶梯、120 Hz 特效模拟、停顿与震屏；seed、色阶、light、reach 均可编辑。完整演出的 HYA 创作元数据保留蓄力、释放和三次反馈 cue，seek/逐帧操作不重复触发 Gallery 命中回调。游戏使用自己的角色时可选择纯特效，完整演出文件的元数据可另供时序参考。

循环时长保持原版。单次素材保留最后一个源画面的一帧显示区间，因此 HYA 的火环完整演出为 4.4 s，纯特效为 118/30 s，炎柱和陨火为 151/30 s；这是从 t=0 开始、包含终帧的 30 fps 帧区间，不改变内部事件时间或模拟速度。末尾按 hold 播放。

可编辑尺寸采用覆盖原始视口和 height/radius/reach 上界扩展的固定视口，原点记录在 HYA 元数据中。对照时原始算法与原生算法在相同世界坐标、相同视口绘制，避免调参时重新编译 WASM 或裁掉增加的火焰范围。

## Gallery 与游戏接入

Gallery 的火焰分类提供十二项，中英文别名与拼写容错搜索、色阶/seed/light/数值参数编辑、实际 HYA 预览、HYA/preset 冷导入及导出均已接入，继续使用兄弟 UI 的现有组件。

[独立游戏示例](../examples/game-consumer/index.html)只加载公开 Animation2D 播放器及 HYA，不导入 Gallery 编译器、上游 JS 或私有 handler。十二项逐一验证默认素材、本地编辑文件、两个独立 Worker、第二实例销毁及切回几何素材后 Worker 归零。需要此前已构建的本地 Engine、WebGPU 和 Blob Worker 支持；运行条件同[天气原生实现](weather-native.md)。

~~~powershell
npm run build:fire
node --experimental-strip-types scripts/generate.ts
npm run build
npm test
npm run test:fire-native
npm run test:fire-gpu
npm run test:browser
npm run test:paths
~~~

完整重新生成全库可运行 npm run generate。VSCode Live Server 先构建再打开根目录 index.html 或 dist/index.html，所有站点资源链接保持相对路径。

## 独立验收

原版固定在 5294518ce7c72e48b6100a744596e0acf57f2826，vendored 源文件保持 Git blob 原样。AssemblyScript 固定 0.28.20，构建参数、原生源码与程序 SHA-256 记录于 native/fire/manifest.json。

CPU 对照独立执行原始 JavaScript 与编译后的 WASM：默认十二项 1,073 帧、编辑参数后的十二项 1,073 帧、原版喷火器 48 帧及纯火环 118 帧均逐字节比较；另有数值上下界、倒序 seek、暂停/终帧及模式往返测试。没有把旧图集的像素结果沿用为原生资格。

GPU 对照使用实际 HYA 与公开 Engine，在同一 Chrome 中另行执行原版 JS。原图通过一张仅供验收的静态纹理校准上传与预乘 alpha，再比较真实 WebGPU 画布。阈值保持单通道最大 2/255、全画面平均小于 0.02/255。允许原版本来为空的蓄力起始或终止画面，同时检查独立原始 RGBA 的可见性，并要求每项确有足够的可见输出。部分 smoke 不具备完整通过资格。

最终通过 14 条完整时间线共 1,239 帧、48 个编辑参数画面及 19 个循环采样，共 1,306 次实际 GPU 对照。实测最大通道误差 1/255，仅默认篝火出现少量一级差异；最大单帧平均误差为 0.00009078/255，其他模式与动效均无通道差异。原始 CPU RGBA 在全部 2,312 帧中完全一致。项目类型检查、构建、173 项测试、18 组浏览器流程和 5 种路径场景全部通过。

完整结果、最终文件指纹和首帧/CPU 记录见[火焰原生验收](fire-native-acceptance.json)、[GPU 逐帧报告](fire-native-gpu-acceptance.json)、[Gallery 验收](native-acceptance.json)与[路径验收](native-path-acceptance.json)。

## 运行成本与许可

这是 Worker 中的 CPU WASM 计算，再由 WebGPU 绘制纹理，没有声称是 GPU 计算 shader。普通项的 WASM 线性内存实测 2 MiB，带角色的火环为 4 MiB；Worker/JS 堆及 GPU 内存另计。不同视口每次更新约 26–279 KiB RGBA，30 fps 时至多约 8.2 MiB/s 上传。多实例各自计算，当前验收记录不构成移动端性能或持续帧率保证。

复用引擎已有的 16 MiB 内存上限、纯数学导入限制、执行期限、一个在途任务加最新目标的队列及确定销毁，不回退到主线程计算。二进制和格式资格针对当前本地 Animation2D 入口，不是冻结 0.2.2 生产 corpus 的资格扩展。

每份 HYA 保留 pixelfx、Hugo Duprez 的 MIT 通知及 AssemblyScript 运行库 Apache-2.0 LICENSE/NOTICE；火环另外保留 rehan-remade/Hollow Crown 的演出来源通知。整库 ZIP 随附完整许可，不分发 Patch Pixel 字体。
