---
title: "ebook-to-mindmap：电子书转思维导图"
summary: "一个 MIT 开源的电子书解析工具：从 EPUB 与 PDF 提取章节，通过 OpenAI、Google Gemini 等模型生成文字总结或思维导图，并提供网页版与 Tauri 桌面端。「跳过无关章节」默认开启，但效果取决于目录结构、章节标题与所选模型；BYOK 模式由浏览器直连供应商，无 Key 模式使用 Mind Elixir 账号的星星余额。"
date: 2026-12-24T14:45:00+08:00
tags: ["AI", "电子书", "工具"]
accent: "ember"
pinned: false
draft: false
---

> 项目 README 的自我描述是「把厚书读薄，让真知易得」；代码仓库采用 MIT 许可证，当前版本为 0.2.0。

ebook-to-mindmap（中文名「电子书转思维导图」）是 GitHub 用户 SSShooter 于 2025 年 7 月 19 日创建的开源项目，仓库位于 `SSShooter/ebook-to-mindmap`。项目从 EPUB 和 PDF 中提取章节文本，再借助 AI 生成章节总结、章节思维导图或整书思维导图。截至 2026 年 12 月 24 日，仓库有 1,558 个 stars、184 个 forks、3 位贡献者，以及 8 个未关闭条目（其中 7 个为 Issue，1 个为 Pull Request）；最近一次推送和最新版本 v0.2.0 都发生在 2026 年 12 月 7 日。

## 输入格式与章节提取

项目目前只接受 `.epub` 与 `.pdf` 两种文件（TXT 支持仍是开放的功能请求）。README 对两种格式的处理方式作了区分：

- EPUB：使用 `@smoores/epub` 与 epubjs 解析，优先按目录（TOC）生成章节；当 TOC 不足 4 项或开启「强制使用 Spine」时，改用书脊顺序生成章节。
- PDF：使用 pdfjs-dist；优先读取 PDF 书签/大纲建立章节及其页码范围，另提供「智能章节检测」选项，在缺少目录时尝试识别章节标题。项目文档说明该检测默认关闭。

配置界面提供「跳过无关章节」开关，默认开启。它按章节标题匹配 `src/services/constants.ts` 中的关键词列表，例如 Preface、Contents、Acknowledgments、Bibliography、About the Author 等，命中的章节会在提取阶段被跳过。需要说明的是：当前关键词表是英文列表，且只按标题匹配；中文目录中的「前言」「致谢」等标题是否会被跳过，取决于它们是否命中该列表以及后续版本是否调整。GitHub Issue #14 也记录了上传 PDF 时无法提取章节的反馈。

## AI 服务与处理模式

README 将 Google Gemini 与 OpenAI 列为支持的 AI 服务。当前代码的供应商选择器已扩展到 `models.dev` 的供应商目录（源码注释称约 190 家以上），并内置「OpenAI 兼容」与「OpenAI 兼容 Responses」两种接口入口，以及 TokenDance 网关；历史配置中的 `gemini` 标识会自动映射到 `google`。v0.2.0 的发布说明也将「扩展 AI 供应商与模型选择」列为主要更新之一。

AI 配置有两条路径：

- **BYOK（自备 API Key）**：在配置中填写所选供应商的 API Key 与模型。按 README 的说明，此模式下请求由浏览器直接发往供应商，不经过项目方中转服务器；部分供应商未配置跨域响应头时，网页版可能被浏览器拦截，此时 README 建议改用桌面端。
- **无 Key 模式**：登录 Mind Elixir 账号，使用内置托管模型，并按使用量扣除「星星」余额；README 称余额在 Mind Elixir 生态中通用且不过期。

处理模式有三种：文字总结（章节总结、章节关联、全书总结）、章节思维导图（每章独立）和整书思维导图（合并为一棵树）。README 明确说明，整书模式在书稿过长时可能因模型上下文不足而失败。项目还支持自定义提示词，在文字总结模式下可勾选「仅使用自定义提示词」以覆盖系统提示；进度与结果会写入浏览器缓存，处理中断后可续行，并支持离线查看已处理内容。

## 使用流程与输出

