import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TimelineInteractive } from "@/components/TimelineInteractive";
import { ParallaxEngine } from "@/components/ParallaxEngine";
import { CinematicReveal } from "@/components/CinematicReveal";
import { SagaScrollRail, type ScrollChapter } from "@/components/SagaScrollRail";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateShelf } from "@/components/AffiliateShelf";
import { getWorksByChronologicalOrder, SITE_META } from "@/data/mcu-index";
import { getLiveMcuCatalog } from "@/lib/mcu-live";
import { MCU_FAQ } from "@/data/faq";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Linha do Tempo Completa da Marvel (Ordem Cronológica e de Lançamento)",
  description:
    "Guia definitivo da linha do tempo do MCU: alterne entre ordem cronológica da história e ordem de lançamento, filtre por Fases 1 a 7, marque o que já assistiu e leia resumos sem spoilers.",
  alternates: { canonical: "/linha-do-tempo-mcu" },
};

const TIMELINE_CHAPTERS: ScrollChapter[] = [
  { id: "topo-timeline", label: "Início", accent: "#E62429" },
  { id: "linha-interativa", label: "Linha do Tempo", accent: "#D9B26F" },
  { id: "tabela-cronologica", label: "Tabela Rápida", accent: "#38BDF8" },
];

export default async function TimelinePage() {
  const { works } = await getLiveMcuCatalog();
  const chronological = getWorksByChronologicalOrder(works);
  const timelineWorks = works.map(
    ({
      fullStory: _fs,
      postCredits: _pc,
      characterSlugs: _cs,
      watchBeforeSlugs: _wb,
      watchAfterSlugs: _wa,
      ...slim
    }) => slim
  );

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE_META.siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Linha do Tempo MCU",
          item: `${SITE_META.siteUrl}/linha-do-tempo-mcu`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Ordem Cronológica Completa do Universo Cinematográfico Marvel (MCU)",
      numberOfItems: chronological.length,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      itemListElement: chronological.map((w, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${w.title} (${w.timelineYear})`,
        url: `${SITE_META.siteUrl}/obras/${w.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MCU_FAQ.slice(0, 3).map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <ParallaxEngine />
      <SagaScrollRail chapters={TIMELINE_CHAPTERS} />

      {/* HERO CINEMA 70MM DA LINHA DO TEMPO */}
      <section id="topo-timeline" className="cine-chapter !min-h-[72vh] !pt-32">
        <Image
          src="https://image.tmdb.org/t/p/w1280/mDfJG3LC3Dqb67AZ52x3Z0jU0uB.jpg"
          alt=""
          width={1280}
          height={720}
          priority
          sizes="(max-width: 860px) 100vw, 68vw"
          quality={65}
          aria-hidden="true"
          data-parallax="60"
          className="cine-art cine-art--right"
        />

        <div className="mx-auto grid w-full max-w-[1260px] lg:grid-cols-[minmax(0,680px)_1fr]">
          <CinematicReveal variant="bifrost">
            <div className="cine-panel">
              <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#9A948A]">
                <Link href="/" className="hover:text-[#F4F0E8]">
                  Abertura
                </Link>{" "}
                / <span className="text-[#D9B26F]">Linha do Tempo</span>
              </nav>

              <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-[#D9B26F]">
                Fases 1 a 7 · 1943 até o Multiverso
              </span>
              <h1 className="mt-3 font-cinema text-5xl leading-[0.94] text-[#F4F0E8] sm:text-7xl">
                LINHA DO TEMPO COMPLETA DA SAGA MCU
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#C2BDB4] sm:text-base">
                Percorra a linha do tempo na horizontal — de <em className="text-[#F4F0E8]">Capitão América: O Primeiro Vingador</em> (1943) até{" "}
                <em className="text-[#F4F0E8]">Vingadores: Doomsday</em>, <em className="text-[#F4F0E8]">Guerras Secretas</em> e a Era dos X-Men — e{" "}
                <strong className="text-[#D9B26F]">clique em qualquer título</strong> para abrir suas informações completas.
              </p>
            </div>
          </CinematicReveal>
        </div>
      </section>

      <section id="linha-interativa" className="relative z-10 mx-auto max-w-[1260px] space-y-8 px-5 pb-16 sm:px-8">
        <TimelineInteractive works={timelineWorks} />
        <AdSlot slotKey="timeline" />
        <AffiliateShelf
          contextType="timeline"
          contextTitle="Saga Marvel"
          searchTopic="Marvel Studios"
          compact
        />
      </section>

      {/* TABELA RÁPIDA DE REFERÊNCIA */}
      <section id="tabela-cronologica" className="cine-chapter !min-h-0 !py-16">
        <Image
          src="https://image.tmdb.org/t/p/w1280/q3jHCb4dMfYF6ojikKuHd6LscxC.jpg"
          alt=""
          width={1280}
          height={720}
          sizes="100vw"
          quality={62}
          loading="lazy"
          aria-hidden="true"
          data-parallax="42"
          className="cine-art cine-art--bg"
        />

        <div className="mx-auto w-full max-w-[1260px]">
          <CinematicReveal variant="fade-up">
            <details className="cine-panel group">
              <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B26F]">
                    Referência Condensada
                  </span>
                  <h2 className="mt-2 font-editorial text-2xl text-[#F4F0E8] sm:text-4xl">
                    Tabela completa de consulta rápida ({chronological.length} obras)
                  </h2>
                </div>
                <span className="rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] transition group-open:border-[#D9B26F] group-open:text-[#D9B26F]">
                  Expandir / Recolher Tabela
                </span>
              </summary>

              <div className="mt-6 overflow-x-auto border-t border-white/10 pt-5">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-white/15 text-[11px] uppercase tracking-wider text-[#B4AFA6]">
                      <th scope="col" className="py-3 pr-4">#</th>
                      <th scope="col" className="py-3 pr-4">Título</th>
                      <th scope="col" className="py-3 pr-4">Ano na História</th>
                      <th scope="col" className="py-3 pr-4">Fase</th>
                      <th scope="col" className="py-3 pr-4">Formato</th>
                      <th scope="col" className="py-3">Estreia</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-[#E0DBD2]">
                    {chronological.map((w) => (
                      <tr key={w.slug} className="hover:bg-white/[0.03]">
                        <td className="py-3 pr-4 font-cinema text-lg text-[#D9B26F]">{w.chronologicalOrder}</td>
                        <td className="py-3 pr-4 font-semibold">
                          <Link href={`/obras/${w.slug}`} className="hover:text-[#D9B26F] hover:underline">
                            {w.title}
                          </Link>
                        </td>
                        <td className="py-3 pr-4 text-[#D2CCC2]">{w.timelineYear}</td>
                        <td className="py-3 pr-4 text-[#B4AFA6]">Fase {w.phase}</td>
                        <td className="py-3 pr-4 capitalize text-[#B4AFA6]">{w.format}</td>
                        <td className="py-3 text-[#B4AFA6]">{w.releaseDate.slice(0, 4)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </CinematicReveal>
        </div>
      </section>
    </>
  );
}
