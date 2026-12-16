import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Film, Shield, Sparkles, User } from "lucide-react";
import { MCU_CHARACTERS } from "@/data/characters";
import { getCharacterBySlug, getCharacterWorks, SITE_META } from "@/data/mcu-index";
import { getLiveMcuCatalog } from "@/lib/mcu-live";
import { ParallaxEngine } from "@/components/ParallaxEngine";
import { CinematicReveal } from "@/components/CinematicReveal";
import { JsonLd } from "@/components/JsonLd";
import { SpeakButton } from "@/components/SpeakButton";
import { AdSlot } from "@/components/AdSlot";
import { AffiliateShelf } from "@/components/AffiliateShelf";

export const revalidate = 3600;

export async function generateStaticParams() {
  return MCU_CHARACTERS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const char = getCharacterBySlug(slug);
  if (!char) return { title: "Personagem não encontrado" };

  return {
    title: `${char.alias} (${char.name}): História Completa, Poderes e Filmes no MCU`,
    description: char.summary60s,
    alternates: { canonical: `/personagens/${char.slug}` },
    openGraph: {
      title: `${char.alias} — Dossiê Completo no MCU`,
      description: char.summary60s,
      images: [{ url: char.backdropUrl, width: 1280, height: 720, alt: char.alias }],
    },
  };
}

