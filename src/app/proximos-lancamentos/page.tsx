import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, Radio, Youtube } from "lucide-react";
import { CountdownBanner } from "@/components/CountdownBanner";
import { WorkPosterCard } from "@/components/WorkPosterCard";
import { JsonLd } from "@/components/JsonLd";
import { getNextMajorPremiere, getUpcomingWorks, SITE_META } from "@/data/mcu-index";
import { getLiveMcuCatalog, getOfficialMarvelVideos } from "@/lib/mcu-live";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Próximos Filmes e Séries da Marvel (Calendário MCU 2026, 2027 e Fase 7)",
  description:
    "Radar sempre atualizado com os próximos capítulos do MCU: contagem regressiva ao vivo para Vingadores: Doomsday e Guerras Secretas, calendário da Fase 6 e Fase 7 e vídeos ao vivo do canal oficial @marvel.",
  alternates: { canonical: "/proximos-lancamentos" },
};

export default async function UpcomingPage() {
  const [{ works, lastUpdated, nextMcuApiActive }, officialVideosData] = await Promise.all([
    getLiveMcuCatalog(),
    getOfficialMarvelVideos(6),
  ]);

  const nextPremiere = getNextMajorPremiere(works);
  const upcoming = getUpcomingWorks(works);

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE_META.siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: "Próximos Capítulos",
          item: `${SITE_META.siteUrl}/proximos-lancamentos`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Calendário dos Próximos Filmes e Séries do MCU (Fase 6 e Fase 7)",
      numberOfItems: upcoming.length,
      itemListElement: upcoming.map((w, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${w.title} (${w.displayDate})`,
        url: `${SITE_META.siteUrl}/obras/${w.slug}`,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: "Próximos Filmes e Séries da Marvel: Calendário Atualizado da Fase 6 e Fase 7",
      datePublished: "2026-01-01",
      dateModified: lastUpdated.slice(0, 10),
      author: { "@type": "Organization", name: SITE_META.name },
      publisher: { "@type": "Organization", name: SITE_META.name },
    },
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-400">
            <Link href="/" className="hover:text-white">
              Início
            </Link>{" "}
            / <span className="text-slate-200">Próximos Capítulos</span>
          </nav>

          <header className="max-w-4xl">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#E62429]">
              <Radio className="h-4 w-4 animate-pulse" />
              Sincronizado Automaticamente • Fase 6 & Fase 7
            </p>
            <h1 className="mt-2 font-cinema text-5xl leading-[0.95] text-white sm:text-7xl">
              RADAR DOS PRÓXIMOS CAPÍTULOS DO MCU
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Acompanhe a contagem regressiva ao vivo, o calendário completo de filmes e séries rumo a{" "}
              <strong>Vingadores: Doomsday</strong>, <strong>Vingadores: Guerras Secretas</strong> e a chegada dos{" "}
              <strong>X-Men</strong> na Fase 7 — com atualização automática de vídeos oficiais do canal{" "}
              <code>@marvel</code>.
            </p>
          </header>
        </div>

        <CountdownBanner premiere={nextPremiere} isLiveApi={nextMcuApiActive} />

        <section aria-labelledby="calendario-fase6">
          <div className="flex items-center justify-between gap-4">
            <h2 id="calendario-fase6" className="flex items-center gap-2 font-cinema text-4xl text-white">
              <CalendarClock className="h-7 w-7 text-[#F5C451]" />
              CALENDÁRIO COMPLETO (FASE 6 E FUTURO)
            </h2>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((work) => (
              <WorkPosterCard
                key={work.slug}
                work={work}
                orderBadge={`F${work.phase}`}
              />
            ))}
          </div>
        </section>

        <section aria-labelledby="videos-ao-vivo">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#E62429]">
                <Youtube className="h-4 w-4" />
                {officialVideosData.isLive
                  ? "Feed Atom/RSS Oficial @marvel Conectado Ao Vivo"
                  : "Seleção Oficial @marvel"}
              </p>
              <h2 id="videos-ao-vivo" className="mt-2 font-cinema text-4xl text-white">
                TRAILERS E ANÚNCIOS OFICIAIS RECENTES
              </h2>
            </div>
            <a
              href={SITE_META.officialMarvelChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold uppercase tracking-wider text-red-300 hover:text-white"
            >
              Ver todos no canal @marvel →
            </a>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {officialVideosData.videos.map((v) => (
              <a
                key={v.id}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0D1017] transition hover:-translate-y-1 hover:border-[#E62429]/50"
              >
                <div className="relative aspect-video bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={v.thumbnail}
                    alt={v.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-0.5 text-[10px] font-semibold text-white">
                    {v.publishedAt}
                  </span>
                </div>
                <div className="p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#E62429]">{v.channelName}</p>
                  <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-white group-hover:text-[#F5C451]">
                    {v.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
