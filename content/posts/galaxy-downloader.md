---
title: "Galaxy Downloader：多平台下载工具"
summary: "Galaxy Downloader 是 bhwa233 维护的媒体下载项目：网页版支持从 Bilibili、抖音、小红书等平台解析并下载视频、音频与图文，另有独立的桌面客户端与 Docker 镜像。项目采用含商业使用限制的自定义许可证，不是 OSI 定义的开源许可证。"
date: 2026-12-23T23:45:00+08:00
tags: ["工具", "媒体下载", "存档"]
accent: "moss"
pinned: false
draft: false
---

> 官网首页提示：「不支持受版权保护、付费或仅限会员的内容。」

Galaxy Downloader 的仓库位于 `github.com/bhwa233/galaxy-downloader`，官网为 `downloader.bhwa233.com`。它将公开的媒体链接解析为可下载的视频、音频或图片，并额外提供独立的桌面客户端与 Docker 部署方式。本文依据仓库 README、LICENSE、Release、GitHub API 与官网页面整理，资料截至 2026 年 12 月 23 日。

## 项目识别与维护状态

仓库由 GitHub 用户 `bhwa233` 维护。官网首页当前的网页标题为 `sparkdownloader`，桌面下载页与仓库使用 `Galaxy Downloader` 这一名称；官网的 GitHub 链接仍指向上游旧路径 `lxw15337674/galaxy-downloader`，GitHub API 会将其重定向到 `bhwa233/galaxy-downloader`。网页版仓库与桌面客户端仓库彼此独立。

截至 2026 年 12 月 23 日，网页版仓库显示 1,265 stars、218 forks、5 watchers、0 个未关闭 issue；最近一次代码提交在 2026 年 12 月 18 日。最新正式 Release 为 `v6.3.2`（2026 年 11 月 19 日），主题是 Docker 部署，镜像支持 `linux/amd64` 与 `linux/arm64`；另有一个预发布版本 `v6.3.1`，用于提供 FFmpeg.wasm 对应源码。

## 支持范围与使用方式

网页版的操作流程为：复制媒体链接、粘贴到输入框、点击解析，然后按页面返回的结果选择下载视频、音频或图片；页面支持自动识别平台链接，并把下载历史保存在浏览器本地。界面提供简体中文、繁体中文、英文、日文、西班牙文和俄文六种语言。

README 的「当前平台支持」列出 23 项平台或来源，包括 Bilibili、Bilibili TV（仅音频）、抖音、Instagram、小红书、TikTok、X、Telegram、Threads、微信公众号、微博、Niconico、Vimeo、Dailymotion、Streamable、Reddit、Tumblr、Pinterest、VK、OK.ru、Twitch、SoundCloud 与 Apple Podcasts。官网首页展示了 34 个平台或入口标签，其中包含 YouTube、快手、知乎、Bluesky、Rumble、Snapchat、Imgur、Odysee、Rutube 以及 Web / HLS 等，并把 `WEB` 与 `Web / HLS` 分列。两处清单并不完全一致，本文不据此判断某个平台的当前可用性。

不同平台支持的媒体形态不同。例如，Bilibili 支持视频、音频与分享口令；抖音支持视频、图文与分享口令；小红书支持视频与图文；X、Telegram、TikTok 等以视频为主；Apple Podcasts 仅处理公开可访问的音频，官网与 README 均说明不绕过付费、订阅、登录、地区限制或 DRM。音频提取主要在浏览器端通过 FFmpeg.wasm 完成，因此速度与可处理的文件大小受浏览器和设备性能影响。

## 网页版、Docker 与实现方式

网页版前端是一个基于 `vinext` 的 Next.js App Router 兼容项目，主要技术栈包括 React 19、Vite 8、TypeScript、Tailwind CSS、shadcn/ui、FFmpeg.wasm 与 JSZip。README 将其称为「通用媒体下载器」。

