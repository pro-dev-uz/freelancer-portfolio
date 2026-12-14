import { createContext, useContext, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { strings } from '../data/translations';
import { LANGS, LANG_LABELS, splitPath, localePath } from '../lib/routes';

const LanguageContext = createContext();

// The language comes from the URL: "/" is Uzbek, "/ru" Russian, "/en" English.
// Every language has its own crawlable address, and the prerendered HTML
// matches what the browser renders.
export function LanguageProvider({ children }) {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const { lang, rest } = splitPath(pathname);

  const changeLang = useCallback(
    (newLang) => {
      if (LANGS.includes(newLang)) navigate(localePath(newLang, rest) + hash);
    },
    [navigate, rest, hash],
  );

  const t = useCallback((key) => strings[lang]?.[key] || strings.uz[key] || key, [lang]);
  const to = useCallback((r) => localePath(lang, r), [lang]);

  return (
    <LanguageContext.Provider value={{ lang, rest, changeLang, t, to, LANGS, LANG_LABELS }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
