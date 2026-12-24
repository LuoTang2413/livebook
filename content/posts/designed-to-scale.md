---
title: "Designed to Scale：交互式系统设计课"
summary: "由 Dilum Sanjaya 制作的交互式系统设计课程：40 节动画课、9 个模块，以可逐步播放的示意动画讲解请求、缓存、分片、一致性与完整系统设计。公开镜像保留的页面元数据将最初的 Vercel 版本标为免费课程；作者现行官网改为 Foundations 免费、其余 37 节需一次性付费解锁。"
date: 2026-12-24T14:05:00+08:00
tags: ["系统设计", "课程", "交互"]
accent: "ember"
pinned: false
draft: false
---

> 课程中的示意图与耗时数字是教学示例；现行官网的常见问题明确说明，它们不能直接用于生产容量规划。

Designed to Scale 是一套面向后端与系统设计学习者的交互式课程，作者为 Dilum Sanjaya（公开镜像的页面元数据标注其 X 账号为 @DilumSanjaya）。课程将系统设计概念拆成 40 节动画课，分布在 9 个模块中，并提供 21 种语言界面。用户提供的存档地址是 `https://designed-to-scale.vercel.app/`。

本次核对期间，该 Vercel 地址在当前网络环境下无法建立连接。以下内容依据三类公开材料交叉整理：越南语本地化镜像 `mitokm/designed-to-scale-vi` 的 README 与 `index.html`（其 canonical 与 Open Graph 地址仍指向该 Vercel 页面，提交时间为 2026 年 11 月 22 日）；独立重写版本 `lprakashv/designed-to-scale` 的 README 与 `content/course.json`（其说明章节名、课时名与顺序沿用 Dilum Sanjaya 的课程，正文与图示独立编写，最新提交为 2026 年 11 月 26 日）；以及作者现行官网 `designedtoscale.app`（2026 年 12 月 24 日访问）。

## 课程结构

现行官网与两个公开镜像均显示课程为 40 节、9 个模块。现行官网使用的模块名为：

1. Core Concepts：3 节（请求生命周期、延迟与吞吐、容量估算）；
2. System Scaling：5 节（垂直与水平扩展、负载均衡、无状态服务、缓存、CDN）；
3. Data Systems：11 节（SQL 与 NoSQL、索引、存储引擎、复制、分片、一致性哈希、唯一 ID、CAP、共识、事务、对象存储）；
4. Service Communication：4 节（REST、RPC 与 GraphQL、消息队列、发布订阅、轮询、SSE 与 WebSocket）；
5. System Reliability：4 节（冗余与故障转移、限流、超时重试与熔断、可观测性）；
6. System Architecture：4 节（单体与微服务、服务发现、Saga、批处理与流处理）；
7. Application Security：3 节（认证、授权、传输与静态加密）；
8. Testing & Delivery：2 节（测试策略、CI/CD 与部署）；
9. Applied System Design：4 节（HLD 与 LLD、URL 短链、信息流、聊天系统）。

2026 年 11 月的镜像使用另一组模块名：Foundations、Scaling、Data & Storage、Communication、Reliability、Architecture、Security、Shipping、Whole Systems；课时顺序与数量与现行官网一致。这个差异表明课程目录曾经过重新命名，但本次核对未能确认两版之间是否还有内容级别的差异。

## 交互方式

课程的每一节并非静态文章，而是由一张可逐步播放的示意图组成。镜像说明称图示为等距动画，用户可播放或回退步骤，观察请求、响应、刷新与写入沿连线的运动；延迟、吞吐量、健康服务器数量与缓存命中率等数值随步骤变化。镜像 README 列出的操作包括空格播放、`R` 回退、缩放以及明暗主题切换。

现行官网页面说明课程支持搜索、语言切换与本地进度记录；镜像首页的初始化脚本显示语言与主题偏好写入 localStorage，步骤链接形如 `/#/request-lifecycle/1`。`index.html` 中预置了 21 种语言选项：英语、阿拉伯语、德语、希腊语、西班牙语、法语、希伯来语、印地语、印尼语、意大利语、日语、韩语、荷兰语、波兰语、葡萄牙语、俄语、土耳其语、乌克兰语、越南语、简体中文与繁体中文；镜像默认显示越南语，其保留的原始 Open Graph 与 schema 元数据仍为英语。

## 现行官网与访问方式

作者当前的官方站点位于 `https://designedtoscale.app/`。该站首页标题为 “System Design in 40 Animated Lessons”，页面说明课程为 40 节动画课、9 个模块，并保留逐步播放、搜索、语言切换与本地进度功能。当前版本改为部分付费模式：

- Foundations 模块可免费开始，页面显示另有 37 节互动课程需要通过 PRO 解锁；
- 首页与定价页标价为 US$7.99 一次性付款，标注为原价 US$9.99 的八折上线优惠，无订阅、自动续费或周期性费用；
- 购买前需使用 Google 账号登录，结账由 Waffo Pancake 或 Dodo Payments 提供；
- 定价页写明 Foundations 免费，购买后解锁全部 40 节互动课程；退款遵循其使用条款。

现行官网 FAQ 明确说明，示意图与耗时数据是教学示例，不能直接用作生产容量规划；实际容量规划需要基于自己的请求率、负载、缓存命中率与尾延迟进行测量。以上价格、免费课时与折扣均为 2026 年 12 月 24 日访问所见，可能调整。原 Vercel 地址当前是否仍提供最初的免费版本、是否跳转到现行官网，本次未能直接确认；镜像副本的页面元数据将 `isAccessibleForFree` 标为 `true`，其 canonical 与 Open Graph 地址仍指向该 Vercel 页面。

## 适用对象与限制

课程适合需要补强后端基础、准备系统设计面试或复核架构取舍的读者；最终模块给出了 URL 短链、信息流与聊天系统三个完整系统设计案例。课程的重点是理解各种架构选择的代价与二阶影响，而不是提供可以直接复制的生产配置。

主要限制包括：本次未能直接打开用户提供的 Vercel 地址，也未完整播放全部课程，无法确认原站的全部视觉效果与翻译质量；现行官网的付费方案、模块名称与课程可用范围与镜像所见的初始版本存在差异；课程图示与数字属于教学模拟，不应作为生产容量规划或性能测试的依据。

## 获取与参考

- 原始存档地址：https://designed-to-scale.vercel.app/
- 作者现行官网：https://designedtoscale.app/
- 定价与免费范围：https://designedtoscale.app/pricing/
- 关于页面：https://designedtoscale.app/about/
- 越南语本地化镜像：https://github.com/mitokm/designed-to-scale-vi
- 镜像首页元数据：https://github.com/mitokm/designed-to-scale-vi/blob/main/index.html
- 独立重写版本：https://github.com/lprakashv/designed-to-scale

> 来源说明：本文依据公开的越南语本地化镜像 `mitokm/designed-to-scale-vi`（初始提交 55760df，2026-11-22）的 README 与 `index.html`、独立重写版本 `lprakashv/designed-to-scale`（最新提交 189289c，2026-11-26）的 README 与 `content/course.json`，以及作者现行官网 `designedtoscale.app` 首页、About 与 Pricing 页面撰写，资料截至 2026-12-24。归档目标 `designed-to-scale.vercel.app` 在本次网络环境下连接被重置，未能直接查看或实机测试互动课程；镜像中标注的模块名、默认语言与免费元数据与现行官网存在版本差异。价格与访问方式以官方最新信息为准。
