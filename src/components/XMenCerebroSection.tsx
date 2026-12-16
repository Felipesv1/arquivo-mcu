"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Pause, Play, Radar, ShieldAlert } from "lucide-react";

interface MutantNode {
  id: string;
  codename: string;
  realName: string;
  universe: string;
  phaseTag: string;
  description: string;
  mcuConnection: string;
  posterUrl: string;
  backdropUrl: string;
  href: string;
  ctaLabel: string;
  accent: string;
}

const MUTANT_NODES: MutantNode[] = [
  {
    id: "wolverine",
    codename: "Wolverine",
    realName: "Logan · Hugh Jackman",
    universe: "Terra-10005 → Multiverso MCU",
    phaseTag: "Fase 5 & 6 · Ser Âncora",
    description:
      "A variante assombrada pela culpa que vestiu pela primeira vez o clássico traje amarelo e azul em Deadpool & Wolverine e salvou sua realidade inteira da extinção.",
    mcuConnection:
      "Trouxe oficialmente os mutantes clássicos e o conceito de 'Seres Âncora' da AVT para o caminho direto de Vingadores: Guerras Secretas.",
    posterUrl: "https://image.tmdb.org/t/p/w500/fnbjcRDYn6YviCcePDnGdyAkYsB.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/w1280/4DZxWNSAyksN6N3JkvpJ53Yq6zU.jpg",
    href: "/personagens/wolverine",
    ctaLabel: "Abrir Dossiê do Wolverine",
    accent: "#FACC15",
  },
  {
    id: "deadpool",
    codename: "Deadpool",
    realName: "Wade Wilson · Ryan Reynolds",
    universe: "Terra-10005 · Aliado da AVT",
    phaseTag: "Fase 5 · Ponte Fox + MCU",
    description:
      "O mercenário tagarela que atravessou o Vazio, enfrentou Cassandra Nova ao lado de Logan, Blade, Gambit e X-23 e uniu o legado da Fox ao cânone da Marvel Studios.",
    mcuConnection:
      "Conecta diretamente a Autoridade de Variância Temporal (Loki) ao encontro multiversal dos Vingadores com os X-Men.",
    posterUrl: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/w1280/by8z9Fe8y7p4jo2YlW2SZDnptyT.jpg",
    href: "/personagens/deadpool",
    ctaLabel: "Abrir Dossiê do Deadpool",
    accent: "#E62429",
  },
  {
    id: "xmen-fase7",
    codename: "X-Men · Escola Xavier",
    realName: "A Nova Geração Mutante",
    universe: "Pós-Guerras Secretas · MCU Unificado",
    phaseTag: "Fase 7 · A Era dos Mutantes",
    description:
      "Após o impacto das Incursões e do Mundo Bélico em Vingadores: Guerras Secretas (2027), os X-Men assumem o protagonismo da nova grande saga da Marvel nos cinemas.",
    mcuConnection:
      "Unifica definitivamente o Gene X (já plantado em Ms. Marvel, Wakanda Para Sempre e As Marvels) com o núcleo principal dos Vingadores.",
    posterUrl: "https://image.tmdb.org/t/p/w500/bh2OuKvq19jBHsloUVCfPSZZw81.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/w1280/dWqNVcZ0NOK9MCNdI6qHTcuSzZ3.jpg",
    href: "/obras/x-men-mcu-fase-7",
    ctaLabel: "Explorar Fase 7: X-Men",
    accent: "#38BDF8",
  },
];

