---
title: "OpenNeon：单文件架构实验"
summary: "Kye Gomez 发布的单文件 PyTorch 架构实验，以 Gemini 4 Neon 为灵感，组合 Gemma 4 混合注意力、稀疏 MoE、Attention Residuals、可选无编码器多模态与 MTP 草稿器。README 说明 Gemini 4 Neon 的层数、参数量与激活专家比例未公开，项目依据官方披露与公开研究进行推断；仓库未附许可证。"
date: 2026-12-24T14:35:00+08:00
tags: ["AI", "开源", "架构"]
accent: "ink"
pinned: false
draft: false
---

> README 的定位是「受 Gemini 4 Neon 启发的架构」；它没有把 Open-Neon 描述为对 Gemini 4 Neon 的完整复现。

Open-Neon 是 GitHub 用户 Kye Gomez（kyegomez）于 2026 年 12 月 15 日创建的仓库（`kyegomez/Open-Neon`），PyPI 包名为 `open-neon`。项目在 README 中把自身描述为“单文件 PyTorch 实现”，目标是提供一个研究导向、受 Gemini 4 Neon 启发的稀疏 MoE Transformer。截至 2026 年 12 月 24 日，仓库有 135 个 stars、19 个 forks、16 次提交和 1 个开放的 Pull Request；GitHub 上没有 Release，仓库根目录及 PyPI 元数据中都没有许可证字段。

## 与输入描述需要区分的三点

- “复现 Gemini 4 Neon 核心架构”：README 使用的表述是“inspired architecture”和“research-oriented”，并明确写明 Google DeepMind 没有公开 Gemini 4 Neon 的确切参数数量、层数与激活专家比例；Open-Neon 是将官方披露与 Gemma 4 等公开研究组合起来的推断实现。它没有发布或复现 Google 的模型权重，也没有给出与 Gemini 4 Neon 的对照评测。
- “利用公开信息和已披露的泄露资料”：在 2026 年 12 月 24 日查看的 README 中，没有找到关于泄露资料的说明。项目的参考资料包括 Gemini 4 Neon 的官方文档与模型卡、Gemma 4 技术报告、Gemma 4 多模态博客、Attention Residuals 论文，以及 Artificial Analysis 等第三方分析页面；README 将其方法描述为整理“confirmed primary-source disclosures with architectural inferences”。
- “一个 PyTorch 单文件”：模型的核心代码确实集中在一个文件里：`open_neon/main.py`，共 1,352 行、52,272 字节（按 GitHub API 的文件大小）；仓库同时包含 `open_neon/__init__.py`、示例脚本、打包配置和资源文件，因此“单文件”指的是模型实现，而不是整个仓库只有一个文件。

## 模型文件中包含哪些组件

`open_neon/main.py` 的顶部注释和类定义与 README 的描述一致，公开 API 通过 `open_neon/__init__.py` 导出 `OpenNeon`、`NeonConfig`、`SparseMoE`、`Gemma4Attention`、`AttentionResidual`、`MTPDrafter` 等名称。按当前默认配置（`NeonConfig()`）与源码：

- Gemma 4 混合注意力：共 30 层，默认 `global_layer_every=6`，即 5 层局部滑动窗口注意力搭配 1 层全局注意力，最后一层强制为全局层；局部层使用标准 RoPE（θ=10,000），全局层使用 p-RoPE（θ=1,000,000，旋转比例 0.25），并带有 QK-Norm、全局层的 K=V 共享与 sandwich RMSNorm。
- 稀疏 MoE：默认 128 个路由 GeGLU 专家、每个 token 激活 top-8，另有一个始终激活的共享 GeGLU 专家，并使用 Switch 风格的负载均衡辅助损失。
- Attention Residuals：用对历史层或块表示的深度 softmax 注意力替代固定权重的残差相加；配置支持 `block` 与 `full` 两种模式，默认 `block`，并设有 `attn_res_num_blocks=6`。
- MTP 草稿器：一个 4 层 Transformer（按注释为 3 层局部 + 1 层全局），有独立的 token embedder，并直接交叉注意主模型的 KV cache；模型提供 `speculative_draft()` 接口，另有可选的 clustered top-k 词表头，用于把草稿阶段的候选词表从约 26 万缩小到 4,096 个候选。
- 可选的无编码器多模态：通过 `use_multimodal=True` 启用，把 48×48 的 RGB 图像块与 16 kHz、40 ms 的音频波形帧投影到解码器嵌入空间；默认关闭。

