---
title: "Singularity Index：AI 进展的统计指数"
summary: "Singularity Index 是 Will DePue 维护的公开指标站，用 40 项测度合成月度指数，并用图表对比增长最快的指标与长期停滞的指标。本文记录其权重与方法、最新读数、数据 API、版本差异和页面边界，资料截至 2026 年 12 月 28 日。"
date: 2026-12-28T21:20:00+08:00
tags: ["AI", "数据", "指数"]
accent: "ember"
pinned: false
draft: false
---

> “The charts of the singularity.” —— Singularity Index 页面描述

Singularity Index 是一个以统计图表追踪人工智能进展的公开站点，由 Will DePue 维护。它把训练算力、投资、研究产出、使用率、模型能力和生产率等指标汇总成一个月度指数，同时在首页展示一组变化较快或长期停滞的单独图表。本文依据站点首页、About 页、公开 API 与 GitHub 仓库整理，资料截至 2026 年 12 月 28 日。

## 指数如何构成

关于页面写明，当前指数合并 **40 项 AI 进展与使用指标**，每项固定权重为 2.5%，指数在 2000 年 1 月以 100 为起点，150 表示相对起点上升 50%。40 项指标分为六组：

- 计算（15%）：最大估算训练算力、CPU 与 GPU 的峰值 FP32 能效、全球半导体销售额、台积电月度营收、英伟达数据中心营收、以 H100 当量计 AI 芯片销量。
- 投资（17.5%）：美国 IT 设备与软件投资、美国 R&D 投资占 GDP 比例、四家超大规模厂商资本开支、美国数据中心建设支出、AI 数据中心估算功率容量、全球数据中心用电、AI 占全球风险投资比例。
- 研究与软件（10%）：arXiv 投稿总量、NeurIPS 投稿、全球公开 GitHub push、月度 CVE 发布量。
- 采用（22.5%）：全球在运工业机器人、美国线上零售占比、FDA 批准的 AI 医疗器械、Ramp 付费使用 AI 的客户、美国生成式 AI 使用者、欧盟企业 AI 使用、英国本科生 AI 使用、OpenRouter 前 50 模型月 token 量、编程 Agent 的 npm 下载量。
- AI 能力（25%）：METR 1.1 任务时长、ARC-AGI-2 最佳成绩、SWE-bench Verified、GPQA Diamond、达到 GPQA 70% 的最低成本、Humanity's Last Exam、SciCode、FrontierMath Tier 4、Remote Labor Index、APEX-Agents。
- 生产率与成本（10%）：美国劳动生产率、全球人均 GDP、美国经通胀调整的小时报酬、美国软件投资价格。

页面说明，如果某项指标缺少可用的同比对照，它的 2.5% 权重不会被使用。2026 年 12 月 28 日查询 `/api/v1/index?latest=1` 时，最新数据点为 **2026 年 11 月，指数 157.9375**，同比上升 **19.86%**；该月有 **32 项**输入、启用权重合计 **0.8**，即 20% 的权重当月未使用。同一接口返回的完整序列从 2000 年 1 月的 100 开始，共 323 个月度点。

## 计算方法

About 页给出的计算口径如下：

- 每项指标的季度变化连续使用三个月，年度变化连续使用十二个月；下一次数据延迟时，季度数据最多多沿用两个月，年度数据最多多沿用六个月。跨方法变更不作比较。
- 采用占比、风险投资占比和能力测试分数这类指标，先用本年百分比减去年百分比，再除以 100。例如从 20% 升到 25% 计作 0.05。
- 其他指标先把 2025 年的固定平均值加到当期和对比期读数上，再取比值的自然对数；成本类指标先取倒数，让成本下降对应指数上升。
- 每项变化 x 经 `ln(2) × tanh(x / ln(2))` 限幅；乘以 2.5% 后相加，再用半衰期两个月的指数移动平均平滑。当月新指数等于上月指数乘以 `exp(平滑变化 / 12)`。
- 历史数据修订会改变此后的指数水平；页面也在各图表旁说明，图形本身不能证明变化的原因。

因此，157.9 是 40 项指标的固定权重合成结果，不是对“奇点日期”的预测，也不是对任何单一模型或公司的评分。

## 首页图表

首页主体是一张从 2000 年到 2026 年 11 月的指数折线图，粗黑线代表综合指数，多条灰色线代表单项指标，图上标出 ChatGPT 发布位置。图表支持 3Y、5Y、Since 2000 三种时间范围和 LIVE 切换。

首屏下方按“与典型年度变化的差距”排列了若干栏目，包括 **What changed after ChatGPT?**、**Hockey sticks**、**Further data** 和 **What stayed flat?**。页面说明，排名按年度典型变化中的差距排序；每张图都包含 2016 年，只有完整周期计入排名，图形本身不能说明变化的原因。

Highlights 区域展示的单指标读数包括：CVE 发布量 6,769 条（98 个发布机构），同比 +522.7%；全球公开 GitHub push 4.076 亿次，同比 +94.8%；自诉原告占比 21.26%，同比 +3.41 个百分点；全球半导体销售额 5,177.5 亿美元，同比 +146.8%；美国超大规模厂商资本开支 2,019.2 亿美元，同比 +107.6%；OpenRouter 前 50 模型月 token 量 1,004.2 万亿，同比 +3952.4%；以及维基百科浏览量、Steam 游戏发行量等。以上均为页面在访问时的展示值，页面未对这些指标的涨跌给出因果判断。

