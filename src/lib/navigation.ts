import type { Accent, Post } from './posts';
import { issueNo, postPath } from './posts';

export interface NavCategory {
  id: string;
  name: string;
  en: string;
  description: string;
  accent: Accent;
}

export interface NavEntry {
  post: Post;
  no: string;
  path: string;
  name: string;
  descriptor: string;
  group: NavCategory;
  search: string;
}

export interface NavGroup extends NavCategory {
  entries: NavEntry[];
}

/** 导航站的十个固定分类；未归类的条目会落到“新近收录”，不会阻塞发布。 */
export const NAV_CATEGORIES: NavCategory[] = [
  {
    id: 'ai',
    name: 'AI 与智能体',
    en: 'AI & AGENTS',
    description: '会写代码、能办事，或直接帮你思考和创作的模型、技能与工具。',
    accent: 'cobalt',
  },
  {
    id: 'visual',
    name: '图像与视频',
    en: 'IMAGE & MOTION',
    description: '修图、修复、换脸、录屏，以及把画面带到三维里。',
    accent: 'ember',
  },
  {
    id: 'remote',
    name: '远程与桌面',
    en: 'REMOTE & DESKTOP',
    description: '在不同设备之间移动窗口、显示器和键鼠，让桌面连成一体。',
    accent: 'moss',
  },
  {
    id: 'utility',
    name: '效率与实验',
    en: 'UTILITY & TINKER',
    description: '省掉重复操作的小工具，以及一些值得围观的硬件与网络实验。',
    accent: 'ink',
  },
  {
    id: 'system',
    name: '系统与安全',
    en: 'SYSTEM & SECURITY',
    description: '清理磁盘、维护 Windows 与检查本机网络的工具。',
    accent: 'cobalt',
  },
  {
    id: 'academic',
    name: '学术与教育',
    en: 'LEARN & RESEARCH',
    description: '论文、题库、公开课、表达训练与学习工具。',
    accent: 'cobalt',
  },
  {
    id: 'law',
    name: '法律与标准',
    en: 'LAW & STANDARDS',
    description: '法律、标准与授权素材的官方检索入口。',
    accent: 'ink',
  },
  {
    id: 'reading',
    name: '阅读与观点',
    en: 'READING & IDEAS',
    description: '行业报告、人物观点和值得长期订阅的信息源。',
    accent: 'ember',
  },
  {
    id: 'play',
    name: '游戏与娱乐',
    en: 'PLAY',
    description: '休息时点开的东西。',
    accent: 'moss',
  },
  {
    id: 'livebook',
    name: '关于 Livebook',
    en: 'ABOUT LIVEBOOK',
    description: '这个站点自己的设计、发布方式与更新记录。',
    accent: 'ink',
  },
];

const FALLBACK_CATEGORY: NavCategory = {
  id: 'new',
  name: '新近收录',
  en: 'JUST IN',
  description: '还没有归入固定分类的新条目。',
  accent: 'ember',
};

/** 当前 99 个条目的人工分类；新文章未列出时自动进入“新近收录”。 */
const CATEGORY_BY_SLUG: Record<string, string> = {
  'uuyc': 'remote',
  'bangxiaomang': 'utility',
  'yy-live': 'play',
  'xunlei': 'utility',
  '360': 'system',
  'marvis': 'ai',
  'weibo': 'reading',
  'awesun-aweray': 'remote',
  'kimi': 'ai',
  'kimi-for-science': 'academic',
  'wonderclip': 'visual',
  'antoubox': 'utility',
  'thisnick': 'reading',
  'search-entry-directory': 'utility',
  'translate-book': 'ai',
  'patent-disclosure-skill': 'ai',
  'uisdc-screen-sizes': 'utility',
  'iphone-link': 'remote',
  'cs2680': 'academic',
  'novip-campus-toolbox': 'utility',
  'burger-compress': 'visual',
  'puretools': 'system',
  'hapnext': 'system',
  'chunjing-app': 'system',
  'zhuangit-pc-reinstall-guide': 'system',
  'china-textbook-new': 'academic',
  'math-meet-programming-advanced': 'academic',
  'riemann-8k-training-data': 'academic',
  'launchpad-revived': 'system',
  'singularity-index': 'reading',
  'free-shelf-ai-engineers': 'academic',
  'grimage-carotenoids-claim-check': 'reading',
  'tools-video': 'utility',
  'sougis': 'utility',
  'mazzzystar': 'reading',
  'pingti-app': 'utility',
  'tencent-arc-face-restoration': 'visual',
  'openmaic': 'academic',
  'subgraft': 'system',
  'moect': 'system',
  'transitions-dev': 'ai',
  'locavatar': 'ai',
  'versailles': 'ai',
  'zoes': 'ai',
  'hy4-1-flash': 'ai',
  'geolab': 'ai',
  'chinese-novelist-skill': 'ai',
  'ebook-to-mindmap': 'ai',
  'open-neon': 'ai',
  'modu-reader': 'ai',
  'ego-lite-agent-browser': 'ai',
  'youtube-clipper-skill': 'ai',
  'fxtwitter-api': 'ai',
  'ai-marketing-claude': 'ai',

  'deep-live-cam': 'visual',
  'upscayl-image-upscaler': 'visual',
  'tubox-browser-image-toolbox': 'visual',
  'openscreen-open-source-recorder': 'visual',
  'gaussian-splatting-web': 'visual',

  'smooth': 'remote',
  'lume-desktop': 'remote',
  'crossdesk': 'remote',
  'tailnetdesk': 'remote',
  'kuku-remote': 'remote',
  'oink-kvm-mac-windows': 'remote',

  'darkline-pdf-editor': 'utility',
  'alltoall-format-converter': 'utility',
  'galaxy-downloader': 'utility',
  'ecapture-website': 'system',
  'lightc': 'system',
  'oppo-pad-mini-macos': 'utility',

  'algebrica': 'academic',
  'literature-academic-assistant': 'academic',
  'pubscholar': 'academic',
  'ncpssd': 'academic',
  '1jiakao-theory-bank': 'academic',
  'designed-to-scale': 'academic',
  'cs329z-ai-agents': 'academic',
  'say-it-well': 'academic',

  'dunhuang-open-materials': 'law',
  'national-standards-fulltext': 'law',
  'national-standards-platform': 'law',
  'national-regulations-database': 'law',
  'national-laws-database': 'law',

  'epoch-ai-laptop-open-models': 'reading',
  'a16z-big-ideas-2027': 'reading',
  'boris-cherny-software-singularity': 'reading',
  'elad-gil-ai-10x-2027': 'reading',
  'sensor-tower-state-of-ai-2026': 'reading',
  'ai-information-sources': 'reading',

  'free-game-claimer': 'play',
  'summer-retro-toy-games': 'play',
  'hongguo-open-player': 'play',

  'hello-livebook': 'livebook',
  'how-to-publish': 'livebook',
  'publishing-pipeline': 'livebook',
  'design-notes': 'livebook',
  'new-post-template': 'livebook',
  'roadmap': 'livebook',
};

