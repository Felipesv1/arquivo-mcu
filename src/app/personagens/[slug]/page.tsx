import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Film, Shield, Sparkles } from "lucide-react";
import { MCU_CHARACTERS } from "@/data/characters";
import { getCharacterBySlug, getCharacterWorks, SITE_META } from "@/data/mcu-index";
import { JsonLd } from "@/components/JsonLd";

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

  const works = getCharacterWorks(char);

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
      affiliation: char.affiliation.map((a) => ({ "@type": "Organization", name: a })),
      url: `${SITE_META.siteUrl}/personagens/${char.slug}`,
    },
  ];

  return (
    <>
      <JsonLd data={schemas} />

      <section
        className="border-b border-white/10"
        style={{
          background: `radial-gradient(circle at 80% 25%, ${char.accentColor}40 0%, transparent 55%), linear-gradient(180deg, #0b0f18 0%, #06070a 100%)`,
        }}
      >
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-slate-400">
            <Link href="/" className="hover:text-white">
              Início
            </Link>{" "}
            /{" "}
            <Link href="/personagens" className="hover:text-white">
              Personagens
            </Link>{" "}
            / <span className="text-slate-200">{char.alias}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-widest">
            <span className="rounded bg-[#E62429] px-2.5 py-0.5 text-white">{char.alignment}</span>
            <span className="rounded border border-white/15 bg-black/50 px-2.5 py-0.5 text-slate-200">
              Status: {char.status}
            </span>
          </div>

          <h1 className="mt-4 font-cinema text-5xl leading-[0.95] text-white sm:text-7xl">{char.alias}</h1>
          <p className="mt-2 text-sm text-slate-300">
            <strong>Identidade:</strong> {char.name} • <strong>Elenco:</strong> {char.actor}
          </p>

          <blockquote className="mt-5 border-l-2 border-[#F5C451] pl-4 text-sm italic text-amber-200">
            &ldquo;{char.iconicQuote}&rdquo;
          </blockquote>

          <div className="mt-8 rounded-2xl border border-[#F5C451]/35 bg-black/60 p-6">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F5C451]">
              <Sparkles className="h-4 w-4" />
              Resumo em 60 Segundos
            </p>
            <p className="mt-2 text-base leading-relaxed text-slate-100">{char.summary60s}</p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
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
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {works.map((work) => (
              <Link
                key={work.slug}
                href={`/obras/${work.slug}`}
                className="rounded-xl border border-white/10 bg-black/40 p-4 transition hover:border-[#F5C451]/50"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F5C451]">
                  Cronologia #{work.chronologicalOrder} • Fase {work.phase} • {work.timelineYear}
                </p>
                <p className="mt-1 font-cinema text-2xl text-white">{work.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-slate-400">{work.summary60s}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
