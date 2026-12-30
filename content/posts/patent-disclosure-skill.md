---
title: "中国专利.skill：专利交底书写作"
summary: "中国专利.skill（patent-disclosure-skill）是 handsomestWei 以 MIT 许可开源的 AgentSkills 技能包，包含交底书、专利布局、申请文件、检索、解读、审查答复等 11 个子技能。本文记录仓库结构、工作流、安装依赖与专利实务边界，资料截至 2026 年 12 月 31 日。"
date: 2026-12-31T08:00:00+08:00
tags: ["专利", "AI Agent", "开源"]
accent: "moss"
pinned: false
draft: false
---

> 不会写专利也没关系：材料丢进来，挖出真正能保护的点、查一圈在先技术，直接变成能交差的交底书（发明 / 实用新型 / 外观）。
>
> ——仓库 README 对交底书技能 `patent-disclosure` 的说明

**中国专利.skill**（仓库名 `patent-disclosure-skill`）是一个面向专利检索、专利点挖掘与申请材料撰写的 AgentSkills 技能包。它把专利实务拆成 11 个可组合的子技能，配套 Markdown 模板与 Python 脚本；作者是 GitHub 用户 handsomestWei，代码采用 MIT 许可。用户提供的中文名称与仓库标题一致；从安装方式看，它并不只面向 Claude Code，也可按 AgentSkills 目录约定接入 Cursor 等支持技能目录的代理工具。

## 仓库与版本

GitHub API 在 2026 年 12 月 31 日返回的数据显示，仓库创建于 2026 年 4 月 7 日，累计 14,652 个星标、1,569 个复刻和 20 个未关闭 issue，最近一次推送为 12 月 30 日；代码树约 790 个文件，其中 Python 文件 308 个、Markdown 文件 183 个。仓库没有 GitHub Release，当前判定版本需查看根目录 `SKILL.md` 中的 `version` 字段；README 与技能入口均以主分支为准。根目录的 `SKILL.md` 声明版本 5.7.0、可由用户主动调用，并列出 `Read、Write、Edit、Grep、Glob、WebSearch、Bash` 等代理工具权限。

仓库结构按「根入口 + 子技能」组织：`skills/` 下每个子技能有独立的 `SKILL.md`、README 和脚本，`docs/` 放示例材料与效果图，根目录另有 `INSTALL.md`、`requirements.txt` 和 `LICENSE`。MIT 许可证版权年份为 2026。

## 11 个子技能

README 列出的子技能覆盖专利工作的不同环节，分别是：

- **交底书编写**（`patent-disclosure`）：从技术材料中挖掘专利点、查新并撰写发明、实用新型或外观设计交底书。
- **专利布局**（`patent-layout`）：按「1 件核心 + N 件外围」拆分保护范围，生成布局页面，确认后再分件撰写交底；该技能需要用户点名触发。
- **申请文件**（`patent-application`）：把已有交底改写为权利要求书、说明书、摘要与附图，并支持发明母案与分案规划。
- **案卷会稿**（`patent-docket`）：在同一流程中先后产出交底书和申请文件。
- **专利蒸馏**（`patent-distill`）：从已有申请文件中学习文风与权利要求取舍思路。
- **通俗解读**（`patent-reader`）：把公开号或 PDF 转成面向非专业人士的说明笔记，并可接入 Obsidian。
- **专利地图**（`patent-map`）：从已解读的专利库生成语义地形、申请人四象限、同族引证网络、技术功效矩阵等本地页面。
- **审查答复辅助**（`patent-oa`）：拆解审查意见条款并起草答复材料。
- **权利要求对照表**（`patent-chart`）：把独立权利要求拆成特征表，对照对比文件、产品或标准逐项填入证据。
- **著录检索**（`patent-search`）：按人名、公司、分类号或产品图、权利要求进行检索，支持点名后的海外检索。
- **政策简报**（`patent-exam-policy`）：对照国家知识产权局近期政策输出简报，并提示既有交底或申请写法的时效问题。

