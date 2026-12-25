# 活页 Livebook

一个长在文件夹里的导航站：每个条目是一篇可读的 Markdown，首页按用途编排，点开就是完整详情页。发布是一次普通的 `git push`。  
提交进入 GitHub 的 `main` 分支后，Vercel 会自动构建并把新条目送上网页。

- 线上地址：https://livebook.botgen.ai
- 备用地址：https://livebook-five.vercel.app
- GitHub 仓库：https://github.com/LuoTang2413/livebook
- 自动部署：Vercel 项目 `livebook` 已连接本仓库的 `main` 分支

- 报纸 / 编辑部的视觉语言：纸张底色、油墨黑、朱橙、钴蓝、苔绿
- 首页导航目录 + 最新收录、十类用途筛选、搜索、日 / 夜版切换
- 归档页、关于页、404、RSS、站点地图、文章目录与阅读进度
- 搜索与 GEO：每页元数据、JSON-LD 结构化数据、主题索引、相关阅读、`llms.txt` 与 `llms-full.txt`
- 静态输出：没有数据库、没有常驻服务器、没有前端框架运行时
- 新文章 = 在 `content/posts/` 新增一个 `.md` 文件

## 本地开始

需要 Node.js 22（见 `.nvmrc`）。

```bash
npm install
npm run dev        # 打开 http://localhost:4321
npm run build      # 构建到 dist/
npm run preview    # 预览构建结果
npm run check      # Astro 类型检查
```

## 新增一个条目

> 自 2026-12-22 起，新文章统一遵循 [docs/editorial-style.md](docs/editorial-style.md) 的编辑规范：**表述正式、内容规范、事实可核验**。写作前请先阅读；`npm run new` 生成的骨架和下面的示例均已按规范更新。

推荐用脚本生成模板：

```bash
npm run new -- "项目名：本次更新说明" "project-update"
```

会创建 `content/posts/project-update.md`。也可以直接手动新建文件，文件名就是文章网址：

```markdown
---
title: "项目名：本次更新说明"
summary: "一至两句话说明对象、核心变化和必要的限制条件。"
date: 2026-12-22
# updated: 2026-12-24  # 可选：文章实质更新日期，用于结构化数据与 article:modified_time
tags: ["更新"]
accent: "moss"      # ember / cobalt / moss / ink，省略则自动轮换
pinned: false       # 仅作内容标记，头条默认取最新发布的一篇
draft: false        # true 时只在 npm run dev 中可见，不会被构建上线
---

> 用一句话概括本期核心事实。

## 概览

说明对象、来源与时间截点。

## 主要信息

分点列出已核实的事实。

## 适用范围与限制

说明平台、版本、许可证、隐私或当前已知限制。

## 获取与参考

- 官方仓库：
- 官方文档：

> 来源说明：本文依据官方文档与公开信息撰写，资料截至 YYYY-MM-DD；未在真机验证；以官方最新信息为准。
```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 文章标题，显示在卡片、文章页与 RSS 中 |
| `summary` | 是 | 一两句摘要，显示在卡片、文章页导语与 RSS 中 |
| `date` | 是 | 发布日期，`YYYY-MM-DD` 或完整 ISO 时间；决定排序与归档年份 |
| `updated` | 否 | 文章实质更新日期；输出到 `dateModified` 与 `article:modified_time`，显示在文章页 |
| `tags` | 否 | 标签数组，自动生成首页筛选按钮、主题索引与相关阅读 |
| `accent` | 否 | 封面配色：`ember` / `cobalt` / `moss` / `ink` |
| `pinned` | 否 | 保留字段，默认 `false` |
| `draft` | 否 | `true` 时本地可见、线上隐藏 |

图片放进 `public/images/`，在 Markdown 里写相对路径即可：

```markdown
![封面说明](/images/my-photo.jpg)
```

文章正文支持标准 Markdown、代码高亮、表格、引用等。写完后：

```bash
npm run dev                         # 本地预览
npm run publish -- "添加：我的新更新"   # 提交全部改动并推送到 GitHub
```

