---
title: "高斯泼溅：网页里的三维场景"
summary: "三维高斯泼溅用一组带位置、形状、透明度与视角相关颜色的三维高斯基元表示场景。本文以 Niantic Labs 的公开 SPZ 示例文件说明基本概念，并在文章内嵌入一个按需加载、可旋转和缩放的三维插图。"
date: 2026-12-22T23:50:00+08:00
tags: ["图形学", "高斯泼溅", "Web"]
accent: "cobalt"
pinned: false
draft: false
---

> 本页的互动插图使用 Niantic Labs 的公开示例文件，约 18.1 MB；只有点击加载后才会下载，解码与渲染均在浏览器本地完成。

2023 年，Bernhard Kerbl、Georgios Kopanas、Thomas Leimkühler 与 George Drettakis 在论文《3D Gaussian Splatting for Real-Time Radiance Field Rendering》中提出三维高斯泼溅（3D Gaussian Splatting）方法。该论文发表于 ACM Transactions on Graphics 42(4)，摘要称其目标是在保持有竞争力的训练时间的同时，以 1080p 分辨率实现至少 30 fps 的新视角合成。与依赖神经网络逐次求值的辐射场方法相比，该方法把场景显式表示为一批可以投影和排序的三维高斯分布。

本文说明这一表示方式的基本概念，并以 Niantic Labs 公开的 SPZ 示例文件，在文章内嵌入一个需要 JavaScript 与 WebGL 2 的互动插图。

## 三维高斯泼溅

在新视角合成中，系统根据多张照片或视频重建场景，并生成未拍摄视角下的图像。NeRF 等辐射场方法通常用神经网络表示场景，训练与渲染成本较高；三维高斯泼溅则从相机标定得到的稀疏点出发，用一组三维高斯分布表示场景，并通过交错的优化与密度控制学习各高斯基元的属性，包括三维协方差的各向异性。

论文给出的渲染算法具有可见性感知能力，支持各向异性泼溅（anisotropic splatting），在加速训练的同时实现实时渲染。训练完成后，场景通常保存为 PLY、SPLAT、SPZ 或 SOG 等文件，由查看器读取并在屏幕上投影绘制。

## 文章内插图

下面的插图读取 Niantic Labs 的 `hornedlizard.spz` 示例文件。插图默认不加载任何场景资源；点击按钮后，浏览器才会请求渲染器脚本与约 18.1 MB 的示例文件，并在本机完成解码与绘制。

<splat-viewer src="/splat/hornedlizard.spz" bytes="18143098" scene="Horned Lizard 示例场景" caption="Niantic Labs 的 hornedlizard.spz，随 nianticlabs/spz 仓库以 MIT 许可发布。点击加载后在本机解码并渲染。" credit="Niantic Labs · nianticlabs/spz" credit-url="https://github.com/nianticlabs/spz/blob/main/samples/hornedlizard.spz">
<p>此互动插图需要 JavaScript 与 WebGL 2，并使用 Niantic Labs 以 MIT 许可发布的 hornedlizard.spz 示例文件。</p>
</splat-viewer>

<script type="module" src="/splat/loader.js"></script>

加载完成后，可拖动旋转、使用滚轮或双指缩放；也可用方向键旋转、加号与减号缩放、按住 Alt 或 Option 配合左右方向键平移，按 Home 键重置视角。插图右上角的按钮同样可以重置视角。

## 浏览器中的实现

插图由 Spark 2.4.0 与 Three.js 0.180.0 渲染，二者均以 MIT 许可发布。Spark 是面向 Three.js 的高斯泼溅渲染器，支持读取 `.spz` 等格式；Three.js 提供 WebGL 2 渲染与轨道控制。SPZ 是 Niantic Labs 为三维高斯泼溅设计的压缩格式，其仓库说明称，SPZ 文件通常比对应的 PLY 文件小约 10 倍，默认采用与 OpenGL 和 Three.js 一致的 RUB 坐标系。

查看器将 Spark、Three.js 与轨道控制打包为一个独立的渲染器脚本。该脚本与示例场景只在首次点击后加载；插图的样式和脚本封装在独立的 Shadow DOM 组件中，不参与站点其他页面的样式。当前查看器只提供旋转、缩放、平移与重置视角，不包含动画、测量、标注、编辑或 WebXR 功能。

## 使用范围与限制

- **运行环境**：需要支持 JavaScript 与 WebGL 2 的浏览器。WebGL 2 不可用或场景加载失败时，插图显示错误提示，正文仍可正常阅读。
- **首次加载**：点击交互按钮后下载约 18.1 MB 的 `hornedlizard.spz` 以及打包后的渲染器脚本；加载耗时取决于网络与设备。再次访问时是否命中浏览器缓存，由浏览器与服务端的缓存策略决定。
- **渲染性能**：帧率受 GPU、显存、屏幕尺寸与其他图形任务影响。当前版本未在真实移动设备、不同显卡或其他浏览器上完成性能测试，不提供帧率保证。
- **示例性质**：`hornedlizard.spz` 用于验证浏览器端解码与渲染流程，不代表具体扫描项目的精度、采集条件或应用结果。
- **无障碍**：插图提供加载、重试、重置按钮与键盘控制，画布带有供读屏软件读取的标签；三维场景本身没有等价的文本描述。

## 获取与参考

- 论文：https://arxiv.org/abs/2308.04079
- 论文项目页：https://repo-sam.inria.fr/fungraph/3d-gaussian-splatting/
- Spark 仓库：https://github.com/sparkjsdev/spark
- Three.js：https://threejs.org/
- Niantic Labs spz 仓库：https://github.com/nianticlabs/spz
- 示例文件：https://github.com/nianticlabs/spz/blob/main/samples/hornedlizard.spz
- 许可副本：`/splat/licenses/`

> 来源说明：本文依据论文 arXiv:2308.04079 的摘要、Spark 2.4.0 的 README 与变更记录、Three.js 0.180.0 文档以及 Niantic Labs 的 spz 仓库撰写，资料截至 2026-12-22。示例文件 hornedlizard.spz 取自 nianticlabs/spz 的 samples 目录；该仓库采用 MIT 许可，查看器使用 Spark 2.4.0 与 Three.js 0.180.0（均为 MIT 许可），许可文本已随站点静态资源保存。插图在本地构建环境中使用无头 Chrome 验证了按需加载与画布渲染，尚未在真实移动设备、其他浏览器或不同 GPU 上测试。
