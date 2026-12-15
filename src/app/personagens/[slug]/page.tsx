import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Film, Shield, Sparkles, User } from "lucide-react";
import { MCU_CHARACTERS } from "@/data/characters";
import { getCharacterBySlug, getCharacterWorks, SITE_META } from "@/data/mcu-index";
import { getLiveMcuCatalog } from "@/lib/mcu-live";
import { JsonLd } from "@/components/JsonLd";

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

  return (
    <>
      <JsonLd data={schemas} />

      {/* HERO CINEMATOGRÁFICO COM BACKDROP HD + PÔSTER EM DESTAQUE DO PERSONAGEM */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#06070A]">
        {/* Backdrop HD em tela cheia */}
        <div className="pointer-events-none absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={char.backdropUrl}
            alt={`Cenário cinematográfico de ${char.alias}`}
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 75% 25%, ${char.accentColor}38 0%, transparent 55%), linear-gradient(180deg, rgba(6,7,10,0.68) 0%, rgba(6,7,10,0.88) 65%, #06070A 100%)`,
            }}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-slate-300">
            <Link href="/" className="hover:text-white">
              Início
            </Link>{" "}
            /{" "}
            <Link href="/personagens" className="hover:text-white">
              Personagens
            </Link>{" "}
            / <span className="text-white">{char.alias}</span>
          </nav>

          <div className="grid items-center gap-8 md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr]">
            {/* Pôster HD Oficial do Personagem */}
            <div className="mx-auto w-full max-w-[260px] md:max-w-none">
              <div
                className="overflow-hidden rounded-2xl border-2 bg-[#0D1017] shadow-[0_24px_70px_rgba(0,0,0,0.85)]"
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

            {/* Informações Principais */}
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest">
                <span className="rounded bg-[#E62429] px-2.5 py-0.5 text-white">{char.alignment}</span>
                <span className="rounded border border-white/20 bg-black/60 px-2.5 py-0.5 text-slate-100 backdrop-blur-sm">
                  Status: {char.status}
                </span>
              </div>

              <h1 className="mt-4 font-cinema text-5xl leading-[0.94] text-white drop-shadow sm:text-7xl">
                {char.alias}
              </h1>

              {/* Elenco com foto real do ator/atriz */}
              <div className="mt-4 inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/60 py-1.5 pl-1.5 pr-4 backdrop-blur-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={char.actorPhotoUrl}
                  alt={char.actor}
                  className="h-9 w-9 rounded-full object-cover object-top ring-1 ring-white/25"
                />
                <div className="text-xs">
                  <p className="font-semibold text-white">{char.actor}</p>
                  <p className="text-[11px] text-slate-400">Identidade: {char.name}</p>
                </div>
              </div>

              <blockquote className="mt-5 border-l-2 border-[#F5C451] pl-4 text-sm italic text-amber-200">
                &ldquo;{char.iconicQuote}&rdquo;
              </blockquote>

              <div className="mt-6 rounded-2xl border border-[#F5C451]/35 bg-black/70 p-5 backdrop-blur-md">
                <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F5C451]">
                  <Sparkles className="h-4 w-4" />
                  Resumo em 60 Segundos
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-100 sm:text-base">{char.summary60s}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <article className="space-y-6 rounded-2xl border border-white/10 bg-[#0D1017] p-6 sm:p-8 lg:col-span-2">
            <h2 className="font-cinema text-3xl text-white">TRAJETÓRIA NA SAGA</h2>
            <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {char.biography.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {char.multiverseNote && (
              <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 p-4 text-sm text-sky-100">
                <strong className="block text-xs uppercase tracking-widest text-sky-300">Nota do Multiverso</strong>
                <p className="mt-1.5">{char.multiverseNote}</p>
              </div>
            )}
          </article>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-white/10 bg-[#0D1017] p-5">
              <h2 className="flex items-center gap-2 font-cinema text-2xl text-white">
                <User className="h-5 w-5 text-sky-400" />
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
                  <p className="text-sm font-bold text-white">{char.actor}</p>
                  <p className="mt-0.5 text-slate-400">Como {char.alias}</p>
                  <p className="mt-1 text-[11px] text-[#F5C451]">{works.length} obras no catálogo</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0D1017] p-5">
              <h2 className="flex items-center gap-2 font-cinema text-2xl text-white">
                <Shield className="h-5 w-5 text-[#F5C451]" />
                PODERES E ARTEFATOS
              </h2>
              <ul className="mt-3 space-y-2 text-xs text-slate-300">
                {char.powersAndArtifacts.map((p) => (
                  <li key={p} className="rounded-lg border border-white/10 bg-black/40 px-3 py-2">
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0D1017] p-5">
              <h2 className="font-cinema text-2xl text-white">AFILIAÇÕES</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {char.affiliation.map((aff) => (
                  <span
                    key={aff}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200"
                  >
                    {aff}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        <section className="rounded-2xl border border-white/10 bg-[#0D1017] p-6 sm:p-8">
          <h2 className="flex items-center gap-2 font-cinema text-3xl text-white">
            <Film className="h-6 w-6 text-[#E62429]" />
            APARIÇÕES NA LINHA DO TEMPO ({works.length})
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((work) => (
              <Link
                key={work.slug}
                href={`/obras/${work.slug}`}
                className="group overflow-hidden rounded-xl border border-white/10 bg-black/40 transition hover:-translate-y-1 hover:border-[#F5C451]/50"
              >
                {work.liveBackdropUrl || work.livePosterUrl ? (
                  <div className="aspect-video w-full overflow-hidden bg-black">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={work.liveBackdropUrl || work.livePosterUrl}
                      alt={work.title}
                      className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                      loading="lazy"
                    />
                  </div>
                ) : null}
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F5C451]">
                    Cronologia #{work.chronologicalOrder} • Fase {work.phase} • {work.timelineYear}
                  </p>
                  <p className="mt-1 font-cinema text-2xl text-white group-hover:text-[#F5C451]">{work.title}</p>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">{work.summary60s}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
