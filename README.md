# Arquivo MCU — Portal Cinematográfico da Saga Marvel

Portal em **Next.js 15 (App Router) + TypeScript + Tailwind CSS** com estética IMAX, abertura oficial do YouTube, linha do tempo interativa dupla, enciclopédia de personagens, radar de próximos capítulos e arquitetura completa de **SEO + GEO + Atualização Automática**.

## Recursos Principais
- **Abertura Cinematográfica Oficial (YouTube):** Modo cinema widescreen com abertura clássica Marvel (`os2C0TdDphc`) e alternância para vídeo 100% oficial do canal `@marvel` (`QdpxoFcdORI`).
- **Linha do Tempo Dupla (`/linha-do-tempo-mcu`):** Alterne em 1 clique entre **Ordem Cronológica da História** e **Ordem de Lançamento**, com filtros por Saga/Fase/Formato, Modo Sem Spoilers e checklist de maratona salvo no navegador.
- **Resumos em 60 Segundos (`/obras/[slug]`):** Páginas individuais para filmes e séries das Fases 1 a 7 com resumo direto, história completa, impacto no MCU, trailers oficiais e cenas pós-créditos protegidas contra spoilers.
- **Enciclopédia de Personagens (`/personagens` e `/personagens/[slug]`):** Fichas detalhadas de heróis, vilões e variantes.
- **Sempre Atualizado:**
  - Feed RSS oficial do canal **Marvel Entertainment (`@marvel`)** ao vivo com ISR (`revalidate = 3600`), sem precisar de chave.
  - Suporte nativo à **TMDB API** (`TMDB_API_KEY` opcional em `.env.local`) para puxar pôsteres HD, notas e sinopses oficiais em `pt-BR`.
  - Endpoint `/api/cron/refresh` + workflow `.github/workflows/daily-mcu-sync.yml` para revalidação diária automática.
- **SEO & GEO (Google, Discover e IAs):**
  - SSR/SSG/ISR em todas as páginas.
  - JSON-LD (`WebSite`, `ItemList`, `Movie`, `TVSeries`, `Person`, `Article`, `NewsArticle`, `FAQPage`, `VideoObject`, `BreadcrumbList`).
  - `/sitemap.xml`, `/robots.txt`, `/llms.txt` e `/opengraph-image` dinâmico (`1200x630`).

## Como Rodar Localmente
```bash
npm install
npm run build
npm run start
```
Acesse `http://127.0.0.1:4180`.

## Opcional: Ativar Pôsteres HD da TMDB
Crie um arquivo `.env.local` baseado em `.env.example` e preencha `TMDB_API_KEY`.
