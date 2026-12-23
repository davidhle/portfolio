import { caseStudyIds, caseStudyLang, getLoadedCaseStudy } from './content/case-studies';
import { caseStudyAssetUrl } from './content/case-studies/assets';
import portrait from './content/david-landing.jpg';
import { contactLinks } from './data/cv';
import { DEFAULT_LANG, dictionaries, LANGS, type Lang } from './i18n';
import { routePath, translateRoute, type Route } from './router';

// Per-page <head>: title, description, canonical, hreflang alternates, Open
// Graph, Twitter card and (on the one-pager) JSON-LD. One description of it,
// used twice: the prerender writes it into each page's HTML (headToHtml), and
// the client keeps it in step when the route changes (applyHead).

export const SITE_URL = 'https://ledavid.me';

const absolute = (path: string) => new URL(path, SITE_URL).href;

interface HeadTag {
  /** `name` for description/twitter:*, `property` for og:* */
  attr: 'name' | 'property';
  key: string;
  content: string;
}

export interface Head {
  lang: Lang;
  title: string;
  canonical: string;
  alternates: { hreflang: string; href: string }[];
  meta: HeadTag[];
  jsonLd?: object;
}

/** Languages a route exists in (a case study only in the ones it has a file for) */
function routeLangs(route: Route) {
  return LANGS.filter((lang) => route.name === 'home' || caseStudyLang(route.id, lang) === lang);
}

export function buildHead(route: Route): Head {
  const t = dictionaries[route.lang];
  const study = route.name === 'case-study' ? getLoadedCaseStudy(route.id, route.lang) : undefined;
  const meta = study?.frontmatter;

  const title = meta ? `${meta.title} — David Lê` : t.meta.homeTitle;
  const description = meta ? (meta.subtitle ?? meta.title) : t.meta.homeDescription;
  const cover = route.name === 'case-study' && meta?.coverImage ? caseStudyAssetUrl(route.id, meta.coverImage) : undefined;
  const image = absolute(cover ?? portrait);
  const canonical = absolute(routePath(route));

  const langs = routeLangs(route);
  const alternates = [
    ...langs.map((lang) => ({ hreflang: lang, href: absolute(routePath(translateRoute(route, lang))) })),
    { hreflang: 'x-default', href: absolute(routePath(translateRoute(route, DEFAULT_LANG))) },
  ];

  const tags: HeadTag[] = [
    { attr: 'name', key: 'description', content: description },
    { attr: 'property', key: 'og:type', content: route.name === 'home' ? 'profile' : 'article' },
    { attr: 'property', key: 'og:site_name', content: 'David Lê' },
    { attr: 'property', key: 'og:title', content: title },
    { attr: 'property', key: 'og:description', content: description },
    { attr: 'property', key: 'og:url', content: canonical },
    { attr: 'property', key: 'og:image', content: image },
    { attr: 'property', key: 'og:locale', content: t.meta.ogLocale },
    ...langs
      .filter((lang) => lang !== route.lang)
      .map((lang): HeadTag => ({ attr: 'property', key: 'og:locale:alternate', content: dictionaries[lang].meta.ogLocale })),
    { attr: 'name', key: 'twitter:card', content: 'summary_large_image' },
    { attr: 'name', key: 'twitter:title', content: title },
    { attr: 'name', key: 'twitter:description', content: description },
    { attr: 'name', key: 'twitter:image', content: image },
  ];

  return {
    lang: route.lang,
    title,
    canonical,
    alternates,
    meta: tags,
    jsonLd: route.name === 'home' ? personJsonLd(route.lang) : undefined,
  };
}

function personJsonLd(lang: Lang) {
  const t = dictionaries[lang];
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'David Lê',
    alternateName: 'Đạt Lê',
    url: absolute(routePath({ name: 'home', lang })),
    image: absolute(portrait),
    jobTitle: t.meta.jobTitle,
    description: t.meta.homeDescription,
    alumniOf: ['Bauhaus-Universität Weimar', 'Technische Universität Wien', 'Georgia Institute of Technology'].map(
      (name) => ({ '@type': 'CollegeOrUniversity', name }),
    ),
    knowsLanguage: ['en', 'de', 'es', 'fr', 'vi'],
    sameAs: contactLinks.map((link) => link.href),
  };
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The head as HTML, for the prerendered pages */
export function headToHtml(head: Head) {
  const lines = [
    `<title>${escapeHtml(head.title)}</title>`,
    `<link rel="canonical" href="${escapeHtml(head.canonical)}" />`,
    ...head.alternates.map(
      (alt) => `<link rel="alternate" hreflang="${alt.hreflang}" href="${escapeHtml(alt.href)}" />`,
    ),
    ...head.meta.map((tag) => `<meta ${tag.attr}="${tag.key}" content="${escapeHtml(tag.content)}" />`),
  ];
  if (head.jsonLd) {
    // `<` escaped so the JSON can't close the script element
    lines.push(`<script type="application/ld+json">${JSON.stringify(head.jsonLd).replace(/</g, '\\u003c')}</script>`);
  }
  return lines.map((line) => `    ${line}`).join('\n');
}

/** Client side: bring <html lang>, the title and the head tags in line with the route */
export function applyHead(route: Route) {
  const head = buildHead(route);
  document.documentElement.lang = head.lang;
  document.title = head.title;

  document.head
    .querySelectorAll('link[rel="canonical"], link[rel="alternate"][hreflang], meta[property^="og:"], meta[name="description"], meta[name^="twitter:"]')
    .forEach((el) => el.remove());

  const add = (tag: string, attrs: Record<string, string>) => {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value));
    document.head.append(el);
  };
  add('link', { rel: 'canonical', href: head.canonical });
  head.alternates.forEach((alt) => add('link', { rel: 'alternate', hreflang: alt.hreflang, href: alt.href }));
  head.meta.forEach((tag) => add('meta', { [tag.attr]: tag.key, content: tag.content }));
}

/** Every page in every language, for the prerender */
export function allRoutes(): Route[] {
  return LANGS.flatMap((lang): Route[] => [
    { name: 'home', lang },
    ...caseStudyIds()
      .filter((id) => caseStudyLang(id, lang) === lang)
      .map((id): Route => ({ name: 'case-study', id, lang })),
  ]);
}

/** sitemap.xml, with each page's language versions as hreflang alternates */
export function sitemapXml() {
  const urls = allRoutes().map((route) => {
    const head = buildHead(route);
    const alternates = head.alternates
      .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${escapeHtml(alt.href)}" />`)
      .join('\n');
    return `  <url>\n    <loc>${escapeHtml(head.canonical)}</loc>\n${alternates}\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}
