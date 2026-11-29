# HYA Gallery

使用 Haiyue Engine 播放和生成 HYA 的本地游戏动效素材库，页面复用兄弟目录 @haiyue/ui 的现有组件，依赖直接指向本地 Engine 和 UI。

**当前正式交付 85 项：天气 12 项、火焰 12 项、冰霜 10 项、雷电 11 项、黑暗与爆炸各 12 项原生精细还原，另有 2 项独立角色/靶子、14 项原生重制原型；近战 12 项待迁移。** 天气、火焰、冰霜、雷电、黑暗和爆炸 HYA 保存 WASM 算法与参数，由引擎 Worker 实时计算，不含 spritesheet、图片帧序列或烘焙画面。旧图集实现继续归档；冰霜十项以纯技能模式对照原版，角色和木人桩单独提供；各类别保留独立原生逐帧验收记录，14 项原型仍不计为精细还原通过。详见 [黑暗与爆炸原生实现与验收](docs/elements-native.md)、[雷电原生实现与验收](docs/lightning-native.md)、[冰霜原生实现与角色拆分](docs/ice-native.md)、[火焰原生实现与验收](docs/fire-native.md)、[天气原生实现与验收](docs/weather-native.md) 和 [迁移方案](docs/native-migration.md)。

## 运行

需要 Node.js 22.6 或更高版本，相邻 Engine、UI 仓库需要已有构建产物。本项目复用 Engine/node_modules 内的 TypeScript、Rollup 和插件。

~~~powershell
npm install --ignore-scripts --no-audit --no-fund
npm run dev
~~~

打开控制台输出的 Local URL。默认端口为 4173，占用时自动选择后续空闲端口，也可设置 PORT。WebGPU 预览需要支持 WebGPU 的浏览器及 localhost 或 HTTPS。

~~~powershell
npm run typecheck
npm test
npm run generate
npm run build
npm run test:browser
npm run test:paths
~~~

资源生成到 assets/，静态站点构建到 dist/。修改配方后运行 generate，修改应用代码后运行 build；dev 启动时构建，编辑后需要重建并刷新。

使用 VSCode Live Server 时，先运行 npm run build，再打开根目录 index.html 或 dist/index.html。根入口自动打开 dist/index.html，并保留查询参数和锚点。.vscode/settings.json 默认将 Live Server 根目录设为 /dist。HTML、CSS、JS 和资源链接均为相对路径，也支持挂载到项目子目录。examples/game-consumer/index.html 会打开构建后的游戏示例。

依赖使用 file:../Engine/engine、file:../Engine/animation-spec、file:../Engine/extensions 和 file:../UI。本地 Engine 的 animation-spec/extensions 已包含源无关的 org.haiyue.procedural-raster@1 校验、Worker 执行和绘制能力；火焰迁移复用该能力，没有新增 Engine/UI 改动，Gallery 仅使用公开包接口。依赖源码更新后请先在 Engine 运行 npm run build，再构建 Gallery。

## 当前功能

- 保留原有分类，新增“角色与靶子”，共 22 类导航；黑暗/爆炸/天气/火焰各 12 项、雷电 11 项、冰霜 10 项、2 项独立角色与 14 项原型可用，近战显示待迁移。
- 中英文模糊搜索、别名/标签搜索和循环筛选，例如 buterfly、治愈、fire throw。
- 颜色、seed 和效果参数编辑，预览实际生成的 HYA；播放、暂停、逐帧、时间轴、镜像、缩放和背景切换。
- 单项 HYA、preset 和整库 ZIP 下载；导入本项目 HYA 可恢复参数并按字节验证重建结果。
- 外部自包含原生 HYA 只读预览和原样导出。旧图集版及多帧 UV 动画会被拒绝，失败导入保留当前有效素材。
- 冰霜默认导出纯技能。Gallery 和游戏示例可独立叠加、切换角色；切换角色不改变技能 HYA。冻结、感电、雷电闪光、诅咒与生命窃取轮廓和独立演示角色支持自定义 PNG，HYA/preset 可恢复输入。火环既有完整演出开关保留。

