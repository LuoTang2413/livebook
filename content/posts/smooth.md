---
title: "Smooth：单文件 Windows 11 桌面外壳"
summary: "Smooth 是用 Rust 编写的 Windows 11 桌面外壳，把任务栏、开始菜单、Alt+Tab 与快捷设置合并为一个原生程序。v0.4.1 的发布资产只有一个 3,426,816 字节的 smooth.exe；项目采用 GPL-3.0，当前仍处于 0.4 早期阶段，官方只确认在 Windows 11 x64 的 Build 26300 上运行过。"
date: 2026-12-25T21:45:00+08:00
tags: ["Windows", "桌面美化", "开源"]
accent: "moss"
pinned: false
draft: false
---

Smooth 是 GitHub 用户 fursonek 于 2026 年 12 月 24 日（UTC）创建的开源项目，目标是在 Windows 11 上用一套原生界面取代任务栏、开始菜单、Alt+Tab 和快捷设置。截至 2026 年 12 月 25 日，最新版本为 v0.4.1。README 将其描述为用 Rust 编写的原生程序，由 Windows 自身使用的合成器绘制，并称其不使用浏览器引擎、不依赖后台服务、不需要账号；项目同时明确标注，当前仍处于 0.4 的早期阶段。

## 比“3 MB”更准确的体积口径

README 的「What it costs」表格将程序文件记为 3.1 MB，并注明只有这一个文件。GitHub v0.4.1 Release 的资产数据则显示，`smooth.exe` 为 3,426,816 字节，按二进制单位约 3.27 MiB，按十进制约 3.4 MB。两者记录时点或口径不同，但“软件只有一个可执行文件、体积在三 MB 量级”这一描述符合实际情况。它没有安装包内的额外运行库，也没有 Electron 之类的浏览器运行时。

体积并非通过裁剪功能换来。程序自带的自测表记录的是一组关闭状态下的数据，测试环境为 Ryzen 7 9800X3D、Radeon RX 7900 XTX 与 Windows 11 Build 26300：从启动到看见栏耗时 120 至 150 毫秒；单块 1080p 屏幕下私有内存 25 MB，打开 Start 后 36 MB，三块屏幕时 37 MB；空闲时处理器占用为单核的 0.4% 至 0.9%（共十六核），并开启了内存、处理器与磁盘岛；守护进程不足 1 MB。上述数字是作者自测，本次未独立复现。

## 主体是 Rust，但仓库并非只有 Rust

主程序以 Rust 编写，Cargo workspace 分为 `motion`、`shapes`、`compose`、`core`、`platform` 与 `shell` 六个 crate。其中 `motion` 负责可中断的弹簧动画，`shapes` 处理颜色与壁纸调色，`compose` 在 Windows 合成器上绘制玻璃、阴影与文字，`core` 包含不依赖 Windows 的配置、日期、搜索和解析逻辑，`platform` 对接窗口、声音、媒体、通知、网络与任务栏，`shell` 负责状态、视图和主循环。项目使用 Rust 1.90 以上版本与 `windows` 0.62.2 等 crates；发布配置启用了 LTO、按体积优化并在构建后剥离符号。

据此，“从零用纯 Rust 编写”更适合理解为“应用本体是一套不依赖浏览器引擎的 Rust 原生程序”。仓库中另有 12 个 Python 文件、1 个 HTML 文件、1 个 GLSL 文件与 1 个 shell 文件，集中在 `film/` 目录，用于生成宣传短片与横幅；README 也说明影片和横幅同样由代码生成。它们不随 `smooth.exe` 分发。项目仍依赖 Windows API 与若干通用 Rust crates，并非字面意义上不使用任何现成组件。

## 界面与主要能力

Smooth 的界面由顶部或底部的悬浮栏与中间的药丸形区域组成。悬浮栏按间隔排列程序图标、日期与天气、内存、处理器、磁盘、网络、AI 计划限额、GitHub 动态、屏幕使用时间和壁纸等岛，支持拖动排序、实时窗口预览与跨屏移动窗口；图标在指针悬停时放大，窗口请求注意时变为琥珀色。栏可以出现在每块屏幕上，也可以自动隐藏；README 描述了三种显示方式，以及带弹跳与不带弹跳的“平静”动画风格。

中间的信息区域可显示音乐与声波、计时器、下一项日程、通知、音量变化、正在使用的麦克风或摄像头，以及可复制的登录验证码。点击后它展开为首页面板，包含播放器、计时器、专注模式、剪贴板暂存区、待办、通知与日历。剪贴板历史以 Win+V 打开，保存文本、链接、颜色、文件和图片，可搜索、固定常用项，并排除密码管理器标记为私密的内容。截图会进入信息区域，可拖入聊天窗口或文件夹、放大批注，并在稍后自动收起。

开始菜单与搜索同样由 Win 键打开，可检索应用程序、Steam 游戏、设置、文件、计算题、自定义短命令（如 `timer 10`、`yt lo-fi`、`gh rust`）以及网页；右键菜单提供固定、以管理员身份运行、打开文件位置和卸载等操作。Alt+Tab 显示实时窗口，支持输入筛选、按数字跳转与 Delete 关闭。

面向自动化工作流的功能有两个：一是读取本机 T3 Code、Claude Code、Codex 或自定义 JSON 文件与 HTTPS 地址，汇总多个账号的 AI 计划限额；二是在 T3 Code 中运行多个 Agent 时，通过信息区域提示任务完成、提问或等待授权，并按需打开对应线程。后者默认关闭，需要在通知设置中启用。

