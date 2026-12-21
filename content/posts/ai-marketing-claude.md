---
title: "今天的热门开源项目：15 项营销能力，装进一个 Claude Code 技能包"
summary: "一个 MIT 开源技能包，把网站审计、文案、邮件、广告、竞品与报告等 15 个 /market 命令装进 Claude Code：一条命令，5 个子代理并行开工。"
date: 2026-12-21T22:55:00+08:00
tags: ["开源", "Claude Code", "营销"]
accent: ember
pinned: false
draft: false
---

> 营销里最耗时间的，常常不是想创意，而是把同一套检查清单再走一遍。

在 Claude Code 里输入一条 `/market audit https://example.com`，它会启动 5 个子代理，从内容、转化、SEO、竞争定位、品牌与增长六个维度分别打分，再把加权总分和一份 `MARKETING-AUDIT.md` 放到你面前。

这就是 `zubair-trabzada/ai-marketing-claude` 做出来的东西：一个面向 Claude Code 的 AI 营销技能包。它把 15 个 `/market` 命令、14 个专项技能、5 个并行子代理、4 个 Python 脚本和 6 份模板打成一个包，采用 MIT 许可开源。仓库目前有 3,059 颗星、752 个 fork，也有 7 个 open issues——热度很高，但依然是个很年轻的项目。

## 15 个命令，覆盖哪 15 件事

### 先看问题

- `/market audit <url>`：五代理并行的完整营销审计，六个维度加权打分，输出 `MARKETING-AUDIT.md`。
- `/market quick <url>`：不启子代理的 60 秒快照，只列三项亮点与三项最值得改的地方。
- `/market seo <url>`：SEO 内容审计，输出 `SEO-AUDIT.md`。
- `/market funnel <url>`：销售漏斗分析与优化，输出 `FUNNEL-ANALYSIS.md`。
- `/market landing <url>`：落地页 CRO 分析，输出 `LANDING-CRO.md`。
- `/market competitors <url>`：竞品情报，输出 `COMPETITOR-REPORT.md`。
- `/market brand <url>`：品牌语气分析与指南，输出 `BRAND-VOICE.md`。

### 再写内容

- `/market copy <url>`：文案分析和改写建议，带前后对照，输出 `COPY-SUGGESTIONS.md`。
- `/market emails <topic>`：完整邮件序列，输出 `EMAIL-SEQUENCES.md`。
- `/market social <topic>`：30 天社媒内容日历，输出 `SOCIAL-CALENDAR.md`。
- `/market ads <url>`：面向各平台的广告创意与文案，输出 `AD-CAMPAIGNS.md`。

### 最后交付

- `/market launch <product>`：产品发布 playbook，输出 `LAUNCH-PLAYBOOK.md`。
- `/market proposal <client>`：客户提案，输出 `CLIENT-PROPOSAL.md`。
- `/market report <url>`：完整营销报告（Markdown），输出 `MARKETING-REPORT.md`。
- `/market report-pdf <url>`：完整营销报告（PDF），需要额外安装 `reportlab`。

这一串命令背后不是 15 段孤立的提示词。`market/SKILL.md` 是总控，负责把命令路由到 `skills/` 下的 14 个子技能；`agents/` 里是 5 个可以并行开工的分析代理；`scripts/` 里放着网页分析、竞品扫描、社媒日历和 PDF 生成脚本；`templates/` 里则是三类邮件序列（分别 5、6、8 封）、内容日历、发布清单和提案模板。

## 一次 audit 是怎么打分的

完整审计把网站拆成六个维度，权重是固定的：

- 内容与信息传达 25%
- 转化优化 20%
- SEO 与可发现性 20%
- 竞争定位 15%
- 品牌与信任 10%
- 增长与策略 10%

总分是六项的加权平均（0–100）。5 个子代理分别负责内容、转化、竞争、技术和策略，最后把结果汇总成一份按优先级排列的行动报告。README 里也把 `/market quick` 和其他命令区分开来：quick 只做快速评估，不启动并行代理，输出控制在 30 行以内。

## 怎么装

可以在 Claude Code 里直接跑仓库提供的一条命令：

```bash
curl -fsSL https://raw.githubusercontent.com/zubair-trabzada/ai-marketing-claude/main/install.sh | bash
```

它会把技能、代理、脚本和模板复制到 `~/.claude/skills/` 和 `~/.claude/agents/` 下。不过 `curl | bash` 等于直接执行远端脚本；更稳妥的方式是先克隆仓库，看一眼 `install.sh` 再运行：

```bash
git clone https://github.com/zubair-trabzada/ai-marketing-claude.git
cd ai-marketing-claude
./install.sh
pip install reportlab   # 可选：需要导出 PDF 报告时
```

脚本本身需要 Python 3；除 PDF 报告依赖 `reportlab` 外，核心脚本不强制要求第三方库（`requests` 有就用，没有则回退到标准库）。卸载时运行仓库里的 `./uninstall.sh`，或手动删掉 `~/.claude/skills/market*` 与 `~/.claude/agents/market-*.md`。

## 适合谁，边界在哪

它面向三类人：接营销外包的 agency builder，可以用 `/market audit` 做售前扫描、用 `/market proposal` 出提案；独立开发者或 solopreneur，可以用 copy、emails、social 补上内容产出；内容创作者，可以用 competitors、funnel 和 launch 做选题与发布计划。README 也写得很直白：它是给“想用 AI 卖营销服务的人”准备的。

但有几件事值得先知道：

- **评分是判断，不是监测。** 这些分数来自模型按清单对公开网页的分析，没有接入你的 Google Analytics、广告后台或邮件平台；它能给方向和初稿，不能代替真实转化数据。
- **仓库还停在早期。** 截至 2026 年 12 月 21 日，代码的最新提交仍是 2026 年 3 月 2 日的初始发布，没有正式 GitHub Release；热度已经有了（3,059 stars、752 forks、7 open issues）。
- **输出需要人改。** 提案、邮件序列和广告文案会在安装后的 Claude Code 技能里生成，最终对外交付前仍要核对事实、价格、合规与品牌口径。
- **安装前先读脚本。** 尤其是把技能包装进自己或团队常用的 `~/.claude` 环境时，先确认复制路径和文件内容。

## 入口

- **项目仓库**：[github.com/zubair-trabzada/ai-marketing-claude](https://github.com/zubair-trabzada/ai-marketing-claude)
- **安装脚本**：[install.sh](https://github.com/zubair-trabzada/ai-marketing-claude/blob/main/install.sh)
- **主技能说明**：[market/SKILL.md](https://github.com/zubair-trabzada/ai-marketing-claude/blob/main/market/SKILL.md)
- **Claude Code 文档**：[docs.anthropic.com/en/docs/claude-code](https://docs.anthropic.com/en/docs/claude-code)
- **许可证**：MIT

*注：本文依据仓库 README、目录结构、安装脚本与 GitHub 数据整理；统计数字截至 2026 年 12 月 21 日。未在本机实际安装运行该技能包。*
