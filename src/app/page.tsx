import Link from "next/link";
import { ArrowRight, BookOpen, CalendarClock, Film, Sparkles, Users, Youtube } from "lucide-react";
import { MarvelCinemaIntro } from "@/components/MarvelCinemaIntro";
import { CountdownBanner } from "@/components/CountdownBanner";
import { WorkPosterCard } from "@/components/WorkPosterCard";
import { CinematicReveal } from "@/components/CinematicReveal";
import { SagaConnector } from "@/components/SagaConnector";
import { SagaScrollRail, type ScrollChapter } from "@/components/SagaScrollRail";
import { XMenCerebroSection } from "@/components/XMenCerebroSection";
import { JsonLd } from "@/components/JsonLd";
import { SAGAS } from "@/data/sagas";
import { MCU_CHARACTERS } from "@/data/characters";
import { MCU_FAQ } from "@/data/faq";
import { getNextMajorPremiere, getWorksByReleaseOrder, SITE_META } from "@/data/mcu-index";
import { getLiveMcuCatalog, getOfficialMarvelVideos } from "@/lib/mcu-live";

export const revalidate = 3600;

const HOME_CHAPTERS: ScrollChapter[] = [
  { id: "abertura", label: "Abertura", accent: "#E62429" },
  { id: "radar", label: "Próxima Estreia", accent: "#F5C451" },
  { id: "sagas", label: "As 3 Sagas", accent: "#F5C451" },
  { id: "fase-6", label: "Fase 6 & Futuro", accent: "#38BDF8" },
  { id: "era-xmen", label: "X-Men & Cérebro", accent: "#FACC15" },
  { id: "marcos", label: "Marcos do MCU", accent: "#10B981" },
  { id: "personagens", label: "Personagens", accent: "#8B5CF6" },
  { id: "trailers", label: "Canal @marvel", accent: "#E62429" },
  { id: "faq", label: "FAQ Rápido", accent: "#F5C451" },
];

