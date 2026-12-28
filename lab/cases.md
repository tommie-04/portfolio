# 能对照效果读 Prompt 的案例

[回目录](README.md) · 首轮建议依次看 ZUPP、樱花街角、Fable 5、Lucian。每次只提取一条能在自己项目里验证的规则。

**怎么读标记**　「原文」指维护者标明的原始请求。「起始」指案例页公开的 starter 或 initial prompt，后续可能还有人工改动。「模板」用于复现或改写。「源码」指能定位到项目文件。核对范围为公开页面、文档与目录，未逐个运行 Demo 或复现成品。展示页上的图片、代码和素材各自有使用条件，默认拿来研究。

## 跟 ai-demo 最接近的几组

| 入口 | 可以对照什么 | 推荐操作 |
|---|---|---|
| [GLM HTML 画廊](https://miaai-lab.github.io/glm-52-html-collection/) · [仓库](https://github.com/MiaAI-Lab/glm-52-html-collection) | 原文 + HTML 源码，作者整理了 100 组同名 txt 和 html | 搜 016 Scroll Story、023 Microinteractions、028 Award Portfolio、036 Noise Terrain、043 Type Scale。展开提示，运行示例，再查同号文件。先拿 016 练滚动，028 练排版 |
| [London Dream Railway](https://developers.openai.com/showcase/london-train) · [源码](https://github.com/petergpt/london-train) | 起始 + Demo + GitHub | 看长提示如何交代桌面底座、地标辨识度与运行约束。换成古堡时保留主塔、桥和河谷三个地标 |
| [Forged in Silence](https://developers.openai.com/showcase/forged-in-silence) | 起始 + Visit site + View on GitHub | 读 Initial prompt 里的组件与章节划分。把滚动进度集中管理，每章只声明机位和目标。宗门只取组织方法 |
| [Lucian 交互库](https://lucianlabs.dev/uxui-prompt) · [源码](https://github.com/Seokwoooo/lucian-uxui-prompt) | 交互预览 + 可复制模板 + 代码 | 切 EN，找 Agent Steps、Prompt Box 或 Mention Picker。试键盘、触摸和浅色模式，记录一个控件的状态变化 |
| [Fable 5 提示集](https://github.com/codewithmuh/fable5-websites/blob/main/PROMPTS.md) · [项目](https://github.com/codewithmuh/fable5-websites) | 模板 + 多套源码，页面有 Copy Prompt | 先读 Base template，再读行业变量、Animation Layer、Helios。把共用部分抽成自己的项目规则，按 README 本地预览 |
| [ai-demo 画廊](https://fanhuayishiy.github.io/ai-demo/) · [仓库](https://github.com/fanhuayishiy/ai-demo) | 按项目区分原文和整理版，附截图、运行说明与源码 | 搜下方两个中文名，先预测短提示会漏掉什么，再看 README |
| [Design Benchmark](https://github.com/jdmnk/design-benchmark) | README 动态预览、examples 中的模型输出、可展示提示的比较工具 | 只看现有黑洞、气态行星样例。固定题目后比较构图和运动，跳过付费 API 重跑 |

**补充检索**　[Awesome Web Prompts](https://github.com/DexZane/awesome-web-prompts) 会分别列 Prompt、Source Code 等类型。找 AI Designer Portfolio 看交互词汇，找 3D Story 看实现。不要默认每项三者齐全。[MengTo 的 Three.js 提示模板](https://github.com/MengTo/Skills/blob/main/agent-skills/web-design/threejs/demo/PROMPT.md) 把最短调用、复现和 Remix 分开。里面的 $threejs 依赖特定 Skill，自己改写时把需要的动作写明。

## 同型号的示范

[OpenAI Showcase Apps](https://developers.openai.com/showcase/apps) 和 [Websites](https://developers.openai.com/showcase/websites) 可继续找。以下四例页面均标为 GPT-6.3 Astra，提供演示入口和起始提示。看 How it was built，后续步骤标题只按迭代线索理解。无需调用 API。

| 项目 | 读的时候盯住什么 | 改成你的练习 |
|---|---|---|
| [ZUPP](https://developers.openai.com/showcase/zupp) | 三幕视觉差异、前后层次、直达、触摸、减少动态与收尾 | 把三种口味换成云海、山门、金顶。每幕只改变一个主焦点 |
| [Bay](https://developers.openai.com/showcase/bay) | 先用一个陈列样例固定构图与操作区，再逐步增加模型和控制 | 用一个失败的 Agent 任务定首页密度，再扩展其它状态 |
| [Moon Garden](https://developers.openai.com/showcase/moon-garden) | 手柄、齿轮、花瓣的因果关系 | 滚动推近时，松枝先退出、雾隙再打开、殿顶最后出现。反向应完全可逆 |
| [Glass Armonica](https://developers.openai.com/showcase/glass-armonica) | 触摸或键盘触发即时反馈，再局部改善页头 | 任务回放进度、当前步骤和详情同步。第二轮只调标题区 |

### 其它模型也值得借用的写法

- [Courtyard House](https://developers.openai.com/showcase/courtyard-house) 把参观者要理解的空间关系写进建筑体验。古堡的目标可以是看清桥、外墙和主楼如何相连。
- [Material Lab](https://developers.openai.com/showcase/material-lab) 适合学怎么描述表面、光源和材质。[Terrain Mixer](https://developers.openai.com/showcase/terrain-mixer) 适合看如何用 seed 和少量参数固定地形。
- [Type Field](https://developers.openai.com/showcase/type-field) 用字体本身作为主视觉。观察宽屏变窄后，字号、留白、阅读顺序怎样配合。

## 两次有价值的精读

**短提示能启动，验收要补齐。** [三坊七巷原文与功能列表](https://github.com/fanhuayishiy/ai-demo/blob/main/sanfang-qixiang-atlas/README.md) 的原始要求集中在地图、缩放和点选飞行。成品说明还出现了搜索、日夜和导览。把它们分成「明确请求」与「成品增加」两栏。面试时只有前者能证明作者一开始就给出了该约束。

**长提示需要取舍。** [樱花街角原文与逐条拆解](https://github.com/fanhuayishiy/ai-demo/blob/main/sakura-station-corner/README.md) 写清底座、磨损、镜头和资产组织，同时偏向逐件建模、放宽渲染开销。你的访客可能用手机打开，建议保留可见细节，重复窗洞和树木复用几何体。用同一机位比较截图和 draw calls，再决定是否继续细分。

**练习成果**　挑一个案例，在[记录模板](record.md)中写下原文链接、自己改变的三个变量、一条不适用的规则、一张实际输出。只复制原文很难判断是哪句话带来了改进。
