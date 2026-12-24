---
title: "OpenScreen：开源录屏编辑器"
summary: "OpenScreen 是一款采用 MIT 许可证的开源桌面录屏与视频编辑工具，支持 Windows、macOS 与 Linux，提供自动缩放、光标平滑、本地字幕、GPU 导出和可选的 AI 编辑。项目由社区在原作者归档后继续维护，当前稳定版为 v2.5.0，同时已有 3.0.0 Native Preview 的预发布版本。"
date: 2026-12-24T19:55:00+08:00
tags: ["工具", "开源", "视频"]
accent: "cobalt"
pinned: false
draft: false
---

> 「A free, open-source desktop app for recording your screen and turning the result into polished product demos and walkthroughs.」——OpenScreen README

OpenScreen 是一个在 Windows、macOS 与 Linux 上运行的开源桌面录屏与视频编辑工具。仓库位于 [github.com/getopenscreen/openscreen](https://github.com/getopenscreen/openscreen)，官方站点为 [getopenscreen.com](https://getopenscreen.com/)。它用一句话概括自己的用途：录下屏幕，再把结果整理成可以发布的产品演示或操作讲解。

项目 README 特别说明，这是原 OpenScreen 的延续版本：原作者 Siddharth Vaddem 在 v1.5.0 之后归档了原始仓库，开发在获得其同意后迁移到当前仓库，并沿用原有名称和 MIT 许可证。README 同时提醒，项目仍处于活跃开发阶段，可能出现粗糙的功能体验和破坏性变更，包括 `.openscreen` 项目文件格式与命令行接口；早期 Homebrew 源停留在 v1.5.0，无法跟随当前发布。

## 仓库与版本状态

截至 2026 年 12 月 24 日的 GitHub API 数据，仓库有 9,945 个 star、727 个 fork、112 个未关闭 issue 和 30 个 watcher；仓库创建于 2026 年 3 月 14 日，最近一次推送发生在 2026 年 12 月 24 日。仓库主语言标记为 TypeScript，许可证为 MIT，项目主题包括 Electron、FFmpeg、屏幕录制、Wayland、wgpu 与 Whisper 等。

当前最新稳定版为 **v2.5.0**，发布于 2026 年 12 月 11 日，Release 中提供 macOS 的 `.dmg` 与 `.zip`（Apple Silicon 与 Intel）、Windows 的 x64 与 ARM64 安装程序、Linux 的 AppImage、`.deb`、`.rpm` 与 `.pacman` 包，以及更新元数据文件。GitHub 的发布列表中同时出现 **3.0.0 Native Preview** 的多个预发布版本，最新为 `0.0.0-native.3.0.0.rc.6`（2026 年 12 月 23 日），均标记为 pre-release；官方下载页仍将 v2.5.0 列为最新稳定版。本文没有安装或运行这些版本，无法对预发布版的功能与稳定性作出实测判断。

## 主要功能

README 列出的功能覆盖从录制到导出的一条完整流程：

- **录制**：录制指定窗口或整个屏幕；录制麦克风与系统音频；支持摄像头画中画叠加，可选择八处吸附位置，并调整圆角、镜像与形状。
- **缩放与光标**：自动或手动缩放，可调缩放深度、持续时间、缓动与位置；自动缩放可跟随光标移动。光标大小、平滑程度、点击效果与录制后的路径平滑均可调整。
- **字幕与转录**：使用 Whisper 在设备本地生成语音字幕，可离线使用；转录文本可编辑，删除句子会同步剪掉视频中的对应片段，并支持可选的翻译。首次使用转录时会从 Hugging Face 下载语音模型，带 GPU 的机器还会从 GitHub 下载词级计时模型；之后转录在本机运行。
- **AI 编辑**：在聊天中描述想做的修改，由助手将剪切、缩放、变速、标注与镜头构图等修改应用到时间线。AI 功能默认关闭，需要用户自行填写 API 密钥；支持 Claude、OpenAI、Gemini、Mistral、OpenRouter、MiniMax 或兼容 OpenAI 协议的端点。
- **版式与效果**：支持图片、颜色或渐变背景，以及自定义背景图片；提供运动模糊、内边距、阴影、圆角等效果；可添加文字、箭头与图片标注，并提供文字动画预设。
- **时间线**：裁剪、修剪与逐段变速；提供吸附参考线与音频波形，方便对齐；键盘快捷键可自定义。
- **导出**：导出为 MP4 或 GIF，支持多种比例与分辨率；渲染与编码通过 GPU 完成（macOS 为 Metal，Windows 为 D3D11，Linux 为 Vulkan），同时保留 CPU 回退方案。
- **界面语言**：下载页列出 18 种界面语言，包括简体中文与繁體中文。

此外，OpenScreen 提供用于脚本、CI 与 AI 编程代理的命令行接口：可以无界面录制、按 `.openscreen` 项目 JSON 程序化编辑，并渲染 MP4 或 GIF；命令支持 `--json` 输出 NDJSON。README 还给出一个让 AI 代理为代码变更录制并附上演示视频的技能安装方式，该流程会涉及本机的 MCP 服务器与 GitHub 拉取请求操作。

## 平台、安装与权限

官方文档给出的最低要求为：macOS 13（Ventura）或更高版本；Windows 10 版本 1903 或更高版本，原生采集需要 Windows 10 版本 2004（build 19041），更旧的版本会回退到浏览器采集；Linux 为 x64，Wayland 采集需要 `xdg-desktop-portal` 与 PipeWire，系统音频也依赖 PipeWire；内存最低 8 GB，推荐 16 GB。Linux ARM64 目前只能通过 Nix flake 从源码构建。

各平台的签名与安装情况并不相同：

- **macOS**：从 1.9.0 起，构建使用 Apple Developer ID 签名并经过公证；首次运行时需要授予「屏幕录制」与「辅助功能」权限。Apple Silicon 与 Intel 分别提供安装包。
- **Windows**：推荐的 Microsoft Store 版本由 Microsoft 签名，并支持自动更新；GitHub Releases 中的 `.exe` 安装程序未进行代码签名，SmartScreen 会显示未知发布者警告。ARM64 设备应使用 ARM64 安装程序；Microsoft Store 的包仅在 x64 上提供。
- **Linux**：提供 `.deb`、`.rpm`、`.pacman`、AppImage 与 Nix flake 安装方式；官方 FAQ 明确说明目前没有 Flathub 列表。Wayland 下的光标点击效果需要采集辅助程序读取鼠标按键，通常需要 udev 规则或 `input` 用户组权限。
- **官方渠道**：README 与 FAQ 指定 GitHub Releases、Microsoft Store 和官方 Homebrew cask 为可信下载渠道，并提醒第三方 Fork 或使用相同名称的网站与本项目无关。项目 FAQ 还特别说明，它不是 openscreen.io 的同名产品。

## 隐私与联网行为

OpenScreen 的隐私政策最后更新于 2026 年 11 月 22 日，写明 OpenScreen 没有账户，也没有自有服务器；录制文件、项目与转录文本存储在本机，没有功能上传录制内容。隐私政策列出了会离开设备的数据：

- 应用每天最多向 PostHog 的欧盟服务器发送一次匿名活跃计数，内容为应用版本、操作系统与处理器架构、安装方式、是否通过 MCP 被 AI 代理使用、是否为当周或当月首次计数、安装周，以及 AI 代理调用 MCP 工具的次数（仅工具名与次数，不包含调用内容或返回内容）。计数使用每次新生成的随机 ID，不包含安装标识、文件名或录制内容；政策称为此关闭了位置查询，并丢弃 IP 地址。可在托盘菜单取消勾选「发送匿名使用计数」，或设置 `DO_NOT_TRACK=1` 关闭。开发版本与 CI 运行从不发送该计数。
- 自动更新版本会连接 GitHub 检查新版本；隐私政策写的是每 24 小时检查一次，FAQ 则写启动一分钟后检查、之后每六小时检查一次——两处说明的频率并不一致，实际应以当前版本的实现为准。
- 首次转录时会从 Hugging Face 下载 Whisper 语音模型（FAQ 写约 264 MB）与一个不足 1 MB 的语音检测模型，二者都会校验 SHA-256；带 GPU 的机器还会从 GitHub 下载词级计时模型（英文约 110 MB，法文约 350 MB）。转录本身在本地完成。
- AI 编辑只有在用户主动连接服务商并填入密钥后才会发送数据：聊天编辑发送消息和代理读取的项目数据（例如时间轴、转录文本），字幕翻译发送字幕文本。API 密钥使用 Electron 的 `safeStorage` 加密存储；明文密钥不会被写入。用户选择的模型服务商按其自身条款处理这些数据。
- 应用不包含崩溃报告功能；保存诊断信息只在本地写入文件，不会自动上传。
- 演示视频由 `media.getopenscreen.com` 提供；官网使用 Cloudflare 与 PostHog（欧盟服务器）统计访问，不设置 Cookie，也不在浏览器中存储内容。

这些数据流程来自公开的隐私政策与 FAQ；本文没有抓包核对应用的实际网络请求，也没有测试关闭计数后的行为。

## 许可证与使用边界

OpenScreen 采用 MIT 许可证。官方 FAQ 说明，软件可用于个人与商业用途，没有账户、付费层级或付费去水印功能；MIT 许可证的条件是随软件副本保留版权与许可声明。许可证覆盖软件本身，不对用户制作的视频内容作出规定。项目同时说明作者不对使用产生的损失或索赔承担责任。

需要注意，虽然「免费、无账户、无水印」与 MIT 许可证均可由官方文档核实，但项目自身仍处于活跃开发阶段，README 明确提示可能有粗糙的边缘情况与破坏性变更；3.0.0 Native Preview 属于预发布版本，不等同于 v2.5.0 稳定版。本次文章没有下载安装包、录制屏幕或测试转录、AI 编辑与导出效果，所记功能均来自仓库 README、官方 FAQ、下载页与隐私政策。

## 获取与参考

- 项目仓库：https://github.com/getopenscreen/openscreen
- 官方网站：https://getopenscreen.com/
- 下载页：https://getopenscreen.com/download/
- 最新稳定版：https://github.com/getopenscreen/openscreen/releases/tag/v2.5.0
- 预发布版本列表：https://github.com/getopenscreen/openscreen/releases
- 官方 FAQ：https://getopenscreen.com/docs/faq/
- 隐私政策：https://getopenscreen.com/privacy/
- 隐私政策（中文）：https://getopenscreen.com/zh-cn/privacy/
- 命令行文档：https://getopenscreen.com/docs/cli/
- AI 编辑文档：https://getopenscreen.com/docs/ai-editing/
- 原始归档仓库：https://github.com/siddharthvaddem/openscreen
- Microsoft Store：https://apps.microsoft.com/detail/9MXQ1HQJL5G5

来源说明：本文依据 `getopenscreen/openscreen` 仓库 README、MIT 许可证、GitHub API 中的仓库与 Release 数据、官方下载页、FAQ 与隐私政策（最后更新于 2026 年 11 月 22 日）撰写，资料截至 2026 年 12 月 24 日；涉及版本为稳定版 v2.5.0 与 3.0.0 Native Preview 的 RC 预发布版本。本文没有安装或运行 OpenScreen，未测试屏幕录制、系统音频、摄像头、转录、AI 编辑、导出与 CLI/MCP 功能，也未抓包核对联网行为；功能、平台、许可与数据处理以官方最新文档和实际版本为准。