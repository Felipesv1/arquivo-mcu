import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, Film, Sparkles, UserCheck, Users, Youtube } from "lucide-react";
import {
  ALL_MCU_WORKS,
  getRelatedCharacters,
  getWorkBySlug,
  SITE_META,
} from "@/data/mcu-index";
import { enrichWorkWithTmdb } from "@/lib/mcu-live";
import { PostCreditsSection } from "@/components/PostCreditsSection";
import { JsonLd } from "@/components/JsonLd";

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

      {/* Banner Cinematográfico da Obra */}
      <section
        className="relative border-b border-white/10"
        style={{
          background: `radial-gradient(circle at 78% 20%, ${work.accentColor}45 0%, transparent 55%), radial-gradient(circle at 12% 85%, ${work.secondaryColor}35 0%, transparent 55%), linear-gradient(180deg, #0b0e17 0%, #06070a 100%)`,
        }}
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-400">
            <Link href="/" className="hover:text-white">
              Início
            </Link>{" "}
            /{" "}
            <Link href="/linha-do-tempo-mcu" className="hover:text-white">
              Linha do Tempo
            </Link>{" "}
            / <span className="text-slate-200">{work.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest">
            <span className="rounded bg-[#E62429] px-2.5 py-0.5 text-white">Fase {work.phase}</span>
            <span className="rounded border border-white/15 bg-black/50 px-2.5 py-0.5 text-slate-200">
              {work.format === "serie" ? "Série Disney+" : "Filme MCU"}
            </span>
            <span className="rounded border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 text-amber-200">
              Ordem Cronológica #{work.chronologicalOrder}
            </span>
            <span className="rounded border border-sky-400/35 bg-sky-500/15 px-2.5 py-0.5 text-sky-200">
              Lançamento #{work.releaseOrder}
            </span>
          </div>

          <h1 className="mt-4 font-cinema text-5xl leading-[0.95] text-white sm:text-7xl">{work.title}</h1>
          <p className="mt-2 text-sm italic text-slate-300">
            {work.originalTitle} — &ldquo;{work.posterTagline}&rdquo;
          </p>

          <div className="mt-6 flex flex-wrap gap-5 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#E62429]" />
              <strong>Estreia:</strong> {work.displayDate}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#F5C451]" />
              <strong>Ano na história:</strong> {work.timelineYear}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Film className="h-4 w-4 text-sky-400" />
              <strong>Duração:</strong> {work.runtime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <UserCheck className="h-4 w-4 text-emerald-400" />
              <strong>Direção/Criação:</strong> {work.directorOrCreator}
            </span>
          </div>

          {/* Bloco de Resumo em 60 Segundos (TL;DR otimizado para leitores, Google e IAs) */}
          <div className="mt-8 rounded-2xl border border-[#F5C451]/35 bg-black/60 p-6 backdrop-blur-md">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-[#F5C451]">
              <Sparkles className="h-4 w-4" />
              Resumo em 60 Segundos (Fique por Dentro)
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-100">{work.summary60s}</p>
            {work.liveOverview && (
              <p className="mt-3 border-t border-white/10 pt-3 text-xs leading-relaxed text-slate-400">
                <strong>Sinopse oficial TMDB (pt-BR):</strong> {work.liveOverview}
              </p>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Coluna Principal: História Completa + Impacto + Trailer + Pós-Créditos */}
          <div className="space-y-10 lg:col-span-2">
            <article className="rounded-2xl border border-white/10 bg-[#0D1017] p-6 sm:p-8">
              <h2 className="font-cinema text-3xl text-white sm:text-4xl">HISTÓRIA COMPLETA E CONEXÕES</h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {work.fullStory.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-sky-400/25 bg-sky-500/10 p-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-sky-300">
                  Por que esta obra importa no MCU
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-100">{work.universeImpact}</p>
              </div>
            </article>

            {work.youtubeTrailerId && (
              <section className="rounded-2xl border border-white/10 bg-[#0D1017] p-6">
                <h2 className="mb-4 flex items-center gap-2 font-cinema text-3xl text-white">
                  <Youtube className="h-6 w-6 text-[#E62429]" />
                  TRAILER / PRÉVIA OFICIAL
                </h2>
                <div className="aspect-video overflow-hidden rounded-xl border border-white/10 bg-black">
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
            )}

            <PostCreditsSection scenes={work.postCredits} />
          </div>

          {/* Barra Lateral: Artefatos, Personagens e Guia Antes/Depois */}
          <aside className="space-y-6">
            {work.infinityStonesOrArtifacts && work.infinityStonesOrArtifacts.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-[#0D1017] p-5">
                <h2 className="font-cinema text-2xl text-white">ARTEFATOS E CONCEITOS-CHAVE</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {work.infinityStonesOrArtifacts.map((art) => (
                    <span
                      key={art}
                      className="rounded-full border border-[#F5C451]/30 bg-[#F5C451]/10 px-3 py-1 text-xs font-medium text-amber-200"
                    >
                      {art}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {characters.length > 0 && (
              <div className="rounded-2xl border border-white/10 bg-[#0D1017] p-5">
                <h2 className="flex items-center gap-2 font-cinema text-2xl text-white">
                  <Users className="h-5 w-5 text-[#E62429]" />
                  PERSONAGENS EM DESTAQUE
                </h2>
                <div className="mt-3 space-y-2.5">
                  {characters.map((char) => (
                    <Link
                      key={char.slug}
                      href={`/personagens/${char.slug}`}
                      className="block rounded-xl border border-white/10 bg-black/40 p-3 transition hover:border-[#F5C451]/50"
                    >
                      <p className="text-sm font-bold text-white">{char.alias}</p>
                      <p className="text-xs text-slate-400">
                        {char.name} • {char.actor}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {(watchBefore.length > 0 || watchAfter.length > 0) && (
              <div className="rounded-2xl border border-white/10 bg-[#0D1017] p-5">
                <h2 className="font-cinema text-2xl text-white">GUIA DE MARATONA</h2>

                {watchBefore.length > 0 && (
                  <div className="mt-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      O que assistir antes:
                    </p>
                    <div className="mt-2 space-y-2">
                      {watchBefore.map((prev) => (
                        <Link
                          key={prev.slug}
                          href={`/obras/${prev.slug}`}
                          className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-white/30 hover:text-white"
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
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      O que assistir depois:
                    </p>
                    <div className="mt-2 space-y-2">
                      {watchAfter.map((next) => (
                        <Link
                          key={next.slug}
                          href={`/obras/${next.slug}`}
                          className="flex items-center justify-between rounded-xl border border-white/10 bg-black/35 px-3 py-2 text-xs font-semibold text-slate-200 hover:border-[#F5C451]/50 hover:text-[#F5C451]"
                        >
                          <span>{next.title}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </aside>
        </div>
      </div>
    </>
  );
}
