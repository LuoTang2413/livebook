---
title: "Darkline：本地优先的开源 PDF 工具"
summary: "Darkline 是一个用 Rust 编写的本地优先 PDF 阅读与编辑工具，覆盖标注、表单、电子签名、涂黑、OCR 与命令行自动化，并提供浏览器版本；项目采用 Apache-2.0 或 MIT 双许可。本文依据其官网、仓库与 1.5.2 发行说明整理，资料截至 2026 年 12 月 22 日。"
date: 2026-12-23T08:15:00+08:00
tags: ["工具", "PDF", "开源"]
accent: "ember"
pinned: false
draft: false
---

> 项目官网将其定位为「本地优先」的 PDF 阅读与编辑工具；功能列表同时包含命令行与 MCP 接口，并明确标注「无内置 AI 功能」。

2026 年 12 月 22 日，GitHub 仓库 anomalyco/darkline 发布了 1.5.2 版。该项目由 Anomaly 开发，使用 Rust 编写、界面基于 Rune；官网将其描述为免费、开源、本地优先的 PDF 阅读与编辑工具，支持 macOS、Windows、Linux 与浏览器。按 2026 年 12 月 22 日的 GitHub API 数据，仓库创建于 2026 年 12 月 2 日，已有 1,483 stars、78 forks 与 44 个未关闭 issue。

## 概览

Darkline 的官网首页与 README 将其功能概括为：在设备上读取、编辑、签名与涂黑 PDF，并可通过 `darkline` 命令与 MCP 服务器供脚本和外部 Agent 调用。项目说明强调，它没有内置 AI 功能，不要求账号，也没有付费计划或水印。

官网的功能页把主要能力分为阅读、编辑、标注、表单、签名、OCR、导出与比较等部分；命令行页面称，界面中可完成的全部操作都有对应的 `darkline` 命令，共 80 条。

## 主要能力

- **阅读与检索**：标签页与标签组、Split View、Read Mode、Dark pages，以及按词、正则表达式或邮箱、电话、IBAN 等文本类型搜索单个文件或整个文件夹。
- **编辑与标注**：在内容流中直接修改文字并尽量保留原字体与位置；高亮、下划线、删除线、便签、链接、图章与自由绘制；编辑图片与页面，并提供 PDF/A 与 PDF/UA 相关的检查。
- **表单与签名**：填写与创建表单字段、扁平化表单；使用文件、macOS 钥匙串、Windows 证书存储或智能卡中的证书签名，并验证签名及签名后的改动；支持 PAdES 签名。
- **涂黑、OCR 与导出**：对敏感内容执行永久涂黑；在设备上离线识别扫描件；导出为 Word、Excel、Markdown、文本、JSON 或图片；按文字、段落、页面、表单值与像素比较两个版本。
- **扫描与插件**：内置扫描界面，支持纠偏、裁剪、去空白与可搜索文本；本地插件在无网络、沙箱环境中运行。

## 命令行与 MCP

官网的 CLI 与 MCP 页面称，Darkline 提供 80 条命令，与桌面应用共用同一套引擎；命令可输出 JSON，也可用 `darkline schema` 查看版本化格式。外部 Agent 可以通过 `darkline mcp --root /path/to/documents` 在指定文件夹上启动本地 MCP 服务器，也可以通过应用内 `--mcp` 连接已经打开的 Darkline 窗口。

该页面列出的默认安全限制包括：`--root` 限定可访问的目录，生成签名需要 `--allow-signing`，扫描器默认受限，密码通过 `--password-file` 传入，与应用窗口的连接默认关闭。Darkline 本身不含内置 AI 功能；是否让外部 Agent 接入由用户自行决定。

## 平台、版本与许可

官网当前列出的平台与分发形式如下：

