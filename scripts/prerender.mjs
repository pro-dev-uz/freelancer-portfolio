// Build step 3 (after the client and SSR bundles): render every route to a
// static HTML file, and write its Markdown twin, llms.txt and the sitemap.
// Result: people, Googlebot and AI crawlers (which do not run JavaScript)
// all receive the full content in the first response.

import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const ssrDir = path.resolve('dist-ssr');
const ssr = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8');

for (const mark of ['<!--app-head-->', '<!--app-html-->']) {
  if (!template.includes(mark)) throw new Error(`index.html is missing ${mark}`);
}

const write = async (file, content) => {
  const full = path.join(dist, file);
  await fs.mkdir(path.dirname(full), { recursive: true });
  await fs.writeFile(full, content);
};

const page = (route) => {
  const head = ssr.getHead(route);
  return template
    .replace('<html lang="uz">', `<html lang="${head.lang}">`)
    .replace('<!--app-head-->', ssr.headToHtml(head))
    .replace('<!--app-html-->', ssr.render(route));
};

const routes = ssr.allRoutes(ssr.allSlugs, ssr.templateIds);
for (const { path: route } of routes) {
  await write(route === '/' ? 'index.html' : `${route.slice(1)}.html`, page(route));
  await write(ssr.mdPath(route).slice(1), ssr.toMarkdown(route) + '\n');
}

await write('404.html', page('/404'));
await write('llms.txt', ssr.llmsTxt());
await write('llms-full.txt', ssr.llmsFull());
await write('sitemap.xml', ssr.sitemapXml(new Date().toISOString().slice(0, 10)));
await fs.rm(ssrDir, { recursive: true, force: true });

console.log(`prerendered ${routes.length} pages + ${routes.length} markdown twins, llms.txt, llms-full.txt, sitemap.xml`);
