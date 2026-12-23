import type { Dictionary, Lang } from '../i18n';

/** Project ids; each one's card title and tagline live in the dictionaries (src/i18n/<lang>.ts → projects) */
export type ProjectId = keyof Dictionary['projects'];

export interface Project {
  /** Also the case study's file names: src/content/case-studies/<id>.mdx, <id>.de.mdx (and its assets/<id>/ folder) */
  id: ProjectId;
  /** The title's language when it's the same in every language (e.g. an English title on German pages) */
  titleLang?: Lang;
  /** No case study page yet — card renders in a muted, inert state. */
  comingSoon?: boolean;
  /**
   * Work card thumbnail that changes with the portfolio theme. Filenames in
   * assets/<id>/, one per theme. A `coverImage` in the case study's
   * frontmatter wins over this, so leave that out when using it.
   */
  cover?: { light: string; dark: string };
}

// Work grid order (most recent first, regardless of status), also the case studies' prev/next order
export const projects: Project[] = [
  {
    id: 'dabble',
    // Inverted on purpose: Dabble's own default (dark) stands out against the
    // light portfolio, and vice versa.
    cover: { light: 'dabble-thumbnail-dark.png', dark: 'dabble-thumbnail-light.png' },
  },
  { id: 'choreomapper' },
  { id: 'hey-siri', titleLang: 'en' },
  { id: 'arobot' },
];
