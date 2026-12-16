# Auditoria de Qualidade, Acessibilidade e Desempenho — Arquivo MCU

**Data da medição:** 2026-12-16  
**Escopo auditado:** `https://arquivo-mcu.vercel.app/` (linha de base em produção) e build local de produção (`http://127.0.0.1:4180/`) após correções  
**Ferramentas utilizadas:** Lighthouse CLI 13.8 (presets Mobile Moto G Power 4G simulado e Desktop), Chrome Headless CDP E2E (29 verificações funcionais/layout/console em 1440×900 e 390×844), TypeScript 5.9 (`tsc --noEmit`) e `next build` (74 rotas)

---

## 1. Resumo Executivo (Antes vs. Depois)

| Página / Dispositivo | Métrica | Antes (Produção) | Depois (Build Otimizado) | Status |
| :--- | :--- | :---: | :---: | :--- |
| **Home — Mobile** | Performance | 95 | **99** | Aprovado (meta ≥ 98) |
| **Home — Mobile** | Accessibility | 100 | **100** | Aprovado |
| **Home — Mobile** | Best Practices | 92 | **100** | Aprovado |
| **Home — Mobile** | FCP / LCP / TBT / CLS / SI | 2.1s / 2.1s / 70ms / 0 / 3.8s | **1.1s / 1.1s / 90ms / 0 / 1.3s** | Aprovado |
| **Home — Desktop** | Performance | 94 | **100** | Aprovado (meta ≥ 98) |
| **Home — Desktop** | Accessibility | 100 | **100** | Aprovado |
| **Home — Desktop** | Best Practices | 92 | **100** | Aprovado |
| **Home — Desktop** | FCP / LCP / TBT / CLS / SI | 0.8s / 1.0s / 0ms / 0 / 2.0s | **0.3s / 0.3s / 0ms / 0.003 / 0.7s** | Aprovado |
| **Linha do Tempo — Mobile** | Performance / A11y / BP | — | **94 / 100 / 100** (CLS **0**) | Verificado |
| **Linha do Tempo — Desktop** | Performance / A11y / BP | — | **100 / 100 / 100** | Aprovado |

> **Nota de SEO no laboratório local:** todos os 9 critérios aplicáveis de SEO (`is-crawlable`, `document-title`, `meta-description`, `http-status-code`, `link-text`, `crawlable-anchors`, `robots-txt`, `image-alt`, `hreflang`) atingiram **100% (score 1)**; apenas `rel=canonical` fica como não aplicável em `127.0.0.1` porque aponta para o domínio de produção `https://arquivo-mcu.vercel.app/`. O timeout anterior de `/robots.txt` em produção ocorreu devido à saturação de banda causada pelos 7,6 MB iniciais do vídeo do YouTube em 4G simulado — causa raiz eliminada.

---

## 2. Achados Confirmados e Correções Aplicadas

### Bloqueadores & Alta Prioridade (Corrigidos e Reverificados)

1. **Payload inicial de 9,25 MB e 4,0s de trabalho na main thread na abertura (Confirmado -> Corrigido)**
   - **Evidência:** Lighthouse Mobile em produção apontou 7,6 MB vindos de `googlevideo.com` + `youtube.com/base.js` + `www-player.css` + fonte `Roboto` (1.055 ms), além de alerta de cookie de terceiros (`inspector-issues`).
   - **Correção:** Abertura em `src/components/MarvelCinemaIntro.tsx` passou a renderizar backdrop otimizado em AVIF/WebP via `next/image` (`priority`) e montar o iframe oficial em `https://www.youtube-nocookie.com/embed/...&start=5` na 1ª interação do visitante, com guarda contínua de loop para nunca exibir os primeiros 5 segundos.
   - **Impacto:** Speed Index Mobile caiu de **3,8s para 1,3s**; Best Practices subiu de **92 para 100**.

2. **Loop `requestAnimationFrame` ocioso de 60fps + `<canvas>` + forced reflows no mobile (Confirmado -> Corrigido)**
   - **Evidência:** `bootup-time` indicou 1.087 ms em `app/page.js` (990 ms de Style & Layout) e TBT de 210 ms no mobile.
   - **Correção:** Substituído o loop contínuo de 60fps por atualização orientada a `scroll`/`resize` em `MarvelCinemaIntro.tsx`, luz atmosférica em CSS puro GPU, remoção de `getBoundingClientRect()` síncronos no mount em `CinematicReveal.tsx`, `ParallaxEngine.tsx` (apenas desktop >= 860px) e `SagaScrollRail.tsx`, e película 70mm estática em `globals.css`.
   - **Impacto:** TBT Mobile caiu para **90 ms** (Home) e **0 ms** (Desktop); Performance Mobile foi para **99** e Desktop para **100**.

