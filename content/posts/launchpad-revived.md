---
title: "Launchpad Revived：独立重建的启动台"
summary: "Launchpad Revived 是从 macOS 26 beta 的 Dock 二进制中提取并重建 Launchpad 的社区项目，以独立应用恢复原版动画、文件夹、搜索与手势，且无需关闭 SIP 或修改系统 Dock。本文记录其实现、1.0.2 版本、构建与签名、许可以及 Apple 原始资源的使用边界。"
date: 2026-12-28T21:42:00+08:00
tags: ["macOS", "桌面", "系统"]
accent: "cobalt"
pinned: false
draft: false
---

> Bring back the familiar Launchpad experience in a standalone Mac app, built with agentic coding through static recompilation of the original macOS Launchpad implementation.

——Launchpad Revived 仓库 README

在 macOS 26 Tahoe 中，Apple 不再沿用旧版 Launchpad 的应用启动界面；Macworld 等媒体记录了入口被 Spotlight 的 Apps 界面替代后的变化（[Macworld](https://www.macworld.com/article/2830963)）。社区项目 **Launchpad Revived** 尝试恢复这一界面：它不是修改系统 Dock 的补丁，而是把 Apple 原有实现提取出来，重建为一个名为 Launchpad 的独立 macOS 应用。

项目仓库位于 [nfzerox/LaunchpadRevived](https://github.com/nfzerox/LaunchpadRevived)，2025 年 9 月创建，当前以 Objective-C 为主，README 将其描述为「社区项目，与 Apple 无关」。截至 2026 年 12 月 28 日，仓库记录 323 个星标、15 个复刻、3 个未关闭 issue 与 PR，共 44 次提交；仓库根目录没有 LICENSE 文件。最新正式发布为 1.0.2（2026 年 12 月 26 日），只提供一个 `Launchpad.zip`，大小 4,183,521 字节，当日页面显示下载 541 次；前一版 1.0 发布于 2026 年 12 月 25 日，下载 18 次。

## 实现方式

项目的 [构建与复现说明](https://github.com/nfzerox/LaunchpadRevived/blob/main/Launchpad/Bringup/REPRODUCTION.md) 给出了当前路线的完整步骤。实现以 macOS 26.0 beta 3 的 `Dock.app/Contents/MacOS/Dock` 为输入，针对其中的 x86_64 切片，使用 Ghidra 12.1.2 做反编译和类提取；说明中记录了 20,471 个函数、397 个类，并整理出 97 个与 Launchpad 相关的类。仓库还保存 Ghidra 的预提取资料、类元数据与界面资源，随后生成并编译独立的 Xcode 工程，产物使用 `com.mac.launchpad` 作为 bundle ID。

应用保留了 README 所列的原版行为：应用图标网格、文件夹、即时搜索、拖放、应用卸载、触控板五指挥捏、F4 键和 Hot Corners 唤出。复现说明还列出了实现细节：五指挥捏通过 `MultitouchSupport.framework` 接入，搜索与删除确认在应用进程内绘制，窗口与壁纸状态存于独立的 SQLite 数据库 `~/Library/Application Support/LaunchpadRevived/db`，不改写系统 Dock 的数据库。安装包同时附带一份 [苹果支持页面的快捷方式](https://support.apple.com/102445#openanyway)，用于处理 Gatekeeper 的首次打开提示。

为了避免因系统版本推断兼容性，本文只记录公开的构建配置：Xcode 工程的部署目标为 macOS 15.0，构建产物同时支持 arm64 与 x86_64；复现说明记录作者使用 Xcode 27.3、macOS 27.3.1（arm64）进行测试，并通过 `xcode-27` 的 GitHub Actions runner 自动构建。README 的 FAQ 分别讨论了 macOS Golden Gate 与 macOS Tahoe 的窗口圆角、侧边栏设置。本次没有在 macOS 上安装应用，也没有运行项目提供的 `--test-interactions` 交互测试。

## 构建、发布与签名

仓库的 GitHub Actions 工作流在带版本号的标签或 main 分支变更时运行，先计算版本号，再调用 `package-release.py --universal` 打包，最后以 GitHub Release 发布。打包脚本会分别签名应用与仓库内的卸载辅助工具，再校验签名、生成 ZIP 并测试压缩包完整性。发布包中强制包含 `Launchpad.app` 与「How to Open Launchpad.webloc」。

这里有几处需要与功能描述区分的安全边界：

- **签名身份被提交在仓库里。** `Launchpad/Bringup/signing/` 下包含 `Identity.p12`、`Identity.cer`、`Identity.plist` 和一个密码文本文件。签名脚本默认的 `--signing-identity auto` 会直接使用这一身份；工作流只有在配置了 `SIGNING_CERT_P12`、`SIGNING_IDENTITY` 等 Secrets 时才改用外部证书。由于本次没有成功下载并解包 1.0.2 的安装包，无法确认该 Release 最终使用了哪个身份。
- 签名脚本中的稳定指定要求主要绑定 bundle ID `com.mac.launchpad`，项目注释称这样做是为了让辅助功能权限与卸载 helper 的信任在重新构建后继续有效。若发布包使用仓库中公开的签名材料，该签名只能证明「来自同一构建脚本」而不能充当 Apple 公证或可信开发者凭证。
- 工程的 `ENABLE_APP_SANDBOX` 与 `ENABLE_HARDENED_RUNTIME` 均设为 `NO`，工作流中也没有看到公证（notarization）步骤。项目包含一个需要用户一次性授权的卸载辅助工具；这类组件在给予授权前应单独评估。
- 仓库与发布页没有给出威胁模型、隐私说明或独立的代码审计。应用使用私有框架和原始 Apple 界面资源，出现系统更新兼容问题并不意外。

## 许可与资源边界

该仓库应被视为「源码公开的社区项目」，而不是可以直接套用开源许可的项目。根目录没有 LICENSE；README 只声明与 Apple 无关，并没有给出代码、反编译产物或 Apple 原始二进制资源的再分发授权。仓库实际上提交了 `Dock.app`（公开说明称其中 Dock 二进制约 10.7 MB）和 `Launchpad.app` 的界面文件、图标与本地化资源，以及从 Apple 二进制提取的代码。这些内容的权利仍属于 Apple 或原权利人；在美国等司法辖区，规避技术措施与再分发 Apple 组件的合法性还取决于具体情形。本文只陈述仓库公开状态，不构成法律意见。

项目的发布说明称 1.0 已不需要关闭 SIP 或修改系统 Dock；当前 README 仍作此说明。相对于早期需要改动系统 Dock 的路线，这是一个重要的产品边界变化。但它也意味着应用会把逆向得到的 Apple 实现作为独立进程运行，用户仍应把兼容性、稳定性和授权风险视为未解决的问题。

## 社区反馈与当前状态

截至访问日，开放的 [#23](https://github.com/nfzerox/LaunchpadRevived/issues/23) 报告「从其他桌面打开 Launchpad 总会切回第一个桌面」；[#24](https://github.com/nfzerox/LaunchpadRevived/issues/24) 是致谢；另有一个开放的 PR [#22](https://github.com/nfzerox/LaunchpadRevived/pull/22)。更早的 issue 中可见 macOS 27、macOS 26.4、SIP 与 Liquid Glass 等兼容性讨论，以及旧项目名称 Launchbad/GlowTool 的痕迹；这些历史记录说明项目经历过路线调整，并不等同于当前版本的已验证功能列表。

对于仍在使用原版 Launchpad 习惯的用户，这个项目提供了一个可查看源码的独立实现样本。但「能恢复界面」不等于「可以直接用于重要工作环境」：签名材料公开、无沙箱、无公证、没有总体许可，且依赖 Apple 的原始二进制和资源，这些都应在安装前了解。是否使用、如何取得授权，以及如何隔离测试环境，需要由使用者自行判断。

## 获取与参考

- 仓库：[https://github.com/nfzerox/LaunchpadRevived](https://github.com/nfzerox/LaunchpadRevived)
- 最新 Release 1.0.2：[https://github.com/nfzerox/LaunchpadRevived/releases/tag/1.0.2](https://github.com/nfzerox/LaunchpadRevived/releases/tag/1.0.2)
- README：[https://github.com/nfzerox/LaunchpadRevived/blob/main/README.md](https://github.com/nfzerox/LaunchpadRevived/blob/main/README.md)
- 构建与复现说明：[Launchpad/Bringup/REPRODUCTION.md](https://github.com/nfzerox/LaunchpadRevived/blob/main/Launchpad/Bringup/REPRODUCTION.md)
- 打包脚本：[package-release.py](https://github.com/nfzerox/LaunchpadRevived/blob/main/Launchpad/Bringup/scripts/package-release.py)
- 签名脚本：[sign-app.py](https://github.com/nfzerox/LaunchpadRevived/blob/main/Launchpad/Bringup/scripts/sign-app.py)
- 工作流：[build.yml](https://github.com/nfzerox/LaunchpadRevived/blob/main/.github/workflows/build.yml)
- 旧版项目（名称保留在部分 issue 中）：[nfzerox/launchbad-revived](https://github.com/nfzerox/launchbad-revived)
- 外部背景：Macworld《[Where is Launchpad in macOS Tahoe? How to find your apps](https://www.macworld.com/article/2830963)》、MacObserver《[Why you can’t restore Launchpad in macOS 26 anymore](https://www.macobserver.com/news/why-you-cant-restore-launchpad-in-macos-26-anymore/)》

来源说明：本文依据 `nfzerox/LaunchpadRevived` 仓库在 2026 年 12 月 28 日可见的 README、GitHub API、Release 1.0/1.0.2 页面、`REPRODUCTION.md`、Xcode 工程设置、打包/签名/工作流脚本及部分公开 issue 标题撰写；资料截至 2026-12-28。文章涉及 1.0.2 版本；星标、下载、issue 数量均为当日快照。1.0.2 的 ZIP 因本机网络超时未能完整下载，本次未安装、未运行、未测试其功能，也未独立审查源码、验证签名、测试兼容性或核实 Apple 原始组件的再分发许可。