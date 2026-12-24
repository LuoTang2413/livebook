---
title: "Versailles：桌面语音助手"
summary: "Versailles 是 Gabriel Grasel 以 Apache-2.0 许可开源的 macOS 语音助手，支持语音或文字指令、屏幕操作与 BYOK。作者称其为 Skydive 的开源版本，但项目并非 OpenAI 官方发布；截至 2026 年 12 月 24 日最新版本为 v0.2.1，仍处于 pre-alpha 阶段。"
date: 2026-12-24T23:59:45+08:00
tags: ["AI", "语音助手", "开源"]
accent: "cobalt"
pinned: false
draft: false
---

> Versailles is an open-source voice assistant that uses your Mac for you. ——Versailles README

Versailles 是一个用 Swift 6 编写的 macOS 桌面语音助手。用户按住 Option+空格说话，或轻点后输入文字；它查看屏幕、点击、输入、滚动，并能完成多步桌面任务。项目由 GitHub 用户 `graseeel`（Gabriel Grasel）维护，以 Apache-2.0 许可证开源，采用 BYOK（自带模型密钥）方式，代码处于早期预览（pre-alpha）阶段。

作者在 2026 年 12 月的发布帖中把它称为“我的 Skydive 开源版本”，并介绍了 BYOK、本地语音处理、约 0.25 秒的简单命令和隐私措施。OpenAI 在 2026 年 12 月 14 日发布了 Skydive 的官方介绍；不过 Versailles 仓库中没有显示 OpenAI 的参与、授权或官方关联，本文将其视为独立项目记录。

## 项目与版本状态

GitHub API 在 2026 年 12 月 24 日返回的数据显示，`graseeel/Versailles` 创建于 2026 年 12 月 19 日，默认分支为 `main`，主要语言为 Swift，许可证为 Apache-2.0；仓库已有 113 个星标、14 个复刻和 81 个未关闭 issue。项目创建不到一周，更新频繁：2026 年 12 月 22 日发布 v0.1.0 和 v0.2.0，12 月 23 日发布 v0.2.1，最新提交为 12 月 23 日的 `1b66a5e`。

最新 Release v0.2.1 提供 `Versailles-0.2.1.dmg`（13,808,947 字节）和对应的 SHA-256 文件。该版本的主要变化包括：应用内自动更新、语音确认（说“confirmar”或“cancelar”）、更好的名称识别，以及 Apple Speech 与 Parakeet 的本地交叉校验。0.2.0 则加入从麦克风信号中去除 Mac 正在播放的音乐、按名称唤醒、可选的口语回复等功能。

README 在开头把项目标为 **Pre-alpha**；发布说明也提醒，这只是早期预览，功能和接口可能变化。项目当前只提供 macOS 应用，Windows 和 Linux 尚无客户端；`versailles-mcp` 也仍只是占位。

## 功能与使用方式

按 README，Versailles 目前提供以下能力：

- **语音或文字输入**：按住 Option+空格说话，轻点则打开文字输入；也可以开启按名称唤醒（“Versailles, open YouTube”），该功能默认关闭。
- **屏幕操作**：打开或关闭应用、点击、输入、滚动，并执行包含多个步骤的请求；可随时说“stop”（或“pare”）、按 Esc 或接管鼠标来中止。
- **音乐与视频控制**：播放、暂停、跳过、跳转、音量和全屏；可在 Mac 播放音乐时把系统声音从麦克风信号中去除，或在你说话时降低媒体音量。
- **浏览器快捷操作**：按名称打开网站、切换标签，以及搜索 YouTube、Google、Wikipedia、GitHub、Amazon 和 Mercado Livre。
- **本机问答**：简单的算术、日期和时间（包括其他城市的时间）由 Mac 本地计算，答案显示在对话小面板中。
- **确认机制**：默认在永久删除、使用密码管理器或安装器前询问；可在设置中增加发送、支付、退出应用等确认项。密码和银行卡字段默认始终阻止。删除、安装器、终端和系统设置需要按住快捷键或点击确认；支付、分享等还需要名称确认。
- **简单命令本地执行**：这类命令不需要调用决策模型；其他任务需要配置决策模型。

应用跟随 macOS 系统语言选择葡萄牙语或英语，命令在两种语言下均可使用。README 的语气非常明确：它是一个早期产品，功能仍在快速变化。

