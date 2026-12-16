import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Youtube } from "lucide-react";
import { MarvelCinemaIntro } from "@/components/MarvelCinemaIntro";
import { CountdownBanner } from "@/components/CountdownBanner";
import { WorkPosterCard } from "@/components/WorkPosterCard";
import { CinematicReveal } from "@/components/CinematicReveal";
import { ParallaxEngine } from "@/components/ParallaxEngine";
import { SagaScrollRail, type ScrollChapter } from "@/components/SagaScrollRail";
import { XMenCerebroSection } from "@/components/XMenCerebroSection";
import { JsonLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";
import { SAGAS } from "@/data/sagas";
import { MCU_CHARACTERS } from "@/data/characters";
import { MCU_FAQ } from "@/data/faq";
import { getNextMajorPremiere, SITE_META } from "@/data/mcu-index";
import { getLiveMcuCatalog, getOfficialMarvelVideos } from "@/lib/mcu-live";

export const revalidate = 3600;

const HOME_CHAPTERS: ScrollChapter[] = [
  { id: "abertura", label: "Abertura", accent: "#E62429" },
  { id: "capitulo-01", label: "01 · Infinito", accent: "#D9B26F" },
  { id: "capitulo-02", label: "02 · Multiverso", accent: "#38BDF8" },
  { id: "era-xmen", label: "03 · X-Men", accent: "#FACC15" },
  { id: "capitulo-04", label: "04 · Fase 6", accent: "#E62429" },
  { id: "capitulo-05", label: "05 · Personagens", accent: "#D9B26F" },
  { id: "capitulo-06", label: "06 · @marvel & FAQ", accent: "#E62429" },
];

export default async function HomePage() {
  const [{ works }, officialVideosData] = await Promise.all([
    getLiveMcuCatalog(),
    getOfficialMarvelVideos(4),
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
  const phase6Works = works.filter((w) => w.phase >= 6);
  const sagaInfinito = SAGAS[0];
  const sagaMultiverso = SAGAS[1];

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
      <ParallaxEngine />
      <SagaScrollRail chapters={HOME_CHAPTERS} />

      {/* ABERTURA STICKY CONDUZIDA PELA ROLAGEM (380vh -> 100svh) */}
      <MarvelCinemaIntro />

      {/* TRILHA INTUITIVA DE ENTRADA (UX: 3 caminhos claros conforme o perfil do visitante) */}
      <section aria-label="Escolha como explorar" className="relative z-10 -mt-6 px-5 pb-4 sm:px-8">
        <div className="mx-auto grid max-w-[1260px] gap-4 md:grid-cols-3">
          <CinematicReveal variant="fade-up" delayMs={0}>
            <Link
              href="/linha-do-tempo-mcu"
              className="cine-panel group block h-full !p-6 transition hover:-translate-y-1 hover:border-[#D9B26F]/50"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D9B26F]">
                Para maratonar na ordem certa
              </span>
              <h2 className="mt-2 font-editorial text-2xl text-[#F4F0E8] group-hover:text-[#D9B26F]">
                Linha do Tempo Completa
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#B4AFA6]">
                Alterne entre ordem cronológica e de lançamento, filtre sem spoilers e marque o que já assistiu.
              </p>
            </Link>
          </CinematicReveal>

          <CinematicReveal variant="fade-up" delayMs={90}>
            <Link
              href="/personagens"
              className="cine-panel group block h-full !p-6 transition hover:-translate-y-1 hover:border-[#38BDF8]/50"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#38BDF8]">
                Heróis, vilões e mutantes
              </span>
              <h2 className="mt-2 font-editorial text-2xl text-[#F4F0E8] group-hover:text-[#38BDF8]">
                Explorar Personagens
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#B4AFA6]">
                Abra a trajetória, poderes e aparições de Homem de Ferro, Loki, Wolverine, Doutor Destino e mais.
              </p>
            </Link>
          </CinematicReveal>

          <CinematicReveal variant="fade-up" delayMs={180}>
            <a
              href="#era-xmen"
              className="cine-panel group block h-full !p-6 transition hover:-translate-y-1 hover:border-[#FACC15]/50"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#FACC15]">
                Direto para o futuro da saga
              </span>
              <h2 className="mt-2 font-editorial text-2xl text-[#F4F0E8] group-hover:text-[#FACC15]">
                Doomsday & Era X-Men
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#B4AFA6]">
                Entenda as conexões da Fase 6, o Scanner Cérebro dos mutantes e o caminho para Guerras Secretas.
              </p>
            </a>
          </CinematicReveal>
        </div>
      </section>

      {/* =====================================================================
          CAPÍTULO 01 — A SAGA DO INFINITO
          Arte oficial HD sangrada à direita sem bordas, painel editorial à esquerda
         ===================================================================== */}
      <section id="capitulo-01" className="cine-chapter">
        <Image
          src="https://image.tmdb.org/t/p/w1280/mDfJG3LC3Dqb67AZ52x3Z0jU0uB.jpg"
          alt=""
          width={1280}
          height={720}
          sizes="(max-width: 860px) 100vw, 68vw"
          quality={65}
          loading="lazy"
          aria-hidden="true"
          data-parallax="60"
          className="cine-art cine-art--right"
        />

        <div className="mx-auto grid w-full max-w-[1260px] lg:grid-cols-[minmax(0,620px)_1fr]">
          <CinematicReveal variant="bifrost">
            <div className="cine-panel">
              <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-[#D9B26F]">
                01 · A Saga do Infinito (2008–2019)
              </span>
              <h2 className="mt-4 font-editorial text-3xl leading-[1.08] text-[#F4F0E8] sm:text-5xl">
                De uma caverna no Afeganistão ao estalar de dedos que dividiu o universo.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[#B4AFA6] sm:text-base">{sagaInfinito.summary}</p>

              <ol className="mt-7 space-y-4 border-t border-white/10 pt-6">
                {sagaInfinito.keyTurningPoints.map((point, idx) => (
                  <li key={point} className="grid grid-cols-[36px_1fr] items-baseline gap-3 text-sm">
                    <span className="font-editorial text-lg text-[#D9B26F]">0{idx + 1}</span>
                    <span className="text-[#E0DBD2]">{point}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/linha-do-tempo-mcu"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D9B26F] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#070709] transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  Ver Ordem Cronológica Completa
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/obras/vingadores-ultimato-2019"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] transition hover:border-[#D9B26F] hover:text-[#D9B26F]"
                >
                  Resumo de Ultimato
                </Link>
              </div>
            </div>
          </CinematicReveal>
        </div>
      </section>

      {/* =====================================================================
          CAPÍTULO 02 — A SAGA DO MULTIVERSO & CONTAGEM REGRESSIVA AO VIVO
          Arte oficial HD sangrada à esquerda sem bordas, painel editorial à direita
         ===================================================================== */}
      <section id="capitulo-02" className="cine-chapter">
        <Image
          src="https://image.tmdb.org/t/p/w1280/q3jHCb4dMfYF6ojikKuHd6LscxC.jpg"
          alt=""
          width={1280}
          height={720}
          sizes="(max-width: 860px) 100vw, 68vw"
          quality={65}
          loading="lazy"
          aria-hidden="true"
          data-parallax="64"
          className="cine-art cine-art--left"
        />

        <div className="mx-auto w-full max-w-[1260px] space-y-12">
          <div className="grid lg:grid-cols-[1fr_minmax(0,620px)]">
            <div className="hidden lg:block" />
            <CinematicReveal variant="multiverse">
              <div className="cine-panel">
                <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-[#38BDF8]">
                  02 · A Saga do Multiverso (2021–2027)
                </span>
                <h2 className="mt-4 font-editorial text-3xl leading-[1.08] text-[#F4F0E8] sm:text-5xl">
                  A Linha do Tempo Sagrada se rompeu. Realidades colidem rumo às Guerras Secretas.
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-[#B4AFA6] sm:text-base">{sagaMultiverso.summary}</p>

                <ol className="mt-7 space-y-4 border-t border-white/10 pt-6">
                  {sagaMultiverso.keyTurningPoints.slice(0, 4).map((point, idx) => (
                    <li key={point} className="grid grid-cols-[36px_1fr] items-baseline gap-3 text-sm">
                      <span className="font-editorial text-lg text-[#38BDF8]">0{idx + 1}</span>
                      <span className="text-[#E0DBD2]">{point}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/obras/loki-serie"
                    className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#070709] transition hover:-translate-y-0.5 hover:brightness-110"
                  >
                    Começar por Loki (Base do Multiverso)
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/obras/vingadores-doomsday-2026"
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] transition hover:border-[#38BDF8] hover:text-[#38BDF8]"
                  >
                    Dossiê Doomsday
                  </Link>
                </div>
              </div>
            </CinematicReveal>
          </div>

          <CinematicReveal variant="portal">
            <CountdownBanner premiere={nextPremiere} />
          </CinematicReveal>
        </div>
      </section>

      {/* =====================================================================
          CAPÍTULO 03 — SCANNER CÉREBRO & A ERA DOS X-MEN
          Arte fundida à direita + radar Cérebro + garras de Adamantium
         ===================================================================== */}
      <CinematicReveal variant="claw-slash">
        <XMenCerebroSection />
      </CinematicReveal>

      {/* =====================================================================
          CAPÍTULO 04 — FASE 6 & PRÓXIMOS CAPÍTULOS
          Arte cósmica dissolvida ao fundo (radial mask), cartões editoriais por cima
         ===================================================================== */}
      <section id="capitulo-04" className="cine-chapter">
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
            <div className="cine-panel flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-[#FF5A5F]">
                  04 · Calendário da Fase 6 & Fase 7
                </span>
                <h2 className="mt-3 font-editorial text-3xl leading-[1.08] text-[#F4F0E8] sm:text-5xl">
                  Os capítulos que definem o futuro do universo.
                </h2>
              </div>
              <Link
                href="/proximos-lancamentos"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] transition hover:border-[#D9B26F] hover:text-[#D9B26F]"
              >
                Abrir Radar Completo
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CinematicReveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
        </div>
      </section>

      {/* Slot opcional de publicidade (ativo apenas após configurar AdSense + consentimento LGPD) */}
      <AdSlot slotKey="home" className="px-5 py-4 sm:px-8" />

      {/* =====================================================================
          CAPÍTULO 05 — OS ROSTOS DA SAGA (Retratos Full-Bleed sem caixas pesadas)
         ===================================================================== */}
      <section id="capitulo-05" className="cine-chapter">
        <Image
          src="https://image.tmdb.org/t/p/w1280/cKvDv2LpwVEqbdXWoQl4XgGN6le.jpg"
          alt=""
          width={1280}
          height={720}
          sizes="100vw"
          quality={62}
          loading="lazy"
          aria-hidden="true"
          data-parallax="45"
          className="cine-art cine-art--bg"
        />

        <div className="mx-auto w-full max-w-[1260px] space-y-10">
          <CinematicReveal variant="cerebro">
            <div className="cine-panel flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-[#D9B26F]">
                  05 · Enciclopédia Visual de Personagens
                </span>
                <h2 className="mt-3 font-editorial text-3xl leading-[1.08] text-[#F4F0E8] sm:text-5xl">
                  Heróis, vilões e mutantes — clique em qualquer rosto para abrir seu dossiê completo.
                </h2>
              </div>
              <Link
                href="/personagens"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#F4F0E8] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#070709] transition hover:-translate-y-0.5 hover:bg-[#D9B26F]"
              >
                Ver Todos os {MCU_CHARACTERS.length} Personagens
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </CinematicReveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MCU_CHARACTERS.slice(0, 8).map((char, i) => (
              <CinematicReveal
                key={char.slug}
                variant={char.slug === "wolverine" || char.slug === "deadpool" ? "claw-slash" : "fade-up"}
                delayMs={(i % 4) * 75}
              >
                <Link
                  href={`/personagens/${char.slug}`}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-[22px] border border-white/10 bg-[#0A0A0E] shadow-2xl transition duration-500 hover:-translate-y-2 hover:border-[#D9B26F]/55"
                >
                  <Image
                    src={char.posterUrl}
                    alt={`Imagem oficial de ${char.alias}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    quality={70}
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/35 to-black/20" />

                  <div className="absolute left-3.5 top-3.5">
                    <span className="rounded-full border border-white/20 bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F4F0E8] backdrop-blur-md">
                      {char.alignment}
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D9B26F]">
                          {char.status}
                        </p>
                        <h3 className="mt-1 font-cinema text-3xl leading-none text-white group-hover:text-[#D9B26F]">
                          {char.alias}
                        </h3>
                        {char.name.toLowerCase() !== char.alias.toLowerCase() && (
                          <p className="mt-0.5 text-xs font-medium text-[#F4F0E8]">{char.name}</p>
                        )}
                        <p className="mt-0.5 text-[11px] text-[#D2CCC2]">{char.actor}</p>
                      </div>
                      <Image
                        src={char.actorPhotoUrl}
                        alt=""
                        width={40}
                        height={40}
                        quality={70}
                        aria-hidden="true"
                        className="h-10 w-10 shrink-0 rounded-full object-cover object-top ring-2 ring-white/30"
                      />
                    </div>
                  </div>
                </Link>
              </CinematicReveal>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CAPÍTULO 06 — DIRETO DO CANAL OFICIAL @MARVEL + FAQ ESTRUTURADO
         ===================================================================== */}
      <section id="capitulo-06" className="cine-chapter">
        <Image
          src="https://image.tmdb.org/t/p/w1280/dWqNVcZ0NOK9MCNdI6qHTcuSzZ3.jpg"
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

        <div className="mx-auto w-full max-w-[1260px] space-y-14">
          {/* Feed Oficial @marvel */}
          <div className="space-y-8">
            <CinematicReveal variant="fade-up">
              <div className="cine-panel flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#FF5A5F]">
                    <Youtube className="h-4 w-4" />
                    06 · Transmissão Oficial @marvel Ao Vivo
                  </span>
                  <h2 className="mt-3 font-editorial text-3xl leading-[1.08] text-[#F4F0E8] sm:text-5xl">
                    Os vídeos e estreias mais recentes da Marvel Entertainment.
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

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {officialVideosData.videos.map((video, i) => (
                <CinematicReveal key={video.id} variant="fade-up" delayMs={i * 80}>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full overflow-hidden rounded-[20px] border border-white/10 bg-[#0E0E13]/85 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:border-[#E62429]/55"
                  >
                    <div className="relative aspect-video w-full overflow-hidden bg-black">
                      <Image
                        src={video.thumbnail}
                        alt={video.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        quality={70}
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                      <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-0.5 text-[10px] font-semibold text-white">
                        {video.publishedAt}
                      </span>
                    </div>
                    <div className="p-4">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#FF5A5F]">
                        {video.channelName}
                      </p>
                      <h3 className="mt-1 line-clamp-2 text-sm font-semibold text-[#F4F0E8] group-hover:text-[#D9B26F]">
                        {video.title}
                      </h3>
                    </div>
                  </a>
                </CinematicReveal>
              ))}
            </div>
          </div>

          {/* Perguntas Frequentes (UX limpa para leitores; Schema.org invisível nos bastidores) */}
          <CinematicReveal variant="portal">
            <div className="cine-panel">
              <div className="border-b border-white/10 pb-6">
                <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B26F]">
                  Guia Rápido
                </span>
                <h2 className="mt-2 font-editorial text-3xl text-[#F4F0E8] sm:text-4xl">
                  Por onde começar na Saga Marvel?
                </h2>
              </div>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                {MCU_FAQ.slice(0, 4).map((item) => (
                  <div key={item.question} className="rounded-2xl border border-white/10 bg-black/35 p-5">
                    <h3 className="text-base font-semibold text-[#F4F0E8]">{item.question}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B4AFA6]">{item.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </CinematicReveal>
        </div>
      </section>
    </>
  );
}
