---
title: "thisnick.me：Nick 的个人站"
summary: "thisnick.me 是工程师、创业者 Nick Yu（GitHub：thisnick）的个人站，首页以邮件通讯与英文文章为主，内容涉及 AI Agent、WeChat 逆向与调用协议、美国 AI 使用观察及创业复盘；另设有名为 Arcade 的 Game Boy 页面。本文记录站点结构、代表文章、Agent WeChat 项目状态、订阅方式与隐私边界，资料截至 2026 年 12 月 31 日。"
date: 2026-12-31T18:40:00+08:00
tags: ["博客", "个人站", "AI"]
accent: "moss"
pinned: false
draft: false
---

> What I write and build next.
>
> ——thisnick.me 首页标题

**thisnick.me** 是 Nick Yu 的个人站，页面标题为“Nick — Engineer & Entrepreneur”。首页承担邮件通讯入口和文章目录两种功能，站内另有 About、Arcade 两个栏目，以及 Agent WeChat 等项目的介绍页。站点以英文为主，同时提供一版中文订阅页面 `/updates/`。

## 作者与站点结构

About 页的自述是“Engineer. Entrepreneur. Recovering Corporate Climber.”：出生于中国，在加拿大求学，目前在旧金山湾区工作生活；在科技公司工作约 15 年，育有三个孩子，现在希望收购并长期经营一家小企业。页面还介绍了 Agent RDP、Agent WeChat、Workflowly.ai 与 Casey Scholar 四个项目。GitHub 用户 `thisnick` 的公开资料显示姓名为 Nick Yu，拥有 MEng、MBA 学位，个人站点链接指向 `thisnick.me`，目前有 21 个公开仓库。

站点页脚提供 GitHub 链接，About 页还链接 LinkedIn、X（`@NicholaiYu`）以及个人商业站点 `nickyu.co`。首页的文章和通讯表单是主要公开内容；页面没有登录系统，订阅由 Buttondown 托管。

## 写作与 RSS

首页列出 6 篇文章，时间从 2026 年 3 月 3 日到 12 月 3 日，主题集中于 WeChat 逆向与调用协议、AI Agent 项目搭建、创业经验与 AI 采用观察：

