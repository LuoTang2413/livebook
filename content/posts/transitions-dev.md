---
title: "Transitions.dev：编码 Agent 的 UI 动效库"
summary: "Transitions.dev 是一个面向编码 Agent 的 UI 动效资源与工具链，包含 66 条可复制的界面过渡、Builder、五个 Skills、远程 MCP 与 Motion Agent。51 条核心过渡可免费使用，Pro 方案解锁全部 66 条及后续更新；仓库许可证允许在个人与商业项目中自由使用和修改，但禁止把动效库本身再分发为竞品，且定价页与根 LICENSE 对核心过渡的许可表述存在不一致。"
date: 2026-12-25T23:40:00+08:00
tags: ["工具", "AI", "动效"]
accent: "cobalt"
pinned: false
draft: false
---

Transitions.dev 是一个网站与应用动效资源站，也是围绕这些动效搭起来的一组开发工具。首页把定位写成“UI motion for coding agents”：它不提供模型权重，而是提供可以直接复制或交给编码 Agent 使用的 UI 过渡、动效规范、组件构建界面和本地扫描工具。站点运营者为 Jakub Antalik，仓库位于 `github.com/Jakubantalik/transitions.dev`，截至 2026 年 12 月 25 日有 7,989 个星标和 374 个复刻，仓库创建于 2026 年 4 月 21 日，最近一次推送为 12 月 24 日。

## 库、技能与工具链

站点由四个共享同一套动效令牌的主要部分组成：Library、Builder、Skill 与 Motion Agent；另外还有远程 MCP 和 Community。官方文档说明，每个部分都使用同一组 duration、easing、distance、blur 与 scale 变量，因此手写复制的片段、Builder 生成的组件、Agent 通过 Skill 写入的代码和 Motion Agent 修订的动效，使用相同的运动尺度。

Library 当前列出 66 条过渡，按页面分类显示为 All 66、Design system 37、Essential 42、AI Agents 9、Effects 14、Texts 6、Pro 15；其中 51 条免费、15 条属于 Pro。条目包括 card resize、number pop-in、notification badge、modal、menu dropdown、tabs sliding、toast、error state shake、confetti burst、gooey plus menu、drag & drop with physics 等。每条动效有可交互预览；页面提供可复制的 CSS 片段，使用 `t-*` 命名空间与 CSS 自定义属性，并带有 `prefers-reduced-motion` 处理。Pro 方案还提供 React 与 TypeScript 配方；免费的核心过渡则以 CSS 版本为主。

把动效带进项目有三种路径。手动方式是从详情页复制代码。命令行方式通过 npm 包 `transitions-dev`：`npx transitions-dev add card-resize` 拉取单条免费过渡，`npx transitions-dev add --free` 拉取全部免费过渡，`npx transitions-dev list` 查看列表；Pro 过渡需要先执行 `npx transitions-dev login`，在浏览器中完成一次设备码登录，然后才能拉取。Skill 方式通过 `npx skills add Jakubantalik/transitions.dev` 安装；Pro 方案使用 `npx transitions-dev skill`，在浏览器确认 Pro 账户后安装。

Skill 页面列出五个技能：包含全部 66 条过渡的 Pro Library Skill、包含全部 51 条免费过渡的 Library Skill、把现有动效调到令牌尺度的 Polish Skill、面向设计系统的 Design System Motion Skill，以及 Generative Effects Skill。官网称这些 Skill 可用于 Claude Code、Cursor、GitHub Copilot、Codex 与 Gemini CLI 等编码代理。

## Builder、Motion Agent 与 MCP

Builder 是一个专门面向 UI 动效与界面细节的 AI 代理。用户可以输入提示词、上传截图或直接复用库中条目，它会生成包含多个状态的交互组件，并在预览中展示状态切换、入场与错误反馈。页面展示了“截图变成组件”、设计系统约束、动效审计、可调的 duration 与 easing 曲线等功能。Builder 使用每月 AI credits：免费版为 100 credits，Pro 为 600 credits（可升级到 1,200 或 2,500），Business 为每席位 900 credits（可升级到 1,200 或 2,500）；官网给出的估算是约 20 credits 一次常见编辑。

Motion Agent 提供一个命令行入口 `npx transitions-agent`。它扫描项目里的样式表与组件，给出 0 到 100 的动效分数，并把每个问题对应到一条可修复的 Transitions.dev 动效；官方称扫描在本机、确定性运行，不用 AI、不需要账户，代码不会离开本机。修复前会先展示 diff，用户输入确认后才会应用；默认的 Polish 模式做小幅调整，Revamp 模式用 Pro 配方重写动效；加上 `--pr` 会创建新分支与 Pull Request，不会直接推送到主分支。`npx transitions-agent init-ci` 可以安装 GitHub Actions 工作流，让每个 Pull Request 获得动效分数，并可按最低分阻断合并。首次运行时，它还会把 Agent Skill 安装到 `~/.claude/skills`。

官网把 Motion Agent 分为 Free、Full 与 Enterprise 三种范围：Free 提供无限次扫描和每月 10 次托管 Polish 修复，限个人使用；Business 提供每月 200 次托管修复、Polish 与 Revamp 模式，以及由 CI 发起的修复 PR；Enterprise 则支持使用自备 AI 密钥、组织级许可与自定义动效规则。扫描与评分本身不需要 AI，但带修复的方案由托管的 AI 服务生成改动。

