---
title: "chinese-novelist-skill：Agent 小说创作"
summary: "chinese-novelist-skill 是一个 MIT 许可的中文长篇小说创作技能：以三层问答确定题材、人物与章节规格，再由 Agent 按大纲逐章写作。项目支持偏好记忆、中断续写、串行或子 Agent 并行写作，以及脚本校验与最多三轮修复；写作指南将标准章节定为 3,000–5,000 字，并单列开头技巧与结尾钩子。"
date: 2026-12-24T22:45:00+08:00
tags: ["AI", "写作", "开源"]
accent: "ember"
pinned: false
draft: false
---

chinese-novelist-skill 是一个面向 Agent 的中文小说创作技能，仓库位于 github.com/PenglongHuang/chinese-novelist-skill。它由一份入口技能说明、分阶段流程文档、写作指南和 Node.js 脚本组成；截至 2026 年 12 月 31 日，项目采用 MIT 许可证，最新版本仍为 v2.4.0（2026-11-24）。

仓库简介将其定位为「AI 写小说：从零生成 10–50 章完整中文小说」的技能，强调三层问答、创作记忆、悬念钩子与自动校验。它本身不包含模型权重，写作由宿主 Agent 调用其模型完成，因此生成效果与宿主工具、所选模型及当前上下文长度都有关系。

## 项目定位与维护状态

chinese-novelist-skill 以 `SKILL.md` 作为入口，按需读取 `references/flows/` 中的初始化、问答、规划、写作和校验流程，以及 `references/guides/` 里的章节、人物、对话、悬念与结构指南。项目同时提供 `scripts/writing/` 下的写作计划与字数脚本，以及 `scripts/visual/` 下的本地「小说书房」和审读报告。

GitHub API 在 2026 年 12 月 31 日的统计显示，仓库有 6,887 stars、917 forks 和 10 个未关闭 issue；默认分支为 `master`，语言标记为 JavaScript，贡献者 3 人，创建于 2026-01-25，最近一次推送为 2026-12-27。最新一次提交是合并 #72 的文档改动，内容为更换过期的微信群二维码；最新 Release 仍为 v2.4.0，发布于 2026-11-24，属于「本地小说书房与审读报告」版本。

项目的安装方式写在 README 中：

```bash
npx skills add PenglongHuang/chinese-novelist-skill
```

安装后，通过「使用 chinese-novelist 帮我写一部小说」一类指令触发。README 列出了 Claude Code、Codex CLI、Gemini CLI、Cursor、Windsurf、Trae、CodeBuddy、Qwen Code、iFlow CLI、Aider、OpenCode、WorkBuddy 等宿主；不过多 Agent 协作等能力仍取决于宿主本身是否提供相应机制。

## 从设定到规划：并非全程无人参与

仓库所描述的流程分为五个阶段，但「整个流程全自动化」并不准确。第一阶段需要三层递进式问答，收集题材创意、主角设定、核心冲突、世界观、视角、核心主题、读者定位、章节数量与每章字数，并在第三层确定小说标题。若用户在首次输入中已给出足够信息，初始化流程会提供「跳过问答」或「先确认再规划」的快捷入口，但设定本身仍要经过确认。

第二阶段由 Agent 创建项目目录、人物档案、章节大纲、文风基准、章节摘要文件与 `02-写作计划.json`，随后展示规划摘要并等待确认。确认规划后，还要在「逐章串行」「子 Agent 并行」「Agent Teams」之间选择写作模式。也就是说，自动化真正开始于规划确认之后：第三阶段逐章写作默认不中断、不逐章询问，第四阶段校验与修复同样不要求用户确认。

输出项目默认位于当前工作目录的 `.chinese-novelist/`，每个作品包含 `01-大纲.md`、`00-人物档案.md`、`02-写作计划.json`、`03-文风基准.md`、`99-章节摘要.md` 与各章正文文件。写作计划以 JSON 记录每章状态、字数、是否达标与修复次数，是续写、并行和校验的共同状态来源。

