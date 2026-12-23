---
title: "Upscayl：开源 AI 图像放大工具"
summary: "Upscayl 是一款采用 AGPL-3.0 许可证的桌面图像放大工具，基于 Real-ESRGAN 与 Vulkan 在本机处理图片。其最新正式版本为 2024 年 12 月发布的 v2.15.0；官方明确说明它面向低分辨率与像素化图像，不能对失焦照片进行去模糊处理。"
date: 2026-12-23T23:55:00+08:00
tags: ["AI", "图像处理", "开源"]
accent: "cobalt"
pinned: false
draft: false
---

> AI 放大模型根据已有像素推测细节，而不是把原本没有的信息还原出来。

Upscayl 是一个面向低分辨率图像的开源图像放大工具。项目仓库位于 github.com/upscayl/upscayl，官网为 upscayl.org。截至 2026 年 12 月 23 日，GitHub API 显示仓库获得 54,780 stars、2,927 forks，共有 67 个未关闭 issue；最新正式 Release 为 2024 年 12 月 25 日发布的 v2.15.0。

## 项目定位与工作方式

据项目 README 的 FAQ，Upscayl 使用 Real-ESRGAN 与 Vulkan 架构，通过 AI 模型「推测细节可能是什么」来增强图像；其 upscayl-ncnn 后端同样以 AGPLv3 开源。这里的「补充细节」属于模型推断，并非对原始画面中已有信息的恢复。

README 特别说明，Upscayl 可以增强低分辨率或像素化的图像，但不能对失焦或整体模糊的照片进行去模糊或焦点调整。常见的「改善模糊」说法需要区分具体类型：像素化、低分辨率图像通常属于其目标场景；失焦照片则不在官方宣称的适用范围内。

桌面应用使用多个本地模型处理图像。仓库的 models 目录包含 upscayl-standard-4x、upscayl-lite-4x、high-fidelity-4x、remacri-4x、ultrasharp-4x、ultramix-balanced-4x、digital-art-4x 以及 realesr-animevideov3 等模型文件；README 的致谢列出了 High Fidelity、Remacri、Ultrasharp 与 Ultramix Balanced 的来源。官网下载页称其支持多个模型、批处理与自定义模型，并可在本机处理、无需联网；官网首页称其最高可放大 16 倍。

## 功能与版本

v2.15.0（2024 年 12 月 25 日）的 Release 说明列出的变更包括：新界面、多语言支持（含中文）、High Fidelity 模型、Lens Viewer、剪贴板粘贴放大、引导对话框、侧栏统计、TTA 模式、系统信息与日志、JFIF 格式支持，以及可关闭自动更新检查的选项。该版本说明同时提到可选的 GPU 型号与日活等统计上报，作者称不收集个人数据。

桌面版可免费下载，GitHub Release 提供 macOS（DMG、ZIP）、Windows（EXE、ZIP）与 Linux（AppImage、DEB、RPM、ZIP）安装包；官网还链接了 Mac App Store 版本，并在 FAQ 中单独讨论该版本为何不是免费的。官网另设有 Upscayl Cloud 云服务，Pricing 页面将 Pro 计划标注为 24.99 美元、300 credits/月，Business 计划为定制报价，另有 10 credits 的免费试用；该页面提供月付与年付切换。本文讨论的主体是 GitHub 发布的桌面版，Cloud 与 Mac App Store 版本属于独立产品与分发渠道。

## 平台与硬件要求

README 列出的系统要求为：macOS 12 及以上、Windows 10 及以上；Linux 提供 AppImage、DEB、RPM、ZIP，以及 Flatpak、Snap、AUR 等分发方式。硬件方面，Upscayl 需要支持 Vulkan 的 GPU；README 表示大多数集成显卡或 CPU 无法使用，但可在 Windows 与 Linux 上尝试 issue #390 提供的绕过方案，macOS 与 Haiku 暂无对应的已知方案。

v2.15.0 的安装包体积以 Release asset 字节数计，macOS DMG 约 385 MB、Windows EXE 约 261 MB、Linux AppImage 约 313 MB。README 提供了 macOS 首次打开与 Windows SmartScreen 提示的处理步骤；这些提示与应用的签名、分发方式有关，具体以系统提示和官方安装说明为准。

## 许可证、费用与隐私

Upscayl 桌面仓库的许可证为 AGPL-3.0，后端 upscayl-ncnn 亦采用 AGPLv3。使用、修改与分发需遵守该许可证；将修改版作为网络服务提供时，还需满足 AGPL 对网络交互用户的源代码提供要求。GitHub 免费下载的桌面版无需付费；官网同时销售 Upscayl Cloud 服务，并在 FAQ 中区分免费桌面版、Mac App Store 版本与云端产品。

隐私方面，官网下载页称桌面版在本机完成处理、无需联网；GitHub Release 说明提到 v2.15.0 支持可选统计上报，并可关闭自动更新检查。官网公开的隐私政策以 Upscayl Cloud 为对象，说明其收集账号、用量、支付及上传图像等数据，并称上传图像不用于训练模型；本次访问未在官网上找到独立于 Cloud 的桌面版隐私政策。因此，不宜把 Cloud 的用户数据条款与桌面版本地处理方式混同。

## 维护状态与限制

GitHub API 显示，Upscayl 仓库创建于 2022 年 7 月 30 日，最新正式 Release 为 2024 年 12 月 25 日的 v2.15.0；默认分支最近一次提交时间为 2026 年 3 月 27 日（README 链接修正），仓库元数据中另有 2026 年 12 月 23 日的推送时间。官网仍在推广 Cloud 服务，Cloud 的隐私政策更新于 2025 年 8 月 31 日，服务条款更新于 2026 年 10 月 28 日。桌面版开源仓库的代码更新、正式版本发布与官网 Cloud 业务状态应分别判断。

已知限制包括：需要 Vulkan 兼容 GPU；不能去除失焦模糊；不能保证所有老照片的修复效果；输出细节由模型推断产生，可能与原场景不一致；Windows 与 macOS 安装包体积约为 250–385 MB；自动更新检查与可选统计上报可在设置中调整。README 的 FAQ 还涉及批处理、商业使用及自定义模型等问题，具体内容以官网与文档为准。

## 获取与参考

- GitHub 仓库：https://github.com/upscayl/upscayl
- 官网：https://upscayl.org/
- 下载页：https://upscayl.org/download
- 文档：https://docs.upscayl.org/
- 命令行后端：https://github.com/upscayl/upscayl-ncnn
- 自定义模型：https://github.com/upscayl/custom-models
- Release v2.15.0：https://github.com/upscayl/upscayl/releases/tag/v2.15.0

> 来源说明：本文依据 Upscayl 的 GitHub README、LICENSE、Release 与 GitHub API 数据，以及官网首页、下载页、Pricing 页面与隐私政策、服务条款撰写，资料截至 2026 年 12 月 23 日；涉及的正式版本为 v2.15.0，云服务政策与价格以官网标注为准。本文未下载或安装 Upscayl 桌面客户端，未对放大效果进行实测；功能、平台支持、价格与维护状态可能变化，请以官方最新信息为准。
