---
title: "ego(lite)：让 Agent 用上你的登录态"
summary: "把 Chrome 的登录态一键搬进一个免费的 Chromium 浏览器，让 Claude Code、Codex 或 DeepSeek Harness 在独立 Space 里跑网页任务；GitHub 已 2.9 万星。"
date: 2026-12-22T21:25:00+08:00
tags: ["Agent", "浏览器", "工具"]
accent: "moss"
pinned: false
draft: false
---

> 给 Agent 一个它真能用的浏览器，而不是一个需要重新登录的沙盒。

打开 [lite.ego.app](https://lite.ego.app/)，首页写着两句很直白的话：**Scrape and automate complex websites, even behind a login.** 以及 **Fastest browser for AI agents to run web automation.**

ego(lite) 是 Citro Labs 做的桌面浏览器，目前支持 macOS（Intel 与 Apple Silicon）和 Windows（beta）。它免费、不用注册账号，官网把它叫作「agent browser」：你和 AI Agent 共用同一个 Chromium——你照常上网，Agent 在自己的 **Space** 里干活。

GitHub 仓库 `citrolabs/ego-lite` 截至 2026 年 12 月 22 日有 29,269 stars、1,662 forks、402 个未关闭 issue。仓库内容用 MIT 许可开源；浏览器应用本身是另一个免费下载的产品。

## 它想解决的不是「点按钮」

大多数网页自动化工具从代码开始：Playwright、Puppeteer 通过选择器操作页面；Browser Use、Vercel 的 agent-browser 另起浏览器实例。官方 FAQ 的说法是，这些工具更像一座桥，需要另找浏览器，登录态很难完整带过去，人和 Agent 还常常争夺同一个窗口。

ego(lite) 把起点换成了浏览器本身。首次启动只问一个问题：要不要迁移 Chrome 数据。选是，它会把打开的标签页与标签组、书签、保存的密码、扩展程序、Cookie 与登录状态、浏览器 Profile 一起复制过来。Chrome 本体不会被修改；迁移后两边不再同步；以后还能在「设置 → 导入数据」里再导一次。

对 Agent 来说，这意味着可以直接使用你已经登录的 Gmail、Notion、LinkedIn 或内部 SaaS，而不是每次任务都重新走登录、2FA 和验证码。

## Space 是工作区，不是账号隔离

Space 是 ego(lite) 里给 Agent 的独立任务页组。它跑在同一个浏览器里，和你的标签页分开；你随时可以切进去看它工作、接管或停止它。官方文档特别强调：Space 不是新窗口、不是第二个 Chrome Profile，也不是无头浏览器。多个任务可以用不同 Space 并行跑，不同账号则用不同 Profile。

但别把 Space 当成安全边界。文档写得很清楚：不同的 Space 名称不代表不同的登录账号、权限或 Profile。要切换账号，还是得管理 Profile；要限制 Agent 能做什么，得靠你的 Agent 权限和任务设计。

## 真正接上 Agent 的是 ego-browser

ego(lite) 通过一个叫 `ego-browser` 的 Skill 连接 Agent。安装应用时，它会扫描本机的 Agent CLI（Claude Code、Codex、Cursor、Continue、Gemini CLI 等），把 Skill 写进各自的 skills 目录；也可以只装 Skill（`npx skills add citrolabs/ego-lite`），第一次跑任务时再按引导安装应用。装好后在 Agent 里输入 `/ego-browser`，再用自然语言描述任务。

它的路线更偏「写代码」，而不是「调 CLI」：`ego-browser` 把浏览器能力暴露成页面内的 JavaScript 工具（snapshot、fill、click、wait、navigate、capture），Agent 可以写一段脚本把多步操作一次做完。它直连 CDP，不依赖 Playwright 或 Puppeteer 的运行时，所以能与这些工具并存。官方接入指南已经覆盖 Claude Code、Codex、Cursor、OpenCode、WorkBuddy、Hermes Agent、OpenClaw、DeepSeek Harness、自定义 Agent 和本地模型。

以 DeepSeek Harness 为例：Skill 会装到 `~/.agents/skills/`，装完后要完全退出并重启 Harness，`/ego-browser` 才会出现；Web UI 里需要在权限菜单打开 Full access（`danger-full-access`）。官方文档也提醒，无头模式只是 Harness 的界面形式，ego(lite) 仍会打开可见的浏览器窗口。Full access 是很宽的本机权限，建议先用只读任务试。

官方文档里的一段 TaskSpace/Page API 示例（基于 2.2.1 版 usage guide）：

```js
const task = await taskSpace("Read example page");
const page = task.page("p1");
await page.goto("https://example.com");
console.log(await page.snapshot());
console.log({ title: await page.title(), url: await page.url() });
await task.finish({ keep: [] });
```

`snapshot()` 把页面转成结构化的文本（控件角色、名称和临时 ref），而不是把整页 HTML 塞给模型；它能进入跨域 iframe、shadow DOM 和第三方组件。Snapshot 的大小随页面而变，没有固定的 token 数；需要视觉信息时还得靠截图，需要成批结构化字段时则用 DOM 提取。至于「自动把成功操作沉淀成可复用工具」，官方文档说目前仍是 limited beta，README 里也还标着 coming soon，别把它当成已经稳定的功能。

## 跑分很漂亮，但先看测试条件

官网首页和 README 都把 Real-World Bench 放在显眼位置：31 个来自真实网站的复杂浏览器自动化任务，同一个 Agent（`pi`）、同一个模型（`gpt-5.6-sol`，思考强度 max）、同一套评分细则，对比五个浏览器工具。只有满足全部要求才算完整成功。

官方给出的数据：

- ego-browser：平均 398 秒，完整成功率 93.50%，平均成本 $1.64
- chrome-devtools-cli：587 秒，61.30%，$4.95
- agent-browser：605 秒，62.90%，$2.66
- browser-harness：615 秒，77.40%，$2.43
- playwright-cli：648 秒，71.00%，$3.42

官网的说法是比其余四款快 47%–63%，对应平均耗时从 587–648 秒降到 398 秒；每任务成本则从 $1.64 到 $4.95 不等。

要注意，这是 Citro Labs 自己组织的评测。评测框架 `ego-browser-benchmark-framework` 以 MIT 开源（目前是 public beta），README 也提醒结果用于受控比较、不是通用排行榜。把它当作方向性参考，而不是第三方独立结论。

## 免费，但不是没有代价

ego(lite) 官方目前标注为免费、无需账号：没有订阅，没有按任务收费，浏览器本身也不收费；你用自己已有的 Agent 和模型，并为模型与网络付费。

另一个容易误解的点是「数据留在本地」：书签、密码、Cookie 与浏览历史确实存在你的电脑上；但 Agent 工作时，会把页面内容发送给你选择的模型。把浏览器放在本机，不等于页面内容不离开本机。

安全上更关键的是权限：Agent 在这个浏览器里能读页面，也能真的点击、填写、提交。官方文档建议从只读任务开始，比如先让它打开一个已授权的后台页面，确认账号和组织，只读取一条记录；涉及修改的操作，先确认再放行。应用目前仍是 beta，下载页也写「还在打磨」；截至 12 月 22 日，仓库还有 402 个未关闭 issue。想让 Agent 操作银行、邮箱或公司后台之前，最好先想清楚你愿意把哪些账号交给它。

平台方面：Linux 在路线图上，但没有确定时间；Windows 目前是 beta。

## 适合谁，怎么开始

适合现在就试的人：已经在用 Claude Code、Codex、Cursor 或 DeepSeek Harness 这样的本机 Agent；任务绕不开登录态（内部报表、SaaS 后台、销售线索、竞品页面）；愿意先在一个新浏览器里把 Chrome 数据复制过去。

可以先让它做只读任务，例如：「用 ego-browser 打开我授权的内部报表页，确认当前账号与组织，只读出本周报告链接」。如果任务已经有合适的 API，或者你只是在抓公开网站，专门的抓取 API 或轻量方案通常更简单。

## 入口

- 官网：https://lite.ego.app/
- GitHub：https://github.com/citrolabs/ego-lite
- 快速开始：https://lite.ego.app/document/en/docs/quick-start
- DeepSeek Harness 接法：https://lite.ego.app/document/en/docs/deepseek-harness
- 评测框架：https://github.com/citrolabs/ego-browser-benchmark-framework
- 更新日志：https://lite.ego.app/changelog

> 本文写于 2026 年 12 月 22 日，依据 ego(lite) 官网、官方文档、GitHub 仓库与 README；没有在真机上完整跑通其自动化流程。功能、平台支持与价格可能变化，以官方为准。
