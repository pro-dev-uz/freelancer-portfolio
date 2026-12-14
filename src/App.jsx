import { Fragment, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Spine from './components/Spine';
import BackCover from './components/BackCover';
import Home from './pages/Home';
import BlogIndex from './pages/BlogIndex';
import BlogPost from './pages/BlogPost';
import NotFound from './pages/NotFound';
import { getHead, applyHead } from './lib/seo';

// On a client-side route change: update <head> and reset the scroll
// (a #hash is left to the browser).
function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    applyHead(getHead(pathname));
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Spine />
      <main>
        <Routes>
          {['', '/ru', '/en'].map((p) => (
            <Fragment key={p}>
              <Route path={p || '/'} element={<Home />} />
              <Route path={`${p}/blog`} element={<BlogIndex />} />
              <Route path={`${p}/blog/:slug`} element={<BlogPost />} />
            </Fragment>
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <BackCover />
    </>
  );
}
