---
title: "LightC：Windows C 盘清理工具"
summary: "LightC 是一个面向 Windows 10 及以上系统的 C 盘清理与磁盘分析工具，官网称其包含 13 个模块，覆盖垃圾清理、社交软件与 AI 工具缓存、卸载残留、旧驱动、注册表、系统瘦身、磁盘变化与 AI 模型空间分析。软件可免费使用，但仓库采用限制商业使用与再分发的 LightC Source Available License v1.0，属于源码可用许可，并非 OSI 定义的开源许可证。本文记录其功能、发布版本、许可边界与安全说明，资料截至 2026 年 12 月 25 日。"
date: 2026-12-25T22:45:00+08:00
tags: ["工具", "Windows", "系统清理"]
accent: "ember"
pinned: false
draft: false
---

LightC 是独立开发者 Evan Lau 维护的 Windows 清理工具，官方站点为 `lightc.app`，仓库位于 `github.com/Chunyu33/light-c`。项目在 2026 年 1 月创建，截至 2026 年 12 月 25 日获得 5,395 个星标和 234 个复刻，最新版本为 v2.20.2。它把 C 盘清理拆成垃圾清理、大文件、社交软件、AI 工具、卸载残留、系统瘦身、旧驱动、注册表、右键菜单、外壳图标、大目录、磁盘变化和 AI 模型空间等模块。官网将其称为“开源、免费、无广告”，其中“免费”与源码可见基本属实，但许可条款并不等同于通常所说的开源。

## 项目与版本状态

GitHub API 在 2026 年 12 月 25 日返回的数据显示，`Chunyu33/light-c` 创建于 2026 年 1 月 26 日，默认分支为 `main`，主要语言为 Rust，贡献者 API 仅列出 Chunyu33 一人，累计 613 次提交。最近一次推送发生在 2026 年 12 月 25 日 02:56 UTC，最新提交为 `6156f0c`，更新说明为 `feat: enhance leftover cache scanning and release v2.20.2`。仓库没有标注 GitHub topics；许可证字段为 `NOASSERTION`，具体条款写在仓库自带的 `LICENSE` 中。

最新 Release 为 v2.20.2，发布于 2026 年 12 月 25 日 03:04 UTC，共提供 10 个资产。与 Windows 用户直接相关的三个下载为：

- 标准安装版 `LightC_2.20.2_x64-setup.exe`：6,177,419 字节；
- 绿色便携版 `LightC_portable_x64_v2.20.2.zip`：8,320,575 字节；
- 内置 WebView2 的离线完整版 `LightC_webview2_offline_x64_v2.20.2.exe`：305,267,514 字节。

此外还有 `latest.json`、`download.json`、SHA-256 与签名文件。官网列出的三类版本分别为约 5.7 MB、7.5 MB 和 211 MB；这些是页面四舍五入后的标示，与 Release 资产的实际字节数并不完全一致。v2.20.2 的更新内容包括：Windows Update 期间不再勾选更新缓存、支持分析任意文件夹、改进残留与缓存识别、AI 助手面板可调整大小并渲染表格与嵌套列表，以及为部分清理项增加二次确认。

项目技术栈为 Tauri 2、React 19、TypeScript 与 Rust；`package.json` 版本为 2.20.2，许可证字段为 `SEE LICENSE IN LICENSE`。README 标明的运行要求为 Windows 10 及以上，开发环境需要 Node.js 20.19+、npm、Rust 与 Tauri 2。仓库还提供英文和简体中文 README、中文更新日志与详细的贡献说明。

## 清理、系统与分析模块

官网和 README 将 13 个模块分成三组。清理类包括垃圾清理、大文件清理、社交软件专清、AI 工具清理和卸载残留；系统类包括系统瘦身、旧驱动清理、注册表冗余、右键菜单清理和外壳图标管理；分析类包括大目录分析、磁盘变化分析和 AI 模型空间。

其中与 C 盘空间增长最相关的是三类能力：垃圾清理按类别扫描并标注建议等级；社交软件专清覆盖微信、QQ、企业微信、钉钉、飞书、Telegram、WhatsApp、LINE 等客户端缓存；磁盘变化分析用于追踪空间被哪些文件占用。其余模块分别处理大文件、卸载残留、旧驱动、注册表、右键菜单、系统组件，以及本地 AI 模型占用。AI 工具清理支持 Claude Code、Codex、Cursor、Trae、Windsurf、豆包等开发或对话工具的缓存目录。

官网说明，垃圾清理共有 18 类项目，并按安全等级分为 5 类“放心清”、10 类“可清”和 3 类“看清再清”；拿不准的项目默认不会替用户勾选。聊天记录在软件内被永久锁定，无法勾选，微信和 QQ 的聊天内容不会被清理。卸载残留默认不勾选，系统文件与正在使用的软件目录会被锁定；执行清理前需要用户自行确认。设置中还提供 AI 助手：用户自带 API Key（BYOK），密钥只保存在本机，助手基于当前模块数据回答“这是什么、能不能删、删除后会怎样”，并可生成带确认步骤的清理建议。

