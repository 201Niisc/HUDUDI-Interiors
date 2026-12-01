// Generated on every build so new portfolio pages are listed automatically.
// URLs end in "/" to match the canonical URLs GitHub Pages serves.
import { projects } from '../data/projects.js';
import { approvalPages } from '../data/approvalPages.js';

export function GET({ site }) {
  const paths = [
    '/',
    '/approvals/',
    ...approvalPages.map((p) => `/approvals/${p.slug}/`),
    ...projects.map((p) => `/portfolio/${p.slug}/`),
  ];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
