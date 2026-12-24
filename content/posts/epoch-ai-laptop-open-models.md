---
title: "Epoch AI：小模型落后 11 个月"
summary: "Epoch AI 基于 2026-12-21 的 ECI 数据，比较前沿模型与可在 48GB 笔记本上运行的 40B 以下开放权重模型：自 2024 年 1 月以来，后者平均晚约 11.2 个月达到同等能力，90% 置信区间为 9.8–12.2 个月。"
date: 2026-12-24T23:20:00+08:00
tags: ["AI", "开放权重", "ECI"]
accent: "ink"
pinned: false
draft: false
---

Epoch AI 于 2026 年 12 月 22 日发布数据洞察《Frontier AI performance arrives in laptop-sized open models approximately 11 months later》，作者为 Avery Yen。文章比较「所有刷新纪录的模型」与「参数少于 400 亿、可下载且能在 48GB MacBook Pro 上运行的开放权重模型」，结论是后者平均晚约 11.2 个月达到前沿模型的能力水平。

这里的「前沿」指 Epoch 评估过的全部模型，包括限制访问的模型；「小模型」则限定为可下载的开放权重模型，排除了 Qwen Flash 一类私有托管版本。两者的能力都用 2026 年 12 月 21 日重新拟合的 Epoch Capabilities Index（ECI）衡量。

## ECI 与比较方法

ECI 是 Epoch AI 将多个 AI 基准的分数整合到同一「通用能力」尺度上的综合指数，用于在单项基准饱和时继续比较不同代际的模型。该指数会随新评测结果加入而重新估计，因此文章中的分数与增长率仅对应 2026 年 12 月 21 日的重新拟合版本，不能直接与此前快照中的 ECI 数值比较。

Epoch 对 2024 年 1 月以来的纪录模型分别拟合线性趋势：一边是全部模型的纪录，一边是 400 亿参数以下开放权重模型的纪录。随后对 2024 年 1 月 1 日之后的每一天，计算小模型趋势达到前沿趋势当前水平所需延后的时间，再取平均，得到 11.2 个月，90% 置信区间为 9.8–12.2 个月。若把限制访问的 GPT-Ada 从前沿中排除，平均差距为 11.1 个月。

前沿趋势的斜率为每年 17.2 个 ECI 分（90% 置信区间 16.6–17.8），400 亿参数以下的开放权重纪录模型约为每年 13.5 分（置信区间 10.9–14.9）。文章给出的差距并非常数：从 2024 年 1 月的 6.3 个月扩大到 2026 年 12 月的 16.2 个月。也就是说，标题中的「11 个月」是区间平均值，而当前时点的静态差距更长。

文章还给出一个条件预测：若趋势保持，笔记本级开放权重模型可能在 2027 年中达到 Claude Fable 5 的能力水平，90% 置信区间为 2027 年 5 月至 11 月。该预测建立在固定硬件与线性外推的假设上，作者也未将其表述为确定结果。

## 纪录模型的分数变化

随文章提供的数据表列出了完整的纪录模型序列。400 亿参数以下开放权重模型一端，从 2024 年 4 月的 phi-3-small 7.4B（ECI 116.1）上升到 2026 年 12 月 18 日的 Meta Muse Glimmer 1.5（30B，ECI 156.3）。后者被 Epoch 描述为接近 2026 年 2 月的 Claude Opus 4.6 与 Gemini 3.1 Pro。

中间的纪录包括 Gemma 2 27B（119.0，2024-06）、Phi-4（129.7，2024-12）、QwQ-32B（136.4，2025-03）、Qwen3-32B（136.7，2025-04）、Qwen3-30B-A3B-Thinking（138.1，2025-07）、Qwen3.5-35B-A3B（143.9，2026-02）、Gemma 4 31B IT（145.9，2026-04）、Qwen3.6 27B（146.7，2026-04）、Qwen 3.8 27B（150.7，2026-08）与 Inkling 2 Mini（26.4B，151.0，2026-11）。Epoch 指出，自 2026 年 1 月以来，只有 Google 的 Gemma、阿里巴巴的 Qwen、Thinking Machines 的 Inkling Mini 与 Meta 的 Muse Glimmer 刷新过这一类别纪录。

全部模型的纪录趋势则从 GPT-4 Turbo（2024-01，ECI 125.0）上升至 GPT-Ada（2026-12-21，ECI 177.4）。这篇文章的方法比较的是两条纪录趋势线，而非逐对比较同一天发布的具体模型；平均滞后由趋势之间的水平差换算而来。

## 不同基准上的差距并不相同

ECI 给出一个整体尺度，但单项基准上的差距差异明显。Epoch 称，小模型在智能体编码与 STEM 推理上更接近前沿，在离线世界知识上落后更多。

在智能体编码与 STEM 方向，400 亿参数以下开放权重模型在 Terminal-Bench 4.1、FrontierCode 2.0 和 CritPt v2 上大约落后 5–7 个月。Epoch 采用「最后一次被超越」的算法：先找出当前分数最高的合格小模型，再找最后一个分数仍高于它的前沿模型，并计算后者到 2026 年 12 月 21 日的时间。由于 FrontierCode 2.0 与 CritPt v2 缺少部分前沿模型在对应时期的历史分数，这一滞后被 Epoch 视为下限。Muse Glimmer 1.5 截至 2026 年 12 月 22 日在 CritPt v2 上得分 62.0%，已超过 Qwen4 35B-A3B，但同期没有可对照的前沿模型分数。

