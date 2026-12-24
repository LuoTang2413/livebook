---
title: "CrossDesk：跨平台远程桌面"
summary: "CrossDesk 是采用 GPL-3.0 许可证的远程桌面软件，支持 Windows、macOS 与 Linux，并可由 iOS、Android、浏览器和终端连接。它基于 MiniRTC，连接优先使用 P2P、必要时经 TURN 中继，支持自托管信令与中继，以及经本地授权的 Agent / MCP 远程操作。本文记录其版本、平台支持、开源构成、隐私与自托管边界，资料截至 2026 年 12 月 24 日。"
date: 2026-12-24T20:55:00+08:00
tags: ["工具", "远程桌面", "开源"]
accent: "ink"
pinned: false
draft: false
---

> 面向未来的远程桌面。

——CrossDesk 官网首页标语

CrossDesk 是 GitHub 用户 kunkundi 维护的开源远程桌面项目，官网位于 crossdesk.cn，代码仓库为 github.com/kunkundi/crossdesk。官网首页将产品定位为“免费开源的跨平台远程桌面软件”，并写明可通过 MCP 用自然语言安排 AI 操作远程设备。本文依据 2026 年 12 月 24 日可见的官网、功能页、下载页、自托管页、隐私政策、代码签名政策，以及 GitHub 仓库的 README、最新 Release 与 API 数据整理而成。

## 项目与开源构成

CrossDesk 主仓库创建于 2023 年 11 月 20 日，采用 GPL-3.0 许可证，主要语言为 C++，默认分支为 dev。项目由 MiniRTC 提供实时音视频传输能力，另有两个独立仓库：

- **kunkundi/crossdesk**：桌面端、移动端、CLI 与 MCP 等，GPL-3.0-only；
- **kunkundi/crossdesk-server**：信令与 TURN 中继服务端，LGPL-3.0；
- **kunkundi/crossdesk-web-client**：基于 Web 的客户端，LGPL-3.0；
- **kunkundi/minirtc**：实时音视频传输引擎，LGPL-3.0。

截至 2026 年 12 月 24 日，GitHub API 显示主仓库有 14,816 个 stars、1,605 个 forks、301 个未关闭 issue，watchers 为 43；最近一次推送时间为 2026-12-24 11:23 UTC。贡献者列表前列为 kunkundi（2,552 次提交）、pzcn（20）、kaipol（15）、Altairpaca（11）、liuzhfang（11）等，维护高度集中于主要作者。主仓库最新 Release 为 v1.7.13-4-20261221，发布于 2026-12-20 21:41:59 UTC，包含 Windows x64/x86、macOS x64/arm64、Linux amd64/arm64 标准版与虚拟桌面版、Android arm64、iOS 未签名包等 13 个文件；服务端最新 Release 为 v1.1.59，发布于 2026-12-21。Web 客户端仓库没有 GitHub Release。

需要区分两个版本口径：官网下载页在访问日给出的安装包直链仍是 v1.7.9-1-20261209，而 GitHub 最新发布已是 v1.7.13-4-20261221；README 也明确说明其内容描述的是当前开发分支，随安装包提供的功能应以发行说明为准。官方 Windows 发布包的代码签名由 SignPath.io 提供、证书由 SignPath Foundation 提供，签名审批人为 kunkundi；这项政策只覆盖从该仓库构建的官方 Windows 发布包。

## 平台与客户端

README 与下载页列出的支持范围如下：

- **Windows**：Windows 10 及以上，x64 与 x86；提供安装包和便携 ZIP；
- **macOS**：macOS 13.0 及以上，Intel x64 与 Apple Silicon arm64 的 pkg；
- **Linux**：Ubuntu 20.04 及以上、glibc 2.31 基线，amd64 和 arm64 的 DEB；提供控制现有桌面的标准版与提供独立 Xfce 会话的虚拟桌面版；
- **iOS / iPadOS**：仅作为控制端，官网下载页要求 iOS / iPadOS 17.0 或更高；README 的开发分支写源码目标为 iOS 16.0+，App Store 的实际要求以商店列表为准；
- **Android**：仅作为控制端，arm64 APK；README 开发分支标注 Android 8.0 及以上；
- **Web 客户端**：仅作为控制端，被控电脑仍需运行 CrossDesk；控制端使用支持 WebRTC 的浏览器即可；
- **终端 CLI 与 MCP**：均标注为开发状态，当前只作为控制端；
- **HarmonyOS**：PC 端与控制端/被控端开发中，手机和平板仅作为控制端，README 说明实机与长会话验证仍在进行。

