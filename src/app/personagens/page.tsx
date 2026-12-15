import type { Metadata } from "next";
import Link from "next/link";
import { MCU_CHARACTERS } from "@/data/characters";
import { SITE_META } from "@/data/mcu-index";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Enciclopédia de Personagens do MCU — Heróis, Vilões e Variantes",
  description:
    "Fichas completas de todos os grandes personagens do Universo Cinematográfico Marvel: Homem de Ferro, Capitão América, Thor, Loki, Homem-Aranha, Doutor Estranho, Quarteto Fantástico, Doutor Destino e mais.",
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
            Dossiês Completos • Terra-616 & Multiverso
          </p>
          <h1 className="mt-2 font-cinema text-5xl leading-[0.95] text-white sm:text-7xl">
            ENCICLOPÉDIA DE PERSONAGENS DO MCU
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Conheça a trajetória completa, poderes, artefatos, status atual e todas as aparições dos heróis, vilões,
            anti-heróis e variantes que definem a Saga do Infinito e a Saga do Multiverso.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MCU_CHARACTERS.map((char) => (
            <Link
              key={char.slug}
              href={`/personagens/${char.slug}`}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0D1017] p-6 transition duration-300 hover:-translate-y-1.5 hover:border-white/25"
            >
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-25 blur-3xl transition group-hover:opacity-45"
                style={{ backgroundColor: char.accentColor }}
              />

              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-white"
                    style={{ backgroundColor: `${char.accentColor}40`, border: `1px solid ${char.accentColor}80` }}
                  >
                    {char.alignment}
                  </span>
                  <span className="rounded-full border border-white/15 bg-black/40 px-2.5 py-0.5 text-slate-300">
                    {char.status}
                  </span>
                </div>

                <h2 className="mt-4 font-cinema text-4xl text-white group-hover:text-[#F5C451]">{char.alias}</h2>
                <p className="text-xs font-medium text-slate-400">
                  {char.name} • Interpretado por {char.actor}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">{char.summary60s}</p>
              </div>

              <div className="relative z-10 mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                <span className="text-slate-400">{char.appearanceSlugs.length} aparições catalogadas</span>
                <span className="font-bold uppercase tracking-wider text-[#F5C451]">Ler dossiê →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
