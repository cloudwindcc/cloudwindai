const lastmod = "2026-12-19";

function escapeXml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function onRequestGet({ request }) {
  const { origin } = new URL(request.url);
  const homeAlternates = `    <xhtml:link rel="alternate" hreflang="zh-Hant" href="${origin}/"/>
    <xhtml:link rel="alternate" hreflang="en" href="${origin}/en"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}/"/>`;
  const urls = [
    {
      loc: `${origin}/`,
      priority: "1.0",
      changefreq: "monthly",
      alternates: homeAlternates,
    },
    {
      loc: `${origin}/en`,
      priority: "0.9",
      changefreq: "monthly",
      alternates: homeAlternates,
    },
    {
      loc: `${origin}/global`,
      priority: "0.9",
      changefreq: "monthly",
    },
    { loc: `${origin}/cases`, priority: "0.8", changefreq: "monthly" },
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (url) => `  <url>
    <loc>${escapeXml(url.loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>${url.alternates ? `\n${url.alternates}` : ""}
  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
