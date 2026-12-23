import type { MouseEvent } from 'react';
import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { hasCaseStudy, loadCaseStudy } from './content/case-studies';
import { DEFAULT_LANG, isLang, langPrefix, type Lang } from './i18n';

// Two views only — the one-pager and a case study — so a few lines of
// History API beat pulling in a router dependency. The language comes from
// the URL: English at the root (/, /work/<id>), every other enabled
// language under its prefix (/de/, /de/work/<id>, /es/…; see
// src/i18n/locales.ts). Never redirected by browser language.
//
// SSR-safe: nothing here touches window/document at import time outside the
// `isBrowser` guards, so the prerender (src/entry-server.tsx) can import it.
export type Route = { name: 'home'; lang: Lang } | { name: 'case-study'; id: string; lang: Lang };

const isBrowser = typeof window !== 'undefined';

/** The one-pager's path: '/', '/de/' or '/es/' */
export function homePath(lang: Lang) {
  return `${langPrefix(lang)}/`;
}

export function caseStudyPath(id: string, lang: Lang) {
  return `${langPrefix(lang)}/work/${id}`;
}

/** The canonical path of a route (what it's prerendered at) */
export function routePath(route: Route) {
  return route.name === 'home' ? homePath(route.lang) : caseStudyPath(route.id, route.lang);
}

/** The same view in another language */
export function translateRoute(route: Route, lang: Lang): Route {
  return { ...route, lang };
}

export function parseRoute(pathname: string): Route {
  const prefixed = /^\/([a-z]{2})(\/.*)?$/.exec(pathname);
  const lang = prefixed && isLang(prefixed[1]) && prefixed[1] !== DEFAULT_LANG ? prefixed[1] : DEFAULT_LANG;
  const rest = lang === DEFAULT_LANG ? pathname : (prefixed?.[2] ?? '/');
  const match = /^\/work\/([\w-]+)\/?$/.exec(rest);
  return match && hasCaseStudy(match[1]) ? { name: 'case-study', id: match[1], lang } : { name: 'home', lang };
}

function sameRoute(a: Route, b: Route) {
  if (a.lang !== b.lang) return false;
  return a.name === 'home' ? b.name === 'home' : b.name === 'case-study' && a.id === b.id;
}

let current: Route = isBrowser ? parseRoute(window.location.pathname) : { name: 'home', lang: DEFAULT_LANG };

/** Prerender only: the route to render, before calling renderToString */
export function setServerRoute(route: Route) {
  current = route;
}

export function getRoute() {
  return current;
}

/** Resolves once the view for the initial URL can render (its case study chunk, if any). */
export const initialRouteReady: Promise<unknown> =
  current.name === 'case-study'
    ? loadCaseStudy(current.id, current.lang).catch(() => (current = { name: 'home', lang: current.lang }))
    : Promise.resolve();

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const snapshot = () => current;

export function useRoute() {
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}

function setRoute(route: Route) {
  flushSync(() => {
    current = route;
    listeners.forEach((listener) => listener());
  });
}

if (isBrowser) {
  // Scroll positions are stored per history entry and restored by hand, since
  // the browser's own restoration runs before the new view has rendered.
  history.scrollRestoration = 'manual';
}

