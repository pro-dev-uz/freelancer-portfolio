import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Send } from 'lucide-react';
import { useLang } from '../lib/useLang';
import { LANGS, LANG_LABELS, localePath } from '../lib/routes';
import { chapters, tgLink } from '../data/book';

// The book's spine: one ink bar that stays put while the worlds change
// beneath it. The mobile menu is the table of contents.
export default function Spine() {
  const { lang, rest, b, to } = useLang();
  const [open, setOpen] = useState(false);
  const onHome = rest === '/';
  // in-page anchors on the home page, full links from the blog
  const anchor = (id) => (onHome ? `#${id}` : `${to('/')}#${id}`);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const langs = (
    <span className="spine-langs">
      {LANGS.map((l) => (
        <Link key={l} to={localePath(l, rest)} hrefLang={l} aria-current={l === lang ? 'true' : undefined}>
          {LANG_LABELS[l]}
        </Link>
      ))}
    </span>
  );

  return (
    <header className="spine">
      <Link to={to('/')} className="spine-logo" viewTransition>DevPro</Link>

      <nav className="spine-nav" aria-label={b.contents}>
        {chapters.map((c) => (
          <a key={c.id} href={anchor(c.id)}>{b.chapters[c.id].title}</a>
        ))}
        <Link to={to('/blog')} viewTransition>{b.blog}</Link>
      </nav>

      {langs}

      <a className="spine-cta" href={tgLink()} target="_blank" rel="noopener noreferrer">
        <Send aria-hidden="true" size={15} /> Telegram
      </a>

      <button className="spine-menu" onClick={() => setOpen(true)} aria-label={b.contents} aria-expanded={open}>
        <Menu aria-hidden="true" size={22} />
      </button>

      {open && (
        <div className="toc" role="dialog" aria-modal="true" aria-label={b.contents}>
          <div className="toc-top">
            <span className="spine-logo">DevPro</span>
            <button className="spine-menu" onClick={() => setOpen(false)} aria-label={b.close} autoFocus>
              <X aria-hidden="true" size={22} />
            </button>
          </div>
          <p className="toc-title">{b.contents}</p>
          <ol className="toc-list">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <a href={anchor(c.id)} onClick={() => setOpen(false)}>
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  {b.chapters[c.id].title}
                </a>
              </li>
            ))}
            <li>
              <Link to={to('/blog')} onClick={() => setOpen(false)}>
                <span>{String(chapters.length + 1).padStart(2, '0')}</span>
                {b.blog}
              </Link>
            </li>
          </ol>
          <div className="toc-foot">
            {langs}
            <a className="btn-ultra" href={tgLink()} target="_blank" rel="noopener noreferrer">
              <Send aria-hidden="true" size={16} /> {b.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
