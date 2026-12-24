---
title: "TailnetDesk：多屏远程桌面"
summary: "TailnetDesk 是面向 Windows 10/11 x64 的远程桌面工具，通过 Tailscale 网络连接被控电脑，支持多显示器分屏、拆窗与互换布局、TLS 1.3、剪贴板和文件传输，以及无人值守访问。本文记录其仓库信息、1.1.0 版本功能、安装条件与安全边界，资料截至 2026 年 12 月 24 日。"
date: 2026-12-24T20:45:00+08:00
tags: ["工具", "远程桌面", "开源"]
accent: "cobalt"
pinned: false
draft: false
---

> 在 Tailscale 网络中控制 Windows 电脑，并按自己的工作方式排布它们的显示器。

——TailnetDesk README 的项目说明

TailnetDesk 是 GitHub 用户 shrimpdev-win 于 2026 年 12 月 18 日发布的 Windows 远程桌面项目，仓库地址为 github.com/shrimpdev-win/tailnet-desk，官方分发页面位于 shrimpdev.win。本文将 2026 年 12 月 24 日可见的仓库 README、Release 说明、安全政策、更新日志与官方站点内容整理如下。

## 项目定位与发布状态

TailnetDesk 的 README 将其描述为在同一 Tailscale tailnet 中控制 Windows 电脑、并按工作方式排布多台显示器的工具。项目采用 Rust 与 Tauri 2 构建，许可证为 GPL-3.0-only，运行平台标注为 Windows 10/11 x64；仓库 topics 包括 remote-desktop、multi-monitor、tailscale、tauri、windows 等。

截至 2026 年 12 月 24 日，GitHub API 显示仓库有 24 个 stars、4 个 forks、0 个未关闭 issue，创建与最近推送时间均为 2026 年 12 月 18 日。最新 Release 为 v1.1.0，发布于 2026-12-18 20:00:32 UTC；官方中文站点将该版本标注为 2026 年 12 月 19 日更新、安装包 10.1 MB。GitHub Release 不附带二进制文件，README 与 Release 说明均写明 Windows 安装包只通过 shrimpdev.win 官方页面分发，提供英语、韩语、简体中文和日语入口。

## 使用方式与连接流程

README 列出的基本流程是：

1. 在两台需要互通的电脑上安装 Tailscale 与 TailnetDesk，并登录同一个 tailnet；
2. 在被控电脑的「设置 → 主机安全」中开启「允许远程访问」；托管默认关闭。必要时可开启防火墙规则，由程序通过 COM 为 Tailscale 地址范围和主机端口配置限定范围的 Windows 防火墙规则；
3. 在控制端选择目标电脑，首次连接时比对双方显示的 SHA-256 指纹，确认后由控制端本地固定该指纹；指纹变化时程序停止连接；
4. 在被控端批准请求；也可提前设置无人值守 PIN。可在应用或系统托盘结束会话，关闭远程访问可阻止新连接。

项目默认使用「每次询问」；主机和查看端都选择相应选项后，可将已批准设备的最长保留期设为 24 小时，授权从首次认证起算，不随重连延长，并绑定 tailnet、双方身份、主机指纹和授权级别。主机可按设备撤销，关闭远程访问、重置或移除 PIN 也会使既有授权失效。仅查看的批准不能升级为控制权限。

## 多显示器与窗口功能

README 与 1.1.0 Release 说明列出的多显示器能力包括：

- 在单个查看窗口内使用 2、3、4 分屏模板，拖动分隔线调整大小；
- 把选定的远程显示器拆成独立窗口，拖动窗口边缘时支持磁吸对齐；
- 将显示器徽章拖到分隔线上以插入到两个屏幕之间，拖到其他区域或双击以交换显示器位置，显示器编号保持不变；
- 按 F8 查找远程电脑上的活动窗口，并把其他显示器上或屏幕外的窗口移到当前查看的显示器，支持 View（跟随）与 Undo（撤销）；仅查看会话、安全桌面、管理员权限窗口和禁止捕获的窗口不在此功能范围内；
- 可选的 MttVDD 虚拟显示器驱动可为没有物理显示器的电脑提供桌面，但驱动需要单独在本地安装。

1.1.0 还增加了远程分辨率选择与「匹配查看端窗口」：在 15 秒内确认后为当前会话保留，断开连接时恢复原来的分辨率。若 Windows 无法通过 WDA_EXCLUDEFROMCAPTURE 将遮罩排除在捕获之外，主机隐私遮罩会按失败关闭处理。

## 隐私遮罩、剪贴板与文件传输

1.1.0 引入两项主机侧控制：

- **Host Privacy Curtain**：在主机安全设置中预先允许后，查看端可以在远程工作期间让被控电脑的实体显示器黑屏，远程画面继续工作；主机现场人员可按 Ctrl+Alt+Shift+Esc 解除遮罩。
- **Viewer Privacy Pause**：主机按 Ctrl+Alt+Shift+P 或点击托盘图标菜单，暂停画面、远程输入、剪贴板共享和文件传输；重新连接后仍保持暂停，直到主机明确恢复。

