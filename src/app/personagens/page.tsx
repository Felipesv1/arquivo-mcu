import type { Metadata } from "next";
import Link from "next/link";
import { MCU_CHARACTERS } from "@/data/characters";
import { SITE_META } from "@/data/mcu-index";
import { JsonLd } from "@/components/JsonLd";
import { CinematicReveal } from "@/components/CinematicReveal";

export const metadata: Metadata = {
  title: "Enciclopédia de Personagens do MCU — Heróis, Vilões e Variantes",
  description:
    "Fichas completas com imagens oficiais de todos os grandes personagens do Universo Cinematográfico Marvel: Homem de Ferro, Capitão América, Thor, Loki, Homem-Aranha, Doutor Estranho, Quarteto Fantástico, Doutor Destino e mais.",
  alternates: { canonical: "/personagens" },
};

export default function CharactersPage() {
  const schemas = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE_META.siteUrl },
        { "@type": "ListItem", position: 2, name: "Personagens", item: `${SITE_META.siteUrl}/personagens` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Personagens do Universo Cinematográfico Marvel (MCU)",
      numberOfItems: MCU_CHARACTERS.length,
      itemListElement: MCU_CHARACTERS.map((c, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: `${c.alias} (${c.name})`,
        image: c.posterUrl,
        url: `${SITE_META.siteUrl}/personagens/${c.slug}`,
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
          / <span className="text-slate-200">Personagens</span>
        </nav>

        <header className="mb-12 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-violet-400">
            Dossiês Visuais Completos • Terra-616 & Multiverso
          </p>
          <h1 className="mt-2 font-cinema text-5xl leading-[0.95] text-white sm:text-7xl">
            ENCICLOPÉDIA DE PERSONAGENS DO MCU
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Clique em qualquer personagem para ver sua arte cinematográfica, intérprete oficial, poderes, artefatos,
            status atual e todas as aparições na linha do tempo da Saga do Infinito e do Multiverso.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MCU_CHARACTERS.map((char, idx) => (
            <CinematicReveal
              key={char.slug}
              variant={char.slug === "wolverine" || char.slug === "deadpool" ? "claw-slash" : "fade-up"}
              delayMs={(idx % 4) * 70}
            >
              <Link
                href={`/personagens/${char.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0D1017] transition duration-300 hover:-translate-y-1.5 hover:border-white/30 hover:shadow-[0_24px_60px_rgba(0,0,0,0.8)]"
              >
              {/* Imagem Cinematográfica do Personagem */}
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={char.posterUrl}
                  alt={`Pôster de ${char.alias} (${char.name})`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1017] via-[#0D1017]/30 to-black/30" />

                <div className="absolute left-3 top-3 flex flex-wrap gap-1.5 text-[10px] font-bold uppercase tracking-wider">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-white backdrop-blur-sm"
                    style={{ backgroundColor: `${char.accentColor}cc` }}
                  >
                    {char.alignment}
                  </span>
                  <span className="rounded-full border border-white/20 bg-black/65 px-2.5 py-0.5 text-slate-200 backdrop-blur-sm">
                    {char.status}
                  </span>
                </div>

                {/* Mini retrato do ator no canto inferior */}
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div>
                    <h2 className="font-cinema text-3xl leading-none text-white drop-shadow group-hover:text-[#F5C451]">
                      {char.alias}
                    </h2>
                    <p className="mt-1 text-[11px] font-medium text-slate-200 drop-shadow">{char.name}</p>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={char.actorPhotoUrl}
                    alt={char.actor}
                    className="h-10 w-10 shrink-0 rounded-full object-cover object-top ring-2 ring-white/30"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <p className="line-clamp-3 text-xs leading-relaxed text-slate-300">{char.summary60s}</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px]">
                  <span className="text-slate-400">{char.appearanceSlugs.length} aparições</span>
                  <span className="font-bold uppercase tracking-wider text-[#F5C451]">Abrir ficha →</span>
                </div>
              </div>
              </Link>
            </CinematicReveal>
          ))}
        </div>
      </div>
    </>
  );
}
