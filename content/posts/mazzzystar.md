---
title: "碎瓜 Ke Fang：个人站与作品"
summary: "这是独立开发者 Ke Fang（碎瓜 / Mazzystar）的个人博客。站点以中英文双语发布关于 AI、技术、产品与个人思考的文章，并列出寻隐、Zeli、最佳平替、Whisper Notes 等作品。本文记录站点结构、栏目、代表文章与作者自述的项目状态。"
date: 2026-12-27T23:05:00+08:00
tags: ["博客", "独立开发", "AI"]
accent: "moss"
pinned: false
draft: false
---

> 因为脑子里有太多未完成的想法，从 2022 年底离职并开始个人开发之旅。

——Ke Fang，《关于我》

`mazzzystar.com` 是独立开发者 Ke Fang（网络昵称碎瓜 / Mazzystar）的个人博客。首页标题为「碎瓜 Ke Fang」，页面描述将它定义为关于 AI、技术与个人思考的中英文博客。导航只有 About、Thoughts、Sound 与 RSS 几项，正文按年份汇总文章，时间跨度从 2021 年一直到 2026 年。

## 作者与站点结构

作者在 About 页（2026-12-13 更新）自述：他是前算法工程师，关注图像与面部生成；2022 年底离职后开始独立开发。他以中文为母语，英文文章由 GPT-4 和 Claude 翻译；三篇登上 Hacker News 首页的文章给了他一批英语读者。页面同时给出 GitHub、X、LinkedIn、即刻与微信公众号等联系方式。

站点由 Hexo 6.3.0 与 Mashiro 主题生成，页脚标注 © 2026 Ke Fang。访问时首页 HTTP 响应的 `Last-Modified` 为 2026-12-13，站点位于 GitHub Pages 之后并经过 Cloudflare。页面没有单独的文章列表路由：`/blog/` 与 `/projects/` 均返回 404，作品清单放在 About 页，文章则从首页按年份进入。

站点的主要入口与栏目如下：

- 首页：按 2026、2025、2024、2023、2022、2021 六个年份排列的中英文文章与英文对照篇目。
- `/about/`：作者自述、产品清单、音乐、联系方式和宠物狗的日常照片；最后标注更新于 2026-12-13。
- `/thoughts/`：题为「碎碎念」的短记，本次抓取时列出 52 条带时间戳的内容，时间从 2026-01-02 到 2026-12-13，主题包括个人工具、AI 使用感受与日常观察。
- `/sound/`：一篇 2022-11-05 的声音随笔，讲述作者用 Zoom H5 录制雨夜、巷间行走与现场演出声音，并构想过用无语言的声音讲一个完整故事；页面说明若未来开始该项企划会继续更新。
- `/archives/`、`/atom.xml`、`/sitemap.xml`、`/robots.txt`：归档页、20 条 Atom 提要、包含 47 个 URL 的地图，以及允许抓取、屏蔽 MJ12bot、AhrefsBot、SemrushBot 的 robots 规则。

## 近期文章

首页和归档页显示，2026 年的文章有三组。最新的是 2026-12-10 的中英文《重要的问题》与 "Important Problems"；作者在开头说明，这是一篇 2025 年 11 月写的旧文，曾在公众号发布后删除，因看到 silent speech 产品陆续出现而修改重发。文章从 AlterEgo 与无声交流谈起，借 OpenAI、DeepMind 的 CLIP、DALL-E、AlphaGo 等例子，讨论研究应如何选择“重要的问题”。

第二篇是 2026-07 的《被Fable抛弃的人》与 "The People Fable Left Behind"，讨论强模型回归、封号与按量计费带来的访问门槛和生产力差距；第三篇是 2026-04 的《韩国爆火的SetLog：为何没有新的社交巨头》，以韩国社交产品 SetLog 为例，分析整点拍摄、2 秒横屏视频与每日 vlog 等产品设计，并追问新的社交巨头为何难以出现。

更早的篇目包括《我想做个对跖点App，但最终农场悟道》（2025-08）、《Deepseek R1可能找到了超越人类的办法》（2025-01）、《现在的AI真正给我带来了什么》与《拥有个人博客最简单的方式》（2024）、《用 2 万条真人AI海龟汤数据评估大模型推理能力》与《一个AI相册搜索应用的两年》（2024）、《消费折叠》（2023-12-27）及《一个失败的AI女友产品》（2023）。从标题与栏目可见，站点内容集中在 AI 技术判断、独立产品经验、产品分析和个人写作，而非新闻聚合。

