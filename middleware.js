// Vercel Routing Middleware: content negotiation for AI agents.
//
// Same URL, same content, two formats:
//   - browsers and search engines get the prerendered HTML page;
//   - a client that asks for Markdown (Accept: text/markdown), or a known AI
//     agent that does not ask for HTML, gets the page's Markdown twin
//     (/blog/x -> /blog/x.md): no layout, no scripts, a fraction of the bytes.
//
// Googlebot and Bingbot are deliberately not in the list: they always get the
// HTML everyone else sees.

const AI_AGENTS =
  /GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-User|Claude-SearchBot|anthropic-ai|PerplexityBot|Perplexity-User|Google-Extended|Applebot-Extended|CCBot|Bytespider|Amazonbot|meta-externalagent|cohere-ai|DuckAssistBot|MistralAI-User|YouBot|Diffbot/i;

export const config = {
  // pages only: skip /assets and anything with a file extension
  matcher: ['/', '/((?!assets/|.*\\.).*)'],
};

export default function middleware(request) {
  const accept = request.headers.get('accept') || '';
  const ua = request.headers.get('user-agent') || '';

  const asksMarkdown = /text\/markdown/i.test(accept);
  const asksHtml = /text\/html/i.test(accept);
  const wantsMarkdown = asksMarkdown || (AI_AGENTS.test(ua) && !asksHtml);

  if (!wantsMarkdown) {
    return new Response(null, { headers: { 'x-middleware-next': '1' } });
  }

  const url = new URL(request.url);
  const clean = url.pathname.replace(/\/+$/, '');
  url.pathname = clean === '' ? '/index.md' : `${clean}.md`;
  return new Response(null, { headers: { 'x-middleware-rewrite': url.toString() } });
}
