import { estudos } from '../data/estudos.js';
import { mapas } from '../data/galeria.js';
const BASE = 'https://vektorgis.com';
const REVISAO_SITE = '2026-12-10';

export function GET() {
  const ultimaEstudos = [REVISAO_SITE, ...estudos.map((e) => e.data)].sort().at(-1);
  const ultimaGaleria = [REVISAO_SITE, ...mapas.map((m) => m.data)].sort().at(-1);
  const fixas = [
    { loc: `${BASE}/`, data: ultimaEstudos },
    { loc: `${BASE}/estudos`, data: ultimaEstudos },
    { loc: `${BASE}/galeria`, data: ultimaGaleria },
    { loc: `${BASE}/pedir`, data: REVISAO_SITE },
    { loc: `${BASE}/privacidade`, data: REVISAO_SITE },
  ];
  const est = estudos.map((e) => ({ loc: `${BASE}/estudos/${e.slug}`, data: e.data }));
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    [...fixas, ...est].map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.data}</lastmod></url>`).join('\n') +
    '\n</urlset>\n';
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
