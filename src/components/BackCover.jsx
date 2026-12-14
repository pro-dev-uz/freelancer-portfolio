import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { useLang } from '../lib/useLang';
import { chapters, tgLink } from '../data/book';
import { telegramBotUrl, instagramUrl, telegramUsername } from '../data/translations';

// The back cover closes every page: one last call, then the fine print.
export default function BackCover() {
  const { rest, b, t, to } = useLang();
  const anchor = (id) => (rest === '/' ? `#${id}` : `${to('/')}#${id}`);
  return (
    <footer className="back">
      <p className="back-title">{b.backTitle} <em>{b.backAccent}</em></p>
      <a className="btn-ultra" href={tgLink()} target="_blank" rel="noopener noreferrer">
        <Send aria-hidden="true" size={18} /> {b.cta}
      </a>
      <div className="back-cols">
        <nav aria-label={b.contents}>
          {chapters.map((c) => <a key={c.id} href={anchor(c.id)}>{b.chapters[c.id].title}</a>)}
          <Link to={to('/blog')}>{b.blog}</Link>
        </nav>
        <nav aria-label={t('nav.contact')}>
          <a href={tgLink()} target="_blank" rel="noopener noreferrer">Telegram @{telegramUsername}</a>
          <a href={telegramBotUrl} target="_blank" rel="noopener noreferrer">@devproo_bot</a>
          <a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
        </nav>
      </div>
      <p className="back-fine">© {new Date().getFullYear()} DevPro · Toshkent · {t('footer.rights')}</p>
    </footer>
  );
}
