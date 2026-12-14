import { useLocation } from 'react-router-dom';
import { splitPath, localePath } from './routes';
import { strings } from '../data/translations';
import { book } from '../data/book';

// Language comes from the URL (/ = uz, /ru, /en), so every language has its
// own crawlable address and the server render matches the client.
export function useLang() {
  const { pathname } = useLocation();
  const { lang, rest } = splitPath(pathname);
  return {
    lang,
    rest,
    b: book[lang],
    t: (key) => strings[lang]?.[key] || strings.uz[key] || key,
    to: (r) => localePath(lang, r),
  };
}
