import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { getTemplate, templatesUi } from '../data/templates';
import { telegramUsername } from '../data/translations';
import TemplateLanding from '../components/TemplateLanding';
import NotFound from './NotFound';

// A template shown as a real one-page site, with a DevPro bar on top of it.
export default function TemplateDemo() {
  const { id } = useParams();
  const t = getTemplate(id);
  if (!t) return <NotFound />;
  const ui = templatesUi.uz;

  return (
    <>
      <TemplateLanding t={t} />
      <div className="tpl-bar" role="region" aria-label="DevPro">
        <Link to="/shablonlar" className="tpl-bar-back">
          <ArrowLeft size={15} aria-hidden="true" /> {ui.back}
        </Link>
        <span className="tpl-bar-note">{ui.demo}</span>
        <a
          className="tpl-bar-order"
          href={`https://t.me/${telegramUsername}?text=${encodeURIComponent(ui.orderText(t.name.uz))}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Send size={14} aria-hidden="true" /> {ui.order}
        </a>
      </div>
    </>
  );
}
