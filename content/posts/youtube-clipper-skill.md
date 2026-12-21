---
title: "Claude Code 新技能：把 YouTube 长视频剪成短视频"
summary: "给 Claude Code 用的 YouTube 长视频剪辑技能：下载、语义分章、精确剪辑、双语字幕、字幕压制一条龙；真正动刀的是 yt-dlp、FFmpeg 和一屋子 Python 脚本。"
date: 2026-12-21T23:44:00+08:00
tags: ["开源", "Claude Code", "YouTube"]
accent: "cobalt"
pinned: false
draft: false
---

> 模型先读懂字幕，再决定剪刀落在哪一秒；真正动手切片的，是 FFmpeg。

Claude Code 能读代码、改仓库，现在也能被拉去剪视频。**Youtube-clipper-skill** 把一条 YouTube 链接拆成六步：下载视频和英文字幕、让 Claude 按内容语义分章、选片段、精确剪辑、生成中英双语字幕并烧录，最后还能生成一份适合小红书、抖音和公众号的文案。

项目在 GitHub 上以 MIT 许可开源。截至 2026 年 12 月 21 日，仓库有 2,460 个 star、346 个 fork 和 13 个 open issue；体量已经不小，但它其实还很新：2026 年 1 月 22 日创建，只有两次提交，也没发过 Release。先把它当成一套可读、可改的工作流脚本，会比当成成熟的开箱即用产品更合适。

## 六步工作流：从一条链接到四份成品

在 Claude Code 里说一句「剪辑这个 YouTube 视频：<链接>」，技能就按固定流程往下走：

1. **环境检测**：检查 yt-dlp、带 libass 的 FFmpeg 和 Python 依赖，缺什么就给出安装命令。
2. **下载**：用 yt-dlp 下载最高 1080p 的 MP4 和英文字幕（VTT，优先人工字幕，自动字幕兜底）。
3. **语义分章**：`analyze_subtitles.py` 解析字幕，Claude 读内容后按 2–5 分钟粒度切章，为每章补上标题、时间范围、摘要和关键词——不是按半小时机械分段。
4. **用户选择**：勾选要剪的章节，以及是否要双语字幕、是否压制硬字幕、是否生成总结文案。
5. **处理**：FFmpeg 剪辑、字幕提取、Claude 批量翻译、双语 SRT 合并、字幕压制、社媒文案生成。
6. **输出**：每个章节一个文件夹，放在 `./youtube-clips/<时间戳>/` 下；通常有四份东西：原片片段、硬字幕版本、双语 SRT 和总结 Markdown。

最省心的设计，是把「选哪段」交给懂内容的模型，把「怎么切、怎么烧字」交给确定性的脚本。

## 谁在动刀：Claude 和 FFmpeg 的分工

仓库的 `scripts/` 里有 8 个功能脚本，再加一个 `utils.py` 工具模块。下载、字幕解析、剪辑、字幕提取、合并、烧录和排版这些活是纯 Python + yt-dlp + FFmpeg，不在仓库里调用任何模型 API。

章节判断、字幕翻译和总结文案则由 Claude Code 接管。`analyze_subtitles.py`、`translate_subtitles.py`、`generate_summary.py` 做的是把字幕和章节信息整理成 JSON 或提示词打印出来，再由 Claude 完成推理，脚本本身并不发请求。

README 里有个很诱人的数字：每批 20 条字幕一起翻译，可「减少 95% 的 API 调用」。代码确实会把字幕按 20 条一批组织，但仓库没有给出测量方法或基准结果；这是一个理想化的估算，不是实测保证。真正耗时多少、翻得怎么样，还取决于字幕长度、模型和你的 Claude Code 会话。

## 字幕是这套流程里最顺手的一环

字幕是整条流程里的难点，也是这个项目处理得相对细的地方。`burn_subtitles.py` 会找 FFmpeg、检测 `subtitles` 滤镜、处理带空格路径（先把文件挪到无空格的临时目录再压制），最后生成带样式的硬字幕版本。中文、英文按行叠成的双语 SRT，也省去了后期再对齐的步骤。

README 给的判断标准很实用：

```bash
ffmpeg -filters 2>&1 | grep subtitles
```

有输出才说明这颗 FFmpeg 能烧字幕。仓库特别提醒，macOS 上 Homebrew 的普通 `ffmpeg` 可能不带 libass，建议安装 `ffmpeg-full`；Ubuntu 上则要装 `ffmpeg libass-dev`。

## 安装与硬门槛

README 推荐用 `npx skills` 安装：

```bash
npx skills add https://github.com/op7418/Youtube-clipper-skill
```

也可以 clone 后运行 `bash install_as_skill.sh`。安装脚本会把技能文件复制到 `~/.claude/skills/youtube-clipper/`，安装 `yt-dlp`、`pysrt`、`python-dotenv` 三个 Python 包，并检查系统依赖、生成 `.env`。

依赖清单不长，但缺一不可：Python 3.8+、最新版 yt-dlp、带 libass 的 FFmpeg。它只下载 YouTube 视频，也只抓英文字幕——源语言不是英语、或者连自动字幕都没有的视频，不在这套流程的舒适区里。

## 四个上手前该知道的坑

- **`.env` 文件的读取没落地。** README 让你编辑 `~/.claude/skills/youtube-clipper/.env` 来改分辨率、批量大小、输出目录，但当前 `scripts/` 里没有任何 dotenv 或环境变量读取逻辑，issue #6 也指出了这点。配置项先当作说明书，不要当生效开关。
- **`SKILL.md` 里写死了一个模型名。** frontmatter 是 `model: claude-sonnet-4-5-20250514`，issue #10 有用户反馈加载时报「模型不可用」。如果遇到同样错误，检查这行配置；issue #10 目前仍是 open 状态。
- **YouTube 可能直接 403。** issue #1 里维护者说这跟出口 IP 有关，只能靠 Cookie 绕过；而当前下载脚本没有内置 Cookie / PO Token 参数。网络环境不好时，第一步就可能卡住。
- **没有 Release，也没有测试。** 仓库只有两次提交、13 个 open issue，也没有 CI 目录或测试。它的完成度是一个能跑的早期版本，不是经过长期打磨的生产工具。

## 它适合谁

适合手上已经有长视频、想快速找出可传播片段的人：播客、访谈、课程、发布会都能用。它省掉的是听完整段字幕、手动对时间轴、逐句翻译、再压字幕这些重复劳动。

不适合期待「自动大片」的人：它不做转场、配乐、B-roll、重新构图，也不会自动发布到平台。如果你要的是更完整的视频编辑器，这个技能不是那个方向。

## 入口

- 仓库：https://github.com/op7418/Youtube-clipper-skill
- 中文 README：https://github.com/op7418/Youtube-clipper-skill/blob/main/README.zh-CN.md
- 技能定义：https://github.com/op7418/Youtube-clipper-skill/blob/main/SKILL.md
- 技术笔记：https://github.com/op7418/Youtube-clipper-skill/blob/main/TECHNICAL_NOTES.md
- 安装脚本：https://github.com/op7418/Youtube-clipper-skill/blob/main/install_as_skill.sh

> 本文写于 2026 年 12 月 21 日，依据仓库当前 main 分支、README、SKILL.md、脚本与 issue 状态整理；未在本机实际安装并跑完整条剪辑流程。项目仍可能继续更新。