## 章节规格、开头与钩子

`references/guides/chapter-guide.md` 将「标准章节」列为 3,000–5,000 字，同时列出短章节（2,000–3,000 字）与长章节（5,000–7,000 字）。因此，3,000–5,000 字是标准章节的建议区间，并非全书每章的硬性限制；实际校验使用的字数下限来自用户在规划阶段确认的 `minWordsPerChapter`，缺省值为 3000。

指南把开头与结尾钩子列为章节写作重点，并另设 `hook-techniques.md` 整理十种开头技巧与十三种结尾钩子。它主张开头尽早给出继续阅读的理由、结尾留下能推动下一章的悬念，同时提醒这些技巧可按题材与章节用途选择，不必每章套用同一种模板。这些是写作建议，不由自动校验脚本评分。

## 写作阶段的三种模式

「多个 Agent 并排一起写」对应的是可选的并行模式，而不是默认行为。项目在规划确认后提供三种选择：

- **逐章串行**：主 Agent 自己按清单逐章创作，适合对连续性要求高或篇幅较短的设定。
- **子 Agent 并行**：主 Agent 将章节划分为互不重叠的批次，每批交给一个子 Agent；批内串行写作，批次之间并行。未指定 `batchSize` 时，每批约 3–5 章。全部批次结束后，主 Agent 还会读取相邻批次的末章与首章，检查接缝衔接。
- **Agent Teams**：面向提供团队任务队列与成员通信的宿主环境，由 3–5 个成员领取章节任务；该模式需要用户手动开启。宿主不提供相应机制时，流程会回退到子 Agent 并行模式。

并行模式并未让多个 Agent 同时改写同一章。写作计划、章节摘要和设定词典由各批次使用 Edit 工具按各自章节修改，修改前重新读取文件；禁止用 Bash 整体重写共享文件。章节任务通过状态认领保证独占。这些约束写在 `references/flows/phase3-writing.md` 中，属于项目给出的流程约定，而不是运行时的强制锁。

## 跨项目偏好与断点续写

项目中的「创作记忆」主要是指跨作品的偏好记忆。`user-preferences.json` 保存常用题材、偏好主角类型、视角、基调、常见章节数量、风格参考、不喜欢的元素，以及已成功完成作品的记录。每层问答结束后，Agent 会静默更新对应字段；用户也可以在小说书房的设置页保存自己的偏好。它并不等同于故事内的长期记忆。

作品内的连续性由另一组文件维持：大纲负责章节规划与设定词典，人物档案保存性格与关系，文风基准固定叙述方式，`99-章节摘要.md` 记录每章事件、人物状态与未解悬念，`02-写作计划.json` 记录进度。v2.3.2 的更新说明也表明，章节摘要的重点是保留关键事件、人物已知与误解、真实打算和未消解的情绪关系，以避免后续章节的人物状态断裂。

中断续写依靠写作计划中的状态。初始化阶段会扫描 `.chinese-novelist/` 下状态为 `in_progress`、`validating` 或 `needs_attention` 的项目，展示进度并询问是否继续；继续时，写作中的项目回到第三章，校验中的项目回到第四章。单章层面则按 `status` 从当前或失败章节继续。写作计划 JSON 损坏时，流程会提示参考章节摘要恢复进度。这一机制解决的是文件级的续接问题，并不保证跨会话的文风与剧情必然一致。

## 自动校验、修复与审读报告

第四阶段的自动校验在全部写作 worker 结束后运行，主 Agent 调用 `scripts/writing/validate_project.mjs` 检查每章的状态与字数。脚本会回填 `wordCount`、`wordCountPass` 与 `validation`，并按写作计划中的 `minWordsPerChapter` 判断；该字段缺省为 3000 字。退出码 0 表示通过，1 表示存在未通过章节，2 表示读取或脚本错误。

