import { estudos } from '../data/estudos.js';
const BASE = 'https://vektorgis.com';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const itens = [...estudos]
    .sort((a, b) => b.data.localeCompare(a.data))
    .map((e) => `    <item>
      <title>${esc(e.titulo)}</title>
      <link>${BASE}/estudos/${e.slug}</link>
      <guid>${BASE}/estudos/${e.slug}</guid>
      <pubDate>${new Date(e.data + 'T12:00:00Z').toUTCString()}</pubDate>
      <description>${esc(e.resumo)}</description>
    </item>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Vektor · Geoanalytics</title>
    <link>${BASE}/</link>
    <description>Caderno de análise geoespacial: mapas, imagens de satélite e ciência de dados espacial.</description>
    <language>pt-PT</language>
    <atom:link href="${BASE}/rss.xml" rel="self" type="application/rss+xml" />
${itens}
  </channel>
</rss>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
