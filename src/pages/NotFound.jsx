import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const UI = {
  uz: { text: 'Bu manzilda sahifa yo‘q.', home: 'Bosh sahifaga qaytish' },
  ru: { text: 'По этому адресу страницы нет.', home: 'На главную' },
  en: { text: 'There is no page at this address.', home: 'Back to the home page' },
};

export default function NotFound() {
  const { lang, to } = useLanguage();
  const ui = UI[lang] || UI.uz;
  return (
    <section className="relative flex min-h-[70svh] items-center pt-28 pb-24">
      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        <h1 className="font-display text-[clamp(4rem,14vw,9rem)] font-bold leading-none tracking-tight text-outline">404</h1>
        <p className="mt-6 text-base text-muted sm:text-lg">{ui.text}</p>
        <Link to={to('/')} data-cursor className="mono-label mt-8 inline-flex items-center gap-2 text-accent">
          ← {ui.home}
        </Link>
      </div>
    </section>
  );
}