## 模型与 BYOK

Versailles 采用 BYOK：用户在设置中选择模型提供商，填入自己的 API key 或使用已有订阅；密钥保存在 macOS Keychain。README 将模型分为四类：

| 用途 | README 列出的选项 |
| --- | --- |
| 决策（下一步做什么） | TypeSafe Jev、Google Gemini Decisions、OpenCode、QuebraGalho，或 none（仅本地命令） |
| 文本（多步请求、写作、回答） | OpenAI、Anthropic、Google Gemini、OpenRouter、Ollama、LM Studio、OpenCode、QuebraGalho、任意 OpenAI/Anthropic 兼容端点、ChatGPT 计划、通过已安装的 Claude Code 使用 Claude 订阅（需先阅读风险提示） |
| 语音转文字 | Apple Speech（本机，macOS 26+）、Parakeet Ultra（本机，Apple Silicon，25 种语言）、OpenAI（云端） |
| 语音回复 | 默认关闭；可选 macOS 语音或 OpenAI |

作者在发布帖中称自己使用的是 **Claude Haiku 5.5** 和 **Jev 1.16**。这是作者的个人配置，并不是程序的固定默认值：README 分别把 Anthropic 列为文本提供商、把 TypeSafe Jev 列为决策提供商，具体模型和版本由用户选择。Jev 是 TypeSafe 的“System One”决策模型；其官方文档将 `jev-1.16.0` 标为 LTSafe 版本，并给出 2026 年底前的优惠政策（输入每百万 token 0.021 美元，2027 年起为 0.042 美元，输出免费）。README 另外说明，TypeSafe Jev 决策更快，但较长的请求还需要配合一个文本模型。

BYOK 也意味着成本取决于所选服务：应用本身采用 Apache-2.0 开源许可，不要求订阅；但如果使用收费的 API 模型，费用由用户自行承担。若选用本地 Ollama、LM Studio 等，则可避免这部分 API 费用，具体取决于机器性能。

## 时延：0.25 秒指的是哪一段

作者帖中写的是“简单命令约 0.25 秒”。仓库文档里并没有一条完全以“简单命令 0.25 秒”命名的测量；最接近的是 `docs/pesquisa/latencia-ciclo.md` 记录的端到端延迟基准：

- 本地 FastPath 路径：p50 约 0.41 毫秒，p95 约 0.46 毫秒；
- 使用 Jev 批次做决策的路径：p50 约 245.7 毫秒，p95 约 272.4 毫秒。

不过，这项测试把语音转写、屏幕观察、安全确认和操作执行替换成了模拟实现（语音使用脚本化转写，屏幕使用静态快照，执行器每个步骤 5 毫秒），因此它衡量的是路由与决策流程的延迟，不是包含真实语音识别、屏幕采集和真实点击的完整使用体验。

v0.2.1 的英文发布说明也写道：简单命令在“不到一秒”内启动，而需要模型的请求每步约需 1 至 3 秒，在免费额度下可能更久。由此看，0.25 秒更接近决策路径在基准环境中的 p50，不能直接当作日常多步任务的端到端速度，也不是 README 所说的本地简单命令。

相关文档还给出其他测量：Jev 单次调用约有 175 至 180 毫秒的固定延迟；一回合把多个问题合并成一次调用可以显著减少总耗时。不过这些都来自开发者的基准测试，本文没有独立复现。

## 隐私与敏感信息处理

README 的隐私说明给出了比较清晰的边界：

- **不发送遥测**。应用默认不发送使用数据或错误报告，本地错误日志默认关闭；用户点击发送问题报告时才会对外发送。
- **语音默认在本机转写**。使用 Apple Speech 或 Parakeet Ultra；若用户选择 OpenAI 云端转写，则音频会发给该服务。
- **模型能看到完成任务所需的数据**。决策和文本模型可能收到用户的请求、屏幕文字和截图。这意味着“语音处理本地”不等于整个任务的数据都不离开电脑：云端模型仍会看到屏幕内容。
- **按名称监听默认关闭**。开启后麦克风会保持开启，音频在本机检测，直到用户呼叫。
- **系统声音只在本机使用**。当麦克风开启且 Mac 在播放声音时，应用会把系统声音也采集下来，用于从麦克风信号中去除音乐；这些声音只保存在内存，不写入文件，也不发送。
- **更新检查**。应用每天向 GitHub 请求一次版本信息，并自动验证签名后才安装；可在设置中关闭。GitHub 会看到 IP 地址；浏览器历史只在本机读取，且可关闭。

