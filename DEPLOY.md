# Deploy do frontend (Vercel)

SPA em Vite. O backend já está hospedado no Render.

## Passo a passo

1. Suba o projeto `ecommerce-frontend` para um repositório Git (GitHub/GitLab/Bitbucket).
2. Em https://vercel.com, faça login e clique em **Add New → Project**.
3. Importe o repositório do frontend. A Vercel detecta o Vite automaticamente; o `vercel.json` já define:
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Rewrite de SPA (todas as rotas → `index.html`)
4. Em **Environment Variables**, adicione:
   - `VITE_API_URL` = URL pública do backend no Render (ex.: `https://seu-backend.onrender.com`) — **sem barra no final**.
5. Clique em **Deploy**. Ao final, a Vercel gera uma URL pública (ex.: `https://seu-projeto.vercel.app`).

A cada `git push` na branch principal, a Vercel refaz o deploy automaticamente.

## Por que o `vercel.json`

O React Router usa `BrowserRouter`, então rotas como `/admin/products` só existem no cliente. O rewrite garante que, ao acessar/atualizar qualquer rota, o servidor entregue o `index.html` e o roteamento aconteça no navegador (sem 404).

## Checklist

- [ ] `VITE_API_URL` aponta para o backend do Render (sem `/` final).
- [ ] O backend está no ar (no plano free do Render ele "dorme" e leva alguns segundos no primeiro acesso).
- [ ] CORS: o backend usa `app.enableCors()` (libera qualquer origem), então a URL da Vercel funciona sem ajuste. Se um dia restringir origens no backend, inclua o domínio `*.vercel.app`.

## Teste rápido após o deploy

1. Abra a URL da Vercel, navegue até o catálogo (deve listar produtos vindos do Render).
2. Atualize a página em uma rota interna (ex.: `/orders`) — não pode dar 404.
3. Faça login com o admin do seed e confira o painel.