官网当前写明服务永久免费、无需注册、不限次数下载，并通过广告支持服务器和流量成本。隐私政策说明下载历史保存在浏览器 localStorage 中，站点不存储用户的私有媒体文件，但第三方分析或广告服务可能按其自身政策收集使用数据；条款与隐私政策的标注更新日期均为 2026 年 2 月 18 日。

Docker 镜像 `ghcr.io/bhwa233/galaxy-downloader:v6.3.2` 只运行网页应用。镜像内置公共后端地址 `https://downloader-api.bhwa233.com`，解析与下载由浏览器直接请求该公共 API 完成；文件保存在浏览器所在设备，不需要在 NAS 上挂载下载目录或安装 FFmpeg。README 提示解析、下载和播放仍受公共 API 的可用性与限流影响，并建议不要将本地服务端口转发到公网。

## 桌面客户端

桌面客户端位于独立仓库 `bhwa233/galaxy-downloader-client`，采用 AGPL-3.0 许可证，README 将其描述为本地优先的媒体下载器：应用内置 yt-dlp 与 FFmpeg，解析、下载、合并和转换都在本机执行，并支持应用内浏览器登录态、创作者主页与合集批量下载、订阅更新、任务管理、命令行与 Agent 接入。该仓库截至 2026 年 12 月 23 日显示 8 stars、6 个未关闭 issue，最近一次推送在 2026 年 12 月 1 日。

桌面版最新正式版本为 `0.10.0`（2026 年 11 月 19 日），提供 Windows x64 安装包、macOS Apple Silicon 安装包与 Linux x64 AppImage。下载页写明 macOS 需要 13 及以上版本且暂不支持 Intel Mac；Windows 安装包尚未进行代码签名，首次启动可能触发 SmartScreen 提示，macOS 应用也尚未签名。

## 许可证与使用边界

网页版仓库的 LICENSE 不是 OSI 认可的开源许可证，而是「galaxy-downloader 个人使用及免费公开服务许可证」1.0 版，属于源码可用许可证。其主要条款包括：

- 允许个人用于非商业目的的学习、研究与二次开发；允许个人免费向公众提供非商业下载服务。
- 修改后的源码无需公开；但除免费公开服务外，修改版仅限本人使用，不得向他人发布源码、安装包、容器镜像或独立部署包。
- 收费、广告变现、付费会员、商业产品集成，以及用于企业经营或内部业务，均须事先取得有权授权版权人的明确书面授权。
- 须保留原有版权与许可声明；项目依赖的 FFmpeg 相关组件仍须遵守各自许可证，其中 `@ffmpeg/core 0.12.9` 声明采用 GPL-2.0-or-later。

由于官网服务本身通过广告支持运营，需要区分「使用官方托管服务」与「自行部署或分发源码」：后者的商业使用与广告变现属于许可证明确限制的范围，宜先确认授权。

官网条款要求使用者仅处理合法且已获授权的内容，不得绕过付费、会员或版权保护，下载文件的使用责任由使用者承担；站点声明不存储视频或图片，相关内容版权归原网站与作者所有。

## 获取与参考

- 仓库：https://github.com/bhwa233/galaxy-downloader
- 官网：https://downloader.bhwa233.com/
- 桌面客户端：https://github.com/bhwa233/galaxy-downloader-client
- Docker 镜像：https://github.com/bhwa233/galaxy-downloader/pkgs/container/galaxy-downloader
- 许可证：https://github.com/bhwa233/galaxy-downloader/blob/main/LICENSE
- 隐私政策：https://downloader.bhwa233.com/en/privacy
- 使用条款：https://downloader.bhwa233.com/en/terms

> 来源说明：本文依据 Galaxy Downloader 仓库 README、LICENSE、Release、GitHub API 数据，以及官网首页、桌面下载页、隐私政策与使用条款撰写，资料截至 2026 年 12 月 23 日；版本与统计数字为当日数值。本次没有实际解析或下载媒体文件，也没有安装桌面客户端，未对下载功能进行真机验证。平台支持、API 限流、开源状态与许可证条款可能变化，请以官方最新信息为准。