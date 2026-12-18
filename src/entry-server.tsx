import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { loadCaseStudy } from './content/case-studies';
import { allRoutes, buildHead, headToHtml, sitemapXml } from './head';
import { routePath, setServerRoute, type Route } from './router';

// Server entry for the build-time prerender (scripts/prerender.mjs): renders
// each route to static HTML, which the client then hydrates (src/main.tsx).
// Built with `vite build --ssr`; never shipped to the browser.

export async function render(route: Route) {
  if (route.name === 'case-study') await loadCaseStudy(route.id, route.lang);
  setServerRoute(route);
  const html = renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  return { html, head: headToHtml(buildHead(route)), lang: route.lang, path: routePath(route) };
}

export { allRoutes, sitemapXml };
