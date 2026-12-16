import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Youtube } from "lucide-react";
import { CountdownBanner } from "@/components/CountdownBanner";
import { WorkPosterCard } from "@/components/WorkPosterCard";
import { CinematicReveal } from "@/components/CinematicReveal";
import { ParallaxEngine } from "@/components/ParallaxEngine";
import { SagaScrollRail, type ScrollChapter } from "@/components/SagaScrollRail";
import { JsonLd } from "@/components/JsonLd";
import { getNextMajorPremiere, getUpcomingWorks, SITE_META } from "@/data/mcu-index";
import { getLiveMcuCatalog, getOfficialMarvelVideos } from "@/lib/mcu-live";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Próximos Filmes e Séries da Marvel (Calendário MCU 2026, 2027 e Fase 7)",
  description:
    "Calendário completo dos próximos capítulos do MCU: contagem regressiva para Vingadores: Doomsday e Guerras Secretas, Fase 6, Fase 7 com X-Men e trailers oficiais do canal @marvel.",
  alternates: { canonical: "/proximos-lancamentos" },
};

const UPCOMING_CHAPTERS: ScrollChapter[] = [
  { id: "topo-proximos", label: "Estreia", accent: "#E62429" },
  { id: "calendario-fase6", label: "Fase 6 & 7", accent: "#38BDF8" },
  { id: "videos-marvel", label: "Trailers", accent: "#D9B26F" },
];

export default async function UpcomingPage() {
  const [{ works, lastUpdated }, officialVideosData] = await Promise.all([
    getLiveMcuCatalog(),
    getOfficialMarvelVideos(6),
  ]);

  const nextPremiereFull = getNextMajorPremiere(works);
  const nextPremiere = {
    slug: nextPremiereFull.slug,
    title: nextPremiereFull.title,
    phase: nextPremiereFull.phase,
    displayDate: nextPremiereFull.displayDate,
    releaseDate: nextPremiereFull.releaseDate,
    summary60s: nextPremiereFull.summary60s,
    livePosterUrl: nextPremiereFull.livePosterUrl,
  };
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
      headline: "Próximos Filmes e Séries da Marvel: Calendário da Fase 6 e Fase 7",
      datePublished: "2026-01-01",
      dateModified: lastUpdated.slice(0, 10),
      author: { "@type": "Organization", name: SITE_META.name },
      publisher: { "@type": "Organization", name: SITE_META.name },
    },
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <ParallaxEngine />
      <SagaScrollRail chapters={UPCOMING_CHAPTERS} />

      {/* HERO CINEMA 70MM DOS PRÓXIMOS CAPÍTULOS */}
      <section id="topo-proximos" className="cine-chapter !pt-32">
        <Image
          src="https://image.tmdb.org/t/p/w1280/dWqNVcZ0NOK9MCNdI6qHTcuSzZ3.jpg"
          alt=""
          width={1280}
          height={720}
          priority
          sizes="(max-width: 860px) 100vw, 68vw"
          quality={65}
          aria-hidden="true"
          data-parallax="64"
          className="cine-art cine-art--right"
        />

        <div className="mx-auto w-full max-w-[1260px] space-y-10">
          <div className="grid lg:grid-cols-[minmax(0,680px)_1fr]">
            <CinematicReveal variant="multiverse">
              <div className="cine-panel">
                <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#9A948A]">
                  <Link href="/" className="hover:text-[#F4F0E8]">
                    Abertura
                  </Link>{" "}
                  / <span className="text-[#D9B26F]">Próximos Capítulos</span>
                </nav>

                <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-[#FF5A5F]">
                  Calendário Cinematográfico · Fase 6 & Fase 7
                </span>
                <h1 className="mt-3 font-cinema text-5xl leading-[0.94] text-[#F4F0E8] sm:text-7xl">
                  PRÓXIMOS CAPÍTULOS DO MCU
                </h1>
                <p className="mt-4 text-sm leading-relaxed text-[#B4AFA6] sm:text-base">
                  Acompanhe a contagem regressiva e todas as estreias rumo a{" "}
                  <strong className="text-[#F4F0E8]">Vingadores: Doomsday</strong>,{" "}
                  <strong className="text-[#F4F0E8]">Vingadores: Guerras Secretas</strong> e a chegada dos{" "}
                  <strong className="text-[#FACC15]">X-Men</strong> nos cinemas.
                </p>
              </div>
            </CinematicReveal>
          </div>

          <CinematicReveal variant="portal">
            <CountdownBanner premiere={nextPremiere} />
          </CinematicReveal>
        </div>
      </section>

      {/* CALENDÁRIO COMPLETO FASE 6 E 7 */}
      <section id="calendario-fase6" className="cine-chapter !min-h-0 !py-16">
        <Image
          src="https://image.tmdb.org/t/p/w1280/s94NjfKkcSczZ1FembwmQZwsuwY.jpg"
          alt=""
          width={1280}
          height={720}
          sizes="100vw"
          quality={62}
          loading="lazy"
          aria-hidden="true"
          data-parallax="48"
          className="cine-art cine-art--bg"
        />

        <div className="mx-auto w-full max-w-[1260px] space-y-10">
          <CinematicReveal variant="fade-up">
            <div className="cine-panel">
              <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-[#38BDF8]">
                Horizonte da Saga
              </span>
              <h2 className="mt-2 font-editorial text-3xl text-[#F4F0E8] sm:text-5xl">
                Filmes e séries confirmados da Fase 6 e além
              </h2>
            </div>
          </CinematicReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((work, i) => (
              <CinematicReveal
                key={work.slug}
                variant={work.slug === "x-men-mcu-fase-7" ? "claw-slash" : "fade-up"}
                delayMs={(i % 3) * 90}
              >
                <WorkPosterCard work={work} orderBadge={`F${work.phase}`} />
              </CinematicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TRAILERS DO CANAL @MARVEL */}
      <section id="videos-marvel" className="cine-chapter !min-h-0 !py-16">
        <div className="mx-auto w-full max-w-[1260px] space-y-8">
          <CinematicReveal variant="fade-up">
            <div className="cine-panel flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#FF5A5F]">
                  <Youtube className="h-4 w-4" />
                  Canal Oficial Marvel Entertainment (@marvel)
                </span>
                <h2 className="mt-2 font-editorial text-3xl text-[#F4F0E8] sm:text-4xl">
                  Trailers e anúncios oficiais recentes
                </h2>
              </div>
              <a
                href={SITE_META.officialMarvelChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] transition hover:border-[#E62429] hover:text-red-300"
              >
                Abrir @marvel
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </CinematicReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {officialVideosData.videos.map((v, i) => (
              <CinematicReveal key={v.id} variant="fade-up" delayMs={(i % 3) * 80}>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full overflow-hidden rounded-[20px] border border-white/10 bg-[#0E0E13]/85 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:border-[#E62429]/55"
                >
                  <div className="relative aspect-video bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={v.thumbnail}
                      alt={v.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-0.5 text-[10px] font-semibold text-white">
                      {v.publishedAt}
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#E62429]">{v.channelName}</p>
                    <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-[#F4F0E8] group-hover:text-[#D9B26F]">
                      {v.title}
                    </h3>
                  </div>
                </a>
              </CinematicReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