官方网页端的入口是 `https://ebook2me-next.mind-elixir.com/`，旧版入口为 `https://ebook2me.mind-elixir.com/`，官网介绍页位于 `https://app.mind-elixir.com/zh/ebook-to-mindmap`。基本流程为：配置 AI 服务、选择 EPUB 或 PDF、设定处理模式与高级选项、提取并勾选章节（可把多个小章节归入同一分组）、选择自定义提示词、开始处理并查看结果。

生成的思维导图可在网页内缩放、拖拽与展开节点；README 同时说明，在线端以浏览为主，导图可导出为数据文件，再导入 Mind Elixir 桌面端继续编辑。文字总结模式则按章节输出内容，并给出章节关系与全书总结。

## 隐私、费用与已知边界

关于数据流向，需要区分两种配置：BYOK 模式下文件在浏览器本地解析，但待处理的章节文本仍需发送给用户选择的 AI 供应商，供应商的服务条款与数据处理方式由用户自行确认；无 Key 模式则使用 Mind Elixir 账号的托管模型与星星余额，其请求路径不等同于「浏览器直连供应商」。官方网页页面的英文描述把项目概括为「Free, open source, BYOK — your files never leave your device」，更准确的理解是：文件解析在本地完成，而 AI 生成环节取决于模型路径与所选供应商。

项目仍在维护，同时存在若干未关闭问题。开放的 Issue 涉及 PDF 章节提取失败、缺少请求速率控制导致部分服务触发 429、TXT 格式支持、本地部署 AI 模型以及书籍管理与对话等；项目本身不包含后端处理服务，README 说明网页版与桌面端共用同一套前端代码。GitHub 页面上还有一份关于 Ollama 本地模型支持的开放 Pull Request，截至发稿尚未合并。

## 平台与发布版本

项目使用 React 19、TypeScript、Vite、Tauri 2、Tailwind CSS、shadcn/ui、Zustand 与 mind-elixir。网页版与桌面端共用前端代码；桌面端用 Tauri 2 打包，README 的本地开发要求 Node.js 20+、pnpm 9+，打包桌面端还需 Rust 与对应平台的 Tauri 前置依赖。仓库也提供 Docker Compose 配置用于运行网页版。

最新版本是 2026 年 12 月 7 日发布的 v0.2.0，GitHub Release 附有 10 个桌面端资产，覆盖 Windows（x64 安装包与 ARM64 setup）、macOS（Intel 与 Apple Silicon）以及 Linux（x64 AppImage、deb、rpm）。该版本的主要变化包括：接入 TokenDance 账号登录与钱包、扩展 AI 供应商目录、新增 AI 总结选项、输出语言增加自动检测与繁体中文、新增 Windows ARM64 构建、升级到 Mind Elixir v6，并补充了日文文档与多项界面修复。仓库当前提交为 `eda553a`（2026-12-07）。

## 获取与参考

- 仓库：https://github.com/SSShooter/ebook-to-mindmap
- 最新版本 v0.2.0：https://github.com/SSShooter/ebook-to-mindmap/releases/tag/v0.2.0
- 中文 README：https://github.com/SSShooter/ebook-to-mindmap/blob/master/README.md
- 网页版：https://ebook2me-next.mind-elixir.com/
- 旧版网页入口：https://ebook2me.mind-elixir.com/
- 官网介绍页：https://app.mind-elixir.com/zh/ebook-to-mindmap
- 许可证（MIT）：https://github.com/SSShooter/ebook-to-mindmap/blob/master/LICENSE
- 开放的 Ollama 支持 PR：https://github.com/SSShooter/ebook-to-mindmap/pull/7

> 来源说明：本文依据仓库 `SSShooter/ebook-to-mindmap` 的 GitHub API 数据、README、Release v0.2.0 说明、LICENSE、组织与 Issue 列表，以及 `src/services/constants.ts`、`src/services/epubProcessor.ts`、`src/services/pdfProcessor.ts`、`src/stores/configStore.ts`、`src/types/ai.ts`、`package.json` 等源码与配置文件撰写。资料截至 2026 年 12 月 24 日，涉及版本 0.2.0 与主分支最新提交 `eda553a`。本文没有安装、打包或运行网页版与桌面端，也没有上传电子书测试 AI 输出、导出或离线缓存；文中「跳过无关章节」的匹配范围、默认值与英文关键词列表来自当前源码。AI 服务的可用性、CORS 限制、价格与隐私条款以各供应商及 Mind Elixir 官方信息为准。
