import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 所有文章都来自项目根目录的 content/posts/*.md
// 新增文件 = 新增一期，不需要改任何页面代码。
const posts = defineCollection({
  loader: glob({ base: './content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    accent: z.enum(['ink', 'ember', 'cobalt', 'moss']).optional(),
    pinned: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
