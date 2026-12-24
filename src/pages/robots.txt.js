export function GET({ site, url }) {
  const base = site ?? new URL('/', url);
  const sitemap = new URL('sitemap-index.xml', base).href;
  const llms = new URL('llms.txt', base).href;

  return new Response(
    `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n# LLM-readable index: ${llms}\n`,
    {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    },
  );
}
