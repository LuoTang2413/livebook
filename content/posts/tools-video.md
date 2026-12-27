---
title: "tools.video：本地音视频工具箱"
summary: "tools.video 是 SubEasy.ai 旗下的一组浏览器端音视频工具，官方页面列出 27 个工具，覆盖视频压缩、格式转换、裁剪、字幕、打码、音频处理、Live Photo 与 GIF 等。站点宣称文件在浏览器本地处理、最大支持 50 GB、无需上传；但批量处理被列为 Premium 功能，页脚的服务条款和隐私政策链接目前返回 404。"
date: 2026-12-27T23:58:00+08:00
tags: ["视频工具", "音频工具", "浏览器"]
accent: "moss"
pinned: false
draft: false
---

> 专业级浏览器端音视频工具，全程本地处理，文件始终留在你的设备里。

——tools.video 页脚

`https://tools.video/zh-CN` 是一个面向浏览器使用的音视频处理站点。它的中文首页标题为「免费在线视频和音频工具 | tools.video」，首屏宣称提供 27 个工具，支持最大 50 GB 文件，并在页面中反复强调「零上传」「100% 本地处理」和「无需注册」。

## 站点定位与运营关系

tools.video 页首标注「来自 SubEasy.ai」，左侧有「返回 SubEasy」链接；顶部导航还直接链接到 SubEasy 的转录、翻译和配音服务。页脚把 SubEasy 列为母公司或关联产品，并给出 `hello@tools.video` 联系邮箱、GitHub 仓库和 VieSearch 收录页。它不是一个独立基金会或开源项目，而是与 SubEasy 绑定的一组免费工具入口。

页面脚本中同时存在登录、退出登录和「tools.video Premium」相关文案。页首在本次浏览器截图中显示了登录按钮；不过首页正文仍写着「不用下载，不用安装，也不用注册账号」，并把 27 个工具宣传为「全部免费」。这两组说法需要放在一起理解：单文件工具无需登录即可打开，而批量处理属于付费的 Premium 功能，具体见下文。

页脚显示 `v` 与时间 `2026-12-22 11:34:28`，sitemap 最后更新时间也集中在 2026-12-22；站点由 Cloudflare 代理，使用 Next.js 构建。页面有 Google Analytics（gtag.js，ID 为 `G-NCH1B4KDFD`）和 Cloudflare 的基础请求处理，但这些页面统计请求与是否上传音视频文件是两回事。

## 27 个工具覆盖哪些任务

中文首页把工具分成视频、音频、实况照片和其他四组，合计 27 个入口；GitHub 文档仓库的英文 README 也列出了同样的 27 个工具。

视频工具 16 个：压缩、转换、裁剪、变速（0.25× 到 4×）、裁剪画面、缩放、合并、智能补帧、视频静音、旋转、滤镜、截图、倒放、添加水印、视频打码和添加字幕。

音频工具 5 个：提取、裁剪、转换、合并和变速；其中音频变速支持音高调整。

实况照片工具 2 个：视频转 Live Photo 和 Live Photo 合并。按照项目文档，前者的输出是成对的 JPG 与 MOV，后者用于把多段 Live Photo 的视频部分合并为一个片段。

其他工具 4 个：视频转 GIF、图片转视频、纯色视频和媒体信息。图片转视频支持多张图片的幻灯片与过渡；纯色视频可生成带音乐的纯色片段；媒体信息用于查看编解码器、码率、分辨率和流信息等。

几个工具页给出的细节更具体：

- 视频压缩支持质量预设、目标文件大小、分辨率与编解码器选择，并宣称最高可缩小 90%；批量处理支持一次选择多个文件。
- 视频转换列出 MP4、WebM、MOV、MKV、AVI 等方向，可分别设置视频与音频编码器；产品页给出的格式列表还包含 FLV、WMV、M4V、TS、3GP 等。
- 视频打码使用本地 AI 做人脸或移动目标跟踪，支持马赛克与高斯模糊、关键帧微调、向后或双向跟踪。
- 添加字幕支持烧录或软嵌入 SRT、VTT 文件，并可调整字幕样式。
- 音频格式列表包括 MP3、WAV、FLAC、AAC、OGG、WMA、M4A、OPUS、AIFF、DTS、AC3、EAC3、APE、AMR、MKA；页面宣称保留 5.1 和 7.1 多声道。

首页与多数工具页宣传「支持 50 GB 文件」「无需上传上限、没有服务器超时」和「处理最多快 10 倍」。这些是站点声明的能力上限，而不是本次实测结果；实际可处理的体积仍取决于浏览器、内存、编解码器和文件格式。

## 本地处理的技术说明

根据 GitHub 文档仓库 README，tools.video 使用 Next.js 15 构建，核心处理链包括：

- MediaBunny 与 WebCodecs：硬件加速解码、编码，关键帧对齐的多 worker 并行导出，以及 GOP 智能裁剪；
- FFmpeg.wasm：基于 WebAssembly 的格式兼容处理；
- ONNX Runtime Web：浏览器端本地 AI 推理，用于人脸识别、人脸跟踪、目标跟踪和补帧；
- SharedArrayBuffer：浏览器多线程处理所需的共享内存能力。

