# Entrega e Guia de Publicação — Arquivo MCU

## Resumo do Projeto
- **Projeto:** Arquivo MCU — Portal Cinematográfico da Saga Marvel (Fases 1 a 7)
- **Diretório Local:** `C:\Users\feper\Sites\mcu-saga`
- **Repositório GitHub:** `https://github.com/Felipesv1/arquivo-mcu` (branch `main`, commit publicado `c68ff6f`)
- **URL em Produção (Verificada HTTP 200):** `https://arquivo-mcu.vercel.app/`
- **Status da Auditoria em Produção (2026-12-15):**
  - Rotas verificadas `HTTP 200`: `/`, `/linha-do-tempo-mcu`, `/personagens`, `/proximos-lancamentos`, `/sitemap.xml` (63 URLs), `/robots.txt`, `/llms.txt`, `/api/mcu-live`.
  - APIs ativas em produção: `WhenIsNextMCU` (`true`), `TVMaze` (`true`), `YouTube @marvel RSS` (`true`).
  - **Pendências na Vercel para 100% SEO + HD:** cadastrar `NEXT_PUBLIC_SITE_URL=https://arquivo-mcu.vercel.app` e `TMDB_API_KEY` nas Environment Variables da Vercel e fazer Redeploy.

## Variáveis de Ambiente (`.env.example`)
> Nunca faça commit de `.env.local` nem de chaves reais (já bloqueado no `.gitignore`).

| Variável | Escopo | Obrigatória | Finalidade |
| :--- | :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Pública (Cliente + Servidor) | Sim (em produção) | URL pública na Vercel (ex.: `https://arquivo-mcu.vercel.app`) usada em `sitemap.xml`, `robots.txt`, `llms.txt`, canonical e Open Graph. |
| `TMDB_API_KEY` | Privada (Apenas Servidor) | Recomendada | Chave v3 ou Bearer Token v4 gratuita da TMDB (`https://www.themoviedb.org/settings/api`). Ativa pôsteres HD, backdrops, notas e sinopses `pt-BR` de todas as 43 obras. |
| `CRON_SECRET` | Privada (Apenas Servidor) | Opcional | Protege `/api/cron/refresh` (a Vercel envia automaticamente no Cron diário configurado em `vercel.json`). |

## APIs Conectadas
- **Ativas sem chave (já funcionando):**
  - `https://whenisthenextmcufilm.com/api` (próximos filmes e pôsteres oficiais)
  - `https://api.tvmaze.com` (pôsteres HD e notas das séries do MCU)
  - `https://www.youtube.com/feeds/videos.xml?channel_id=UCvC4D8onUfXzvjTOM-dBfEA` (vídeos ao vivo do canal oficial `@marvel`)
- **Pronta para ativar:**
  - `https://api.themoviedb.org/3` (aceita tanto chave v3 quanto Bearer Token v4 em `TMDB_API_KEY`)

## Passo a Passo para Publicar no GitHub + Vercel
1. **Criar repositório no GitHub** (ex.: `https://github.com/new` com o nome `arquivo-mcu`, vazio, sem README).
2. **Conectar e enviar o código já commitado:**
   ```powershell
   cd C:\Users\feper\Sites\mcu-saga
   git remote add origin https://github.com/Felipesv1/arquivo-mcu.git
   git push -u origin main
   ```
3. **Importar na Vercel (`https://vercel.com/new`):**
   - Selecione o repositório `Felipesv1/arquivo-mcu`.
   - Framework detectado automaticamente: **Next.js** (Build Command: `npm run build`).
   - Em **Environment Variables**, cadastre:
     - `NEXT_PUBLIC_SITE_URL` = URL final do projeto na Vercel (atualize após o primeiro deploy se necessário e faça Redeploy)
     - `TMDB_API_KEY` = sua chave gratuita da TMDB
     - `CRON_SECRET` = uma string aleatória segura
4. **Verificação Pós-Deploy:**
   - Acesse `/`, `/linha-do-tempo-mcu`, `/personagens`, `/proximos-lancamentos`, `/api/mcu-live`, `/sitemap.xml` e `/llms.txt` na URL publicada.
   - Confirme em `/api/mcu-live` que `tmdbApi.connected` está `true`.

## Manutenção e Rollback
- **Atualização automática:** A Vercel executa `GET /api/cron/refresh` todo dia às 08h00 (Brasília / `0 11 * * *` UTC) via `vercel.json`, revalidando cache ISR, feed `@marvel`, TMDB, `sitemap.xml` e `llms.txt`.
- **Recuperação / Rollback:** No painel da Vercel em **Deployments**, clique nos três pontos de qualquer versão anterior estável e selecione **Promote to Production** (ou reverta o commit no Git com `git revert <hash>`).
