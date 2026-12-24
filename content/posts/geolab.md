---
title: "GEOLab：GEO 研究资料库"
summary: "GEOLab 是一个公开的 GEO / AEO / AI Search 研究资料库，整理论文导航、跨平台引用实验、CN-GEO 中文生成式搜索数据，以及 GEO 白皮书、红皮书与蓝皮书。项目提供 GitHub Pages 在线阅读入口和固定版本 v0.1.0 的轻量 Viewer。"
date: 2026-12-24T23:05:00+08:00
tags: ["GEO", "AI搜索", "研究资料"]
accent: "cobalt"
pinned: false
draft: false
---

GEOLab 是一个围绕生成式引擎优化（GEO）、答案引擎优化（AEO）与 AI 搜索的公开研究资料库。仓库位于 github.com/yaojingang/GEOLab，在线阅读入口为 yaojingang.github.io/GEOLab/；截至 2026 年 12 月 24 日，仓库有 824 stars、168 forks 和 6 个未关闭 issue，最近一次推送为 2026-11-25。

项目以「用可复查的数据，研究 AI 搜索如何选择信源、吸收内容与呈现实体」为说明，内容由跨平台引用实验、CN-GEO 中文生成式搜索数据、论文导航、白皮书与研究文章目录构成。网站首页展示了这些资源的入口和公开统计数字；本次可访问的页面包括首页、论文导航、论文互动学习地图和三本 GEO 文档的目录页。

## 项目定位与维护状态

GitHub API 显示，GEOLab 仓库创建于 2026-04-21，默认分支为 `main`，主要语言标记为 HTML，仓库体积约 634 MiB（GitHub 的 size 字段为 648,883 KiB）。最近提交 `c4c7bf5`（2026-11-25）的主题为补充第二届 GEO 大会的 23 个公开演讲；更早的提交包括发布国内 GEO 白皮书、红皮书与蓝皮书，以及上线带访客统计的互动学习地图。

项目当前的最新 Release 为 v0.1.0，发布于 2026-07-24，包含轻量 Viewer 压缩包、SHA-256 校验文件、manifest 以及 Windows 与 Linux 安装脚本。该 Release 的变更记录和仓库许可文件仍使用早期名称「GEO Citation Lab」；访问原名仓库路径会重定向到 GEOLab。网站首页最后修改时间为 2026-11-25，首页说明当前研究文章目录已经建立，等待首批文章。

许可采用分范围安排：代码、分析脚本、安装脚本、工作流和 Skill 使用 MIT 许可证（`LICENSE-CODE`）；仓库原创的文字、研究报告、文档、可视化和目录元数据使用 CC BY 4.0（`LICENSE-CONTENT`）；论文 PDF、来源数据和其他第三方材料保持各自原有条款。GitHub 的许可证识别结果因此显示为 `NOASSERTION`，具体条件需要分别查看上述文件与 `THIRD_PARTY_NOTICES.md`。

## 资料库构成与公开规模

README 将资料分为五类：`01-experiments/` 保存跨平台实验、分析脚本与报告；`02-papers/` 保存 GEO / AEO / AI Search 论文与主题导航；`03-datasets/` 保存 CN-GEO 引用数据及分析；`04-whitepapers/` 收录白皮书、红皮书、蓝皮书和行业指南；`05-articles/` 面向有数据、方法或来源支持的原创研究文章，目前尚未收录首批内容。

网站与 README 公开的主要规模如下，均属项目自述或仓库统计：

- CN-GEO 原始引用记录 214,119 条，覆盖 12 个国内 AI 平台与终端形态，包含 9,878 个规范信源和 107,659 个规范页面，数据以 64 个 JSONL 分片发布，并提供 Parquet、DuckDB、数据字典和质量报告。
- 跨平台实验包含 602 条受控 Prompt、21,143 条有效搜索层引用、23,745 条 citation-level 特征记录，以及从 18,151 个成功抓取页面提取的 72 维特征。
- 论文索引收录 122 篇文献，按 18 个主题分类，时间跨度标注为 1955–2026 年；论文导航页标注已保存全文 121 篇（PDF 120 篇、网页全文 1 篇），README 则说明仓库保存 65 份原有 PDF，新增全文保留原站链接。
- GEO 在线能力测试由 30 道场景题构成，满分 100 分，输出六维能力报告；测试页面位于 ai.laoyao.cn/geo/。
- 三本 GEO 文档由姚金刚、向阳乔木编写，2026-11-06 导出的版本共 618 页，提供 HTML 在线阅读与 PDF 下载。

