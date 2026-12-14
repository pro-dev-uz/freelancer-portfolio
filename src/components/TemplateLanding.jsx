import {
  Sun, ShieldCheck, Wrench, Sprout, Truck, BadgeCheck, BookOpen, GraduationCap, FileCheck,
  Waves, Coffee, Car, Filter, LineChart, BellRing, Flame, Bike, Users, Stethoscope, Smile,
  FlaskConical, Scissors, Sparkles, Flower2, RotateCcw, CreditCard, Gauge, Droplets, Cog,
  Phone, ArrowRight, MapPin, Search, Star, Check,
} from 'lucide-react';

const ICONS = {
  Sun, ShieldCheck, Wrench, Sprout, Truck, BadgeCheck, BookOpen, GraduationCap, FileCheck,
  Waves, Coffee, Car, Filter, LineChart, BellRing, Flame, Bike, Users, Stethoscope, Smile,
  FlaskConical, Scissors, Sparkles, Flower2, RotateCcw, CreditCard, Gauge, Droplets, Cog,
};

// CSS variables for one template; every rule in .tl reads them.
export const tplVars = (t) => ({
  '--t-bg': t.c.bg,
  '--t-fg': t.c.fg,
  '--t-muted': t.c.muted,
  '--t-surface': t.c.surface,
  '--t-accent': t.c.accent,
  '--t-accent-fg': t.c.accentFg,
  '--t-hero': t.c.hero,
  '--t-hero-fg': t.c.heroFg,
  '--t-mark': t.c.mark,
  '--t-display': t.font.display,
  '--t-body': t.font.body,
  '--t-dw': t.font.weight,
  '--t-r': t.radius,
});

