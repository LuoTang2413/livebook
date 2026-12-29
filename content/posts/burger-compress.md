---
title: "汉堡压缩：图片视频压缩工具"
summary: "汉堡压缩（Burger Compress）是 Visionular 推出的 Windows 与 macOS 桌面压缩及格式转换工具：官方称媒体在本机处理、无需登录即可使用，个人模板可登录同步；隐私政策同时说明默认发送不含媒体的运行与诊断记录，当前版本没有统计开关。本文记录功能、版本、下载与许可边界，资料截至 2026 年 12 月 29 日。"
date: 2026-12-29T22:55:00+08:00
tags: ["图片压缩", "视频压缩", "存档"]
accent: "cobalt"
pinned: false
draft: false
---

> 本地完成处理，云端同步个人模板。

汉堡压缩（Burger Compress / BurgerCompress，burgercompress.com）是 Visionular 推出的桌面图片与视频压缩、格式转换工具，提供 Windows 和 macOS 版本。官网以“免费、简单、好用”为主要卖点，把任务队列、官方模板、质量滑块、目标文件大小和批量处理放在同一套界面中。

## 产品与功能

官网把主要操作概括为三步：拖入单个文件或整批图片、视频，选择官方模板或自定义模板，然后开始处理。官方模板分为智能均衡、画质优先、速度优先和体积优先；用户可以调整质量、输出格式和部分高级参数，把常用配置保存为个人模板。质量滑块适用于图片和视频，目标文件大小控制目前仅针对支持的图片流程。

输入格式方面，官网列出 11 种视频格式（MP4、MKV、MOV、M4V、AVI、FLV、M2TS、MTS、TS、3GP、3G2）和 12 种图片格式（JPG、JPEG、WEBP、AVIF、HEIC、HEIF、PNG、APNG、BMP、TIF、TIFF、GIF）；具体任务会显示可用的输出选项。任务队列显示处理状态、进度和输出结果，并支持批量暂停、继续和打开输出文件夹。

本地基础处理不需要账号。账号功能是可选的，用于同步个人模板、设备管理、发送应用内反馈等；官网说明模板同步只涉及模板，不包含媒体内容。

## 版本与下载

- **Windows**：当前稳定版 1.0.9，安装包 `Burger-Compress-1.0.9-Setup-x64.exe`，118,167,304 字节（112.7 MiB），发布于 2026 年 11 月 26 日。GitHub Release 说明写明该安装包由“杭州微帧信息科技有限公司”数字签名；页面给出 SHA-256 校验值。
- **macOS**：当前稳定版 1.0.7，通用包 `BurgerCompress-1.0.7-mac-stable-universal.dmg`，253,741,242 字节（约 242 MiB），发布于 2026 年 12 月 7 日，要求 macOS 15 或更高版本，同时支持 Apple 芯片和 Intel 处理器。

官网的 `/download/windows` 与 `/download/mac` 均返回 302，分别跳转到阿里云 OSS 上的稳定版安装包；`burgercompress.com` 的 sitemap 包含 26 个中英文 URL，其中有 8 篇使用指南。GitHub 仓库 `visionular/BurgerCompress` 目前只有 README、CHANGELOG、SECURITY、SUPPORT、assets 等文档和素材，没有应用源码，也没有 LICENSE 文件；截至资料日期显示 17 个 star、0 个 fork、0 个未关闭 issue。

## 隐私与数据

隐私政策版本 1.3，更新于 2026 年 12 月 28 日。

- 图片、视频、缩略图、文件名、本地路径、任务历史和媒体属性默认在本机处理，不因账号、模板同步或统计功能上传。
- 产品会默认发送“有限的软件运行与错误诊断记录”，**当前版本没有统计开关，即使未登录也可能发送**。这些记录包括安装标识、设备标识、应用版本、系统与硬件信息、事件名称与时间、错误码、功能使用计数等；隐私政策还明确列出最多四个网卡的 SHA-256 摘要，该字段不可重置。
- 个人模板同步、设备管理、登录和反馈属于账号功能；Visionular 为个人信息处理者，注册地在美国，云服务部署在新加坡，并委托阿里云新加坡节点保存数据。
- 官网使用第一方统计：每日随机数存入 localStorage、会话 ID 存入 sessionStorage，90 天后删除；支持 DNT 与 GPC 退出。界面语言 Cookie 有效期 180 天。
- 中国大陆用户可联系 Visionular 的杭州关联机构；隐私请求邮箱为 `info@visionular.com`。

页面同时声明本地处理不等于完全离线：诊断、更新、验证码、登录和模板同步会产生网络请求。媒体不上传是产品对本地处理范围的主张，诊断数据上报则有独立说明。

## 许可与使用边界

软件当前免费提供，但它是闭源桌面应用，不是开源软件。GitHub 仓库只用于发布说明、问题跟踪和安全报告，不包含程序源码或应用许可证。EULA 版本 1.2 允许在许可范围内使用并处理自己的媒体、将输出用于商业用途，但限制反向工程、再分发和绕过授权等行为；宣传页面、应用内示例与压缩率默认属于免费版当前状态，Visionular 保留未来推出订阅、一次性许可或企业版本的权利。

服务条款版本 1.1、EULA 版本 1.2 均更新于 2026 年 12 月 15 日。第三方编码组件（FFmpeg、GStreamer 等）按各自许可分发，具体组件和许可仍应以安装包内声明为准。Visionular 还说明当前免费软件不提供特定服务级别或维护期限承诺，压缩比例、速度和示例也不作为保证。

## 使用建议与边界

- 本地处理是默认工作方式，但默认诊断上报不能关闭；如果组织对接入互联网有严格要求，需要在部署前单独评估。
- 当前没有发现 Linux、Android 或 iOS 客户端；Windows 版本为 x64，macOS 版本要求 15 或更高。
- 本次没有下载安装包、安装应用、处理任何媒体或抓包验证网络请求；对“本地处理”和诊断上报的描述来自官网、隐私政策、EULA、README 与 Release 记录。

## 获取与参考

- 中文官网：https://burgercompress.com/zh/
- 使用指南：https://burgercompress.com/zh/guides/
- 隐私说明：https://burgercompress.com/zh/privacy/
- 服务条款：https://burgercompress.com/zh/terms/
- 许可协议：https://burgercompress.com/zh/eula/
- GitHub 仓库：https://github.com/visionular/BurgerCompress
- Windows 1.0.9：https://github.com/visionular/BurgerCompress/releases/tag/v1.0.9
- macOS 1.0.7：https://github.com/visionular/BurgerCompress/releases/tag/v1.0.7-mac

> 来源说明：本文依据 burgercompress.com 中文首页、隐私说明、服务条款、许可协议、sitemap、GitHub 仓库 README、SUPPORT、SECURITY、CHANGELOG、两个最新 Release 与 GitHub API 数据撰写，资料截至 2026 年 12 月 29 日。产品版本、免费状态、功能范围和隐私政策可能变化；本文未下载或安装应用、未处理媒体、未抓包验证网络请求，也未独立审计第三方组件许可。具体以官网、应用内声明和适用许可为准。
