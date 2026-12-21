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
  tagline: '一个长在文件夹里的发布站',
  description:
    '把每一次更新，印成今天的头版。往文件夹里放一篇 Markdown，推送到 GitHub，Vercel 就会把新一期自动送到这里。',
  author: '活页编辑部',
  locale: 'zh-CN',
  edition: 'VOL. 01',
  founded: 2026,
  // 发布 GitHub 仓库后，把仓库地址填在这里，页面会自动出现入口。
  github: 'https://github.com/LuoTang2413/livebook',
};
