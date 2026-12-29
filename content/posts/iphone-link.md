---
title: "iPhone Link：原生投屏与控制"
summary: "iPhone Link 是 kelvindaniyar 以 GPL-3.0 开源的 Windows 客户端，可通过 USB 或 Wi-Fi 将 iPhone 画面投到桌面；iOS 27+ 支持鼠标键盘控制与 48 kHz 音频，iOS 17–26 仅支持 AirPlay 观看与收听。v5.1.0 还加入 LocalSend 双向文件传输与 Universal Clipboard。本文记录版本、安装包、功能边界与许可。"
date: 2026-12-29T23:25:00+08:00
tags: ["iPhone", "Windows", "开源"]
accent: "moss"
pinned: false
draft: false
---

> Your iPhone screen, native on Windows.
>
> ——iPhone Link 官网首页

iPhone Link 是一个把 iPhone 画面接入 Windows 桌面、并从桌面反向操作 iPhone 的客户端，由 GitHub 用户 `kelvindaniyar` 维护，源码以 GPL-3.0 发布。项目同时提供安装程序和便携 ZIP；其 README 将 v5.1.0 描述为“纯原生 Rust”，并给出了一套与旧版 WebView2 实现对照的资源占用数据。本文记录该项目的版本状态、设备支持范围、v5.1.0 的功能变化，以及仓库、发布包和官网声明之间需要留意的边界，资料截至 2026 年 12 月 29 日。

## 项目与版本

GitHub 仓库位于 `github.com/kelvindaniyar/iphone-link`，官网与文档在 `kelvindaniyar.github.io/iphone-link/`。截至 2026 年 12 月 29 日，GitHub API 显示仓库获得 332 个星标、39 个复刻、18 个未关闭 issue，使用 GPL-3.0 许可证；默认分支为 `main`。项目在 2026 年 10 月 25 日创建，最近一次代码推送在 12 月 17 日。

当前最新 Release 为 v5.1.0，发布于 2026 年 12 月 17 日。GitHub Release 列出两个资产：安装程序 `iPhone-Link-v5.1.0-Setup.exe`（55,308,936 字节，约 52.75 MiB），以及原生 Rust 便携包 `iPhone-Link-Win64-Native-Rust-v5.1.0.zip`（11,511,108 字节，约 10.98 MiB）。README 另列出独立的 `iPhone Link.exe`（28,393,984 字节，约 27.08 MiB）及其 SHA-256。项目此前已发布 v4.0.0、v5.0.0、v5.0.1 和 v5.0.2 等版本。

## 平台支持与设备边界

README 写明该项目面向 Windows 10/11 64 位系统，设备侧支持分为两层：

- **iOS 27 及以上**：支持 USB 与 Wi-Fi 下的 60 FPS 镜像，并可用鼠标、键盘和触控板反向控制 iPhone；支持最高 48 kHz 的音频传输。触控板速度可调范围为 30%–200%。
- **iOS 17–26**：仅能作为内置 AirPlay 接收端观看 H.264 画面和收听 AAC 音频，**不支持**鼠标、键盘或触控板控制。

作者给出的实测设备为 iPhone 17 Pro（iOS 27.2）和 iPhone 11 Pro Max（iOS 27.2.1）。这些兼容性结论来自项目 README；随着 iOS 更新，实际可用性可能变化。Windows 安装程序还声称会一并处理 Apple USB 驱动、HEVC 解码和防火墙规则，便携 ZIP 则不经过安装流程。

## v5.1.0 的功能变化

v5.1.0 的发布说明把这一版的改动集中在音视频、文件传输和便捷操作上：

