// Markdown twins of every page, plus llms.txt / llms-full.txt / sitemap.xml.
// Built from the same data the HTML is built from, so an AI agent reading
// the markdown gets exactly what a person sees, minus layout and scripts.

import { SITE, LANGS, splitPath, localePath, absUrl, mdPath, allRoutes } from './routes';
import { homeMeta, blogMeta } from '../data/meta';
import { getPost, getPosts, allSlugs } from '../data/blog';
import {
  getServices, getPricing, getProcessSteps, getFaqs, getProjects, getStats,
  telegramUsername, telegramBotUrl, instagramUrl,
} from '../data/translations';
import { templates, getTemplate, templatesUi } from '../data/templates';

const L = {
  uz: { services: 'Xizmatlar', prices: 'Narxlar', from: 'dan', process: 'Ish jarayoni', projects: 'Loyihalar (jonli)', facts: 'Raqamlar', faq: "Ko'p beriladigan savollar", contact: 'Aloqa', blog: 'Blog maqolalari', short: 'Qisqa javob', langs: 'Boshqa tillar', source: 'Manba', published: 'Sana', contactLine: "Bepul maslahat va narx taklifi uchun Telegram'da yozing", pay: "To'lov 50/50: yarmi oldindan, yarmi topshirilganda. Topshirilgandan keyin 30 kun bepul tuzatish." },
  ru: { services: 'Услуги', prices: 'Цены', from: 'от', process: 'Процесс работы', projects: 'Проекты (работают)', facts: 'Цифры', faq: 'Частые вопросы', contact: 'Контакты', blog: 'Статьи блога', short: 'Короткий ответ', langs: 'Другие языки', source: 'Источник', published: 'Дата', contactLine: 'Для бесплатной консультации и расчёта цены напишите в Telegram', pay: 'Оплата 50/50: половина предоплатой, половина при сдаче. 30 дней бесплатных правок после сдачи.' },
  en: { services: 'Services', prices: 'Pricing', from: 'from', process: 'Process', projects: 'Projects (live)', facts: 'Facts', faq: 'FAQ', contact: 'Contact', blog: 'Blog articles', short: 'Short answer', langs: 'Other languages', source: 'Source', published: 'Published', contactLine: 'For a free consultation and a quote, write on Telegram', pay: 'Payment is 50/50: half upfront, half on delivery. 30 days of free fixes after delivery.' },
};

const header = (lang, rest) => {
  const others = LANGS.filter((l) => l !== lang)
    .map((l) => `[${l}](${absUrl(mdPath(localePath(l, rest)))})`)
    .join(' · ');
  return `> ${L[lang].source}: ${absUrl(localePath(lang, rest))} · ${L[lang].langs}: ${others}`;
};

const contact = (lang) =>
  `## ${L[lang].contact}\n\n${L[lang].contactLine}: [@${telegramUsername}](https://t.me/${telegramUsername})\n\n- Telegram: https://t.me/${telegramUsername}\n- Bot: ${telegramBotUrl}\n- Instagram: ${instagramUrl}\n- Web: ${SITE}\n`;

function homeMd(lang) {
  const t = L[lang];
  const out = [`# DevPro`, header(lang, '/'), homeMeta[lang].summary];

  out.push(`## ${t.facts}\n\n${getStats(lang).map((s) => `- ${s.value} ${s.label}`).join('\n')}`);

  out.push(
    `## ${t.services}\n\n` +
      getServices(lang).map((s) => `### ${s.title}\n\n${s.description}\n\n${s.features.map((f) => `- ${f}`).join('\n')}`).join('\n\n'),
  );

  out.push(
    `## ${t.prices}\n\n` +
      getPricing(lang).map((p) => `- **${p.name}** — ${p.price}${p.period ? ` (${p.period})` : ''}: ${p.description}. ${p.features.join(', ')}.`).join('\n') +
      `\n\n${t.pay}`,
  );

  out.push(`## ${t.process}\n\n` + getProcessSteps(lang).map((s, i) => `${i + 1}. **${s.title}** (${s.duration}) — ${s.description}`).join('\n'));

  out.push(`## ${t.projects}\n\n` + getProjects(lang).map((p) => `- [${p.title}](${p.link}) — ${p.description} (${p.tags.join(', ')})`).join('\n'));

  out.push(`## ${t.faq}\n\n` + getFaqs(lang).map((f) => `### ${f.question}\n\n${f.answer}`).join('\n\n'));

  out.push(`## ${t.blog}\n\n` + getPosts(lang).map((p) => `- [${p.title}](${absUrl(mdPath(localePath(lang, `/blog/${p.slug}`)))}) — ${p.excerpt}`).join('\n'));

  out.push(contact(lang));
  return out.join('\n\n');
}

function blogMd(lang) {
  return [
    `# ${blogMeta[lang].title}`,
    header(lang, '/blog'),
    blogMeta[lang].description,
    getPosts(lang).map((p) => `- [${p.title}](${absUrl(mdPath(localePath(lang, `/blog/${p.slug}`)))}) (${p.date}) — ${p.excerpt}`).join('\n'),
    contact(lang),
  ].join('\n\n');
}

