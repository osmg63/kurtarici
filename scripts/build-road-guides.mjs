import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const dist = new URL('../dist/', import.meta.url);
const home = await readFile(new URL('index.html', dist), 'utf8');
const canonical = home.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
const stylesheets = Array.from(home.matchAll(/<link rel="stylesheet"[^>]* href="([^"]+)"/g), match => match[1]);

if (!canonical || !stylesheets.length) {
  throw new Error('Üretim HTML’sinde kanonik adres veya stil dosyası bulunamadı.');
}

const vite = await createServer({
  mode: 'production',
  appType: 'custom',
  server: { middlewareMode: true, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});

try {
  const { guideListMeta, guideListPath, listGuides } = await vite.ssrLoadModule('/src/data/yol-rehberleri.js');
  const { renderGuideList, renderGuideDetail } = await vite.ssrLoadModule('/src/Pages/RoadGuidePages.jsx');
  const guides = listGuides();
  const slugs = new Set();
  for (const { slug } of guides) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slugs.has(slug)) {
      throw new Error(`Geçersiz veya yinelenen rehber adresi: ${slug}`);
    }
    slugs.add(slug);
  }

  const pages = [
    { path: guideListPath, ...guideListMeta, content: renderGuideList(guides, vite.config.base) },
    ...guides.map(guide => ({
      path: `${guideListPath}${guide.slug}/`,
      title: guide.metaTitle,
      description: guide.metaDescription,
      content: renderGuideDetail(guide, vite.config.base),
    })),
  ];

  for (const page of pages) {
    const html = h('html', { lang: 'tr' },
      h('head', null,
        h('meta', { charSet: 'UTF-8' }),
        h('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }),
        h('title', null, page.title),
        h('meta', { name: 'description', content: page.description }),
        h('link', { rel: 'canonical', href: new URL(page.path, canonical).href }),
        ...stylesheets.map(href => h('link', { key: href, rel: 'stylesheet', href })),
      ),
      h('body', null, page.content),
    );
    const folder = new URL(page.path, dist);
    await mkdir(folder, { recursive: true });
    await writeFile(new URL('index.html', folder), '<!doctype html>\n' + renderToStaticMarkup(html) + '\n');
  }

  const sitemapPath = new URL('sitemap.xml', dist);
  const sitemap = await readFile(sitemapPath, 'utf8');
  if (!sitemap.includes('</urlset>')) throw new Error('Üretim sitemap dosyası geçersiz.');
  const entries = pages.map(({ path }) => `  <url>\n    <loc>${new URL(path, canonical).href}</loc>\n  </url>\n`);
  await writeFile(sitemapPath, sitemap.replace('</urlset>', entries.join('') + '</urlset>'));
  console.log(`Yol rehberi: ${pages.length} statik sayfa üretildi.`);
} finally {
  await vite.close();
}
