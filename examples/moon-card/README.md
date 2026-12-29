# 海月 · 水月幻境

参考提供的 6.53 秒屏幕录制制作的实时 HYA 卡牌。人物和月景按视频重新生成，保留原卡的名字、技能文字和编号。未提取原游戏的模型或骨骼。录屏只作美术与运动参考，未打包进 HYA。

## 运行

在 HYA-Gallery 根目录运行以下任一方式。沿用 Gallery 的 Node.js、Engine 和 UI 依赖。

- `npm run dev` 后打开控制台显示的地址，在侧栏进入「海月 · 立体卡牌示例」。对应路径为 `/examples/moon-card/index.html`。
- `npm run card:standalone` 会在 `dist/moon-card.html` 内联播放器、样式和 HYA。可用支持 WebGPU 的 Chrome 或 Edge 直接打开。
- 只需要素材时取 [moon-card.hya](moon-card.hya)。通用播放器需要显式注册下述能力。Gallery 普通导入和没有启用该扩展的编辑器不支持这张卡，使用独立示例入口即可。

自动摆动周期为 6 秒。按住鼠标或触屏拖动改变卡面朝向，松开后回到自动运镜。预览只显示一张卡牌，默认使用 5 级光效。空格暂停或继续，左右方向键逐帧。页面地址追加 `?time=3.5` 可从指定秒数暂停查看。

预览画布启用 4× MSAA。卡面内部的发丝和文字在 WGSL 中按透视投影做四点采样，卡框边缘的过渡宽度随视角调整。

## 动效观察点

在地址末尾加上对应的 `?time=` 参数，暂停后仍能拖动卡面。

| 时间 | 观察位置 |
| --- | --- |
| `?time=1.7` | 手肘带动手掌上抬，腕部继续翻转。绿蝶靠近指尖时会照亮掌心。 |
| `?time=2.33` | 拖动卡牌，观察斜向彩光、金边与左上角徽章的明暗变化。 |
| `?time=2.72` | 蓝白蝶分批横穿卡面，近处越过裙摆，远处被手臂和躯干遮挡。 |
| `?time=3.65` | 对照 `?time=0.5`，观察月轮和人物相对卡框的反向位移。 |

在 [card.wgsl](card.wgsl) 中，`look` 控制各层相对印刷面的视差。`bg` 和 `origin` 分别控制远景与人物的深度。`hairCurl` 单独处理左侧发卷，`rightLocks` 控制长发，`cloth` 从袖口向下摆逐渐增加摆幅。调整 `flight` 的起始秒数、时长、两端高度和尺寸可改变两条后景和五条前景飞行路径。掌中绿蝶独立跟随手腕。`foilAxis` 取决于视线反射方向，`lacquer` 降低肤色与文字上的反光。

### 头部稳定性

`figurePose` 将脸、发髻和发饰保持在人物原始坐标上，整体跟随卡面透视和人物视差。头顶翘起的发丝只在发根上方摆动。调整手臂、呼吸或头发动作后，执行 `npm run test:moon-card`。测试会在 Chrome 和 Edge 上用同一段 WGSL 检查整个循环，确认头部保持稳定、发梢和长发仍有摆动。

## 文件与调整

- [card.wgsl](card.wgsl) 使用 HYA 的 `frame-uniforms-v1`，按卡片平面求透视交点，再按深度计算月轮、人物和玻璃层的采样位置。手臂围绕肘部局部旋转，发梢、衣袖和水面各有相位。光蝶翅膀、星点、虚焦光斑和银边由程序实时计算。粒子按时间和空间网格确定，倒放定位不依赖前一帧。
- [pack.mjs](pack.mjs) 将三张静态 PNG、五套参数预设和 WGSL 写入一个 960 × 1260 的 HYA 文件，重新解析并检查。卡面是多深度图层，供正面有限角度观赏，无法转到角色背面。
- [main.ts](main.ts) 通过 `createAnimationShaderEffects` 注册解析及运行能力。使用 `parseAnimation(binary, shaders.parse)` 和 `new Animation2DComponent(doc, {runtimeExtensions: shaders.runtimeExtensions, loop: true})`。HYA 动画系统推进时间。宿主通过 `effect.setMouse(yaw, pitch, weight)` 输入弧度与混合权重，权重 0 采用自动镜头。光效使用 `effect.applyPreset('5级')`。只对可信来源的 WGSL 启用此能力。
- [ink.mjs](ink.mjs) 是静态文字版的绘制源，使用本机微软雅黑和 Chrome。修改文案后运行 `node examples/moon-card/ink.mjs`。修改着色器或图片后运行 `npm run card:standalone` 刷新本目录的 HYA 和离线版，再用 `npm run build` 生成站点。
- `npm run test:moon-card` 在本机 Chrome、Edge 运行渲染、逐帧定位、交互、单卡布局、抗锯齿和素材一致性检查，截图放在 `.artifacts/moon-card/`。
