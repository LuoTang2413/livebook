---
title: "腾讯开源 Hy4.1 flash：220B 稀疏 MoE 模型"
summary: "腾讯混元于 2026 年 12 月 24 日开放 Hy4.1 flash 与 INT4 版本权重：总参数 220B，每 token 激活文本 11.3B，支持 1M 上下文和图像输入。官方称其在 OSWorld 2.1 上达到 74.9%，API 定价为每百万 token 输入 0.5 元、输出 2 元；模型采用 Tencent Hy License，并非标准 Apache 2.0。"
date: 2026-12-24T23:50:00+08:00
tags: ["AI", "开源", "腾讯混元"]
accent: "cobalt"
pinned: false
draft: false
---

> 参数量约为旗舰的四分之一，在具备更便宜的定价同时，在日常任务上达到旗舰开源模型水平。

——腾讯云 TokenHub 产品页对 Hy4.1 flash 的说明

腾讯混元于 2026 年 12 月 24 日发布并开放 Hy4.1 flash 与 INT4 量化版本的权重。项目仓库位于 GitHub，模型权重发布于 Hugging Face、ModelScope 与 AtomGit。官方将 Hy4.1 flash 定位为面向高频、规模化场景的 flash 模型；腾讯云官方账号与媒体报道称，API 已上线腾讯云 TokenHub、OpenRouter、OpenCode 和 Hermes Agent 等平台。

## 发布内容与模型规格

Hugging Face 模型卡显示，Hy4.1 flash 为图文输入、文本输出的多模态模型，总参数 220,257,630,765（BF16 safetensors 计 220,248,415,768），权重分为 132 个分片。官方给出的每 token 激活规模为文本 11.3B、视觉 0.43B，合计约 11.7B；OpenRouter 等平台通常概括为约 12B 激活参数。

模型支持 1,048,576 token（1M）的上下文长度，同时发布 BF16 与 INT4 两个版本。模型卡中的新闻栏写明，本次开放权重的是 Hy4.1 flash 与 Hy4.1 flash-INT4；腾讯云开发者社区文章称，BF16 和 INT4 权重均已上线；仓库 README 所列的 vLLM 与 SGLang 社区镜像及部署配方也已公布。

## 架构与训练

语言主干共 42 层，其中 1 层为稠密层、41 层为 MoE。模型采用 MLA 注意力与混合注意力：12 层使用稀疏注意力，30 层使用滑动窗口注意力；滑动窗口为 512 token，稀疏池每层最多选取 2,048 个 token。MoE 每层包含 512 个路由专家和 1 个共享专家，每 token 激活 16 个路由专家，专家潜在维度为 1,536。此外，模型还包含 Engram 模块、0.43B 参数的视觉编码器和 0.85B 参数的 DFly2.1 草稿模型。

官方表示，后训练阶段扩大了训练规模，并将 WorkBuddy Harness 纳入强化学习循环，以加强幻灯片、文档、表格等日常知识工作。官方 Base 评测表显示，Hy4.1 flash 在多项通用基准上低于 Hy4 Base，例如 MMLU 为 88.7 对 91.6、MMLU-Pro 为 71.1 对 73.9、SimpleQA 为 37.5 对 57.2。团队同时说明，中期训练使用了大量合成指令数据，少样本评测可能因格式不匹配而产生偏差。

## 能力口径与 token 效率

官方对 Hy4.1 flash 的能力表述集中在三类任务：日常办公、前端编程和电脑操作。模型卡称，其「许愿式」前端编程在 SVG、2D 动画、Code2Img 和视觉设计等任务上超过 Hy4，普通前端任务也大幅超过 Hy4 flash；在 WorkBuddy 中的 computer use 于 OSWorld 2.1 上达到 74.9%，比 Hy4 flash 高 6.8 个百分点。官方同时指出，跨应用协作和精细化的专业工作流仍有改进空间。腾讯云 TokenHub 的概括是「在日常任务上达到旗舰开源模型水平」，并非在所有任务上达到 Hy4 的性能。

关于「token 效率更高」，需要区分两处来源。模型卡的原文将「减少过度思考、提升 token 效率」与对旗舰 Hy4 的一次更新一并提及，并未将其作为 Hy4.1 flash 的独立指标；Hy4.1 flash 的 API 价格则与 Hy4 flash 相同。腾讯云官方账号在发布文章中还称，在公测期间的自愿反馈案例中，使用速度提升 25%、总 token 消耗减少 30% 以上。该组数字为项目方转述的用户反馈，报道未给出样本量、任务构成或对照方法，不能视为独立复现的基准测量。

## 价格、API 与接入渠道

腾讯云 TokenHub 的人民币价格为每百万 token 输入 0.5 元、输出 2 元、缓存命中 0.02 元，官方称与 Hy4 flash 保持一致。OpenRouter 的模型页显示上下文为 1,048,576 token、最大输出为 65,536 token，支持文本与图像输入、工具调用和推理，并可选择 high 或 none 两档推理强度。

