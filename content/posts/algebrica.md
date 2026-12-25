---
title: "Algebrica：开放数学知识库"
summary: "Algebrica 是一个免费、无广告、面向大学水平的数学知识库；其 GitHub 仓库公开了 330 个英语条目文件、144 个意大利语 Markdown 文件、6 个站点页面与 396 幅 SVG，内容采用 CC BY-NC 4.0。本文记录仓库结构、编辑流程、许可与当前进度。"
date: 2026-12-25T22:15:00+08:00
tags: ["数学", "知识库", "开放内容"]
accent: "cobalt"
pinned: false
draft: false
---

Algebrica 是 Antonio Lupetti 创建并维护的免费数学知识库，作者是常驻罗马的工程师。GitHub 仓库 `antoniolupetti/algebrica` 不是网站应用的源码仓库，而是站内条目内容源文件的发布地：其中包含 Markdown 与 LaTeX 条目、可编辑 SVG 插图、站点说明页面，以及部分意大利语译文。本文依据 2026 年 12 月 25 日可访问的 GitHub API、仓库 README、`LICENSE.md` 与 `pages/` 目录文件撰写；本机网络无法直连 `algebrica.org`，站点侧信息仅采用仓库内的对应页面文件与公开搜索索引摘要。

> Algebrica is a free, ad-free, university-level mathematics knowledge base.
>
> —— 仓库 README

## 项目定位与版本状态

README 将 Algebrica 定位为面向大学水平的数学知识库，强调清晰、结构与概念上的连贯；站点内容免费、无广告，也不要求注册。`pages/about.md` 说明，作者在开始写作时希望做一个“内容优先”的学习场所，条目之间通过内部链接相互关联，并配有可编辑的数学图示。站点介绍还称，2026 年 3 月，Algebrica 的若干帖子在 X 上传播后带来了显著访问增长。

仓库 API 在 2026 年 12 月 25 日返回的数据显示：仓库创建于 2026 年 4 月 24 日，默认分支为 `main`，共有 1,238 个 stars、80 个 forks、15 个 watchers 与 1 个未关闭 issue；最近一次推送为 2026 年 12 月 24 日 17:21:36 UTC，最新提交为 `4098f69`，提交说明是“Content update”。仓库的 topics 为 `ai`、`mathematics`、`ml`、`nlp`。GitHub Releases 页面没有发布记录；贡献者 API 只列出 `antoniolupetti` 一人。

关于起始时间，仓库 README 和 `pages/editorial-process.md` 写的是 2023 年 10 月，`pages/about.md` 写的是 2023 年 5 月。两处公开文字并不一致，本文不将其统一为某一个确定月份。

## 站点与仓库规模

公开搜索索引返回的 `algebrica.org` 首页摘要显示站点有 331 篇已发布文章（published posts）；截至 2026 年 12 月 25 日的仓库树则包含 330 个非意大利语、非 `pages/` 目录的 Markdown 文件。README 称截至 2026 年 9 月约有 300 条。这三组数字并非同一时点、同一口径的统计：站点可能按索引或页面类型计数，仓库条目数量也会随提交变化；本文保留各自来源，不将它们强行对齐。

仓库树共有 482 个 Markdown 文件，可分为四组：

- 330 个英语条目文件，覆盖函数、积分、概率与统计、方程、多项式、三角学、数系、级数、导数、不等式、代数结构等主题目录；
- 144 个位于各主题 `IT/` 子目录下的意大利语 Markdown 文件；
- 6 个站点页面文件，包括 `about.md`、`editorial-process.md`、`founding-supporters.md`、`privacy-policy.md`、`bibliography.md` 与 `analytics.md`；
- 根目录的 `README.md` 与 `LICENSE.md`。

除 Markdown 外，仓库树中还有 396 个 SVG 与 7 个 PNG 文件。以 `numbers/natural-numbers.md` 为例，条目文件头部有 YAML frontmatter，字段包括 `title`、`source`、`license` 与 `tags`；正文使用 LaTeX 公式，并通过相对路径引用 `svg/` 目录中的插图。这种组织方式使条目正文、公式源码和矢量图能够同时进入 Git 版本历史。

README 的“Current Priorities”清单中，基础设施、全部数学条目迁移到 Markdown、将已有图形转换为可编辑 SVG 三项已勾选；继续扩充主题与参考资料、完成概念关系的本体模型、构建交互式语义图三项尚未勾选。README 还称仓库会逐步纳入“semantic JSON layer”；但截至本次抓取的仓库树，除 `.github/FUNDING.yml` 外，没有发现 JSON 或语义数据文件，也没有可见的站点应用代码。

## 编辑流程与工具使用

