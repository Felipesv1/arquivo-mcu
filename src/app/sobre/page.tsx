import type { Metadata } from "next";
import Link from "next/link";
import { Accessibility, Film, HeartHandshake, Mail, ShieldCheck } from "lucide-react";
import { ALL_MCU_WORKS, SITE_META } from "@/data/mcu-index";
import { MCU_CHARACTERS } from "@/data/characters";
import { MONETIZATION_CONFIG } from "@/lib/monetization";

export const metadata: Metadata = {
  title: "Sobre o Arquivo MCU — Missão Editorial, Fontes e Transparência",
  description:
    "Conheça o Arquivo MCU: portal editorial independente dedicado à cronologia oficial, resumos e personagens do Universo Cinematográfico Marvel, com acessibilidade WCAG e transparência sobre anúncios e afiliados.",
  alternates: { canonical: "/sobre" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[980px] space-y-8 px-5 pb-20 pt-32 sm:px-8">
      <div className="cine-panel">
        <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#B4AFA6]">
          <Link href="/" className="hover:text-[#F4F0E8]">
            Abertura
          </Link>{" "}
          / <span className="text-[#D9B26F]">Sobre o Portal</span>
        </nav>

        <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B26F]">
          Portal Editorial Independente
        </span>
        <h1 className="mt-3 font-cinema text-5xl leading-[0.95] text-[#F4F0E8] sm:text-7xl">
          SOBRE O ARQUIVO MCU
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#D2CCC2] sm:text-base">
          O <strong className="text-[#F4F0E8]">{SITE_META.name}</strong> é um guia cinematográfico independente em
          português criado para ajudar novos espectadores e fãs veteranos a acompanhar toda a história do Universo
          Cinematográfico Marvel — das Fases 1 a 7, reunindo{" "}
          <strong className="text-[#F4F0E8]">{ALL_MCU_WORKS.length} obras</strong> e{" "}
          <strong className="text-[#F4F0E8]">{MCU_CHARACTERS.length} dossiês de personagens</strong> em ordem
          cronológica e de lançamento.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="cine-panel !p-6">
          <h2 className="flex items-center gap-2 font-cinema text-2xl text-[#F4F0E8]">
            <Film className="h-5 w-5 text-[#E62429]" aria-hidden="true" />
            METODOLOGIA & FONTES
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#C2BDB4]">
            A ordem cronológica segue como referência principal o livro oficial{" "}
            <em className="text-[#F4F0E8]">The Marvel Cinematic Universe: An Official Timeline</em> (Marvel Studios /
            DK) e a cronologia oficial do Disney+. Metadados, trailers e calendário são enriquecidos automaticamente
            pelo canal oficial <strong className="text-[#F4F0E8]">@marvel</strong> no YouTube, TMDB, TVMaze e
            WhenIsNextMCU.
          </p>
        </section>

        <section className="cine-panel !p-6">
          <h2 className="flex items-center gap-2 font-cinema text-2xl text-[#F4F0E8]">
            <Accessibility className="h-5 w-5 text-[#FACC15]" aria-hidden="true" />
            COMPROMISSO COM ACESSIBILIDADE
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#C2BDB4]">
            O portal inclui Central de Acessibilidade nativa (atalho <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-xs text-white">Alt+A</kbd>) com
            leitor de voz em português, Alto Contraste WCAG AAA, filtros para daltonismo, Modo Dislexia, Guia de
            Leitura, legendas descritivas, tradutor VLibras e Prancha de Comunicação (CAA) para pessoas não-oralizadas.
          </p>
        </section>
      </div>

      <section className="cine-panel !p-6 sm:!p-8">
        <h2 className="flex items-center gap-2 font-cinema text-3xl text-[#F4F0E8]">
          <ShieldCheck className="h-6 w-6 text-[#38BDF8]" aria-hidden="true" />
          TRANSPARÊNCIA, DIREITOS AUTORAIS & MONETIZAÇÃO
        </h2>
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#D2CCC2]">
          <p>
            O <strong className="text-[#F4F0E8]">Arquivo MCU</strong> é um projeto editorial independente feito de fãs
            para fãs, <strong className="text-[#F4F0E8]">sem afiliação oficial com a Marvel Studios, Marvel Entertainment ou The Walt Disney Company</strong>.
            Todas as marcas registradas, personagens, pôsteres e vídeos oficiais incorporados pertencem aos seus
            respectivos detentores.
          </p>
          <p>
            Não hospedamos nem distribuímos filmes ou séries para download ou streaming não autorizado — todos os botões
            de visualização direcionam exclusivamente para plataformas oficiais como o Disney+.
          </p>
          <p>
            Para manter o projeto gratuito, rápido e sempre atualizado, o portal pode exibir anúncios contextuais (via
            Google AdSense, mediante seu consentimento LGPD) e links de afiliado para livros, HQs e colecionáveis
            licenciados em lojas como a Amazon Brasil. Como Associado da Amazon, ganhamos com compras qualificadas sem
            nenhum acréscimo no preço para você.
          </p>
        </div>
      </section>

      <section className="cine-panel !p-6 sm:!p-8">
        <h2 className="flex items-center gap-2 font-cinema text-3xl text-[#F4F0E8]">
          <Mail className="h-6 w-6 text-[#D9B26F]" aria-hidden="true" />
          CONTATO EDITORIAL & APOIO
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#D2CCC2]">
          Encontrou alguma informação para atualizar, deseja propor parceria ou exercer seus direitos sob a LGPD?
          Escreva para{" "}
          <a
            href={`mailto:${MONETIZATION_CONFIG.contactEmail}`}
            className="font-semibold text-[#D9B26F] underline hover:text-white"
          >
            {MONETIZATION_CONFIG.contactEmail}
          </a>
          .
        </p>

        {MONETIZATION_CONFIG.supportUrl && (
          <div className="mt-5">
            <a
              href={MONETIZATION_CONFIG.supportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#D9B26F] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#070709] transition hover:brightness-110"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              Apoiar o Arquivo MCU
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
