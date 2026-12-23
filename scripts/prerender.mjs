// Build-time prerender (last step of `npm run build`): renders every route in
// every language to static HTML with the server bundle from
// `vite build --ssr src/entry-server.tsx`, so crawlers and no-JS visitors
// get the real content; the client hydrates it (src/main.tsx).
//
// Output layout matches Cloudflare's asset routing (html_handling
// "auto-trailing-slash"), so every canonical URL is served without a redirect:
//   /                 → dist/index.html
//   /de/              → dist/de/index.html
//   /work/<id>        → dist/work/<id>.html
//   /de/work/<id>     → dist/de/work/<id>.html
// Unknown paths still fall back to dist/index.html (not_found_handling:
// single-page-application in wrangler.jsonc — no _redirects file).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = new URL('..', import.meta.url).pathname;
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');

const { render, allRoutes, sitemapXml } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const template = await readFile(join(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(join(dist, '.vite/manifest.json'), 'utf8'));

/** modulepreload tags for a case study's lazy chunk (and its imports), so hydration doesn't wait on a waterfall */
function preloads(route) {
  if (route.name !== 'case-study') return '';
  const file = route.lang === 'en' ? `${route.id}.mdx` : `${route.id}.${route.lang}.mdx`;
  const seen = new Set();
  const walk = (key) => {
    const chunk = manifest[key];
    if (!chunk || seen.has(chunk.file)) return;
    seen.add(chunk.file);
    (chunk.imports ?? []).forEach(walk);
  };
  walk(`src/content/case-studies/${file}`);
  return [...seen].map((file) => `    <link rel="modulepreload" crossorigin href="/${file}" />`).join('\n');
}

function outFile(path) {
  if (path.endsWith('/')) return join(dist, path, 'index.html');
  return join(dist, `${path}.html`);
}

let count = 0;
for (const route of allRoutes()) {
  const { html, head, lang, path } = await render(route);
  const page = template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/\s*<title>[\s\S]*?<\/title>/, `\n${head}`)
    .replace("</head>", preloads(route) ? `${preloads(route)}\n  </head>` : "</head>")
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="${path}">${html}</div>`);
  const file = outFile(path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page);
  count++;
}

await writeFile(join(dist, 'sitemap.xml'), sitemapXml());
// Only needed above; don't publish it
await rm(join(dist, '.vite'), { recursive: true, force: true });
await rm(ssrDir, { recursive: true, force: true });
console.log(`prerender — ${count} pages + sitemap.xml written to dist/`);
