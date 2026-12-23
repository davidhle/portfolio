import { DEFAULT_LANG, type Lang } from '../../i18n/types';
import type { CaseStudyMeta, CaseStudyModule } from './types';

// One .mdx per case study and language, named after its project id (see
// src/data/projects.ts): `<id>.mdx` is English, `<id>.<lang>.mdx` another
// language (e.g. `hey-siri.de.mdx`, `hey-siri.es.mdx`). Images are shared:
// assets/<id>/.
// Loaded lazily so each case study is its own chunk.

/** './hey-siri.de.mdx' → { id: 'hey-siri', lang: 'de' } */
function parseFile(path: string) {
  const name = path.slice(2, -'.mdx'.length);
  const match = /^(.+)\.([a-z]{2})$/.exec(name);
  return match ? { id: match[1], lang: match[2] } : { id: name, lang: DEFAULT_LANG };
}

const key = (id: string, lang: string) => `${lang}:${id}`;

// Spanish only when enabled (src/i18n/locales.ts): __ES_ENABLED__ is a
// build-time constant, so the unused glob below and its chunks are dropped.
// import.meta.glob takes literal patterns only, hence the two spellings.
const modules = __ES_ENABLED__
  ? import.meta.glob<CaseStudyModule>('./*.mdx')
  : import.meta.glob<CaseStudyModule>(['./*.mdx', '!./*.es.mdx']);

const loaders = new Map(
  Object.entries(modules).map(([path, load]) => {
    const { id, lang } = parseFile(path);
    return [key(id, lang), load];
  }),
);
const loaded = new Map<string, CaseStudyModule>();

// Frontmatter only, bundled up front for the Work cards (tags etc.); the
// content itself stays in the lazy chunks above.
const frontmatterModules = __ES_ENABLED__
  ? import.meta.glob<CaseStudyMeta>('./*.mdx', { query: '?frontmatter', import: 'default', eager: true })
  : import.meta.glob<CaseStudyMeta>(['./*.mdx', '!./*.es.mdx'], { query: '?frontmatter', import: 'default', eager: true });

const frontmatters = new Map(
  Object.entries(frontmatterModules).map(([path, meta]) => {
    const { id, lang } = parseFile(path);
    return [key(id, lang), meta];
  }),
);

/** The language a case study is actually served in: `lang` if it has that file, else English. */
export function caseStudyLang(id: string, lang: Lang): Lang {
  return loaders.has(key(id, lang)) ? lang : DEFAULT_LANG;
}

export function getCaseStudyMeta(id: string, lang: Lang) {
  return frontmatters.get(key(id, caseStudyLang(id, lang)));
}

/** A case study exists once its English file does; other languages fall back to it. */
export function hasCaseStudy(id: string) {
  return loaders.has(key(id, DEFAULT_LANG));
}

export async function loadCaseStudy(id: string, lang: Lang) {
  const k = key(id, caseStudyLang(id, lang));
  const cached = loaded.get(k);
  if (cached) return cached;
  const load = loaders.get(k);
  if (!load) throw new Error(`No case study for "${id}"`);
  const mod = await load();
  loaded.set(k, mod);
  return mod;
}

/** Synchronous read of an already-loaded case study, or undefined. */
export function getLoadedCaseStudy(id: string, lang: Lang) {
  return loaded.get(key(id, caseStudyLang(id, lang)));
}

/** Ids of every case study (English files), for prerendering and the sitemap */
export function caseStudyIds() {
  return [...loaders.keys()].filter((k) => k.startsWith(`${DEFAULT_LANG}:`)).map((k) => k.slice(DEFAULT_LANG.length + 1));
}