About 页还提供了 147 个经济体与世界合计的数据表，来源包括 Microsoft AI Economy Institute、OpenAI Signals v3、GitHub Innovation Graph 和世界银行；这些外部数据分别受其自身许可约束。页面提示，不同来源的报告周期并不一致，空单元格表示缺失观测。

## 数据、API 与仓库

站点提供无需密钥的公开接口：

- `/api/v1/index`：月度指数，支持 `latest=1`、`from`、`to`；`/api/v1/index?latest=1` 返回 2026 年 11 月的单条记录。
- `/api/v1/catalog`：当前图表 ID、主题、栏目、指数分组、单位和来源。本次访问返回 **15 个主题、34 个栏目、6 个分组、281 个 series**。
- `/api/v1/series`：按主题、分组或 ID 取单条或全部序列，支持 `format=csv`；API 文档还提供了 curl 和 Python 示例。

代码与文档仓库为 `github.com/macrogrants/singularity-index`。2026 年 12 月 28 日查询时，仓库显示 **33 stars、3 forks、4 个未关闭 issue、6 次提交**；创建于 2026 年 12 月 20 日，最近一次提交为 2026 年 12 月 26 日的 `202661e`。根目录包含 README、API 文档、METHODOLOGY、CONTRIBUTING、指标目录和提案目录，**没有总括 LICENSE 文件**，也没有 Release。仓库公开的是指标定义、说明和 CSV，不是站点全部前端代码；本次未在仓库中找到生成整个首页的源码。

README 记录的 **2026 年 12 月 20 日快照**包含 140 个实时图表和 220 个其他已审阅指标；而本次 `/api/v1/catalog` 返回 281 个 series。两组数字的统计时点和“实时图表/其他指标/series”的计数口径并不相同，不能直接相加或视为一致。

## 方法版本与文档差异

仓库中同时保留了新旧两套方法说明：

- About 页和当前 API 采用 40 项指标、每项 2.5% 的权重；最新 API 返回 32 项有效输入、0.8 的启用权重。
- `METHODOLOGY.md` 的标题为 **“Index method on December 20, 2026”**，正文说明它保存的是 2026 年 12 月 20 日快照的计算方法，其中指数由 **21 项**指标构成、先做双次平滑和 0–100 归一化；README 也写明“earlier method used 21 inputs”。这是明确标注为历史版本的归档说明，不应与当前 40 项算法混用。

此外，页面内嵌数据中标记的更新月份为 2026-12，检查时间为 2026-12-28 12:39；月度指数 API 的最新点则停在 2026-11，页面标注的 HTTP Last-Modified 为 2026 年 11 月 24 日。读取数据时需要区分“页面生成/检查日期”“最新指数月份”和“来源数据截止期”。

## 边界与注意事项

About 页借 Terence McKenna 的说法，将指数定位为记录一个物种准备前往星辰时的统计变化；它没有给出奇点发生概率或时间表。指数的方法、权重、平滑与限幅都是编辑选择，本次没有独立复算 323 个月度值，也没有逐个核对 40 项输入所依赖的原始数据与延迟规则。

站点本身没有在首页或导航中提供隐私政策、服务条款或数据下载的总许可说明。页面加载了 PostHog 脚本，脚本注释称仅在正式域名发送匿名页面浏览统计，并遵守 Do Not Track 与 Global Privacy Control；本次没有对实际网络请求做抓包验证。仓库中的各指标定义及外部数据来源各自附有链接和许可说明。

另需区分名称相近的站点：**singularityindex.xyz** 是另一个独立项目（GitHub `kodasdream/singularityindex.xyz`），与本文记录的 `singularity-index.org` 在域名、作者、数据和仓库上均不相同。

## 获取与参考

- 站点首页：https://singularity-index.org/
- 关于与方法：https://singularity-index.org/about.html
- 指数 API：https://singularity-index.org/api/v1/index?latest=1
- 图表目录 API：https://singularity-index.org/api/v1/catalog
- GitHub 仓库：https://github.com/macrogrants/singularity-index
- README：https://github.com/macrogrants/singularity-index/blob/main/README.md
- API 文档：https://github.com/macrogrants/singularity-index/blob/main/API.md
- 历史方法：https://github.com/macrogrants/singularity-index/blob/main/METHODOLOGY.md

> 来源说明：本文依据 singularity-index.org 首页、About 页、`/api/v1/index?latest=1`、`/api/v1/catalog`，以及 `macrogrants/singularity-index` 仓库的 README、API.md、METHODOLOGY.md、提交记录和 GitHub API 数据撰写；资料截至 2026 年 12 月 28 日。指数最新读数与启用权重来自当日 API；图表数量与 README 快照的差异已分别注明。本文未独立复算指数、未抓包验证 PostHog 上报，也未逐项核对 40 个指标及其外部数据源；具体数值和更新状态以站点及仓库最新版本为准。