首页说明还提到，GitHub 代码页面直接打开 `.html` 文件通常只显示源码，在线阅读应使用 GitHub Pages 入口。首页、论文导航与学习地图页面的 HTML 中均包含百度访客统计脚本；学习地图页面则注明学习进度保存在本机浏览器中。本次没有在站点上找到独立的隐私政策页面。

## 两条实证研究主线

README 将当前资料归纳为两项实证研究，分别对应两篇 arXiv 论文。

第一项研究的作者为 Zhang Kai、He Xinyue、Yao Jingang，论文题为《From Citation Selection to Citation Absorption: A Measurement Framework for Generative Engine Optimization Across AI Search Platforms》（arXiv:2604.25707）。研究将生成式搜索拆为「引用选择」与「引用吸收」两个可观察结果：前者考察平台是否触发搜索以及哪些信源进入引用列表；后者考察被引用页面在语言、证据、结构和事实层面对最终答案的参与程度。项目提供的实验材料包括 Prompt、CSV、分析脚本、Markdown 报告与 HTML 报告。

该实验总结的三项观察包括：Perplexity 与 Google 在样本中平均引用更多信源，ChatGPT 引用较少，但成功抓取页面的平均引用影响力更高；高影响力页面往往更长、分段更清楚，也更常见定义、数字、对比和操作步骤，单独采用 Q&A 格式未表现出吸收优势；内容匹配度、结构与证据密度同吸收深度相关。README 明确说明，后两项属于静态样本中的描述性统计与相关性分析，不能直接当作因果关系。

第二项研究为中文生成式搜索的引用与实体曝光研究，论文题为《What Do Chinese-Language Generative Search Engines Cite and Surface? A Large-Scale Empirical Study》（arXiv:2607.15771），作者为 Tao Zhen、Yue Liu、Gege Zhang、Yixuan Niu。论文分析了四个中文大模型产品的八个 Web 与 App 界面，研究引用行为、实体曝光和跨界面一致性；README 给出的核心结论是，同一平台的 Web 与 App 信源集合存在系统差异，界面类型会影响跨平台比较。本次通过 arXiv API 核实了两篇论文的标题、作者与提交时间，但未下载全文逐项复核论文结论。

## 论文导航与互动学习地图

论文导航页（`/02-papers/`）标注 2026-11-04 更新，显示 122 篇已收录论文、18 个主题和 5 条学习路线，并可按标题、作者、年份检索，按主题顺序、年份或标题排序。页面中的分类筛选包括 GEO 基础框架、GEO 方法优化、GEO 测量评估、AI 搜索实证、AEO 理论整合、风险操纵、垂直多模态、AI 搜索架构与 Agentic Search、RAG 检索优化等；年份筛选覆盖 1999 年及以前至 2026 年。页面还标明「已保存全文 121 篇，另有 1 篇仅题录」，其中 PDF 120 篇、网页全文 1 篇。

互动学习地图（`/02-papers/interactive-guides/`）与论文导航配套，索引 122 篇文献，提供 121 篇互动解读、2,783 个白板页和 5 条学习路线。页面介绍称，学习地图提供通俗与专业两种模式、逐页讲稿与自测反馈，并标注论文版本、原文入口和证据范围；学习进度保存在浏览器本地。项目声明该地图沿用 PGS v2.0 白板课堂规范，原创解读采用 CC BY 4.0，论文版权归原作者所有。学习地图页面还包含背景音乐播放控件。

## 白皮书、红皮书与蓝皮书

`04-whitepapers/` 收录姚金刚、向阳乔木编写的三份 2026-11-06 导出版本文档：

- 国内 GEO 白皮书：AI 搜索时代的品牌增长新范式，245 页，PDF 约 8.2 MB。
- GEO 红皮书：生成式引擎优化的伦理边界、作弊风险与治理手册，204 页，PDF 约 7.5 MB。
- GEO 蓝皮书：企业与 GEO 服务商合作评估指南，169 页，PDF 约 12.5 MB。

