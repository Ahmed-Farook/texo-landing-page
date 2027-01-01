// Turns the Vite build into one static HTML file per route, plus 404.html, robots.txt and sitemap.xml.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, routes, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);
const template = await readFile(path.join(dist, 'index.html'), 'utf8');

const HEAD = /<!--head-start-->[\s\S]*?<!--head-end-->/;
const ROOT = '<div id="root"></div>';
if (!HEAD.test(template) || !template.includes(ROOT)) {
  throw new Error('index.html is missing the head markers or the empty #root element');
}

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Tells search engines the site's name and what the app is. Home page only.
const WEB_APP_URL = 'https://texo-notes.vercel.app/';
const structuredData = (description) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'texō Notes',
      alternateName: ['texō', 'texo', 'Texo Notes'],
      url: `${SITE_URL}/`,
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#app`,
      name: 'texō Notes',
      alternateName: ['texō', 'texo', 'Texo Notes'],
      description,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/logo-512.png`,
      applicationCategory: 'ProductivityApplication',
      operatingSystem: 'macOS, Windows, Android, Web',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
      license: 'https://github.com/Ahmed-Farook/texo/blob/main/LICENSE',
      sameAs: [WEB_APP_URL, 'https://github.com/Ahmed-Farook/texo'],
    },
  ],
});

const head = ({ path: route, title, description }) => {
  const url = SITE_URL + route;
  const image = `${SITE_URL}/og-image.jpg`;
  return [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="texō Notes" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="texō, the free, offline-first note-taking app" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(route === '/'
      ? [`<script type="application/ld+json">${JSON.stringify(structuredData(description)).replace(/</g, '\\u003c')}</script>`]
      : []),
  ].join('\n    ');
};

// Replacer functions keep "$" sequences in the content literal.
const page = (headHtml, bodyHtml) =>
  template.replace(HEAD, () => headHtml).replace(ROOT, () => `<div id="root">${bodyHtml}</div>`);

for (const route of routes) {
  const dir = path.join(dist, route.path);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, 'index.html'), page(head(route), render(route.path)));
}

await writeFile(
  path.join(dist, '404.html'),
  page(
    '<title>Page not found | texō</title>\n    <meta name="robots" content="noindex" />',
    render('/404')
  )
);

await writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
);

await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((r) => `  <url><loc>${SITE_URL}${r.path}</loc><lastmod>${r.updated}</lastmod></url>`)
  .join('\n')}
</urlset>
`
);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages, 404.html, robots.txt and sitemap.xml`);
