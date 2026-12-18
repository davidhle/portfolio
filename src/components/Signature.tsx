import { useLang, useT } from '../i18n';
import { goHome, handleLinkClick, homePath } from '../router';
import './Signature.css';

// "David Lê" signature sticker — the way back to the one-pager from a case
// study. Placeholder lettering until the calligraphy PNG (same style as the
// hero name) exists; swap the text for an <img> with alt="David Lê".
export function Signature() {
  const t = useT();
  const lang = useLang();
  return (
    <a
      href={`${homePath(lang)}#work`}
      className="signature"
      aria-label={t.caseStudy.signatureLabel}
      onClick={(event) => handleLinkClick(event, goHome)}
    >
      David Lê
    </a>
  );
}