export default async function HomePage() {
  const [{ works, lastUpdated, tmdbActive, nextMcuApiActive, tvMazeActive }, officialVideosData] = await Promise.all([
    getLiveMcuCatalog(),
    getOfficialMarvelVideos(4),
  ]);

  const nextPremiere = getNextMajorPremiere(works);
  const phase6Works = works.filter((w) => w.phase >= 6);
  const iconicWorks = getWorksByReleaseOrder(works).filter((w) =>
    [
      "homem-de-ferro-2008",
      "os-vingadores-2012",
      "vingadores-guerra-infinita-2018",
      "vingadores-ultimato-2019",
      "loki-serie",
      "deadpool-e-wolverine-2024",
    ].includes(w.slug)
  );

  const formattedUpdate = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(lastUpdated));

  const homeSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_META.name,
      url: SITE_META.siteUrl,
      inLanguage: "pt-BR",
      description: SITE_META.description,
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE_META.siteUrl}/linha-do-tempo-mcu?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: "Abertura Oficial Marvel Studios — Arquivo MCU",
      description: "Vinheta oficial de abertura cinematográfica da Marvel Studios incorporada do YouTube.",
      thumbnailUrl: `https://i.ytimg.com/vi/${SITE_META.officialIntroYoutubeId}/hqdefault.jpg`,
      uploadDate: "2016-07-23T00:00:00Z",
      embedUrl: `https://www.youtube.com/embed/${SITE_META.officialIntroYoutubeId}`,
      contentUrl: `https://www.youtube.com/watch?v=${SITE_META.officialIntroYoutubeId}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: MCU_FAQ.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <>
      <JsonLd data={homeSchemas} />
      <SagaScrollRail chapters={HOME_CHAPTERS} />

      {/* 1. ABERTURA CINEMATOGRÁFICA OFICIAL (YOUTUBE AUTOPLAY) */}
      <div id="abertura">
        <MarvelCinemaIntro />
      </div>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        {/* Selo de atualização contínua */}
        <CinematicReveal variant="fade-up">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0D1017] px-5 py-3 text-xs text-slate-300">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Portal Sempre Atualizado
              </span>
              <span className="text-slate-500">•</span>
              <span>Última verificação: {formattedUpdate}</span>
              <span className="text-slate-500">•</span>
              <span>
                {works.length} capítulos catalogados • {MCU_CHARACTERS.length} dossiês de personagens
              </span>
            </div>
            <span className="text-[11px] text-slate-400">
              APIs Conectadas:{" "}
              <strong className={nextMcuApiActive ? "text-emerald-300" : "text-slate-400"}>
                NextMCU {nextMcuApiActive ? "● Ao Vivo" : "Cache"}
              </strong>{" "}
              •{" "}
              <strong className={tvMazeActive ? "text-emerald-300" : "text-slate-400"}>
                TVMaze {tvMazeActive ? "● Ao Vivo" : "Cache"}
              </strong>{" "}
              •{" "}
              <strong className={officialVideosData.isLive ? "text-emerald-300" : "text-slate-400"}>
                @marvel {officialVideosData.isLive ? "● Ao Vivo" : "Cache"}
              </strong>{" "}
              • TMDB {tmdbActive ? "● Ativo" : "(Pronto para chave)"}
            </span>
          </div>
        </CinematicReveal>

        {/* 2. CONTAGEM REGRESSIVA DO PRÓXIMO GRANDE CAPÍTULO (Portal Místico) */}
        <section id="radar">
          <CinematicReveal variant="portal">
            <CountdownBanner premiere={nextPremiere} isLiveApi={nextMcuApiActive} />
          </CinematicReveal>
        </section>

        <SagaConnector label="Linha do Tempo Sagrada • 2008 → 2028+" theme="infinito" />

        {/* 3. GUIA "ENTENDA TODA A SAGA MCU EM 5 MINUTOS" */}
        <section id="sagas" aria-labelledby="guia-5-min">
          <CinematicReveal variant="bifrost">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#F5C451]">
                  <BookOpen className="h-4 w-4" />
                  Comece por Aqui • Resumo Definitivo
                </p>
                <h2 id="guia-5-min" className="mt-2 font-cinema text-4xl text-white sm:text-6xl">
                  ENTENDA TODA A SAGA MCU EM 5 MINUTOS
                </h2>
              </div>
              <Link
                href="/linha-do-tempo-mcu"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F5C451] hover:text-white"
              >
                Abrir Linha do Tempo Completa
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CinematicReveal>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {SAGAS.map((saga, i) => (
              <CinematicReveal
                key={saga.id}
                variant={i === 0 ? "bifrost" : i === 1 ? "multiverse" : "claw-slash"}
                delayMs={i * 110}
              >
                <article className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#0D1017] p-6 transition hover:border-white/25">
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${saga.glowClass}`}
                    aria-hidden="true"
                  />
                  <div className="relative z-10">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-widest">
                      <span style={{ color: saga.accentColor }}>Fases {saga.phases.join(", ")}</span>
                      <span className="text-slate-400">{saga.years}</span>
                    </div>
                    <h3 className="mt-2 font-cinema text-3xl text-white">{saga.name}</h3>
                    <p className="mt-1 text-xs italic text-slate-300">&ldquo;{saga.tagline}&rdquo;</p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300">{saga.summary}</p>

                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                      {saga.keyTurningPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: saga.accentColor }} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </CinematicReveal>
            ))}
          </div>
        </section>

        <SagaConnector label="Fenda do Multiverso • Fase 6 em Curso" theme="multiverso" />

        {/* 4. PRÓXIMOS CAPÍTULOS & FASE 6 EM DESTAQUE */}
        <section id="fase-6" aria-labelledby="fase-6-heading">
          <CinematicReveal variant="multiverse">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#E62429]">
                  <CalendarClock className="h-4 w-4" />
                  Fase 6 e Horizonte Fase 7
                </p>
                <h2 id="fase-6-heading" className="mt-2 font-cinema text-4xl text-white sm:text-6xl">
                  CAPÍTULOS ATUAIS E PRÓXIMOS LANÇAMENTOS
                </h2>
              </div>
              <Link
                href="/proximos-lancamentos"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-300 hover:text-white"
              >
                Ver Radar Completo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CinematicReveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {phase6Works.map((work, i) => (
              <CinematicReveal
                key={work.slug}
                variant={work.slug === "x-men-mcu-fase-7" ? "claw-slash" : "fade-up"}
                delayMs={(i % 3) * 90}
              >
                <WorkPosterCard
                  work={work}
                  orderBadge={`#${String(work.releaseOrder).padStart(2, "0")}`}
                />
              </CinematicReveal>
            ))}
          </div>
        </section>

        <SagaConnector label="Sinal Gene-X Detectado • Scanner Cérebro X-Men" theme="xmen" />

        {/* 5. SEÇÃO INTERATIVA MARVEL & X-MEN (CÉREBRO + GARRAS DE ADAMANTIUM) */}
        <CinematicReveal variant="claw-slash">
          <XMenCerebroSection />
        </CinematicReveal>

        <SagaConnector label="Origens da Saga • Do Homem de Ferro ao Multiverso" theme="marvel" />

        {/* 6. MARCOS HISTÓRICOS DA SAGA */}
        <section id="marcos" aria-labelledby="marcos-heading">
          <CinematicReveal variant="bifrost">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-sky-400">
                  <Film className="h-4 w-4" />
                  Pilares Essenciais
                </p>
                <h2 id="marcos-heading" className="mt-2 font-cinema text-4xl text-white sm:text-6xl">
                  OBRAS QUE DEFINIRAM O UNIVERSO MARVEL
                </h2>
              </div>
              <Link
                href="/linha-do-tempo-mcu"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F5C451] hover:text-white"
              >
                Ver Todos os {works.length} Títulos
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CinematicReveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {iconicWorks.map((work, i) => (
              <CinematicReveal
                key={work.slug}
                variant={work.slug === "deadpool-e-wolverine-2024" ? "claw-slash" : "fade-up"}
                delayMs={(i % 3) * 90}
              >
                <WorkPosterCard
                  work={work}
                  orderBadge={`#${String(work.chronologicalOrder).padStart(2, "0")}`}
                />
              </CinematicReveal>
            ))}
          </div>
        </section>

        <SagaConnector label="Dossiês dos Heróis, Vilões e Mutantes" theme="multiverso" />

        {/* 7. ENCICLOPÉDIA DE PERSONAGENS */}
        <section id="personagens" aria-labelledby="personagens-heading">
          <CinematicReveal variant="cerebro">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-violet-400">
                  <Users className="h-4 w-4" />
                  Heróis, Vilões e Variantes
                </p>
                <h2 id="personagens-heading" className="mt-2 font-cinema text-4xl text-white sm:text-6xl">
                  PERSONAGENS-CHAVE DA SAGA
                </h2>
              </div>
              <Link
                href="/personagens"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-300 hover:text-white"
              >
                Abrir Todos os Personagens
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CinematicReveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MCU_CHARACTERS.slice(0, 8).map((char, i) => (
              <CinematicReveal key={char.slug} variant="fade-up" delayMs={(i % 4) * 75}>
                <Link
                  href={`/personagens/${char.slug}`}
                  className="group relative block h-full overflow-hidden rounded-2xl border border-white/10 bg-[#0D1017] transition hover:-translate-y-1.5 hover:border-white/25"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={char.backdropUrl}
                      alt={`Imagem de ${char.alias}`}
                      className="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1017] via-transparent to-black/40" />
                    <span className="absolute left-3 top-3 rounded-full border border-white/20 bg-black/70 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-200 backdrop-blur-sm">
                      {char.alignment} • {char.status}
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-center gap-3">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={char.actorPhotoUrl}
                        alt={char.actor}
                        className="h-10 w-10 shrink-0 rounded-full object-cover object-top ring-1 ring-white/25"
                        loading="lazy"
                      />
                      <div>
                        <h3 className="font-cinema text-2xl leading-none text-white group-hover:text-[#F5C451]">
                          {char.alias}
                        </h3>
                        <p className="mt-0.5 text-[11px] font-medium text-slate-400">
                          {char.name} ({char.actor})
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-300">{char.summary60s}</p>
                  </div>
                </Link>
              </CinematicReveal>
            ))}
          </div>
        </section>

        <SagaConnector label="Transmissão Oficial @marvel Ao Vivo" theme="marvel" />

        {/* 8. FEED AO VIVO DO CANAL OFICIAL MARVEL ENTERTAINMENT (@marvel) */}
        <section id="trailers" aria-labelledby="feed-marvel-heading">
          <CinematicReveal variant="fade-up">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.24em] text-[#E62429]">
                  <Youtube className="h-4 w-4" />
                  Direto do Canal Oficial @marvel
                </p>
                <h2 id="feed-marvel-heading" className="mt-2 font-cinema text-4xl text-white sm:text-6xl">
                  ÚLTIMOS VÍDEOS E TRAILERS OFICIAIS
                </h2>
              </div>
              <a
                href={SITE_META.officialMarvelChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-red-300 hover:text-white"
              >
                Abrir @marvel no YouTube
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </CinematicReveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {officialVideosData.videos.map((video, i) => (
              <CinematicReveal key={video.id} variant="fade-up" delayMs={i * 80}>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block h-full overflow-hidden rounded-2xl border border-white/10 bg-[#0D1017] transition hover:-translate-y-1 hover:border-[#E62429]/50"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-0.5 text-[10px] font-bold text-white">
                      {video.publishedAt}
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-[#E62429]">
                      {video.channelName}
                    </p>
                    <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-white group-hover:text-[#F5C451]">
                      {video.title}
                    </h3>
                  </div>
                </a>
              </CinematicReveal>
            ))}
          </div>
        </section>

        {/* 9. FAQ ESTRUTURADO */}
        <section id="faq" aria-labelledby="faq-heading">
          <CinematicReveal variant="portal">
            <div className="rounded-3xl border border-white/10 bg-[#0D1017] p-6 sm:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#F5C451]">
                Perguntas Frequentes • Guia Rápido
              </p>
              <h2 id="faq-heading" className="mt-2 font-cinema text-4xl text-white sm:text-5xl">
                DÚVIDAS ESSENCIAIS SOBRE A SAGA MARVEL
              </h2>
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                {MCU_FAQ.map((item) => (
                  <div key={item.question} className="rounded-2xl border border-white/10 bg-black/35 p-5">
                    <h3 className="text-base font-bold text-white">{item.question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </CinematicReveal>
        </section>
      </div>
    </>
  );
}
