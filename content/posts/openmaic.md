---
title: "OpenMAIC：开源多智能体课堂"
summary: "OpenMAIC 是 MIT 许可的开源多智能体互动课堂平台，官网自述由清华大学 MAIC 团队打造。它可根据主题或材料生成幻灯片、测验、交互模拟与项目式学习场景，提供 AI 教师、AI 同学、白板与语音讲解，并支持 PPTX、离线 HTML 和课堂 ZIP 导出；当前版本为 v1.7.1。"
date: 2026-12-27T22:05:00+08:00
tags: ["AI", "教育", "开源"]
accent: "cobalt"
pinned: false
draft: false
---

> 把任何主题或文档变成一场沉浸式课堂。

OpenMAIC（Open Multi-Agent Interactive Classroom）是 GitHub 组织 THU-MAIC 维护的开源项目，官网将其定位为“开源的多智能体交互课堂平台”。项目采用 MIT 许可证；截至 2026 年 12 月 27 日，仓库显示 49,395 个 star、7,559 个复刻和 79 个未关闭 issue，最新正式版为 v1.7.1。本文依据仓库 README、Release、组织信息和官网公开页面，整理其课程生成、课堂交互、导出方式与部署边界。

## 项目定位与团队信息

官网首页和 README 都把 OpenMAIC 描述为面向教学场景的多智能体系统：输入一个学习主题，或附加文档、课件等材料，系统会生成包含幻灯片、测验、交互式模拟和项目式学习（PBL）的课堂内容，并由 AI 教师和 AI 同学以语音、文字与白板的方式讲解和讨论。

项目由 GitHub 组织 THU-MAIC 维护。该组织创建于 2024 年 3 月，公开邮箱使用清华大学域名 `tsinghua.edu.cn`；官网页脚写明“开源的多智能体交互课堂平台，由清华大学 MAIC 团队打造”，版权标注为“© 2024–2026 OpenMAIC · 清华大学”。README 顶部还推广了刘知远教授的 TAGI 公开课，并附上 JCST 论文《From MOOC to MAIC: Reimagine Online Teaching and Learning through LLM-driven Agents》（DOI：`10.1007/s11390-025-6000-0`）。这些归属信息来自项目自身页面与 README；本次没有查到校方另行发布的公告，因此按“清华大学 MAIC 团队的开源项目”记录，而不将其视为学校官方发布的行政产品。

仓库创建于 2026 年 3 月 11 日，主要语言为 TypeScript，默认分支为 `main`。截至 2026 年 12 月 27 日，最近一次提交为 `18e12c7`，最新 Release 为 12 月 22 日发布的 v1.7.1。官网首页顶栏当时仍显示“v1.7.0 发布”，而 GitHub Release 已经更新到 v1.7.1；本文以仓库 Release 为版本依据。

## 从主题或材料到一堂课

README 描述的生成流程分为两个阶段：先生成结构化大纲，再为每个大纲条目生成一种或多种场景。输入部分统一称为“材料管线”，README 列出的支持范围包括 PDF、Word、PowerPoint、表格、文本、图片、音频和视频；这些来源需要由已配置的解析器提取为可用内容。仓库提供 MinerU、MiniCPM-OCR 等文档解析选项，视频与音频转写则依赖 FunASR 或其他 ASR 服务；未配置相应组件时，部分材料可能只能获得有限内容。

生成结果中的场景包括：

- 幻灯片：AI 教师配合语音讲解、聚光效果和激光笔进行讲授；
- 测验：单选、多选和简答题，支持即时判分与反馈；
- 交互式模拟：以 HTML 呈现的物理模拟、流程图等可操作内容；
- 项目式学习：学生选择角色，与多个 AI 角色按里程碑协作完成项目。

2026 年 12 月 18 日发布的 v1.7.0 重做了项目式学习流程，每个里程碑分为“讨论并决定、审查计划、编写并测试代码、带测验的回顾”四个阶段，并提供可运行的编程项目生成与离线沙箱检查。官网首页和 README 都显示，当前项目仍在快速迭代，版本更新频繁，功能和界面可能随版本变化。

## AI 教师、同学与白板

OpenMAIC 的课堂不只展示静态内容。AI 教师负责讲授、提问和指引，AI 同学会主动发起讨论，也可以开启圆桌辩论、自由问答等模式；用户可以在任何时刻加入发言，或被 AI 点名回应。白板支持 AI 实时绘制图形、公式和流程图，语音讲解由 TTS 服务生成，仓库提供 VoxCPM2 本地语音克隆、MiniMax 等不同语音服务的接入方式。

