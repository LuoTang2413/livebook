# 活页 Livebook

一个长在文件夹里的发布站：内容是一篇篇可读的 Markdown，发布是一次普通的 `git push`。  
提交进入 GitHub 的 `main` 分支后，Vercel 会自动构建并把新一期送上网页。

- 报纸 / 编辑部的视觉语言：纸张底色、油墨黑、朱橙、钴蓝、苔绿
- 首页头版 + 封面期号、标签与关键词筛选、日 / 夜版切换
- 归档页、关于页、404、RSS、站点地图、文章目录与阅读进度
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

## 写一期

推荐用脚本生成模板：

```bash
npm run new -- "我的新更新" "my-update"
```

会创建 `content/posts/my-update.md`。也可以直接手动新建文件，文件名就是文章网址：

```markdown
---
title: "今天想记下的一件事"
summary: "一句话说清这一期写了什么。"
date: 2026-12-22
tags: ["随笔", "日常"]
accent: "moss"      # ember / cobalt / moss / ink，省略则自动轮换
pinned: false       # 仅作内容标记，头条默认取最新发布的一篇
draft: false        # true 时只在 npm run dev 中可见，不会被构建上线
---

正文从这里开始……
```

| 字段 | 必填 | 说明 |
| --- | --- | --- |
| `title` | 是 | 文章标题，显示在卡片、文章页与 RSS 中 |
| `summary` | 是 | 一两句摘要，显示在卡片、文章页导语与 RSS 中 |
| `date` | 是 | 发布日期，`YYYY-MM-DD` 或完整 ISO 时间；决定排序与归档年份 |
| `tags` | 否 | 标签数组，自动生成首页筛选按钮 |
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

## 首次发布：GitHub + Vercel

这个仓库目前已经包含完整站点与本地 Git 初始化步骤所需的文件；首次发布只需要完成一次认证与绑定，之后每次更新都只需要 `npm run publish`。

### 1. 推到 GitHub

先确认已登录 GitHub（本机 `gh` 的登录状态可用 `gh auth status` 查看）：

```bash
gh auth login
```

方式 A：用 `gh` 直接创建仓库并推送（仓库名可换成你喜欢的，例如 `livebook`）：

```bash
gh repo create livebook --public --source=. --remote=origin --push
```

方式 B：在 https://github.com/new 新建空仓库，然后：

```bash
git remote add origin https://github.com/<你的用户名>/livebook.git
git push -u origin main
```

仓库建好后，把地址填进 `site.config.mjs` 的 `github` 字段，页脚与关于页会自动出现仓库入口：

```js
github: 'https://github.com/<你的用户名>/livebook',
```

### 2. 绑定 Vercel

在 https://vercel.com/new 导入刚才的 GitHub 仓库（推荐这种 Git 集成方式）：

- Framework Preset：`Astro`（通常会被自动识别）
- Build Command：`npm run build`
- Output Directory：`dist`
- Install Command：`npm install`
- Root Directory：仓库根目录

点击 Deploy 即可。首次导入后，Vercel 会为仓库安装 GitHub 集成：**以后每次推送到 `main`，都会自动触发一次生产部署**；向其他分支或 Pull Request 推送会得到预览地址。

也可以用命令行完成首次部署（同样需要先登录）：

```bash
vercel login
vercel --prod
```

如果希望把自定义域名作为 canonical / RSS 里的站点地址，在 Vercel 项目 Settings → Environment Variables 里加上：

```
SITE_URL=https://你的域名
```

不设置时，`site.config.mjs` 会自动读取 Vercel 提供的生产域名。

### 3. 验证更新会同步上线

```bash
npm run new -- "上线后的第一期" "first-online-update"
# 编辑 content/posts/first-online-update.md，把 draft 改为 false
npm run publish -- "验证自动部署"
```

等待约 1 分钟，刷新线上首页应当看到这篇新文章；若没有出现，请到 Vercel 项目的 Deployments 页面查看本次构建日志。

## 目录结构

```text
livebook/
├── content/posts/          # 每一期 Markdown（写在这里）
├── public/                 # favicon、OG 图、可公开访问的图片
├── scripts/
│   ├── new-post.sh         # npm run new
│   └── publish.sh          # npm run publish
├── src/
│   ├── components/         # 报头、页脚、封面、文章卡片
│   ├── layouts/            # 页面骨架与全局脚本
│   ├── lib/posts.ts        # 日期、期号、阅读时长、标签等工具
│   ├── pages/              # 首页 / 文章 / 归档 / 关于 / RSS / 404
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
- **推送成功但线上没更新**：确认推的是 `main` 分支；到 Vercel 项目确认 GitHub 集成已连接，并查看最新一次 Deployment 是否构建成功。
- **文章没出现在线上**：检查 frontmatter 的 `draft` 是否为 `true`，以及 `date` 是否是合法日期。
- **构建失败**：先运行 `npm run check` 与 `npm run build` 在本地复现错误；Vercel 构建失败时，上一个成功的生产版本会继续在线服务。
