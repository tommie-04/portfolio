# 免费学习与参考工具箱

[回目录](README.md) · 日常只用 Codex 和浏览器开发者工具。先让 Codex 启动预览，用浏览器响应式模式设定屏宽，保存同一状态的截图。Figma 先跳过。优先学习如何命名控件、说明动作、看出失败。

## 只选一个入口时

| 任务 | 看什么 | 看完做什么 |
|---|---|---|
| 看 AI 如何迭代 | [Build beautiful frontends with OpenAI Codex · YouTube](https://www.youtube.com/watch?v=fK_bm84N7bs) | 记下「图像输入 → 代码 → 反馈」的交接，界面操作以你的桌面端为准 |
| 理解 iOS 设计 | [Apple WWDC25 视频](https://developer.apple.com/videos/play/wwdc2025/356/) · [HIG](https://developer.apple.com/design/human-interface-guidelines/) · [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars) | 截取一处内容和导航分层，标出哪些控件需要材质。只学视觉和行为 |
| 看懂 React | [Thinking in React](https://react.dev/learn/thinking-in-react) | 读步骤 1、3，画组件树，圈出真正变化的数据 |
| 选组件 | [shadcn/ui Blocks](https://ui.shadcn.com/blocks) · [Lucian](https://lucianlabs.dev/uxui-prompt) | 前者看页面结构，后者试单个交互。拿现成 Block 时删掉无关区域 |
| 理解滚动 | [Scroll-driven Animations 演示](https://scroll-driven-animations.style/) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) | 先看阅读进度条，再想象把百分比绑定到相机和云层 |
| 看创意开发者拆解 | [Bruno Simon 在 Codrops 的滚动教程](https://tympanus.net/codrops/2022/01/05/crafting-scroll-based-animations-in-three-js/) | 读公开文章中的相机分组与视差部分，跳过付费课程 |
| 看懂模型接入 | [GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html) · [OrbitControls](https://threejs.org/docs/pages/OrbitControls.html) | 知道哪个负责加载、哪个限定角度和距离，遇到问题再查参数 |
| 找单页结构 | [One Page Love](https://onepagelove.com/) · [Awwwards](https://www.awwwards.com/) | 在公开页面只看 Portfolio、Scrolling、WebGL。以项目顺序、导航、结尾为观察点，跳过付费模板 |

[Mobbin](https://mobbin.com/) 作为可选参考，遇到登录或付费限制就换 Apple HIG、Lucian 和自己手机上的系统应用。不要求购买会员或接入 MCP。

## 把术语说成行为

| 术语 | 它解决什么 | 给 Codex 的一句话 |
|---|---|---|
| Component / Props / State | 复用单元、外部输入、变化的值 | RunRow 接收任务和选中事件；列表页保存 selectedId，从原数组算出详情 |
| Token / Variant | 共享数值、同一组件的不同外观 | 用一组间距和颜色变量，错误态沿用正常行的网格 |
| Large Title / Grouped List | 建立页面层级、归类 | 标题下按日期分组，同组行间用短分隔线 |
| Tab Bar / Segmented Control | 切换顶层目的地 / 同页视图 | 「全部、失败」留在列表上方同一控件里 |
| Push / Sheet | 进入下一级 / 临时任务 | 点行进入详情，点筛选从底部弹出，取消保留原选择 |
| Skeleton / Empty / Error | 等待、无数据、失败 | 加载时保留行高，无结果可清筛选，失败给重试 |
| Sticky / Scrub | 暂时固定视口、位置控制时间 | 滚动 50% 时山门居中，倒退 10% 时按同一轨迹回退 |
| Parallax / Occlusion | 相对位移与遮挡表示深度 | 近松退出比远山快，雾经过山腰时仍露出屋脊 |
| Silhouette / Atmospheric perspective | 外轮廓与空气透视 | 黑白缩略图能辨主塔，远山对比度逐层降低 |
| PBR / Roughness / Normal | 光照响应、粗糙度、表面细节 | 石墙整体粗糙，用法线纹理表现凿痕，只让湿石边缘反光 |
| Orbit / Target / FOV | 围绕哪个点看，能看多宽 | 绕主楼中段转，限制俯角防穿地，窄屏退远保留整座桥 |
| Instancing / LOD / DPR | 重复网格、远近细节、像素渲染倍率 | 窗洞复用网格，远处树降细节，移动端先降像素倍率 |

## 免费资产从哪里来

- **宗门**　[The Met Open Access](https://www.metmuseum.org/about-the-met/policies-and-documents/open-access) 搜 Chinese landscape、mountain pavilion。只选详情页明确开放的图像。先研究留白和山体层次，简单版可自绘 SVG 山脊、松枝和屋檐。若已有生图额度，可用原创分层素材，练习无需额外购买。
- **古堡**　[Kenney Castle Kit](https://www.kenney.nl/assets/castle-kit) 标 CC0，适合拼出塔楼和城墙、快速定机位。想做写实氛围，可以换用自建简模加 [Poly Haven](https://polyhaven.com/license) 的 CC0 石材、地面和 HDRI。低多边形轮廓与写实贴图要先做一面墙的小样再统一。
- **个人站**　用自己项目的真截图做封面，系统字体排版。截屏前隐藏真实客户数据和账号。参考站的图片只作研究，发布素材单独记录。

每项资产填[来源表](record.md)。优先本地相对路径，保留原出处、许可和修改记录。免费浏览、可下载、可随开源仓库分发分开检查。
