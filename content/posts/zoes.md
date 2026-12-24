---
title: "Zoes：多 Agent 并行工作台"
summary: "Zoes 是用 Rust 编写的原生编码智能体工作台，把 Claude Code、Codex、Cursor 等工具放进同一界面：每个会话使用独立 Git worktree，支持看板、任务委派、统一审批，以及画布上的 iOS 与 Android 模拟器。项目采用 Sustainable Use License 1.0，个人与内部业务使用免费，商业分发需另行授权。"
date: 2026-12-24T23:59:00+08:00
tags: ["AI", "Agent", "开发工具"]
accent: "ember"
pinned: false
draft: false
---

> Your agents. One workspace. ——Zoes 官网首页标语

Zoes 是一个用 Rust 编写的原生桌面应用，把 Claude Code、Codex、Cursor CLI、OpenCode 等多个编码智能体集中在同一工作区。项目仓库创建于 2026 年 9 月 30 日，截至 2026 年 12 月 24 日仍处于 0.1.x 版本阶段；GitHub API 显示仓库有 212 个星标、18 个复刻、8 个未关闭 issue，最新发行版为 v0.1.105。

## 项目与版本状态

Zoes 的代码仓库位于 `usezoes/zoes`，主要语言为 Rust，使用 GPUI 构建界面，默认分支为 `main`。2026 年 12 月 24 日的仓库数据还显示，最近一次推送为当日的 commit `6603003`；最新发行版 v0.1.105 于 2026 年 12 月 24 日发布，GitHub 页面列出 18 个 Release 资产。较早的 v0.1.89 至 v0.1.104 分布在 12 月 9 日至 12 月 23 日之间，更新频率较高。

官方 README 将项目描述为“运行编码智能体的并行工作区”，当前列出 14 个受支持智能体：Claude Code、Codex、Cursor CLI、Grok Build、OpenCode、Pi、omp、fx、Hermes Agent、Antigravity、GitHub Copilot CLI、Kimi Code CLI、Cline 与 Mistral Vibe。Zoes 本身不替代这些工具，而是调用本机已安装并登录的 CLI，并在其上层提供会话、文件隔离、审批与协作机制。

仓库描述使用了 “open-source” 字样，但实际项目以 Sustainable Use License 1.0 发布。该许可属于 source-available（源码可得）而非 OSI 定义的开源许可；较早的 MIT 版本仍保留 MIT 授权。相关限制见下文“平台、安装与许可”。

## 工作区与并行机制

Zoes 的主要工作方式，是把不同任务拆到独立会话中，并尽量降低多个智能体同时修改同一仓库时的冲突。

- **独立 Git worktree**：每个会话可以从分支或 Pull Request 创建自己的 Git worktree，每个智能体获得独立的文件副本，原有工作区不被直接改写；界面可在聊天旁查看 diff。
- **Board 看板**：把任务作为 ticket 放入看板，为每个 ticket 指定智能体和并发数量，卡片随智能体开始、等待回复或结束而移动。官方帮助文档称默认同时运行 4 个，可在 1 至 12 之间调整。
- **任务委派**：Claude Code 与 Codex 聊天可以通过 Zoes 的 MCP 工具把子任务交给其他会话，每个 worker 可以使用不同的智能体、worktree 或机器。文档给出的默认限制为委派深度 3 层（可调 1 至 5）、单会话 6 个并行子会话（1 至 20）、单机 12 个由智能体启动的并行会话（1 至 50）；这些限制在 `pocketd` 中配置，桌面应用暂无对应控件。
- **统一审批与检查点**：等待命令执行的会话可以集中显示在一个 inbox 中，用户逐条允许、拒绝或先查看对话；单个回合的改动可以回溯，并可选择是否同时还原文件。审查阶段可以暂存、提交、推送并创建 Pull Request，也可把失败的检查结果或评审意见发回给智能体。
- **后台与自动化**：关闭窗口后会话仍在后台运行；可以定时发送 prompt，或用 `zoes` CLI 从脚本启动会话、读取回复和管理 ticket。

委派功能有明确适用范围：终端会话不具备 MCP 工具；Pi 和 omp 的聊天不能委派。其他智能体的聊天只有在支持 HTTP 上的 MCP 服务器时才能委派。子会话以父会话的访问权限运行；需要用户确认的权限请求仍会回到用户，而不是由父智能体代为批准。

