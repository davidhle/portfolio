import type { MDXContent } from 'mdx/types';

/** Frontmatter block at the top of each case study's .mdx file */
export interface CaseStudyMeta {
  title: string;
  subtitle?: string;
  tags?: string[];
  /** Teammates on a group project, by name; leave out for solo work. Listed in the header before Affiliations. */
  collaborators?: string[];
  /** Supervisors / course leads, by name */
  supervisors?: string[];
  affiliations?: string;
  location?: string;
  /** When it ran, written out per language: "Sep 2022 – Apr 2025" / "Sep. 2022 – Apr. 2025", "Sep 2026 – present" / "seit Sep. 2026" */
  period?: string;
  /** Language of `title` when it differs from the page's (e.g. "en" for an English title on the German page) */
  titleLang?: string;
  /** Filename in assets/<id>/ — the Work card's thumbnail. Without one, the card shows a placeholder pattern. */
  coverImage?: string;
  /**
   * "under-construction": real copy/media, but not finished — the card gets a
   * caution ribbon and the page a banner; both stay fully usable. Omitted =
   * "published". (Distinct from a project's `comingSoon`, which means no page at all.)
   */
  status?: CaseStudyStatus;
  /** "At a glance" block at the top of the page: 1–2 sentences per field */
  summary?: CaseStudySummary;
}

export interface CaseStudySummary {
  problem: string;
  role: string;
  methods: string;
  decisions: string;
  outcome: string;
}

export type CaseStudyStatus = 'published' | 'under-construction';

export function isUnderConstruction(meta: Pick<CaseStudyMeta, 'status'> | undefined) {
  return meta?.status === 'under-construction';
}

/** An outline entry, generated from the file's ## / ### headings at build time */
export interface OutlineHeading {
  depth: 2 | 3;
  text: string;
  id: string;
}

export interface CaseStudyModule {
  default: MDXContent;
  frontmatter: CaseStudyMeta;
  headings: OutlineHeading[];
}