每份文档均提供 HTML 在线阅读与 PDF 下载。目录页说明，页面提供的是该次导出的阅读与下载版本，并附来源与版本说明以及 SHA-256 校验值；文档持续更新，具体版本以站点与仓库文件为准。本次只打开了白皮书目录页，没有逐页阅读三份文档，也没有下载 PDF 复核内容。

## 许可、数据来源与使用边界

项目的数据与内容来源分为三类：跨平台实验由仓库保存 Prompt、数据、管线与报告，并作为 arXiv:2604.25707 的公开数据入口；CN-GEO 基于 WENDAOstudy/cn-geo-citation-dataset（CC BY 4.0）整理，提供清洗、查询和可视化分析；论文 PDF 的著作权归原作者或出版方，仓库只提供主题整理、来源链接和文件清单。再发布时需要保留 `LICENSE`、`LICENSE-CODE`、`LICENSE-CONTENT`、各级目录许可文件与 `THIRD_PARTY_NOTICES.md`，并注明来源和修改情况。

README 也列出了数据本身的限制。跨平台实验来自一次静态研究快照，目前没有为每条记录提供统一采集时间戳。CN-GEO 原始层缺少完整回答、回答批次、模型版本和采集时间，因此可以直接研究来源覆盖与跨平台共识，但研究趋势、情感、严格引用排名和品牌推荐率还需要更多回答级数据。不同论文、原始数据和清洗仓库使用各自的样本范围与处理口径，引用数字时应以对应论文或数据版本说明为准。

白皮书与论文的研究结论均属于作者自述或项目文档所载结果；本次没有独立复算数据、没有检查全部分析脚本，也没有验证学习地图中的逐篇解读。站点上的公开统计数字会随仓库和页面更新而变化。

## 获取与访问

- 在线首页：https://yaojingang.github.io/GEOLab/
- GitHub 仓库：https://github.com/yaojingang/GEOLab
- 论文导航：https://yaojingang.github.io/GEOLab/02-papers/
- 论文互动学习地图：https://yaojingang.github.io/GEOLab/02-papers/interactive-guides/
- GEO 白皮书、红皮书与蓝皮书：https://yaojingang.github.io/GEOLab/04-whitepapers/
- CN-GEO 多维分析报告：https://yaojingang.github.io/GEOLab/03-datasets/reports/final/CN-GEO_%E5%A4%9A%E7%BB%B4%E6%95%B0%E6%8D%AE%E5%88%86%E6%9E%90%E6%8A%A5%E5%91%8A.html
- 跨平台实验 HTML 报告：https://yaojingang.github.io/GEOLab/01-experiments/04-repet/final_report.html
- 最新 Release（v0.1.0）：https://github.com/yaojingang/GEOLab/releases/tag/v0.1.0
- 论文一：https://arxiv.org/abs/2604.25707
- 论文二：https://arxiv.org/abs/2607.15771

README 说明了两种使用方式。只想阅读时，可直接打开 GitHub Pages 或使用 v0.1.0 Release 提供的轻量 Viewer；Viewer 包约 0.93 MiB，包含自包含研究报告和可搜索论文目录，安装脚本会校验 SHA-256，不需要 Git、Python、Node 或 Docker。需要完整数据并准备分析环境时，README 提示克隆仓库约 641 MiB，并配置 Python 3.11 与 `uv`。在线站点内容在 2026 年 10–11 月仍有更新，而轻量 Viewer 仍固定在 v0.1.0；本次没有核验离线包是否包含这些后续新增内容。

## 来源说明

本文依据 GEOLab 仓库 README、`LICENSE`、`LICENSE-CODE`、`LICENSE-CONTENT`、Release v0.1.0 说明、公开 issue 列表与 GitHub API 数据，GEOLab 首页、论文导航、互动学习地图与白皮书目录页，以及 arXiv API 和两篇论文的题录信息撰写。资料截至 2026-12-24；仓库最近提交为 `c4c7bf5`（2026-11-25），最新 Release 为 v0.1.0（2026-07-24）。本次未克隆仓库、未运行分析管线、未逐篇阅读论文或互动解读，也未下载 PDF 或轻量 Viewer 进行校验；文中统计数字和项目结论均来自项目公开材料，具体内容与使用条件请以官方最新页面为准。
