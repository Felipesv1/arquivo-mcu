import type { Metadata } from "next";
import Link from "next/link";
import { TimelineInteractive } from "@/components/TimelineInteractive";
import { JsonLd } from "@/components/JsonLd";
import { getWorksByChronologicalOrder, SITE_META } from "@/data/mcu-index";
import { getLiveMcuCatalog } from "@/lib/mcu-live";
import { MCU_FAQ } from "@/data/faq";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Linha do Tempo Completa da Marvel (Ordem Cronológica e de Lançamento)",
  description:
    "Guia definitivo e sempre atualizado da linha do tempo do MCU: alterne entre ordem cronológica da história e ordem de lançamento, filtre por Fases 1 a 7, marque o que já assistiu e leia resumos sem spoilers.",
  alternates: { canonical: "/linha-do-tempo-mcu" },
};

export default async function TimelinePage() {
  const { works } = await getLiveMcuCatalog();
  const chronological = getWorksByChronologicalOrder(works);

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

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-400">
          <Link href="/" className="hover:text-white">
            Início
          </Link>{" "}
          / <span className="text-slate-200">Linha do Tempo MCU</span>
        </nav>

        <header className="mb-10 max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#E62429]">
            Fases 1 a 7 • Da Segunda Guerra às Guerras Secretas
          </p>
          <h1 className="mt-2 font-cinema text-5xl leading-[0.95] text-white sm:text-7xl">
            LINHA DO TEMPO COMPLETA DA SAGA MCU
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            <strong>Resumo direto:</strong> A história do MCU começa cronologicamente em{" "}
            <em>Capitão América: O Primeiro Vingador</em> (1943) e segue até <em>Vingadores: Doomsday</em> (2026) e{" "}
            <em>Vingadores: Guerras Secretas</em> (2027). Use os controles abaixo para alternar entre{" "}
            <strong>Ordem Cronológica</strong> e <strong>Ordem de Lançamento</strong> e acompanhar sua maratona.
          </p>
        </header>

        <TimelineInteractive works={works} />

        {/* Tabela Semântica de Referência Rápida (ouro puro para SEO, Featured Snippets e IAs) */}
        <section className="mt-20 rounded-3xl border border-white/10 bg-[#0D1017] p-6 sm:p-8">
          <h2 className="font-cinema text-3xl text-white sm:text-4xl">
            TABELA RÁPIDA: ORDEM CRONOLÓGICA OFICIAL DO MCU
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Visão condensada em tabela para consulta imediata de ano na história, fase e data de estreia.
          </p>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/15 text-[11px] uppercase tracking-wider text-slate-400">
                  <th className="py-3 pr-4">#</th>
                  <th className="py-3 pr-4">Título</th>
                  <th className="py-3 pr-4">Ano na História</th>
                  <th className="py-3 pr-4">Fase</th>
                  <th className="py-3 pr-4">Formato</th>
                  <th className="py-3">Estreia</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-slate-200">
                {chronological.map((w) => (
                  <tr key={w.slug} className="hover:bg-white/[0.03]">
                    <td className="py-3 pr-4 font-cinema text-lg text-[#F5C451]">{w.chronologicalOrder}</td>
                    <td className="py-3 pr-4 font-semibold">
                      <Link href={`/obras/${w.slug}`} className="hover:text-[#F5C451] hover:underline">
                        {w.title}
                      </Link>
                    </td>
                    <td className="py-3 pr-4 text-slate-300">{w.timelineYear}</td>
                    <td className="py-3 pr-4 text-slate-400">Fase {w.phase}</td>
                    <td className="py-3 pr-4 capitalize text-slate-400">{w.format}</td>
                    <td className="py-3 text-slate-400">{w.releaseDate.slice(0, 4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
