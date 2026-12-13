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

async function writePage(path, html) {
  const folder = new URL(path, dist);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), '<!doctype html>\n' + renderToStaticMarkup(html) + '\n');
}

const vite = await createServer({
  mode: 'production',
  appType: 'custom',
  server: { middlewareMode: true, ws: false, watch: null },
  optimizeDeps: { noDiscovery: true, include: [] },
});

try {
  const { guidePath, listGuides } = await vite.ssrLoadModule('/src/data/yol-rehberleri.js');
  const { renderGuideDetail } = await vite.ssrLoadModule('/src/Pages/RoadGuidePages.jsx');
  const { legacyPaths, sitePages } = await vite.ssrLoadModule('/src/data/site-pages.js');
  const { renderSitePage } = await vite.ssrLoadModule('/src/Pages/InteriorPages.jsx');
  const guides = listGuides();
  const slugs = new Set();
  for (const { slug } of guides) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || slugs.has(slug)) {
      throw new Error(`Geçersiz veya yinelenen rehber adresi: ${slug}`);
    }
    slugs.add(slug);
  }

  const pages = [
    ...guides.map(guide => ({
      path: guidePath + guide.slug + '/',
      title: guide.metaTitle,
      description: guide.metaDescription,
      content: renderGuideDetail(guide, vite.config.base),
    })),
    ...sitePages.map(page => ({
      path: page.path,
      title: page.metaTitle,
      description: page.metaDescription ?? page.description,
      content: renderSitePage(page, vite.config.base),
    })),
  ];

  for (const [, target] of legacyPaths) {
    if (!pages.some(page => page.path === target)) {
      throw new Error(`Yönlendirme hedefi bulunamadı: ${target}`);
    }
  }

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
    await writePage(page.path, html);
  }

  for (const [path, target] of legacyPaths) {
    const href = vite.config.base + target;
    await writePage(path, h('html', { lang: 'tr' },
      h('head', null,
        h('meta', { charSet: 'UTF-8' }),
        h('title', null, 'Sayfa taşındı | Gümüş Oto Kurtarma'),
        h('meta', { httpEquiv: 'refresh', content: '0;url=' + href }),
        h('link', { rel: 'canonical', href: new URL(target, canonical).href }),
      ),
      h('body', null, h('a', { href }, 'Sayfanın yeni adresini aç')),
    ));
  }

  const canonicalUrls = [canonical, ...pages.map(({ path }) => new URL(path, canonical).href)];
  const sitemap = h('urlset', { xmlns: 'http://www.sitemaps.org/schemas/sitemap/0.9' },
    canonicalUrls.map(url => h('url', { key: url }, h('loc', null, url))),
  );
  await writeFile(new URL('sitemap.xml', dist), '<?xml version="1.0" encoding="UTF-8"?>\n' + renderToStaticMarkup(sitemap) + '\n');
  console.log(`Site: ${pages.length} statik alt sayfa ve ${legacyPaths.length} yönlendirme üretildi.`);
} finally {
  await vite.close();
}
