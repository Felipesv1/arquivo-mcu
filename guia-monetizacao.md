# Guia de Ativação da Monetização — Arquivo MCU

A infraestrutura técnica de monetização já está 100% instalada no código (zero CLS, compatível com LGPD e preservando o PageSpeed 99–100). Para começar a faturar, basta ativar os canais abaixo e preencher as variáveis de ambiente na Vercel.

---

## 1. Afiliados Amazon Brasil (Comece hoje mesmo — sem mínimo de visitas)
1. Cadastre-se gratuitamente em **`https://associados.amazon.com.br/`**.
2. Copie sua **Tag de Associado** (ex.: `arquivomcu-20`).
3. Na Vercel (**Settings → Environment Variables**), adicione:
   - `NEXT_PUBLIC_AMAZON_TAG=sua-tag-20`
4. Faça **Redeploy**. Automaticamente, todos os blocos **"Maratona & Coleção Oficial"** em todas as **47 obras**, **17 personagens** e na **Linha do Tempo** passarão a usar seu link de afiliado oficial (`rel="sponsored"`).

---

## 2. Domínio Próprio + Google AdSense (Receita recorrente por acesso)
> O Google AdSense exige domínio próprio (não aprova subdomínio `.vercel.app`).

1. Registre um domínio (ex.: `arquivomcu.com.br` no Registro.br por ~R$ 40/ano) e conecte em **Vercel → Settings → Domains**.
2. Atualize `NEXT_PUBLIC_SITE_URL=https://seudominio.com.br` na Vercel.
3. Cadastre o site em **`https://www.google.com/adsense/`**.
   - As páginas exigidas para aprovação já estão prontas e no rodapé/sitemap: `/sobre`, `/politica-de-privacidade`, `/termos-de-uso` e o banner de consentimento LGPD.
4. Assim que o AdSense gerar seu ID (`ca-pub-...`) e os IDs de bloco, adicione na Vercel:
   - `NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX`
   - `NEXT_PUBLIC_ADSENSE_SLOT_HOME=1234567890`
   - `NEXT_PUBLIC_ADSENSE_SLOT_TIMELINE=1234567891`
   - `NEXT_PUBLIC_ADSENSE_SLOT_DETAIL=1234567892`
5. Faça **Redeploy**:
   - A rota **`/ads.txt`** será publicada automaticamente com seu ID do Google AdSense.
   - Os anúncios só carregam após consentimento LGPD e quando o leitor se aproxima do bloco (`IntersectionObserver`), protegendo sua nota no PageSpeed.

---

## 3. Streaming (Disney+) e Apoio Voluntário / Produto Digital
- **Disney+ (Afiliado):** se for aprovado no programa de afiliados do Disney+ (via Awin/Rakuten), substitua `NEXT_PUBLIC_DISNEY_PLUS_URL` pelo seu link rastreável.
- **Apoia.se / Kiwify / Buy Me a Coffee:** preencha `NEXT_PUBLIC_SUPPORT_URL` para ativar automaticamente o botão **"Apoiar o Projeto"** em `/sobre` e no rodapé.
- **E-mail de contato:** atualize `NEXT_PUBLIC_CONTACT_EMAIL` na Vercel com seu e-mail real para atendimento editorial e solicitações LGPD.

---

## 4. Checklist de Segurança (Direitos Autorais)
- Mantenha sempre o aviso de portal independente de fãs (já ativo no rodapé, `/sobre` e `/termos-de-uso`).
- Nunca adicione links para streaming pirata ou downloads de filmes.
- Sempre use links oficiais (Disney+, Amazon, lojas licenciadas) com `rel="sponsored noopener noreferrer"` (já configurado automaticamente).
