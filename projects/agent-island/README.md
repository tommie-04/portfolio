# Agent Island

**[在线体验 ↗](https://tommie-04.github.io/portfolio/agent-island/)** · [安装 Agent Island Skill](../../README.md#安装-agent-island-skill)

打开小岛，八个角色各自在工位休息、巡查或串门。点击「给小岛派任务」，选择一项预设任务，或接入模型 API 后输入最多 60 个字的自定义问题，看任务如何拆分、并行和汇总。

![小岛上的并行任务](preview.jpg)

## 本地体验

在本目录安装依赖，运行测试并构建离线页面。

```sh
npm ci
node --test
npm run build
```

用支持 WebGL 2 的浏览器打开 `dist/index.html`。拖动旋转，滚轮或双指缩放。双击建筑放大，靠近时屋顶淡出，点「全岛」复位。

## 自由提问

点「给小岛派任务」，选择「接入模型 API」。默认使用 DeepSeek（`deepseek-flash`），只需输入个人 API Key。可在密钥左边切换到 OpenRouter（`openrouter/free`），或选择「自定义」填写兼容 OpenAI Chat Completions 的 HTTPS Base URL 和模型 ID。切换服务会清空密钥。服务需要允许当前页面的跨域请求。

每轮由同一个模型完成一次规划、1–3 次角色调用和一次汇总。独立任务并行，有依赖的任务等上游完成。模型输出的计划通过校验后才会执行，无法解析时由任务执行节点直接处理原问题。当前只进行文本推理，未启用外部搜索或代码执行。重放读取本轮记录，不重复发请求。

浏览器将问题和所填密钥直接发送到指定服务。请使用可信服务和限额密钥。页面不将密钥写入浏览器存储，切换地址、切回示例演示或离开页面时会清空密钥。

## 示例演示

- 「规划东京三日游」和「规划东京三日游，预算 4500 元」会生成不同的依赖图。后者会并行计算每日预算。
- 「计算 128 × 36 + 99」会选择计算器并按运算优先级求值。
- 「用一句话解释 RAG」会查阅本地术语表。
- 「制定 5 天的 SQL 学习计划」会拆分每日练习。

Trace View 按启动顺序显示本轮节点。点击节点查看输入、已完成的输出和上游依赖。结束后可从回复气泡或 Trace 重放。关闭气泡会保留本轮记录，下一条指令将替换它。

## 实现

示例演示使用浏览器内的规则和计算器，输入留在本地。API 模式按请求耗时记录每个节点。

- [models.js](models.js) 校验计划、调度模型请求并收集结果。
- [instructions.js](instructions.js) 根据意图和约束生成节点，按依赖关系计算启动时间。
- [journey.js](journey.js) 定义角色及其职责。
- [scene.js](scene.js) 管理 Three.js 场景、角色动作和任务状态。
- [shell.html](shell.html) 提供输入、回复和 Trace 界面。
- [finish.js](finish.js) 为屋檐和植被增加接触阴影。

[查看美术概念图](concept.png)