这些子技能既可按单点任务使用，也可在「交底申请一起做」等入口下串联；README 对 `patent-layout` 等技能明确要求点名触发，不应把未点名的额外布局、检索或改写视为自动输出。

## 工作流与技术依赖

按 `README`、`SKILL.md` 和 `INSTALL.md` 的说明，交底书主线大致是：先扫描用户提供的材料并拆分技术方案，识别候选专利点并归纳核心创新；随后针对查新需求检索国家知识产权局公开信息，必要时再用 Google Patents 补充；再依据发明、实用新型或外观设计的模板撰写交底书，生成附图和编号，最后输出 Markdown 与 Word 成稿，并留出修订记录与多轮自查。仓库称查新优先使用国知局公布公告网站，默认逐字分页抓取，以 Google Patents 兜底；也允许接入外部专利 MCP 服务替代内置检索。

安装方面，项目采用 AgentSkills 目录约定。Claude Code 可在项目根目录把仓库克隆到 `.claude/skills/patent-disclosure-skill`；Cursor 可放到全局或项目级 `skills/` 目录，也可读取 `.claude/skills/`。默认发明交底流程需要 Python 3.9 及以上版本，先安装 `requirements.txt` 中的依赖，并准备 Chrome 或 Edge 浏览器、Playwright；项目也提供无浏览器环境下的 Markdown 降级路径。STEP 三维附图是可选功能，需要单独创建 Python 3.10–3.12 虚拟环境并安装 CadQuery。外部专利检索、图像生成和领域知识服务需要单独配置对应 MCP。

## 使用边界

项目在 README 和技能入口中注明，权利要求对照表等材料不构成法律意见；查新检索和 AI 生成的新颖性、创造性分析不能替代执业专利代理师或律师的正式检索与判断。模型参考文献、对比文件与法条时可能遗漏或误引，交底质量仍取决于输入材料的完整程度、检索覆盖范围和维护者对各项子技能的后续更新。

专利技术方案通常属于高度敏感的信息。使用本技能意味着把技术材料交给宿主模型；若配置了外部专利 MCP、图像服务或其他在线模型，查询词、权利要求或交底内容也可能被发送给第三方。README 没有对各家模型与 MCP 服务的数据处理期限作出统一说明，使用前应按所在单位保密制度评估。

技能声明了 Bash 与 WebSearch 等工具权限，仓库也包含大量可执行脚本；从第三方仓库安装技能本身仍应按代码来源进行安全审查。本次未安装技能、未调用国家知识产权局检索、未生成任何专利材料，也未核验其查新效果或脚本的完整实现。

## 获取与参考

- 仓库：<https://github.com/handsomestWei/patent-disclosure-skill>
- README：<https://github.com/handsomestWei/patent-disclosure-skill/blob/main/README.md>
- 技能入口 SKILL.md：<https://github.com/handsomestWei/patent-disclosure-skill/blob/main/SKILL.md>
- 安装说明：<https://github.com/handsomestWei/patent-disclosure-skill/blob/main/INSTALL.md>
- 许可证：<https://github.com/handsomestWei/patent-disclosure-skill/blob/main/LICENSE>
- SkillHub 页面：<https://skillhub.cn/skills/patent-disclosure-skill>

> **来源说明**：本文依据 repository `handsomestWei/patent-disclosure-skill` 在 2026 年 12 月 31 日可见的 README、SKILL.md、INSTALL.md、LICENSE、子技能列表和 GitHub API 数据撰写。星标、复刻、issue 数与最近推送时间均为当日快照；项目未提供 GitHub Release，版本信息来自 SKILL.md。本文未下载或运行任何脚本，未执行专利检索，也未验证 11 个子技能的实际输出质量；专利法律与检索问题请以执业专业人员意见为准。
