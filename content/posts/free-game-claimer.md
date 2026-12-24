---
title: "Free Game Claimer：自动领取限免游戏"
summary: "一个 GPL-3.0 开源的浏览器扩展，可在 Epic Games Store、Steam、GOG、IndieGala 与 Prime Gaming 上按计划领取限免游戏，并列出当前和即将限免的条目。它通过浏览器中已登录的商店会话操作，没有服务器；领取时浏览器需保持运行。"
date: 2026-12-24T14:15:00+08:00
tags: ["开源", "浏览器扩展", "游戏"]
accent: "cobalt"
pinned: false
draft: false
---

> 扩展使用浏览器中已登录的商店账号，并按 README 所述点击与手动领取相同的按钮；它本身不保存密码，也没有服务器。

Free Game Claimer 是 GitHub 用户 spin311 维护的开源浏览器扩展（仓库 `spin311/epic-free-games-claim`），用来自动领取 Epic Games Store、Steam、GOG、IndieGala 与 Prime Gaming 的限免游戏。项目采用 GPL-3.0 许可证，使用 TypeScript、React 与 WXT 构建，同一套代码生成 Chrome 的 Manifest V3 构建和 Firefox 的 Manifest V2 构建。截至 2026 年 12 月 24 日，仓库有 2,404 个 stars、127 个 forks 和 78 个开放 issue。

## 五个平台分别做什么

README 列出的能力如下：

- Epic Games Store：领取每周免费游戏、100% 折扣促销，以及 Android 与 iOS 的免费移动游戏；其中 iOS 免费游戏限欧盟地区。
- Steam：领取可永久保留的免费游戏，可设置最低评价分数；v4.3.3 起，价格大于零的搜索结果不会被列出或领取。
- GOG：领取 giveaways。
- IndieGala：领取 freebies，并处理每日 Wheel of Fortune；转盘获得的 Steam key 会自动激活。
- Prime Gaming：领取 offer，并把代码兑换到 Amazon Games、Epic Games、GOG、Microsoft Store 或 Legacy Games；此功能需要 Amazon Prime 订阅。

扩展还会列出当前和即将限免的游戏，可按商店筛选；支持只列出、不自动领取的模式，由用户从卡片手动选择。无法自动兑换的代码会保留在弹窗中，便于复制。每个商店的登录状态与错误原因也会显示在界面里。

## 使用方式

在 Chrome Web Store 或 Firefox Add-ons 安装后，先在同一浏览器中登录要使用的商店账号，再在弹窗中选择商店与检查周期。可选的检查时机包括浏览器启动时、每 1 小时、每 6 小时、每 12 小时，或每天指定时刻；也可点击 “Claim now” 立即检查。Steam 与 Epic Games 默认开启；开启 GOG、IndieGala 与 Prime Gaming 时，扩展会单独请求对应站点的访问权限。首次领取会在安装 30 分钟后运行。

领取依赖浏览器正在运行，而不是独立后台服务。README 说明，Epic 会阻止无头浏览器，因此即使把浏览器放在一台常开的机器上，也需要以普通窗口运行；Firefox for Android 上浏览器停止后台活动，重新打开 Firefox 时才会检查。Firefox for Android 从 4.2.0 起支持；没有 Chrome for Android 或 iPhone 版本。如果希望在无浏览器界面的服务器上定时运行，README 建议使用命令行项目 `vogler/free-games-claimer`。

除了应用商店，GitHub Release 也提供手动安装包。v4.3.3 的资产包括 Chrome 与 Brave 使用的 Manifest V3 压缩包、Edge 的 Manifest V3 压缩包、Firefox 的 Manifest V2 压缩包，以及源码包，并附有在 `chrome://extensions` 与 `about:debugging` 中加载的步骤。

## 权限、数据处理与隐私

README 对权限与数据边界的说明可以概括为以下几点：

- 扩展只使用浏览器中已有的商店登录会话，不接触密码；按 README 的说法，它不能读取其他网站，也不读取浏览历史。
- 基础权限包括访问 Steam 与 Epic Games、操作标签页、脚本注入、定时器与本地存储；GOG、IndieGala、Prime Gaming 等站点的权限只在用户开启对应商店时请求。另有请求头权限，用于访问 Amazon Luna。
- 设置、登录状态与已领取游戏保存在浏览器本地；项目没有服务器，也没有分析或跟踪组件。
- 如果用户在设置中填写 Legacy Games 邮箱，该邮箱仅发送给 Legacy Games。
- 卸载时会在浏览器中打开 `svitspindler.com` 上的反馈页，地址中带有扩展版本与浏览器（Chrome 还会带有浏览器语言与安装日期）；通过弹窗提交问题报告时，诊断信息会填入 GitHub issue 表单，README 说明提交前不会上传。Firefox 的实现改为把诊断信息复制给用户粘贴。

