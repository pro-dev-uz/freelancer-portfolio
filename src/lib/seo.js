// One source of truth for everything that goes into <head>.
// The prerender step writes it into each static HTML file; on the client
// the same builder swaps the tags when the route changes.

import { SITE, LANGS, splitPath, localePath, absUrl, mdPath } from './routes';
import { homeMeta, blogMeta, notFoundMeta } from '../data/meta';
import { getPost, getPosts } from '../data/blog';
import { getFaqs, getServices, telegramUsername, instagramUrl } from '../data/translations';
import { templates, getTemplate, templatesUi } from '../data/templates';

const OG_LOCALE = { uz: 'uz_UZ', ru: 'ru_RU', en: 'en_US' };
const OG_IMAGE = `${SITE}/og-image.png`;

const business = (lang) => ({
  '@type': 'ProfessionalService',
  '@id': `${SITE}/#business`,
  name: 'DevPro',
  url: SITE,
  logo: `${SITE}/favicon.svg`,
  image: OG_IMAGE,
  description: homeMeta[lang].summary,
  foundingDate: '2022',
  founder: { '@type': 'Person', name: 'Muxammadali Boxodirov' },
  address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' },
  geo: { '@type': 'GeoCoordinates', latitude: 41.2995, longitude: 69.2401 },
  areaServed: { '@type': 'Country', name: 'Uzbekistan' },
  priceRange: '$$',
  openingHours: 'Mo-Su 09:00-22:00',
  knowsLanguage: ['uz', 'ru', 'en'],
  sameAs: [`https://t.me/${telegramUsername}`, instagramUrl, 'https://github.com/pro-dev-uz'],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    url: `https://t.me/${telegramUsername}`,
    availableLanguage: ['Uzbek', 'Russian', 'English'],
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: getServices(lang).map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.description },
    })),
  },
});

const faqPage = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});

const crumbs = (list) => ({
  '@type': 'BreadcrumbList',
  itemListElement: list.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: absUrl(path),
  })),
});