首页把「mediabunny + ffmpeg.wasm」作为处理引擎，视频打码页强调 AI 跟踪完全在本地运行。README 将 50 GB 支持描述为浏览器端处理的卖点：文件在本地处理，不经上传服务器，也没有服务端超时；仓库同时写明应用是专有产品，GitHub 只存文档与图片，不包含应用源码。

## 免费、登录与 Premium 的边界

这是本次查阅中最需要保留的一处口径差异。首页和多个工具页都写着「全部 27 个工具，全部免费」「没有付费墙，也没有功能限制」「不用注册账号」，但页面内置的中文文案又包含另一套完整的付费层描述：

- 「批量处理是 Pro 功能」；
- 弹窗标题为「解锁 tools.video Premium」，说明批量处理可一次处理全部文件，并「一次性买断即可永久使用」；
- Premium 的三项权益是：一次处理全部文件、一键打包 ZIP 下载、100% 浏览器本地运行；
- 已是 SubEasy Pro 或 Unlimited 的会员无需额外付费，其余用户可以查看套餐或立即购买；
- 页面有「登录」「退出登录」「高级会员」和订阅方案相关文案。

因此，更准确的说法是：单文件处理可以免费、免登录使用；批量处理、ZIP 打包下载等属于 tools.video Premium，需要买断或拥有 SubEasy 的相应会员。页面中的「全部免费」不应被理解为「所有场景和全部功能都不收费」。本次没有登录、购买或打开付费弹窗，也没有验证买断价格与具体扣费方式。

## 服务条款、隐私政策与可核验范围

站点页脚把「服务条款」和「隐私政策」分别链接到 `www.subeasy.ai/zh-CN/terms` 与 `www.subeasy.ai/zh-CN/privacy`。2026-12-27 访问时，这两个地址以及去掉语言前缀、增加尾斜杠的版本均返回 404；tools.video 站内也没有另设隐私政策页面。因此，虽然首页宣称「100% 本地处理」「文件不会离开你的设备」「不收集数据」，目前无法通过可访问的正式隐私条款核对数据保留、第三方请求、日志、Cookie 或争议解决安排。页面实际加载了 Google Analytics 和 Cloudflare，并会从 unpkg、npmmirror 等 CDN 加载依赖（站点的 CSP 中列出了这些来源）。

另一个限制是：GitHub 仓库 `terryops/tools.video-site` 只包含 README 和图片，README 明确写着「tools.video is a proprietary product. This repository contains documentation only.」，没有应用源码和开源许可证。因而它的「本地处理」只能依赖产品方声明和页面行为观察，无法从公开源码独立复核。本次也未上传任何文件到站点、未测试批量处理、未检查浏览器网络面板中的全部请求路径；「视频不会上传」不在本次验证范围内。

## 使用边界

tools.video 不要求安装软件，也不需要创建账号即可使用单文件工具；它的主要优势是入口多、下载安装为零、格式和操作覆盖较广，并明确把处理放在浏览器中完成。它同时是 SubEasy 的产品导流入口：页首和页脚会引导用户前往 SubEasy 的转录、翻译、配音等服务。

由于服务条款和隐私政策链接当前不可用，且批量处理等高级功能存在付费墙，用户如果处理敏感视频，应在使用前另行核实浏览器端处理承诺、网络请求和付费层范围；不要仅凭首页的「全部免费」「零上传」等宣传语作判断。本文没有上传文件，也没有下载、运行或测试 tools.video 的任何音视频处理工具，因此没有验证它是否真的能在 50 GB 文件上完成处理。

## 获取与参考

- 中文首页：https://tools.video/zh-CN
- 视频压缩：https://tools.video/zh-CN/video-compress
- 视频转换：https://tools.video/zh-CN/video-convert
- 视频打码：https://tools.video/zh-CN/video-blur
- 添加字幕：https://tools.video/zh-CN/video-subtitle
- 媒体信息：https://tools.video/zh-CN/media-info
- GitHub 文档仓库：https://github.com/terryops/tools.video-site
- 文档仓库 README：https://github.com/terryops/tools.video-site/blob/main/README.md
- 服务条款（页面链接，访问时 404）：https://www.subeasy.ai/zh-CN/terms
- 隐私政策（页面链接，访问时 404）：https://www.subeasy.ai/zh-CN/privacy

来源说明：本文依据 tools.video 中文首页、视频压缩、视频转换、视频打码、字幕和媒体信息等工具页及其页面脚本中的中文文案，以及 `terryops/tools.video-site` 的 GitHub API 数据和 README 撰写，资料截至 2026-12-27。页面中的 27 个工具、50 GB 上限、19 种语言、最高 10 倍加速、零上传与付费层信息均来自站点或仓库自述；本次没有登录、上传文件、运行处理工具或购买 Premium，且页脚的服务条款与隐私政策链接在访问日返回 404。
