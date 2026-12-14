import { Fragment, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Grain from './components/ui/Grain';
import Cursor from './components/ui/Cursor';
import LenisProvider from './components/ui/LenisProvider';
import Home from './pages/Home';
import BlogIndex from './pages/BlogIndex';
import BlogPost from './pages/BlogPost';
import TemplatesIndex from './pages/TemplatesIndex';
import TemplateDemo from './pages/TemplateDemo';
import NotFound from './pages/NotFound';
import { getHead, applyHead } from './lib/seo';

// On a client-side route change: swap <head> tags, reset scroll
// (a #hash is left to the browser / Lenis).
function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    applyHead(getHead(pathname));
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function App() {
  const { pathname } = useLocation();
  // a template demo is a standalone landing page: no DevPro chrome
  const isDemo = /^\/shablonlar\/[^/]+$/.test(pathname);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <LenisProvider />
        <RouteEffects />
        {!isDemo && <Grain />}
        <Cursor />
        <div className="min-h-screen bg-bg text-ink">
          {!isDemo && <Navbar />}
          <main>
            <Routes>
              {['', '/ru', '/en'].map((p) => (
                <Fragment key={p}>
                  <Route path={p || '/'} element={<Home />} />
                  <Route path={`${p}/blog`} element={<BlogIndex />} />
                  <Route path={`${p}/blog/:slug`} element={<BlogPost />} />
                  <Route path={`${p}/shablonlar`} element={<TemplatesIndex />} />
                </Fragment>
              ))}
              <Route path="/shablonlar/:id" element={<TemplateDemo />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          {!isDemo && <Footer />}
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
