// 站点身份与全局配置：改这里，全站生效。
// 部署到 Vercel 后会自动读取生产域名；本地开发回退到 localhost。

const vercelHost =
  process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || '';

export const siteUrl = (
  process.env.SITE_URL ||
  (vercelHost ? `https://${vercelHost}` : 'http://localhost:4321')
).replace(/\/$/, '');

export const siteConfig = {
  name: '活页',
  nameEn: 'Livebook',
  tagline: '一个长在文件夹里的导航站',
  description:
    '把散落在文件夹里的工具、资料与文章，收进一张可搜索、可筛选的导航。每一个条目都保留一页完整的详情，推送到 GitHub 后自动上线。',
  author: '活页编辑部',
  locale: 'zh-CN',
  edition: 'VOL. 01',
  founded: 2026,
  // 发布 GitHub 仓库后，把仓库地址填在这里，页面会自动出现入口。
  github: 'https://github.com/LuoTang2413/livebook',
};