## 画布上的模拟器

官方文档中与设备相关的功能命名为 **Simulator（模拟器）**，界面是一张设备画布。截至 2026 年 12 月 24 日，Zoes 官网的文档导航没有名为 “Device Center” 的独立页面；本文所述的“设备中心”能力对应这一 Simulator 功能。

根据 `/docs/simulator` 与 v0.1.102 的发行说明：

- 在桌面应用的工具面板点击手机图标即可打开 Simulator；画布会列出本机或已连接机器上的设备。iOS 模拟器要求目标机器为安装了 Xcode 和对应 simulator runtime 的 Mac；Android 支持模拟器或已连接设备，相关能力也覆盖 Linux 和 Windows。
- 可以把 `.apk` 或为 iOS 模拟器构建的 `.app` 拖入画布，或通过 Apps › Install 安装；界面提供 Logs（可选择 App in front 或 Whole device）和 Send to chat，便于把日志发送给智能体。
- 可以选择 Pin a note 冻结当前画面，并在画面上标注需要修改的控件，再把说明发送到聊天；Tests 面板允许录制并保存一段操作，然后让智能体在其他拥有该应用的设备上运行。
- 智能体需要先通过 `tool_search` 找到模拟器工具，再用 `device_list` 选择设备、用 `device_ui` 读取屏幕文本；点击、输入等操作会返回屏幕变化。同一台设备在同一时间只允许一个智能体使用，用户可以随时接管；智能体可以调用 `device_release` 释放设备，会话关闭或空闲 10 分钟后也会自动释放。

这些描述来自官方文档与 Release 说明，本文没有安装客户端实际驱动模拟器。

## 连接其他机器与移动端

除了本机会话，Zoes 可以连接其他电脑。根据 `/docs/hosts`，在 Settings › Machines 中选择 Add machine，可以添加 macOS、Linux 或 Windows（arm64 或 amd64）主机；需要 GitHub HTTPS、`curl` 或 `wget`、`sha256sum` 或 `shasum`、`tar` 并安装后台服务 `pocketd`。安装程序会校验下载文件的 SHA-256，并把 `pocketd` 注册为 LaunchAgent、systemd 用户服务或 Windows 计划任务。文档称该流程不修改 `~/.ssh`，密码只用于添加密钥，不会保存。用户可以设置远端智能体的权限档位，以及该主机是否允许启动智能体或运行任务。

iPhone 和 iPad 客户端目前以 TestFlight 公测形式提供。手机通过 Tailscale 网络与本机 Mac 配对，`pocketd` 用二维码或配对码完成绑定；配对码 5 分钟后过期，连续 5 次输入错误会锁定 1 分钟。手机端可以接收需要处理的推送、查看 diff、批准命令或回复会话。推动通知经发布者的 `push.zoes.app` 中继发送给 Apple，文档称可以在配置中指向自建中继。

Zoes Cloud 是可选账号服务，使用 Apple、Google 或 GitHub 登录，不使用密码；不登录也可以使用本地智能体，登录账号的主要作用是让桌面端、`pocketd` 与 iPhone 通过同一个账号找到彼此的机器。官方条款写明，当前阶段一个账号最多可以把两台机器接入 Zoes 自营中继，其他机器通过用户自己的网络连接。

## 平台、安装与许可

官方安装说明给出的平台要求如下：

- **macOS 13+**：支持 Apple silicon 与 Intel，安装包经过签名和公证，可通过 Homebrew 安装；应用更新使用 Sparkle。
- **Linux x86-64**：需要 glibc 2.35+，使用 `install.sh` 安装；官方明确标注 Linux 构建未签名。
- **Windows x64**：通过安装器安装，安装到当前用户，不需要管理员权限；官方同样标注该构建未签名。
- **iPhone**：通过 TestFlight 公测安装，需要一台与 iPhone 处于同一 Tailscale tailnet 的 Mac。

使用前，用户还需要在本机安装并登录相应智能体的 CLI；Zoes 在 README 中直接列出了这些前置条件，而不是在应用内分发全部 CLI。

许可方面，README 与官网均指向 Sustainable Use License 1.0：

