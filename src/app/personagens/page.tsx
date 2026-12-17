import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MCU_CHARACTERS } from "@/data/characters";
import { SITE_META } from "@/data/mcu-index";
import { JsonLd } from "@/components/JsonLd";
import { CinematicReveal } from "@/components/CinematicReveal";
import { ParallaxEngine } from "@/components/ParallaxEngine";
import { SagaScrollRail, type ScrollChapter } from "@/components/SagaScrollRail";
import { CharactersDirectory } from "@/components/CharactersDirectory";

export const metadata: Metadata = {
  title: "Enciclopédia de Personagens do MCU — 106 Heróis, Vilões e Mutantes",
  description:
    "Fichas completas com imagens oficiais dos 106 principais personagens do Universo Marvel: Vingadores, Guardiões da Galáxia, Quarteto Fantástico individual, Wakanda, Asgard, Novos Vingadores, X-Men e grandes vilões de todas as Fases.",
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
        <Image
          src="https://image.tmdb.org/t/p/w1280/by8z9Fe8y7p4jo2YlW2SZDnptyT.jpg"
          alt=""
          width={1280}
          height={720}
          priority
          sizes="(max-width: 860px) 100vw, 68vw"
          quality={65}
          aria-hidden="true"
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
                Explore os <strong className="text-[#F4F0E8]">{MCU_CHARACTERS.length} dossiês completos</strong> de
                heróis, anti-heróis, vilões e entidades cósmicas do MCU — dos Vingadores originais aos Guardiões da
                Galáxia, Quarteto Fantástico, Wakanda, Asgard, Novos Vingadores, núcleo urbano de Nova York, X-Men e os
                maiores antagonistas da Fase 1 à Fase 7.
              </p>
            </div>
          </CinematicReveal>
        </div>
      </section>

      {/* GALERIA INTERATIVA COM BUSCA E FILTROS */}
      <section id="galeria-personagens" className="relative z-10 mx-auto max-w-[1260px] px-5 pb-20 sm:px-8">
        <CharactersDirectory characters={MCU_CHARACTERS} />
      </section>
    </>
  );
}