“深度交互模式”进一步提供五类可操作界面：三维可视化、过程模拟、知识小游戏、思维导图和在线编程。AI 教师可以操作界面，标出重点、设置条件并给出提示。该模式与普通模式共用同一套课堂结构，但生成的内容更偏向可探索的实验和练习，而不是单纯播放幻灯片。

课程还可以在 Agent Workbench 中构建和编辑。该工作台自 v1.0.0 起提供对话式课程构建代理、知识库、课程列表和可恢复的持久会话；README 说明它使用显式且经过校验的工具来规划课程、修改场景和生成媒体，而不是直接改写不透明的数据块。其中部分能力依赖管理员开启 workbench 开关并配置运行时。

## 导出与外部工作流

导出方面，OpenMAIC 当前提供三类主要格式：保留各场景的 `.pptx` 文件、可离线播放整堂课的单个 `.html` 文件，以及用于迁移到另一个部署的课堂 ZIP。v1.7.0 起支持本地 PPTX 导入；MP4 导出则需要额外的 `render-service` 容器（Chromium 与 FFmpeg），通过 Docker Compose 的可选配置启用。官网前端文案还显示，公开站点上的 MP4 导出需要登录并消耗积分；本次没有登录验证额度和计费方式。

OpenMAIC 还提供面向代理工具的技能包。README 称其内置 Skill 可与 OpenClaw、Codex、DeepSeek、WorkBuddy 等代理工作台配合，从飞书、Slack、Telegram 等消息应用或 IDE 中生成课堂。项目也支持 Lemonade 本地模型服务、FunASR 本地语音识别和 VoxCPM2 本地语音合成；这些都属于可选组件，需要单独部署或配置。

## 部署方式与模型依赖

OpenMAIC 使用 Next.js App Router，Node.js 要求 24 或更高版本，包管理器要求 pnpm 10 或更高版本。最小配置需要在 `.env.local` 中提供至少一个模型服务的 API Key，并在 `openmaic.yml` 中声明模型提供方和各用途使用的槽位；README 建议尽量同时配置图像、语音、视频、联网搜索和网页抓取等模态。项目支持 Docker Compose，自 v1.2.0 起以服务端持久化为主，数据存储使用 PostgreSQL；Docker 栈包含应用和 PostgreSQL 两个容器，默认把课程、媒体和运行时会话保存在命名卷中。

项目提供公开在线实例 `open.maic.chat`。首页当时展示 TAGI 学习季横幅：刘知远教授的 12 节公开课，时间为 12 月 1 日至 31 日，并与 OpenBMB 联合呈现。公开站点使用登录与积分机制，保存课程、收藏和部分导出功能会提示登录；本次没有注册账号，也没有生成或验证任何课程。

## 许可、费用与使用边界

仓库根目录采用 MIT 许可证，商业使用在许可证层面被允许；README 还提供了合作联系方式。仓库同时捆绑了不适用根 MIT 许可证的第三方包：`packages/mathml2omml` 使用 LGPL-3.0-or-later，`packages/pptxgenjs` 沿用 MIT 许可。整体再分发时需要分别遵守各目录的许可条款。

费用取决于部署方式与模型选择：自托管需要自行承担模型 API、语音、图像、视频和存储成本；公开实例的具体免费额度、积分消耗和付费条款以其页面为准，本次没有核实。OpenMAIC 不提供模型权重，也不保证生成内容的准确性、版权状态或教学适配性；上传受版权保护的材料、使用 AI 生成的课件和音视频，仍需由使用者确认授权和适用规则。README 记录了多项安全修复与安全公告，但本次没有对代码进行独立审计。

## 获取与参考

- 官网：https://open.maic.chat/
- GitHub 仓库：https://github.com/THU-MAIC/OpenMAIC
- Releases：https://github.com/THU-MAIC/OpenMAIC/releases
- README：https://github.com/THU-MAIC/OpenMAIC/blob/main/README.md
- 文档：https://open.maic.chat/docs/zh-cn/getting-started
- TAGI 学习季：https://open.maic.chat/tagi
- JCST 论文：https://doi.org/10.1007/s11390-025-6000-0
- 许可证：https://github.com/THU-MAIC/OpenMAIC/blob/main/LICENSE

> 来源说明：本文依据 OpenMAIC 仓库 README、Release 说明、组织与仓库 API 数据，以及 `open.maic.chat` 首页和官网公开链接撰写，资料截至 2026 年 12 月 27 日；涉及版本以 v1.7.1 和提交 `18e12c7` 为主要参照。本次没有安装、部署或运行 OpenMAIC，也没有注册或登录公开实例，未实测课程生成、AI 对话、材料解析、导出和计费功能；功能、模型依赖、积分与许可条款可能随版本和站点调整，请以项目最新文档为准。
