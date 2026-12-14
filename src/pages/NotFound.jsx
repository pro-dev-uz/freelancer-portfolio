import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLang } from '../lib/useLang';

export default function NotFound() {
  const { b, to } = useLang();
  return (
    <section className="read">
      <h1 className="read-title">404</h1>
      <p className="read-lede">{b.notFound}</p>
      <Link className="link-quiet" to={to('/')}>
        <ArrowLeft aria-hidden="true" size={16} /> {b.home}
      </Link>
    </section>
  );
}
