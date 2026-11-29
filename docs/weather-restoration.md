> 历史图集方案，已停止正式交付。本文的帧图集验收不代表原生实现通过；天气已另行完成十二项原生重做和逐帧验收，见 [当前天气实现](weather-native.md) 与 [原生迁移方案](native-migration.md)。

# 天气分类精细还原

本轮接入 pixelfx 天气分类全部 12 项，替换细雨原型并新增 11 项。素材库现有 63 项、21 类；近战、火焰、冰霜和天气共 46 项以源码生成像素帧，其他 17 项保留原生重制原型。默认 45 项标记 `upstream-frames`，喷火器保留可关闭的末端优化。

源码固定于 [`5294518ce7c72e48b6100a744596e0acf57f2826`](https://github.com/patch-gg/pixelfx/tree/5294518ce7c72e48b6100a744596e0acf57f2826/src/fx/weather)。12 个动效和共享 `_lib.js` 保持原样，Git blob SHA 记于 `vendor/pixelfx/UPSTREAM.json`。保留 Patch、Hugo Duprez、rehan-remade 的适用 MIT 通知，未包含保留权利的字体。依赖仍指向兄弟目录 Engine 和 UI，没有修改这两个仓库。

| 动效 | 原版实现细节 | 循环 |
| --- | --- | --- |
| 夜幕细雨 rain | 远近雨幕、阵风、湿地碎光、冠状水花、飞滴和交叠波纹 | 8 秒 |
| 静夜飘雪 snow | 三层雪片、风中翻转、落在雪堆后停留、冷雾和雪面明暗 | 12 秒 |
| 怒风暴雪 blizzard | 多层雪线、旋转雪片、风墙、地面飞雪和雪雾 | 8 秒 |
| 雷雨风暴 storm | 翻涌云幕、分叉先导雷、双重回击、云内闪电、雨线受光和湿地反射 | 10 秒 |
| 月色流雾 fog | 三层雾岸、平铺噪声扭曲、Bayer 透明边缘、明亮雾峰、前景细雾 | 12 秒 |
| 银月流云 clouds | 月轮、月晕、分级体积云、银边和云隙星光 | 12 秒 |
| 极夜光幕 aurora | 绿紫折叠光幕、亮边、细束、分级光带、卷曲裙边、柔和辉光和星空 | 12 秒 |
| 群星流火 shooting-stars | 星野闪烁、白色彗首、金粉拖尾、亮爆碎裂、扭转消散的残留光迹 | 10 秒 |
| 林隙天光 god-rays | 倾斜光柱、分级亮芯、细束、呼吸摆动、地面光池、光束中的微尘 | 10 秒 |
| 夏夜流萤 fireflies | 各自明灭的远近萤火、近景虫身与振翅、光迹、摇曳草叶和受光草尖 | 12 秒 |
| 春风落樱 cherry-blossoms | 花瓣翻面、回旋、受光亮面、旋转整朵花和地面花瓣 | 10 秒 |
| 秋风落叶 falling-leaves | 不同深度的红金秋叶、旋转明暗面、叶脉、飘落与地面堆积 | 10 秒 |

## 绘制与参数

天气使用原版 `createFx` 和共享函数：裁切到原始 320 × 180 视口；平铺噪声完整周期平移；粒子按整数次穿行闭合；按远近层绘制风雨、雪片、花瓣与落叶；云雾采用分级色调和 Bayer 边缘；极光使用原版光幕剖面、折叠光量累积与模糊辉光；风暴保留先导雷、双次回击和云内闪电时序。

以原始 30 fps 保存完整 8–12 秒周期，循环末尾不重复首帧，没有降帧、缩短时长或重新近似形状。Gallery 提供全部原版色阶，包括极光紫幕、红叶、金叶、草地、星空、闪电的独立色阶，以及 seed、光照和原版细雨密度。分类和中英文模糊搜索复用现有 UI 组件。原版风向写在各效果逻辑内，没有沿用旧近似细雨的风向参数。

天气配方版本为 7。旧细雨原型 HYA 仍可只读播放及原样导出。其他 51 项 HYA 的字节基线为 `test/fixtures/pre-weather-sha256.json`。

## 自包含 HYA 与预算

使用标准 `sprite2d`、STEP UV 轨道、同步页面透明度和内嵌 PNG。图集以紧凑矩形分页，单边不超过 4096；PNG 自适应选择 None/Sub/Up/Paeth 行过滤，属于无损压缩。旧分类仍使用原有编码路径，保留其资源字节。时间键沿用提前 1 微秒的 float32 定位补偿。

长循环的完整帧超出原先的纹理和元数据预算，因此当前单个 HYA、内嵌 URI 合计上限为 32 MiB，纹理总计上限为 32 × 1024² 像素。实际默认天气图集含 1,406–2,110 万个纹理像素，单个 HYA 约 2.7–26.6 MiB；极光体积最大。Gallery 卡片仅内嵌一张关键帧，主预览按需加载图集。

天气参数编译在模块 Worker 中执行。调参期间页面和既有预览继续响应，切换或继续修改会取消旧任务；编译成功后再启用导出。Worker 输出通过可转移二进制返回，缓存受条目数和字节数限制。刷新后导入尚未缓存的天气 HYA，也走后台重建并严格比对原始字节，匹配后恢复编辑。

透明光照沿用原版 PNG 导出 `composite(frame, rgba, null)`，与原版直接对已有场景背景加色存在区别。天气本身是全屏环境图层，保留原始视口裁切，没有额外扩张边界。当前图集保存合成视口，原版远近层已烘焙在一起；游戏可整体放在角色之前或之后，不能在这份合成图中插入角色或独立修改粒子。像素采样与原点说明沿用[近战说明](melee-restoration.md)。

## 独立游戏接入

较大的天气 HYA 超过引擎默认 8 MiB 的二进制元数据限制。使用公开解析选项，再把解析结果交给组件即可，无需自定义渲染 handler：

```ts
import {parseAnimation} from '@haiyue/animation-spec';
import {Animation2DComponent} from '@haiyue/extensions/animation';
const parsed=parseAnimation(bytes,{
  maxInputBytes:32*1024*1024,
  maxMetadataBytes:32*1024*1024,
});
entity.addComponent(new Animation2DComponent(parsed));
```

Gallery 与独立游戏页统一使用 `src/hya-format.ts` 的上述配置。`consumer.html` 只读取 catalog 和 HYA，不依赖编译器或 pixelfx；可载入本地大文件和建立第二个独立实例。资源位于 `assets/weather/`，完整 63 项素材与 preset、清单和许可打包到 `assets/library.zip`，共 130 个条目。

## 对照方法

源帧对照独立调用未经修改的原版 API，读取实际二进制 HYA、解码图集并在标准 `n / 30` 时间点取帧，逐个 RGBA 字节比较。验证全部 12 项、3,780 帧，以及参数上下界、原始选项、配方版本、预算、独立进程倒序生成和其他 51 项的字节回归。

GPU 验收在同一浏览器中把原版每个透明 PNG 单独作为无动画 sprite 播放，与实际 HYA 分页图集比较预乘 RGBA8，包含透明度。这样统一 PNG 上传及半透明色阶舍入，避免 Canvas2D 二次合成背景时引入约一档色阶的差异。图集像素一致性由前述独立源帧测试保证。GPU 仍要求最大通道差不超过 2/255、平均绝对通道差小于 0.02；另检查实际循环回绕和每个分页边界的前后时刻。

命令为 `npm test`、`npm run test:weather`、`npm run test:browser`、`npm run test:paths`。GPU 报告保存于 `docs/weather-acceptance.json`；全库和入口报告分别为 `docs/browser-acceptance.json`、`docs/path-acceptance.json`。逐帧截图位于 `.artifacts/weather-qa/`；通过后可运行 `node --experimental-strip-types scripts/weather-comparison.mjs` 重建对照图。

最终验收：202 项自动测试、20 组全库浏览器检查和 5 种入口全部通过，无页面或控制台错误。63 项默认文件与浏览器导出的字节一致；315 次连续切换、移动布局、自定义角色、只读往返、天气调色与 seed、预设、刷新恢复、后台取消及冷启动 HYA 导入均通过。GPU 共 3,880 个采样，最大通道差 2/255、最大平均差约 0.00349。130 条目 ZIP 的 CRC 正确，其他 51 项 HYA 字节不变。

另对独立游戏页等待实际纹理就绪，再于绘制帧内读取画布：全部 63 项载入、大于 8 MiB 的本地天气 HYA、双实例与移除、无效文件后恢复均通过。大文件双实例画布包含 29239 个可见像素、5621 种颜色，截图为 `.artifacts/weather-game-qa/game-weather-two-instances.png`，报告为 `docs/weather-game-acceptance.json`。源码及构建产物指纹在各次最终验收前后保持一致。`dist/` 已更新，刷新 Live Server 即可使用。
