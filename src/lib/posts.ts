import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Accent = 'ink' | 'ember' | 'cobalt' | 'moss';

export const ACCENTS: Accent[] = ['ember', 'cobalt', 'moss', 'ink'];

/** 线上构建时过滤草稿；本地开发时保留，方便预览。 */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) =>
    import.meta.env.PROD ? !data.draft : true,
  );

  return posts.sort((a, b) => {
    const diff = b.data.date.getTime() - a.data.date.getTime();
    if (diff !== 0) return diff;
    return a.id.localeCompare(b.id);
  });
}

export function postPath(post: Post): string {
  return `/posts/${post.id}/`;
}

/** 没写 accent 的文章按时间顺序轮换封面色。 */
export function accentOf(post: Post, index: number): Accent {
  return post.data.accent ?? ACCENTS[index % ACCENTS.length];
}

/** 中文按 350 字/分钟、英文按 200 词/分钟估算。 */
export function readingMinutes(post: Post): number {
  const text = post.body ?? '';
  const cjk = (text.match(/[\u3400-\u9fff]/g) ?? []).length;
  const words = (
    text.replace(/[\u3400-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []
  ).length;
  return Math.max(1, Math.round(cjk / 350 + words / 200));
}

/** Find older posts that share tags with the current one. */
export function relatedPosts(all: Post[], current: Post, limit = 3): Post[] {
  const currentTags = new Set(current.data.tags);
  return all
    .filter((post) => post.id !== current.id)
    .map((post) => ({
      post,
      shared: post.data.tags.filter((tag) => currentTags.has(tag)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort(
      (a, b) =>
        b.shared - a.shared ||
        b.post.data.date.getTime() - a.post.data.date.getTime() ||
        a.post.id.localeCompare(b.post.id),
    )
    .slice(0, limit)
    .map(({ post }) => post);
}

/** Stable ASCII anchor for a Chinese or Latin tag. */
export function tagAnchor(tag: string): string {
  return (
    'tag-' +
    [...tag]
      .map((char) =>
        /[a-z0-9]/i.test(char)
          ? char.toLowerCase()
          : (char.codePointAt(0) ?? 0).toString(16),
      )
      .join('-')
  );
}

export function uniqueTags(posts: Post[]): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'zh-CN'));
}

export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** 2026.12.21 */
export function displayDate(date: Date): string {
  return isoDate(date).replaceAll('-', '.');
}

/** 12.21 */
export function displayMonthDay(date: Date): string {
  return isoDate(date).slice(5).replace('-', '.');
}

/** 2026 年 12 月 21 日 */
export function displayDateCn(date: Date): string {
  const [year, month, day] = isoDate(date).split('-');
  return `${year} 年 ${Number(month)} 月 ${Number(day)} 日`;
}

/** 把一期编号写成两位数：1 → 01 */
export function issueNo(index: number, total: number): string {
  return String(total - index).padStart(2, '0');
}
