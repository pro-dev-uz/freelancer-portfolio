import { Link } from 'react-router-dom';
import { useLang } from '../lib/useLang';
import { getPosts } from '../data/blog';
import { blogMeta } from '../data/meta';

export default function BlogIndex() {
  const { lang, to } = useLang();
  const meta = blogMeta[lang];
  return (
    <section className="read">
      <h1 className="read-title">{meta.title.split(' — ')[0]}</h1>
      <p className="read-lede">{meta.description}</p>
      <ol className="post-list">
        {getPosts(lang).map((p) => (
          <li key={p.slug}>
            <Link to={to(`/blog/${p.slug}`)} viewTransition>
              <h2>{p.title}</h2>
              <p>{p.excerpt}</p>
              <p className="post-meta"><time dateTime={p.date}>{p.date}</time> · {p.read} · {p.tags.join(', ')}</p>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