export function getHead(pathname) {
  const { lang, rest } = splitPath(pathname);
  const path = localePath(lang, rest);
  let title;
  let description;
  let type = 'website';
  let graph = [];
  let status = 200;
  let demo = false;

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE}/#website`,
    url: SITE,
    name: 'DevPro',
    inLanguage: LANGS,
    publisher: { '@id': `${SITE}/#business` },
  };

  if (rest === '/') {
    ({ title, description } = homeMeta[lang]);
    graph = [
      business(lang),
      website,
      faqPage(getFaqs(lang).map((f) => ({ q: f.question, a: f.answer }))),
    ];
  } else if (rest === '/blog') {
    ({ title, description } = blogMeta[lang]);
    graph = [
      {
        '@type': 'Blog',
        '@id': `${absUrl(path)}#blog`,
        url: absUrl(path),
        name: title,
        inLanguage: lang,
        publisher: { '@id': `${SITE}/#business` },
        blogPost: getPosts(lang).map((p) => ({
          '@type': 'BlogPosting',
          headline: p.title,
          url: absUrl(localePath(lang, `/blog/${p.slug}`)),
          datePublished: p.date,
        })),
      },
      crumbs([['DevPro', localePath(lang, '/')], ['Blog', path]]),
    ];
  } else if (rest === '/shablonlar') {
    title = templatesUi[lang].metaTitle;
    description = templatesUi[lang].metaDesc;
    graph = [
      {
        '@type': 'CollectionPage',
        url: absUrl(path),
        name: title,
        inLanguage: lang,
        about: { '@id': `${SITE}/#business` },
        hasPart: templates.map((t) => ({ '@type': 'WebPage', name: t.name[lang], url: absUrl(`/shablonlar/${t.id}`) })),
      },
      crumbs([['DevPro', localePath(lang, '/')], [templatesUi[lang].title, path]]),
    ];
  } else if (rest.startsWith('/shablonlar/') && lang === 'uz' && getTemplate(rest.slice(12))) {
    const t = getTemplate(rest.slice(12));
    title = `${t.name.uz} — landing page shabloni | DevPro`;
    description = `${t.fit.uz} Tayyor landing page shabloni, biznesingizga moslab 1-3 kunda ishga tushiramiz. Landing page $50 dan.`;
    demo = true;
  } else {
    const slug = rest.startsWith('/blog/') ? rest.slice(6) : null;
    const post = slug && getPost(slug, lang);
    if (post) {
      title = `${post.title} | DevPro`;
      description = post.excerpt;
      type = 'article';
      graph = [
        {
          '@type': 'BlogPosting',
          '@id': `${absUrl(path)}#post`,
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          dateModified: post.date,
          inLanguage: lang,
          keywords: post.tags.join(', '),
          image: OG_IMAGE,
          mainEntityOfPage: absUrl(path),
          author: { '@type': 'Organization', name: 'DevPro', url: SITE },
          publisher: { '@type': 'Organization', name: 'DevPro', url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}/favicon.svg` } },
        },
        crumbs([['DevPro', localePath(lang, '/')], ['Blog', localePath(lang, '/blog')], [post.title, path]]),
        ...(post.faq ? [faqPage(post.faq)] : []),
      ];
    } else {
      ({ title, description } = notFoundMeta[lang]);
      status = 404;
    }
  }

  return {
    lang,
    rest,
    path,
    status,
    title,
    description,
    type,
    canonical: absUrl(path),
    markdown: absUrl(mdPath(path)),
    ogLocale: OG_LOCALE[lang],
    demo,
    alternates: demo ? [] : [
      ...LANGS.map((l) => ({ hreflang: l, href: absUrl(localePath(l, rest)) })),
      { hreflang: 'x-default', href: absUrl(localePath('uz', rest)) },
    ],
    jsonLd: graph.length ? { '@context': 'https://schema.org', '@graph': graph } : null,
  };
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Every managed tag carries data-head so the client can replace the set.
export function headToHtml(h) {
  const t = [];
  const meta = (attr, key, content) => t.push(`<meta ${attr}="${key}" content="${esc(content)}" data-head>`);
  meta('name', 'description', h.description);
  // template demos hold sample businesses and prices: reachable, not indexed
  if (h.status === 404 || h.demo) meta('name', 'robots', 'noindex, follow');
  else meta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1');
  if (h.status !== 404) {
    t.push(`<link rel="canonical" href="${h.canonical}" data-head>`);
    h.alternates.forEach((a) => t.push(`<link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" data-head>`));
    t.push(`<link rel="alternate" type="text/markdown" href="${h.markdown}" data-head>`);
  }
  meta('property', 'og:type', h.type);
  meta('property', 'og:url', h.canonical);
  meta('property', 'og:site_name', 'DevPro');
  meta('property', 'og:title', h.title);
  meta('property', 'og:description', h.description);
  meta('property', 'og:image', OG_IMAGE);
  meta('property', 'og:locale', h.ogLocale);
  meta('name', 'twitter:card', 'summary_large_image');
  meta('name', 'twitter:title', h.title);
  meta('name', 'twitter:description', h.description);
  meta('name', 'twitter:image', OG_IMAGE);
  if (h.jsonLd) {
    t.push(`<script type="application/ld+json" data-head>${JSON.stringify(h.jsonLd).replace(/</g, '\\u003c')}</script>`);
  }
  return `<title>${esc(h.title)}</title>\n    ${t.join('\n    ')}`;
}

// Client-side route change: swap the managed tags.
export function applyHead(h) {
  document.title = h.title;
  document.documentElement.lang = h.lang;
  document.head.querySelectorAll('[data-head]').forEach((el) => el.remove());
  const html = headToHtml(h).replace(/^<title>.*?<\/title>/, '');
  document.head.insertAdjacentHTML('beforeend', html);
}