export function XMenCerebroSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [slashKey, setSlashKey] = useState(0);
  const [motionPaused, setMotionPaused] = useState(false);

  const active = MUTANT_NODES[selectedIdx];

  const handleSelect = (idx: number) => {
    setSelectedIdx(idx);
    setSlashKey((k) => k + 1);
  };

  return (
    <section id="era-xmen" aria-labelledby="xmen-cerebro-heading" className="cine-chapter">
      {/* Fotografia cinematográfica sangrada à direita e fundida ao #070709 (sem borda!) */}
      <Image
        key={active.backdropUrl}
        src={active.backdropUrl}
        alt=""
        width={1280}
        height={720}
        sizes="(max-width: 860px) 100vw, 68vw"
        quality={65}
        loading="lazy"
        aria-hidden="true"
        data-parallax="64"
        className="cine-art cine-art--right transition-opacity duration-700"
      />

      {/* Radar Psíquico Cérebro no fundo direito */}
      <div
        className="pointer-events-none absolute right-[8vw] top-1/2 z-0 hidden h-[420px] w-[420px] -translate-y-1/2 items-center justify-center lg:flex"
        aria-hidden="true"
      >
        <div
          className={`h-80 w-80 rounded-full border border-[#FACC15]/30 ${motionPaused ? "" : "cerebro-ring"}`}
        />
        <div
          className={`absolute h-80 w-80 rounded-full border border-sky-400/30 ${motionPaused ? "" : "cerebro-ring"}`}
          style={{ animationDelay: "1.4s" }}
        />
        <div
          className={`absolute h-80 w-80 rounded-full border border-blue-500/20 ${motionPaused ? "" : "cerebro-ring"}`}
          style={{ animationDelay: "2.8s" }}
        />
        <svg viewBox="0 0 120 120" className="absolute h-28 w-28 opacity-25">
          <circle cx="60" cy="60" r="52" fill="none" stroke="#FACC15" strokeWidth="3.5" />
          <path d="M32 32 L88 88 M88 32 L32 88" stroke="#FACC15" strokeWidth="9" strokeLinecap="round" />
        </svg>
      </div>

      {/* Corte luminoso das 3 garras de Adamantium ao alternar mutante */}
      {!motionPaused && slashKey > 0 && (
        <div key={slashKey} className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
          <span className="claw-slash-line absolute left-1/3 top-0 h-[160%] w-[2px] bg-gradient-to-b from-transparent via-[#FACC15] to-transparent shadow-[0_0_16px_#FACC15]" />
          <span
            className="claw-slash-line absolute left-[38%] top-0 h-[160%] w-[3px] bg-gradient-to-b from-transparent via-white to-transparent shadow-[0_0_22px_#38BDF8]"
            style={{ animationDelay: "65ms" }}
          />
          <span
            className="claw-slash-line absolute left-[43%] top-0 h-[160%] w-[2px] bg-gradient-to-b from-transparent via-[#FACC15] to-transparent shadow-[0_0_16px_#FACC15]"
            style={{ animationDelay: "130ms" }}
          />
        </div>
      )}

      {/* Painel de vidro editorial à esquerda deixando a arte respirar à direita */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1260px] lg:grid-cols-[minmax(0,680px)_1fr]">
        <div className="cine-panel">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#FACC15]">
              <Radar className="h-3.5 w-3.5" />
              03 · Scanner Cérebro & Era X-Men
            </span>
            <button
              type="button"
              onClick={() => setMotionPaused((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] text-[#B4AFA6] hover:text-white"
            >
              {motionPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
              {motionPaused ? "Retomar" : "Pausar"}
            </button>
          </div>

          <h2 id="xmen-cerebro-heading" className="mt-4 font-editorial text-3xl leading-[1.1] text-[#F4F0E8] sm:text-5xl">
            Do Multiverso ao despertar dos <span className="text-[#FACC15]">X-Men</span>.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#B4AFA6] sm:text-base">
            Selecione um sinal mutante detectado pelo Cérebro para ver como o universo dos X-Men se entrelaça com a
            reta final dos Vingadores.
          </p>

          {/* Seletor elegante em pílulas */}
          <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Selecionar sinal mutante no Scanner Cérebro">
            {MUTANT_NODES.map((node, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={node.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelect(idx)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    isSelected
                      ? "border-[#FACC15] bg-[#FACC15] text-black shadow-[0_0_24px_rgba(250,204,21,0.4)]"
                      : "border-white/15 bg-black/35 text-[#F4F0E8]/85 hover:border-[#FACC15]/50 hover:text-white"
                  }`}
                >
                  {node.codename}
                </button>
              );
            })}
          </div>

          {/* Ficha editorial limpa do mutante ativo */}
          <div
            aria-live="polite"
            className="mt-7 grid items-center gap-5 border-t border-white/10 pt-6 sm:grid-cols-[130px_1fr]"
          >
            <div
              className="relative mx-auto aspect-[2/3] w-32 overflow-hidden rounded-xl border bg-black shadow-2xl sm:w-full"
              style={{ borderColor: `${active.accent}88` }}
            >
              <Image
                src={active.posterUrl}
                alt={`Pôster de ${active.codename}`}
                fill
                sizes="150px"
                quality={72}
                className="object-cover"
              />
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: active.accent }}>
                {active.phaseTag} · {active.universe}
              </p>
              <h3 className="font-cinema text-4xl leading-none text-white">
                {active.codename}{" "}
                <span className="font-sans text-sm font-normal text-[#B4AFA6]">({active.realName})</span>
              </h3>
              <p className="text-sm leading-relaxed text-[#D8D3CA]">{active.description}</p>
              <p className="flex items-start gap-2 text-xs leading-relaxed text-sky-200">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                <span>{active.mcuConnection}</span>
              </p>
              <div className="pt-2">
                <Link
                  href={active.href}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition hover:-translate-y-0.5 hover:bg-amber-300"
                >
                  {active.ctaLabel}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