在离线事实回忆方面，SimpleQA Verified 上的差距约为 28 个月。Epoch 给出的对比是：当前最好的小模型 Qwen4 35B-A3B 得分为 12.9%，略高于 2024 年 2 月前沿的 12.6%（Claude 3 Opus），但明显低于 2024 年 8 月跃升后的 26.0%（GPT-4o）。在该数据集的 29 个已发布开放权重模型上，总参数量的对数约解释 73% 的分数方差（r = 0.86，R² = 0.73），发布时间的解释力接近于零（r = -0.13，R² = 0.02）。Epoch 还说明，这一结论不因是否把 n-gram 查表计入参数量而改变。

## 在 48GB 笔记本上的实际测试

为验证最高分的三个小模型可以在开发笔记本上使用，Epoch 在一台 48GB 内存的 MacBook Pro（M5 Pro）上运行了约一小时的编码智能体任务。测试对象是 Muse Glimmer 1.5、Inkling 2 Mini 与 Qwen4 35B-A3B，覆盖第一方与第三方的多套量化与文件格式。

Epoch 称，OhMyPi 确认三款模型都至少有 256,000 token 的可用上下文，且三款模型都在一小时内完成了编码部分。Inkling 2 Mini 与 Qwen4 35B-A3B 使用 Inco.AI 的 Splash 1.8.2（面向 Apple Silicon 的推理引擎），Muse Glimmer 1.5 使用 Meta 的 muse-inference。Qwen4 35B-A3B 为速度测试使用了针对 Splash 优化的第三方 QAT 版本；Inkling 2 Mini 使用原生权重，Muse Glimmer 1.5 使用 Meta 的 INT4 权重。

三款模型的生成吞吐量在 38.3 至 157.4 token/秒之间。Epoch 强调，这组数据来自单一任务，不代表所有工作负载；作为参照，Epoch 引用 i10x 整理的 2026 年 12 月 5 日 OpenRouter 端点统计：GPT-6.2 Astra 的中位 provider 速度为 45 token/秒，Claude Fable 5.2 为 75 token/秒。

## 量化、口径与限制

Epoch 分析的是 ECI 中完整精度的「原生」版本在不低于其最佳评测设置下的分数，并优先使用第一方权重独立评测。只有可下载的开放权重模型被纳入，第三方基准可能在条件不同或权重文件不公开的情况下运行。

量化是否带来能力损失，文中只做了三组直接比较：

- Gemma 4 31B IT 在 ECI 上全精度为 145.9，4-bit QAT 为 145.4。
- Meta Muse Glimmer 1.5 的第一方 INT4 权重为 154.7，低于全精度的 156.3，1.6 分的差距在两者的不确定性范围内。
- Qwen3.8 27B 的 4-bit GGUF 版本在五个抽样基准上没有表现出一致损失，但未报告 ECI 分数；Qwen 团队并未发布低于 8 位的量化检查点，该测试使用 llama.cpp 团队构建的版本。

Epoch 认为，4-bit 精度下小模型可能接近全精度表现，但量化收益受权重格式、推理引擎、平台与硬件影响，无法完全分离；对更多位宽、压缩方案与第三方重组的系统评测不在其基准测试计划范围内。文章还指出，受测的三款模型与 48GB M5 Pro 配置不能代表所有设备；同一芯片配置以 2,499 美元的 Mac Mini 形式出售，Epoch 没有测试该机型。Mac 价格为 2026 年 12 月 21 日的价格。

## 获取与参考

- 数据洞察原文：https://epoch.ai/data-insights/laptop-open-models-eci-gap
- ECI 介绍：https://epoch.ai/eci
- ECI 基准页：https://epoch.ai/benchmarks/eci
- 纪录开放权重模型数据（CSV）：https://epoch.ai/data/charts/laptop-open-models-eci-gap/eci_open_weight_under_40b.csv
- 全部纪录模型数据（CSV）：https://epoch.ai/data/charts/laptop-open-models-eci-gap/eci_all_models.csv
- 趋势线与 90% 置信区间（CSV）：https://epoch.ai/data/charts/laptop-open-models-eci-gap/eci_trend_lines.csv
- 相关洞察（2025-08）：https://epoch.ai/data-insights/consumer-gpu-model-gap
- 作者页面：https://epoch.ai/about/team/avery-yen

## 来源说明

本文依据 Epoch AI 于 2026-12-22 发布的数据洞察《Laptop-sized open models match frontier 11 months later》（作者 Avery Yen）、该文随附的三份 CSV 数据（纪录开放权重模型、全部纪录模型、趋势线与置信区间，均更新于 2026-12-21）、ECI 基准页面及文中链接的外部评测页面整理撰写，资料截至 2026-12-24。文章中的模型名称、ECI 分数、置信区间、端侧测试与量化结果均来自 Epoch 的公开分析；本次没有复算趋势拟合，也没有重新运行基准或端侧测试。部分基准缺少对应时期的前沿模型分数，第三方排行榜与量化版本的评测条件与 Epoch 也不完全相同，具体结果应以 Epoch AI 的最新数据和解释为准。Epoch 页面声明其内容可按 Creative Commons Attribution 许可使用并要求署名。
