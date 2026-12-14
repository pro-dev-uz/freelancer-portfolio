import { Send, ArrowDown } from 'lucide-react';
import { useLang } from '../lib/useLang';
import { getStats } from '../data/translations';
import { tgLink } from '../data/book';

// The cover keeps the site's original look: paper, ink, one ultramarine.
export default function Cover() {
  const { lang, b } = useLang();

  return (
    <section className="cover" data-world="ink">
      <div className="cover-main">
        <h1 className="cover-title">
          {b.coverTitle} <em>{b.coverAccent}</em>
        </h1>
        <p className="cover-lede">{b.coverLede}</p>
        <div className="cover-actions">
          <a className="btn-ultra" href={tgLink()} target="_blank" rel="noopener noreferrer">
            <Send aria-hidden="true" size={18} /> {b.cta}
          </a>
          <a className="link-quiet" href="#services">
            {b.turn} <ArrowDown aria-hidden="true" size={16} />
          </a>
        </div>
      </div>
      <p className="cover-spine" aria-hidden="true">{b.spineLabel} · 2022—{new Date().getFullYear()}</p>
      <dl className="cover-stats">
        {getStats(lang).map((s) => (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
