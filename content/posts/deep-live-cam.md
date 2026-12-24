---
title: "Deep-Live-Cam：实时换脸工具"
summary: "Deep-Live-Cam 是采用 AGPL-3.0 许可证的 Python 实时换脸项目，支持摄像头、图片与视频处理、多人面部映射，以及 CPU 和多种 GPU 后端。截至 2026 年 12 月 24 日，仓库获得 101,674 个星标；GitHub 源码版标注为 2.2 GitHub Edition，官网另售 2.9 Ultimate 预构建版本。"
date: 2026-12-24T23:59:30+08:00
tags: ["AI", "换脸", "开源"]
accent: "ink"
pinned: false
draft: false
---

> Real-time face swap and video deepfake with a single click and only a single image. ——Deep-Live-Cam README

Deep-Live-Cam 是一个用 Python 编写的实时换脸与视频深度伪造（deepfake）工具。用户提供一张源人脸图片，即可把该人脸映射到摄像头画面、图片或视频中的目标人物。截至 2026 年 12 月 24 日，GitHub 仓库已获得 101,674 个星标、14,830 个复刻和 54 个未关闭 issue，采用 GNU AGPL-3.0 许可证。

项目创建的初衷是面向 AI 生成媒体、虚拟角色和创意视频制作；其 README 同时包含了关于真人肖像授权与合成内容标注的明确提醒。本文将区分 GitHub 源码版与官网 Ultimate 版本的发布口径，并记录其功能、安装条件、许可证层次和使用边界。

## 项目与版本状态

`hacksider/Deep-Live-Cam` 仓库创建于 2023 年 9 月 24 日，主要语言为 Python，默认分支为 `main`；最近一次推送为 2026 年 12 月 20 日，最新提交为 2026 年 12 月 14 日的 `b8ecb07`。GitHub API 在 2026 年 12 月 24 日返回的星标数为 101,674，已超过 10 万；该数字仍会变化。

需要注意仓库内存在两套版本口径：

- README 顶部当前写着 **Deep-Live-Cam 2.2**；`modules/metadata.py` 在同日提交 `813910c` 中被改为 `version = '2.2'`、`edition = 'GitHub Edition'`。按仓库文件和提交记录，GitHub 上的源码版标注为 2.2 GitHub Edition。
- GitHub Releases 中最新标签为 **2.9**，名称为 “DeepLiveCam 2.9 Ultimate”，发布于 2026 年 12 月 14 日，页面未附可下载资产；较早的 2.8 和 2.7.5-Ultimate 同样为 Ultimate 发布说明，并指向 `deeplivecam.net`。README 也推广了 “Pre-built Deep-Live-Cam 2.9 Ultimate” 预构建版本。

因此，“GitHub 源码版为 2.2”和“最新 Ultimate 为 2.9”同时成立，但两者不是同一个发布物。官方站点把 Lite、GitHub（Source）Edition 与 Ultimate Edition 并列：源码版需要用户自行准备 Python、依赖和运行环境，Ultimate 是一次性安装器式的预构建版本，并通过官网订阅提供。本文的安装与源码功能描述以 GitHub 仓库为准，涉及 Ultimate 的条目会另行标注。

## 功能与使用方式

GitHub README 提供两种主要使用方式：

- **图片或视频模式**：运行 `python run.py`，选择源人脸图片和目标图片或视频，点击 Start；输出保存在以目标视频命名的目录中。
- **摄像头实时模式**：选择源人脸图片，点击 Live，等待 10 至 30 秒出现预览，再使用 OBS 等屏幕捕捉工具进行直播或录制；更换源图片即可切换人脸。

源码版 README 展示的功能和参数包括：

- 单张源图驱动摄像头、图片和视频换脸；
- **Forehead adjustment**（额头/发际线混合）滑块，可保留更多目标人物的发际线与额头，0% 为不启用，100% 为从眉毛处淡入；该设置会同时用于图片和视频导出；
- **Mouth Mask**（嘴部遮罩），保留目标人物原有嘴部动作；
- **Face Mapping / 多人面部映射**：不同人脸可同时映射到多个对象；对应命令行参数包括 `--many-faces` 与 `--map-faces`；
- 可选的 face enhancer（人脸增强）处理器；
- 视频输出相关选项：保持原帧率、保留音频、选择视频编码器与质量、限制内存占用和线程数；
- 命令行模式：提供 `-s/--source` 参数时会以 CLI 模式运行；README 将“Command Line Arguments”一节标注为未维护（Unmaintained）。

Release 2.9 Ultimate 的更新说明还列出 AlphaFace 256、InStyleSwapper 256、多种分割模型、异步换脸、人脸检测置信度滑块、面向 RTX 50 系的 DLSS 帧生成预览、原生 Windows 11 虚拟摄像头与 TensorRT 加速等。这些内容属于 Ultimate 发布说明，GitHub 源码版 2.2 的 README 并未逐项列出，不能直接推定源码版具备同样功能。

README 还声称，程序内置检查会阻止处理裸体、血腥画面以及战争画面等敏感材料。该项目描述属于项目方自述，本文没有测试其覆盖范围或绕过可能。

## 安装与运行环境

GitHub 的手动安装说明面向具备一定命令行经验的用户，README 也直接提示该方式“不适合初学者”。主要步骤如下：

