# Tommie's Portfolio

[简体中文](#简体中文) · **[English](#english)**

## 简体中文

欢迎来到我的个人作品集。

**[在线体验 Agent Island ↗](https://tommie-04.github.io/portfolio/agent-island/)　·　[在线体验 offset Coffee ↗](https://tommie-04.github.io/portfolio/)**

## 01　offset · Coffee & Bakery

第一个作品是 **offset**，一张从当季咖啡一路逛到街角门店的单页品牌广告。我把制作这张网页的过程整理成了一个 Skill。如果你也想为自己的品牌做一个可以一页逛到底的网站，欢迎按下方指引试一试。

**[点击查看 offset · Coffee & Bakery 的完整网页效果与交互 ↗](https://tommie-04.github.io/portfolio/)**

[![offset · Coffee & Bakery 首页预览，点击进入网站](projects/coffee/preview.jpg)](https://tommie-04.github.io/portfolio/)

### 安装 Onepage Brand Skill

复制下面这段口令，发送给你的 Agent。

```text
请安装这个 Skill，并按照它的流程帮我制作一个一页到底的品牌展示网站。
https://github.com/tommie-04/portfolio/tree/main/skills/onepage-brand
```

## 02　Agent Island

**[打开小岛，查看多 Agent 如何协作 ↗](https://tommie-04.github.io/portfolio/agent-island/)**

[![Agent Island 任务分工实机预览，点击进入小岛](projects/agent-island/preview.jpg)](https://tommie-04.github.io/portfolio/agent-island/)

点「给小岛派任务」，选一条示例就能看见角色分工，无需注册或填写密钥。试试带预算的东京行程，再切到 Trace View，看看路线和费用在哪一步汇合。想问自己的问题，也可以接入模型 API。重放会使用本轮记录，不会再次调用模型。

[查看源码与运行说明](projects/agent-island/) · [阅读 Skill](skills/agent-island/SKILL.md)

### [Agent Island Desktop · macOS 桌宠 ↗](https://github.com/tommie-04/agent-island-desktop)

喜欢这座小岛，也欢迎把它搬到 Mac 桌面上。空闲时，居民会串门、喝茶，风车在花丛边转动。在 Codex 里审核并信任桌宠的 Hooks 后，小岛会跟随工具调用、子任务和本轮结束等事件做出反应。桌宠无需额外的模型 API Key。

Mac 实机截图，来自同一次 Codex 工作会话

| 执行命令 | 工具返回 | 发送回复 |
| :---: | :---: | :---: |
| ![执行命令](docs/agent-island-desktop/run.png) | ![工具返回](docs/agent-island-desktop/verify.png) | ![发送回复](docs/agent-island-desktop/reply.png) |

运行 `./install.sh --codex` 后，在 Codex **Settings → Hooks** 或 `/hooks` 中核对并信任小岛的 7 条 `Island --hook` 命令。运行 `./install.sh doctor` 确认全部启用，再开新会话试用。勾选 🏝「跟随会话计划」可查看 Codex 明确列出的步骤与进度。

[前往独立仓库查看预览和安装说明](https://github.com/tommie-04/agent-island-desktop) · [交给 Agent 安装](https://github.com/tommie-04/agent-island-desktop/blob/main/INSTALL_FOR_AGENTS.md)

### 安装 Agent Island Skill

复制下面这段口令，发送给你的 Agent。

```text
请安装这个 Skill，帮我制作一个可交互的 3D 小镇，让访客看见多个 Agent 如何分工、交接和汇总结果，并能在 Trace 视图查看和重放任务。
https://github.com/tommie-04/portfolio/tree/main/skills/agent-island
```

---

## English

[简体中文 ↑](#简体中文) · **[Explore Agent Island ↗](https://tommie-04.github.io/portfolio/agent-island/)** · **[Visit offset Coffee ↗](https://tommie-04.github.io/portfolio/)**

Welcome to my portfolio. Both projects run in your browser. Each comes with a Skill you can give your coding agent to build something of your own.

## 01　offset · Coffee & Bakery

**[Explore the one-page website ↗](https://tommie-04.github.io/portfolio/)** · [Source code](projects/coffee/)

[![Preview of the offset Coffee & Bakery homepage](projects/coffee/preview.jpg)](https://tommie-04.github.io/portfolio/)

Scroll from seasonal drinks and fresh bakes to the neighborhood cafés that serve them. I designed offset to tell a brand story while keeping everyday details like prices, opening hours, and locations easy to find.

### Install the Onepage Brand Skill

Copy this prompt into your coding agent.

```text
Install this Skill and follow its workflow to build a single-page website for my brand.
https://github.com/tommie-04/portfolio/tree/main/skills/onepage-brand
```

## 02　Agent Island

**[Watch the agents work together ↗](https://tommie-04.github.io/portfolio/agent-island/)** · [Source code and setup](projects/agent-island/) · [Read the Skill](skills/agent-island/SKILL.md)

[![Agent Island showing several characters working on a travel plan](projects/agent-island/preview.jpg)](https://tommie-04.github.io/portfolio/agent-island/)

Select **给小岛派任务** (Give the island a task) and choose a preset. Try the Tokyo trip, then open **Trace View** to see where the itinerary and budget calculations come together. The presets work without an account or API key. To ask your own question, choose **接入模型 API** and enter your own key. Replaying a run uses its saved events without making new model calls.

### [Agent Island Desktop for macOS ↗](https://github.com/tommie-04/agent-island-desktop#english)

Bring the island to your Mac desktop. While the windmill turns, villagers visit their neighbors and take tea breaks. Once you review and trust the app’s hooks in Codex, the characters react to tool calls, subagent activity, and the end of each turn. The companion needs no extra model API key.

Captured on macOS during a live Codex session

| Running a command | Tool returned | Sending a reply |
| :---: | :---: | :---: |
| ![Running a command](docs/agent-island-desktop/run.png) | ![Tool returned](docs/agent-island-desktop/verify.png) | ![Sending a reply](docs/agent-island-desktop/reply.png) |

After running `./install.sh --codex` in the desktop repository, review and trust the seven Agent Island hooks in **Settings → Hooks** or `/hooks`. Run `./install.sh doctor`, then start a fresh session. Enable **🏝 → 跟随会话计划** to see explicit Codex plan updates.

[Preview and installation guide](https://github.com/tommie-04/agent-island-desktop#english) · [Ask your agent to install it](https://github.com/tommie-04/agent-island-desktop#ask-your-agent-to-install-it)

### Install the Agent Island Skill

Copy this prompt into your coding agent.

```text
Install this Skill and help me build an interactive 3D village where visitors can watch agents divide tasks, hand off work, and combine results. Include a Trace view for inspecting and replaying each run.
https://github.com/tommie-04/portfolio/tree/main/skills/agent-island
```
