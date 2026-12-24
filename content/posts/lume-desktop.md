---
title: "Lume Desktop：Windows 桌面美化"
summary: "Lume Desktop 是一个 AGPL-3.0 许可的 Windows 桌面美化客户端，提供 Dock、动态壁纸、任务栏美化、灵动岛、桌面组件与系统媒体控制。客户端源码已公开，但账号、壁纸目录与更新服务不在仓库内；官方 Bug 文档建议使用 Windows 11 25H2 或更高版本。"
date: 2026-12-24T23:35:00+08:00
tags: ["桌面美化", "Windows", "开源"]
accent: "moss"
pinned: false
draft: false
---

Lume Desktop 是一个面向 Windows 的桌面美化客户端，仓库位于 github.com/HloongDev/Lumedesktop，官网为 lumedesktop.com。项目提供 Dock、动态壁纸、任务栏美化、灵动岛、桌面组件与系统媒体控制；客户端源码以 AGPL-3.0 许可公开，但账号、壁纸目录、下载服务与更新信息由独立的服务端提供，不在本仓库范围内。

截至 2026 年 12 月 24 日，仓库有 2,325 stars、170 forks 与 192 个未关闭 issue，创建于 2026-10-29，最近一次推送为 2026-12-13。最新 Release 是 2026-12-13 发布的 v1.1.7，提供 `LumeSetup-1.1.7.exe`，大小为 63,866,376 字节。

## 功能范围

README 列出的功能分为以下几类：

- **壁纸与桌面组件**：静态与动态壁纸、桌面组件；组件包含日历、待办、倒数日与桌面时钟，1.1.7 还加入了天气地区选择与时钟、组件尺寸设置。
- **Dock 与任务栏**：Dock、启动台与 Windows 任务栏美化。任务栏部分以 TranslucentTB 2026.1 的 GPL-3.0 核心为基础，并在仓库中附有 Lume 补丁；Dock 则包含固定图标、已运行应用、多屏绑定、系统托盘和图标收纳等功能。
- **灵动岛**：提供消息、任务滚动、媒体控制与提醒历史等能力；1.1.7 的更新说明提到增加了远程消息，并改进了任务滚动与媒体控制跟随当前曲目。
- **桌面音乐**：桌面音乐组件用于控制 Windows 当前系统媒体会话，不依赖内置在线播放器。
- **个性化材质**：README 明确标注，该功能目前仅支持 Windows 11 25H2 之后的版本。

官网首页只提供下载、Bug 文档与历史版本入口；本次访问时，首页下载按钮指向 1.1.7 安装包，历史版本页列出 1.1.3 至 1.1.7。首页没有展示功能对比或价格信息，官网也没有看到隐私政策入口。

## 1.1.7 的主要变化

1.1.7 的 Release 说明将更新分成新增功能与问题修复，内容涉及 Dock、图标收纳、壁纸下载与动态壁纸恢复、组件、灵动岛和媒体控制。Dock 方面增加了从固定图标恢复已运行应用、回收站确认、多屏绑定与启动恢复；图标收纳保留拖入前的固定项，并加入 Windows 文件菜单、系统项目与开始菜单快捷方式。系统托盘改为使用独立的 Dock 图标，任务栏状态改为原地更新。

壁纸与组件方面，1.1.7 改进了动态壁纸的暂停、恢复、下载队列与取消操作，并新增天气地区选择、方形时钟拖拽缩放和组件尺寸设置。设置界面的目录卡片改为深色哑光样式，数据目录迁移会检查目标冲突并在重启后迁移设置与待办。

音乐方面，1.1.7 停用了内置 Folia 在线播放器并移除随包运行环境；桌面音乐组件继续控制 Windows 系统媒体会话。README 中的免责声明同时说明，在线音乐相关代码仅用于用户在本人第三方账号的既有权限内播放、读取歌单与歌词，项目不提供破解、解锁会员或绕过付费的功能。

## 平台要求与维护状态

官方 Bug 文档建议将系统升级至 Windows 11 25H2、26H2 或更高版本，并称多数问题来自软件与旧版系统不匹配。README 与仓库简介则写明，个性化材质仅支持 Windows 11 25H2 之后的版本。构建说明列出的构建环境是 Windows 10/11 x64，产物为 x64 程序，因此「Windows 11 25H2 以上」是对材质功能和整体稳定性的官方建议，不应理解为其他 Windows 版本完全无法构建客户端。

仓库创建时间较晚，但未关闭 issue 数量较多。近期公开 issue 包括：

- 1.1.7 全新安装后每次重启出现黑色桌面、Explorer.EXE 在登录时崩溃的报告（#186，未关闭）。
- 官方壁纸目录 `static.lumedesktop.com` 的 TLS 握手失败报告（#187、#188、#189，未关闭）。
- Windows 10 下使用 Win+D 返回桌面时小组件消失（#197，未关闭）。
- ARM64 Windows 在 x64 仿真下架构检测错误、导致任务栏 XAML 附加超时（#196，未关闭）。