以上是项目 README 的说明，本文没有安装扩展，也没有在浏览器中逐项验证这些权限行为。

## 版本与近期状态

GitHub 上最新 Release 为 v4.3.3，Release 页面记录发布时间为 2026 年 12 月 20 日，说明正文写的是 “released 18 Dec 2026”。该版本合并了 4.3.1、4.3.2、4.3.3 的修复，其中最重要的是处理了一个严重的 Epic 回归：从这个 Release 页面安装的 4.3.0 会在结账环节中止所有 Epic 免费领取，更新到 v4.3.3 后才会恢复。其余修复包括：Epic 结账改用其自身的 “Add to library” 按钮识别免费订单、在 16 种 Epic 商店语言中识别该按钮和区域页、Firefox 与 Edge 的后台标签页获得更长的结账绘制等待时间、Steam 只向免费授权地址发送 “Add to Account”、代理 407 显示为连接问题，以及问题报告不再携带页面与结账地址。

v4.3.3 发布时说明支持 17 种语言，并新增阿拉伯语（含从右到左布局）与土耳其语。此后主分支又合并了捷克语、日语与泰语翻译提交；2026 年 12 月 24 日查看的 README 已写为 20 种语言。同日 Firefox Add-ons API 显示当前版本为 4.3.3、日均用户 7,962、周下载 7,517、220 条评分平均 4.94 分（满分 5 分）。Chrome Web Store 页面在当前网络环境下请求超时，本文没有独立核实其商店版本与用户数据。

仓库当前仍有 78 个开放 issue，页面中可见多条关于 Steam、Epic Games、GOG 商店页面变化、无法访问商店、登录自动失效或领取未完成的报告。这说明自动领取依赖各商店的前端页面与登录流程，商店改版会影响扩展；项目也在持续发布修复。

## 使用前需要接受的限制

- 领取只在浏览器运行时发生；浏览器关闭、设备休眠或 Firefox for Android 后台停止时不会执行计划。
- 它自动操作商店页面，因而会受到商店改版、网络、登录状态与地区限制的影响；仓库开放 issue 的数量与类别显示，这类报告并不少见。
- Prime Gaming 需要 Amazon Prime；Epic 的免费移动游戏按 README 的说明在 iOS 上仅限欧盟。
- 领取与兑换仍受各平台的服务条款与库存变化约束；本次查看的 README 未对各平台服务条款的合规性作出说明，使用前应自行确认。
- README 还给出安全提醒：如果有人在 issue 评论中要求运行命令或下载修复文件，不要照做；Free Game Claimer 从不需要在 PowerShell、终端或运行对话框中执行任何操作，此类评论属于诈骗。

## 获取与参考

- 仓库：https://github.com/spin311/epic-free-games-claim
- 最新 Release：https://github.com/spin311/epic-free-games-claim/releases/tag/v4.3.3
- Chrome Web Store：https://chromewebstore.google.com/detail/free-game-claimer-for-ste/mndghaafpgiinfecbbbcppppiblmjepk
- Firefox Add-ons：https://addons.mozilla.org/firefox/addon/free-game-claime-steam-epic/
- Firefox Add-ons API 数据：https://addons.mozilla.org/api/v5/addons/addon/free-game-claime-steam-epic/
- 命令行替代项目：https://github.com/vogler/free-games-claimer

> 来源说明：本文依据 GitHub 仓库 `spin311/epic-free-games-claim` 的 API 数据、README、最新 Release v4.3.3 与开放 issue 列表（前 30 条），以及 Firefox Add-ons API 数据撰写，资料截至 2026-12-24；涉及版本为 v4.3.3，仓库主分支同期已有 2026-12-21 至 2026-12-22 的语言与测试提交，尚未形成更新的 Release。Chrome Web Store 页面本次请求超时，未直接核实。本文未安装或运行扩展，未测试任何商店的登录、领取、兑换或移动端运行；权限与隐私说明来自项目 README，商店页面行为与可用性可能变化，以官方最新信息为准。