MCP 页面提供了另一个入口。它把一个远程 MCP 服务 `https://api.transitions.dev/ui/mcp` 接入编码代理，支持 Claude Code、Codex、Cursor、VS Code、Windsurf、Zed 等客户端。代理通过它读取 Build Guide、搜索全部免费与 Pro 配方、访问设计系统与 Studio 的组件库、执行动效检查，并把结果保存为 Studio 草稿。MCP 需要 Pro 或 Business 账户；登录在浏览器完成，会话在上次使用后保持 90 天。官方说明 MCP 不消耗 Builder credits，因为代码由用户自己的代理模型生成，MCP 只提供规则、配方与检查。

## 定价与许可

定价页的默认月付价格是：Free $0，Pro $12/月，Business $59/月（含 5 个席位，超出后每席位另加 $12/月）。年付按“两个月免费”计价：Pro $120/年，Business $590/年。Pro 另有一次性的 Lifetime 选项，单席位 $149，包含 Pro 动效库、未来新增过渡与本地工具；条款明确 Lifetime 不包含持续的托管 AI，Full Motion Agent 仍随 Business 订阅提供。Enterprise 方案需要另行联系。Builder credits 在 Pro 有多档可选（600 / 1,200 / 2,500 credits，对应 $12 / $22 / $42 月付），Business 为每席位 900 credits 起，可升到 1,200 / 2,500。

Free 方案包含免费的 51 条动效、免费 Skill、每月 100 个 Builder credits，以及个人使用的 Free Motion Agent（无限扫描、每月 10 次托管 Polish 修复）。Pro 包含全部 66 条过渡、Pro 动效库与 Pro Skill、Builder MCP、商业许可和“当前方案有效期内发布的未来过渡”。Business 在此基础上提供 Full Motion Agent、200 次托管修复、Polish/Revamp 模式与 CI 修复 Pull Request，并把商业许可覆盖到整个团队。

许可比价格更需要仔细区分。仓库根目录的 `LICENSE` 采用自定义的 Transitions.dev License：它允许用户以及代表用户的编码代理，在无限数量的个人与商业项目中使用这些动效与 Skill，可以复制、修改并随自己的产品发布；唯一的主要限制是不得把动效库本身重新打包、转售或作为竞品动效库发布。Pro、Business 与 Lifetime 用户还可以把动效放进模板、主题或 UI Kit 中转售，但要满足三个条件：动效是更大设计的一部分，模板只包含实际用到的条目，且保留代码中的 `transitions.dev` 注释。工具链目录（包括 `agent/`、`cli/`、`cli-legacy/`、`refine/`、`build/` 与 `scripts/`）则采用 MIT 许可。

这里还出现了一处口径不一致。定价页的对比表把 Free 方案的 License 写作“MIT core transitions”，但仓库根 `LICENSE` 与条款页对免费及 Pro 动效统一采用包含再分发限制的 Transitions.dev License，README 也写明只有工具链部分使用 MIT。两者不能同时按字面成立；本文以仓库 `LICENSE`、`skills/` 内的许可文件和条款页为主要依据，并提醒在需要再分发、模板转售或企业内部使用前核对最新条款或联系作者确认。

## 使用边界与核对说明

按条款页的定义，Pro 面向个体与独立自由职业者：如果公司或组织支付费用、报销费用，或让员工为雇主使用，即使只有一个人，也应购买 Business；每个使用 Pro 功能的人都需要席位。条款最后更新于 2026 年 10 月 10 日，隐私政策最后更新于 2026 年 12 月 1 日。运营主体是注册在捷克的个体经营者 Jakub Antalik，条款要求用户年满 16 岁。隐私政策列出的处理方包括 GitHub Pages 与 Cloudflare 的请求日志、GoatCounter 与 PostHog 的无 cookie 统计、为区域定价读取的国家信息、账户邮箱、GitHub/ChatGPT 登录信息，以及 Stripe 的支付处理。

本次通过公开页面、仓库与许可证文件进行核对，没有注册账户、购买方案，也没有安装或运行任何 Skill、Builder、Motion Agent 或 MCP 服务，因此本文不对动效代码的兼容性、生成质量、扫描准确率、许可证适用性或商业使用风险作独立验证。站点明确要求“禁止把动效库再分发为竞品”，具体边界应以 `LICENSE`、`terms.html` 与作者确认的最新文本为准。

## 获取与参考

- 站点首页：<https://transitions.dev/>
- 动效库：<https://transitions.dev/library.html>
- 动效 Agent：<https://transitions.dev/agent.html>
- Skills：<https://transitions.dev/skill.html>
- MCP 设置：<https://transitions.dev/mcp.html>
- 定价：<https://transitions.dev/pro.html>
- 条款与许可：<https://transitions.dev/terms.html>
- 隐私政策：<https://transitions.dev/privacy.html>
- GitHub 仓库：<https://github.com/Jakubantalik/transitions.dev>
- 仓库 LICENSE：<https://github.com/Jakubantalik/transitions.dev/blob/main/LICENSE>

> 来源说明：本文依据 Transitions.dev 在 2026 年 12 月 25 日可访问的首页、Library、Builder、Motion Agent、Skill、MCP、Pricing、Terms 与 Privacy 页面，以及 GitHub 仓库 `Jakubantalik/transitions.dev` 的 README、LICENSE、API 数据和文件树整理撰写；资料截至 2026-12-25；版本状态以当时的站点与仓库快照为准。文中价格、credits、套餐权益与许可均来自公开页面，未登录、未购买、未运行其 CLI 或 Agent；定价页“MIT core transitions”与仓库许可证的差异已按原文并列说明。具体授权、价格与功能可能变化，应以作者最新文本为准，本文不构成法律意见。
