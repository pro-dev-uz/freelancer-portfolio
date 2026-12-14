import { useRef, useState, useSyncExternalStore } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Send, Instagram, Bot, Copy } from 'lucide-react';
import { useLang } from '../lib/useLang';
import {
  getServices, getPricing, getProjects, getProcessSteps, getFaqs,
  telegramUsername, telegramBotUrl, instagramUrl,
} from '../data/translations';
import { tgLink } from '../data/book';

const two = (i) => String(i + 1).padStart(2, '0');
const domain = (link) => link.replace(/^https?:\/\/(www\.)?/, '').replace(/^t\.me\//, '@').replace(/\/$/, '');

// 01 — Services, in the "Yorliq" world: quoted caps and hanging price tags.
export function Services() {
  const { lang, b, t } = useLang();
  return (
    <div className="world w-yorliq">
      <div className="hazard" aria-hidden="true" />
      <ol className="svc-list">
        {getServices(lang).map((s, i) => (
          <li className="svc" key={s.title}>
            <span className="svc-n">{two(i)}</span>
            <div className="svc-body">
              <h3 className="q">{s.title}</h3>
              <p>{s.description}</p>
              <ul className="plates">
                {s.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
            <p className="tag">
              <span>{b.tagLabel}</span>
              <strong>{b.serviceTags[i]}</strong>
            </p>
          </li>
        ))}
      </ol>
      <p className="svc-extra">
        <strong className="q">{t('services.extra_title')}</strong> {t('services.extra_desc')}.{' '}
        <a href={tgLink()} target="_blank" rel="noopener noreferrer">{t('services.extra_cta')} <ArrowUpRight aria-hidden="true" size={18} /></a>
      </p>
      <div className="hazard" aria-hidden="true" />
    </div>
  );
}

// Tashkent is UTC+5 all year; the studio answers 09:00–22:00.
const noop = () => () => {};
const isOpenNow = () => {
  const hour = (new Date().getUTCHours() + 5) % 24;
  return hour >= 9 && hour < 22;
};

function OpenSign() {
  const { b } = useLang();
  // unknown at build time (null), read from the clock in the browser
  const open = useSyncExternalStore(noop, isOpenNow, () => null);
  if (open === null) return null;
  return <p className={`open-sign${open ? '' : ' is-closed'}`}>{open ? b.open : b.closed}</p>;
}

// 02 — Pricing, in the "Chorsu" world: price cards on a bazaar counter.
export function Pricing() {
  const { lang, b, t } = useLang();
  return (
    <div className="world w-chorsu">
      <div className="awning" aria-hidden="true" />
      <OpenSign />
      <ul className="stall">
        {getPricing(lang).map((p) => (
          <li className="price-card" key={p.name}>
            <h3>{p.name}</h3>
            <p className="price">{p.price} {p.period && <small>{p.period}</small>}</p>
            <p className="price-desc">{p.description}</p>
            <ul>
              {p.features.map((f) => (
                <li key={f}><Check aria-hidden="true" size={16} strokeWidth={3} /> {f}</li>
              ))}
            </ul>
            <a href={tgLink()} target="_blank" rel="noopener noreferrer">{t('pricing.cta')} <ArrowUpRight aria-hidden="true" size={18} /></a>
          </li>
        ))}
      </ul>
      <div className="counter">
        <p>{b.pay}</p>
        <p>{t('pricing.note').replace(/^\*\s*/, '')}</p>
      </div>
    </div>
  );
}

// 03 — Projects, in the "Montaj" world: frames on a perforated film rail.
export function Projects() {
  const { lang, b } = useLang();
  const rail = useRef(null);
  const projects = getProjects(lang);
  const scrub = (dir) => {
    const el = rail.current;
    const frame = el?.querySelector('.frame');
    if (frame) el.scrollBy({ left: dir * (frame.offsetWidth + 16), behavior: 'smooth' });
  };
  return (
    <div className="world w-montaj">
      <div className="bench-head">
        <p className="bench-count">{projects.length} × {b.live}</p>
        <div className="bench-ctl">
          <button onClick={() => scrub(-1)} aria-label={b.prev}><ArrowLeft aria-hidden="true" size={22} /></button>
          <button onClick={() => scrub(1)} aria-label={b.next}><ArrowRight aria-hidden="true" size={22} /></button>
        </div>
      </div>
      <div className="rail">
        <ol className="frames" ref={rail} tabIndex={0}>
          {projects.map((p, i) => (
            <li className="frame" key={p.link}>
              <p className="frame-n">{b.frame} {two(i)}</p>
              <h3>{p.title.split(' — ')[0]}</h3>
              <p className="frame-kind">{p.title.split(' — ')[1]}</p>
              <p className="frame-desc">{p.description}</p>
              <p className="frame-tags">{p.tags.join(' · ')}</p>
              <a href={p.link} target="_blank" rel="noopener noreferrer">
                <span className="live-dot" aria-hidden="true" /> {domain(p.link)} <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const Doodle = ({ flip }) => (
  <svg className={`doodle${flip ? ' is-flip' : ''}`} viewBox="0 0 120 90" aria-hidden="true">
    <path pathLength="1" d="M14 8c46 2 78 22 84 62" />
    <path pathLength="1" d="M80 54l19 18 13-22" />
  </svg>
);

// 04 — Process, in the "Zin" world: marker lettering and doodle arrows.
export function Process() {
  const { lang, b, t } = useLang();
  const steps = getProcessSteps(lang);
  return (
    <div className="world w-zin">
      <ol className="steps">
        {steps.map((s, i) => (
          <li className="step" key={s.step}>
            <div className="step-box">
              <span className="step-n">{i + 1}</span>
              <h3>{s.title}</h3>
              <p className="step-time"><mark>{s.duration}</mark></p>
              <p>{s.description}</p>
            </div>
            {i < steps.length - 1 && <Doodle flip={i % 2 === 1} />}
          </li>
        ))}
      </ol>
      <h3 className="notes-title">{b.notes}</h3>
      <ul className="notes">
        {[1, 2, 3, 4].map((k) => (
          <li key={k}>
            <strong>{t(`contact.why${k}_title`)}</strong>
            {t(`contact.why${k}_desc`)}
          </li>
        ))}
      </ul>
    </div>
  );
}

// 05 — Questions and contact, in the "Chat" world: a Telegram conversation.
export function Chat() {
  const { lang, b, t } = useLang();
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(`@${telegramUsername}`).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };
  return (
    <div className="world w-chat">
      <div className="chat">
        <div className="chat-head">
          <span className="chat-ava" aria-hidden="true">D</span>
          <p><strong>DevPro</strong><span>{b.chatOnline}</span></p>
        </div>
        <p className="chat-day">{b.today}</p>
        {getFaqs(lang).map((f) => (
          <div className="chat-pair" key={f.question}>
            <h3 className="bubble out">{f.question}</h3>
            <p className="bubble in">{f.answer}</p>
          </div>
        ))}
        <div className="chat-last" id="contact">
          <p className="bubble in">
            <strong>{t('contact.title1')} {t('contact.title2')}</strong>
            {t('contact.subtitle')}
          </p>
          <div className="keyboard">
            <a className="key key-main" href={tgLink()} target="_blank" rel="noopener noreferrer">
              <Send aria-hidden="true" size={18} /> {b.cta}
            </a>
            <a className="key" href={telegramBotUrl} target="_blank" rel="noopener noreferrer">
              <Bot aria-hidden="true" size={18} /> {b.chatBot}
            </a>
            <a className="key" href={instagramUrl} target="_blank" rel="noopener noreferrer">
              <Instagram aria-hidden="true" size={18} /> Instagram
            </a>
            <button className="key key-wide" onClick={copy}>
              <Copy aria-hidden="true" size={18} /> {copied ? t('contact.copied') : `@${telegramUsername}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
