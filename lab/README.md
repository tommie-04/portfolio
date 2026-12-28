# AI 前端创作实验室

面向后端与 Agent 开发者 · Codex 桌面端 · GPT-6.3 Astra · 7–10 天，每天约 45–75 分钟。项目开发另计。以已有 Codex 使用权限为前提，练习不依赖额外付费课程、设计工具或在线推理服务。

**第一晚只做一件事**。打开 [ZUPP](https://developers.openai.com/showcase/zupp)，先看 Visit site，再展开 Initial prompt。找出作者规定的滚动行为、每幕差别和退出方式。用[宗门提示词](prompts/mountain.md)做三张无美术的分镜，验证你能用 Mac 双指滑到山门再倒回去。先问自己「停在半路时，画面为什么好看或不好看？」这就是第一条可记录的修改意见。

## 从这里找资料

| 目的 | 入口 |
|---|---|
| 看效果，找作者的 Prompt 与对应源码 | [案例索引与拆解](cases.md) |
| 让 Codex 按参考做、按截图改 | [提示词工作流与对照实验](workflow.md) |
| 查术语、看免费视频、找组件与免费素材 | [设计速查与教程](library.md) |
| 直接开工 | [iOS 风格 Web App](prompts/mobile.md) · [宗门外景](prompts/mountain.md) · [古堡](prompts/castle.md) · [个人站](prompts/site.md) |
| 复盘和求职展示 | [项目记录模板](record.md) · [本地视觉审查 Skill](../.agents/skills/portfolio-review/SKILL.md) |

## 十天练习

每天只交一份小结果。想压到七天，可以合并 2+3、4+5、9+10。案例和工具按需看，不用把书签全部读完。

| 天 | 动手做 | 过关标准 |
|---|---|---|
| 1 | ZUPP → 宗门灰色分镜 | 同一滚动位置能还原同一构图 |
| 2 | 看 Bay，选两张参考图，填参考卡 | 能说出分别借哪一处、舍弃哪一处 |
| 3 | 看 Apple 视频与 React 第一节，圈出一屏组件 | 能解释列表、详情、Sheet 各自保存什么状态 |
| 4 | 跑同一张手机首页的 A/B Prompt | 有两张同尺寸截图和一句可证伪的判断 |
| 5 | 用 Lucian 找一种状态控件，做失败与重试 | 重试不会重复追加结果 |
| 6 | 对读两个 ai-demo README，把长提示拆成变量 | 能删掉一条有害约束并说明代价 |
| 7 | 看 Moon Garden 与 Codrops，改宗门中间帧 | 正反滚动、跳过、减少动态都可用 |
| 8 | 打开 Material Lab，比较石头干湿；用简单体块试古堡机位 | 单靠黑白轮廓就能辨认主塔和桥 |
| 9 | 看 Type Field 和 One Page Love，画个人站内容顺序 | 访客首屏能找到交互代表作和源码入口 |
| 10 | 用审查 Skill 检查一个练习，填项目记录 | 留下改前改后、失败案例、一次可复现的验证 |

## 在 Codex 中使用

把仓库根目录作为项目打开。在新对话中让 Codex 读取指定的 Markdown，明确练习目录与停止点。示例：

```text
读 lab/prompts/mountain.md，只在 exercises/01-scroll/ 完成第一轮。只做几何分镜，
不下载资产。运行预览，给我桌面和手机各一张中段截图，说明怎么倒退和退出。
```

在这个目录或其项目子目录可调用 `$portfolio-review`。若会话未发现它，直接让 Codex 读取 `.agents/skills/portfolio-review/SKILL.md`。它只做检查，修复另开一轮。工作区发现规则见 [Codex Skills](https://developers.openai.com/codex/skills/)。

当前移动端项目以[纯前端分镜](../projects/mobile/README.md)为准。所有自写 Prompt 都是起点，效果与性能以实际测试为准。
