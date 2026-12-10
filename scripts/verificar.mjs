// Bloqueia a publicação se houver marcas "A PREENCHER", JS executável ou pedidos a terceiros.
import { readFileSync, readdirSync } from 'node:fs';

let erro = 0;
const htmls = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html'));

for (const f of htmls) {
  const t = readFileSync(`dist/${f}`, 'utf8');
  if (t.includes('A PREENCHER')) {
    console.error(`✗ ${f}: tem "A PREENCHER"`);
    erro++;
  }
  if (
    /\b(src|poster)="https?:\/\//.test(t) ||
    /<link\b[^>]*\brel="(stylesheet|preload|preconnect|dns-prefetch)"[^>]*\bhref="https?:\/\//.test(t)
  ) {
    console.error(`✗ ${f}: pedido a terceiros`);
    erro++;
  }
  const scriptsSemJsonLd = t.match(/<script\b(?![^>]*\btype="application\/ld\+json")[^>]*>/gi);
  if (scriptsSemJsonLd) {
    console.error(`✗ ${f}: tem script executável`);
    erro++;
  }
  for (const m of t.matchAll(/<script\b[^>]*\btype="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      console.error(`✗ ${f}: JSON-LD inválido (${e.message})`);
      erro++;
    }
  }
}

console.log(`✓ Verificados ${htmls.length} ficheiros HTML.`);
process.exit(erro ? 1 : 0);
