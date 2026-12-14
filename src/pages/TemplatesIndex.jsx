import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { templates, templatesUi } from '../data/templates';
import { telegramUsername } from '../data/translations';
import { RevealLines, Reveal } from '../components/ui/Reveal';
import { TemplateHero, tplVars } from '../components/TemplateLanding';

// Scale the 1280px-wide hero to whatever width the card has.
function Preview({ t }) {
  const box = useRef(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => el.style.setProperty('--s', e.contentRect.width / 1280));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div className="tpl-preview" ref={box} aria-hidden="true">
      <div className="tpl-preview-inner tl" style={tplVars(t)} inert>
        <TemplateHero t={t} />
      </div>
    </div>
  );
}

export default function TemplatesIndex() {
  const { lang } = useLanguage();
  const ui = templatesUi[lang] || templatesUi.uz;

  return (
    <section className="relative pt-32 pb-24 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 sm:mb-20">
          <Reveal className="flex items-center gap-3">
            <span className="mono-label text-accent">★</span>
            <span className="h-px w-10 origin-left bg-line-strong" />
            <span className="mono-label text-muted">{ui.title}</span>
          </Reveal>
          <RevealLines
            as="h1"
            lines={[ui.title, ui.accent]}
            delay={0.1}
            className="font-display font-bold uppercase leading-[1.06] tracking-tight mt-5 text-[clamp(2.2rem,6vw,4.5rem)]"
          />
          <Reveal delay={0.3} className="mt-5 max-w-2xl">
            <p className="text-sm sm:text-base leading-relaxed text-muted">{ui.sub}</p>
          </Reveal>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {templates.map((t, i) => {
            const name = t.name[lang] || t.name.uz;
            return (
              <Reveal key={t.id} delay={(i % 3) * 0.06}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl hairline bg-card">
                  {/* the miniature has its own links, so the card link sits over it, not around it */}
                  <div className="relative overflow-hidden hairline-b">
                    <div className="transition-transform duration-700 group-hover:scale-[1.03]">
                      <Preview t={t} />
                    </div>
                    <Link to={`/shablonlar/${t.id}`} data-cursor className="absolute inset-0" aria-label={`${ui.open}: ${name}`} />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <div>
                      <h2 className="font-display text-base font-bold uppercase tracking-tight text-ink">
                        <span className="mr-2 text-accent">{String(i + 1).padStart(2, '0')}</span>{name}
                      </h2>
                      {t.basedOn && (
                        <a href={`https://${t.basedOn}`} target="_blank" rel="noopener noreferrer" className="mono-label mt-1.5 inline-block text-muted hover:text-accent">
                          {ui.basedOn}: {t.basedOn} ↗
                        </a>
                      )}
                    </div>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{t.fit[lang] || t.fit.uz}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 hairline-t pt-4">
                      <Link to={`/shablonlar/${t.id}`} data-cursor className="mono-label text-ink hover:text-accent">
                        {ui.open} →
                      </Link>
                      <a
                        href={`https://t.me/${telegramUsername}?text=${encodeURIComponent(ui.orderText(name))}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor
                        className="mono-label rounded-full bg-accent px-4 py-2 text-white transition-transform duration-300 hover:scale-[1.03]"
                      >
                        {ui.order}
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-12">
          <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-muted">{ui.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
