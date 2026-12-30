# HYA Gallery

使用 Haiyue Engine 播放和生成 HYA 的本地游戏动效素材库，页面复用兄弟目录 @haiyue/ui 的现有组件，依赖直接指向本地 Engine 和 UI。

**当前正式交付 246 项：固定原版全部 244 项特效、2 项独立角色/靶子，22 类，零原型、零待迁移项。** 本轮完成界面反馈 12 项、组合招式 12 项、科幻 12 项、命中 11 项、弹道 13 项、自然 13 项、小生物 12 项，共 85 项，替换最后 7 项旧原型。所有生产动效使用原生 HYA 算法与参数，不含 spritesheet、动画帧或逐帧烘焙数据。详见 [本轮实现与验收](docs/complete-native.md) 和 [迁移状态](docs/native-migration.md)。

[冰系魔法与元素战技共十款可调 3D 技能](examples/skill-lab/README.md)可在首页单独试映、调参和下载。像素库保持原有清单和资源包。

## GitHub Pages

[在线素材库](https://haiyuestudio.github.io/HYA-Gallery/) · [海月立体卡牌](https://haiyuestudio.github.io/HYA-Gallery/examples/moon-card/) · [部署记录](https://github.com/HaiyueStudio/HYA-Gallery/actions/workflows/pages.yml)

推送到 `main` 自动构建并发布，也可在 Actions 的「Deploy HYA Gallery to GitHub Pages」选择 `main` 并点击 Run workflow。仓库的 Settings → Pages → Source 选择 GitHub Actions。工作流只上传本次生成的 `dist/`，发布前会比对示例与在线下载文件的字节。

独立构建使用 Node.js 22，运行 `npm ci --prefix scripts/pages` 和 `npm run build:pages`。CI 使用 `vendor/haiyue/` 中由公开 API 打包的运行时，包含尚未进入 Engine 主线的 Shader 扩展。升级运行时时，在已有 Engine、UI 构建产物的开发工作区运行 `npm run pages:runtime` 并提交更新后的依赖。修改卡牌图片或 WGSL 后，运行 `npm run card:standalone` 同步示例的 HYA 文件。

## 运行

### 海月 · 立体卡牌

[打开示例说明](examples/moon-card/README.md)。运行 `npm run dev` 后，在侧栏点「海月 · 立体卡牌示例」，也可以打开本地服务的 `/examples/moon-card/index.html`。运行 `npm run card:standalone` 可生成双击打开的 `dist/moon-card.html`。独立卡牌文件在 [moon-card.hya](examples/moon-card/moon-card.hya)，需要支持 WebGPU 和 `org.haiyue.shader-effect@1` 的播放器。此示例单独发布，不计入 246 项素材。

### 素材库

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

- 原版全部 21 类，加上“角色与靶子”，共 22 类导航、246 项正式素材。
- 中英文模糊搜索、别名/标签搜索和循环筛选，例如 buterfly、治愈、fire throw。
- 颜色、seed 和效果参数编辑，预览实际生成的 HYA；播放、暂停、逐帧、时间轴、镜像、缩放和背景切换。
- 单项 HYA、preset 和整库 ZIP 下载；导入本项目 HYA 可恢复参数并按字节验证重建结果。
- 外部自包含原生 HYA 只读预览和原样导出。旧图集版及多帧 UV 动画会被拒绝，失败导入保留当前有效素材。
- 冰霜与近战默认导出纯技能。Gallery 和游戏示例可独立叠加、切换角色；切换角色不改变技能 HYA。冻结、感电、雷电闪光、诅咒与生命窃取轮廓和独立演示角色支持自定义 PNG，HYA/preset 可恢复输入。火环既有完整演出开关保留。

244 项原版特效均保存原生算法和参数，每份一个程序化组件、零图片资源、零动画轨道。本轮 85 项替换最后 7 个原型，原有其余 161 项 HYA 保持逐字节一致。正式 ZIP 共 496 个条目、12,059,764 字节；同时提供去重共享资源包 [library.hyap](assets/library.hyap)。

## 资源和独立游戏接入

- [正式素材包](assets/library.zip)
- [当前资源清单](assets/catalog.json)
- 冰霜与独立角色示例：[霜晶冻结](assets/ice/freeze.hya)、[冰霜新星](assets/ice/frost-nova.hya)、[裂地冰刺](assets/ice/ice-spikes.hya)、[独立演示角色](assets/actors/ice-caster.hya)、[独立木人桩](assets/actors/training-dummy.hya)。
- 本轮示例：[成就解锁](assets/ui/achievement.hya)、[焰弹投掷](assets/moves/fireball-throw.hya)、[电磁脉冲](assets/scifi/emp-blast.hya)、[招架](assets/impacts/parry.hya)、[火箭弹](assets/projectiles/rocket.hya)、[根缚](assets/nature/root-snare.hya)、[蝴蝶](assets/critters/butterfly.hya)。
- 法术、神圣与状态示例：[流转符文阵](assets/arcane/rune-circle.hya)、[圣光复活](assets/holy/resurrection.hya)、[粒化消散](assets/spawn/disintegrate.hya)、[宝箱开启](assets/pickups/chest-open.hya)、[魅惑](assets/status/charmed.hya)。
- 水、近战与转场示例：[沸腾间歇泉](assets/water/geyser.hya)、[弦月刀光](assets/melee/sword-slash.hya)、[碎玻璃转场](assets/transitions/shatter-wipe.hya)、[焚尽转场](assets/transitions/burn-away.hya)。
- 黑暗与爆炸示例：[靛夜黑洞](assets/shadow/black-hole.hya)、[骷印诅咒](assets/shadow/curse.hya)、[连爆蘑菇云](assets/explosions/big-explosion.hya)、[核爆云冠](assets/explosions/nuke.hya)、[漫画爆点](assets/explosions/cartoon-pow.hya)。
- 雷电示例：[裂空雷击](assets/lightning/lightning-strike.hya)、[连锁闪电](assets/lightning/chain-lightning.hya)、[特斯拉线圈](assets/lightning/tesla-coil.hya)、[感电状态](assets/lightning/electrified.hya)。
- 单项示例：[焚地火环](assets/fire/fire-ring.hya)、[炽流喷火器](assets/fire/flamethrower.hya)、[雷雨风暴](assets/weather/storm.hya)、[极夜光幕](assets/weather/aurora.hya)，同目录提供 preset 和静态 SVG 缩略图。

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

org.haiyue.vector-shape@1 和 org.haiyue.procedural-raster@1 均由本地播放器直接支持，无需自定义 handler。244 项原版动效使用 Worker 中的 WASM 计算、WebGPU 纹理绘制，每个实例复用一张输出纹理；不是 GPU 计算 shader。需要 WebGPU 和允许本地 Blob Worker 的 CSP。可选的 org.haiyue.gallery-authoring@1 元数据保留参数和事件 cue。组合招式导出纯技能算法与原版命中 cue，人物动作、靶子、镜头震动和命中停顿由游戏独立编排；Gallery 正常播放分发 hya-cue 事件，seek 和逐帧不触发命中回调；游戏可读取 authoring 元数据中的 events 自行同步逻辑。

## 图片、音频和共享资源

新导出采用 HYA v3 原始字节池，相同资源按 SHA-256 去重。Gallery 支持静态图片/音频添加、音量/循环/开始时间和短音效/长音频模式、声音试听、预设与 HYA 往返。可下载和导入 .hyap 共享资源包，并在独立游戏示例中选择素材及验证双实例共用音频缓存。HYA v3 资源优化阶段的 85 项历史测量保留在报告中；当前共享包包含全部 246 项。HYA 统一读写 v3，v1/v2 明确拒绝；详细操作、预算和测量见 [资源优化](docs/resources.md)。

## 验证和历史资料

npm test 的 571 项测试覆盖有效 HYA、确定性、参数影响、边界/循环/跳帧、往返、分类搜索、ZIP/HYAP、无图集策略与未实现效果的生成拦截。当前 HYA 统一使用 v3，旧容器版本明确拒绝。

本轮七类 85 项的 346 组 CPU 对照共 26,463 帧、2,076 次 seek 和 2,076 个非网格时间采样，原始 RGBA 零差异；另验证 85 次原位改参重置。7,360 次 WebGPU 比较通过（最大通道误差 1）。全库浏览器功能、独立游戏、自定义轮廓、媒体与 Live Server 证据见 [本轮实现与验收](docs/complete-native.md)。

此前法术、神圣、登场、道具与状态的 249 组 CPU 对照共 19,033 帧，RGBA 零差异；浏览器 GPU 5,069 次比较通过，最大通道误差 1。详见 [本批说明与验收](docs/magic-native.md)。

水、近战与转场的 136 组 CPU 对照共 8,240 帧，另有 816 次 seek，原始 RGBA 零差异。真实 WebGPU 完整周期、调参及循环回绕共 2,214 次比较通过；逐帧报告、并排图、运行成本和边界见 [本轮说明](docs/portable-native.md)。可用 npm run test:portable-native 和 npm run test:portable-gpu 重跑。

npm run test:browser 使用相邻 UI 安装的 Playwright 与本机 Chrome 启动独立浏览器，覆盖全库渲染、调参、冷导入、HYA/preset 导出、独立游戏、双实例及角色组合。npm run test:resources-browser 覆盖图片/音频、播放模式、资源去重与共享包；npm run test:paths 检查相对路径、MIME、全部正式 HYA 加载与实际 Live Server。可设置 QA_LIVE_SERVER_MODULE 指向本机扩展的 node_modules/live-server。14 组 Gallery/游戏、6 组媒体、5 组路径场景全部通过。当前综合记录见 [七类综合验收](docs/complete-native-acceptance.json)，核验命令为 node --experimental-strip-types scripts/qualify-complete-acceptance.mjs。

此前 69 项原生还原的各类逐帧证据保留在相应说明与报告中，本轮 161 项未改动资源仍保持 HYA 字节一致。旧图集验收仅为历史参考，不计入原生资格。图片/音频资源优化阶段的旧测量见 [资源格式说明](docs/resources.md)。

旧 assets/、dist/ 和 ZIP 完整保存在 .artifacts/spritesheet-reference/。旧验收报告在 docs/archive/；旧还原说明已标注历史状态。当前格式的合成图集负例仅在测试中生成，不进入站点或素材包。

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