OpenRouter 的端点数据把每百万 token 输入 0.07 美元、输出 0.281 美元列为 Tencent Cloud fp8 端点的标价，当前页面显示 50% 折扣，即输入 0.035 美元、输出 0.1405 美元、缓存读取 0.0015 美元；另有 DeepInfra fp4 端点，输入 0.056 美元、输出 0.2248 美元。不同端点的上下文、输出上限和计费方式可能不同，使用前应以平台当前页面为准。

接入渠道方面，腾讯云 TokenHub 提供官方 API；OpenRouter 已列出该模型及端点。OpenCode Zen 的模型列表中存在名为「Hy4.1 flash Free」的条目，canonical_id 为 `tencent/hy4-flash`，标价为零并支持推理与图像输入；其元数据标注的发布日期为 2026-11-16，与官方 12 月 24 日的发布时间不一致，实际映射和免费范围需以平台页面为准。腾讯云官方账号及媒体报道将 Hermes Agent 列为接入方式之一，OpenRouter 页面也把 Hermes Agent 列为使用该模型的应用；本次未在 Hermes Agent 官方文档中找到 Hy4.1 flash 的独立条目。

## 权重、许可与部署

权重文件包括 BF16 与 INT4 版本，采用 safetensors 格式。Hugging Face 模型卡说明，使用 Transformers 加载需安装 PR #50903 对应的开发版本；推理支持 `reasoning_effort` 的 `high`（默认）与 `no_think` 两种模式，推荐 temperature 0.9、top_p 1.0。生产部署方面，仓库 README 给出两种方案：

- vLLM：使用镜像 `vllm/vllm-openai:hy41-flash`，示例配置为 `tencent/Hy4.1-flash-INT4`、TP8、EP、DFly 投机解码 7 token 与 FLASHMLA_SPARSE。
- SGLang：使用镜像 `lmsysorg/sglang:hy4.1-flash`（支持 x86 与 Arm），示例配置为 INT4、DFly block size 8。

许可需要单独说明。GitHub API 对许可证的识别结果为 NOASSERTION；仓库 LICENSE 文件正文是 Tencent Hy License Version 1.0，该许可基于 Apache License 2.0 修改，并加入第 10 节附加商业条款，不是标准 Apache 2.0，也不代表 Apache 软件基金会的认可。第 10 节规定，提供模型即服务（MaaS）时，若过去连续 12 个月全球总营收超过 5,000 万美元，或产品月活跃用户超过 1 亿，须另行取得腾讯的书面许可；仅用于内部用途、且不向第三方提供模型、衍生作品或输出时除外。细则以 LICENSE 原文为准。

## 使用边界与核对说明

本文资料截至 2026 年 12 月 24 日。本次未下载权重、未运行推理、未复现任何评测，也未审计许可证的适用方式；模型卡、产品页与报道中的性能、价格、token 效率与平台接入信息均来自相应来源。腾讯混元官网 hy.tencent.ai 在本次网络环境下返回 HTTP 567，模型描述主要取自腾讯云 TokenHub 页面与 Hugging Face、GitHub；OpenRouter、OpenCode Zen 和 vLLM、SGLang 的型号与价格可能随平台更新而调整。

## 获取与参考

- Hugging Face 模型：https://huggingface.co/tencent/Hy4.1-flash
- Hugging Face INT4 版本：https://huggingface.co/tencent/Hy4.1-flash-INT4
- GitHub 仓库：https://github.com/Tencent-Hunyuan/Hy4.1-flash
- 许可证：https://github.com/Tencent-Hunyuan/Hy4.1-flash/blob/main/LICENSE
- vLLM 部署配方：https://recipes.vllm.ai/tencent/Hy41-flash
- SGLang 部署指南：https://docs.sglang.io/cookbook/autoregressive/Tencent/Hy4.1-flash
- 腾讯云 TokenHub 模型页：https://cloud.tencent.com/tokenhub/hy4-flash
- OpenRouter 模型页：https://openrouter.ai/tencent/hy4.1-flash
- 腾讯云官方账号发布文章：https://news.qq.com/rain/a/20261224A0E8MS00
- 腾讯云开发者社区接入说明：https://cloud.tencent.com/developer/article/2820324

> 来源说明：本文依据 Hugging Face 模型卡与文件列表、GitHub 仓库 `Tencent-Hunyuan/Hy4.1-flash` 的 README_CN、LICENSE、GitHub API 数据、腾讯云 TokenHub 产品页与模型页、OpenRouter 模型与端点数据、OpenCode Zen 模型列表、vLLM 与 SGLang 公开配方，以及腾讯云官方账号和《新京报》等公开报道撰写；资料截至 2026-12-24。涉及版本为 Hy4.1 flash（BF16 与 INT4），官方未在模型卡中标注独立版本号。本次未下载权重、未运行推理或基准测试，未独立核验 OSWorld 2.1 分数、token 效率、部署镜像可用性与接入渠道；项目方自述数据与第三方平台价格请以各来源最新页面为准。
