import rss from '@astrojs/rss';
import { siteConfig } from '../../site.config.mjs';
import { getPublishedPosts, postPath } from '../lib/posts';

export async function GET(context) {
  const posts = await getPublishedPosts();

  return rss({
    title: `${siteConfig.name} ${siteConfig.nameEn}`,
    description: siteConfig.description,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.summary,
      pubDate: post.data.date,
      link: postPath(post),
      categories: post.data.tags,
    })),
    customData: `<language>${siteConfig.locale}</language>`,
  });
}
