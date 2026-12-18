import { Fragment } from "react";
import { GlassCard } from "../components/GlassCard";
import { StickerScatter, type ScatterPhoto } from "../components/Sticker";
import bauhaus from "../content/about/bauhaus.jpg";
import boulder from "../content/about/boulder.jpg";
import pole from "../content/about/pole.jpg";
import portraitBeach from "../content/about/portrait-beach.jpg";
import portraitWave from "../content/about/portrait-wave.jpg";
import { Rich, useT, type Dictionary } from "../i18n";

// Beside the text, `place` zigzags them top to bottom down the right column;
// below 1024px they're a row under the text, left to right, every second one
// lower (`width`). Blob outlines rotate through a/b/c.
// Alt text per language: src/i18n/<lang>.ts → about.photoAlts
const photoLayout: (Omit<ScatterPhoto, "alt"> & { altKey: keyof Dictionary["about"]["photoAlts"] })[] = [
  {
    src: portraitWave,
    altKey: "portraitWave",
    rotate: -6,
    shape: "blob-a",
    width: 0.19,
    place: { x: 0.05, y: 0, w: 0.56 },
    aspect: 728 / 1000,
  },
  {
    src: pole,
    altKey: "pole",
    rotate: 5,
    shape: "blob-b",
    width: 0.16,
    place: { x: 1, y: 0.2, w: 0.44 },
    aspect: 565 / 1000,
  },
  {
    src: portraitBeach,
    altKey: "portraitBeach",
    rotate: -2,
    shape: "blob-c",
    width: 0.18,
    place: { x: 0.2, y: 0.5, w: 0.5 },
    aspect: 675 / 1000,
  },
  {
    src: boulder,
    altKey: "boulder",
    rotate: 6,
    shape: "blob-a",
    width: 0.17,
    place: { x: 0.95, y: 0.76, w: 0.46 },
    aspect: 616 / 1000,
  },
  {
    src: bauhaus,
    altKey: "bauhaus",
    rotate: -4,
    shape: "blob-b",
    width: 0.2,
    place: { x: 0.1, y: 1, w: 0.54 },
    aspect: 800 / 1000,
  },
];

export function About() {
  const t = useT();
  const photos = photoLayout.map(({ altKey, ...photo }) => ({ ...photo, alt: t.about.photoAlts[altKey] }));

  return (
    <GlassCard as="section" id="about" className="section about">
      <h2>{t.about.heading}</h2>

      <div className="about__body">
        <div className="about__text">
          {t.about.blocks.map((block) => (
            <Fragment key={block.heading}>
              <h3>{block.heading}</h3>
              <p>
                <Rich text={block.text} />
              </p>
            </Fragment>
          ))}

          <h3>{t.about.alsoFoundHeading}</h3>
          <ul>
            {t.about.alsoFound.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <StickerScatter photos={photos} free className="about__photos" />
      </div>
    </GlassCard>
  );
}