日常清理只需普通权限，只有系统瘦身、大文件扫描和大目录分析等涉及系统设置的功能需要管理员权限运行。README 还说明，系统文件的清理范围有所限制：System32 只处理 DirectX 着色器缓存，Windows Defender 的清理对象限定在 `LocalCopy` 与 `Support` 等位置。

## 免费使用，但不是 OSI 开源许可

官网首页将 LightC 描述为“开源、免费、无广告”，页脚与许可页面给出的许可证名称是 LightC Source Available License v1.0（Copyright 2026 Evan Lau）。这份许可允许用户查看、学习、审计源码，并为个人、教育、安全研究等非商业目的修改与复刻；但其限制包括：不得将软件或修改版本用于商业用途，不得再分发安装包或修改版本，不得把软件与商业产品捆绑，不得移除作者署名或冒充官方渠道。官网也说明软件本身免费且没有广告，作者通过爱发电接受订阅或一次性赞助。

因此，更准确的表述是“源码可获取、使用免费，但不是 OSI 定义的开源许可证”。理由在于它并未授予任何人出于任何目的使用、修改和再分发的权利，而是加入了商业用途与分发范围限制。GitHub 的许可证识别字段为 `NOASSERTION`，不是 MIT、Apache-2.0 或 GPL 等标准许可证。仓库内的源代码与文档受该许可约束；网站上的截图、名称与图标亦不应假定可自由再分发。

对普通用户而言，这一差别主要影响商业部署、内部批量分发和二次打包；对希望基于源码发布衍生版本的开发者，需要先确认许可条款或联系作者获得授权。本站不对具体使用场景作法律判断，涉及商业使用的读者应以 LICENSE 原文与作者答复为准。

## 签名、权限与核对边界

LightC 目前没有购买 Windows 代码签名证书。官网 FAQ 明示，这可能导致 Windows SmartScreen 或其他安全软件发出警告；缺少签名并不等同于文件一定带有病毒，但在运行前应确认文件来自官网、GitHub Releases 或官方提供的网盘。官网的“安全中心”页面列出了三个未经授权的第三方站点，并建议用户不要使用第三方修改版；软件设置中提供“安全与校验”入口，可用来核对文件完整性。本次查询时，官方 Release 同时提供了校验和签名文件。

从平台范围看，LightC 仅面向 Windows 10 及以上系统，不支持下方的 Windows 版本、macOS 与 Linux。绿色便携版需要系统已安装 WebView2；若系统缺少 WebView2，应使用内置运行时的离线完整版。软件更新频繁，许可条款、清理范围与下载地址均可能调整，使用前应查看最新 README 与发布说明。AI 助手的密钥、数据流向和第三方模型提供方条款由用户自行配置，软件说明称密钥只保存在本机，但这一说法未经独立审计。

本次核对依据 GitHub 仓库 README、中文 README、LICENSE、Release 说明与 GitHub API，以及 `lightc.app` 的中文首页与安全中心页面。没有在 Windows 环境下载或运行安装包，也没有实际执行垃圾清理、社交软件缓存清理、磁盘分析或 AI 助手功能；文中的安全等级、成员覆盖、锁定机制与文件大小均来自项目方公开说明，具体行为应以实际版本为准。

## 获取与参考

- 仓库：<https://github.com/Chunyu33/light-c>
- 中文使用说明：<https://github.com/Chunyu33/light-c/blob/main/README.zh-CN.md>
- 许可证：<https://github.com/Chunyu33/light-c/blob/main/LICENSE>
- 最新 Release：<https://github.com/Chunyu33/light-c/releases/latest>
- 官方站点：<https://www.lightc.app/>
- 安全中心：<https://www.lightc.app/zh-CN/security/>
- 中文更新日志：<https://github.com/Chunyu33/light-c/blob/main/CHANGELOG-zh.md>

> 来源说明：本文依据 `Chunyu33/light-c` 仓库在 2026 年 12 月 25 日可访问的 README、README.zh-CN、LICENSE、CHANGELOG-zh、GitHub API 数据与 v2.20.2 Release 资产信息，以及 `lightc.app` 中文首页与安全中心页面撰写；资料截至 2026-12-25，版本以 v2.20.2 为主要参照。软件当前未购买 Windows 代码签名证书；本文没有在 Windows 环境下载、安装或运行 LightC，也没有实测任何清理、分析或 AI 助手功能，功能与安全说明均来自项目方公开资料。许可条款以 LICENSE 原文为准，不构成法律意见。
