import type { Metadata } from "next";
import Link from "next/link";
import { MCU_CHARACTERS } from "@/data/characters";
import { SITE_META } from "@/data/mcu-index";
import { JsonLd } from "@/components/JsonLd";
import { CinematicReveal } from "@/components/CinematicReveal";
import { ParallaxEngine } from "@/components/ParallaxEngine";
import { SagaScrollRail, type ScrollChapter } from "@/components/SagaScrollRail";

export const metadata: Metadata = {
  title: "Enciclopédia de Personagens do MCU — Heróis, Vilões e Mutantes",
  description:
    "Fichas completas com imagens oficiais dos grandes personagens do Universo Marvel: Homem de Ferro, Capitão América (Steve Rogers e Sam Wilson), Thor, Loki, Wolverine, Deadpool, Quarteto Fantástico e Doutor Destino.",
  alternates: { canonical: "/personagens" },
};

const CHAR_CHAPTERS: ScrollChapter[] = [
  { id: "topo-personagens", label: "Início", accent: "#E62429" },
  { id: "galeria-personagens", label: "Galeria", accent: "#D9B26F" },
];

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
      <ParallaxEngine />
      <SagaScrollRail chapters={CHAR_CHAPTERS} />

      {/* HERO CINEMA 70MM DE PERSONAGENS */}
      <section id="topo-personagens" className="cine-chapter !min-h-[72vh] !pt-32">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://image.tmdb.org/t/p/w1280/by8z9Fe8y7p4jo2YlW2SZDnptyT.jpg"
          alt=""
          data-parallax="60"
          className="cine-art cine-art--right"
        />

        <div className="mx-auto grid w-full max-w-[1260px] lg:grid-cols-[minmax(0,680px)_1fr]">
          <CinematicReveal variant="cerebro">
            <div className="cine-panel">
              <nav aria-label="Breadcrumb" className="mb-4 text-xs text-[#9A948A]">
                <Link href="/" className="hover:text-[#F4F0E8]">
                  Abertura
                </Link>{" "}
                / <span className="text-[#D9B26F]">Personagens</span>
              </nav>

              <span className="block text-xs font-semibold uppercase tracking-[0.3em] text-[#D9B26F]">
                Terra-616 · Multiverso · Era X-Men
              </span>
              <h1 className="mt-3 font-cinema text-5xl leading-[0.94] text-[#F4F0E8] sm:text-7xl">
                OS ROSTOS DA SAGA MARVEL
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-[#B4AFA6] sm:text-base">
                Clique em qualquer personagem para abrir seu dossiê completo com história, poderes, artefatos e todas as
                aparições em ordem cronológica — incluindo tanto <strong className="text-[#F4F0E8]">Steve Rogers</strong>{" "}
                quanto <strong className="text-[#F4F0E8]">Sam Wilson</strong> sob o escudo do Capitão América.
              </p>
            </div>
          </CinematicReveal>
        </div>
      </section>

      {/* GALERIA FULL-BLEED 3:4 SEM CAIXAS PESADAS */}
      <section id="galeria-personagens" className="relative z-10 mx-auto max-w-[1260px] px-5 pb-20 sm:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {MCU_CHARACTERS.map((char, idx) => (
            <CinematicReveal
              key={char.slug}
              variant={char.slug === "wolverine" || char.slug === "deadpool" ? "claw-slash" : "fade-up"}
              delayMs={(idx % 4) * 70}
            >
              <Link
                href={`/personagens/${char.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#0E0E13]/85 backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:border-[#D9B26F]/55 hover:shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={char.posterUrl}
                    alt={`Pôster de ${char.alias} (${char.name})`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E13] via-[#0E0E13]/30 to-black/25" />

                  <div className="absolute left-3 top-3 flex flex-wrap gap-1.5 text-[10px] font-semibold uppercase tracking-wider">
                    <span
                      className="rounded-full px-2.5 py-0.5 text-white backdrop-blur-sm"
                      style={{ backgroundColor: `${char.accentColor}cc` }}
                    >
                      {char.alignment}
                    </span>
                    <span className="rounded-full border border-white/20 bg-black/65 px-2.5 py-0.5 text-[#F4F0E8] backdrop-blur-sm">
                      {char.status}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                    <div>
                      <h2 className="font-cinema text-3xl leading-none text-white drop-shadow group-hover:text-[#D9B26F]">
                        {char.alias}
                      </h2>
                      <p className="mt-1 text-[11px] font-medium text-[#D2CCC2] drop-shadow">{char.actor}</p>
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
                  <p className="line-clamp-3 text-xs leading-relaxed text-[#B4AFA6]">{char.summary60s}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px]">
                    <span className="text-[#9A948A]">{char.appearanceSlugs.length} aparições</span>
                    <span className="font-bold uppercase tracking-wider text-[#D9B26F]">Abrir ficha →</span>
                  </div>
                </div>
              </Link>
            </CinematicReveal>
          ))}
        </div>
      </section>
    </>
  );
}
