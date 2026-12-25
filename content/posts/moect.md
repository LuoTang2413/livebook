---
title: "Moect：微信聊天记录导出工具"
summary: "Moect 是 GPL-3.0 开源、面向 Windows 微信 4.x 的聊天记录导出与本地归档工具，支持会话、朋友圈、收藏和表情包，以及 HTML、JSON、CSV、Excel、SQLite 等格式。Mac 与 Linux 预览版只能读取本地备份，不能直接连接微信；项目与微信官方无关联。"
date: 2026-12-25T23:55:00+08:00
tags: ["工具", "微信", "归档", "开源"]
accent: "cobalt"
pinned: false
draft: false
---

> 「Moect 是一个在电脑上读取、整理与导出微信聊天记录的桌面工具。」
>
> —— Moect README

Moect 是 GitHub 用户 mofan6 维护的微信聊天记录归档项目，仓库位于 [mofan6/Moect](https://github.com/mofan6/Moect)，官方站点为 [mofan6.github.io/moect](https://mofan6.github.io/moect/)。截至 2026 年 12 月 25 日，仓库显示 2,720 个星标、628 个复刻、4 个未关闭 issue，主要语言为 Python，采用 GPL-3.0 许可证。最新正式版本 v2.1.0 发布于 2026 年 12 月 23 日，提供 Windows、macOS 与 Linux 的安装包或便携版。

## 项目定位与版本状态

仓库创建于 2026 年 10 月 31 日，默认分支为 `main`，最近一次提交为 `e4b39f2`（2026 年 12 月 25 日）。Windows 版是当前主要平台：它可以连接本机已登录的微信 4.x，读取聊天快照并创建导出任务。macOS 与 Linux 版则位于独立分支，文档明确将其定义为「预览版」，只能打开已有的本地备份，不能直接连接运行中的微信。

项目采用 Python 3.11、pywebview / WebView2 与 React / TypeScript 构建。官方站点提供 Windows 安装版、Windows 便携版、macOS 两种芯片版本、Linux 的 `.deb` 与 tar.gz 包，以及可选的语音转文字插件。Mac 预览版要求 macOS 14 或更高版本；作者在发布说明中说明，自己手头没有 Mac，两个版本都只在 GitHub Actions 的 Mac 环境中用演示数据测试过，应用使用临时签名，尚未经过 Apple 公证。

## 可保存的内容与导出格式

README 将 Moect 的功能分为会话、朋友圈、表情包、收藏与离线阅读几部分：

- **会话归档**：导出好友或群聊；支持按发送者或正文搜索、按北京时间选择起止时间，并保留引用回复、可展开的合并转发和独立转发记录页。
- **朋友圈**：保存「我的朋友圈」、公共朋友圈或指定账号的内容，支持时间筛选、九宫格、视频以及本地已有的点赞与评论数据。
- **表情包与收藏**：按收藏、自定义表情或已安装专辑批量导出，保留动画与离线索引；微信收藏可按类型、日期或关键词筛选，当前文档标注为测试功能。
- **离线阅读与结构化导出**：HTML 归档可直接离线阅读、搜索与按时间筛选；同时提供 JSON、JSONL、TXT、CSV、Markdown、Excel 与 SQLite 格式。官方说法的「八种格式」即包括这些类型。
- **可选增强**：2.1.0 新增了插件页、在线安装与本地导入；可选语音转文字插件使用 SenseVoice Small，在 CPU 本机运行，转写结果可随会话与收藏导出；个人与双人年报为内置功能，可导出 HTML 或 PNG 海报。
- **本地 MCP**：通过标准输入输出让 Agent 分页读取本地快照、搜索和统计消息。文档说明这是只读接口，可按会话限制可访问范围；若客户端配置了在线模型，模型可能收到聊天文本，需由使用者自行评估敏感程度。

媒体能否导出取决于本地缓存、可用凭据与原始文件。README 说明：未取得的附件会显示具体状态；链接、小程序与转账卡片保留可用信息，但不保证还原远端已失效的内容。朋友圈部分只使用本机已缓存的内容：用户需要先在微信里手动浏览目标动态，再回到 Moect 刷新资源快照；软件不会代替用户操作微信，也不会自动翻阅朋友圈。

## 平台差异与运行边界

Windows 版面向 Windows 10 1809 以上版本或 Windows 11，架构为 x64，依赖 Microsoft Edge WebView2 Runtime；安装器在缺少 WebView2 时会联网安装运行环境。它支持导出 ZIP 压缩归档，并可选用 AES-256 加密。

Mac 预览版和 Linux 预览版的限制更明确：

- **Mac**：支持 Apple Silicon 与 Intel，要求 macOS 14+；只能打开本地备份，包括已解密的电脑微信 4.x 数据库，或带 `Manifest.db` 的未加密 iPhone 访达备份。不能直接连接现在运行的微信，也不支持加密的 iPhone 备份、加密数据库或微信「迁移与备份」专用包。
- **Linux**：适用于 x86_64 桌面系统，只读取已解密的电脑微信 4.x 备份目录；不直接连接微信，也不支持加密的原始数据库或手机迁移包。
- **MCP**：本地 MCP 服务默认可以查询当前快照的全部会话，包括在界面中隐藏的会话；只开放部分会话时，需要在启动参数里逐个指定会话 ID。文档提醒，在线模型客户端可能把文本发给其模型服务，应按聊天内容的敏感程度选择客户端与会话范围。

这些边界意味着，「支持 Windows、Mac 和 Linux」并不等于三个平台具备相同功能：Windows 端能直接连接微信并读取快照，Mac 和 Linux 端更接近已解密备份的离线浏览器与导出器。

## 隐私、联网与插件

README 表示，聊天数据库与消息解析在本机完成，项目没有接收聊天记录的服务器；默认导出目录为 `文档\Moect\exports`，可在设置中修改。不过，软件仍有正常联网场景：安装 WebView2、检查公告、获取部分头像或联网补充的资源、检查更新、下载插件，以及访问媒体与头像来源时都可能产生网络请求。官方也没有提供单独命名的隐私政策文件，隐私与数据访问说明分散在 README 和各平台、插件、MCP 文档中。

插件部分需要单独注意。可选插件由用户主动在线安装或本地导入，官方目录通过 Cloudflare 发布的签名清单检查更新；每次启动只检查一轮，不会自动安装。语音转文字插件说明转写在本机完成、不上传录音；但仓库没有给出完整的第三方安全审计或插件沙箱说明。使用者若安装功能插件、启用 MCP 或把聊天内容交给在线模型，仍应自行判断数据暴露范围，并保管好本地读取凭据、密钥、快照与缓存目录。

## 独立性、许可与使用限制

项目按 GPL-3.0 发布，仓库附有原始著作权声明与第三方许可证目录。README 明确写出：Moect 是独立社区项目，与微信、腾讯及相关开源项目不存在官方隶属关系。README 开头还说明，为防止腾讯潜在的 DMCA 投诉导致项目失联，作者列出了备用 QQ 群与 Telegram 群。这一表述属于项目方自述，不代表已经发生投诉或法律争议。

由于工具涉及读取和归档本机聊天数据库，使用者应确认自己对所处理的数据拥有权限，并遵守所在地法律与软件服务条款。本文只记录仓库和官方文档在 2026 年 12 月 25 日可见的信息；没有在 Windows 微信环境中连接、导出或测试任何功能，也没有验证 Mac / Linux 预览版对真实备份的兼容性。数据库结构、微信版本支持、导出格式、插件与更新机制均可能随项目更新而变化。

## 获取与参考

- 项目仓库：<https://github.com/mofan6/Moect>
- 官方站点：<https://mofan6.github.io/moect/>
- 最新版本：<https://github.com/mofan6/Moect/releases/tag/v2.1.0>
- README：<https://github.com/mofan6/Moect/blob/main/README.md>
- Windows 使用指南：<https://github.com/mofan6/Moect/blob/main/docs/usage.md>
- Mac 预览版指南：<https://github.com/mofan6/Moect/blob/main/docs/macos.md>
- Linux 指南：<https://github.com/mofan6/Moect/blob/main/docs/linux.md>
- 插件说明：<https://github.com/mofan6/Moect/blob/main/docs/plugins.md>
- MCP 接口：<https://github.com/mofan6/Moect/blob/main/docs/mcp.md>
- 许可证：<https://github.com/mofan6/Moect/blob/main/LICENSE>

来源说明：本文依据 Moect 仓库在 2026 年 12 月 25 日可访问的 README、v2.1.0 Release 说明与资产列表、GitHub API 数据，以及官网和 Windows / Mac / Linux / 插件 / MCP 文档撰写；资料截至 2026-12-25。涉及版本以 v2.1.0 为主要参照，仓库最新提交为 `e4b39f2`。本次没有安装或运行 Moect，没有连接微信或打开真实备份，未验证任何导出、转写、年报或 MCP 功能；功能、平台限制与许可信息以项目方最新文档为准。