剪贴板同步在开启后支持双向文本和图片；从资源管理器复制文件时，程序会抑制附加的文本和图片格式，避免文件路径进入共享剪贴板。文件管理器支持查看端向主机发送文件，或从主机选择文件取回，单个普通文件上限为 10 GiB，通过单独的 TLS 1.3 连接传输；程序拒绝符号链接与重解析点，并在保存前校验 SHA-256。接收到文件不会自动运行。README 同时提示：授予控制权限后，查看端可发送文件并通过远程选择器取回文件，无需另行审批；不需要控制时应使用仅查看模式。

## 主机服务、权限与安全说明

TailnetDesk 在 Windows 服务模式下运行一个 LocalSystem 工作进程，用于在重启后仍能连接活动控制台。安装 Windows 服务后，针对已授权控制会话的 UAC 安全桌面远程控制默认开启，可在「设置 → 主机安全」中随时关闭；仅查看会话、剪贴板同步与文件传输在安全桌面上始终禁用。安装时若选择启用可选的 Ctrl+Alt+Del 策略，该电脑上的所有服务都会获得请求该组合键的能力，README 建议用户明确知悉后再开启。

项目的安全政策与 README 说明了以下保护方式：

- Tailscale 网络内点对点使用 TLS 1.3；首次使用通过可信渠道比对 SHA-256 指纹并固定（TOFU）；
- 主机默认不开启远程访问，新连接通常需要现场批准，或使用预先设置的无人值守 PIN；
- 主机身份材料与查看端凭据使用 Windows DPAPI 保存在本地；设置、受信任指纹和快捷操作缩略图保存在本机；
- 隐私遮罩、暂停、重启后重连等均需指定权限或操作；
- 项目声明不收集遥测、不运营外部中继；Tailscale 仍可能通过其 DERP 中继转发加密流量。

安全政策的「受支持版本」表截至访问日仍列 1.0.x，未列出当前最新版 1.1.0；安全报告邮箱为 shrimpdev001@gmail.com，要求不要在公开 issue 或 pull request 中提交敏感信息。上述安全与隐私说法均来自项目文档与官方站点，本文未做独立代码审计或攻击测试。

## 平台与安装条件

官方站点与 README 将 TailnetDesk 定位为 Windows 10/11 工具，同时运行的两端都需要安装 Tailscale 并登录同一 tailnet。官方站点的对比表将「支持 Windows 家庭版」「保持远程屏幕显示并共同查看」等列为与 Windows 自带远程桌面的差异；这类对比属于站点自述，本次未在 Windows 环境复核。

从源码构建需要 Windows x64、Rust 1.92+ 与 MSVC 工具链、Visual Studio C++ Build Tools、Windows SDK、WebView2、Node.js 22+ 与 npm，以及用于策略检查的 Python 3.11+；README 给出的流程包括安装依赖、运行 cargo test 与 npm run tauri -- build --bundles nsis，安装包生成在 target/release/bundle/nsis/。普通用户可直接使用官方站点的安装包进行安装或覆盖升级；README 也说明程序面向 Windows 10/11 电脑，不支持 macOS、Linux 或手机客户端，也不以音频播放或高速游戏串流为主要用途。

## 适用范围与核对说明

本文内容来自 TailnetDesk 仓库的 README、v1.1.0 Release 说明、CHANGELOG、SECURITY、GitHub API 数据，以及 shrimpdev.win 的中英文产品页。项目仍处于早期：创建于 2026 年 12 月 18 日，截至 2026 年 12 月 24 日的 GitHub 数据为 24 stars、4 forks、0 个未关闭 issue；项目自述的功能、安全属性和官方站点对比均由维护者提供，本文未安装 Windows 客户端，也未实测远程连接、多显示器排布、F8 移窗、剪贴板、文件传输、UAC 操作、虚拟显示器或隐私遮罩。

项目的远程控制能力需要在已授权设备上使用。使用前应确认 Tailscale 网络成员、被控端「允许远程访问」状态、UAC 远程控制设置、可选的 Ctrl+Alt+Del 策略以及文件接收目录，并关注安全政策对受支持版本的更新。

## 获取与参考

- 仓库：https://github.com/shrimpdev-win/tailnet-desk
- 最新 Release：https://github.com/shrimpdev-win/tailnet-desk/releases/tag/v1.1.0
- README：https://github.com/shrimpdev-win/tailnet-desk/blob/main/README.md
- 安全政策：https://github.com/shrimpdev-win/tailnet-desk/blob/main/SECURITY.md
- 更新日志：https://github.com/shrimpdev-win/tailnet-desk/blob/main/CHANGELOG.md
- 官方中文页面：https://shrimpdev.win/zh/programs/tailnet-desk/
- 官方英文页面：https://shrimpdev.win/en/programs/tailnet-desk/
- 许可证（GPL-3.0-only）：https://github.com/shrimpdev-win/tailnet-desk/blob/main/LICENSE

> 来源说明：本文依据 TailnetDesk 仓库在 2026 年 12 月 24 日可见的 README、v1.1.0 Release 说明、CHANGELOG、SECURITY、GitHub API 数据，以及 shrimpdev.win 的中英文产品页面撰写，资料截至 2026-12-24；涉及版本为 v1.1.0，GitHub Release 发布于 2026-12-18 UTC，官方中文站点显示为 2026 年 12 月 19 日。项目较新，文中功能、安全机制与限制均来自项目文档和站点自述，本次未安装或运行 Windows 客户端，未验证实际下载包、远程会话、多显示器、文件传输、UAC 与隐私功能，也未独立审计代码。功能、版本与支持策略以项目方最新发布为准。