- macOS：Apple Silicon 与 Intel，提供 `.dmg` 与 `.zip`；
- Windows：x64 与 ARM64，提供安装程序与便携版；
- Linux：x64 与 ARM64，提供 AppImage、`.deb`、`.rpm` 与 `.tar.gz`；
- 浏览器版本：无需安装，加载后可离线使用，在手机上显示触控阅读器；
- iOS 与 Android：标注为即将推出。

本次核对未获取到官方给出的最低系统版本要求，安装前需查阅官方下载页。截至 2026 年 12 月 22 日，最新发布为 v1.5.2（2026 年 12 月 22 日）；GitHub Releases 为上述桌面平台提供桌面包与命令行压缩包。12 月 21 日至 22 日之间，项目连续发布了 v1.4.0、v1.5.0、v1.5.1 与 v1.5.2。v1.5.2 的发行说明列出若干修复，涉及 600 dpi 打印、命令行与 MCP 的错误提示，以及表单和水印相关问题。

项目采用 Apache-2.0 或 MIT 双许可（GitHub API 的 license 字段标注为 Apache-2.0）；分发或修改版本时，需遵守所选许可证的条款并保留相应的版权与许可声明。官网称软件免费，无账号、无付费计划、无水印。

## 本地处理、联网与安全边界

官网与隐私政策称，文档的读取、编辑、签名、涂黑与 OCR 默认在设备上完成，不经过 Anomaly 的服务器；桌面版不需要账号，也不含广告、使用分析或崩溃上报。浏览器版本的站点由 Cloudflare 提供；Google Drive 只在用户主动打开或保存文件时使用。

部分操作会联网：桌面端在启动后 10 秒以及之后每小时检查更新，请求中包含版本、更新通道与 IP 地址；可通过 `READER_DISABLE_UPDATES=1` 或管理员策略关闭。Windows 与 Linux 在首次查看扫描页时会按需获取约 31 MB 的 OCR 模型（Linux 发行包若已包含则使用包内文件），浏览器版约为 6 MB，文件会在本地校验 SHA256；macOS 与 iOS 使用系统 OCR，不下载模型。

安全页面还说明：签名、验签与证书状态检查在本地进行，时间戳服务器只在用户选择时访问；提交表单需要点击并确认，且只发送到公开的 HTTPS 地址；PDF 内的链接仅支持 `https`、`http` 与 `mailto`；外部媒体需要展开并确认；`darkline scripts` 可列出 PDF 中的脚本而不执行；插件运行在无网络的沙箱中。

## 适用范围与限制

- 适用场景：需要在本地阅读、编辑、签署与整理 PDF 的个人或团队，以及希望通过命令行或 MCP 让本地 Agent 处理 PDF 的开发者。
- 版本状态：项目在 2026 年 12 月 2 日创建，12 月 21 日至 22 日连续发布四个版本；截至 2026 年 12 月 22 日有 44 个未关闭 issue。
- 功能范围：官方说明不提供内置 AI 功能；外部 Agent 通过 MCP 接入需要用户配置相关权限。
- 核验范围：本文未在真机上安装测试，也未独立验证项目的全部功能、兼容性与性能；最低系统版本要求尚需以官方页面为准。

## 获取与参考

- 官网：https://anoma.ly/darkline/
- GitHub 仓库：https://github.com/anomalyco/darkline
- 发行页：https://github.com/anomalyco/darkline/releases
- 功能说明：https://anoma.ly/darkline/features/
- 命令行与 MCP：https://anoma.ly/darkline/cli-mcp/
- 安全说明：https://anoma.ly/darkline/security/
- 隐私政策：https://anoma.ly/darkline/privacy/
- 界面框架 Rune：https://github.com/anomalyco/rune

> 来源说明：本文依据 Darkline 官网、GitHub 仓库 API、README、v1.5.2 发行说明、官方 CLI/MCP、安全与隐私页面及 Rune 仓库资料撰写，资料截至 2026 年 12 月 22 日。项目采用 Apache-2.0 或 MIT 双许可；本文未在真机上安装或测试，也未独立评测其功能、兼容性与性能，具体以官方最新信息为准。