// Drawn scenery for the full-bleed heroes (no stock photos).
function Art({ id }) {
  if (id === 'quyosh') {
    return (
      <svg className="tl-art" viewBox="0 0 1200 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <circle cx="980" cy="70" r="46" fill="#ffe08a" opacity="0.9" />
        {Array.from({ length: 9 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 140 - 40} ${210 + (i % 2) * 18}) skewX(-28)`}>
            <rect width="128" height="96" fill="#123b63" stroke="#8fc7e8" strokeWidth="2" />
            {[1, 2, 3].map((k) => <line key={`v${k}`} x1={k * 32} y1="0" x2={k * 32} y2="96" stroke="#8fc7e8" strokeOpacity="0.55" />)}
            {[1, 2].map((k) => <line key={`h${k}`} x1="0" y1={k * 32} x2="128" y2={k * 32} stroke="#8fc7e8" strokeOpacity="0.55" />)}
          </g>
        ))}
        <rect y="320" width="1200" height="40" fill="#0b2a4a" opacity="0.5" />
      </svg>
    );
  }
  if (id === 'mehmonxona') {
    return (
      <svg className="tl-art" viewBox="0 0 1200 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} d={`M${640 + i * 96} 360 V180 a40 40 0 0 1 80 0 V360`} fill="none" stroke="#d9bd84" strokeOpacity={0.25 + i * 0.08} strokeWidth="2" />
        ))}
        <line x1="600" y1="359" x2="1200" y2="359" stroke="#d9bd84" strokeOpacity="0.4" />
      </svg>
    );
  }
  return null;
}

function Header({ t }) {
  const d = t.d;
  return (
    <header className="tl-header">
      <span className="tl-brand">{d.brand}</span>
      <nav className="tl-nav">{d.nav.map((n) => <span key={n}>{n}</span>)}</nav>
      <span className="tl-phone"><Phone size={15} aria-hidden="true" /> +998 90 000 00 00</span>
    </header>
  );
}

const Buttons = ({ d }) => (
  <div className="tl-btns">
    <a className="tl-btn" href="#tl-cta">{d.cta1} <ArrowRight size={17} aria-hidden="true" /></a>
    <a className="tl-btn tl-btn-ghost" href="#tl-list">{d.cta2}</a>
  </div>
);

const Stats = ({ d }) =>
  d.stats ? (
    <dl className="tl-stats">
      {d.stats.map(([v, l]) => (
        <div key={l}><dd>{v}</dd><dt>{l}</dt></div>
      ))}
    </dl>
  ) : null;

const Title = ({ d }) => (
  <h1 className="tl-h1">
    {d.h1} {d.h1b && <em>{d.h1b}</em>}
  </h1>
);

// The first screen: header + hero, used both on the page and in previews.
export function TemplateHero({ t }) {
  const d = t.d;
  const L = t.layout;

  if (L === 'listing') {
    return (
      <div className="tl-hero tl-l-listing">
        <div className="tl-ticker">{[...d.ticker, ...d.ticker].map((x, i) => <span key={i}>{x}</span>)}</div>
        <Header t={t} />
        <div className="tl-inner tl-narrow">
          <Title d={d} />
          <p className="tl-lede">{d.lede}</p>
          <div className="tl-search"><Search size={17} aria-hidden="true" /> Qayerdan → Qayerga · mashina turi · narx</div>
          <ul className="tl-loads">
            {d.loads.map(([r, p, m]) => (
              <li key={r}>
                <strong>{r}</strong>
                <span className="tl-price">{p}</span>
                <span className="tl-meta">{m}</span>
                <span className="tl-btn tl-btn-sm">Aloqa</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  if (L === 'bold') {
    return (
      <div className="tl-hero tl-l-bold">
        <Header t={t} />
        <div className="tl-inner">
          <p className="tl-badge">{d.badge}</p>
          <Title d={d} />
          <div className="tl-row">
            <p className="tl-lede">{d.lede}</p>
            <Buttons d={d} />
          </div>
          {d.products ? (
            <ul className="tl-products">
              {d.products.map(([n, p, bg]) => (
                <li key={n}>
                  <span className="tl-product-img" style={{ background: bg }}><span>{n.split(' ')[0]}</span></span>
                  <strong>{n}</strong>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          ) : (
            <Stats d={d} />
          )}
        </div>
      </div>
    );
  }

  if (L === 'split') {
    return (
      <div className="tl-hero tl-l-split">
        <Header t={t} />
        <div className="tl-inner tl-split">
          <div>
            <p className="tl-badge">{d.badge}</p>
            <Title d={d} />
            <p className="tl-lede">{d.lede}</p>
            <Buttons d={d} />
            <Stats d={d} />
          </div>
          <div className="tl-visual" aria-hidden="true">
            {d.chips ? (
              <>
                <div className="tl-vcard">
                  <span className="tl-vicon"><Sprout size={30} /></span>
                  <strong>{d.brand}</strong>
                  <span>{d.badge}</span>
                </div>
                {d.chips.map((c, i) => <span key={c} className={`tl-chip tl-chip-${i}`}>{c}</span>)}
              </>
            ) : (
              <>
                <div className="tl-vcard tl-vcard-tall">
                  <span className="tl-vicon">{t.id === 'klinika' ? <Stethoscope size={30} /> : <GraduationCap size={30} />}</span>
                  <strong>{d.brand}</strong>
                  <span>{d.features.map((f) => f[1]).join(' · ')}</span>
                  <span className="tl-vbar" /><span className="tl-vbar tl-vbar-s" />
                </div>
                <div className="tl-toast"><Check size={18} /> <span><strong>{d.card.title}</strong>{d.card.sub}</span></div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (L === 'center') {
    return (
      <div className="tl-hero tl-l-center">
        <Header t={t} />
        <div className="tl-inner tl-center">
          <p className="tl-badge">{d.badge}</p>
          <Title d={d} />
          <p className="tl-lede">{d.lede}</p>
          <Buttons d={d} />
          <Stats d={d} />
        </div>
      </div>
    );
  }

  // photo: full-bleed scene
  return (
    <div className="tl-hero tl-l-photo">
      <Art id={t.id} />
      <Header t={t} />
      <div className="tl-inner">
        <p className="tl-badge">{d.badge}</p>
        <Title d={d} />
        <p className="tl-lede">{d.lede}</p>
        <Buttons d={d} />
        <Stats d={d} />
      </div>
    </div>
  );
}

// The full one-page landing.
export default function TemplateLanding({ t }) {
  const d = t.d;
  return (
    <div className="tl" style={tplVars(t)}>
      <TemplateHero t={t} />

      <section className="tl-sec">
        <h2 className="tl-h2">{d.featTitle}</h2>
        <ul className="tl-features">
          {d.features.map(([icon, title, text]) => {
            const Icon = ICONS[icon] || Star;
            return (
              <li key={title}>
                <span className="tl-ficon"><Icon size={24} aria-hidden="true" /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {d.items && (
        <section className="tl-sec tl-sec-alt" id="tl-list">
          <h2 className="tl-h2">{d.listTitle}</h2>
          <ul className="tl-items">
            {d.items.map(([name, note, price]) => (
              <li key={name}>
                <span><strong>{name}</strong><small>{note}</small></span>
                <span className="tl-item-price">{price}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="tl-cta" id="tl-cta">
        <h2>{d.ctaTitle}</h2>
        <p>{d.ctaText}</p>
        <span className="tl-btn tl-btn-inv">{d.ctaBtn} <ArrowRight size={17} aria-hidden="true" /></span>
      </section>

      <footer className="tl-foot">
        <span className="tl-brand">{d.brand}</span>
        <span><MapPin size={15} aria-hidden="true" /> {d.address}</span>
        <span>+998 90 000 00 00</span>
      </footer>
    </div>
  );
}
