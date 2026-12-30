# Tommie's Portfolio

[简体中文](README.md) · **English**

**[Explore Agent Island ↗](https://tommie-04.github.io/portfolio/agent-island/) · [Visit offset Coffee ↗](https://tommie-04.github.io/portfolio/)**

Welcome to my portfolio. Each web project comes with a Skill you can give your agent to build your own version.

## 01　offset · Coffee & Bakery

Scroll from seasonal drinks and fresh bakes to the neighborhood cafés that serve them. The single-page site tells the story of offset while keeping prices, opening hours, and locations easy to find.

**[Explore the website ↗](https://tommie-04.github.io/portfolio/)** · [Source code](projects/coffee/)

[![offset homepage](projects/coffee/preview.jpg)](https://tommie-04.github.io/portfolio/)

### Install the Onepage Brand Skill

Copy this prompt into your coding agent.

```text
Install this Skill and follow its workflow to build a single-page website for my brand.
https://github.com/tommie-04/portfolio/tree/main/skills/onepage-brand
```

## 02　Agent Island

**[Watch the agents work together ↗](https://tommie-04.github.io/portfolio/agent-island/)** · [Source code and setup](projects/agent-island/) · [Read the Skill](skills/agent-island/SKILL.md)

[![Agent Island task overview](projects/agent-island/preview.jpg)](https://tommie-04.github.io/portfolio/agent-island/)

Select **给小岛派任务** (Give the island a task) and choose the Tokyo trip to watch the agents divide the work. Open Trace View to see where the itinerary and budget come together. Connect a model API to ask your own questions. Replay uses saved events without making new model calls.

### Install the Agent Island Skill

Copy this prompt into your coding agent.

```text
Install this Skill and help me build an interactive 3D village where visitors can watch agents divide tasks, hand off work, and combine results. Include a Trace view for inspecting and replaying each run.
https://github.com/tommie-04/portfolio/tree/main/skills/agent-island
```

### [Agent Island Desktop for macOS ↗](https://github.com/tommie-04/agent-island-desktop/blob/main/README.en.md)

Bring the island to your Mac desktop. Villagers visit their neighbors and take tea breaks until Codex gets to work. Then the characters show you what’s happening.

Captured on macOS during a live Codex session

| Running a command | Tool returned | Sending a reply |
| :---: | :---: | :---: |
| ![Running a command](docs/agent-island-desktop/run.png) | ![Tool returned](docs/agent-island-desktop/verify.png) | ![Sending a reply](docs/agent-island-desktop/reply.png) |

**[View the desktop app and installation guide ↗](https://github.com/tommie-04/agent-island-desktop/blob/main/README.en.md)**

If the island doesn’t respond to Codex, its hooks may be marked **Untrusted**. Open **Settings → Hooks** in Codex, find the Agent Island entries, and click **Trust**.
