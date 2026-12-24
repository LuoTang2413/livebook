---
title: "KuKu Remote：开源远程控制工具"
summary: "KuKu Remote 是采用 AGPL-3.0 许可证的开源跨平台远程控制工具，支持 Windows、macOS、Linux、Android、iOS/iPadOS 与浏览器；中继服务 kuku-relay 采用 MIT 许可证。官网的 yc.kukuvm.com 是中国镜像，客户端、受控端与中继开源，但托管式 KuKu Cloud 控制面与 KuKuVM 引擎仍为闭源。"
date: 2026-12-24T20:10:00+08:00
tags: ["工具", "开源", "远程控制"]
accent: "moss"
pinned: false
draft: false
---

> Remote control that feels local.

KuKu Remote 是 GitHub 用户 kukuvm 维护的跨平台远程控制工具。项目 README 将 remote.kukuvm.com 标为主站、yc.kukuvm.com 标为中国镜像；本文记录站点结构、公开版本、开源范围与使用边界，资料截至 2026 年 12 月 24 日。

## 项目结构与开源范围

项目主要仓库为 kukuvm/kuku-remote 与 kukuvm/kuku-relay。截至 2026 年 12 月 24 日的 GitHub API 数据，kuku-remote 使用 AGPL-3.0 许可证，记录 1,753 stars、210 forks、5 个未关闭 issue；kuku-relay 使用 MIT 许可证，记录 55 stars、32 forks、0 个未关闭 issue。GitHub 账号 kukuvm 创建于 2026 年 11 月 26 日。

README 的 Scope 将源码范围写为：所有客户端、受控端（controlled agent）、独立中继与加密协议 crate 均开源；托管式 KuKu Cloud 控制面与 macOS KuKuVM 引擎仍为闭源。官网页面以「100% open-source & auditable」作为概括表述，具体范围应以 README 的上述说明为准。

## 主要能力与版本形态

README 的 Editions 表列出了完整版、Lite 版、Android、iOS/iPadOS、Web Controller、CLI/agent 与 HarmonyOS NEXT 预览等多个形态。

- **Full**：面向 Windows 10/11、macOS 12.3 及以上、Linux x64/ARM64，支持实时远控与硬件编码；README 与官网文档将最高 144 fps 列为性能口径。
- **Lite**：面向 Windows 7 SP1–11、macOS 11 及以上、Linux glibc 2.28 及以上，是 CPU 版的屏幕共享客户端，不内置受控端，不能开启远程控制。
- **Android**：分为完整版、控制端与受控端三个 APK；屏幕共享要求 Android 10（API 29）及以上、arm64-v8a。
- **iOS/iPadOS**：仅作为控制端，README 标注 iOS 14 及以上；官网下载页将未签名 IPA 标为 iOS/iPadOS 15 及以上，两处要求不一致。
- **Web Controller**：通过浏览器访问 web-remote.kukuvm.com，不需要安装客户端。
- **CLI/agent 与 HarmonyOS NEXT**：CLI 可在 Linux/macOS 上以无界面方式运行，提供远程终端、文件传输、stdio MCP 网关与自动化接口，源码安装要求 Node.js 22 及以上；HarmonyOS NEXT 目前为预览源码，README 注明仅供开发者使用。

项目文档列出的安全机制包括：控制与视频通道分离；使用 X25519、HKDF-SHA256 与 ChaCha20-Poly1305 的端到端加密；Ed25519 主机固定；受控端屏幕上的连接提示；应用锁；OTA 签名与 GitHub Artifact Attestations。以上均为项目自述，本文未进行独立审计或攻击测试。

## 站点呈现与版本状态

yc.kukuvm.com 当前页面包含中文等 10 种语言入口、产品导航、远程控制功能展示、开源与自建说明、下载按钮及公告栏。首页 HTML 的默认徽标、SoftwareApplication 结构化数据与更新日志页均将版本写为 v0.1.9.018；更新日志页将 v0.1.9.018 标为 Latest，日期为 2026-12-04。

但页面内嵌的 RemotePortal 客户端会从 control-remote.kukuvm.com 请求 `/v1/site/bootstrap` 等公开接口。使用浏览器实际渲染页面后，首页徽标显示 v0.1.9.039，顶部公告栏显示 KuKuVM v0.1.9.028 的发布信息；下载按钮 `/dl/kuku-remote/win-x64` 也重定向到 `downloads.kukuvm.com/remote/v0.1.9.039/` 下的安装包。可以确认 v0.1.9.018 是未执行脚本时的静态回退值，而不是当前下载版本的准确标注。