69 项精细还原 HYA 均保存原生算法和参数，每份一个程序化组件、零图片资源、零动画轨道。黑暗与爆炸本轮 24 项单项约 34.0–74.6 KiB，61 项未改动素材保持原有 HYA 字节。正式 ZIP 为 174 个条目，4,393,314 字节（约 4.19 MiB）；另有 14 项几何/轨道原型，仍不计为精细还原通过。

## 资源和独立游戏接入

- [正式素材包](assets/library.zip)
- [当前资源清单](assets/catalog.json)
- 冰霜与独立角色示例：[霜晶冻结](assets/ice/freeze.hya)、[冰霜新星](assets/ice/frost-nova.hya)、[裂地冰刺](assets/ice/ice-spikes.hya)、[独立演示角色](assets/actors/ice-caster.hya)、[独立木人桩](assets/actors/training-dummy.hya)。
- 黑暗与爆炸示例：[靛夜黑洞](assets/shadow/black-hole.hya)、[骷印诅咒](assets/shadow/curse.hya)、[连爆蘑菇云](assets/explosions/big-explosion.hya)、[核爆云冠](assets/explosions/nuke.hya)、[漫画爆点](assets/explosions/cartoon-pow.hya)。
- 雷电示例：[裂空雷击](assets/lightning/lightning-strike.hya)、[连锁闪电](assets/lightning/chain-lightning.hya)、[特斯拉线圈](assets/lightning/tesla-coil.hya)、[感电状态](assets/lightning/electrified.hya)。
- 单项示例：[焚地火环](assets/fire/fire-ring.hya)、[炽流喷火器](assets/fire/flamethrower.hya)、[雷雨风暴](assets/weather/storm.hya)、[极夜光幕](assets/weather/aurora.hya)、[星轨法阵](assets/arcane/rune-circle.hya)，同目录提供 preset 和静态 SVG 缩略图。

服务中的 consumer.html 只读取 catalog.json 和 HYA，不导入 Gallery 编辑器或配方；支持本地 HYA、播放、重播、第二个独立实例及释放；还支持独立角色 HYA 的选择、本地加载与原点对齐，不将角色合并进技能。实现见 [consumer.ts](src/consumer.ts) 和 [preview.ts](src/preview.ts)。

已有 Haiyue 场景可通过公开接口使用：

~~~ts
import { Entity, Transform2D } from '@haiyue/engine';
import { parseAnimation } from '@haiyue/animation-spec';
import { Animation2DComponent, Animation2DSystem,
  Animation2DRenderSystem } from '@haiyue/extensions/animation';

scene.addSystem(new Animation2DSystem({assetManager: engine.assetManager}), false);
scene.addSystem(new Animation2DRenderSystem(engine, cameraEntity, {loadOp: 'load'}));
const response = await fetch(new URL('./assets/weather/storm.hya', document.baseURI));
if (!response.ok) throw new Error('HYA load failed');
const entity = new Entity('storm').addComponent(new Transform2D());
entity.addComponent(new Animation2DComponent(parseAnimation(await response.arrayBuffer())));
scene.add(entity);
// 不再使用时调用 entity.destroy()。
~~~

org.haiyue.vector-shape@1 和 org.haiyue.procedural-raster@1 均由本地播放器直接支持，无需自定义 handler。天气、火焰、冰霜、雷电、黑暗和爆炸使用 Worker 中的 WASM 计算、WebGPU 纹理绘制，每个实例复用一张输出纹理；不是 GPU 计算 shader。需要 WebGPU 和允许本地 Blob Worker 的 CSP。可选的 org.haiyue.gallery-authoring@1 元数据保留参数和事件 cue。组合招式中的命中停顿已表达在轨道内，游戏不应重复施加；正常播放分发 hya-cue 事件，seek 和逐帧不触发命中回调。

## 图片、音频和共享资源

新导出采用 HYA v3 原始字节池，相同资源按 SHA-256 去重。Gallery 支持静态图片/音频添加、音量/循环/开始时间和短音效/长音频模式、声音试听、预设与 HYA 往返。可下载和导入 .hyap 共享资源包，并在独立游戏示例中选择素材及验证双实例共用音频缓存。85 项 HYA 总体积减少约 12.45%，当前格式的 85 项素材字节保持一致。HYA 统一读写 v3，v1/v2 明确拒绝；详细操作、预算和测量见 [资源优化](docs/resources.md)。

