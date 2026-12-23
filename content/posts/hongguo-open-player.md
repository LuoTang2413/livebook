---
title: "Hongguo Open Player：红果短剧桌面端"
summary: "一款基于 Electron 的桌面客户端，可在 macOS 与 Windows 上浏览红果短剧、切换全季、显示弹幕并记忆播放进度，无需安卓模拟器；内容来源、许可证与使用边界需另行确认。"
date: 2026-12-23T23:58:00+08:00
tags: ["工具", "开源", "短剧"]
accent: "ember"
pinned: false
draft: false
---

> 项目以「无需安装安卓模拟器」为卖点；README 的架构说明显示，其桌面端实际采用 Electron 桌面窗口、Node.js / Express 本地服务与 Vue 界面。

红果开源播放器（Hongguo Open Player）是一个面向 macOS 与 Windows 的红果短剧桌面客户端，仓库位于 `github.com/zfdang/hongguo-open-player`。截至 2026 年 12 月 23 日，GitHub API 显示仓库创建于 2026 年 10 月 27 日，采用 JavaScript，拥有 617 stars、107 forks、4 watchers 和 1 个未关闭 issue；最新正式版本为 2026 年 12 月 21 日发布的 v1.17.0，默认分支在 12 月 22 日仍有新提交。

## 项目定位与版本状态

项目由 GitHub 用户 `zfdang` 维护。贡献者接口返回的前几位中，`zfdang` 有 180 次提交，另有四名贡献者各 1 次提交。README 将软件描述为红果短剧的跨平台桌面播放客户端，强调无需安卓模拟器，内置流媒体解密与本地代理，提供剧目检索、演员与作品浏览、沉浸式观影和本地进度记忆。

v1.17.0 的 Release 资产覆盖两个平台：macOS 提供 Apple Silicon 与 Intel 两种架构的 DMG 与 ZIP，Windows 提供 x64 的安装向导版、单文件便携版与 ZIP；另有 `SHA256SUMS.txt`。安装包体积在 117 MB 至 166 MB 之间。v1.17.0 的更新说明主要记录了增加季名在标题前部、中部和末尾时的识别与排序支持。

## 平台与安装

- macOS：支持 Apple Silicon（M1 至 M4）与 Intel，提供 DMG 与 ZIP；
- Windows：支持 x64，提供 `setup.exe`、`portable.exe` 与 ZIP；
- 桌面端由 Electron 构建，并依赖 Node.js / Express 本地服务与 Vue 界面，并非没有运行时的纯原生界面；
- 官方 Releases 中的 macOS 安装包未使用 Apple 开发者证书签名和公证。README 提示，系统可能因此阻止打开并显示「应用已损坏」；文档给出的 `xattr` 命令会移除下载隔离标记，属于绕过部分安全检查的操作，只应对确认来源可信的文件使用；
- 项目还提供 Web 模式，`npm start` 后浏览器访问 `127.0.0.1:8899`，以及 `npm run app` 启动桌面端、`npm run build:mac`、`npm run build:win` 等打包命令。

## 主要功能

项目 README 与 Release 说明列出的功能包括：

- 索引与检索：热门榜单、分类浏览、按剧名、演员或题材搜索，保存最近 10 条搜索记录；
- 剧集播放：分集选择、上一集与下一集、自动连播，支持多季剧目的系列聚合与全集切换；
- 演员与作品：剧星榜、演员主页、参演作品列表；
- 观看体验：弹幕开关与行数、速度、不透明度调节，16:9 与 9:16 画幅适配，全屏与选集侧栏；
- 本地记录：观看历史、当前集数与精确秒数、收藏书架；
- 播放恢复：进度连续 8 秒不推进且缓冲不再增长时，自动刷新码流并从停滞位置续播，每集最多重试 2 次；
- 快捷键：空格 / K 播放暂停，方向键与 PageUp / PageDown 快退或切集，F 或双击全屏，J 切换选集侧栏，M 静音；
- 连拍截图：按 P 保存当前帧和前后各 5 帧原分辨率 JPG，保存到系统「图片」目录下的 `hongguo` 文件夹。

Release 说明同时写明「免手机登录，突破网页试看限制，整部 80~100+ 集无缝畅播」。这属于项目自述的功能定位；本项目不是红果官方客户端，相关内容的使用是否符合上游平台的用户协议与当地法律，需读者自行核对。

## 技术实现与本地数据

README 说明，当前实现使用 Electron 桌面窗口、Node.js / Express 本地服务和 Vue 界面，观看历史、收藏与最近搜索保存在本地 JSON 文件中。项目依赖包含 `axios`、`express`、`mediabunny`、`openhongguo`、`tough-cookie`、`vue`，开发依赖为 `electron` 与 `electron-builder`。

播放侧包含两项与加密媒体处理相关的实现：

- 项目称使用基于 Spade-A 派生算法的 CENC-MP4 流式解密中间件，动态重写 MP4 容器，将 `sinf` 还原为 `avc1` 或 `hvc1`，并支持 HTTP Range 分片与 Seek；
- 对 ByteVC2 编码的片源，下载后边转码边播放；跳转到尚未转换的位置时需等待相应片段生成，不支持分片播放时回退到完整转换。

项目还通过匿名设备协议获取分集信息。README 的日志说明称，播放诊断日志记录接口域名、路径、HTTP 状态、耗时、正文长度、业务码和 `logid` 等字段，不记录 Cookie 值、签名或响应正文；匿名设备会话信息保存在本地。仓库中没有发现独立的隐私政策文件，相关数据流向仍应以源码和项目后续说明为准。

## 许可证、内容来源与使用限制

仓库的 LICENSE 文件正文为 GNU Affero General Public License v3.0，GitHub API 也将其识别为 AGPL-3.0；但 README 顶部的许可证徽章写为 GPL-3.0，`package.json` 的 `license` 字段写为 `GPL-3.0-only`，两者并不一致。实际使用、修改或分发前，需要先向项目维护者确认适用许可证。

README 的声明写明：项目仅供个人学习、多媒体流处理与跨平台桌面开发技术交流使用，不用于任何商业用途；短剧音视频数据与元信息实时请求自公开网络服务，项目不提供、不存储亦不分发音视频文件；如认为存在侵权，可通过 Issue 联系作者处理。

这些内容与功能涉及第三方短剧平台的服务条款、版权以及「突破试看限制」的合规性，具体责任由使用者承担。项目本身也提醒读者支持正版内容。

## 获取与参考

- 仓库：https://github.com/zfdang/hongguo-open-player
- Releases：https://github.com/zfdang/hongguo-open-player/releases
- 快速开始：https://github.com/zfdang/hongguo-open-player/blob/main/docs/%E5%BF%AB%E9%80%9F%E5%BC%80%E5%A7%8B.md
- 许可证：https://github.com/zfdang/hongguo-open-player/blob/main/LICENSE

> 来源说明：本文依据 Hongguo Open Player 的 GitHub 仓库 README、LICENSE、Release 说明、package.json、官方文档与 GitHub API 数据撰写，资料截至 2026 年 12 月 23 日；涉及版本为 v1.17.0。编辑未安装或运行该客户端，未验证其实际播放、解密、下载与上游平台的政策符合性；功能、接口、许可证与项目状态可能变化，请以官方最新信息为准。
