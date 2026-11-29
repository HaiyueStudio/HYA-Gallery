# HYA 图片、音频与共享资源优化

Gallery 与 Engine 统一读写当前 HYA v3，不保留 v1/v2 兼容读写、版本选择或共享包自动升级；本地 Engine 的新代码尚未发布，依赖仍指向兄弟 Engine/UI。

## 资源组织

单个 HYA 包含紧凑元数据、Float32 轨道区和 SHA-256 去重的原始字节池。静态图片、音频及原生程序模块不再以 Base64 存储于文件元数据。公开解析对象使用 URI/module 字符串，运行时仍可能生成 Base64；此优化不代表图片/音频解码零拷贝。

下载 .hya 得到可独立使用的当前素材；下载共享资源包得到 HYAP v1，可在多个素材间共享相同图片、音频和 WASM。导入 .hyap 后可选择条目并另存为独立 HYA；保留 Gallery 配方元数据的条目可继续编辑。共享包不会抓取外部 URL，引用式资源仍需要调用方的资源宿主；本 Gallery 交付的素材均自包含。原有 ZIP 继续包含 85 项 HYA、预设、目录和许可通知。

当前库的 71 个程序模块内容各不相同，因此整库共享池相对单独 v3 文件只进一步节省少量目录开销；多个素材复用图片/音效时，跨文件去重收益才会明显。没有改变原始算法、像素、尺寸、时序，也没有新增帧图集。

## Gallery 操作

“图片与音频”面板支持静态 PNG、JPEG、WebP，以及浏览器可解码的 WAV、MP3、Ogg、WebM、FLAC。图片作为静态叠加层居中展示。音频可调音量、循环、开始时间与播放模式。附加素材进入 HYA 和预设，重新导入后仍可编辑；移除操作会从下一次导出移除对应资源。

每项素材最多 16 MiB，合计 32 MiB，最多 16 项；HYA/HYAP 文件最多 32 MiB，含 Base64 的 JSON 预设最多 48 MiB；图片每轴最多 4096，合计 32M 像素。禁止动画图片和动态 UV 图集。默认静音，打开“声音试听”解锁 AudioContext。

省略音频播放模式时默认为短音效缓冲模式，使用 Engine 原有 WebAudioBackend 和共享解码缓冲，多个实例独立播放、共用一次解码。默认限制为 32 MiB 解码缓存、4 个并行解码任务、32 个声部；未被实例引用的缓存可按 LRU 淘汰。长音频模式走 HTML 媒体并仅预加载元数据。内嵌音频仍随整个 HYA 下载；实际网络流式音乐应使用外部 URI 和明确资源宿主。Gallery 的导入预览只接受内嵌媒体，避免导入文件隐式发起外部请求。

独立游戏示例支持 .hya/.hyap 导入、共享包条目选择、声音开关及双实例。示例只使用公开 Engine/Spec/Extensions API，不导入 Gallery 配方。

## 尺寸与当前格式验收

85 项独立 HYA：4,283,180 → 3,749,896 B，减少 533,284 B（12.45%）。ZIP：4,393,314 → 3,860,030 B。共享包 3,748,444 B，71 个物理 blob，原始模块 1,630,236 B。精确记录见 [尺寸数据](resources-size.json)。尺寸中的 v2 数值仅作历史比较。清理兼容代码后，当前 v3 的 85 项 SHA-256 与清理前基线全部一致。

[资源浏览器验收](../.artifacts/hya-current-format/browser/report.json)覆盖媒体添加、调参、两种播放模式、HYA/preset 原样往返、v1/v2/未知版本拒绝、共享包和独立双实例，使用真实 Chrome。测试短音效的两个实例共用一个 192,000 B 解码缓冲。旧验收与素材保留在 .artifacts/resources/baseline，本次动效、路径和 Engine 回归记录位于 .artifacts/hya-current-format。

Engine 格式、预算与 API 见 [资源 API](../../Engine/docs/api/hya-resources.md)、[ADR 0146](../../Engine/docs/for-ai/adr/0146-hya-current-format-only.md)。

当前验收汇总见 [浏览器与 Engine 回归记录](resources-acceptance.json)。历史验收保留在 .artifacts/resources，当前格式清理的日志位于 .artifacts/hya-current-format。公开 API 和包体门槛保持既有预算；未发布软件包。

大预设案例：两张相同静态图片共用一个物理图片 blob，JSON 预设 33570018 B，独立 HYA 12629354 B，重新导入仍可编辑并按字节一致导出。