- 代码属于 source-available，个人、非商业或内部业务用途可以免费使用和修改；
- 对外分发 Zoes 或修改版本只能免费、非商业进行，并需附上许可、明确标注修改；
- 商业分发或付费托管需要联系维护者取得单独许可；
- 较早的 MIT 版本仍按 MIT 授权；Zoes 的名称与图标是商标；
- GitHub 许可证 API 因无法识别该自定义许可而返回 `NOASSERTION`，这并不等于没有许可证。

官方条款与隐私政策分别标注最后更新日期为 2026 年 12 月 23 日与 2026 年 12 月 4 日。条款指出，用户需要对自己连接的机器及智能体的行为负责；编码智能体可以读取和修改文件、运行命令、推送代码，使用者应审查其操作并保留备份。

## 隐私与数据流

Zoes 的隐私信息主要由三部分组成：本机数据、可选的 Zoes Cloud 账号，以及推送中继。

- **本机运行**：桌面应用与 `pocketd` 在用户自己的机器上运行，项目、设置和会话保存在本机；不登录账号也可以使用本地智能体。
- **Zoes Cloud**：登录后可保存登录身份标识、邮箱或用户名、设备与机器列表、设备在线时间、机器网络地址与公钥、用于限制错误登录次数的 IP 哈希等。隐私政策称云端不保存代码、项目、文件、prompt 或会话；服务运行在 Cloudflare Workers 上，数据库为 AWS 新加坡区域的 Neon Postgres。
- **推送与中继**：iPhone 推送和 Live Activities 经 `push.zoes.app` 中继转发，推送依靠 Apple Push Notification service；文档提到可以为手机配置自建中继。
- **遥测**：仓库的 `docs/TELEMETRY.md` 称崩溃报告与使用统计默认关闭，需要用户主动开启；开启后崩溃报告发送到 Sentry，使用统计发送到 PostHog EU，事件包含 `app_opened` 与 `session_started` 等，不上传键入内容、代码、文件路径或终端内容。本次仅阅读了文档，未抓取应用网络请求验证。

## 使用边界与核对说明

Zoes 把多个具备文件写入和命令执行能力的智能体聚合到同一界面，确实提高了并行处理能力，也扩大了误操作的影响范围。其审批、检查点、worktree 隔离和统一 inbox 都是围绕这一点设计的，但官方条款仍明确要求用户对连接的机器和智能体行为负责。

本次核对没有安装或运行 Zoes，没有启动任何智能体，也没有实测 worktree、委派、审批、SSH 主机、iPhone 配对或模拟器控制；相关功能描述均来自官方 README、官网帮助文档、发行说明与公开仓库数据。页面上的星标、复刻、issue 数量与最新版本会变化，Zoes Cloud 与中继额度也可能调整。

需要特别区分的是，项目对代码的许可并非 OSI 开源许可；如果计划在商业产品中分发或对外提供托管服务，应自行向维护者确认授权范围。本文仅记录项目在 2026 年 12 月 24 日的公开状态，不构成部署、安全或法律建议。

## 获取与参考

- 代码仓库：https://github.com/usezoes/zoes
- 官网：https://zoes.dev/
- 安装说明：https://zoes.dev/docs/install
- 支持智能体：https://zoes.dev/docs/agents
- Simulator 文档：https://zoes.dev/docs/simulator
- Board 文档：https://zoes.dev/docs/board
- 委派文档：https://zoes.dev/docs/delegation
- 远程主机：https://zoes.dev/docs/hosts
- iPhone 说明：https://zoes.dev/docs/iphone
- 账号说明：https://zoes.dev/docs/accounts
- 许可证：https://github.com/usezoes/zoes/blob/main/LICENSE
- 隐私政策：https://zoes.dev/privacy
- 使用条款：https://zoes.dev/terms
- 最新发行版：https://github.com/usezoes/zoes/releases/latest

来源说明：本文依据 `usezoes/zoes` 仓库的 README、LICENSE、NOTICE、TRADEMARKS、TELEMETRY.md、Release 与 GitHub API 数据，以及 Zoes 官网 zoes.dev 的首页、文档（install、agents、simulator、board、delegation、hosts、iphone、accounts）、隐私政策和使用条款撰写，资料截至 2026-12-24。涉及版本以 v0.1.105 为主要参照，软件功能与平台范围可能随版本变化；本次未安装客户端、未进行功能实测，也未独立审计其代码或隐私声明。具体授权与使用规则以项目方最新文件为准。
