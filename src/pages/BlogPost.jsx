import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { useLang } from '../lib/useLang';
import { getPost, getPosts } from '../data/blog';
import { tgLink } from '../data/book';
import NotFound from './NotFound';

const UI = {
  uz: { back: 'Blog', short: 'Qisqa javob', faq: "Ko'p beriladigan savollar", more: 'Yana o‘qing', ctaTitle: 'Loyihangizni muhokama qilamizmi?', ctaSub: 'Bepul maslahat va narx taklifi, odatda bir soat ichida javob beramiz.' },
  ru: { back: 'Блог', short: 'Короткий ответ', faq: 'Частые вопросы', more: 'Читайте также', ctaTitle: 'Обсудим ваш проект?', ctaSub: 'Бесплатная консультация и расчёт цены, обычно отвечаем в течение часа.' },
  en: { back: 'Blog', short: 'Short answer', faq: 'Frequently asked questions', more: 'Read next', ctaTitle: 'Shall we talk about your project?', ctaSub: 'Free consultation and a quote; we usually answer within an hour.' },
};

export default function BlogPost() {
  const { slug } = useParams();
  const { lang, b, to } = useLang();
  const ui = UI[lang];
  const post = getPost(slug, lang);
  if (!post) return <NotFound />;

  const others = getPosts(lang).filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="read">
      <Link className="link-quiet" to={to('/blog')} viewTransition>
        <ArrowLeft aria-hidden="true" size={16} /> {ui.back}
      </Link>
      <h1 className="read-title is-post">{post.title}</h1>
      <p className="post-meta"><time dateTime={post.date}>{post.date}</time> · {post.read} · {post.tags.join(', ')}</p>
      <p className="read-lede">{post.excerpt}</p>

      {post.tldr && (
        <aside className="tldr">
          <h2>{ui.short}</h2>
          <p>{post.tldr}</p>
        </aside>
      )}

      <div className="prose">
        {post.body.map((block) => (
          <section key={block.h}>
            <h2>{block.h}</h2>
            {block.p.map((para) => <p key={para.slice(0, 40)}>{para}</p>)}
          </section>
        ))}

        {post.faq && (
          <section>
            <h2>{ui.faq}</h2>
            {post.faq.map((f) => (
              <div key={f.q}>
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </section>
        )}
      </div>

      <aside className="read-cta">
        <h2>{ui.ctaTitle}</h2>
        <p>{ui.ctaSub}</p>
        <a className="btn-ultra" href={tgLink()} target="_blank" rel="noopener noreferrer">
          <Send aria-hidden="true" size={18} /> {b.cta}
        </a>
      </aside>

      <nav className="read-more" aria-label={ui.more}>
        <h2>{ui.more}</h2>
        <ol className="post-list">
          {others.map((p) => (
            <li key={p.slug}>
              <Link to={to(`/blog/${p.slug}`)} viewTransition>
                <h3>{p.title}</h3>
                <p className="post-meta">{p.read}</p>
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </article>
  );
}
