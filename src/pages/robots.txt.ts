import type { APIRoute } from 'astro';
import { site } from '../config/site';
export const GET: APIRoute = () =>
  new Response(
    site.demo
      ? `User-agent: *\nDisallow: /\n`
      : `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap-index.xml', site.url + '/').href}\n`,
    { headers: { 'Content-Type': 'text/plain' } }
  );
