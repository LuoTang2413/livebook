---
title: "translate-book：AI 整书翻译"
summary: "translate-book（Rainman Translate Book）是 deusyu 以 MIT 许可开源的 Agent Skill 与 CLI，可配合 Claude Code、Codex、Cursor 等代理，把 EPUB、PDF、DOCX、Markdown 及 CBZ 漫画等翻译成双语阅读材料。本文记录仓库状态、v2.8.0 功能、分块与校验流程、安装依赖和版权边界，资料截至 2026 年 12 月 31 日。"
date: 2026-12-31T08:30:00+08:00
tags: ["AI", "翻译", "开源"]
accent: "cobalt"
pinned: false
draft: false
---

> Turn any book into a bilingual edition with your AI agent, keeping terminology consistent, every chapter accounted for.
>
> ——translate-book README

**translate-book**（Rainman Translate Book）是一个 MIT 许可的开源翻译项目：它提供 Agent Skill 与命令行工具，让 Claude Code、Codex、Cursor、OpenClaw 等编码代理把整本书翻译成双语阅读材料，而不是依赖某个封闭的网页翻译服务。项目由 GitHub 用户 deusyu 维护，仓库位于 `deusyu/translate-book`，官网为 `translate.dyu.sh/en/`。

## 仓库状态与产品形态

GitHub API 在 2026 年 12 月 31 日返回的数据显示，仓库创建于 2026 年 3 月 15 日，最近一次推送为 12 月 28 日，当前有 2,911 个星标、324 个复刻与 3 个未关闭 issue；许可证为 MIT，主要语言为 Python。仓库采用 Agent Skill 加 CLI 的结构，根目录有 `SKILL.md`、`AGENTS.md`、`CLAUDE.md` 和 9 种语言的 README，脚本、测试与文档合计约 233 个树项。最新 Release 是 2026 年 12 月 28 日的 v2.8.0，未附加 GitHub 资产。

项目不直接调用模型 API，也不托管翻译服务；实际翻译由用户配置的代理或 CLI 完成，因此模型选择、API 费用和数据使用条款取决于所用服务。官网是多语言介绍与样例入口，不是上传文件后直接翻译的在线工具。

## 翻译流程

按 `docs/guide.md`，主流程是先把电子书转为可处理的 Markdown，再按约 6,000 字切分，交给并行子代理翻译，最后合并、校验并输出双语 HTML 对照。默认最多 8 个并发子代理；每个分块保留独立上下文，译者代理逐块检查完整性、术语和格式；清单文件记录分块、SHA-256 与 `source_fingerprint`，用于断点续译和防止源文件错配。项目还提供术语表、相邻上下文提示、按章翻译、选择性翻译与保留篇首页等控制。

仓库描述列出的输入格式包括 EPUB、PDF、DOCX、Markdown、MOBI、AZW3 与 TXT；v2.8.0 新增了图片、图片文件夹与 CBZ 漫画输入。PDF 中的复杂公式、表格和扫描页依赖外部解析或 OCR 工具；README 明确不支持带 DRM 的文件或 KFX 格式。原生安装面向 macOS 与 Linux，Windows 需要 WSL；基础依赖为 Python 3.9+、Pandoc、Calibre，另有 Pillow 等按功能需要的依赖。

## v2.8.0 的漫画翻译

v2.8.0 的主要更新是把整书翻译扩展到漫画：用户可输入单张图片、图片文件夹或 CBZ，输出离线 HTML；在浏览器中点击对话框可切换译文和原文，长句会以临时弹层展示译文。项目称支持竖排文字，但漫画当前只导出 HTML，且交互依赖 JavaScript；翻译需要 Pillow，以及能查看本地图片的子代理。官网提供了漫画样例页 `https://translate.dyu.sh/demo/comics/`，本次未打开样例或验证其翻译质量。

## 安装与使用

仓库提供两种入口：作为 Agent Skill 安装，或使用命令行。Agent Skill 可通过插件市场命令 `/plugin marketplace add deusyu/translate-book` 或 `npx skills add deusyu/translate-book` 获取；也可以按 `SKILL.md` 的说明手动放入代理的技能目录。命令行方式需要 Python 3.9+，并按文档安装 Pandoc、Calibre 等外部程序。

官网 `translate.dyu.sh` 当前提供中文、英文、日文、德文、西班牙文、葡萄牙文、俄文、韩文、法文等语言页面；首页主要是功能说明、样例与安装入口，另有 updates 页记录发布说明。核对时 GitHub 最新 Release 已是 v2.8.0，而官网 updates 页仍可见 v2.7.0 的条目，说明站点发布说明与 GitHub Release 并不同步。

## 使用边界

整书翻译的质量受模型、源文件可解析程度、分块策略和术语表影响；自动分块与校验只保证流程和文件结构，不等同于对译文准确性、文学性或技术内容正确性的保证。项目同时要求代理读取分块、访问本地文件并执行脚本，使用前应确认代理的权限范围和文件备份。

扫描书需要可靠的 OCR，复杂 PDF 需要额外的布局解析器，受 DRM 保护的文件无法处理；漫画翻译需要能查看图片的代理模型。商业出版物的翻译、复制和发行还受原书许可与所在法域规则约束，不能仅以代码的 MIT 许可证作为翻译文本的授权依据。本次未安装工具、未运行 CLI，也未翻译任何书籍，因此不验证其源文件解析、分块并发、断点续译或漫画交互的实际表现。

## 获取与参考

- 仓库：<https://github.com/deusyu/translate-book>
- 官网：<https://translate.dyu.sh/en/>
- 指南：<https://github.com/deusyu/translate-book/blob/main/docs/guide.md>
- 最新 Release：<https://github.com/deusyu/translate-book/releases/tag/v2.8.0>
- 漫画样例：<https://translate.dyu.sh/demo/comics/>
- 技能入口：<https://github.com/deusyu/translate-book/blob/main/SKILL.md>
- 官网更新页：<https://translate.dyu.sh/en/updates/>

> **来源说明**：本文依据 `deusyu/translate-book` 仓库的 GitHub API、README、v2.8.0 Release 说明、`docs/guide.md`、`SKILL.md`、`AGENTS.md`、文件树结构，以及 `translate.dyu.sh/en/` 和其 updates 页在 2026 年 12 月 31 日可见的内容撰写。仓库统计与 Release 信息为当日快照；本次未安装依赖、运行翻译管线或验证模型输出，具体功能、版本与许可适用范围以仓库最新文档为准。