以上均为仓库中的问题报告，本次未安装 Lume，也没有复现或独立评估这些问题的发生范围。官方 Bug 文档还提示，遇到材质不可用时可检查 Windows 的屏幕截图相关权限，并建议反馈时附上 Lume 版本、Windows 版本号、系统版本、操作步骤与截图或录屏。

## 开源范围、许可与构建

项目代码采用 GNU Affero General Public License 第 3 版（AGPL-3.0）。README 说明，AGPL-3.0 第 7 条允许保留商标条款，本授权不包括使用「Lume」名称、标志和图标的权利；分发修改版时需使用自己的名称和图标。仓库还列出第三方组件：Folia Major（AGPL-3.0）、Mineradio（GPL-3.0）、TranslucentTB 2026.1（GPL-3.0），以及 Three.js、PixiJS、React、Tiptap、KaTeX、lunar-javascript、OpenCC、nlohmann/json 等库。

仓库并不包含全部运行要素。README 列出的范围外部分包括：

- 服务端：账号、壁纸目录与下载、更新信息均不随客户端分发，客户端会连接源码中写明的服务地址。
- 壁纸播放器 `mpv.exe`：安装包中的 `wallpaper-runtime/mpv.exe` 是第三方预编译程序，独立进程运行；Lume 自己的 mpv 插件源码在仓库中。
- 在线音乐运行库：其源码与生成脚本在仓库中，但生成过程依赖固定版本的 Node.js 与 npm 依赖，并另有第三方许可与构建步骤。

因此，「GitHub 开源」指的是客户端源码公开，而不是完整服务或开箱即用的可重建发行版。`SOURCE-REVISION.txt` 将当前源码快照标为 1.1.7，源码提交为 `f1711d7`，导出时间为 2026-12-13；README 也提示源码同步与安装包发布分开进行，同一版本号可能包含后续修复，应以源码提交号区分。仓库最新提交为 `a0435a7`（2026-12-13），主要是补充 Windows 版本支持的文档说明。

构建方面，`BUILDING.md` 要求 Windows x64、Visual Studio 2022 Build Tools、Windows SDK 10.0.26100.0、CMake 3.25 及以上与 Ninja，首次配置时从 NuGet 下载固定版本的 WebView2 SDK；安装程序生成可选，需要 Inno Setup 6 与 innounp。界面测试与在线音乐运行库的重新生成还会用到 Node.js 24.x。项目没有提供 macOS 或 Linux 客户端。

## 使用边界

Lume 的安装包由官网和 GitHub Release 提供，文件来源以官方渠道为准。动态壁纸目录、账号与更新检查依赖 Lume 服务端，相关问题不能仅通过客户端源码修复；近期有关壁纸目录加载失败的 issue 也说明这些服务状态会影响可用性。

项目以「现状」提供，不附带任何明示或默示担保。官方 Bug 文档建议使用较新的 Windows 11 版本，并提示对系统版本、截图权限与任务栏相关设置进行检查。本次仅查阅公开仓库与官网，没有安装或运行客户端，也没有验证材质、任务栏美化、灵动岛、动态壁纸下载或媒体控制的实际效果。

## 获取与参考

- 仓库：https://github.com/HloongDev/Lumedesktop
- 最新 Release（v1.1.7）：https://github.com/HloongDev/Lumedesktop/releases/tag/v1.1.7
- 官网：https://lumedesktop.com/
- Bug 文档：https://lumedesktop.com/bugs.html
- 历史版本：https://lumedesktop.com/versions.html
- README：https://github.com/HloongDev/Lumedesktop/blob/main/README.md
- 构建说明：https://github.com/HloongDev/Lumedesktop/blob/main/BUILDING.md
- 源码版本记录：https://github.com/HloongDev/Lumedesktop/blob/main/SOURCE-REVISION.txt
- 第三方组件与许可：https://github.com/HloongDev/Lumedesktop/blob/main/THIRD-PARTY.md
- 许可证（AGPL-3.0）：https://github.com/HloongDev/Lumedesktop/blob/main/LICENSE

## 来源说明

本文依据 Lume Desktop 仓库的 README、LICENSE、BUILDING.md、THIRD-PARTY.md、SOURCE-REVISION.txt、v1.1.4 至 v1.1.7 的 Release 说明、公开 issue 与 GitHub API 数据，以及官网首页、Bug 文档和历史版本页撰写；资料截至 2026-12-24。客户端版本以 v1.1.7 为参照，源码快照标注为 1.1.7（提交 `f1711d7`）。本次没有下载或安装安装包，也没有运行客户端或独立测试其功能；功能、兼容性、服务可用性与 issue 状态可能变化，请以官方最新说明为准。