连接方式分为两种。**ID 模式**使用被控端显示的 9 位设备 ID 和连接密码，适合跨网络连接；临时访问时，被控端可生成带有效期和连接次数限制的临时密码，过期或被撤销只会阻止新连接，不会中断已建立的会话。**局域网直连**使用被控端的 IP 地址或主机名、端口与六位大小写敏感密码，默认端口为 52888，可走 IPv4、IPv6 或域名，需要网络允许相应的 TCP 与 UDP 流量。桌面端、Android、iOS 与鸿蒙客户端支持直连；Web 客户端主要面向 ID 连接。

桌面客户端提供“仅观看”与“控制”两种会话权限，支持多显示器标签页、将显示器拆为独立窗口、远程分辨率切换、麦克风共享、键盘鼠标输入、音频、文本剪贴板和双向文件管理；具体能力随控制端平台、被控端版本及系统权限而变。移动端支持触控、多种鼠标模式、外接键鼠、显示器切换、文件与文本剪贴板，默认在切换应用时尝试使用画中画，并在画中画不可用时通过前台服务和通知维持连接。

## DeskHub、CLI 与 MCP

**DeskHub** 是桌面墙功能：在一个窗口内预览多台远程桌面，按分组管理设备，点击预览放大并接管，批量执行连接、断开、静音和文件分发，并可设置共享视频带宽上限。群控会把相同的坐标和按键发送给所有已连接设备，官方功能页明确提示：由于各设备屏幕尺寸不同，操作结果可能不同。

**终端 CLI** 名为 crossdesk-cli，其 9 位设备 ID 连接默认进入只读、静音模式，可在普通终端使用 ANSI 字符画面，在支持 Kitty 或 Sixel 的终端显示像素画面；支持选择显示器、画质、缩放、平移，并可切换到键鼠控制。安装需要 Node.js 22 或以上，通过 npm 获取 @chunkdash/crossdesk-cli，安装器会自动选择对应平台的原生程序。README 说明 CLI 当前不提供音频播放、文件传输和剪贴板同步，也不支持启用了可信设备限制的主机；被控端需要运行 CrossDesk 并有可捕获的图形会话。

**Agent / MCP** 允许把远程电脑接入 Codex 或 DeepSeek Harness 等工具：Agent 经本地监控面板选择设备并输入密码后，获得仅查看或控制授权，随后可使用截图、键鼠动作、文本剪贴板、文件浏览与传输、多显示器观察等工具。README 写明 MCP 服务最多支持 8 个并发设备会话；用户可以实时监看、暂停 Agent、手动接管或断开。窗口与无障碍操作取决于远端平台和权限，部分工具需要较新的被控端。官方功能页将 MCP 标为开发版，并说明其可用性取决于所使用的 AI 工具、远端版本与系统权限。

## 自托管、连接与加密

官方功能页写明 CrossDesk 基于 MiniRTC，支持 H.264 与 AV1 视频及硬件编解码，具体可用的 NVIDIA、VideoToolbox 等加速能力取决于硬件、操作系统与构建配置；连接优先尝试 P2P 直连，无法直连时会使用 TURN 中继。README 补充说明桌面端在双方支持时优先使用 H.265，失败后回退到 H.264，也可选择 H.264 或 AV1；部分平台支持 AV1 硬件编解码，此类细节以开发分支文档和实际版本为准。

自托管信令与 TURN 中继使用 crossdesk-server（LGPL-3.0），部署需要带 Docker Engine 与 Compose 插件的 Linux amd64 或 arm64 服务器。官方自托管指南要求从同一服务端 Release 下载 compose.yaml 与 env.example，配置两个不同的随机密钥、可持久化的数据与日志目录，并按需开放信令端口（默认 9099/TCP）、STUN/TURN 端口（默认 3478/TCP 与 UDP）和 TURN 媒体端口范围（默认 50000–60000/UDP）。控制端与被控端必须连接同一套服务；客户端需要信任部署使用的证书，证书需覆盖连接使用的域名或 IP。最新 Release 特别提示，升级前应确认证书的 SAN 包含连接地址，只有 CN 的证书需要重新签发。自托管 Web 客户端时，还需单独配置其信令地址。