代码还提供面向快速本地实验的 `NeonConfig.small()`：6 层、256 维、16 个专家取 top-4、词表 8,192，与 README 中被称为“26B-A4B scale”的完整默认配置不同。README 没有给出默认配置的实测参数量、吞吐或精度结果。

## 安装与发布状态

PyPI 上的 `open-neon` 当前版本为 0.2.0，于 2026 年 12 月 17 日发布（同日稍早还有 0.1.0）；要求 Python 3.10 及以上，唯一声明的依赖是 `torch>=2.2.0`。README 给出的安装命令是 `uv pip install open-neon`，也可从 GitHub 安装；仓库提供 `example.py` 以及文本前向、反向、MTP 草稿和多模态四个示例脚本。GitHub 上没有正式 Release，PyPI 发布是版本 0.2.0 的主要分发方式；包元数据与仓库均未提供许可证。

仓库当前的开发状态仍处于早期：`pyproject.toml` 将项目分类为 “Development Status :: 3 - Alpha”。除作者 kyegomez 的 16 次提交外，仓库没有合并其他人的提交；唯一的开放 PR 来自 kvnloo。

## 已知问题与验证边界

仓库唯一的开放 Pull Request 是 `#1`（标题为 “fix: normalize MoE aux loss, train clustered MTP router, and guard MTP/multimodal boundaries”，2026 年 12 月 17 日创建，仍为 open 状态）。该 PR 声称修复当前 `open_neon/main.py` 中的六个正确性问题，包括：MoE 辅助损失按 top-k 放大、聚类词表头的 `cluster_proj` 在训练时没有被更新、MTP 对 `-100` 边界的掩码处理及全掩码导致的 NaN、MTP 交叉注意力的缓存长度、`draft_len <= 0` 的边界处理，以及多模态占位符与音频输入的校验问题。PR 描述称加入 13 项测试并在 CPU 环境的 PyTorch 2.16.0 上通过，同时注明未验证 CUDA 与完整 26B 规模实例化；截至查询日，这个 PR 尚未合并，因此主分支仍以仓库当前状态为准。

本次核对通过 GitHub API、仓库文件与 PyPI 元数据静态检查了项目结构、配置和 README；没有安装包、运行示例或复现任何训练和推理，也没有验证 CUDA、完整参数规模或多模态路径。README 引用的两篇 arXiv 论文经直接访问确认标题与日期：Gemma 4 Technical Report（arXiv:2607.02770，2026 年 7 月 2 日）与 Attention Residuals（arXiv:2603.15031，2026 年 3 月 16 日，Kimi Team）。Google AI Studio 的 Gemini 4 Neon 文档、DeepMind 模型卡与 Hugging Face 博客在当前网络环境下未能直接打开，相关信息以 README 的引用与公开搜索结果为线索，未逐条核验。

## 获取与参考

- 仓库：https://github.com/kyegomez/Open-Neon
- Pull Request #1：https://github.com/kyegomez/Open-Neon/pull/1
- PyPI：https://pypi.org/project/open-neon/
- Gemma 4 Technical Report：https://arxiv.org/abs/2607.02770
- Attention Residuals：https://arxiv.org/abs/2603.15031
- Gemini 4 Neon 官方模型卡：https://deepmind.google/models/model-cards/gemini-4-neon/
- Google AI Studio 文档（README 引用）：https://ai.google.dev/docs/models/gemini-4-neon

> 来源说明：本文依据 GitHub 仓库 `kyegomez/Open-Neon` 的 API 数据、README、`pyproject.toml`、`open_neon/main.py`、`open_neon/__init__.py`、`example.py`、PR #1 的正文与 PyPI `open-neon` 0.2.0 元数据撰写，资料截至 2026-12-24。涉及 PyPI 包版本 0.2.0 与主分支最新提交 `4631a27`（2026-12-17）；仓库无许可证；未发现 README 提及泄露资料或官方模型权重。本文未安装或运行该项目，未验证其正确性、训练效果、性能或与 Gemini 4 Neon 的相似度；PR #1 中的测试与错误修复声明属于 PR 作者的说明，PR 尚未合并。官方模型卡、Google AI Studio 文档与 Hugging Face 博客未能在当前网络直接抓取，仅以 README 引用和搜索结果作为出处。
