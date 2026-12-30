# Tommie's Portfolio

**简体中文** · [English](README.en.md)

**[在线体验 Agent Island ↗](https://tommie-04.github.io/portfolio/agent-island/) · [在线体验 offset Coffee ↗](https://tommie-04.github.io/portfolio/)**

欢迎来到我的个人作品集。两个网页作品都配有 Skill，你可以交给自己的 Agent，做出属于你的版本。

## 01　offset · Coffee & Bakery

从当季饮品和新鲜烘焙一路逛到街角门店。offset 用一张长页面讲述咖啡品牌的故事，也让访客随时能找到价格、营业时间和地址。

**[体验完整网页 ↗](https://tommie-04.github.io/portfolio/)** · [查看源码](projects/coffee/)

[![offset 首页预览](projects/coffee/preview.jpg)](https://tommie-04.github.io/portfolio/)

### 安装 Onepage Brand Skill

复制下面这段口令，发送给你的 Agent。

```text
请安装这个 Skill，并按照它的流程帮我制作一个一页到底的品牌展示网站。
https://github.com/tommie-04/portfolio/tree/main/skills/onepage-brand
```

## 02　Agent Island

**[打开小岛，查看多 Agent 如何协作 ↗](https://tommie-04.github.io/portfolio/agent-island/)** · [源码与运行说明](projects/agent-island/) · [阅读 Skill](skills/agent-island/SKILL.md)

[![Agent Island 任务分工预览](projects/agent-island/preview.jpg)](https://tommie-04.github.io/portfolio/agent-island/)

点「给小岛派任务」，选东京旅行示例，观察角色如何分工。切到 Trace View，看看路线和预算在哪一步汇合。接入模型 API 后就能自定义问题。重放使用本轮记录，不会再次调用模型。

### 安装 Agent Island Skill

复制下面这段口令，发送给你的 Agent。

```text
请安装这个 Skill，帮我制作一个可交互的 3D 小镇，让访客看见多个 Agent 如何分工、交接和汇总结果，并能在 Trace 视图查看和重放任务。
https://github.com/tommie-04/portfolio/tree/main/skills/agent-island
```

### [Agent Island Desktop · macOS 桌宠 ↗](https://github.com/tommie-04/agent-island-desktop)

把小岛搬到 Mac 桌面上。空闲时，居民会串门、喝茶。Codex 开始工作时，对应的角色会显示任务进度。

Mac 实机截图，来自同一次 Codex 工作会话

| 执行命令 | 工具返回 | 发送回复 |
| :---: | :---: | :---: |
| ![执行命令](docs/agent-island-desktop/run.png) | ![工具返回](docs/agent-island-desktop/verify.png) | ![发送回复](docs/agent-island-desktop/reply.png) |

**[查看桌宠与安装指引 ↗](https://github.com/tommie-04/agent-island-desktop)**

如果小岛没有响应 Codex，可能是 Hooks 处于 **Untrusted** 状态。打开 Codex **Settings → Hooks**，找到 Agent Island 的条目，点击 **Trust**。