function postMd(post, lang) {
  const t = L[lang];
  const out = [`# ${post.title}`, header(lang, `/blog/${post.slug}`), `${t.published}: ${post.date} · ${post.tags.join(', ')}`, post.excerpt];
  if (post.tldr) out.push(`## ${t.short}\n\n${post.tldr}`);
  post.body.forEach((b) => out.push(`## ${b.h}\n\n${b.p.join('\n\n')}`));
  if (post.faq) out.push(`## ${t.faq}\n\n` + post.faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n'));
  out.push(contact(lang));
  return out.join('\n\n');
}

const NL = String.fromCharCode(10);

function templatesMd(lang) {
  const ui = templatesUi[lang];
  return [
    `# ${ui.title}: ${ui.accent}`,
    header(lang, '/shablonlar'),
    ui.sub,
    templates
      .map((t) => `- [${t.name[lang]}](${absUrl(`/shablonlar/${t.id}`)}) — ${t.fit[lang]}${t.basedOn ? ` (${ui.basedOn}: https://${t.basedOn})` : ''}`)
      .join(NL),
    ui.note,
    contact(lang),
  ].join(NL + NL);
}

function demoMd(t) {
  const d = t.d;
  const out = [
    `# ${t.name.uz} — landing page shabloni (DevPro)`,
    `> Manba: ${absUrl(`/shablonlar/${t.id}`)} · ${templatesUi.uz.demo}`,
    `${d.brand}: ${d.h1} ${d.h1b}`.trim(),
    d.lede,
    `## ${d.featTitle}` + NL + NL + d.features.map(([, a, b]) => `- **${a}** — ${b}`).join(NL),
  ];
  if (d.items) out.push(`## ${d.listTitle}` + NL + NL + d.items.map(([a, b, c]) => `- ${a} (${b}) — ${c}`).join(NL));
  out.push('## Buyurtma' + NL + NL + `${t.fit.uz} Shu shablonda sayt: https://t.me/${telegramUsername}. Landing page $50 dan.`);
  return out.join(NL + NL);
}

export function toMarkdown(pathname) {
  const { lang, rest } = splitPath(pathname);
  if (rest === '/') return homeMd(lang);
  if (rest === '/blog') return blogMd(lang);
  if (rest === '/shablonlar') return templatesMd(lang);
  if (rest.startsWith('/shablonlar/') && lang === 'uz') {
    const t = getTemplate(rest.slice(12));
    return t ? demoMd(t) : null;
  }
  const post = rest.startsWith('/blog/') && getPost(rest.slice(6), lang);
  return post ? postMd(post, lang) : null;
}

// https://llmstxt.org — an index of the site for language models.
export function llmsTxt() {
  const lines = [
    '# DevPro',
    '',
    `> ${homeMeta.en.summary} Simple Telegram bots and landing pages start at $50, complex bots and multi-page sites at $150; larger projects are quoted individually. Contact: https://t.me/${telegramUsername}`,
    '',
    'Every page on this site has a Markdown twin: append `.md` to the URL (the home page is `/index.md`), or send `Accept: text/markdown`. Content exists in Uzbek (default), Russian (`/ru`) and English (`/en`).',
    '',
    '## Main pages',
    '',
    ...LANGS.map((l) => `- [Home, services, prices, projects, FAQ (${l})](${absUrl(mdPath(localePath(l, '/')))})`),
    ...LANGS.map((l) => `- [Blog index (${l})](${absUrl(mdPath(localePath(l, '/blog')))})`),
    ...LANGS.map((l) => `- [Website templates (${l})](${absUrl(mdPath(localePath(l, '/shablonlar')))})`),
    '',
  ];
  LANGS.forEach((l) => {
    lines.push(`## Blog (${l})`, '');
    getPosts(l).forEach((p) => lines.push(`- [${p.title}](${absUrl(mdPath(localePath(l, `/blog/${p.slug}`)))}): ${p.excerpt}`));
    lines.push('');
  });
  lines.push('## Optional', '', `- [Everything in one file](${SITE}/llms-full.txt)`, `- [Sitemap](${SITE}/sitemap.xml)`, '');
  return lines.join('\n');
}

export function llmsFull() {
  const parts = [];
  ['uz', 'en', 'ru'].forEach((l) => {
    parts.push(homeMd(l));
    getPosts(l).forEach((p) => parts.push(postMd(p, l)));
  });
  return parts.join('\n\n---\n\n') + '\n';
}

export function sitemapXml(today) {
  const urls = allRoutes(allSlugs).map(({ lang, rest, path }) => {
    const post = rest.startsWith('/blog/') ? getPost(rest.slice(6), lang) : null;
    const alts = [...LANGS.map((l) => [l, localePath(l, rest)]), ['x-default', localePath('uz', rest)]]
      .map(([h, p]) => `    <xhtml:link rel="alternate" hreflang="${h}" href="${absUrl(p)}"/>`)
      .join('\n');
    return `  <url>\n    <loc>${absUrl(path)}</loc>\n    <lastmod>${post ? post.date : today}</lastmod>\n${alts}\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}