校验不直接改写正文。未通过的章节会带着问题类型与处理建议派回原写作 worker，由 worker 核实后进行修复；同一章的问题合并处理。全书最多进行三轮修复，三轮后仍未通过的项目会被标记为 `needs_attention`，而不是宣称完稿。脚本检查的是状态和字数，不检查摘要，也不评估文笔。

v2.4.0 新增的审读报告提供另一层机械比对，包括节奏突变、人物在场度与断档、口头禅落实情况、重复短语、引号配对和编号连续等检查项，按「需修」「建议」「参考」分级，并从报告深链到对应章节。该版本的发布说明称工作台测试套件 45 项全部通过，但这属于项目自测。v2.3.2 的更新说明明确指出，该版本尚未完成小说生成效果的系统对照评估，质量反馈仍需通过实际作品验证。

## 适用范围与限制

- **运行环境**：宿主 Agent 需要支持 Agent Skill 的安装与文件读写；小说书房与校验脚本使用 Node.js，SKILL.md 标注书房需要 Node.js 16 及以上。小说书房默认监听本机 5112 端口，第三阶段起自动启动，界面只读，随文件变化更新。
- **并行能力**：子 Agent 并行与 Agent Teams 依赖宿主是否提供子 Agent、任务队列或成员通信能力；Agent Teams 在规划确认后仍需用户手动开启。没有对应能力时只能使用串行或回退模式。
- **已知问题**：v2.4.0 的发布说明记录了一个已知问题：`--detach --port 0` 组合会误报后台启动超时，后台模式应指定具体端口。截至 2026-12-31，仓库有 10 个未关闭 issue，其中 #65 是一项安全建议，提出为 `chapter-state.mjs` 的路径参数增加校验（CWE-22）；该 issue 尚未关闭，本文未独立评估其可利用性。
- **质量边界**：流程提供的是规划、写作与校验框架，不承诺生成小说的文学质量，也不保证长篇中的人物与伏笔始终一致。项目的偏好记忆、摘要和审读报告只能降低漂移风险。
- **许可与商业化**：代码采用 MIT 许可证。README 含 Infistar.cc 的赞助商内容与推广链接，这不影响项目的开源许可，也不代表本文推荐该服务。

## 获取与参考

- 仓库：https://github.com/PenglongHuang/chinese-novelist-skill
- 最新 Release（v2.4.0）：https://github.com/PenglongHuang/chinese-novelist-skill/releases/tag/v2.4.0
- 技能入口：https://github.com/PenglongHuang/chinese-novelist-skill/blob/master/SKILL.md
- 章节写作指南：https://github.com/PenglongHuang/chinese-novelist-skill/blob/master/references/guides/chapter-guide.md
- 钩子技巧：https://github.com/PenglongHuang/chinese-novelist-skill/blob/master/references/guides/hook-techniques.md
- 写作流程：https://github.com/PenglongHuang/chinese-novelist-skill/blob/master/references/flows/phase3-writing.md
- 校验流程：https://github.com/PenglongHuang/chinese-novelist-skill/blob/master/references/flows/phase4-validation.md
- 路线图：https://github.com/PenglongHuang/chinese-novelist-skill/blob/master/ROADMAP.md
- 相关 issue：#65 https://github.com/PenglongHuang/chinese-novelist-skill/issues/65

## 来源说明

本文依据 chinese-novelist-skill 仓库的 README、SKILL.md、`references/flows/` 流程文档、`references/guides/` 中的写作指南与钩子技巧、写作脚本、v2.4.0 与 v2.3.2 Release 说明、ROADMAP、公开 issue 与 GitHub API 数据撰写，资料截至 2026 年 12 月 31 日；版本以 v2.4.0 为参照。本次未安装或运行该技能，未用它生成小说，也未验证各宿主上的并行与 Agent Teams 行为；功能范围、兼容性与项目状态可能变化，请以官方最新信息为准。