## 作者自述的产品清单

About 页按「产品」列出一组由作者制作或参与制作的网站与工具，页面中的中文与英文链接指向各自的产品入口；部分产品（如 Dolores）是否仍在运行并无统一状态标注。按页面给出的定位，可分为几组：

- **AI 与信息工具**：此刻 / WhatPeopleDoNow（分享此刻正在做什么）、Zeli（用中文阅读 Hacker News 与最新 AI 论文）、寻隐 / Queryable（离线 AI 相册搜索）、分歧终端机 / AI Judges（由 7 个 AI 投票的争论工具）、Whisper Notes（离线语音转文字）、Tinymind（把 GitHub 用作博客与备忘的存储）。
- **小工具与展示项目**：梦幻罐头（为宠物生成 AI 写真）、汤很热（单人 AI 海龟汤游戏）、沉浸式打码 / Blur ID、Sublink（分享与策展链接的站点）、最佳平替（用更低价搜索词购物）。
- **暂停的项目**：Dolores（虚拟朋友）。作者称原本希望以 LLM 与记忆机制探索 AI 能否产生“意识”，因用户使用方向转向色情内容而暂停。

页面还给出两条关于项目的自述。其一是寻隐：作者称它“可能是世界上第一个将 CLIP 模型嵌入手机”，可用自然语言搜索相册，并已开源。其二是最佳平替：中文页面称其“最高有 15 万日活”，英文页面补充为“上线 12 天内获得 40 万用户、峰值日活 15 万”，并称其随后销声匿迹。以上数字和“第一”的表述均来自作者自述，页面没有给出统计口径或第三方数据；最佳平替的站点在本次另有专文记录。

About 页还列有音乐偏好（Pink Floyd、Mazzy Star、Dire Straits、罗大佑、寸铁、Leonard Cohen 等）、Suno 作品链接，以及一只名为“兔子”的柯基犬的照片。作者把音乐、写作、产品和日常放在同一页面中，这也是该站区别于单纯技术博客的地方。

## 信息边界

本文把 About 的作者背景、用户数量、产品定位和 Hacker News 首页经历都视为作者自述；本次没有逐项核对这些自述或全部外部产品。Products 中各链接的可用性可能变化：本次访问时，部分外部项目域名无法连接或返回错误，另有部分可以打开，因此本文不把“是否仍在运行”作为结论。站点英文文章由 AI 翻译，这一流程也由作者在 About 中说明。

## 获取与参考

- 站点首页：https://mazzzystar.com/
- 关于我：https://mazzzystar.com/about/
- 碎碎念：https://mazzzystar.com/thoughts/
- 声音：https://mazzzystar.com/sound/
- 归档：https://mazzzystar.com/archives/
- Atom 提要：https://mazzzystar.com/atom.xml
- 站点地图：https://mazzzystar.com/sitemap.xml
- 《重要的问题》：https://mazzzystar.com/important-questions
- 《被Fable抛弃的人》：https://mazzzystar.com/fable-5
- 《韩国爆火的SetLog：为何没有新的社交巨头》：https://mazzzystar.com/setlog
- 寻隐 Queryable：https://github.com/mazzzystar/Queryable
- Tinymind：https://github.com/mazzzystar/tinymind
- Hacker News 首页记录（作者自述）：https://news.ycombinator.com/item?id=34686947 、https://news.ycombinator.com/item?id=35885797 、https://news.ycombinator.com/item?id=38287299

来源说明：本文依据 mazzzystar.com 首页、关于我、碎碎念、声音、归档、Atom 提要、站点地图与 robots.txt，以及《重要的问题》《被Fable抛弃的人》《韩国爆火的 SetLog》三篇文章的页面内容，于 2026-12-27 撰写。站点首页的 HTTP `Last-Modified` 为 2026-12-13，About 页标注更新于 2026-12-13。文中作者背景、产品数量和用户规模均为作者自述，本次未逐项复核；部分外部产品链接在本机网络下无法打开，未据此判断其当前运营状态；也未实际注册或使用这些产品。