快捷设置包含 Wi-Fi、蓝牙、音频输出、按应用音量、亮度（包括外接显示器）、电源模式、取色器、夜间模式和系统托盘图标。颜色跟随壁纸，提供深色与浅色主题、英语与波兰语界面、键盘操作、屏幕阅读器名称与值，以及在系统关闭动画时停止自身动效。

## 版本、可靠性与边界

v0.4.1 的更新以修复为主：最大化窗口不再被栏遮挡，Steam、Proton VPN 等固定程序恢复图标与点击打开，后台程序图标保持可见，管理员权限窗口可从栏中切回，固定项顺序与 Windows 任务栏一致，通知较多的系统上启动后不再立即退出，程序也不再因等待 Windows 任务栏响应而卡住；每月的重复日程会显示全部日期，并支持“第二个星期二”“最后一个工作日”这类表达。Win+B 现在会聚焦后台程序图标，可用方向键选择，并用 Shift+F10 或菜单键打开菜单。更新说明致谢了六位提交修复或定位问题的贡献者。

README 专门说明了对任务栏的保护机制：隐藏前先记录任务栏状态；另有一个极小的守护进程等待主进程结束，在主程序退出、崩溃或被终止（包括整个进程树被终止）时恢复任务栏；崩溃后还会重新拉起主程序，除非它运行不足一分钟。程序不修改系统文件、不向其他进程注入代码、不需要管理员权限，并提供 `--restore` 作为恢复方式。这套机制是项目自述，本次没有在 Windows 上触发崩溃进行验证。

项目仍有多项明确限制。它需要 Windows 11 x64，README 表示目前只在 Windows 11 Build 26300 上运行过；ARM64 尚未尝试。触摸屏、输入法编辑器与独占全屏游戏未测试；虚拟桌面与 Win+Tab 仍交由 Windows 处理；夜间模式和投屏没有可用的系统接口，相关按钮会打开 Windows 自带页面；当前台程序以管理员身份运行时，Windows 会阻止普通程序接收按键，Win 键与 Alt+Tab 在该窗口内仍保持系统行为；电池、笔记本亮度与加入 Wi-Fi 网络等功能因测试机缺少对应硬件，仅用模拟数据验证过。v0.4.1 的可执行文件未签名，首次运行可能出现 Windows 警告。

## 许可、隐私与联网行为

项目主要代码采用 GNU GPL v3（Cargo 元数据记为 GPL-3.0-only）。`motion`、`shapes` 与 `compose` 三个 crate 另以 MIT 或 Apache-2.0 双许可提供；天气数据来自 Open-Meteo，采用 CC BY 4.0。README 声明项目独立于微软，与微软无关联。

README 的隐私说明指出，程序没有遥测、没有账号；默认开启的联网行为只有每隔一段时间向 GitHub 检查新版本，可在设置中关闭。天气在用户输入地点后查询 Open-Meteo；GitHub 动态、日历与自定义 AI 限额地址仅在用户配置后访问；登录验证码通过读取本机通知获得，不离开设备；剪贴板历史以文件夹形式保存在本机，不保存密码管理器标记为私密的内容。AI 计划限额来自 T3 Code、Codex 在本地保存的文件和 Claude Code 的状态行，Smooth 不会替用户登录这些服务。

## 项目状态与获取方式

项目创建于 2026 年 12 月 24 日（UTC），至 12 月 25 日抓取 GitHub API 时约有 637 个 stars、54 个 forks、30 个未关闭 issue 与 4 个 watchers；贡献者列表显示 fursonek 提交 31 次，另有 5 位贡献者参与少量提交。v0.4.1 发布于 2026 年 12 月 25 日，资产只有 `smooth.exe` 一个文件；发布后主分支还有一次提交 `be7aef9`，标题为修复点击把栏从某块屏幕移走时的存活问题。项目仍处早期，更新和接口都可能变化。

获取方式只有 GitHub Release：下载 `smooth.exe` 后，可用 `smooth.exe --try` 在保留原任务栏的情况下预览，也可直接运行、用 `--install` 复制到程序目录并创建快捷方式。首次体验建议先使用 `--try`；如果界面隐藏了任务栏，可用 `smooth.exe --restore` 恢复。自行构建需要 Rust 1.90 或更高版本与 Visual Studio C++ 构建工具，运行 `cargo build --release`。

## 获取与参考

- 仓库：https://github.com/fursonek/smooth
- 最新 Release：https://github.com/fursonek/smooth/releases/tag/v0.4.1
- README：https://github.com/fursonek/smooth/blob/main/README.md
- 变更日志：https://github.com/fursonek/smooth/blob/main/CHANGELOG.md
- 设计文档：https://github.com/fursonek/smooth/blob/main/docs/DESIGN.md
- 贡献指南：https://github.com/fursonek/smooth/blob/main/CONTRIBUTING.md
- 许可证：https://github.com/fursonek/smooth/blob/main/LICENSE

> 来源说明：本文依据 Smooth 仓库在 2026 年 12 月 25 日可见的 README、CHANGELOG、docs/DESIGN.md、CONTRIBUTING.md、LICENSE、Cargo.toml、GitHub API 数据与 v0.4.1 Release 资产信息撰写，资料截至 2026-12-25（北京时间 21:30）。涉及版本主要为 v0.4.1，另记录发布后的一次主分支提交 `be7aef9`。文中关于“3 MB”的表述已按 Release 资产字节数校正；文中关于“纯 Rust”的描述仅指应用主程序，仓库还包含生成宣传材料的 Python、HTML、GLSL 与 shell 代码。作者性能数字、任务栏恢复机制与隐私说明均为项目自述；本次未在 Windows 11 上下载或运行 `smooth.exe`，未独立验证性能、守护进程、界面效果、兼容性或隐私行为。
