import { useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { useLang } from '../lib/useLang';
import { templates, tgLink } from '../data/book';

// A miniature first screen of a style, drawn in CSS (see .thumb.t-* rules).
const Thumb = ({ tpl }) => (
  <span className={`thumb t-${tpl.id}`} aria-hidden="true">
    <b>{tpl.word}</b><i /><u />
  </span>
);

const Chips = ({ palette }) => (
  <span className="chips" aria-hidden="true">
    {palette.map((c) => <span key={c} style={{ background: c }} />)}
  </span>
);

// 06 — Templates: ten ready styles; a card opens larger with an order link.
export default function Templates() {
  const { lang, b } = useLang();
  const dialog = useRef(null);
  const [tpl, setTpl] = useState(templates[0]);

  const show = (t) => {
    setTpl(t);
    dialog.current?.showModal();
  };

  return (
    <div className="world w-ink">
      <ul className="tpl-grid">
        {templates.map((t, i) => (
          <li key={t.id}>
            <button className="tpl" onClick={() => show(t)}>
              <Thumb tpl={t} />
              <span className="tpl-row">
                <span className="tpl-name">{String(i + 1).padStart(2, '0')} {t.name}</span>
                <Chips palette={t.palette} />
              </span>
              <span className="tpl-fit">{t.fit[lang]}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog className="tpl-dialog" ref={dialog} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <button className="tpl-close" onClick={() => dialog.current.close()} aria-label={b.close}>
          <X aria-hidden="true" size={22} />
        </button>
        <Thumb tpl={tpl} />
        <div className="tpl-info">
          <h3>{tpl.name}</h3>
          <Chips palette={tpl.palette} />
          <p><strong>{b.fits}:</strong> {tpl.fit[lang]}</p>
          <a className="btn-ultra" href={tgLink(b.orderText(tpl.name))} target="_blank" rel="noopener noreferrer">
            {b.orderStyle} <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </dialog>
    </div>
  );
}
