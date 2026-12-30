# HYA 技能工坊 · 五款试作

在支持 WebGPU 的 Chrome 或 Edge 中打开 HYA Gallery 的「3D 技能工坊」。本地开发用 `npm run dev`，部署使用 HTTPS。点击顶部名称切换技能，拖动画面旋转镜头，暂停后可用方向键逐帧查看。橙色刻线标记当前动作的关键时刻。

| 技能 | 文件 | 可调动作与表现 | 默认关键时刻 |
| --- | --- | --- | --- |
| 断潮 | tide.hya | 方向、弧度、正反挥、半径、倾斜角、挥击时长 | 0.264 秒命中 |
| 火羽 | comet.hya | 方位、抛射高度、射程、飞行时长、烟雾与火花 | 1.070 秒命中 |
| 雷裁 | judgment.hya | 偏角、分支数、电弧粗细、冲击半径、烟雾与碎屑 | 0.770 秒命中，0.997 秒回击 |
| 花信 | bloom.hya | 花瓣层数、半径、旋转速度、升腾高度、薄雾与飘瓣 | 1.430 秒盛放 |
| 蚀隙 | riftcut.hya | 撕裂角度、裂口宽度、引力、碎片、星尘与烟雾 | 0.530 秒裂开，2.340 秒坍缩 |

## 把水刃对到人物动作

先选「上挑」「下劈」「横扫」或「回身」。方向是刀弧中线，在技能局部坐标中，0 度向右，90 度向上，180 度向左。弧度范围以度为单位。勾选反向挥击会交换起点与终点。倾斜角改变刀弧平面，接近 90 度时接近水平。

刀弧从 0.144 秒开始，扫过一半时触发命中与喷溅。示例中默认挥击时长为 0.24 秒，因此命中时间为 0.264 秒。角色若在第 30 帧命中，按每秒 60 帧计算，应在角色动作开始后的 0.236 秒触发特效。若需要预卷，可在加载后将播放器定位到相应时间。

「导出当前 HYA」会将调整值写入文件，同时更新默认预设和时间标记。地面、镜头和慢放只用于预览。导出的透明特效保留技能自带的光斑和地表冲击。HYA 画布为 1280 × 720，中心为 (640, 360)。通过宿主节点位置和缩放匹配人物骨骼或武器插槽。

## 播放和读取标记

启用 HYA 的着色器扩展。以下代码中 engine 为已初始化的 HaiyueEngine，bytes 为 HYA 文件的 ArrayBuffer。

```js
import {parseAnimation} from '@haiyue/animation-spec';
import {Animation2DComponent,createAnimationShaderEffects} from '@haiyue/extensions/animation';

const shaders = createAnimationShaderEffects({device:engine.device});
const doc = parseAnimation(bytes, shaders.parse);
const player = new Animation2DComponent(doc, {
  loop:false, autoplay:false, runtimeExtensions:shaders.runtimeExtensions
});
const events = doc.extensions['org.haiyue.gallery-authoring@1'].events;
const cue = events.find(e => e.type === 'impact' || e.type === 'heal');
const startSeconds = 30 / 60 - cue.time;
```

将 player 挂到动画节点，在所需时刻调用 play。时间标记是供宿主读取的元数据，伤害、碰撞、角色动画事件和场景光源仍由游戏触发。运行时可通过对应着色器实例的 `setParameter(slot,value)` 改变参数。若运行时修改挥击或飞行时长，请重新计算同步时间。文档中的标记记录导出时的数值。

断潮的参数槽按 0 到 7 排列，依次为辉光强度、劈砍方向、弧度范围、地面开关、反向开关、半径、倾斜角和挥击时长。其余技能可从 `doc.nodes[0].components[0].parameters` 读取名称、范围和步长。槽 3 为地面开关，1 表示显示。宿主释放播放器后也应释放对应的着色器资源。

这些技能在 GPU 上实时计算局部三维空间，并合成为 HYA 透明图层。地面受光、烟雾和粒子都在各自技能内部求解。与人物模型的深度遮挡、骨骼跟随和真实场景碰撞需要宿主接入。

## 开发与验证

- 入口在 `main.mjs`，五款试作与参数定义见 `catalog.mjs`，导出与时间标记见 `controls.mjs`、`timing.mjs`。
- 使用 `node examples/skill-lab/pack.mjs` 从 WGSL 刷新示例 HYA。常规和 Pages 构建都会独立打包到 dist 并验证着色器内容。
- `npm run test:skills` 在本地 Chrome、Edge 验证视角、时间轴、地面切换、参数导出及重载后的画面。截图写入 `.artifacts/skill-lab`。
- 先前的九个三维样片仍可从「更多 3D 样片」查看。五款试作与旧实验均单独提供，像素库的 244 个特效、两个角色和批量导出保持独立。
