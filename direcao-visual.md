# Direção Visual — Arquivo MCU (Edição Cinema 70mm)

## Personalidade e Referência
Inspirado na linguagem editorial cinematográfica de alta costura (como *Barbearia Braga* e páginas de lançamento Apple TV+ / IMAX): zero aparência de "dashboard de caixinhas", máximo respiro, fotografia sangrada e fundida ao fundo sem bordas retangulares, tipografia monumental e narrativa conduzida pela rolagem.

## Paleta e Papéis
- `--fundo: #070709` — preto película 70mm (base contínua em que toda fotografia se dissolve).
- `--fundo-2: #111116` — superfície secundária.
- `--texto: #f4f0e8` — marfim quente cinematográfico (conforto de leitura sem branco clínico estourado).
- `--texto-suave: #b4afa6` — corpo editorial e metadados.
- `--acento: #e62429` — vermelho Marvel (CTAs principais, selo editorial, foco ativo).
- `--ouro: #d9b26f` — dourado cósmico (Saga do Infinito, rótulos numerados `01`–`06`, detalhes finos).
- `--mutante: #facc15` — amarelo X-Men (Capítulo Cérebro & Era dos Mutantes).
- `--multiverso: #38bdf8` — azul quântico (Fase 6, AVT e Incursões).
- `--painel: rgb(14 14 19 / 0.56)` + `backdrop-filter: blur(20px) saturate(1.15)` + borda `rgb(244 240 232 / 0.11)`.

## Tipografia
- **Display Cinematográfico:** `Bebas Neue` (títulos monumentais de cartaz e capítulos) + `Fraunces` (subtítulos e frases de impacto em cena, peso leve `300`, `text-wrap: balance`).
- **Editorial:** `Inter Tight` (`clamp(16px, 1.05vw, 18px)/1.68`), leitura fluida em desktop e celular.

## Tratamento de Imagem e Movimento
- **Artes fundidas (`.arte--direita`, `.arte--esquerda`, `.arte--fundo`):** `mask-image` composta (`mask-composite: intersect`) + `mix-blend-mode: lighten` + parallax suave (`translate3d(0, c * -56px, 0) scale(1.08)`), eliminando qualquer recorte quadrado duro.
- **Grão de película 70mm:** ruído SVG `feTurbulence` em 4 passos/segundo (`opacity: 0.055`, desativado em `prefers-reduced-motion`).
- **Abertura Sticky (`380vh` → `100svh`):** vídeo oficial da Marvel em autoplay contínuo + 4 `.momento` que aparecem e se dissolvem (`opacity + translateY + blur`) conforme o progresso real da rolagem, com fallback estático imediato em `prefers-reduced-motion`.
