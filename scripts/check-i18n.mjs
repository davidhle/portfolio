// npm run check:i18n — fails (exit 1) when the languages drift apart:
//   1. a dictionary (src/i18n/<lang>.ts) has different keys, or a different
//      number of list items, than English (en.ts)
//   2. a case study lacks its counterpart in another language
//      (src/content/case-studies/<id>.mdx ↔ <id>.<lang>.mdx)
//   3. two versions of a case study have a different number of ## headings
//      (the language switch keeps the reading position by heading)
//   4. two versions of a case study have different frontmatter keys
//      (including the at-a-glance `summary` fields)
//   5. a case study title contains ß (the title font has no such glyph)
// Every language in ALL_LANGS (src/i18n/locales.ts) is checked. Problems in
// an enabled language (ENABLED_LOCALES) fail the check; in a disabled one
// (e.g. Spanish before it goes live) they're printed as warnings only.
// Runs before every build (see package.json).
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { runnerImport } from 'vite';
import { parse } from 'yaml';

const root = new URL('..', import.meta.url).pathname;
const errors = [];
const warnings = [];

// Loaded through Vite, so the TypeScript sources import as-is
const load = async (file) => (await runnerImport(join(root, file), { configFile: false })).module;
const { ALL_LANGS, ENABLED_LOCALES } = await load('src/i18n/locales.ts');
const DEFAULT_LANG = 'en';
const others = ALL_LANGS.filter((lang) => lang !== DEFAULT_LANG);
const enabled = (lang) => ENABLED_LOCALES.includes(lang);

/** A problem in `lang`'s files: an error if it's enabled, a warning if not */
function report(lang, message) {
  (enabled(lang) ? errors : warnings).push(enabled(lang) ? message : `${message} [${lang} disabled]`);
}

// 1. Dictionaries: each src/i18n/<lang>.ts exports a const named after its language
const dictionaries = {};
for (const lang of ALL_LANGS) dictionaries[lang] = (await load(`src/i18n/${lang}.ts`))[lang];

function compareShape(base, other, lang, path = '') {
  if (Array.isArray(base)) {
    if (!Array.isArray(other)) return report(lang, `${lang}.ts: ${path} should be a list`);
    if (base.length !== other.length) {
      report(lang, `${lang}.ts: ${path} has ${other.length} items, ${DEFAULT_LANG}.ts has ${base.length}`);
    }
    base.slice(0, other.length).forEach((item, i) => compareShape(item, other[i], lang, `${path}[${i}]`));
    return;
  }
  if (base && typeof base === 'object') {
    if (!other || typeof other !== 'object') return report(lang, `${lang}.ts: ${path} should be an object`);
    for (const key of Object.keys(base)) {
      if (!(key in other)) report(lang, `${lang}.ts: missing key ${path}${path ? '.' : ''}${key}`);
      else compareShape(base[key], other[key], lang, `${path}${path ? '.' : ''}${key}`);
    }
    for (const key of Object.keys(other)) {
      if (!(key in base)) report(lang, `${lang}.ts: extra key ${path}${path ? '.' : ''}${key} (not in ${DEFAULT_LANG}.ts)`);
    }
    return;
  }
  if (typeof base !== typeof other) report(lang, `${lang}.ts: ${path} should be a ${typeof base}`);
}

for (const lang of others) compareShape(dictionaries[DEFAULT_LANG], dictionaries[lang], lang);

// 2–4. Case studies
const dir = join(root, 'src/content/case-studies');
const files = (await readdir(dir)).filter((file) => file.endsWith('.mdx'));
const byId = new Map();
for (const file of files) {
  const match = /^(.+?)(?:\.([a-z]{2}))?\.mdx$/.exec(file);
  const [, id, lang = DEFAULT_LANG] = match;
  if (!ALL_LANGS.includes(lang)) {
    errors.push(`${file}: unknown language "${lang}" (known: ${ALL_LANGS.join(', ')})`);
    continue;
  }
  if (!byId.has(id)) byId.set(id, new Map());
  byId.get(id).set(lang, file);
}

async function inspect(file) {
  const source = await readFile(join(dir, file), 'utf8');
  const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source);
  let inFence = false;
  let h2 = 0;
  for (const line of source.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    else if (!inFence && /^## /.test(line)) h2++;
  }
  return { h2, frontmatter: front ? (parse(front[1]) ?? {}) : {} };
}

/** Fields that may legitimately exist in one language only */
const PER_LANGUAGE_KEYS = new Set(['titleLang']);

/** Frontmatter keys, one level into objects (summary.problem etc.) */
function keysOf(frontmatter) {
  return Object.entries(frontmatter)
    .filter(([key]) => !PER_LANGUAGE_KEYS.has(key))
    .flatMap(([key, value]) =>
      value && typeof value === 'object' && !Array.isArray(value) ? [key, ...Object.keys(value).map((k) => `${key}.${k}`)] : [key],
    )
    .sort();
}

// Case study titles are set in Patriot (the h1 face), which has no ß/ẞ:
// it would fall back to another font mid-word. Write "ss" instead.
for (const [, versions] of byId) {
  for (const [lang, file] of versions) {
    const { frontmatter } = await inspect(file);
    if (/[ßẞ]/.test(frontmatter.title ?? '')) report(lang, `${file}: title contains ß, which the title font (Patriot) lacks; write "ss"`);
  }
}

for (const [id, versions] of [...byId].sort()) {
  for (const lang of ALL_LANGS) {
    if (!versions.has(lang)) {
      const expected = lang === DEFAULT_LANG ? `${id}.mdx` : `${id}.${lang}.mdx`;
      report(lang, `case study "${id}": missing ${expected}`);
    }
  }
  const base = versions.get(DEFAULT_LANG);
  if (!base) continue;
  const reference = await inspect(base);
  for (const [lang, file] of versions) {
    if (lang === DEFAULT_LANG) continue;
    const other = await inspect(file);
    if (other.h2 !== reference.h2) {
      report(lang, `case study "${id}": ${file} has ${other.h2} "##" headings, ${base} has ${reference.h2}`);
    }
    const a = keysOf(reference.frontmatter);
    const b = keysOf(other.frontmatter);
    const missing = a.filter((k) => !b.includes(k));
    const extra = b.filter((k) => !a.includes(k));
    if (missing.length) report(lang, `case study "${id}": ${file} frontmatter lacks ${missing.join(', ')}`);
    if (extra.length) report(lang, `case study "${id}": ${file} frontmatter has extra ${extra.join(', ')}`);
  }
}

const disabled = ALL_LANGS.filter((lang) => !enabled(lang));
if (warnings.length) {
  console.warn(`check:i18n — ${warnings.length} warning${warnings.length > 1 ? 's' : ''} in disabled languages (not failing):`);
  for (const warning of warnings) console.warn(`  ! ${warning}`);
}

if (errors.length) {
  console.error(`check:i18n — ${errors.length} problem${errors.length > 1 ? 's' : ''}:`);
  for (const error of errors) console.error(`  ✗ ${error}`);
  process.exit(1);
}
const note = disabled.length ? `; checked but disabled: ${disabled.join(', ')}${warnings.length ? '' : ', no issues'}` : '';
console.log(`check:i18n — OK (${ENABLED_LOCALES.join(', ')}; ${byId.size} case studies${note})`);