关于“敏感信息会被移除”，代码中的 `PrivacyRedactor` 确实在请求和屏幕文本离开本机前进行脱敏，也用于生成截图上的 OCR 遮罩。默认配置启用的类别包括：银行卡、 安全字段值、API key、私钥、Bearer token、Basic Auth、带凭据的 URL、JWT、会话 Cookie、一次性验证码（OTP）、政府证件号码，以及用户自定义的敏感词；其中多数类别被锁定，不能随意关闭。邮箱、电话、邮政地址、人名和金额只在严格模式或显式启用时处理。

需要注意的是，项目文档自己说明了这种脱敏的边界：未被归类为安全字段的任意秘密仍可能因格式识别不到而通过；安全字段中的值不会序列化，但如果秘密放在普通文本字段里，脱敏依赖格式规则。因此，“移除敏感信息”是一项默认启用的降低风险措施，而不是对所有可能秘密的完整保证。

## 平台、安装与限制

通过 GitHub Release 安装的流程是：下载 `Versailles-<version>.dmg` 和对应的 `.sha256` 文件，用 `shasum -a 256 -c` 校验，打开 DMG 后把应用拖入“应用程序”，再按引导完成设置。运行需要 Apple Silicon Mac 和 macOS 14 或更高版本；当前没有 Windows 或 Linux 客户端。

从源码构建需要 macOS 14 或更高版本、Xcode 27 和 Swift 6.4 或更新版本；README 提到 Swift 6.3 会在特定文件处崩溃。应用需要以下权限：

- **辅助功能（Accessibility）**：读取屏幕并执行操作，必需；
- **输入监控（Input Monitoring）**：检测用户何时接管鼠标或键盘，必需；
- **屏幕与系统音频录制**：查看屏幕图片、获取 Mac 播放的声音，可选；
- **麦克风、语音识别**：仅在使用语音时必需。

已知限制包括：在音乐播放时偶尔仍需要重新呼叫名称；电视、另一台设备或附近的人声可能造成干扰；部分网站、歌名和游戏名称可能被听错；音乐去除仅针对 Mac 自身播放的声音。README 建议名称用英语发音“ver-SIGH”时识别效果更好。项目目前文档主要为葡萄牙语，README 为英文。

## 获取与参考

- GitHub 仓库：https://github.com/graseeel/Versailles
- 最新 Release（v0.2.1）：https://github.com/graseeel/Versailles/releases/tag/v0.2.1
- README：https://github.com/graseeel/Versailles/blob/main/README.md
- 设计说明：https://github.com/graseeel/Versailles/blob/main/docs/PLANO.md
- 时延测试：https://github.com/graseeel/Versailles/blob/main/docs/pesquisa/latencia-ciclo.md
- 安全威胁模型：https://github.com/graseeel/Versailles/blob/main/docs/seguranca/modelo-de-ameacas.md
- 隐私脱敏器：https://github.com/graseeel/Versailles/blob/main/Sources/VersaillesCore/Safety/PrivacyRedactor.swift
- 作者发布帖：https://x.com/grrL_/status/2135482856918913175
- TypeSafe Jev 1.16 说明：https://typesafe.ai/blog/jev-1-16
- OpenAI 的 Skydive 介绍：https://openai.com/index/meet-skydive/

来源说明：本文依据 `graseeel/Versailles` 仓库在 2026 年 12 月 24 日可访问的 README、LICENSE、NOTICE、Release 说明、提交历史和 GitHub API 数据，以及仓库中的延迟、安全与隐私文档、作者在 X 的发布帖、TypeSafe 的 Jev 1.16 说明和 OpenAI 的 Skydive 页面撰写，资料截至 2026-12-24。应用版本以 v0.2.1 为参照；作者帖子中的“约 0.25 秒”与仓库文档的测量口径已在文中分别说明。本文没有下载、安装或运行该软件，也没有独立复现延迟、测试脱敏效果或审计代码；功能和隐私规则可能随版本变化，以项目最新发布为准。
