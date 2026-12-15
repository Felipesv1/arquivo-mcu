"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Pause, Play, Radar, ShieldAlert, Sparkles } from "lucide-react";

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
    realName: "Logan (Hugh Jackman)",
    universe: "Terra-10005 → Multiverso MCU",
    phaseTag: "Fase 5 & 6 • Ser Âncora",
    description:
      "A variante assombrada pela culpa que vestiu pela primeira vez o clássico traje amarelo e azul em Deadpool & Wolverine e salvou sua realidade da destruição.",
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
    realName: "Wade Wilson (Ryan Reynolds)",
    universe: "Terra-10005 • Aliado da AVT",
    phaseTag: "Fase 5 • Ponte Fox + MCU",
    description:
      "O mercenário tagarela que atravessou o Vazio, enfrentou Cassandra Nova ao lado de Logan, Blade, Gambit e X-23 e uniu os universos da Fox ao cânone da Marvel Studios.",
    mcuConnection:
      "Conecta diretamente a Autoridade de Variância Temporal (Loki) ao futuro encontro multiversal dos Vingadores com os X-Men.",
    posterUrl: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/w1280/by8z9Fe8y7p4jo2YlW2SZDnptyT.jpg",
    href: "/personagens/deadpool",
    ctaLabel: "Abrir Dossiê do Deadpool",
    accent: "#E62429",
  },
  {
    id: "xmen-fase7",
    codename: "X-Men • Escola Xavier",
    realName: "A Nova Geração Mutante",
    universe: "Pós-Guerras Secretas (MCU Unificado)",
    phaseTag: "Fase 7 • A Era dos Mutantes",
    description:
      "Após o impacto das Incursões e do Mundo Bélico em Vingadores: Guerras Secretas (2027), os X-Men assumem o protagonismo da nova grande saga da Marvel nos cinemas.",
    mcuConnection:
      "Prepara a união definitiva entre o Gene X (já citado em Ms. Marvel, Wakanda Para Sempre e As Marvels) e o núcleo principal dos Vingadores.",
    posterUrl: "https://image.tmdb.org/t/p/w500/bh2OuKvq19jBHsloUVCfPSZZw81.jpg",
    backdropUrl: "https://image.tmdb.org/t/p/w1280/dWqNVcZ0NOK9MCNdI6qHTcuSzZ3.jpg",
    href: "/obras/x-men-mcu-fase-7",
    ctaLabel: "Ver Capítulo Fase 7: X-Men",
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
    <section
      id="era-xmen"
      aria-labelledby="xmen-cerebro-heading"
      className="relative overflow-hidden rounded-3xl border border-[#FACC15]/30 bg-[#070B14] p-6 shadow-[0_28px_90px_rgba(37,99,235,0.18)] sm:p-10"
    >
      {/* Backdrop cinematográfico dinâmico do mutante selecionado */}
      <div className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={active.backdropUrl}
          src={active.backdropUrl}
          alt=""
          className="h-full w-full object-cover opacity-20 transition-opacity duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060912] via-[#060912]/88 to-[#060912]/70" />
      </div>

      {/* Scanner Psíquico Cérebro (X-Men) animado no canto direito */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 hidden h-96 w-96 items-center justify-center md:flex"
        aria-hidden="true"
      >
        <div
          className={`h-72 w-72 rounded-full border border-[#FACC15]/30 ${motionPaused ? "" : "cerebro-ring"}`}
        />
        <div
          className={`absolute h-72 w-72 rounded-full border border-sky-400/30 ${motionPaused ? "" : "cerebro-ring"}`}
          style={{ animationDelay: "1.4s" }}
        />
        <div
          className={`absolute h-72 w-72 rounded-full border border-blue-500/25 ${motionPaused ? "" : "cerebro-ring"}`}
          style={{ animationDelay: "2.8s" }}
        />
        {/* Emblema X-Men minimalista em SVG */}
        <svg viewBox="0 0 120 120" className="absolute h-28 w-28 opacity-25">
          <circle cx="60" cy="60" r="52" fill="none" stroke="#FACC15" strokeWidth="4" />
          <path d="M32 32 L88 88 M88 32 L32 88" stroke="#FACC15" strokeWidth="10" strokeLinecap="round" />
        </svg>
      </div>

      {/* Corte luminoso das 3 garras de Adamantium ao alternar mutante */}
      {!motionPaused && slashKey > 0 && (
        <div
          key={slashKey}
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          aria-hidden="true"
        >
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

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#FACC15]/40 bg-[#FACC15]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.22em] text-[#FACC15]">
            <Radar className="h-3.5 w-3.5" />
            Scanner Cérebro • Conexão Marvel & X-Men
          </p>

          <button
            type="button"
            onClick={() => setMotionPaused((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-[11px] font-medium text-slate-300 hover:border-white/35 hover:text-white"
          >
            {motionPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
            {motionPaused ? "Retomar Scanner" : "Pausar Efeitos"}
          </button>
        </div>

        <h2 id="xmen-cerebro-heading" className="mt-4 font-cinema text-4xl text-white sm:text-6xl">
          DA LINHA DO TEMPO SAGRADA À <span className="text-[#FACC15]">ERA DOS X-MEN</span>
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
          Clique nos sinais detectados pelo <strong>Cérebro</strong> abaixo para acompanhar como os mutantes se conectam
          ao Multiverso do MCU — de <em>Deadpool & Wolverine</em> até <em>Guerras Secretas</em> e a <strong>Fase 7</strong>.
        </p>

        {/* Seletor Interativo de Sinais Mutantes */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {MUTANT_NODES.map((node, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => handleSelect(idx)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                  isSelected
                    ? "border-[#FACC15] bg-[#FACC15] text-black shadow-[0_0_24px_rgba(250,204,21,0.45)]"
                    : "border-white/15 bg-black/50 text-slate-200 hover:border-[#FACC15]/50 hover:bg-white/10"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                {node.codename}
              </button>
            );
          })}
        </div>

        {/* Cartão de Detalhe do Mutante Detectado */}
        <div className="mt-7 grid items-center gap-6 rounded-2xl border border-white/15 bg-black/55 p-5 backdrop-blur-md md:grid-cols-[190px_1fr]">
          <div
            className="mx-auto w-44 overflow-hidden rounded-xl border-2 bg-black shadow-2xl md:w-full"
            style={{ borderColor: `${active.accent}99` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.posterUrl}
              alt={`Pôster de ${active.codename}`}
              className="aspect-[2/3] w-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider">
              <span
                className="rounded px-2.5 py-0.5 text-black"
                style={{ backgroundColor: active.accent }}
              >
                {active.phaseTag}
              </span>
              <span className="text-sky-300">{active.universe}</span>
            </div>

            <h3 className="font-cinema text-4xl text-white">
              {active.codename} <span className="text-2xl text-slate-400">• {active.realName}</span>
            </h3>

            <p className="text-sm leading-relaxed text-slate-200">{active.description}</p>

            <div className="rounded-xl border border-sky-400/25 bg-sky-500/10 p-3.5 text-xs leading-relaxed text-sky-100">
              <span className="mb-1 flex items-center gap-1.5 font-bold uppercase tracking-wider text-sky-300">
                <ShieldAlert className="h-3.5 w-3.5" />
                Conexão Direta com o MCU
              </span>
              {active.mcuConnection}
            </div>

            <div className="pt-1">
              <Link
                href={active.href}
                className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-amber-300"
              >
                {active.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