- 2026-12-03：[Tencent Holds All the Keys: WeChat Can Listen to Your Voice and Video Calls If It Chooses To](https://thisnick.me/blog/2026-12-03-wechat-calls-tencent-holds-the-keys/)
- 2026-10-26：[I created a drop-in WeChat client replacement that is fully open source.](https://thisnick.me/blog/2026-10-26-open-source-wechat-client/)
- 2026-04-20：[The AI perception gap](https://thisnick.me/blog/2026-04-20-the-ai-perception-gap/)
- 2026-03-23：[“Nobody Buys Cost Savings” and Other Lessons from Two Years of Building](https://thisnick.me/blog/2026-03-23-nobody-buys-cost-savings-and-other-lessons-from-two-years-of-building/)
- 2026-03-06：[How Agent-WeChat Is Architected](https://thisnick.me/blog/2026-03-06-agent-wechat-architecture/)
- 2026-03-03：[I Turned WeChat into an API Using Claude Code and Frida](https://thisnick.me/blog/agent-wechat/)

其中 12 月 3 日的文章提出，其观察到的 WeChat 语音和视频通话密钥由腾讯服务器下发，因此并非端到端加密；10 月 26 日的文章介绍一个开源 WeChat 客户端替代项目；后两篇则从架构与实现角度讲述 Agent WeChat 的容器化、界面状态机、Frida 与客户端库。上述结论属于作者自述，本文未独立验证其协议分析、客户端实现或安全性。

站点提供 `/rss.xml`，内容与首页文章列表一致；没有单独的博客归档页，`/blog/` 实际返回与首页相同的页面。

## Agent WeChat 项目现状

GitHub 仓库 `thisnick/agent-wechat` 创建于 2026 年 2 月 1 日，采用 MIT 许可证，主要语言标记为 HTML；截至 2026 年 12 月 31 日有 5,835 个星标、2,356 个复刻，最近一次推送为 12 月 30 日。仓库描述已改为“Paused. Updates: thisnick.me/updates”。

项目介绍页说明：Agent WeChat 已暂停，发布包下载已移除，issue 和 pull request 也已暂停处理；页面提醒仍持有旧版本的用户谨慎使用，因为“一些用户在 12 月 27 日报告了账号限制”。因此，首页仍写的“约 4,000 stars、GitHub Trending Rust 第一”是较早的表述，与当前仓库数据和已暂停状态并不一致。

## Arcade 与邮件通讯

Arcade 是一个内嵌在站内的 Game Boy 风格页面，页面标注“DMG-001 // Sharp LR35902 @ 4.19MHz // 160×144px”，提供方向键、A/B、Start/Select 与音量控制，并列出六个 ROM 项：Nick's Life (WIP)、Tobu Tobu Girl、Tobu Tobu Girl DX、uCity、Dangan GB 与 Geometrix。除 Nick's Life 外，其余条目附有外部 Source 链接；页面还允许上传 `.gb` / `.gbc` 文件。页面未说明模拟器或 ROM 的许可证，第三方 ROM 的来源与再分发条件需要单独核对。

首页的邮件通讯表单由 Buttondown 提供，包含五类可选兴趣和邮箱字段；提交后需要点击确认邮件中的链接才算订阅，页面称免费且可随时退订。中文页 `/updates/` 额外提示 QQ 和 163 邮箱可能收不到确认邮件，建议使用 Gmail 或 Outlook。站点在表单旁链接了 Buttondown 的隐私政策，但未提供独立的网站隐私政策或用户协议；本次访问 `/privacy/` 返回的也是首页内容。

## 页面实现与边界

页面使用静态站点生成：源代码中可见 Astro 组件作用域属性，样式主要内联，字体来自 Google Fonts；邮件地址由 Cloudflare 邮件混淆脚本处理，首页可见的第三方服务主要是 Google Fonts 与 Buttondown。站点没有广告位，也没有在首页发现独立的分析或跟踪脚本。`/sitemap.xml`、`/robots.txt` 等路径同样返回首页，本次没有发现对应的独立文件。

本站提供的是个人介绍、观点文章和通讯订阅，不是新闻机构或学术出版物。作者的职业经历、项目数据、安全结论和创业观点均为其个人陈述；Agent WeChat 的暂停说明也提醒旧版本使用者注意账号与合规风险。Arcade 的 ROM、外部项目链接及邮件订阅数据的处理，需分别遵守原项目、原 ROM 作者和 Buttondown 的条款。本次未订阅邮件、上传 ROM、下载任何发布包、运行 Agent WeChat 或验证作者的 WeChat 协议结论。

## 获取与参考

- 首页：<https://thisnick.me/>
- About：<https://thisnick.me/about/>
- Arcade：<https://thisnick.me/arcade/>
- 中文订阅页：<https://thisnick.me/updates/>
- RSS：<https://thisnick.me/rss.xml>
- Agent WeChat 项目页：<https://thisnick.me/projects/agent-wechat/>
- Agent WeChat 仓库：<https://github.com/thisnick/agent-wechat>
- Buttondown 隐私政策：<https://buttondown.com/legal/privacy>

> **来源说明**：本文依据 `thisnick.me` 首页、About、Arcade、项目页、`/updates/`、`/rss.xml` 的页面内容，以及 GitHub API 中 `thisnick/agent-wechat` 与用户 `thisnick` 的公开数据撰写；资料截至 2026 年 12 月 31 日。页面中的文章观点、项目经历与安全结论均为作者自述，本次未登录、未订阅通讯、未上传文件、未运行或验证 Agent WeChat，也未核对 Arcade 各 ROM 的授权状态。