/** 少数会重复使用同一个开头（如“今天的热门开源项目”）的条目标题。 */
const NAME_OVERRIDES: Record<string, { name: string; descriptor: string }> = {
  'ai-marketing-claude': {
    name: 'Claude Code 营销技能包',
    descriptor: '15 项营销能力，装进一个技能包',
  },
  'oppo-pad-mini-macos': {
    name: 'OPPO Pad Mini',
    descriptor: '8.8 寸安卓屏跑起原生 macOS 27.3',
  },
  'youtube-clipper-skill': {
    name: 'YouTube Clipper Skill',
    descriptor: '把 YouTube 长视频剪成短视频',
  },
  'fxtwitter-api': {
    name: 'fxtwitter API',
    descriptor: '给 Agent 一个读 X 的接口',
  },
  'hy4-1-flash': {
    name: 'Hy4.1 flash',
    descriptor: '腾讯开源的 220B 稀疏 MoE 模型',
  },
  'elad-gil-ai-10x-2027': {
    name: 'Elad Gil',
    descriptor: '2027 年，AI 会再加速 10 倍',
  },
  'boris-cherny-software-singularity': {
    name: 'Boris Cherny',
    descriptor: '我们正在进入「软件奇点」',
  },
  'sensor-tower-state-of-ai-2026': {
    name: 'Sensor Tower',
    descriptor: 'State of AI 2026：生成式 AI 应用时长预计翻倍',
  },
};

function splitTitle(title: string) {
  const match = title.match(/^(.+?)[：:]\s*(.+)$/);
  if (!match) return { deck: title.trim(), headline: '' };
  return { deck: match[1].trim(), headline: match[2].trim() };
}

/**
 * 将按时间排序的文章转成导航目录。
 * 文章保留原有详情页；首页只展示名称、短说明、标签和日期。
 */
export function buildNavigation(posts: Post[]) {
  const categories = [...NAV_CATEGORIES, FALLBACK_CATEGORY];
  const byId = new Map(categories.map((category) => [category.id, category]));
  const buckets = new Map<string, NavEntry[]>(categories.map((category) => [category.id, []]));

  posts.forEach((post, index) => {
    const { deck, headline } = splitTitle(post.data.title);
    const override = NAME_OVERRIDES[post.id];
    const name = override?.name ?? deck;
    const descriptor =
      override?.descriptor ??
      (headline || post.data.tags.slice(0, 2).join(' · ') || '查看详情');
    const categoryId = CATEGORY_BY_SLUG[post.id] ?? FALLBACK_CATEGORY.id;
    const group = byId.get(categoryId) ?? FALLBACK_CATEGORY;
    const search = [
      post.data.title,
      post.data.summary,
      ...post.data.tags,
      group.name,
      group.en,
      name,
      descriptor,
      post.id,
    ]
      .join(' ')
      .toLowerCase();

    buckets.get(group.id)?.push({
      post,
      no: issueNo(index, posts.length),
      path: postPath(post),
      name,
      descriptor,
      group,
      search,
    });
  });

  const groups: NavGroup[] = categories
    .map((category) => ({ ...category, entries: buckets.get(category.id) ?? [] }))
    .filter((group) => group.entries.length > 0);
  const entries = groups.flatMap((group) => group.entries);

  return {
    groups,
    entries,
    total: entries.length,
    categoryCount: groups.length,
  };
}

export function splitNavTitle(title: string) {
  return splitTitle(title);
}
