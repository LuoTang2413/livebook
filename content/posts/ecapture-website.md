---
title: "eCapture：内核级 TLS 明文捕获"
summary: "eCapture 官网（ecapture.cc）提供基于 eBPF 的 TLS 明文捕获工具与图形分析界面 eCaptureQ 的文档和下载入口。该工具无需安装自定义 CA 或修改应用，在受支持的 Linux 与 Android 设备上观察 OpenSSL/BoringSSL、GoTLS 与 GnuTLS 流量；本文记录站点结构、版本状态、平台与权限要求及使用边界，资料截至 2026 年 12 月 23 日。"
date: 2026-12-23T23:15:00+08:00
tags: ["工具", "网络安全", "eBPF"]
accent: "ink"
pinned: false
draft: false
---

> Read requests and responses over TLS in real time. No custom CA. No application changes.

eCapture 网站位于 [ecapture.cc](https://ecapture.cc/)，页面标题为「eCapture 旁观者 - Kernel-level TLS plaintext capture with eBPF」。HTTP 响应头显示其最后修改时间为 2026 年 12 月 21 日 17:44:18 GMT。网站页脚标注：This website is licensed under the MIT License；Copyright © 2022 gojue；Maintained by CFC4N；Powered by Vue.js。

eCapture 的 GitHub 仓库（gojue/ecapture）与 eCaptureQ 仓库（gojue/ecaptureQ）均采用 Apache-2.0 许可证；站点页脚所写的 MIT 许可指向网站本身，并非这两个仓库的许可证。

## 站点结构

网站顶部分为四个主要栏目：

- **CLI capture**：eCapture 命令行工具的文档，包括 Overview、Getting Started、Core TLS Modules、Capture Modes、Advanced Usage、Architecture and Probe Development、Build, Testing, and Release 等章节；
- **eCaptureQ**：图形分析界面的文档，包括 Overview、Quick Start、Data Sources、Web Authentication、Interface Guide、Protocols & Details、Installation、FAQ 与在线演示入口；
- **Decryptor**：面向 SDK 集成的文档，涵盖 Go 与 C/C++ 接入、事件流与协议选项；
- **Download**：分别提供 eCapture CLI、eCaptureQ GUI 以及 eCapture 源码的下载入口。

站点首页展示 eBPF 捕获的三层示意（TLS secrets、数据包与内核事件）、三种探针的说明、一个可暂停/重置的交互演示，以及 eCapture CLI 与 eCaptureQ 的分工：前者负责在捕获主机上采集与解密，后者负责关联和查看消息。首页同时标注示例内容为 illustrative examples, not live traffic。

## eCapture 的采集方式

eCapture 被描述为基于 eBPF 的 TLS 明文捕获命令行工具。它不安装自定义 CA，也不修改目标应用代码，而是观察应用使用的 TLS 库与 Go TLS 实现。官网列出的三类探针为：

- **TLS**：适用于使用 OpenSSL 或 BoringSSL 的应用；
- **GoTLS**：适用于使用 Go 自带 TLS 实现的应用；
- **GnuTLS**：适用于链接 GnuTLS 的 Linux 应用。

eCapture v2.12.0 的文档说明，三个核心探针默认以 **text** 模式输出，并以 pcapng 数据源把单个网络接口的数据包与 TLS 密钥组合，重组 HTTP/1.x 与 HTTP/2 消息。除文本外，用户还可选择 **keylog**（保存 NSS 密钥日志）或 **pcapng**（将数据包与密钥保存到同一文件供 Wireshark 分析）；`--output` 用于指定终端、文件或 TCP 输出目标，`--keylogfile` 与 `--pcapfile` 指定对应的本地文件。

官网给出的基本示例是在受支持的捕获主机上运行 `sudo ecapture tls`，再以使用 OpenSSL 的 `curl` 发起请求。这些步骤属于官方文档示例，本文未在真机上执行。

## eCaptureQ 图形分析

eCaptureQ 将采集到的消息整理为可搜索、可关联的三栏视图，可按进程或协议筛选。Overview 说明：eCapture 在捕获主机上完成采集与 TLS 解密；eCaptureQ 通过 eCapture 的 `--stream-listen` WebSocket 接口连接数据源并显示消息，两者独立运行。

eCaptureQ 提供 Desktop 与 Web 两个版本，支持 Windows、Linux 与 macOS；两个版本共享分析界面并支持多个数据源。官方强调，eCaptureQ 的安装包不包含采集探针，eCapture 仍须运行在受支持的 Linux 或 Android 捕获环境。v1.2.0 文档还写明：

- Web 版默认在本机 `127.0.0.1:28257` 提供界面，采集器示例地址为 `ws://127.0.0.1:28256/`；eCapture v2.12.0 使用 `--stream-listen`，并采用 `ecapture.v2` WebSocket 协议；
- v1.2.0 新增原生 KEYLOG 与 PCAPNG 导出、采集器元数据、数据源编辑、重连与移除；
- macOS 桌面构建采用 ad-hoc 签名且未公证，文档给出的部署目标为 macOS 12；Windows 安装包需要 WebView2；Linux 桌面依赖 GTK4 与 WebKitGTK 6.0，面向 Ubuntu 24.04、Fedora 43 或更新的兼容环境；
- 文档说明没有 Android 或 iOS 版 eCaptureQ 的支持承诺。

## 平台与权限要求

eCapture 只能在受支持的 Linux 或 Android 捕获主机上运行。Getting Started 页给出的最低内核版本为：amd64（x86_64）4.18、arm64（aarch64）5.5、loong64（LoongArch64）6.6。Linux 包含全部三个 TLS 模块；Android 安装包提供 TLS（OpenSSL/BoringSSL）与 GoTLS。

文档要求内核支持 eBPF 与 uprobe；CO-RE 字节码使用 kernel BTF（通常位于 `/sys/kernel/btf/vmlinux`）。采集需要 root 或对应的 Linux capabilities：在 Linux 5.8 及以上，keylog 或显式 text-source 路径需要 `CAP_BPF`、`CAP_PERFMON`、`CAP_SYS_PTRACE`；原生 pcapng 或默认的基于数据包的文本模式还需 `CAP_NET_ADMIN` 以附加流量控制（TC）程序；在较早的受支持内核上则需要 `CAP_SYS_ADMIN`、`CAP_NET_ADMIN`。默认的文本路径与 pcapng 模式需要选择承载测试流量的网络接口，本地测试可用 `-i lo`。从源码构建还需要 Go、Clang/LLVM 及项目子模块。

## 版本与维护状态

站点首页在访问时仍标注 **v2.12.0 · NOVEMBER 2026**，并指向 eCaptureQ v1.2.0；eCaptureQ 的安装文档也以 v1.2.0（2026 年 11 月 21 日发布）为版本基线。

GitHub 上的最新稳定版本已更新为 eCapture **v2.12.2**（2026 年 12 月 19 日发布）与 eCaptureQ **v1.2.1**（2026 年 12 月 6 日发布）。截至 2026 年 12 月 23 日，GitHub API 显示 eCapture 仓库有 15,668 stars、1,671 forks、14 个未关闭 issue，eCaptureQ 仓库有 335 stars、26 forks、1 个未关闭 issue；两个仓库的许可证均为 Apache-2.0。官网首页、文档基线与 GitHub 最新版本之间存在版本差，阅读时应以文档注明的对应版本和 GitHub Release 为准。

## 使用边界与本次核对范围

eCapture 的官方文档把用途描述为检查请求与响应、排查加密连接故障，以及为获授权的安全分析收集证据。该工具会接触 TLS 明文、密钥日志与数据包，并需要提权或特定的 Linux capabilities；应在拥有明确授权且符合组织安全政策的设备和网络中使用，不应将其用于未经授权的流量截获。

本次存档通过桌面浏览器和命令行读取了 ecapture.cc 首页、Overview、Getting Started、Capture Modes、eCaptureQ Overview 与 Installation 等页面，并核对了 GitHub 仓库与 Release 元数据；未注册、未安装、未执行实际抓包，也未测试下载页的动态加载、在线演示或移动端布局。首页的版本标注、发布页内容和仓库数据均可能继续变化。

## 获取与参考

- 官网：https://ecapture.cc/
- 文档总览：https://ecapture.cc/en/overview/
- Getting Started：https://ecapture.cc/en/1-getting-started/
- Capture Modes：https://ecapture.cc/en/3-capture-modes/
- eCaptureQ 概览：https://ecapture.cc/q/en/
- eCaptureQ 安装：https://ecapture.cc/q/en/install/
- eCapture 仓库：https://github.com/gojue/ecapture
- eCaptureQ 仓库：https://github.com/gojue/ecaptureQ
- eCapture Releases：https://github.com/gojue/ecapture/releases
- eCaptureQ Releases：https://github.com/gojue/ecaptureQ/releases

> 来源说明：本文依据 ecapture.cc 首页、CLI 与 eCaptureQ 文档、eCapture 与 eCaptureQ 的 GitHub 仓库及 Release 元数据撰写，资料截至 2026 年 12 月 23 日；网站页面最后一次修改时间（Last-Modified）为 2026 年 12 月 21 日。本次未在真机上安装、授权或执行抓包，也未测试下载、在线演示或移动端；功能、版本、平台支持与许可证信息可能变化，请以官方最新页面与仓库为准。
