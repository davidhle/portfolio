import { getLoadedCaseStudy } from './content/case-studies';
import { dictionaries } from './i18n';
import type { Route } from './router';

/** Document title for a route */
export function pageTitle(route: Route) {
  const t = dictionaries[route.lang];
  if (route.name === 'case-study') {
    const study = getLoadedCaseStudy(route.id, route.lang);
    if (study) return `${study.frontmatter.title} — David Lê`;
  }
  return t.meta.homeTitle;
}

/** Client side: keep <html lang> and the title in step with the route */
export function applyHead(route: Route) {
  document.documentElement.lang = route.lang;
  document.title = pageTitle(route);
}
