import type { APIRoute } from "astro";

const SITEMAP_NAMESPACE = "http://www.sitemaps.org/schemas/sitemap/0.9";

const PAGE_PATHS = ["/"];

export const GET: APIRoute = ({ site }) => {
  const urls = PAGE_PATHS.map(
    (pagePath) => `  <url><loc>${new URL(pagePath, site).href}</loc></url>`,
  ).join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="${SITEMAP_NAMESPACE}">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
