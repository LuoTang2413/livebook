---
title: "默读 Modu Reader：全平台开源阅读器"
summary: "一款基于 Flutter 的开源阅读器，支持 EPUB、PDF、MOBI、AZW3 等格式，提供按需下载的离线 OCR、AI 阅读技能与 WebDAV/S3 同步，发布包覆盖 Windows、macOS、Linux、Android、iOS 与 HarmonyOS；采用 GPL-3.0-or-later 许可证。"
date: 2026-12-24T00:10:00+08:00
tags: ["开源", "阅读器", "AI"]
accent: "moss"
pinned: false
draft: false
---

> 离线 OCR、文字重排与 AI 阅读由不同组件提供：OCR 与向量模型不随安装包发布，需要按需下载；使用 AI、翻译或在线朗读时，相关文字会发送给所选服务。

默读（Modu Reader）是 GitHub 用户 `sobranie2406` 维护的开源电子书与 PDF 阅读器。截至 2026 年 12 月 23 日，GitHub API 显示仓库有 765 stars、70 forks、8 个未关闭 issue，创建于 2026 年 9 月 5 日，主要语言为 Dart；最新正式版本为 2026 年 12 月 23 日发布的 v1.3.17。

仓库的 `UPSTREAM.md` 说明，默读是基于 Anx Reader 与 ReadAny 独立修改的 GPL-3.0-or-later 衍生应用，与两个上游项目没有隶属或官方关联。贡献者列表显示 `Anxcye` 有 2,176 次提交、`sobranie2406` 有 400 次提交，之后是 `RuizeSun`（83 次）、`Xapitonov`（46 次）与 `1Cookie2gavh`（32 次）；其中包含上游项目的历史提交。

## 安装包与平台

v1.3.17 的 Release 提供 13 个下载资产，覆盖 README 列出的六个平台：

- Windows：x64 与 ARM64 的安装程序；
- macOS：Apple Silicon 与 Intel 的 DMG；
- Linux：x64 的 AppImage 与 DEB，以及 ARM64 的 DEB；
- Android：`arm64-v8a` 与 `armeabi-v7a` 的 APK；
- iOS：ARM64 的 IPA；
- HarmonyOS：ARM64 的 HAP；
- Android 墨水屏专版：`arm64-v8a` 与 `armeabi-v7a` 两个独立 APK，可与普通版共存，项目说明其要求 Android 7.0 及以上与 WebView 70 及以上。

安装包体积在约 9.6 MB（墨水屏 32 位 APK）至 92.3 MB（Linux x64 AppImage）之间。Release 说明还记录了鸿蒙 PDF 分段读取、Windows 系统朗读 0.1–4 倍速、Linux 图形渲染回退等平台相关修复。iOS、HarmonyOS 与桌面安装包的具体签名、商店分发与安装步骤，本仓库文档未在本次核对中展开；本文未安装上述安装包。

## 格式、OCR 与阅读

README 列出的格式包括 EPUB、PDF、MOBI、AZW3、FB2、TXT、Markdown 与文字版 UMD。项目功能文档提示，兼容列表不代表每个损坏、加密或特殊排版的文件都能解析；TXT 与 Markdown 在导入时会转换为 EPUB，Markdown 不运行 Mermaid、LaTeX 或脚本，文字版 UMD 也不包含图片或漫画。

OCR 采用按需下载的本地模型，推荐 PP-OCRv4 中英文，另有 v5 轻量中英文、v3 中英文与 v3 英文。模型不内嵌在安装包中，可从 Hugging Face、Gitee 或 ModelScope 等来源按需下载，下载后校验大小与 SHA-256；识别在本机运行，不需要 OCR API Key。下载模型后，断网也可识别扫描页。

项目文档同时说明了 OCR 的范围：识别与重排以当前页为单位，OCR 重排会识别当前页图像，不是整本书的自动转换；小字、复杂分栏与模糊页面仍需要校对，没有文字层且尚未识别的页面不能直接当作可选文本。选词翻译方面，本地可查 MDX 或 StarDict 词典；Google、DeepL、DeepLX、网页翻译与 AI 翻译则会把待译文字发送给对应服务。

## AI 阅读与朗读

