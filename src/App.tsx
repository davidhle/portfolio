import { useEffect, useState } from 'react';
import { CaseStudyOutline, OUTLINE_DOCKED_QUERY } from './components/CaseStudyOutline';
import { LanguageHint } from './components/LanguageHint';
import { LanguageSwitch } from './components/LanguageSwitch';
import { SideNav } from './components/SideNav';
import { StickerDefs } from './components/Sticker';
import { ThemeToggle } from './components/ThemeToggle';
import { CaseStudyPage } from './case-study/CaseStudyPage';
import { getLoadedCaseStudy } from './content/case-studies';
import { applyHead } from './head';
import { LangProvider } from './i18n';
import { useRoute } from './router';
import { About } from './sections/About';
import { CV } from './sections/CV';
import { Hero } from './sections/Hero';
import { Work } from './sections/Work';
import './sections/sections.css';

export default function App() {
  const route = useRoute();
  // The router loads a case study's chunk before switching to it
  const study = route.name === 'case-study' ? getLoadedCaseStudy(route.id, route.lang) : undefined;
  // Shared by the outline and the column that makes room for it. Starts open
  // where it can dock beside the content (null = let CSS decide, as in the
  // prerendered HTML, until hydrated); stays as the reader left it between
  // case studies.
  const [outlineOpen, setOutlineOpen] = useState<boolean | null>(null);
  useEffect(() => {
    setOutlineOpen((open) => open ?? window.matchMedia(OUTLINE_DOCKED_QUERY).matches);
  }, []);

  // <html lang>, title and meta tags follow the route (the prerender writes the same ones)
  useEffect(() => {
    applyHead(route);
  }, [route]);

  return (
    <LangProvider value={route.lang}>
      <SideNav inCaseStudy={Boolean(study)} />
      <div className="top-controls">
        <LanguageSwitch />
        <ThemeToggle />
      </div>
      <StickerDefs />
      {route.name === 'case-study' && study ? (
        <>
          <CaseStudyPage key={`${route.lang}:${route.id}`} id={route.id} study={study} outlineOpen={outlineOpen} />
          <CaseStudyOutline
            title={study.frontmatter.title}
            headings={study.headings}
            open={outlineOpen}
            onOpenChange={setOutlineOpen}
          />
        </>
      ) : (
        <main className="page">
          <Hero />
          <About />
          <Work />
          <CV />
        </main>
      )}
      <LanguageHint />
    </LangProvider>
  );
}
