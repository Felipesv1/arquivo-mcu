import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, Film, Sparkles, UserCheck, Users, Youtube } from "lucide-react";
import { ALL_MCU_WORKS, getRelatedCharacters, getWorkBySlug, SITE_META } from "@/data/mcu-index";
import { enrichWorkWithTmdb } from "@/lib/mcu-live";
import { PostCreditsSection } from "@/components/PostCreditsSection";
import { ParallaxEngine } from "@/components/ParallaxEngine";
import { CinematicReveal } from "@/components/CinematicReveal";
import { JsonLd } from "@/components/JsonLd";
import { SpeakButton } from "@/components/SpeakButton";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateShelf } from "@/components/AffiliateShelf";

export const revalidate = 3600;

export async function generateStaticParams() {
  return ALL_MCU_WORKS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) return { title: "Obra não encontrada" };

  return {
    title: `${work.title} (${work.releaseDate.slice(0, 4)}): Resumo, História e Pós-Créditos`,
    description: `${work.summary60s} Confira onde ${work.title} se encaixa na linha do tempo cronológica da Marvel (Fase ${work.phase}).`,
    alternates: { canonical: `/obras/${work.slug}` },
    openGraph: {
      title: `${work.title} — Resumo Completo & Conexões no MCU`,
      description: work.summary60s,
      type: "article",
    },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const baseWork = getWorkBySlug(slug);
  if (!baseWork) notFound();

  const work = await enrichWorkWithTmdb(baseWork);
  const characters = getRelatedCharacters(work);
  const watchBefore = work.watchBeforeSlugs
    .map((s) => getWorkBySlug(s))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));
  const watchAfter = work.watchAfterSlugs
    .map((s) => getWorkBySlug(s))
    .filter((w): w is NonNullable<typeof w> => Boolean(w));

  const heroArt =
    work.liveBackdropUrl ||
    work.livePosterUrl ||
    characters[0]?.backdropUrl ||
    "https://image.tmdb.org/t/p/w1280/mDfJG3LC3Dqb67AZ52x3Z0jU0uB.jpg";

  const schemaType = work.format === "serie" ? "TVSeries" : "Movie";
  const schemas: Array<Record<string, unknown>> = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE_META.siteUrl },
        { "@type": "ListItem", position: 2, name: "Linha do Tempo", item: `${SITE_META.siteUrl}/linha-do-tempo-mcu` },
        { "@type": "ListItem", position: 3, name: work.title, item: `${SITE_META.siteUrl}/obras/${work.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": schemaType,
      name: work.title,
      alternateName: work.originalTitle,
      datePublished: work.releaseDate,
      description: work.summary60s,
      director: { "@type": "Person", name: work.directorOrCreator },
      inLanguage: "pt-BR",
      url: `${SITE_META.siteUrl}/obras/${work.slug}`,
      ...(work.livePosterUrl ? { image: work.livePosterUrl } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `${work.title}: Resumo em 60 Segundos, História Completa e Conexões no MCU`,
      description: work.summary60s,
      datePublished: work.releaseDate,
      dateModified: new Date().toISOString().slice(0, 10),
      author: { "@type": "Organization", name: SITE_META.name },
      publisher: { "@type": "Organization", name: SITE_META.name },
      mainEntityOfPage: `${SITE_META.siteUrl}/obras/${work.slug}`,
    },
  ];

  if (work.youtubeTrailerId) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: `Trailer Oficial — ${work.title}`,
      description: `Trailer oficial de ${work.title} (${work.originalTitle}).`,
      thumbnailUrl: `https://i.ytimg.com/vi/${work.youtubeTrailerId}/hqdefault.jpg`,
      uploadDate: `${work.releaseDate}T00:00:00Z`,
      embedUrl: `https://www.youtube.com/embed/${work.youtubeTrailerId}`,
      contentUrl: `https://www.youtube.com/watch?v=${work.youtubeTrailerId}`,
    });
  }

  return (
    <>
      <JsonLd data={schemas} />
      <ParallaxEngine />

      {/* HERO CINEMA 70MM DA OBRA COM ARTE SANGRADA E PARALLAX */}
      <section className="cine-chapter !min-h-[82vh] !pt-32">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={heroArt} alt="" data-parallax="64" className="cine-art cine-art--right" />

        <div className="mx-auto w-full max-w-[1260px]">
          <CinematicReveal variant="bifrost">
            <div className="cine-panel">
              <nav aria-label="Breadcrumb" className="mb-5 text-xs text-[#9A948A]">
                <Link href="/" className="hover:text-[#F4F0E8]">
                  Abertura
                </Link>{" "}
                /{" "}
                <Link href="/linha-do-tempo-mcu" className="hover:text-[#F4F0E8]">
                  Linha do Tempo
                </Link>{" "}
                / <span className="text-[#D9B26F]">{work.title}</span>
              </nav>

              <div className="grid items-center gap-8 md:grid-cols-[1fr_220px]">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em]">
                    <span className="rounded bg-[#E62429] px-2.5 py-0.5 text-white">Fase {work.phase}</span>
                    <span className="rounded-full border border-white/15 bg-black/50 px-3 py-0.5 text-[#F4F0E8]">
                      {work.format === "serie" ? "Série Disney+" : "Filme MCU"}
                    </span>
                    <span className="rounded-full border border-[#D9B26F]/40 bg-[#D9B26F]/15 px-3 py-0.5 text-[#D9B26F]">
                      Cronologia #{work.chronologicalOrder}
                    </span>
                    <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-0.5 text-sky-200">
                      Lançamento #{work.releaseOrder}
                    </span>
                  </div>

                  <h1 className="mt-4 font-cinema text-5xl leading-[0.94] text-[#F4F0E8] sm:text-7xl">
                    {work.title}
                  </h1>
                  <p className="mt-2 font-editorial text-lg italic text-[#D2CCC2]">
                    {work.originalTitle} — &ldquo;{work.posterTagline}&rdquo;
                  </p>

                  <div className="mt-5 flex flex-wrap gap-5 text-xs text-[#B4AFA6]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#E62429]" />
                      <strong className="text-[#F4F0E8]">Estreia:</strong> {work.displayDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-[#D9B26F]" />
                      <strong className="text-[#F4F0E8]">Ano na história:</strong> {work.timelineYear}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Film className="h-4 w-4 text-[#38BDF8]" />
                      <strong className="text-[#F4F0E8]">Duração:</strong> {work.runtime}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <UserCheck className="h-4 w-4 text-emerald-400" />
                      <strong className="text-[#F4F0E8]">Direção:</strong> {work.directorOrCreator}
                    </span>
                  </div>

                  <div className="mt-7 rounded-2xl border border-[#D9B26F]/35 bg-black/50 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D9B26F]">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        Resumo em 60 Segundos
                      </p>
                      <SpeakButton
                        compact
                        label="Ouvir resumo"
                        text={`${work.title}. Fase ${work.phase}, ano na história ${work.timelineYear}. ${work.summary60s} Por que importa no MCU: ${work.universeImpact}`}
                      />
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F4F0E8] sm:text-base">{work.summary60s}</p>
                    {work.liveOverview && (
                      <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#B4AFA6]">
                        {work.liveOverview}
                      </p>
                    )}
                  </div>
                </div>

                {work.livePosterUrl && (
                  <div className="mx-auto hidden w-full max-w-[220px] overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl md:block">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={work.livePosterUrl}
                      alt={`Pôster oficial de ${work.title}`}
                      className="aspect-[2/3] w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>
          </CinematicReveal>
        </div>
      </section>

      <div className="mx-auto max-w-[1260px] space-y-10 px-5 pb-20 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <CinematicReveal variant="fade-up">
              <article className="cine-panel">
                <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B26F]">
                  Narrativa & Conexões
                </span>
                <h2 className="mt-2 font-editorial text-3xl text-[#F4F0E8] sm:text-4xl">História completa</h2>
                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#D2CCC2] sm:text-base">
                  {work.fullStory.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 p-5">
                  <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#38BDF8]">
                    Por que esta obra importa no MCU
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4F0E8]">{work.universeImpact}</p>
                </div>
              </article>
            </CinematicReveal>

            {work.youtubeTrailerId && (
              <CinematicReveal variant="fade-up">
                <section className="cine-panel">
                  <h2 className="mb-4 flex items-center gap-2 font-cinema text-3xl text-[#F4F0E8]">
                    <Youtube className="h-6 w-6 text-[#E62429]" />
                    TRAILER OFICIAL
                  </h2>
                  <div className="aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
                    <iframe
                      src={`https://www.youtube.com/embed/${work.youtubeTrailerId}?rel=0&modestbranding=1`}
                      title={`Trailer oficial de ${work.title}`}
                      className="h-full w-full"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </section>
              </CinematicReveal>
            )}

            <CinematicReveal variant="portal">
              <PostCreditsSection scenes={work.postCredits} />
            </CinematicReveal>

            <AffiliateShelf
              contextType="work"
              contextTitle={work.title}
              searchTopic={work.title}
              workSlug={work.slug}
              workStatus={work.status}
              releaseDate={work.releaseDate}
              displayDate={work.displayDate}
            />
            <AdSlot slotKey="detail" />
          </div>

          <aside className="space-y-6">
            {work.infinityStonesOrArtifacts && work.infinityStonesOrArtifacts.length > 0 && (
              <CinematicReveal variant="fade-up">
                <div className="cine-panel !p-6">
                  <h2 className="font-cinema text-2xl text-[#F4F0E8]">ARTEFATOS E CONCEITOS</h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {work.infinityStonesOrArtifacts.map((art) => (
                      <span
                        key={art}
                        className="rounded-full border border-[#D9B26F]/35 bg-[#D9B26F]/10 px-3 py-1 text-xs font-medium text-[#D9B26F]"
                      >
                        {art}
                      </span>
                    ))}
                  </div>
                </div>
              </CinematicReveal>
            )}

            {characters.length > 0 && (
              <CinematicReveal variant="fade-up">
                <div className="cine-panel !p-6">
                  <h2 className="flex items-center gap-2 font-cinema text-2xl text-[#F4F0E8]">
                    <Users className="h-5 w-5 text-[#E62429]" />
                    PERSONAGENS EM DESTAQUE
                  </h2>
                  <div className="mt-4 space-y-2.5">
                    {characters.map((char) => (
                      <Link
                        key={char.slug}
                        href={`/personagens/${char.slug}`}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 p-2.5 transition hover:border-[#D9B26F]/55"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={char.actorPhotoUrl}
                          alt={char.alias}
                          className="h-11 w-11 shrink-0 rounded-full object-cover object-top ring-1 ring-white/20"
                          loading="lazy"
                        />
                        <div>
                          <p className="text-sm font-bold text-[#F4F0E8]">{char.alias}</p>
                          <p className="text-xs text-[#9A948A]">{char.actor}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </CinematicReveal>
            )}

            {(watchBefore.length > 0 || watchAfter.length > 0) && (
              <CinematicReveal variant="fade-up">
                <div className="cine-panel !p-6">
                  <h2 className="font-cinema text-2xl text-[#F4F0E8]">CONTINUAR MARATONA</h2>

                  {watchBefore.length > 0 && (
                    <div className="mt-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A948A]">
                        Assistir antes:
                      </p>
                      <div className="mt-2 space-y-2">
                        {watchBefore.map((prev) => (
                          <Link
                            key={prev.slug}
                            href={`/obras/${prev.slug}`}
                            className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-xs font-semibold text-[#E0DBD2] hover:border-white/30 hover:text-white"
                          >
                            <ArrowLeft className="h-3.5 w-3.5 text-[#E62429]" />
                            {prev.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {watchAfter.length > 0 && (
                    <div className="mt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A948A]">
                        Assistir depois:
                      </p>
                      <div className="mt-2 space-y-2">
                        {watchAfter.map((next) => (
                          <Link
                            key={next.slug}
                            href={`/obras/${next.slug}`}
                            className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-xs font-semibold text-[#E0DBD2] hover:border-[#D9B26F]/50 hover:text-[#D9B26F]"
                          >
                            <span>{next.title}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CinematicReveal>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}