AI 模型由用户在「AI 设置」中自行配置供应商、接口、模型与 API Key，项目不固定绑定单一模型。阅读技能包括本章总结、概念解析、论证分析、金句摘录、阅读指南、词汇助手、思维导图、全书总结、人物追踪与智能翻译等。功能文档说明：

- 本章总结等技能使用选文或当前章可取得的正文，不会自动混入其他章节的检索片段；
- 全书总结沿目录取章节，并在上下文预算内压缩，不等同于逐字读完整本书；
- 人物追踪以已读章节和当前阅读位置为范围；
- 思维导图可全屏查看，并导出为 PNG、SVG、Markdown、FreeMind 或 JSON；
- 笔记按章节整理，导出支持 Markdown、TXT 与 CSV。

朗读支持系统语音与在线语音服务。系统 TTS 接入 Android、iOS、macOS 与 Windows；Linux 与 OpenHarmony 需要选择支持的在线服务。v1.3.17 新增了从 OCR 识别结果开始连续朗读、按旁白与对话分别设置音色和语速、DeepSeek 朗读与单句重读，以及按用途统计 AI 用量与预算。项目文档强调，AI 生成内容需要核对，尤其涉及原文引述、人物事实与来源时。

## 同步、隐私与边界

默读支持 WebDAV 与 S3 兼容对象存储（项目文档列出 OSS、COS、S3、R2、雨云 ROS、Kodo、BOS、TOS 预设与 MinIO 等自定义地址），README 还注明苹果设备可通过 iCloud 同步。同步对象包括书籍、笔记、书签、文件夹、标签与阅读记录；v1.3.17 支持按服务选择同步范围，可仅同步阅读进度。字体、背景、本地字典与向量索引不参加书库同步。WebDAV 与对象存储连接相互独立，切换服务不会自动搬迁已有云端数据。

隐私说明（更新于 2026 年 11 月 13 日）写明：书籍、进度、笔记、书签、阅读时长与 AI 历史默认保存在本机；OCR、扫描书处理与本地向量计算在模型齐全后在本机完成，不自动上传原书。使用远程 AI、翻译、在线朗读、在线词典、百科搜索或 WebDAV/S3 同步时，相关文字、查询词或书库数据会发送到用户选择的服务；模型下载与更新检查也会访问相应服务。AI 设置、同步凭据与 WebDAV/S3 连接信息保存在本机，默认备份排除凭据；可选的敏感设置同步使用独立密码加密，但不加密整个书库。

## 许可证与项目状态

README 标注许可证为 GPL-3.0-or-later，仓库 `LICENSE` 文件正文为 GNU GPL v3，GitHub API 的许可证识别结果为 `NOASSERTION`。`UPSTREAM.md` 说明项目源自 Anx Reader（MIT）与 ReadAny（GPL-3.0-or-later）的独立修改版本。分发或修改该应用时，需要遵守 GPL-3.0-or-later 及相关上游许可证。

项目目前保持高频更新：v1.3.17 的更新包括 Bangumi 收藏与进度、首页 AI 历史、按服务选择同步范围、章节字数、OCR 连续朗读、多角色朗读、墨水屏模式与 AI 用量预算，并修复了移动端划选、EPUB 重新导入、iOS 音量键翻页和 Linux 渲染等问题。截至 2026 年 12 月 23 日，仓库有 8 个未关闭 issue。

## 获取与参考

- 仓库：https://github.com/sobranie2406/modureader
- Releases：https://github.com/sobranie2406/modureader/releases
- 功能说明：https://github.com/sobranie2406/modureader/blob/main/docs/FEATURES_zh.md
- 隐私说明：https://github.com/sobranie2406/modureader/blob/main/PRIVACY_zh.md
- 上游与修改说明：https://github.com/sobranie2406/modureader/blob/main/UPSTREAM.md

> 来源说明：本文依据默读仓库 README、LICENSE、v1.3.17 Release 说明与资产列表、`UPSTREAM.md`、`PRIVACY_zh.md`、`docs/FEATURES_zh.md` 与 GitHub API 数据撰写，资料截至 2026 年 12 月 23 日；涉及版本为 v1.3.17。功能文档的核对日期为 2026 年 10 月 8 日至 10 日，对应 v1.2.5，部分细节可能随版本变化。编辑未安装或运行该应用，未测试 OCR、AI、朗读、同步与实际阅读效果；功能与平台支持以官方最新发布信息为准。