README 与 `pages/editorial-process.md` 说明，每个条目都从零开始撰写：作者比较大学教材、讲义与参考著作中的定义和记号，将材料整理为一条连贯的叙述，并在站点参考文献页面列出所用来源。仓库作者还公开说明，英文不是其母语；他使用 Grammarly 做校对与文风调整，并使用 Codex（README 还提到 Claude Cowork）辅助处理条目之间的内部链接、英语句式、表达一致性与潜在错误。作者强调，数学内容由他本人撰写，并会逐项核实 AI 工具指出的问题。

这些工具说明属于作者自述；仓库未提供逐条审稿记录或第三方评审报告，不能据此把“内容由作者撰写”理解为经过独立同行评审。站点的赞助页面介绍，Algebrica 通过阶段性的“founding supporters”捐款活动维持运营，站点不上广告、不需要注册；`pages/privacy-policy.md` 同时说明，站点使用 SiteGround 服务器日志、Google Analytics 与 Jetpack，并处理订阅通讯所需的电子邮箱，相关 Cookie 声明要求用户同意。

## 许可与使用边界

仓库的 `LICENSE.md` 针对“Algebrica Content License”写明：站点上的文本、解释与原创材料采用 Creative Commons Attribution-NonCommercial 4.0 International（CC BY-NC 4.0）许可。使用者可以复制、分发、改编和再创作，但必须注明作者、链接到来源并说明是否修改；不得将材料用于商业目的。

这一定义意味着三件事：

- 仓库内容属于开放获取的“内容”，并非通常意义上的开放源代码软件许可；项目没有在仓库中声明站点应用的源代码许可，也没有在 `pages/` 或 README 中给出站点代码仓库。
- GitHub API 将仓库的 `license` 字段识别为 `NOASSERTION`，原因是自定义的 `LICENSE.md` 未被 GitHub 的许可证检测器识别；内容许可仍以 `LICENSE.md` 与 README 的明确表述为准。
- “免费”“开放”描述的是访问与再利用方式；由于含非商业限制，商业使用、商业培训产品或付费转载都需要另行取得授权。SVG 文件与文字条目同处 CC BY-NC 4.0 的内容范围内。

## 当前进度与已知限制

从仓库 README、页面文件和 issue 状态可见，Algebrica 仍是一个以单一维护者为主、持续修订中的内容项目。GitHub API 的最新快照显示一项未关闭 issue，标题为“Fix proof and definition errors in core entries”（核心条目的证明与定义错误修正）；历史 issue 中也出现过对失效下载链接和参考文献链接的修复。仓库没有可见的自动化数学验证、链接检查工作流或正式发布版本，内容正确性主要依赖作者维护与读者反馈。

对该项目的阅读与引用需要保留以下边界：本文没有逐条核验数学证明与定义，也没有注册、订阅或联系作者；仓库声明的条目数量、stars、forks 与 issue 状态都会继续变化；站点首页“331 篇”的统计来自公开搜索索引摘要，未能在本次环境中直接打开站点核对，站点实际页面、订阅流程与统计数据应以访问时的 `algebrica.org` 为准。截至本次抓取，仓库树中也尚未出现 README 所述的语义 JSON 数据层或交互式语义图。

## 获取与参考

- 项目首页：https://algebrica.org/
- GitHub 仓库：https://github.com/antoniolupetti/algebrica
- README：https://github.com/antoniolupetti/algebrica/blob/main/README.md
- 内容许可：https://github.com/antoniolupetti/algebrica/blob/main/LICENSE.md
- 关于页面源文件：https://github.com/antoniolupetti/algebrica/blob/main/pages/about.md
- 编辑流程源文件：https://github.com/antoniolupetti/algebrica/blob/main/pages/editorial-process.md
- 赞助说明源文件：https://github.com/antoniolupetti/algebrica/blob/main/pages/founding-supporters.md
- 隐私政策源文件：https://github.com/antoniolupetti/algebrica/blob/main/pages/privacy-policy.md
- 示例条目：https://github.com/antoniolupetti/algebrica/blob/main/numbers/natural-numbers.md
- 作者 X 账号：https://x.com/antoniolupetti

> 来源说明：本文依据 `antoniolupetti/algebrica` 仓库在 2026 年 12 月 25 日可见的 README、`LICENSE.md`、`pages/` 目录文件、Markdown/SVG 文件树、GitHub API 数据与 issue 列表，以及公开搜索索引返回的 `algebrica.org` 首页、编辑流程与赞助者页面摘要撰写；仓库快照的最新提交为 `4098f69`（2026 年 12 月 24 日 UTC）。本次未直接访问 `algebrica.org`，未注册、登录、订阅或捐款，也未逐条核验文中的数学内容、下载链接或条目统计；站点统计与仓库条目数量可能因口径和更新时间不同而不一致。内容许可为 CC BY-NC 4.0，具体条件以仓库 `LICENSE.md` 与 `algebrica.org` 最新说明为准。