GitHub 上，kuku-remote 与 kuku-relay 的最新 Release 均为 v0.1.9.039，发布时间分别为 2026-12-24T04:51Z 与 2026-12-24T05:10Z；kuku-remote 的 Release 列表顶部连续排列 v0.1.9.037 至 v0.1.9.039。bootstrap 数据中另有 KuKuVM 的 release 字段，版本为 0.1.9.028，发布日期为 2026-12-21；它与 KuKu Remote 的版本号需要分开阅读。

## 许可、费用与隐私边界

客户端采用 AGPL-3.0，独立中继 kuku-relay 采用 MIT。README 说明，自建中继模式下可使用自有的 relay 与控制端点，并通过访问密钥连接，不需要托管控制面的账号；文档页写明局域网与 P2P 打洞直连永久免费，智能中继按 100 MiB = 1.00 Point 的 BPU 规则计量。本文未登录控制中心，未核对完整价格、赠送额度与商业条款。

隐私方面，所检查的首页、下载页、文档、自建页、安全页与更新日志页均未出现隐私政策或服务条款链接。首页 HTML 含 Umami 统计配置，默认启用（enabled: true，脚本地址为 trail.cpu.do，cn_skip_overseas_trackers 为 true）；公开 bootstrap 的 featureFlags 中 enableTelemetry 为 true。项目文档称客户端遥测可关闭，但本次未安装客户端，未验证其实际行为。处理敏感屏幕内容前，应自行检查客户端设置并确认适用的数据说明。

## 适用范围与已知限制

- 项目账号创建于 2026 年 11 月 26 日，两个主要仓库分别创建于 11 月 26 日与 28 日，属于早期项目；截至 2026 年 12 月 24 日，kuku-remote 有 5 个未关闭 issue，维护与发布节奏较快。
- README、下载页与结构化数据在 iOS、Android 及桌面最低系统版本上存在口径差异；安装前应以具体 Release 说明和安装包信息为准。
- 官网下载页列出的 iOS 版本为未签名 IPA，需要用户自行签名；Android 端有多个 APK 变体；本次查看的页面未见 App Store 或 Google Play 链接。
- 加密、硬件编码、最高 144 fps、Artifact Attestations 与下载完整性等内容均为项目自述或由项目提供，本文未做独立验证，也未测试实际延迟、清晰度或跨网络可用性。
- yc.kukuvm.com 的静态 HTML 版本默认值落后于公开 API 与下载端点；在动态内容加载失败时，页面显示的信息可能与实际发布版本不一致。

## 获取与参考

- 中国镜像首页：https://yc.kukuvm.com/
- 主站：https://remote.kukuvm.com/
- Web Controller：https://web-remote.kukuvm.com/
- 下载页：https://yc.kukuvm.com/downloads/
- 文档与 FAQ：https://yc.kukuvm.com/docs/
- 自建中继说明：https://yc.kukuvm.com/self-host/
- 安全页：https://yc.kukuvm.com/security/
- kuku-remote 仓库：https://github.com/kukuvm/kuku-remote
- kuku-relay 仓库：https://github.com/kukuvm/kuku-relay
- kuku-remote 最新发布：https://github.com/kukuvm/kuku-remote/releases/latest
- kuku-relay 最新发布：https://github.com/kukuvm/kuku-relay/releases/latest

> 来源说明：本文依据 yc.kukuvm.com 与 remote.kukuvm.com 的公开页面（首页、下载、文档、自建、安全、更新日志）、页面公开 API 输出、GitHub 仓库 kukuvm/kuku-remote 与 kukuvm/kuku-relay 的 README、Release 与 API 数据，以及浏览器渲染结果撰写，资料截至 2026-12-24；涉及版本包括 kuku-remote / kuku-relay v0.1.9.039、KuKuVM v0.1.9.028 与站点静态回退版本 0.1.9.018。本文未安装或运行客户端，未测试远程控制、加密、硬件编码、Artifact Attestations 与云端计费，也未独立审计其隐私与安全声明。