`npm run publish` 会执行 `git add -A`、提交（没有改动则跳过）、推送当前分支。  
推送到 `main` 后，Vercel 通常在 1 分钟内自动上线。

## 自动部署（已配置）

当前仓库已经与 Vercel 项目 `livebook` 连接，生产分支为 `main`：

- 站点：https://livebook.botgen.ai
- 备用地址：https://livebook-five.vercel.app
- Vercel 项目：https://vercel.com/amisuer163coms-projects/livebook
- GitHub 仓库：https://github.com/LuoTang2413/livebook
- 生产环境变量：`SITE_URL=https://livebook.botgen.ai`（用于 canonical、RSS 与 sitemap）

自定义域名使用 Cloudflare 的 CNAME 记录（名称 `livebook`，目标 `d2462ea187ba3cec.vercel-dns-017.com`），代理状态需保持 **DNS only**；HTTPS 证书由 Vercel 签发。

每次运行 `npm run publish -- "更新说明"` 后，Vercel 会自动构建并上线，通常 1 分钟内生效。可在 Vercel 项目的 Deployments 页面查看进度与日志；构建失败时，上一个成功版本会继续在线服务。

验证自动部署：

```bash
npm run new -- "上线后的第一个条目" "first-online-update"
# 编辑 content/posts/first-online-update.md，把 draft 改为 false
npm run publish -- "验证自动部署"
```

约 1 分钟后打开线上首页，应能看到新文章。

### 换到新仓库时的首次绑定（备用）

如果以后把站点迁到另一个 GitHub 仓库或 Vercel 项目：

1. 新建 GitHub 仓库并推送当前分支：`git remote add origin https://github.com/<用户名>/livebook.git`，再执行 `git push -u origin main`；同时更新 `site.config.mjs` 里的 `github`。
2. 在 https://vercel.com/new 导入该 GitHub 仓库（推荐这种 Git 集成方式），或运行 `vercel link` 后执行 `vercel git connect`。
3. 构建设置：Framework Preset 选 `Astro`，Build Command 为 `npm run build`，Output Directory 为 `dist`，Install Command 为 `npm install`，Root Directory 为仓库根目录。
4. 如果希望自定义域名作为 canonical / RSS 的站点地址，在 Vercel 项目 Settings → Environment Variables 里加上 `SITE_URL=https://你的域名`；不设置时，`site.config.mjs` 会自动读取 Vercel 提供的生产域名。

> Vercel 账号下的 GitHub 登录连接需要能访问该仓库（并安装 Vercel GitHub App），否则项目无法连接仓库。

## 搜索与生成式引擎（SEO / GEO）

每次构建会自动生成以下内容，发布文章后无需手动维护：

- **页面元数据**：每页 `canonical`、`robots`、Open Graph、Twitter Card；文章页额外输出 `article:published_time`、`article:modified_time`、`article:section` 与 `article:tag`；404 页面保持 `noindex`。
- **JSON-LD 结构化数据**（`src/lib/seo.ts`）：站点级 `Organization`、`WebSite`、`Blog`；文章页 `BlogPosting` 与 `BreadcrumbList`；首页、归档、主题索引输出 `ItemList` 与 `CollectionPage`；关于页输出 `AboutPage`。作者、发布日期、更新时间、标签、字数、阅读时长与来源站点均来自文章本身。
- **索引与订阅**：`/sitemap-index.xml`、`/robots.txt`、`/rss.xml`；新增 `/llms.txt`（精简内容索引）与 `/llms-full.txt`（全部文章 Markdown），供生成式引擎与 Agent 读取。
- **站内链接**：每篇文章末尾有按共同标签排序的「相关阅读」，标签链接到 `/topics/` 主题索引；页脚提供主题索引、站点地图与 LLMs 索引入口。

### 接入 Google Search Console

