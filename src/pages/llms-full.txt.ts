import type { APIRoute } from 'astro';
import { siteConfig, siteUrl } from '../../site.config.mjs';
import { absoluteUrl } from '../lib/seo';
import { getPublishedPosts, isoDate, postPath } from '../lib/posts';

export const GET: APIRoute = async ({ site }) => {
  const origin = (site ?? new URL(siteUrl)).origin;
  const posts = await getPublishedPosts();

  const head = [
    `# ${siteConfig.name} ${siteConfig.nameEn} · 全部文章`,
    '',
    `> ${siteConfig.description}`,
    '',
    `- 首页：${origin}/`,
    `- 文章总数：${posts.length}`,
    `- 精简索引：${origin}/llms.txt`,
    `- 说明：以下每篇依次为标题、链接、日期、标签、摘要与正文；正文为 Markdown，可能包含文章内的内嵌 HTML。`,
    '',
    '---',
    '',
  ].join('\n');

  const articles = posts.map((post) => {
    const url = absoluteUrl(origin, postPath(post));
    return [
      `## ${post.data.title}`,
      '',
      `- 链接：${url}`,
      `- 发布日期：${isoDate(post.data.date)}`,
      ...(post.data.updated ? [`- 更新日期：${isoDate(post.data.updated)}`] : []),
      `- 标签：${post.data.tags.join('、') || '无'}`,
      `- 摘要：${post.data.summary}`,
      '',
      post.body?.trim() ?? '',
    ].join('\n');
  });

  return new Response(`${head}\n${articles.join('\n\n---\n\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
