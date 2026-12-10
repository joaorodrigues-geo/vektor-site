# vektorgis.com

Site da Vektor · Geoanalytics. Astro, estático, sem cookies, sem analítica e sem pedidos a terceiros.

- `npm install` e depois `npm run dev`: abre em http://localhost:4321
- `npm run build` gera a pasta `dist/`
- `npm run verificar` falha se houver "A PREENCHER", scripts ou pedidos a terceiros. Correr antes de publicar.

Cabeçalhos de segurança: `public/_headers`. Fontes alojadas no próprio site: `public/fonts/`.

## Publicar na Cloudflare (Workers Static Assets)
O site usa `wrangler.jsonc` (Cloudflare Workers com assets estáticos em `./dist`, sem código no servidor):
1. Correr `npm run build && npm run verificar` localmente para validar todo o HTML gerado em `dist/`.
2. Se o Worker `vektor-site` estiver ligado ao Git na Cloudflare, o deploy corre ao fazer push para `main`; manualmente: `npx wrangler deploy`.
3. Domínio personalizado: `vektorgis.com` (com `www.vektorgis.com` redirecionado para a raiz).
