---
title: "China Textbook New：239 册中小学教材 PDF"
summary: "China Textbook New 是个人维护的义务教育教材 PDF 仓库，收录 239 册、约 9.8 GB 的 PDF，逐册标注版本、修订状态、来源与 SHA-256，并链接到 kebiao.org 的课标对照。本文记录规模、检索与下载方式、来源与版权边界。"
date: 2026-12-28T22:45:00+08:00
tags: ["教材", "PDF", "教育"]
accent: "moss"
pinned: false
draft: false
---

`NBrangerF/China-Textbook-New` 是一个公开的 GitHub 仓库，按年级、学段、学科和版本整理中国 1–9 年级教材 PDF。README 首页写的是“239 册 PDF，189 册按 2022 课标修订”。仓库同时维护一个可在线阅读与逐课查课标的站点 [kebiao.org](https://www.kebiao.org/textbooks)，但两者收录的书目范围并不完全一致。

## 收录规模与结构

按仓库内 `catalog.json`（2026 年 12 月 21 日快照）统计，239 册包括：

- **学段：** 小学 150 册，初中 89 册。
- **修订状态：** 189 册为 2022 课标修订版；46 册为平台尚未发布修订版的现行版；另有 4 册为配套地理图册，平台不提供。
- **学科：** 数学 66 册、英语 35 册、科学 30 册、语文 18 册、道德与法治 18 册、音乐 18 册、美术 18 册，其余为体育与健康、生物学、历史、地理、物理、化学和地理图册等。
- **版本：** 包括统编版、人教版、苏教版、北京版、译林版、北师大版、教科版、人音版、人美版、沪教版（五四学制）和浙教版等。

这些 PDF 合计 9,776,551,731 字节，约 9.78 GB（十进制约 9.8 GB）；目录记录的页数合计 26,806 页。GitHub 上 239 册中有 216 个完整 PDF 文件，另外 23 册因单文件过大被拆成 53 个 `.partN` 分段文件，并同时在 release `big-files` 中提供 23 个整本 PDF 附件。仓库 tree 中另有 74 个 Markdown 文件、3 张图片、2 个 JSON 文件以及 `SHA256SUMS.txt` 等。

## 检索、下载与在线阅读

README 先按年级给出 9 个书单入口，再按学段、学科和版本列出各册。每册在仓库中是一个 PDF 路径；`catalog.json` 记录学段、学科、年级、册次、版本、修订状态、来源、页数、字节数、SHA-256、平台原页、课标对应页、分段路径和 release 附件名。

大文件有两种获取方式：直接下载 release 中的整本 PDF，或者用 Git 获取分段文件后运行 `scripts/merge_parts.py`。脚本按 `.part1`、`.part2` 的顺序拼接并计算 SHA-256，再与 `SHA256SUMS.txt` 比对；它支持对整个仓库或指定子目录执行。README 提醒，获取全部教材可用 sparse-checkout，整本 PDF 约 9.8 GB，分段文件和 Git 历史还会额外占用空间。

课标对照是另一个站点：`catalog.json` 中有 143 册带 `kebiao_url`，README 也写“143 册已关联 kebiao.org”。而 [kebiao.org 教材馆](https://www.kebiao.org/textbooks) 在 2026 年 12 月 28 日显示“177 册有原书，另有 64 本只有国家平台的课目录”，并称“每本都和国家中小学智慧教育平台核对过”。这两组数字和核对表述不能直接对应：仓库自己列出的来源中，210 册来自国家中小学智慧教育平台，23 册来自 TapXWorld/ChinaTextbook，6 册来自课本网；README 只说 216 册与平台校验值一致。引用时应把仓库书目、平台核对范围和站点收录数分开看。

## 来源、文件状态与核对

README 的“来源与版权”表把 239 册的来源拆成三类：国家中小学智慧教育平台 210 册、TapXWorld/ChinaTextbook 23 册、课本网 6 册；其中 216 册被记录为与平台校验值一致。各科书单会给出“平台原页”链接，`catalog.json` 则逐册保存 SHA-256 和可用的下载路径；仓库根目录还有覆盖全库的 `SHA256SUMS.txt`。

仓库 2026 年 11 月 1 日创建，12 月 21 日一次提交新增了译林版英语、北京版数学和英语、沪教版五四学制数学及北师大版小学数学共 58 册；12 月 28 日又改版了教材库首页和分享图。仍有 4 个未关闭 issue，都是求书或求版本，说明它是一份仍在增补的个人整理项目。规模、来源和版本都随提交变化，阅读时应以提交日期和 `catalog.json` 快照为准。

## 版权与使用边界

仓库没有 `LICENSE` 文件。README 的说明是“本项目由个人整理，供学习和备课使用。教材版权归各权利人所有，请勿商用”，并要求版权问题通过 issue 联系维护者；GitHub API 也显示许可证为 `null`。这意味着代码、目录数据和教材 PDF 都没有附带可确认的统一开放许可；仓库公开可读不等于教材已授权再分发或商用。

配套站点 kebiao.org 的 [数据与接口页](https://www.kebiao.org/open-data) 对“课标结构化数据”声明 CC BY-NC 4.0，并明确禁止商用；页面同时说明课标原文来自教育部，且 kebiao 与教育部没有隶属关系。该许可只覆盖 kebiao 整理的课标数据，不覆盖 GitHub 仓库里的教材 PDF，也不覆盖 `catalog.json` 中来自其他来源的文件。

## 获取与参考

- 仓库：[https://github.com/NBrangerF/China-Textbook-New](https://github.com/NBrangerF/China-Textbook-New)
- README：[https://github.com/NBrangerF/China-Textbook-New/blob/main/README.md](https://github.com/NBrangerF/China-Textbook-New/blob/main/README.md)
- 目录数据：[https://github.com/NBrangerF/China-Textbook-New/blob/main/catalog.json](https://github.com/NBrangerF/China-Textbook-New/blob/main/catalog.json)
- 大文件 Release：[https://github.com/NBrangerF/China-Textbook-New/releases/tag/big-files](https://github.com/NBrangerF/China-Textbook-New/releases/tag/big-files)
- 校验值：[https://github.com/NBrangerF/China-Textbook-New/blob/main/SHA256SUMS.txt](https://github.com/NBrangerF/China-Textbook-New/blob/main/SHA256SUMS.txt)
- 课标站点教材馆：[https://www.kebiao.org/textbooks](https://www.kebiao.org/textbooks)
- 课标数据与接口：[https://www.kebiao.org/open-data](https://www.kebiao.org/open-data)
- 来源项目：[https://github.com/TapXWorld/ChinaTextbook](https://github.com/TapXWorld/ChinaTextbook)

来源说明：本文依据 `NBrangerF/China-Textbook-New` 在 2026 年 12 月 28 日可访问的 GitHub API 数据、README、仓库 tree、`catalog.json`、`extra_books.json`、`SHA256SUMS.txt`、`scripts/merge_parts.py`，以及 kebiao.org 首页、教材馆和 open-data 页面撰写，资料截至 2026 年 12 月 28 日。文中的册数、文件数、字节数和页数来自目录与仓库快照，不是逐本打开 PDF 后的独立测量。本次没有下载或运行任何教材 PDF，也没有逐册复核页数、哈希或授权状况；尝试直接读取一本 PDF 时连接被重置，未能完成校验。教材版权与使用条件以各权利人和 README 最新说明为准。
