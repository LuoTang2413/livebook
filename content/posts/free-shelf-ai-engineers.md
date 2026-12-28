---
title: "AI 工程师免费书架：151 条学习资源"
summary: "The free shelf for AI engineers 是一个按阅读顺序整理的 AI 学习资料目录，收录 151 条课程、书籍、文章、指南、代码与视频，分为七个阶段。本文记录其条目构成、十三项短路径、免费范围、隐私做法与许可边界。"
date: 2026-12-28T21:15:00+08:00
tags: ["AI", "学习资源", "公开课"]
accent: "cobalt"
pinned: false
draft: false
---

The free shelf for AI engineers 是一个按阅读顺序整理的免费 AI 学习资料目录，托管在 GitHub Pages，维护者为 Xiaojun Li（X 账号 @xjli1972）。页面称收录 151 条资源，全部在 2026 年 12 月检查过。本文记录其站点结构、条目构成、使用方式与免费范围边界，资料截至 2026 年 12 月 28 日。

## 站点与内容构成

页面把资料组织成七个阶段：Foundations（37 条）、Training（28 条）、Inference（13 条）、Agents（28 条）、Evals（13 条）、AI coding（17 条）和 Getting hired（15 条）。七个阶段的条目数合计 151 条。

按照页面内嵌数据中的类型字段，151 条资源包括 38 门大学课程、34 篇文章、29 份指南与手册、22 本书、17 门在线课程、7 项代码与练习，以及 4 个视频或演讲；记录涉及 125 个作者或机构名称。页面另外给出逐条时间估算，按阶段相加约为 47,625、20,351、21,713、19,944、2,198、6,489 和 7,956 分钟，合计 126,276 分钟，约 2,105 小时。这些时间是站点按视频长度、课程安排或文本阅读速度给出的估算，练习时间另计，并非实际完成时长。

页面所说的“短路径”由 13 个编号标签标出，七个阶段分别有 3、2、1、3、2、1、1 条核心资源。路径从 Andrej Karpathy 的 Deep Dive into LLMs like ChatGPT 开始，经过Transformer 课程、强化学习与推理材料、智能体与评测文章，最后进入求职与系统设计材料。这个顺序是维护者的阅读建议，并非先修要求的完整替代；每条资源的卡片另行列出“Before it”先修提示。

## 使用方式

页面提供两种浏览视图：书架视图和列表视图；默认显示书架，切换结果保存在本机浏览器。顶部可以展开“all 151 books”菜单，按全部条目、短路径、未读、已读等条件筛选，也可以按阅读顺序、匹配度、最短、最新或类型排序；搜索框会在输入后出现“the ones found”筛选。键盘上的 `/` 可打开搜索，方向键用于在书架间移动，Esc 收起正在查看的条目。

点击一本书会展开详情卡片，显示作者与时间、内容清单、内容形式、预计时间、先修要求，以及免费范围。阅读状态由读者自行点击“Mark as read”标记；这些标记保存在浏览器 `localStorage` 中，不会同步到其他设备。页面不需要账号，也没有站内课程或文件下载；所有资源都链接到原作者或原平台的站点。

## 免费范围与限制

页面主标题是“Everything in here is free”，并说明“151 courses, books and guides, all checked in December 2026”。不过，这一说法只适用于各卡片标明的免费部分：站点同时写明“where only part of something is free, its card says which part”。

本次对页面内嵌数据统计，151 条记录的 `free` 字段中有 86 条恰好为“All of it”；其余 65 条使用不同措辞，既包括“The full PDF”“All of it, as web pages”等全本免费但载体不同的情况，也包括明确限制。例如，Build a Large Language Model (From Scratch) 只有代码和笔记本免费，书与视频课程另行销售；斯坦福的自然语言处理课程公开 2026 年幻灯片、笔记与作业，视频来自 2023 和 2024 年；System Design in a Hurry 的 39 节课中有 30 节上锁；nanochat 的代码可免费获取，但完整训练需要约 48 美元的计算费用。部分条目还要求免费账号、学校登录、自有 API Key 或付费证书。免费获取内容、免费使用内容与免费完成学习并不完全等同。

## 页面实现与隐私

站点是单页静态网站，仓库里保存的是完成后的页面文件，而不是某个课程平台的源码或资料镜像。页面内嵌一份包含 151 条记录的 JSON，记录标题、作者、类别、阶段、外部链接、免费范围、先修要求、内容清单与预估时间等字段；封面由页面脚本绘制，并非原书封面。站点说明它不托管资料，所有链接都指向原始作者或平台。

阅读进度保存在浏览器本地。页脚的隐私说明称，站点使用 GoatCounter 统计访问和按钮点击，GoatCounter 不设置 Cookie、不保存 IP 地址；脚本注释还说明，在本地文件、自动化浏览器或浏览器要求不被跟踪时不上报。页面没有单独的隐私政策，只提供 GoatCounter 的隐私说明链接；本次没有独立审计其脚本、网络请求或 GoatCounter 服务端的数据处理。

## 仓库与许可

GitHub 仓库 `xjli1972/free-shelf` 为公开仓库，默认分支为 `main`，主要语言为 HTML；截至 2026 年 12 月 28 日，仓库有 1 个 star、0 个 fork、0 个未关闭 issue，未发布 Release。仓库只有两次提交，均在 2026 年 12 月 26 日：一次是页面初始版本，一次是接入 GoatCounter；两次提交都标注了 Claude Opus 5.6 为共同作者。

仓库中没有一个总括性的 LICENSE 文件。README 写明，书架上所有内容归原作者所有，每个链接都指向原作者；页面封面是为本站绘制的，并非真实封面；字体文件则单独按 SIL Open Font License 提供。换言之，公开可访问的仓库不等于页面代码或资料已被授予开源许可；本次没有找到可据此复用页面代码的明确许可条款。

## 获取与参考

- 站点首页：[https://xjli1972.github.io/free-shelf/](https://xjli1972.github.io/free-shelf/)
- GitHub 仓库：[https://github.com/xjli1972/free-shelf](https://github.com/xjli1972/free-shelf)
- README：[https://github.com/xjli1972/free-shelf/blob/main/README.md](https://github.com/xjli1972/free-shelf/blob/main/README.md)
- 字体许可：[https://github.com/xjli1972/free-shelf/blob/main/fonts-license.txt](https://github.com/xjli1972/free-shelf/blob/main/fonts-license.txt)
- GoatCounter 隐私说明：[https://www.goatcounter.com/help/privacy](https://www.goatcounter.com/help/privacy)
- 作者 X 账号：[https://x.com/xjli1972](https://x.com/xjli1972)

> 来源说明：本文依据 The free shelf for AI engineers 的公开页面、页面内嵌的 151 条记录、GitHub 仓库的 README、fonts-license.txt、提交历史与 GitHub API 数据撰写，资料截至 2026 年 12 月 28 日；页面文件的 HTTP Last-Modified 为 2026 年 12 月 26 日 07:27:52 GMT。条目数、类型、阶段、时间与 `free` 字段由本次对页面数据的统计得出，属于站点估算或分类，不是独立测量结果。本次未逐条打开全部 151 个外链，也未参加任何课程或验证内容质量；抽测的 12 个外链中，10 个返回 HTTP 200，YouTube 与 Hello Interview 的 2 个链接在本机网络未能建立连接，不能据此判定链接失效。本次未安装或运行站点代码，未独立验证 GoatCounter 的数据处理；许可与版权状态以仓库文件和原作者声明为准。
