---
title: "给 Agent 一个读 X 的接口：fxtwitter API 上手"
summary: "fxtwitter 把推文、线程、用户时间线和 X Article 变成 JSON。公共 API 免费、不用 API Key；每个 IP 每分钟限 1000 次请求，项目 MIT 开源，也可以自托管。"
date: 2026-12-21T23:25:00+08:00
tags: ["工具", "Twitter", "Agent"]
accent: "ember"
pinned: false
draft: false
---

> 让 Agent 读 X，不一定需要浏览器，也不一定需要登录。

如果你的 Agent 需要访问 Twitter/X 上的内容——一条推文、一个线程、某个账号的时间线，甚至一篇 X Article——可以试试 **fxtwitter**。

它不是需要安装的 SDK，也不是一套繁琐的开发者授权流程：X 链接里的内容已经被整理成 JSON，Agent 发一次 HTTP 请求就能读。项目在 GitHub 上以 MIT 许可证开源；目前公共 API 免费，也不用申请 API Key。文档写明 API v2 的限流是每个 IP 每分钟 1000 次请求，普通用途足够。

## 一次 GET，拿到一条帖子

API 基础地址是 `https://api.fxtwitter.com`。当前主版本是 v2，接口路径以 `/2/` 开头：

```bash
curl -s "https://api.fxtwitter.com/2/status/20"
```

`20` 是帖子 ID。从 X 链接中可以直接找到它：`https://x.com/eladgil/status/2133665154470683001` 对应：

```bash
curl -s "https://api.fxtwitter.com/2/status/2133665154470683001"
```

返回的 JSON 里，最常用的是这几个字段：

- `code`：结果码。文档特别提醒，不要只看 HTTP 状态码，响应体里的 `code` 也要检查。
- `status`：主帖，包含作者、正文、发布时间、互动数据和媒体。
- `thread`：线程中的相关帖子；单条独立帖子时可能为空。
- `article`：主帖是 X Article 时出现，包含标题、预览文字、正文 `content` 和媒体实体。

拿上一篇的 Elad Gil《AI 10X acceleration in 2027》实测：`/2/status/2133665154470683001` 返回了 `status.article.content.blocks` 的 111 个正文块、`entityMap` 和 12 个 `media_entities`。也就是说，Agent 能拿到长文正文和配图信息，而不只是「有一篇文章」的卡片。

## 除了单条帖子，还能读什么

v2 还提供了按 ID 或用户名读取的入口：

- 单条帖子：`GET /2/status/{id}`
- 展开线程：`GET /2/thread/{id}`
- 线程与回复：`GET /2/conversation/{id}`
- 用户资料：`GET /2/profile/{handle}`
- 用户近期帖子：`GET /2/profile/{handle}/statuses`
- 用户文章列表：`GET /2/profile/{handle}/articles`
- 趋势话题：`GET /2/trends`

文档里还有 media、followers、following 等更细的端点，以及一份 OpenAPI 描述：`https://api.fxtwitter.com/2/openapi.json`。需要留意：文档导航中 search、quotes、typeahead 等操作目前标着 unavailable，所以它更适合「按链接或账号取内容」，而不是当完整搜索 API 用。

## 把这句话交给 Agent 就行

不用给 Agent 装插件，直接告诉它用 fxtwitter 请求：

```text
读取这条 X 的内容：<X 链接>。
请用 fxtwitter API，不要抓取网页：
https://api.fxtwitter.com/2/status/<从链接里取出的帖子 ID>
先检查返回的 code；正文读 status.text，线程读 /2/thread/{id}，
用户资料读 /2/profile/{handle}。
如果返回 status.article，请按顺序读取 article.title、article.preview_text
和 article.content.blocks，并保留原文链接；需要图片时看 article.media_entities。
```

旧版 `/{handle}/status/{id}` 路径仍然可用，但文档说它不包含全部最新功能；新代码建议直接用 `/2/` 路径。

## 为什么适合 Agent

- **结构化。** 拿到的是 JSON，不用解析动态网页，也少了那层「页面里到底哪段是正文」的猜测。
- **无登录。** 实测不填 Cookie、不带 API Key 也能直接请求公开内容。
- **X Article 也能读。** 长文正文以 `blocks` + `entityMap` 返回，Agent 可以按顺序还原文字。
- **开源，能自托管。** 代码在 `FxEmbed/FxEmbed`，MIT 许可；如果担心公共实例的限流或稳定性，可以按官方文档部署自己的实例。

## 边界

- 文档写明的限流是 **每个 IP 每分钟 1000 次请求**（约 16.7 次/秒）。同一出口 IP 下的多个 Agent 会共享这个额度，批量任务要自己节流。
- 公共实例目前免费、无需 Key，但限流数字、字段结构和服务可用性都可能变化；重要用途请以官方文档为准。
- 这是第三方服务，与 X Corp 没有关联。内容版权仍归原作者，再发布时请遵守 X 的条款和当地法律。
- 它按公开链接读取内容；涉及私密账号、已删除帖子或需要登录才能访问的内容，不要指望用它绕过权限。
- 文档导航里的 search、quotes、typeahead 等操作目前标着 unavailable；它更擅长「按链接取内容」，不是万能检索接口。

## 入口

- API 总览：https://docs.fxembed.com/api/introduction/
- FxTwitter API 参考：https://docs.fxembed.com/api/twitter/
- OpenAPI：https://api.fxtwitter.com/2/openapi.json
- 开源仓库：https://github.com/FxEmbed/FxEmbed
- 自托管说明：https://docs.fxembed.com/deployment/

> 本文写于 2026 年 12 月 21 日；接口与限流以官方文档为准。
