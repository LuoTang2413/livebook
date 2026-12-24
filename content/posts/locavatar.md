---
title: "LocAvatar：单卡实时数字人"
summary: "LocAvatar 是 locraftapp 在 2026 年 12 月公开的本地实时数字人项目，使用 Vidu S3、SenseNova-Realita、MOSS-TTS、SenseVoice 与 NanoVSR 等组件生成语音对话视频。官方基准在单卡 RTX 5090 上以 384×640 输入、2× 超分达到 768×1280 和 40.66 FPS；其全本地链路与许可条件需要分别理解。"
date: 2026-12-24T23:59:50+08:00
tags: ["AI", "数字人", "本地推理"]
accent: "moss"
pinned: false
draft: false
---

LocAvatar 是 GitHub 组织 locraftapp 在 2026 年 12 月公开的本地实时数字人项目，仓库位于 [github.com/locraftapp/locavatar](https://github.com/locraftapp/locavatar)。项目以 C++/CUDA 为核心，提供 Linux CUDA 运行时、命令行工具与 Web Demo，以及 v1.0.0 Windows（NVIDIA/AMD）和 macOS（Apple Silicon）桌面端；官网将其定位为「开源数字人引擎」。本文依据仓库 README、基准文档、Release、许可证与官网页面，核对官方给出的 40.66 FPS 测试条件、所谓「全本地链路」的实际范围，以及许可和使用限制；资料截至 2026 年 12 月 24 日。

## 项目与版本状态

GitHub API 在 2026 年 12 月 24 日显示，仓库创建于 2026 年 12 月 9 日，主要语言为 C++，默认分支为 `main`，共有 641 个星标、125 个复刻、0 个未关闭 issue 与 4 个关注者；最近一次推送为 2026 年 12 月 24 日。项目最新 Release 为 **v1.0.0**，发布于 2026 年 12 月 23 日，共附带 11 个资产。版本号的 API 许可证字段为 `NOASSERTION`，许可证问题另见下文。

v1.0.0 的定位是「零 Python」原生桌面应用，Windows NVIDIA、Windows AMD 与 macOS Apple Silicon 使用同一版本号。其 Release 说明列出四类本地视频能力：

- **Live Avatar**：在 Vidu S3 Avatar Mini 与 SenseNova-Realita V1.0（MiniMax-H3）之间切换，配合 NanoVSR 2×/4× 超分、MOSS-TTS-Nano-100M、SenseVoice ASR、Silero VAD 以及 OpenAI 兼容 LLM 集成；
- **Live Try-On**：WearAct-480p 实时视频换衣，内置演示预设；
- **Live Swap**：Loxi-Edit 的实时视频角色替换，内置演示预设；
- 启动时进行 GPU/驱动/显存检测，并在「Settings → Models」中提供可恢复的 SHA-256 校验模型下载，或链接已有本地权重目录。

桌面端之外，仓库中的 Linux CUDA 运行时包含 CLI、Web Demo 与多卡支持；WearAct 与 Loxi-Edit 也面向单卡 RTX 5090 有单独的性能数据。官网 LocAvatar 页面在 2026 年 12 月 24 日仍写有「Windows 与 macOS 桌面端开发中」的提示，与 GitHub 已于 12 月 23 日发布的 v1.0.0 桌面安装包不一致，阅读时应以 GitHub Release 的实际文件为准。

## 本地交互链路

项目官网给出的实时语音对话链路为：

> 浏览器麦克风 → Silero VAD → SenseVoice-Small-INT8 → 对话回复 → MOSS-TTS-Nano（48 kHz）→ 实时视频生成 → NanoVSR 超分

README 与官网将语音活动检测、语音识别、语音合成、视频生成与超分描述为可在本地运行，相关模型分别由 Silero、SenseVoice、MOSS-TTS、Vidu S3、SenseNova-Realita 与 NanoVSR 提供；桌面端可下载模型后在本地推理。需要区分的是「对话回复」环节：官方同时支持内置回复与 OpenAI 兼容 LLM，如果用户选择接入云端 LLM，请求文本仍需发送给该服务，此时不能说整条链路都在本机完成；只有在使用内置回复或本地部署的兼容模型时，对话环节才不依赖外部推理服务。

视频引擎也有两套口径。官网首页的完整本地语音对话示例采用 SenseNova-Realita H3 与 2× NanoVSR 的流式生成，README 的架构图则同时列出 Vidu S3（0.5 秒窗口）与 H3 两条路径；下文 40.66 FPS 的数据来自 README 中 **Vidu S3** 的性能基准。两者是不同引擎、不同配置，不能把 40.66 FPS 直接理解成任意链路、任意引擎或任意分辨率下的对话帧率。

## 40.66 FPS 的测试条件

README 的性能基准在 `docs/BENCHMARKS.md` 中给出了复现条件。按该文档，40.66 FPS 的数值来自以下配置：

- 单张 **RTX 5090 32 GB**，`sm_120`，Release 构建；
- 驱动 595.84，LibTorch 2.8.0+cu128，cuDNN 9.10.2；
- Vidu S3 Avatar Mini **INT4** 权重；
- 基础输入分辨率 **384×640**，经 2× NanoVSR 超分后输出 **768×1280**；
- 固定图像、音频与提示，seed 42；5 秒驱动音频，prompt 在第 3.0 秒切换；
- 共 120 帧、24 fps，预热阶段 2.95 秒后测得 40.66 FPS。

同一文档还给出对照数据：相同配置下，BF16 的投影缓存路径为 17.17 FPS；开启 `VIDU_FAST_CUDNN=1` 可达到 42.19 FPS，但该路径被文档标注为不可复现（SSIM 为 0.874–0.881，会发生漂移），因此默认关闭。按 24 fps 的实时基准计算，40.66 FPS 约为实时的 1.69 倍；另一个分辨率组合 480×800 → 960×1600 在 RTX 5090 上为 26.99 FPS。

因此，「单张 RTX 5090、40.66 FPS、768×1280」这一组数字与官方 Vidu S3 基准一致，但这是特定输入分辨率、特定模型精度和特定超分倍率下的稳态视频吞吐，不是端到端对话响应速度，也不是所有引擎共用的成绩。

官方文档中的 WebSocket 实时桥接测试还给出了另一组交互延时数据：在 RTX 4090 上，生成式回复的首反应约为 0.81 秒（先由预渲染应答承接），首段生成窗口需要等待约 3.1–3.9 秒，后续窗口约每 0.36–0.41 秒输出一次；若对话模型需要 5–8 秒才返回，瓶颈会转到语言模型而不是视频生成。首帧延迟、音频首包和模型排队时间不包含在 40.66 FPS 中，实时演示的实际体验会随硬件、分辨率、引擎和所选 LLM 变化。

## 平台、硬件与存储

仓库提供的平台路径并不相同：

- **Windows NVIDIA**：面向 RTX 30/40/50 系列（`sm_80`–`sm_120`），驱动 550+，RTX 50 系列需 570+；v1.0.0 提供 407.0 MB 安装器与 1,988.3 MB 的配套运行时包；
- **Windows AMD**：面向 RDNA 3/3.5（`gfx1100`–`gfx1151`），使用 ROCm/HIP 路径；
- **macOS Apple Silicon**：macOS 14+、`arm64`，官方建议 24 GB 以上统一内存，v1.0.0 DMG 为 87.2 MB；
- **Linux**：以 CUDA 源码运行时为主，包含 CLI、Web Demo 与多卡支持；v1.0.0 桌面安装包未提供 Linux 版本。

官方推荐 RTX 4090（24 GB，`sm_89`）或 RTX 5090（32 GB，`sm_120`），并支持 RTX 4070/4080（12–16 GB）与 RTX 3090（`sm_86`），启动时会给出对应的显存提示；WearAct-480p 与 Loxi-Edit 使用 FP8，需要 `sm_89` 及以上架构。磁盘需求随组件增加：Vidu S3 Avatar Mini INT4 与 MOSS-TTS 约 42.5 GB，可选 SenseVoice ASR + Silero VAD 约 242 MB，SenseNova-Realita H3 约 36 GB，WearAct-480p 约 6.2 GB，Loxi-Edit 约 2.8 GB；安装前应按实际启用的引擎预留空间，并准备从 Hugging Face 下载权重的时间。

v1.0.0 的 Windows 安装包为未签名直发包，官方 README 提醒可能触发 SmartScreen；macOS 安装包尚未经过 Apple 公证，首次运行需按 README 执行 `xattr -cr` 移除隔离属性。下载后应核对 Release 页面列出的 SHA-256。

## 许可与使用边界

项目的代码、模型权重与名称许可需要分开阅读：

- **Vidu S3 Community Model License**：根目录 [LICENSE](https://github.com/locraftapp/locavatar/blob/main/LICENSE) 的标题为 Vidu S3 社区模型许可协议，许可日为 2026 年 12 月 6 日。许可文本列出的适用地域为全球除欧盟、英国、美国、韩国以外的国家和地区；商业使用需遵守该文本，若许可人或其关联方来自嵌入、由 Vidu S3 或其衍生模型驱动的产品与服务的年总营收超过 100 万美元，则需事先取得书面授权。许可文本还要求商业界面携带「Vidu S3」标注、保留归属，并限制将输出用于训练其他 AI 模型。
- **MiniMax H3 社区模型许可**：仓库中位于 `licenses/MINIMAX-H3-LICENSE`，许可日期为 2026 年 8 月 2 日；同样将欧盟、英国、美国、韩国列为排除地域，商业年营收超过 2,000 万美元时需取得授权，商业界面需标注「MiniMax H3」。README 同时说明 SenseNova-Realita V1.0 与 Sol-H3-VAE 的上游代码遵循 Apache-2.0，但相关模型权重遵循 H3 社区许可。
- **LocAvatar 自身代码**：README 的「许可协议」一节列出了 Vidu S3、H3 两个模型社区许可，以及 WearAct-480p、Wan2.2-TI2V-5B、LightVAE 和若干第三方组件的 Apache-2.0、MIT、BSD 许可；但 GitHub API 返回的许可证字段为 `NOASSERTION`，在本次可见的文件中也未看到 LocAvatar 自身整合代码有独立标注的 MIT、Apache-2.0 等 OSI 许可。

因此，官网与 README 使用的「开源」一词更接近「源码可获取」的描述，不能直接等同于 OSI 认可的开源软件。若计划对外分发、商用或在受排除的地域使用，应先自行阅读完整许可文本并确认授权；本文不构成法律意见。

## 隐私与离线边界

Locraft 官网的隐私政策（更新于 2026 年 10 月 27 日）说明，Locraft 应用在本地运行生成过程，提示词、参考文件和输出保存在本地文件夹，生成结果不会发送给 Locraft；应用需要联网的场景主要是下载模型和模板、激活或释放许可证，以及开始试用。政策还称当前版本不发送分析数据或崩溃报告，客服支持由 Vercel、Supabase、Cloudflare、Resend 等服务商承担，Locraft Pro 通过支付转售商销售；网站本身使用不依赖 cookie 标识的 Vercel Web Analytics。

这些表述来自项目的官方隐私政策，本文没有审计客户端源码，也没有用抓包验证。对「100% 本地」需要保留两点限定：第一，首次安装与模型下载、许可激活通常需要联网，完全离线运行以模型已准备好、许可已激活为前提；第二，如果接入云端 LLM，或使用外部模型端点，对话内容会离开本机，此时「全本地」只覆盖语音、视频和超分部分。

此外，仓库采用社区模型许可，并把部分使用场景排除在特定地域之外；项目未在本次查看的页面中说明所有组件的完整授权与计价方式。使用者需分别核对代码、模型权重与桌面应用的许可；本页描述的「开源」不应被理解为所有组件都无附加条件。

## 获取与参考

- 仓库：https://github.com/locraftapp/locavatar
- 中文 README：https://github.com/locraftapp/locavatar/blob/main/README.zh-CN.md
- 基准文档：https://github.com/locraftapp/locavatar/blob/main/docs/BENCHMARKS.md
- 最新 Release（v1.0.0）：https://github.com/locraftapp/locavatar/releases/tag/v1.0.0
- Vidu S3 社区模型许可：https://github.com/locraftapp/locavatar/blob/main/LICENSE
- MiniMax H3 社区许可：https://github.com/locraftapp/locavatar/blob/main/licenses/MINIMAX-H3-LICENSE
- 官网：https://locraft.app/en/locavatar/
- 隐私政策：https://locraft.app/zh-cn/privacy/

> 来源说明：本文依据 locraftapp/locavatar 仓库在 2026 年 12 月 24 日可见的 README、docs/BENCHMARKS.md、v1.0.0 Release 说明、LICENSE、MINIMAX-H3-LICENSE、GitHub API 数据，以及 Locraft 官网 LocAvatar 页面和隐私政策撰写，资料截至 2026-12-24。涉及的 40.66 FPS 为官方 Vidu S3 基准，测试条件以基准文档为准；项目版本为 v1.0.0，但其余示例的来源日期不一。本次没有下载模型、安装桌面端、运行推理或独立复测帧率、延时与脱敏效果；功能、平台、许可条件与价格可能变化，请以项目最新发布和许可文本为准。