export default async function CharacterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const char = getCharacterBySlug(slug);
  if (!char) notFound();

  const { works: liveCatalog } = await getLiveMcuCatalog();
  const works = getCharacterWorks(char, liveCatalog);

  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE_META.siteUrl },
        { "@type": "ListItem", position: 2, name: "Personagens", item: `${SITE_META.siteUrl}/personagens` },
        { "@type": "ListItem", position: 3, name: char.alias, item: `${SITE_META.siteUrl}/personagens/${char.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: char.alias,
      alternateName: char.name,
      description: char.summary60s,
      image: char.posterUrl,
      affiliation: char.affiliation.map((a) => ({ "@type": "Organization", name: a })),
      url: `${SITE_META.siteUrl}/personagens/${char.slug}`,
    },
  ];

  const isMutant = char.slug === "wolverine" || char.slug === "deadpool";

  return (
    <>
      <JsonLd data={schemas} />
      <ParallaxEngine />

      {/* HERO CINEMA 70MM DO PERSONAGEM COM BACKDROP SANGRADO + PÔSTER HD */}
      <section className="cine-chapter !min-h-[82vh] !pt-32">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={char.backdropUrl} alt="" data-parallax="64" className="cine-art cine-art--right" />

        <div className="mx-auto w-full max-w-[1260px]">
          <CinematicReveal variant={isMutant ? "claw-slash" : "cerebro"}>
            <div className="cine-panel">
              <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[#9A948A]">
                <Link href="/" className="hover:text-[#F4F0E8]">
                  Abertura
                </Link>{" "}
                /{" "}
                <Link href="/personagens" className="hover:text-[#F4F0E8]">
                  Personagens
                </Link>{" "}
                / <span className="text-[#D9B26F]">{char.alias}</span>
              </nav>

              <div className="grid items-center gap-8 md:grid-cols-[260px_1fr] lg:grid-cols-[290px_1fr]">
                <div className="mx-auto w-full max-w-[260px] md:max-w-none">
                  <div
                    className="overflow-hidden rounded-2xl border-2 bg-black shadow-[0_24px_70px_rgba(0,0,0,0.85)]"
                    style={{ borderColor: `${char.accentColor}88` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={char.posterUrl}
                      alt={`Imagem oficial de ${char.alias} (${char.name}) no MCU`}
                      className="aspect-[2/3] w-full object-cover"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest">
                    <span className="rounded bg-[#E62429] px-2.5 py-0.5 text-white">{char.alignment}</span>
                    <span className="rounded-full border border-white/20 bg-black/60 px-3 py-0.5 text-[#F4F0E8]">
                      {char.status}
                    </span>
                  </div>

                  <h1 className="mt-4 font-cinema text-5xl leading-[0.94] text-[#F4F0E8] sm:text-7xl">
                    {char.alias}
                  </h1>

                  <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/55 py-1.5 pl-1.5 pr-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={char.actorPhotoUrl}
                      alt={char.actor}
                      className="h-9 w-9 rounded-full object-cover object-top ring-1 ring-white/25"
                    />
                    <div className="text-xs">
                      <p className="font-semibold text-[#F4F0E8]">{char.actor}</p>
                      <p className="text-[11px] text-[#9A948A]">Identidade: {char.name}</p>
                    </div>
                  </div>

                  <blockquote className="mt-5 border-l-2 border-[#D9B26F] pl-4 font-editorial text-base italic text-[#D9B26F]">
                    &ldquo;{char.iconicQuote}&rdquo;
                  </blockquote>

                  <div className="mt-6 rounded-2xl border border-[#D9B26F]/35 bg-black/55 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#D9B26F]">
                        <Sparkles className="h-4 w-4" aria-hidden="true" />
                        Resumo em 60 Segundos
                      </p>
                      <SpeakButton
                        compact
                        label="Ouvir dossiê"
                        text={`${char.alias}, identidade ${char.name}, interpretado por ${char.actor}. ${char.summary60s}`}
                      />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#F4F0E8] sm:text-base">{char.summary60s}</p>
                  </div>
                </div>
              </div>
            </div>
          </CinematicReveal>
        </div>
      </section>

      <div className="mx-auto max-w-[1260px] space-y-10 px-5 pb-20 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <CinematicReveal variant="fade-up" className="lg:col-span-2">
            <article className="cine-panel h-full space-y-6">
              <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-[#D9B26F]">
                Biografia Completa
              </span>
              <h2 className="!mt-2 font-editorial text-3xl text-[#F4F0E8] sm:text-4xl">Trajetória na Saga</h2>
              <div className="space-y-4 text-sm leading-relaxed text-[#D2CCC2] sm:text-base">
                {char.biography.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              {char.multiverseNote && (
                <div className="rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 p-4 text-sm text-sky-100">
                  <strong className="block text-xs uppercase tracking-widest text-[#38BDF8]">Nota do Multiverso</strong>
                  <p className="mt-1.5">{char.multiverseNote}</p>
                </div>
              )}
            </article>
          </CinematicReveal>

          <aside className="space-y-6">
            <CinematicReveal variant="fade-up">
              <div className="cine-panel !p-6">
                <h2 className="flex items-center gap-2 font-cinema text-2xl text-[#F4F0E8]">
                  <User className="h-5 w-5 text-[#38BDF8]" />
                  INTÉRPRETE NO MCU
                </h2>
                <div className="mt-3 flex items-center gap-3.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={char.actorPhotoUrl}
                    alt={`Foto de ${char.actor}`}
                    className="h-20 w-16 rounded-xl object-cover object-top ring-1 ring-white/15"
                  />
                  <div className="text-xs">
                    <p className="text-sm font-bold text-[#F4F0E8]">{char.actor}</p>
                    <p className="mt-0.5 text-[#9A948A]">Como {char.alias}</p>
                    <p className="mt-1 text-[11px] text-[#D9B26F]">{works.length} obras no catálogo</p>
                  </div>
                </div>
              </div>
            </CinematicReveal>

            <CinematicReveal variant="fade-up">
              <div className="cine-panel !p-6">
                <h2 className="flex items-center gap-2 font-cinema text-2xl text-[#F4F0E8]">
                  <Shield className="h-5 w-5 text-[#D9B26F]" />
                  PODERES E ARTEFATOS
                </h2>
                <ul className="mt-3 space-y-2 text-xs text-[#D2CCC2]">
                  {char.powersAndArtifacts.map((p) => (
                    <li key={p} className="rounded-xl border border-white/10 bg-black/40 px-3 py-2.5">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </CinematicReveal>

            <CinematicReveal variant="fade-up">
              <div className="cine-panel !p-6">
                <h2 className="font-cinema text-2xl text-[#F4F0E8]">AFILIAÇÕES</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {char.affiliation.map((aff) => (
                    <span
                      key={aff}
                      className="rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs text-[#E0DBD2]"
                    >
                      {aff}
                    </span>
                  ))}
                </div>
              </div>
            </CinematicReveal>
          </aside>
        </div>

        <CinematicReveal variant="fade-up">
          <section className="cine-panel">
            <h2 className="flex items-center gap-2 font-cinema text-3xl text-[#F4F0E8]">
              <Film className="h-6 w-6 text-[#E62429]" />
              APARIÇÕES NA LINHA DO TEMPO ({works.length})
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {works.map((work) => (
                <Link
                  key={work.slug}
                  href={`/obras/${work.slug}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-black/45 transition duration-500 hover:-translate-y-1.5 hover:border-[#D9B26F]/55"
                >
                  {work.liveBackdropUrl || work.livePosterUrl ? (
                    <div className="aspect-video w-full overflow-hidden bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={work.liveBackdropUrl || work.livePosterUrl}
                        alt={work.title}
                        className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
                        loading="lazy"
                      />
                    </div>
                  ) : null}
                  <div className="p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D9B26F]">
                      Cronologia #{work.chronologicalOrder} · Fase {work.phase} · {work.timelineYear}
                    </p>
                    <p className="mt-1 font-cinema text-2xl text-[#F4F0E8] group-hover:text-[#D9B26F]">
                      {work.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-[#9A948A]">{work.summary60s}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </CinematicReveal>

        <AffiliateShelf
          contextType="character"
          contextTitle={char.alias}
          searchTopic={char.alias}
        />
        <AdSlot slotKey="detail" />
      </div>
    </>
  );
}