- **48 kHz 音频**：通过 CoreDevice 和 WASAPI 采集声音，支持 USB 与 Wi-Fi；提供静音、跟随 Windows 音量和切回 iPhone 扬声器等操作。README 明确说明音频不依赖蓝牙，蓝牙只作为手动备用输入。
- **内置 LocalSend**：两台设备可以互传文件，支持拖放、Quick Save、保存文件夹、进度、速度和剩余时间显示，以及可选的 PIN 和会话历史；传输使用 TLS 1.3 与双向认证。
- **Universal Clipboard**：在 Windows 与 iPhone 之间同步文本、图片和 Share Sheet 链接，不需要在 iPhone 上安装配套应用，也不要求配置快捷指令。
- **快捷键与辅助功能**：提供 13 个快捷键，包括 Home/Recent Apps、解锁、锁定、旋转、静音、Stealth Dim、全屏、复制粘贴等；设置解锁 PIN 保存在 Windows DPAPI 中。

项目宣称这些功能都在本机执行，并避免使用 WebView2、Python 或 PowerShell 运行时。需要区分的是：v5.1.0 的发布物和 README 中的这一描述，与仓库历史文件不是同一概念——仓库仍保留旧版 Python 客户端 `handset/`、`.bat` 启动脚本以及部分 `.ps1` 构建脚本，不能据此认为整个仓库不含 Python 或 PowerShell 代码。

## 性能数据与实现

项目采用 Rust 与 Slint 构建界面，README 称 v5.1.0 只运行一个进程、没有子窗口；在作者的对比测试中，v4.0.0 的 WebView2 版本需要 6–8 个进程、约 210–290 MB 内存，而 v5.1.0 空闲时约 45 MB 内存、待机 CPU 低于 1.5%。同一表格还列出了 v5.1.0 的 60 FPS 控制、48 kHz 音频和 LocalSend。上述数字由维护者自行测量，本次没有在 Windows 或 iPhone 上复现。

在架构与上游来源上，README 致谢了 `teyboxv1/pane-iphone-mirror-windows`、`jkcoxson/idevice` 和 `doronz88/pymobiledevice3`。仓库除桌面客户端外，还包含 GitHub Pages 静态官网、文档、旧版 Python 客户端、构建脚本和本地 crate；其中 `handset/` 与 v5.1.0 的原生 Rust 发布物并存，新旧实现的边界需要在阅读源码时区分。许可证为 GPL-3.0，修改和再分发时需要遵守相应义务。

## 声明与核对说明

官网页面自称免费、无广告、无订阅和“100% 本地执行”，GitHub 页面与 README 也提供了 SHA-256 校验值。与此同时，有两点在存档时需要保留：

- 官网的下载计数显示 4,984 次以上，而本次查询时两个 Release 资产的下载计数分别为 1,505 和 429；两者统计口径不同，不能直接相加或互相印证。
- 官网、README 与 Release 中的功能、性能、兼容性和隐私表述均来自项目方，本次没有下载安装、连接 iPhone、发送文件或测试剪贴板；iOS 27 下的控制、Windows 驱动/防火墙改动和 LocalSend 行为也未实机验证。

## 获取与参考

- GitHub 仓库：https://github.com/kelvindaniyar/iphone-link
- 最新 Release：https://github.com/kelvindaniyar/iphone-link/releases/latest
- README：https://github.com/kelvindaniyar/iphone-link/blob/main/README.md
- 许可证：https://github.com/kelvindaniyar/iphone-link/blob/main/LICENSE
- 官网：https://kelvindaniyar.github.io/iphone-link/
- 上游项目：https://github.com/teyboxv1/pane-iphone-mirror-windows 、https://github.com/jkcoxson/idevice 、https://github.com/doronz88/pymobiledevice3

**来源说明：** 本文依据 `kelvindaniyar/iphone-link` 仓库在 2026 年 12 月 29 日可见的 README、LICENSE、GitHub API 数据、v5.1.0 Release 说明与资产信息，以及项目官网和文档摘要撰写，资料截至 2026 年 12 月 29 日。涉及版本为 v5.1.0。性能、设备兼容、资源占用和下载次数均为项目方公开信息，本次未安装、未连接 iPhone，也未独立测试或审计代码；许可证与功能以仓库及 Release 的最新内容为准。