隐私政策说明，远程会话内容优先在参与设备间直接传输，必要时通过配置的中继服务器转发；中继用于实时转发，不提供会话录像或文件归档。README 将“SRTP 媒体加密”列为部署能力之一；隐私政策同时说明自托管连接服务仍会按需访问 CrossDesk 项目提供的版本检查服务。本文未审计客户端、服务端或 MiniRTC 的加密实现，这些安全与隐私描述均来自项目文档。

## 隐私、代码签名与核对说明

CrossDesk 的 PRIVACY.md 更新日期为 2026 年 12 月 20 日。其披露的主要处理活动包括：为设备登记、验证权限、查询在线状态和建立连接而处理设备 ID、认证信息、在线状态、客户端版本与平台、设备关联记录及运行与安全日志；为 NAT 穿透和中继处理 IP、端口等网络信息；桌面、移动和命令行客户端为每个信令服务在本地保存随机诊断 ID，并在登录时随请求发送，用于关联故障日志。隐私政策明确写明未集成广告投放、广告追踪或用户行为分析，客户端不会主动上传诊断日志、崩溃报告或行为分析数据。

两个值得单独留意的细节是：第一，桌面端有一个默认关闭的“使用第三方网络时间”选项；启用后，客户端会在允许 ID 连接且未使用代理时向 time.txryan.com、rough.time.nl、roughtime.gnpk.zip 发送 Roughtime 请求，服务方可看到来源 IP，但请求不包含设备 ID、密码或会话内容。第二，客户端保存的数据按平台隔离：iOS 的凭据保存在系统钥匙串，且不同步到 iCloud 钥匙串；Android 的设备身份和已保存密码用 Keystore 加密，应用数据不纳入设备备份；远程画面预览在移动端默认关闭，需单独开启后才会为后续连接保存一张本机预览。自托管更换服务器后，设备登记、连接协商与中继数据由该服务器运营者处理；客户端本地保存的近期记录、设置和诊断信息仍需按应用内选项管理。

截至资料截止日，主仓库有 301 个未关闭 issue，项目处于高频发布阶段（最近四个版本集中在 2026-12-17 至 2026-12-20 UTC）；官网下载页的版本链接滞后于 GitHub 最新 Release。本文没有安装或运行 Windows、macOS、Linux、iOS、Android 客户端，也没有建立远程会话、验证自托管部署、测试 MCP/CLI、比较硬件编解码性能或检查代码签名与许可证文本；文中功能、平台、隐私与安全信息均为项目文档、更新日志和官方页面所载内容，不构成安全审计或使用效果验证。

## 获取与参考

- 官网：https://www.crossdesk.cn/
- 功能页：https://www.crossdesk.cn/features/
- 下载页：https://www.crossdesk.cn/download/
- 自托管指南：https://www.crossdesk.cn/self-hosting/
- 隐私政策：https://www.crossdesk.cn/privacy.html
- 代码签名政策：https://www.crossdesk.cn/code-signing-policy.html
- 主仓库：https://github.com/kunkundi/crossdesk
- 最新 Release：https://github.com/kunkundi/crossdesk/releases/tag/v1.7.13-4-20261221
- README：https://github.com/kunkundi/crossdesk/blob/dev/README.md
- 仓库隐私政策：https://github.com/kunkundi/crossdesk/blob/dev/PRIVACY.md
- 服务端仓库：https://github.com/kunkundi/crossdesk-server
- Web 客户端仓库：https://github.com/kunkundi/crossdesk-web-client
- MiniRTC：https://github.com/kunkundi/minirtc
- Web 客户端：https://web.crossdesk.cn/

> 来源说明：本文依据 crossdesk.cn 的首页、功能页、下载页、自托管指南、隐私政策与代码签名政策，以及 GitHub 上 kunkundi/crossdesk、kunkundi/crossdesk-server、kunkundi/crossdesk-web-client、kunkundi/minirtc 的 API 数据、README、PRIVACY.md 与最新 Release 说明撰写，资料截至 2026-12-24；涉及版本以 v1.7.13-4-20261221（发布日 2026-12-20 UTC）和服务端 v1.1.59 为参照。README 标注其内容描述当前开发分支，部分功能可能不在安装包中；官网下载页的直链页面仍显示 v1.7.9-1-20261209。本次未安装或运行任何客户端，未建立实际远程连接，未验证 MCP、CLI、硬件编解码、自托管部署、代码签名及隐私声明，也未独立审计源代码。具体版本、功能与安全信息以项目方最新发布与实际部署为准。