## 验证和历史资料

npm test 的 444 项测试覆盖有效 HYA、确定性、参数影响、seek/边界、循环、命中停顿、往返、搜索、正式 ZIP，以及全部 12 项待迁移效果拒绝生成。天气另有完整循环 3,780 帧 CPU 原始 RGBA 对照和 3,780 帧实际 WebGPU 对照（另加 12 次循环采样），均逐帧通过。可用 npm run test:weather-native 和 npm run test:weather-gpu 重跑。火焰另有默认 1,073 帧、编辑后 1,073 帧 CPU 完整对照及原版喷火器/纯火环模式；GPU 完整对照、模式和调参采样结果见 [火焰验收](docs/fire-native-acceptance.json)。可用 npm run test:fire-native 和 npm run test:fire-gpu 重跑。雷电默认及调参各 806 帧，另加自定义轮廓 200 帧，共 1,812 帧 CPU 对照零差异。可用 npm run test:lightning-native 和 npm run test:lightning-gpu 重跑，详见 [雷电验收](docs/lightning-native.md)。历史图集测试保留作参考，不属于当前原生资格验收。

npm run test:browser 使用相邻 UI 安装的 Playwright 和本机 Chrome，启动独立实例。HYA v3 完整 28 组动效流程通过，最终构建另完成全部 85 项渲染/导入/导出及文件、搜索、移动端定向回归；媒体验收覆盖图片和音频管理、试听、缓冲/长音频模式、失焦后直接下载、HYA/preset/旧 v2 往返、共享包切换和独立双实例。另用大于 32 MiB 的图片预设验证 48 MiB 预设导入及相同图片只存一份。加上含真实 Live Server 的 5 条路径，共 39 个不同浏览器场景通过。完整运行、后续改动范围、源码/构建指纹和原始失败记录见 [当前验收](docs/resources-acceptance.json)。可用 npm run test:resources-browser 重跑媒体流程，运行 node --experimental-strip-types scripts/qualify-resources-acceptance.mjs 重新核验汇总。

黑暗与爆炸的 5,674 帧 CPU 和 3,030 次 WebGPU 对照保留为原生算法证据；本次 85 项文档用旧 v2 编码后逐项哈希一致，资源存储变更没有改变算法、尺寸或时序。旧验收原文保留在 docs/archive/pre-resources-native-acceptance.json。

npm run test:paths 检查仓库根入口、父目录项目入口、构建站点子目录和游戏示例入口，包括 CSS/JS MIME、调参导出、全部正式 HYA 加载和返回链接。可设置 QA_LIVE_SERVER_URL 加测运行中的 Live Server，或将 QA_LIVE_SERVER_MODULE 指向本机扩展的 node_modules/live-server 目录。报告位于 .artifacts/path-qa/，验收记录为 docs/native-path-acceptance.json。

旧 assets/、dist/ 和 ZIP 完整保存在 .artifacts/spritesheet-reference/。旧验收报告在 docs/archive/；旧还原说明已标注历史状态。test/fixtures/withdrawn-sword-slash.hya 仅为拒绝导入的负面测试样本，不进入站点或素材包。

- [原生迁移约束、能力缺口与替换顺序](docs/native-migration.md)
- [雷电十一项原生实现与验收](docs/lightning-native.md)
- [冰霜十项原生实现、自定义轮廓与独立角色](docs/ice-native.md)
- [火焰十二项原生实现、模式与逐帧结果](docs/fire-native.md)
- [天气十二项原生实现、逐帧结果与运行成本](docs/weather-native.md)
- [天气预览尺寸与比例修正验收](docs/weather-preview-scale.md)
- [当前状态](docs/prototype-status.md)
- [第二批原型主题和参数](docs/batch-two.md)
- [历史调研与全量规划](docs/implementation-plan.md)
- [244 项上游静态清单](docs/pixelfx-inventory.json)

## 许可

新代码采用 [MIT](LICENSE)。保留 pixelfx、Hugo Duprez 和 rehan-remade 的适用通知，程序化素材的 WASM 随附 AssemblyScript 运行库的 Apache-2.0 LICENSE/NOTICE。每份程序化 HYA 以及 ZIP 都保留所需通知，未分发 Patch Pixel 字体。见 [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt)。
