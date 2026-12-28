---
title: "Riemann-8K：黎曼猜想训练数据"
summary: "Riemann-8K 从 2026 年 11 月的黎曼猜想 Lean 形式化中挖掘中间定理和未完成证明，构建了 8,058 条经 Lean 验证的推理与证明示范，并在四个公开基准上微调了三个开放权重模型。本文记录其数据构建、验证方式、评测结果与许可边界。"
date: 2026-12-28T21:50:00+08:00
tags: ["AI", "数学", "形式化"]
accent: "cobalt"
pinned: false
draft: false
---

> "We have full confidence that Alpöge's proof of the Riemann Hypothesis is correct, and we congratulate him on this achievement."  
> ——Lean FRO 与 Mathlib Initiative，2026 年 11 月 21 日

2026 年 11 月 20 日，Levent Alpöge 发布了一份黎曼猜想的 Lean 形式化证明；次日，Lean FRO 与 Mathlib Initiative 发布联合声明，表示经过社区复现与多种证明检查器核验，认证该陈述与证明正确。据论文摘要和 Alpöge 本人的说明，这项工作与 Claude 共同完成。论文将这套超过 1700 万行的 Lean 库作为数据来源，而不是再次讨论证明本身。

论文《Riemann-8K: Mining a Riemann Hypothesis Formalization for High-Quality Verified Training Data》于 2026 年 12 月 19 日提交到 arXiv，作者为 Lai Wei、Xiangyu Zou、Linghe Kong 与 Weiran Huang；论文署名单位包括上海交通大学、Zhongguancun Academy、Shanghai Innovation Institute 与深圳大学。项目的公开仓库是 [waltonfuture/Riemann-8K](https://github.com/waltonfuture/Riemann-8K)，论文给出的项目页也指向该仓库。截至 2026 年 12 月 28 日，仓库显示 167 个星标、31 个复刻、0 个未关闭 issue，只有一份 README，没有 Release，也没有 LICENSE 文件。

## 如何从证明中提取练习

论文面对的问题是：一个正式数学库包含大量局部判断，但常规的定理证明数据通常只保留最终陈述和完整证明。Riemann-8K 的做法是在 Lean 中重放原证明，停在某一步，恢复当时的证明目标与已经可用的引理，再把剩下的证明交给教师模型生成。

具体流程分为三步：

- **恢复上下文。** 在原始 Lean 环境中重放参考证明，确认从给定上下文可以完成目标，然后隐藏参考解，只向教师模型提供上下文和目标。
- **构造多种练习。** 除完整的证明题外，还构造续写题、带若干引理的提示证明题、先提出中间引理再完成证明的桥接题，以及根据 Lean 报错修复错误证明的修复题。
- **采样并检查。** 四个教师模型生成推理过程与形式化答案；系统把答案拼回父定理，再由 Lean 检查完整证明。检查包括目标陈述、传递依赖公理，以及去除重复对话。

论文在 175,187 个 Lean 文件中找到了 5,905 个不依赖项目内部导入、可独立重放的模块，从中得到 4,681 个模块的 14,425 个完整证明候选。训练划分包含 10,637 个父定理。最终发布的 Riemann-8K 包含 4,139 个父定理、4,782 道练习和 8,058 条示范；其中完整证明占 6,176 条，其余 1,882 条是过程练习。按监督 token 计算，完整证明占 74.60%，过程练习占 25.40%。

从最终证明的依赖追踪回来，4,139 个父定理中有 3,073 个与最终证明相连。论文还称，数据集横跨 70 个数学家族；2,561 道练习拥有不止一条被 Lean 接受的解答，2,539 道练习收到了至少两个教师模型的答案。

## 教师模型与数据构成

论文使用 DeepSeek V4.1 Flash、HY4 Flash、HY4 Standard 和 MiMo V2.6 Pro 四个教师模型。四者生成了不同的证明路线，也覆盖了不同题目；其中 DeepSeek V4.1 Flash 与 HY4 Flash 合计覆盖 4,436 道练习，占全部练习的绝大部分。论文指出，HY4 Flash 与 DeepSeek V4.1 Flash 提供了 85% 的训练示范。

验证并非只比较最终答案。对过程练习，系统会把续写片段接在给定前缀之后，把桥接题中提出的中间引理与其证明一并拼回父定理，再检查完整证明项；Lean 还必须确认新引理确实依赖其证明，并最终闭合原始目标。允许的公理为命题外延性、经典选择与商类型的可靠性。作者称，所有进入数据集的示范都经过这一流程；但没有可见的代码或独立审计可用来复核每条示范的检查日志。

## 评测结果

论文微调了三个开放权重模型：Qwen3.8-27B、Muse-Glimmer-30B 和 Gemma-4-26B-A4B-it。评测使用四个公开基准：miniF2F（244 题）、ProofNet（186 题）、DeepSeek-ProverBench（312 题）与 FATE-M（148 题）。每个模型对每题允许四次尝试，每次最多 32,768 个输出 token，Lean 检查时限为 120 秒。

Qwen3.8-27B 的结果如下（每项格式为原始 → 微调后）：

- **miniF2F（244 题）：** pass@1 为 29.20% → 53.89%；pass@4 为 39.34% → 70.49%。
- **ProofNet（186 题）：** pass@1 为 5.38% → 15.05%；pass@4 为 8.60% → 22.04%。
- **DeepSeek-ProverBench（312 题）：** pass@1 为 17.79% → 34.78%；pass@4 为 25.64% → 42.31%。
- **FATE-M（148 题）：** pass@1 为 9.29% → 34.29%；pass@4 为 16.22% → 50.68%。
- **四项平均：** pass@1 为 15.41% → 34.50%；pass@4 为 22.45% → 46.38%。

上述百分比均来自论文表 2，四个基准等权平均。论文报告，三个模型在四个基准上的 12 组对比中，微调后的单次尝试成功率都高于原模型的四次尝试成功率；对每个模型而言，原模型四次尝试全部失败、微调后至少成功一次的题目，贡献了平均 pass@1 提升的四分之三以上。

作者还把 Riemann-8K 与另外两个训练语料做了比较：Agentic-Prover 使用 35,112 条示范，四项平均为 24.02% / 33.78%（pass@1 / pass@4）；Nemotron 使用 100,000 条采样，四项平均为 20.90% / 33.44%；8,058 条示范的 Riemann-8K 为 34.50% / 46.38%。在训练集规模实验中，Qwen 的四项平均 pass@1 从 2,000 条示范时的 21.20% 提升到全部示范时的 34.50%，平均 pass@4 从 31.79% 提升到 46.38%。论文还报告，微调后模型的证明提交率上升，生成一条被接受证明所需的 token 数下降。

## 适用范围与限制

论文的结论是「用黎曼猜想形式化中的局部判断训练证明模型」，而不是说这些模型已经能够证明黎曼猜想，或可以替代对证明本身的审查。阅读时应区分以下边界：

- **数据来源限制。** 作者只能从能够独立重放、没有项目内部导入的模块中提取练习。若要扩展到依赖内部文件的模块，需要先按依赖顺序恢复被导入的声明。因此，5,905 个可重放模块并不等于整个 17M 行库。
- **自然语言推理不等于形式化证明。** 论文明确指出，Lean 验证的是形式化证明，配对的自然语言推理可能包含错误。数据集同时保存两者，但没有保证推理文本的每一步都正确。
- **教师模型依赖。** 数据由四个教师模型生成；两个模型提供了 85% 的示范。论文没有发布可见的所有生成配置、提示词版本或完整采样日志，因此「模型独立发现了新证明」等结论需要谨慎使用。论文自己的说法是，教师模型提出了此前来源证明中没有出现过的引理与证明。
- **结果未经独立复现。** 所有基准成绩均由论文作者报告，使用作者自己的微调流程与四次尝试预算。本次没有下载模型、重新训练或运行 Lean 检查。GitHub 仓库只有 README，没有训练、评测或数据生成代码；数据与模型由 README 指向 Hugging Face。
- **许可状态未完全明确。** 论文以 CC BY 4.0 发布；仓库没有 LICENSE。README 链接了 Hugging Face 上的训练数据与模型，但本次本机网络无法连接 Hugging Face，未能打开数据卡或模型卡，因而没有核对数据与模型各自的许可证、文件清单和使用条件。

论文把结果限定在形式化证明基准的 pass@1 与 pass@4 上；这些指标衡量的是有限尝试内的证明接受率，并未对「理解数学」或「产生新的数学知识」给出直接测量。

## 获取与参考

- 论文（arXiv v1，2026-12-19）：[Riemann-8K: Mining a Riemann Hypothesis Formalization for High-Quality Verified Training Data](https://arxiv.org/abs/2612.32252)
- PDF：[https://arxiv.org/pdf/2612.32252](https://arxiv.org/pdf/2612.32252)
- GitHub 仓库：[waltonfuture/Riemann-8K](https://github.com/waltonfuture/Riemann-8K)
- README：[https://github.com/waltonfuture/Riemann-8K/blob/main/README.md](https://github.com/waltonfuture/Riemann-8K/blob/main/README.md)
- 训练数据（README 链接）：[WaltonFuture/Riemann-8K-SFT](https://huggingface.co/datasets/WaltonFuture/Riemann-8K-SFT)
- 微调模型（README 链接）：[Qwen3.8-27B-Riemann-8K](https://huggingface.co/WaltonFuture/Qwen3.8-27B-Riemann-8K)
- Lean FRO 与 Mathlib Initiative 联合声明：[Lean verification of the Riemann Hypothesis](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)
- Levent Alpöge 的说明：[remark.pdf](https://alpo.ge/remark.pdf)

来源说明：本文依据 arXiv:2612.32252v1（2026 年 12 月 19 日提交）的正文、表 1–表 5、结论和附录，GitHub 仓库 `waltonfuture/Riemann-8K` 的 README 与仓库元数据（2026 年 12 月 28 日），以及 Lean FRO 与 Mathlib Initiative 在 2026 年 11 月 21 日发布的联合声明和 Alpöge 本人的说明撰写；资料截至 2026-12-28。论文作者的报告与 Lean 社区声明均予以注明，但本次没有独立验证数学证明、重新训练模型、重跑基准或审计数据生成流程。Hugging Face 在本机网络环境中连接超时，数据与模型的许可证和文件清单未核实；功能、统计数字与许可条款可能变化，请以论文、仓库和 Hugging Face 页面的最新版本为准。