function rememberScroll() {
  history.replaceState({ ...history.state, scrollY: window.scrollY }, '');
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Swap views inside a View Transition (the "page turn"): the clicked Work
 * card and the case study header share a `view-transition-name`, so the
 * card morphs into the header and back. `direction` is exposed as
 * `html[data-page-turn]` for direction-aware CSS (e.g. the later page curl).
 */
async function show(route: Route, direction: 'forward' | 'back', scrollTarget: number | string) {
  // Load the case study before the transition starts, so the page isn't
  // frozen on the old snapshot while its chunk downloads.
  if (route.name === 'case-study') await loadCaseStudy(route.id, route.lang);

  const update = () => {
    setRoute(route);
    const top =
      typeof scrollTarget === 'number'
        ? scrollTarget
        : (document.getElementById(scrollTarget)?.getBoundingClientRect().top ?? 0) + window.scrollY;
    window.scrollTo({ top, behavior: 'instant' });
  };

  if (!document.startViewTransition || prefersReducedMotion()) {
    update();
    return;
  }

  const root = document.documentElement;
  root.dataset.pageTurn = direction;
  const transition = document.startViewTransition(update);
  transition.finished.finally(() => delete root.dataset.pageTurn);
}

/** Go to `path` (optionally with a #hash to land on) via the page-turn transition. */
export function navigate(path: string) {
  const url = new URL(path, window.location.href);
  const route = parseRoute(url.pathname);
  if (sameRoute(route, current)) {
    if (url.hash) document.getElementById(url.hash.slice(1))?.scrollIntoView();
    return;
  }
  if (sameRoute(translateRoute(route, current.lang), current)) {
    void switchLanguage(route.lang);
    return;
  }

  rememberScroll();
  // Marks entries opened from the one-pager, so goHome() can step back to them
  history.pushState({ fromHome: current.name === 'home' }, '', url);
  void show(route, route.name === 'case-study' ? 'forward' : 'back', url.hash.slice(1) || 0);
}

/**
 * Leave the case study for the one-pager. Steps back through history when
 * the reader came from there (so the Work section's scroll position comes
 * back with it); otherwise — e.g. a direct link — pushes the home page.
 */
export function goHome() {
  if (history.state?.fromHome) {
    rememberScroll();
    history.back();
  } else {
    navigate(`${homePath(current.lang)}#work`);
  }
}

// Language switching keeps the reader's place. The two languages' pages
// have the same structure (same sections, same number of headings — see
// `npm run check:i18n`), so the place is remembered as "the Nth heading or
// section, plus how far past its top", which survives the text changing
// length. Falls back to the top.
const ANCHORS = 'main :is(section[id], header[id], h2[id], h3[id])';

function readingPosition() {
  // The anchor nearest the top of the viewport (above or just below it), so
  // the text the reader is looking at moves as little as possible
  const anchors = [...document.querySelectorAll<HTMLElement>(ANCHORS)];
  let index = -1;
  let best = Infinity;
  anchors.forEach((el, i) => {
    const distance = Math.abs(el.getBoundingClientRect().top);
    if (distance < best && el.getBoundingClientRect().top < window.innerHeight / 2) {
      best = distance;
      index = i;
    }
  });
  if (index < 0) return { index, offset: window.scrollY };
  return { index, offset: -anchors[index].getBoundingClientRect().top };
}

function restoreReadingPosition({ index, offset }: { index: number; offset: number }) {
  const anchor = index >= 0 ? document.querySelectorAll<HTMLElement>(ANCHORS)[index] : undefined;
  const top = anchor ? anchor.getBoundingClientRect().top + window.scrollY + offset : offset;
  window.scrollTo({ top, behavior: 'instant' });
}

/** Same view in `lang`, at the same reading position — no page turn. */
export async function switchLanguage(lang: Lang) {
  if (lang === current.lang) return;
  const route = translateRoute(current, lang);
  if (route.name === 'case-study') await loadCaseStudy(route.id, lang);
  const position = readingPosition();
  rememberScroll();
  history.pushState({ fromHome: false }, '', `${routePath(route)}${window.location.hash}`);
  setRoute(route);
  restoreReadingPosition(position);
}

if (isBrowser) {
  window.addEventListener('popstate', () => {
    const route = parseRoute(window.location.pathname);
    // Hash-only history entries (in-page anchors) don't change the view
    if (sameRoute(route, current)) return;
    if (sameRoute(translateRoute(route, current.lang), current)) {
      // Back/forward across a language switch: no page turn
      const scrollY = history.state?.scrollY;
      void (route.name === 'case-study' ? loadCaseStudy(route.id, route.lang) : Promise.resolve()).then(() => {
        const position = readingPosition();
        setRoute(route);
        if (typeof scrollY === 'number') window.scrollTo({ top: scrollY, behavior: 'instant' });
        else restoreReadingPosition(position);
      });
      return;
    }
    const direction = route.name === 'case-study' ? 'forward' : 'back';
    void show(route, direction, history.state?.scrollY ?? 0);
  });
}

/** onClick for internal <a> links: plain left-clicks navigate in-app; modified clicks open normally. */
export function handleLinkClick(
  event: MouseEvent<HTMLAnchorElement>,
  onNavigate: (href: string) => void = navigate,
) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  onNavigate(event.currentTarget.getAttribute('href') ?? '/');
}

/** Shared `view-transition-name` for a project's Work card and its case study header. */
export function pageTurnName(id: string) {
  return `project-${id}`;
}
