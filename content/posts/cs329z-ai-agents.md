---
title: "斯坦福 CS329Z：一门不讲概念的 Agent 工程课"
summary: "全部课件、18 节课堂录像与开源作业已公开：从零写 Agent Harness，做评测，再当场讲清每一个设计取舍。"
date: 2026-12-21T22:40:00+08:00
tags: ["AI", "Agent", "课程"]
accent: "moss"
---

> 一门课的结尾，不是把知识封存起来，而是把做法留下来。

斯坦福 CS329Z《Engineering AI Agents》刚刚结课。这是一门研究生高阶课，跳过 Agent 的概念科普，直接讲一线怎么把 Agent 工程化落地。

现在，课程官网公开了全部课件，YouTube 上有 18 节课堂录像，两项作业的开源仓库也已放出；公开课在 YouTube 的总播放已经超过 200 万。

## 谁在讲

主讲阵容包括斯坦福计算机系助理教授杨笛一（Diyi Yang）、SWE-bench 与 SWE-agent 核心作者 John Yang，以及 DSPy 核心贡献者 Michael Ryan。吴恩达（Andrew Ng）也来做了客座对谈。

## 这门课哪里不一样

1. **作业一：从零写一套 Agent Harness。** 禁用现成的 Agent 框架，只给一个最基础的大模型对话接口。学生要围绕一份真实的企业邮件存档，自己搭出查资料、调工具、管理记忆、安全隔离和预算止损的一整套 harness。
2. **作业二：不造新 Agent，专攻评测。** 基于开源框架 Harbor，设计连顶级模型都容易出错的真实考题，把自动校验、大模型判分和错误分析串成完整流程。
3. **可以用 AI 写代码，但要当面讲清楚。** 每份作业之后都有一次 10 分钟闭卷口试，得解释自己为什么这样设计、权衡了什么。AI 能帮忙写，理解不能外包。

## 公开了什么

除了 18 节课堂录像，官网还放出了学生录的论文短讲：每人挑一篇前沿 Agent 论文，用 10–15 分钟讲清楚。GitHub 上还有一个几十位贡献者一起维护的民间学习百科，已经 700 多星，整理了 17 份逐讲导学、60 多篇调试笔记，还有本地小模型入门的例子。

其中，[第 15 讲](https://www.youtube.com/watch?v=kx6314HoVPI)讲编程 Agent 与 Claude Code 的原理，单集播放已经超过 20 万。

## 适合谁看

它原本是斯坦福的研究生高阶课。想本地跑通开源作业，需要一定代码基础和一点 API 额度；如果只想快速摸清一线 Agent 工程的思路，直接看公开课录像和民间笔记就够了。

## 入口

- [课程官网（课件与论文短讲）](https://cs329z.stanford.edu/)
- [YouTube 完整公开课](https://www.youtube.com/playlist?list=PLPRcF5HR02_U)
- [开源作业仓库](https://github.com/orgs/cs329z/repositories)
- [民间学习百科](https://github.com/bohr109/cs329z-learning-notes)
