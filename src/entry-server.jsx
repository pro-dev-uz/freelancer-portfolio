// Server entry, used only by scripts/prerender.mjs at build time.
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';

export { getHead, headToHtml } from './lib/seo';
export { toMarkdown, llmsTxt, llmsFull, sitemapXml } from './lib/markdown';
export { allRoutes, mdPath } from './lib/routes';
export { allSlugs } from './data/blog';
export { templateIds } from './data/templates';

export const render = (path) =>
  renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
