// URL scheme: Uzbek lives at the root, Russian under /ru, English under /en.
//   /            /ru            /en
//   /blog        /ru/blog       /en/blog
//   /blog/:slug  /ru/blog/:slug /en/blog/:slug
// `rest` is the language-independent part ("/", "/blog", "/blog/slug").

export const SITE = 'https://pro-dev.uz';
export const LANGS = ['uz', 'ru', 'en'];
export const LANG_LABELS = { uz: "O'z", ru: 'Ру', en: 'En' };

export function splitPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const m = clean.match(/^\/(ru|en)(\/.*)?$/);
  if (m) return { lang: m[1], rest: m[2] || '/' };
  return { lang: 'uz', rest: clean };
}

export function localePath(lang, rest = '/') {
  if (lang === 'uz') return rest;
  return `/${lang}${rest === '/' ? '' : rest}`;
}

export const absUrl = (path) => SITE + (path === '/' ? '/' : path);

// Markdown twin of a page: "/" -> "/index.md", "/ru/blog/x" -> "/ru/blog/x.md"
export const mdPath = (path) => (path === '/' ? '/index.md' : `${path}.md`);

// Every indexable page. Template demos (/shablonlar/:id) exist in Uzbek only.
export function allRoutes(slugs, templateIds = []) {
  const rests = ['/', '/blog', '/shablonlar', ...slugs.map((s) => `/blog/${s}`)];
  return [
    ...LANGS.flatMap((lang) => rests.map((rest) => ({ lang, rest, path: localePath(lang, rest) }))),
    ...templateIds.map((id) => ({ lang: 'uz', rest: `/shablonlar/${id}`, path: `/shablonlar/${id}`, demo: true })),
  ];
}
