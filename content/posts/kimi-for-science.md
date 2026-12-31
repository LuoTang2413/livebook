---
title: "Kimi for Science：科研中的开放模型"
summary: "Kimi For Science 于 2026 年 12 月 30 日发布文章《开放模型加速科学研究：科研工作者如何使用 Kimi？》，介绍开放权重模型在科研后训练中的用途，并上线包含 20 个科研 Skills、连接 10+ 个生物医学数据库的「Kimi 生命科学」套件。本文整理其功能、使用入口、案例与声明边界，资料截至 2026 年 12 月 31 日。"
date: 2026-12-31T19:30:00+08:00
tags: ["AI", "科研", "Kimi"]
accent: "moss"
pinned: false
draft: false
---

> 科学研究，始终建立在前人的工作之上。
>
> ——「Kimi For Science」微信公众号文章

2026 年 12 月 30 日，微信公众号“Kimi For Science”发布文章《开放模型加速科学研究：科研工作者如何使用 Kimi？》，介绍 Kimi 开放权重、科研后训练案例、开源训练与推理基础设施，并宣布「Kimi 生命科学」套件在 Kimi Work 与 Kimi.com 上线。文章作者署名为 Kimi For Science，正文包含 21 条参考文献和多个来自合作方的图表。

## 「Kimi 生命科学」套件

文章称，该套件一次安装即可启用 20 个专业科研 Skills、连接 10 多个生物医学数据库，支持靶点评估、组学分析、蛋白质设计、科研绘图与论文撰写。文中点名的数据库包括 PubMed、Open Targets、ClinicalTrials.gov、ChEMBL、RCSB PDB、AlphaFold DB 与 UniProt；具体功能分为四类：

- **生信分析与计算**：支持 Bulk RNA-seq、单细胞及空间转录组分析，可连接研究者自有服务器与 Slurm 集群；
- **靶点评估与结构解析**：综合靶点支持证据与反证，开展分子界面分析，并联动本机 ChimeraX 做三维结构可视化；
- **蛋白质设计与验证**：接入 BoltzGen、Chai-1、Boltz-2、ESM 等模型，支持蛋白质从头设计与跨模型结构验证；
- **科研绘图与学术写作**：按 Nature 等期刊规范绘制多面板组图、撰写论文初稿，并提供可复现的绘图代码。

文章把套件定位为“早期版本”，称后续将接入更多专业数据库、开放更多科研插件。其使用入口是 Kimi Work、Kimi.com 与 Kimi API 开放平台的 Kimi Hosted Agents：在 Kimi Work 或 Kimi.com 的侧边栏进入“插件—行业解决方案”，安装「Kimi 生命科学」后，在指令框输入 `/` 选择插件并描述研究任务。Kimi Work 的下载地址为 `kimi.com/products/kimi-work`。

## 开放权重与两个后训练案例

文章从药物研发周期长、失败率高和 Eroom's Law 谈起，认为开放权重可以让科研团队在自有集群中进行后训练、控制数据与推理成本，并通过开源训练和推理框架保留工具调用与执行轨迹。文中给出两个后训练案例：

- **生命科学：湿实验问题诊断**。Benchling 联合 Applied Compute 与 NVIDIA，基于 2,000 个真实湿实验任务对 Kimi K3 开展两周后训练；在覆盖 9 个生物学实验领域的 BenchBench-Protocol 上，文章称得分从 46.9% 提升到 71.8%，比同期 Claude Opus 5.5 高 11.3 个百分点。
- **材料科学：X 射线衍射分析**。Periodic Labs 基于 Kimi K2.6，用学术文献与自有实验数据训练了材料科学模型 Neon；在包含 134 个真实样本的 FrontierXRD 基准上，文章称分析成功率从 2.7% 提升到 55.3%，约为原来的 20 倍，并称 Neon 已部署在自动化实验室中，参与超导与磁性材料研发。

这些数值和案例由文章及其引用的合作方资料给出，Kimi 文章没有在正文中展开评测集构成、对照条件与统计不确定性；本次也未独立复现。

## 开源基础设施

除模型权重外，文章还介绍了 Kimi 在训练与推理上的开源工程：

- **MoonEP**：通过动态冗余专家与权重预取均衡 GPU 负载，用于大规模 MoE 训练；
- **Checkpoint Engine**：支持在千卡规模下约 20 秒完成万亿参数模型的权重热更新；
- **AgentENV**：与清华大学 MADSys 实验室联合开源，基于 microVM 做安全隔离，支持增量快照与并行分叉；文章称单节点可并发运行 400 个沙箱，平均内存超售比约 10 倍，快照创建与环境恢复可在百毫秒级完成；
- **Mooncake**：通过预填充与解码分离（PD 分离）以及跨节点 KV Cache 共享提升推理吞吐，文章称生产环境每日处理超过 1,000 亿个 Token，并已集成至 verl、TorchTitan、SGLang、vLLM 等开源框架。

## 局限性、使用方式与边界

文章明确承认，Kimi 在一些高难度科研任务上仍与前沿模型有差距，最先进的模型也可能忽略科研任务的重要细节并得出错误结论；“Kimi 生命科学”套件的体验仍需打磨。文章还称 Kimi 曾完成一张包含 12 万个细胞的单细胞图谱组图，但同时强调，这张图背后是科研人员经年累月的实验设计、样本采集、数据积累与分析，意在说明模型并不能替代科学家的判断。

除 Kimi Work 与 Kimi.com 的插件入口外，研究团队还可以通过文中链接的“Kimi for Science 计划”申请 API 支持，或下载已开放权重的 Kimi 模型部署在自有环境。文章末尾邀请研究者前往 Kimi Forum 的 Research 专版反馈需求。

需要区分的是，这是一篇由 Kimi 团队发布的厂商文章，不是独立的第三方评测或同行评议论文。模型和基准数据、客户案例、工程能力均来自其自述及引用的合作方资料；文中也没有详细说明插件所访问数据的授权范围、外部数据库的使用条款，或长期使用时的定价。本次未安装 Kimi Work、未登录 Kimi、未调用套件或验证任何基准结果。

## 获取与参考

- 微信原文：[开放模型加速科学研究：科研工作者如何使用 Kimi？](https://mp.weixin.qq.com/s/M2SNJ20hgfKIr2fEH6VJLA)
- Kimi Work 下载：<https://kimi.com/products/kimi-work>
- Kimi for Science 计划：<https://mp.weixin.qq.com/s?__biz=MzcwMjM3ODEzOA==&mid=2247488000&idx=1&sn=c626cafef68322872fcdd5eb0b71cbba&scene=21#wechat_redirect>
- Kimi Forum Research 专版：<https://forum.moonshot.ai/c/research>

> **来源说明**：本文依据微信公众号“Kimi For Science”在 2026 年 12 月 30 日 10:06 发布的文章页面整理；原文标题为《开放模型加速科学研究：科研工作者如何使用 Kimi？》，正文包含 21 条参考文献。本文所引用的功能、数据集、基准分数、工程指标与客户案例均来自文章自述，未进行独立验证；本次未注册、安装或运行 Kimi 产品。微信公众号文章内容可能被修改或删除，具体以原文及 Kimi 官方说明为准。
