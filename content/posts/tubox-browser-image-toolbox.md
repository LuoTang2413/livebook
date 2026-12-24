---
title: "图盒 Tubox：本地图片工具箱"
summary: "图盒 Tubox 是一款图片处理工具箱，提供批量压缩、人脸打码、去水印、抠图、放大、证件照与 EXIF 清理等 16 个工具入口。站点称图片在浏览器本地处理、不上传服务器且无需注册；本文记录其页面结构、工具范围，以及站点自述与联网行为之间的边界。"
date: 2026-12-24T18:15:00+08:00
tags: ["工具", "图像处理", "存档"]
accent: "moss"
pinned: false
draft: false
---

> 「Nothing to install, nothing to upload. Just open and go.」——Tubox「AI Face Blur」页面描述。

图盒 Tubox 是一个在线图片处理工具站，英文入口为 [tubox.top/en](https://tubox.top/en)，中文入口为 [tubox.top](https://tubox.top/)。英文首页的标题将其描述为「Free Online Image Toolbox」，页面由工具侧栏、当前工具介绍、功能入口与图片教程组成；中文首页与英文首页对应，提供简体中文、繁體中文、English、日本語、한국어、Español、Français、Deutsch、Português、Русский 十种语言入口。

首页展示的站点计数为「16 项 Pro 工具、33 种证件照规格、18 个拼图模板、0 字节上传」。这些数字来自站点自身的页面与嵌入式数据，并非独立统计；其中「0 字节上传」是站点对本地处理状态的展示值，本文没有上传测试文件进行复测。

## 页面结构与工具范围

站点在首页侧栏将工具分为三组：图片处理、动态 GIF、实用工具。sitemap 中的英文工具页与首页链接合计列出 16 个工具入口，覆盖范围如下。

**图片处理与隐私相关**

- **Batch Processing**：批量调整尺寸、压缩到指定文件大小（页面举例为 200 KB）、添加文字或图片水印、在 JPG、PNG、WebP 与 AVIF 之间转换。
- **AI Face Blur**：自动检测图片中的人脸，使用马赛克、模糊、表情或纯色遮挡，并支持点击取消单张脸的遮挡。
- **AI Watermark Remover**：用画笔、矩形或重复检测选择水印后，在本地执行图像修补，导出 PNG。
- **Background Remover**：自动识别并去除背景，导出透明 PNG。
- **AI Image Upscaler**：页面描述称使用 Real-ESRGAN 模型，将图片放大 2 倍或 4 倍；这是站点对实现方式的说明，本文未验证具体模型。
- **Annotate**：为截图和照片添加箭头、矩形、文字、编号步骤、笔迹和高亮，并提供马赛克遮挡。
- **EXIF Viewer & Remover**：查看并清除照片的 GPS 位置、设备、拍摄时间、软件与作者等 EXIF 信息，页面对批处理与无损处理作出说明。

**证件照与版式**

- **ID Photo**：护照与证件照制作，页面描述称支持 30 多种规格，并提供 AI 换底与自动构图。
- **Collage**：自由拼图，提供 18 个模板，支持 2 至 9 张图片和多种画布比例。
- **Long Image**：将截图、聊天记录或字幕帧纵向、横向拼接为长图。
- **Grid Split**：把一张图片切成 3×3、2×2、3×2 等网格，页面描述提及 Instagram 九宫格使用场景。

**GIF、二维码与其他**

- **GIF Maker**：将多张图片合成为 GIF，页面提供帧时长、交叉淡化、往返播放与循环设置。
- **Video to GIF**：从 MP4、WebM 或 MOV 截取片段并转为 GIF，支持帧率、速度、裁剪比例与循环。
- **QR Code Generator**：生成网址、文本、Wi‑Fi 与 vCard 二维码，页面描述提及照片背景、自定义样式与 Logo。
- **Base64 Converter**：在图片与 Base64 之间双向转换，页面描述列出 PNG、JPG、WebP、GIF、SVG、AVIF、ICO，以及 Data URI、HTML、CSS、Markdown 等形式。
- **Photo Nightlight**：将照片转换为可 3D 打印的透光浮雕小夜灯 STL 模型。

除工具页外，英文 guides 索引列出 7 篇指南，主题包括压缩到 200 KB、清除 GPS 与 EXIF、2×2 英寸护照照片、Instagram 网格切图、视频转 GIF 的文件大小控制、照片转小夜灯 STL，以及人脸打码。本站本次只读取了指南索引和工具页的标题、描述，未逐篇核对教程步骤与效果。

## 「本地处理」自述与可核实的联网行为

站点在首页、工具页与页脚重复出现以下表述：图片与视频在浏览器本地处理、不上传服务器、无需注册；页脚还写有「No accounts, no cookies, only anonymous visit stats」和「Close the tab and everything is gone」。页面 JSON-LD 将其标记为免费 Web 应用，运行要求为启用 JavaScript。

从本次读取的首页 HTML 与主脚本看，有两点可以与「本地处理」一并记录：

1. 首页加载了本地主脚本 `/assets/index-BjdEJBYS.js`（本次读取大小 465,126 字节）以及 Cloudflare Insights 脚本。页面还存在一条向同域 `/api/growth` 发送 `POST` 的逻辑，请求体包含 `tool`、`stage`、`source`、`campaign` 四个字段，并使用 `credentials: "omit"` 与 `referrerPolicy: "no-referrer"`；脚本在开启 Global Privacy Control 时会跳过这类调用，并用 sessionStorage 对同一事件去重。观察到的逻辑没有携带图片内容，但它说明页面并非完全不产生网络请求。
2. 站点使用 localStorage 保存主题偏好，使用 sessionStorage 进行上述事件去重。页脚「关闭标签页后一切消失」的表述适用于浏览器会话中的临时状态，但主题设置等 localStorage 数据不会随标签页关闭而消失。

首页、页脚与 sitemap 中没有找到隐私政策、服务条款或运营主体的独立页面链接；直接请求 `/en/privacy`、`/en/terms`、`/en/about` 均返回了默认首页，而不是单独的政策文本。页脚版权署名为「Tubox contributors」，备案号为「粤ICP备18150876号-2」。因此，关于「图片不上传」的范围、统计方式与数据保留，目前只能核对其页面自述与公开脚本片段，尚无法核对一份完整的隐私政策或第三方数据处理条款。

## 适用边界与核对说明

图盒 Tubox 的工具覆盖面较广，适合作为浏览器端图片处理入口来记录和观察。但站点对「100% 本地处理」、模型实现与功能效果的说明，仍需要逐项实测才能确认。本次没有上传测试图片或视频，没有运行任何工具验证压缩、抠图、打码、放大、证件照或 GIF 的实际结果，也没有核验「不上传」的网络行为；上述工具描述来自首页、各工具页的标题与元数据，以及英文 guides 索引。

页面同时标注「0 字节上传」，这属于站点展示的状态，不应被理解为对全部工具与全部请求的独立审计结论。站点也未在首页页脚列出完整隐私政策或服务条款；涉及个人照片、证件照与人脸的处理，使用前应自行确认其页面说明与数据处理方式。

## 获取与参考

- 英文首页：https://tubox.top/en
- 中文首页：https://tubox.top/
- sitemap：https://tubox.top/sitemap.xml
- 图片教程索引：https://tubox.top/en/guides/
- 批量处理：https://tubox.top/en/batch
- 人脸打码：https://tubox.top/en/face-blur
- 去水印：https://tubox.top/en/remove-watermark
- 证件照：https://tubox.top/en/id-photo
- EXIF 查看与清除：https://tubox.top/en/exif
- Base64 转换：https://tubox.top/en/base64

来源说明：本文依据 tubox.top 英文首页、中文首页、16 个英文工具页的标题与描述、英文 guides 索引、`sitemap.xml` 以及首页主脚本中可见的代码片段，于 2026 年 12 月 24 日整理；页面未显示明确的版本号，首页 sitemap 的 `lastmod` 为 2026 年 12 月 21 日。站点计数、功能与隐私表述均来自页面自身，本文未独立验证其 AI 模型、处理效果或「图片不上传」的完整实现，也未进行任何图片或视频上传测试。