1. 准备 Python 3.11 至 3.14（推荐 3.14）、pip、git 和 ffmpeg；Windows 还需要 Visual Studio 2022 运行库。
2. 克隆仓库并创建虚拟环境，安装 `requirements.txt` 中的依赖。
3. 从项目给出的 Hugging Face 仓库下载 `gfpgan-1024.onnx` 和 `inswapper_128_fp16.onnx`，放入 `models/` 目录。README 亦说明，首次运行在缺少模型时可能下载约 300 MB 的模型文件。
4. 没有 GPU 时可直接运行 `python run.py`；有 GPU 时按硬件安装对应运行时并通过 `--execution-provider` 选择后端。

README 列出的 GPU 后端包括：

- **NVIDIA CUDA**：Ampere 及更新架构（包括 RTX 30、40、50 系）使用 CUDA 13.2 依赖；较旧的 Turing 显卡按 README 使用 CUDA 12.8 包；
- **Apple CoreML**：Apple Silicon（M1 至 M5），要求 Python 3.14 与 macOS 上对应的 tkinter；
- **DirectML**：Windows 下的通用 GPU 路径；
- **OpenVINO**：Intel 平台；
- **CPU**：作为无 GPU 时的回退方案。

这些路径依赖具体操作系统、显卡和驱动版本；README 中的 CUDA、PyTorch、ONNX Runtime 等版本要求可能随项目更新而变化。2.9 Ultimate 的安装器与虚拟摄像头等功能属于官网预构建版本，不在上述手动安装流程内。

## 许可证与第三方模型

仓库根目录的 `LICENSE` 是 GNU Affero General Public License v3.0（AGPL-3.0），属于强著佐权许可。一般来说，分发修改版本时需要同样以 AGPL-3.0 提供源码；如果修改后的程序通过网络向用户提供功能，AGPL-3.0 第 13 条还要求向这些用户提供对应源码。具体权利义务应以完整许可证文本为准，本文不构成法律意见。

另有两层许可需要区分：

- **源码与预构建产品**：GitHub 仓库的代码以 AGPL-3.0 发布；官网另售的 Ultimate/Lite 预构建版本受官网订阅条款约束。官网当前列出的 NVIDIA 计划示例为每月 22 美元或每三个月 40 美元，其他硬件平台另有计划，价格与权益以官网为准。
- **第三方模型**：README 的 Credits 明确引用 InsightFace 项目，并提醒 InsightFace 模型“仅可用于非商业研究目的”，同时链接到上游许可证；项目还使用 GFPGAN、ffmpeg 等第三方组件。这些模型和组件的许可与 AGPL-3.0 源代码许可相互独立，使用者需要分别核对。仅凭仓库代码的 AGPL-3.0 声明，不能推定所有模型权重都可用于商业用途。

## 滥用风险与使用边界

换脸工具的能力与风险来自同一套技术：它可以把一个人的面部动作映射到另一个人身上，并可用于直播。除影视特效、虚拟角色和创意视频之外，相同能力也可能被用于身份冒充、欺诈、制造虚假新闻、侵犯肖像权或制造未经同意的私密影像。

README 对此给出的约束是：使用真人面部时，应取得本人同意；在网络上分享输出内容时，应明确标注其为深度伪造（deepfake）；不得将程序用于违法或有害用途。项目声明会在法律要求时增加水印或停止项目，并提醒用户对使用行为负责。

这些声明属于项目方的使用说明和免责声明，不能替代使用者所在地法律和平台规则。合成内容的标注义务、肖像权、个人信息保护和反欺诈要求因司法辖区而异；在公开传播前，应自行评估相关法律与平台政策，并保留授权记录。

从技术角度看，README 的实时预览需要 10 至 30 秒启动，实际效果受源图与目标在光照、角度、遮挡、分辨率、姿态和硬件性能上的差异影响。项目没有在 README 中给出统一的客观质量评测；本文也未安装或运行该工具，因此不对换脸质量、实时帧率或内置内容检查的有效性作独立确认。

## 获取与参考

- GitHub 仓库：https://github.com/hacksider/Deep-Live-Cam
- README：https://github.com/hacksider/Deep-Live-Cam/blob/main/README.md
- 许可证（AGPL-3.0）：https://github.com/hacksider/Deep-Live-Cam/blob/main/LICENSE
- 最新 GitHub Release（2.9 Ultimate）：https://github.com/hacksider/Deep-Live-Cam/releases/tag/2.9
- 模型文件仓库：https://huggingface.co/hacksider/deep-live-cam
- 官方站点：https://deeplivecam.net/
- 官方 Lite/Ultimate 对比：https://deeplivecam.net/index.php/quickstart

来源说明：本文依据 `hacksider/Deep-Live-Cam` 仓库在 2026-12-24 可访问的 README、LICENSE、模块元数据、提交与 Release 页面、GitHub API 数据，以及 Hugging Face 模型仓库信息和 deeplivecam.net 公开页面撰写，资料截至 2026-12-24。GitHub 源码版以 2.2 GitHub Edition 为参照，官网 Ultimate 版本以 2.9 发布说明为参照；星标、复刻和 issue 数量为当日快照。本文未下载或运行该软件，未验证换脸效果、实时性能、模型许可适用范围或内容过滤功能；许可与价格可能变化，具体以项目方和官网最新说明为准。