1. 在 Google Search Console 添加资源 `https://livebook.botgen.ai/`，选择 HTML 标记验证，复制 `google-site-verification` 的 content 值。
2. 在 Vercel 项目的 Production 环境变量中加入 `GOOGLE_SITE_VERIFICATION=<content 值>`，重新部署；`BaseLayout.astro` 会自动输出验证 meta。也支持 `PUBLIC_GOOGLE_SITE_VERIFICATION`。
3. 在 Search Console 中提交站点地图：`https://livebook.botgen.ai/sitemap-index.xml`。
4. 用「网址检查」确认首页与新文章已被抓取；发布后等待 Google 重新抓取即可。

> 结构化数据与主题页帮助搜索引擎理解站点，但排名由 Google 决定，不能保证结果。不要用采集内容或虚构作者换排名。

### 写作时的搜索建议

- `title` 写清对象与主题，`summary` 用一至两句可独立成立的摘要；它们会直接成为 meta description、RSS 与结构化数据中的描述。
- 文章发生实质更新时，在 frontmatter 补一行 `updated: YYYY-MM-DD`；不要为了改日期而频繁变动 `date`。
- 新文章标签尽量复用已有标签，系统会自动建立主题索引与相关阅读；不需要单独维护标签清单。
- 自定义域名、`SITE_URL` 与 `GOOGLE_SITE_VERIFICATION` 都属于部署环境变量；本地 `npm run build` 时可以用 `SITE_URL=http://localhost:4321 npm run build` 预览绝对地址。

## 目录结构

```text
livebook/
├── content/posts/          # 每个条目的 Markdown（写在这里）
├── docs/editorial-style.md  # 编辑规范（写作前必读）
├── AGENTS.md               # 给协作者的写作与发布约定
├── public/                 # favicon、OG 图、logo.png、可公开访问的图片
├── scripts/
│   ├── new-post.sh         # npm run new
│   └── publish.sh          # npm run publish
├── src/
│   ├── components/         # 报头、页脚、封面、文章卡片
│   ├── layouts/            # 页面骨架与全局脚本
│   ├── lib/posts.ts        # 日期、期号、阅读时长、标签、相关阅读等工具
│   ├── lib/seo.ts          # JSON-LD 结构化数据与绝对地址工具
│   ├── pages/              # 首页 / 文章 / 归档 / 主题索引 / 关于 / RSS / llms.txt / 404
│   └── styles/global.css   # 设计变量与全站版式
├── site.config.mjs         # 站点名字、作者、GitHub 地址
├── astro.config.mjs        # Astro 配置
├── vercel.json             # Vercel 构建配置
└── package.json
```

## 设计与配置

- 站点名称、标语、作者等：`site.config.mjs`
- 配色与字体变量、组件样式：`src/styles/global.css`
- 首页结构：`src/pages/index.astro`
- 文章页与自动目录：`src/pages/posts/[...id].astro`
- 日 / 夜版偏好存在浏览器 `localStorage` 的 `livebook-theme` 键中

## 常用命令速查

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 本地开发服务器 |
| `npm run build` | 构建静态站点到 `dist/` |
| `npm run preview` | 本地预览构建产物 |
| `npm run check` | 类型与内容 schema 检查 |
| `npm run new -- "标题" "slug"` | 新建一篇 Markdown |
| `npm run publish -- "更新说明"` | 提交并推送全部改动 |

## 故障排查

- **`npm run publish` 提示没有配置 git 身份**：运行 `git config user.name "你的名字"` 和 `git config user.email "you@example.com"`。
- **推送失败**：确认 `gh auth login` 或 GitHub 凭据已配置，且当前仓库有 `origin` 远程。
- **推送成功但线上没更新**：确认推的是 `main` 分支；到 Vercel 项目 `livebook` 的 Settings → Git 确认已连接 `LuoTang2413/livebook`，并查看最新一次 Deployment 是否构建成功。
- **文章没出现在线上**：检查 frontmatter 的 `draft` 是否为 `true`，以及 `date` 是否是合法日期。
- **构建失败**：先运行 `npm run check` 与 `npm run build` 在本地复现错误；Vercel 构建失败时，上一个成功的生产版本会继续在线服务。