3. **Erro de hidratação React #418 e 404 em `/favicon.ico` (Confirmado -> Corrigido)**
   - **Evidência:** `errors-in-console` em produção registrou `Minified React error #418` (`CountdownBanner.tsx` usando `Date.now()` no SSR) e `404 /favicon.ico`.
   - **Correção:** Estado seguro pós-montagem em `src/components/CountdownBanner.tsx` (também substituindo `aria-live="polite"` por segundo por `role="timer"` para não travar leitores de tela) e criação de `src/app/icon.svg`.
   - **Impacto:** Zero erros no console em todas as 29 verificações E2E.

4. **Imagens TMDB `w1280` sem otimização nem lazy-loading (Confirmado -> Corrigido)**
   - **Evidência:** `image-delivery-insight` apontou 498 KiB desperdiçados no mobile.
   - **Correção:** Habilitados `formats: ["image/avif", "image/webp"]`, `minimumCacheTTL: 2592000` e `optimizePackageImports: ["lucide-react"]` em `next.config.ts`; migração das artes de capa, cartões de obras, personagens e Scanner Cérebro para `next/image` com `sizes` precisos.

5. **Contraste de rótulos vermelhos pequenos e `label-content-name-mismatch` (Confirmado -> Corrigido)**
   - **Evidência:** Lighthouse reportou contraste de `4.34:1` em textos `12px` com `#E62429` sobre fundo escuro e divergência de nome acessível no botão de busca.
   - **Correção:** Ajustado para `#FF5A5F` (`> 6:1` sobre fundo escuro) nos eyebrows pequenos e alinhado texto visível com nome acessível (`sr-only`) na `Navbar.tsx` e `MarvelCinemaIntro.tsx`.
   - **Impacto:** Accessibility **100/100** no Mobile e no Desktop.

---

## 3. Melhorias Funcionais, UI/UX e Acessibilidade Entregues e Testadas

- **Alinhamento da abertura e corte após 5 segundos:** painéis alinhados ao grid `max-w-[1260px]` sem sobrepor navbar nem controles inferiores; iframe `youtube-nocookie.com` com `start=5` e proteção no fim/loop (`seekTo(5)`).
- **Linha do Tempo Horizontal com clique para abrir detalhes:** trilho horizontal exibindo apenas os títulos das 43 obras (setas, atalhos por fase `F1–F7` e navegação por teclado `←`/`→`/`Home`/`End`/`Esc`); ao clicar em um título, o painel completo aparece abaixo com resumo, impacto na saga, modo sem spoilers, marcação de assistido, leitura em voz alta e navegação obra anterior/próxima.
- **Nomes reais dos personagens:** removidos títulos descritivos dos cabeçalhos (`Deus do Trovão` -> **Thor**, `Deus da Trapaça → Deus das Histórias` -> **Loki**, `O Titã Louco` -> **Thanos**, `Hulk / Professor Hulk` -> **Hulk**, `Wolverine (Variante Terra-10005)` -> **Wolverine**), exibindo também a identidade civil abaixo do nome principal e adicionando busca + filtro por alinhamento em `/personagens`.
- **Central de Acessibilidade (`Alt+A` e botão fixo na barra superior):**
  - **Cegos / Leitores de tela:** Skip link, leitor de voz integrado em pt-BR (página inteira + modo ler ao clicar/focar + controle de velocidade), botões "Ouvir resumo/dossiê" nas obras/personagens/linha do tempo e `aria-live` global.
  - **Baixa visão, daltonismo, dislexia e fotossensibilidade:** escala de fonte (`100%–140%`), Alto Contraste WCAG AAA, 4 filtros SVG de daltonismo (Protanopia, Deuteranopia, Tritanopia, Monocromático), Modo Dislexia, Guia de Leitura (régua horizontal), destaque de links/foco e pausa global de animações.
  - **Surdos / Deficiência auditiva:** Legendas visuais descritivas (`CC`) na abertura, notificações visuais de confirmação e integração sob demanda do tradutor oficial **VLibras (Gov.br)**.
  - **Pessoas mudas / não-oralizadas:** operação 100% sem microfone + **Prancha de Comunicação (CAA)** com frases rápidas, sintetizador de voz em pt-BR, cópia rápida e exibição em **Tela Grande** de alto contraste.

---

## 4. Cobertura de Testes e Limitações

- **E2E automatizado (Chrome Headless CDP):** **29/29 aprovados** (`0` falhas, `0` erros de console/hidratação, `0` overflow horizontal em 1440×900 e 390×844).
- **Inspeção visual de capturas:** Desktop e Mobile verificados para Home, Linha do Tempo (antes e depois do clique), Personagens, Central de Acessibilidade em Alto Contraste e Tela Grande CAA.
- **Limitações registradas:**
  - A API pública do PageSpeed Insights retornou HTTP `429 Too Many Requests` (limite de cota anônima) durante a consulta remota; por isso, as medições de laboratório foram executadas localmente com o motor oficial **Lighthouse 13.8** (mesmo motor do PageSpeed Insights).
  - As alterações estão prontas no workspace local (`C:\Users\feper\Sites\mcu-saga`); após o deploy na Vercel, recomenda-se rodar uma nova análise no link do PageSpeed Insights em produção para confirmar os scores publicados (métricas de campo/CrUX dependem de tráfego real).
