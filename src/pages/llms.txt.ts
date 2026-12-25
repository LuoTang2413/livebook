import type { APIRoute } from 'astro';
import { siteConfig, siteUrl } from '../../site.config.mjs';
import { absoluteUrl } from '../lib/seo';
import { getPublishedPosts, isoDate, postPath } from '../lib/posts';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site ?? new URL(siteUrl)).origin;
  const posts = await getPublishedPosts();
  const latest = posts[0];

  const lines = [
    `# ${siteConfig.name} ${siteConfig.nameEn}`,
    '',
    `> ${siteConfig.description}`,
    '',
    '## 站点',
    '',
    `- 首页：${origin}/`,
    `- 语言：${siteConfig.locale}`,
    `- 收录：共 ${posts.length} 个条目${latest ? `，最新收录 ${isoDate(latest.data.date)}` : ''}`,
    `- 主题索引：${origin}/topics/`,
    `- 归档：${origin}/archive/`,
    `- 关于：${origin}/about/`,
    `- RSS：${origin}/rss.xml`,
    `- 站点地图：${origin}/sitemap-index.xml`,
    `- 全部条目 Markdown：${origin}/llms-full.txt`,
    '',
    '## 条目',
    '',
    ...posts.map((post) => {
      const url = absoluteUrl(origin, postPath(post));
      return `- [${post.data.title}](${url}): ${post.data.summary}`;
    }),
    '',
    '## 引用说明',
    '',
    '- 文章由活页编辑部整理与撰写；标题、摘要、发布日期及来源说明以页面为准。',
    '- 引用、转述或再发布时请保留文章链接、发布日期与来源说明，并注明来自活页 Livebook。',
    '- 文章中涉及的预测、观点和尚未实机验证的内容，均已在正文或来源说明中标注。',
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
