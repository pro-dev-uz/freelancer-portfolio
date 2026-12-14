import { ArrowUp, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { getNavLinks } from '../data/translations';
import Magnetic from './ui/Magnetic';

const BLOG_LABEL = { uz: 'Blog', ru: 'Блог', en: 'Blog' };
const TPL_LABEL = { uz: 'Shablonlar', ru: 'Шаблоны', en: 'Templates' };

// Footer continues the ink panel — giant cropped ghost wordmark below.
export default function Footer() {
  const { lang, rest, to, t } = useLanguage();
  const navLinks = getNavLinks(lang);
  const isHome = rest === '/';
  const sec = (href) => (isHome ? href : `${to('/')}${href}`);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="ink-panel relative overflow-hidden border-t border-invert-line">
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <span className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-invert-ink">
              <Code2 className="h-5 w-5 text-invert-bg" />
            </span>
            <span className="font-display text-base font-bold text-invert-ink">
              DevPro<span className="text-accent">®</span>
            </span>
          </span>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={sec(link.href)}
                className="u-draw mono-label text-invert-muted hover:text-invert-ink"
              >
                {link.label}
              </a>
            ))}
            <Link to={to('/blog')} className="u-draw mono-label text-invert-muted hover:text-invert-ink">
              {BLOG_LABEL[lang] || BLOG_LABEL.uz}
            </Link>
            <Link to={to('/shablonlar')} className="u-draw mono-label text-invert-muted hover:text-invert-ink">
              {TPL_LABEL[lang] || TPL_LABEL.uz}
            </Link>
          </nav>

          <Magnetic>
            <button
              onClick={scrollToTop}
              data-cursor
              className="flex h-10 w-10 items-center justify-center rounded-full border border-invert-line text-invert-muted transition-colors duration-300 hover:border-accent hover:text-accent"
              aria-label="Scroll to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </Magnetic>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-invert-line pt-6 sm:flex-row">
          <p className="mono-label text-invert-muted">
            © {new Date().getFullYear()} DEVPRO — {t('footer.rights')}
          </p>
          <p className="mono-label text-invert-muted">41.31°N 69.24°E / UZ</p>
        </div>
      </div>

      {/* ghost wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none text-center font-display font-bold uppercase leading-[0.72] tracking-tight text-outline-invert opacity-[0.14]"
        style={{ fontSize: 'clamp(4rem, 17vw, 15rem)', marginBottom: '-0.18em' }}
      >
        DevPro
      </div>
    </footer>
  );
}
