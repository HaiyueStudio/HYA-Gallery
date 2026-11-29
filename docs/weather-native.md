# 天气十二项：原生程序化 HYA

当前实现使用本地 Engine 的 org.haiyue.procedural-raster@1 原生组件。HYA 保存编译后的 WASM 算法与参数，播放时在隔离 Worker 中实时计算，并复用单张输出纹理。没有 spritesheet、图片帧序列、逐帧像素矩形或 pixelfx effect ID 回调；普通游戏不需要 Gallery 配方或上游运行时。

十二项保留原版噪声、32 位随机哈希、Float32 存储舍入、Bayer 色阶、前后层、颜色/光照双缓冲合成、粒子落地及完整循环。天气之外，[火焰 12 项](fire-native.md)及[冰霜 10 项](ice-native.md)现已原生还原，另有两项独立角色/靶子；17 项仍是原型，近战 12 项待原生迁移。本文与天气验收 JSON 保留天气阶段的独立资格记录，正式整库当前数量以 README 为准。

| 动效 | 稳定 ID | 循环 | 默认 HYA |
| --- | --- | --- | --- |
| 夜幕细雨 | weather/rain | 8 秒 | 41.8 KiB |
| 静夜飘雪 | weather/snow | 12 秒 | 31.3 KiB |
| 怒风暴雪 | weather/blizzard | 8 秒 | 38.8 KiB |
| 雷雨风暴 | weather/storm | 10 秒 | 56.1 KiB |
| 月色流雾 | weather/fog | 12 秒 | 36.9 KiB |
| 银月流云 | weather/clouds | 12 秒 | 30.7 KiB |
| 极夜光幕 | weather/aurora | 12 秒 | 42.2 KiB |
| 群星流火 | weather/shooting-stars | 10 秒 | 32.6 KiB |
| 林隙天光 | weather/god-rays | 10 秒 | 30.3 KiB |
| 夏夜流萤 | weather/fireflies | 12 秒 | 32.8 KiB |
| 春风落樱 | weather/cherry-blossoms | 10 秒 | 30.3 KiB |
| 秋风落叶 | weather/falling-leaves | 10 秒 | 31.2 KiB |

单项均不含图片资源，只有一个程序化组件，无动画 UV 轨道。以上体积包含完整 pixelfx 通知及 AssemblyScript 运行库的 Apache-2.0 LICENSE/NOTICE。PNG 只用于 Gallery 静态缩略图及验收对照，不进入天气 HYA 或素材包。旧图集版继续保存在 .artifacts/spritesheet-reference/。

## 保留的细节

- 雨：四层雨幕、阵风密度、水洼、冠状水花、细滴、双层波纹、低空雾。
- 雪与暴雪：分层雪片、两种晶体朝向、雪堆停留和融化、强风雪线、雾墙、地面飞雪。
- 雷雨：翻涌云底、步进先导雷、分叉与短枝、两次回击、云内爬行闪电、地面反光、弹跳火花与蒸汽；模拟仍以 120 Hz 重演。
- 雾与云：噪声扭曲、三层雾岸、Bayer 阈值、峰沿、月轮暗面、云内切面与银边。
- 极光：折叠光幕、亮边、细束、高度色相、Float32 强度场、双向 bloom 与星空闪烁。
- 流星：分时出现、金粉尾迹、扭转光烟、大流星耀斑、碎片及星点。
- 天光与萤火：分级光束、细束呼吸、进出光束的尘点；独立萤火节奏、近景振翅、短光迹和草尖受光。
- 樱花与落叶：翻面、凹口花瓣、整朵樱花、三种叶形、叶脉、背面颜色、摆动下落、落地停留与地面散落。

## 创作与接入

Gallery 支持天气分类、中英文模糊搜索、light/seed/色阶调参，雨另有密度参数；实际预览使用同一份导出的 HYA。HYA 和 preset 导入会恢复参数，只有字节可重建时才提供编辑模式。旧图集 HYA 仍被拒绝。

天气预览按原版的全屏场景规则使用 16:9 舞台及完整适配倍率，底层画布仍为 320×180。此前由整数适配和固定高度造成的偏小已修正，见 [尺寸与比例修正验收](weather-preview-scale.md)。

依赖继续指向兄弟目录 Engine 和 UI。新增格式校验、程序化材质、Worker、纹理上传、时间采样与销毁位于 Engine 的 animation-spec/extensions；没有修改 UI。需先构建本地 Engine 的 animation-spec 和 extensions，再构建 Gallery。使用标准公开 Animation2DComponent、Animation2DSystem、Animation2DRenderSystem 即可播放，不需要自定义 handler；参见 [独立游戏示例](../examples/game-consumer/index.html) 和 [consumer.ts](../src/consumer.ts)。

~~~powershell
npm run generate
npm run build
npm test
npm run test:weather-native
npm run test:weather-gpu
npm run test:browser
npm run test:paths
~~~

构建程序由 [AssemblyScript 编译器](https://www.assemblyscript.org/compiler.html) 固定版本 0.28.20 生成，源码、编译参数和 SHA-256 见 native/weather/manifest.json。原版固定提交为 5294518ce7c72e48b6100a744596e0acf57f2826，已核对全部 66 个 vendored Git blob。

## 验收方法

CPU 完整循环共 3,780 帧，与原始实现的 RGBA 字节逐一对照，差异为 0；另验证了改色、seed、light、密度、倒序 seek、边界和非整帧时间。

GPU 验收在独立 Chrome 中加载实际 HYA，另行执行同版本原始 JS；原图经单张静态纹理校准，与真实 WebGPU 画布比较预乘 RGBA。固定阈值仍为单通道最大误差 2/255、全画面平均误差小于 0.02/255，并要求两侧确有可见像素。本次完整 3,780 帧及 12 次循环采样全部通过，实测最大、平均误差均为 0；每份最终 HYA 的 SHA-256 对应报告。partial=true 的 smoke 结果不代表完整通过。报告见 [GPU 逐帧验收](weather-native-gpu-acceptance.json)，综合结果见 [天气原生验收](weather-native-acceptance.json)。

## 运行条件与成本

当前为 WASM 在 Worker 中计算、WebGPU 绘制纹理的实现，没有声称使用 GPU 计算 shader。程序支持绝对时间重算及隔离实例。噪声场在首帧初始化，此后复用；每实例的输出为 320×180 RGBA，每次更新约 225 KiB，30 fps 时约 6.6 MiB/s 上传。实测 WASM 线性内存每实例 2 MiB，不包括 Worker、JS 堆和 GPU 资源。多实例仍各自消耗 CPU，报告保留首帧及逐帧 Worker CPU 时间；本次验收有其他并行测试，数值不作为独占性能基准或帧率保证。

需要 Worker 和 WebGPU；CSP 需允许本地引擎使用的 Blob Worker。执行内存上限 16 MiB，程序上限 512 KiB，每项至多 128 个有限数值参数；模块的内存和函数表必须有上界，只允许纯数学与 abort 导入。队列只有一个在途任务及最新目标，超时会终止 Worker，销毁会清除回调并释放资源。没有阻塞主线程的回退。

本次资格针对本地 0.2.4 Animation2D 入口；没有将此结果冒充冻结的 0.2.2 生产合成或历史 corpus 资格。上游 MIT 通知与 AssemblyScript 运行库的 Apache-2.0 LICENSE/NOTICE 均保留在 HYA 元数据及素材包中。
