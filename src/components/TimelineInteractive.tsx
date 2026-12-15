"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  Clock,
  Eye,
  EyeOff,
  Film,
  ListOrdered,
  Search,
  Sparkles,
} from "lucide-react";
import type { McuWork, SagaId, WorkFormat } from "@/types/mcu";
import { PHASE_LABELS } from "@/data/sagas";
import { CinematicReveal } from "./CinematicReveal";

interface TimelineInteractiveProps {
  works: McuWork[];
}

export function TimelineInteractive({ works }: TimelineInteractiveProps) {
  const [orderMode, setOrderMode] = useState<"cronologica" | "lancamento">("cronologica");
  const [sagaFilter, setSagaFilter] = useState<"todas" | SagaId>("todas");
  const [phaseFilter, setPhaseFilter] = useState<number | "todas">("todas");
  const [formatFilter, setFormatFilter] = useState<"todos" | WorkFormat>("todos");
  const [spoilerFree, setSpoilerFree] = useState(false);
  const [query, setQuery] = useState("");
  const [watchedSlugs, setWatchedSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("mcu_watched_slugs");
      if (saved) setWatchedSlugs(JSON.parse(saved));
    } catch {
      // ignore storage error
    }
  }, []);

  const toggleWatched = (slug: string) => {
    setWatchedSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        localStorage.setItem("mcu_watched_slugs", JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = works.filter((w) => {
      if (sagaFilter !== "todas" && w.saga !== sagaFilter) return false;
      if (phaseFilter !== "todas" && w.phase !== phaseFilter) return false;
      if (formatFilter !== "todos" && w.format !== formatFilter) return false;
      if (
        q &&
        !w.title.toLowerCase().includes(q) &&
        !w.originalTitle.toLowerCase().includes(q) &&
        !w.timelineYear.toLowerCase().includes(q) &&
        !w.summary60s.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    return [...list].sort((a, b) =>
      orderMode === "cronologica"
        ? a.chronologicalOrder - b.chronologicalOrder
        : a.releaseOrder - b.releaseOrder
    );
  }, [works, orderMode, sagaFilter, phaseFilter, formatFilter, query]);

  const progressPct = Math.round((watchedSlugs.length / Math.max(1, works.length)) * 100);

  return (
    <div className="space-y-8">
      {/* Painel de Controles + Progresso de Maratona */}
      <div className="rounded-3xl border border-white/15 bg-[#0D1017] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          {/* Alternador Cronológica vs Lançamento */}
          <div className="inline-flex rounded-full border border-white/15 bg-black/50 p-1">
            <button
              type="button"
              onClick={() => setOrderMode("cronologica")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                orderMode === "cronologica"
                  ? "bg-[#E62429] text-white shadow-[0_0_20px_rgba(230,36,41,0.5)]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              Ordem Cronológica da História
            </button>
            <button
              type="button"
              onClick={() => setOrderMode("lancamento")}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                orderMode === "lancamento"
                  ? "bg-[#E62429] text-white shadow-[0_0_20px_rgba(230,36,41,0.5)]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <ListOrdered className="h-3.5 w-3.5" />
              Ordem de Lançamento
            </button>
          </div>

          {/* Modo Sem Spoilers */}
          <button
            type="button"
            onClick={() => setSpoilerFree((v) => !v)}
            className={`inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 text-xs font-semibold transition lg:self-auto ${
              spoilerFree
                ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-200"
                : "border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
            }`}
          >
            {spoilerFree ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {spoilerFree ? "Modo Sem Spoilers ATIVO" : "Exibindo Resumos Completos"}
          </button>
        </div>

        {/* Filtros e Busca */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrar título, ano ou evento..."
              className="w-full rounded-xl border border-white/15 bg-black/40 py-2.5 pl-10 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-[#E62429] focus:outline-none"
            />
          </div>

          <select
            aria-label="Filtrar por Saga"
            value={sagaFilter}
            onChange={(e) => setSagaFilter(e.target.value as "todas" | SagaId)}
            className="rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-xs text-slate-100 focus:border-[#E62429] focus:outline-none"
          >
            <option value="todas">Todas as Sagas</option>
            <option value="infinito">Saga do Infinito (Fases 1–3)</option>
            <option value="multiverso">Saga do Multiverso (Fases 4–6)</option>
            <option value="futuro">Horizonte Futuro (Fase 7+)</option>
          </select>

          <select
            aria-label="Filtrar por Fase"
            value={phaseFilter}
            onChange={(e) => setPhaseFilter(e.target.value === "todas" ? "todas" : Number(e.target.value))}
            className="rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-xs text-slate-100 focus:border-[#E62429] focus:outline-none"
          >
            <option value="todas">Todas as Fases (1 a 7)</option>
            {[1, 2, 3, 4, 5, 6, 7].map((p) => (
              <option key={p} value={p}>
                {PHASE_LABELS[p].title} — {PHASE_LABELS[p].subtitle}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por Formato"
            value={formatFilter}
            onChange={(e) => setFormatFilter(e.target.value as "todos" | WorkFormat)}
            className="rounded-xl border border-white/15 bg-black/50 px-3 py-2.5 text-xs text-slate-100 focus:border-[#E62429] focus:outline-none"
          >
            <option value="todos">Filmes e Séries</option>
            <option value="filme">Apenas Filmes</option>
            <option value="serie">Apenas Séries Disney+</option>
          </select>
        </div>

        {/* Barra de Progresso de Maratona */}
        <div className="mt-5 rounded-2xl border border-white/10 bg-black/40 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-slate-200">
              Seu Progresso na Maratona MCU:{" "}
              <strong className="text-[#F5C451]">
                {watchedSlugs.length} de {works.length} obras ({progressPct}%)
              </strong>
            </span>
            <span className="text-slate-400">
              Exibindo {filtered.length} {filtered.length === 1 ? "capítulo" : "capítulos"}
            </span>
          </div>
          <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#E62429] via-[#F5C451] to-sky-400 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Lista Vertical Cinematográfica da Linha do Tempo */}
      <ol className="relative space-y-5 before:absolute before:bottom-4 before:left-5 before:top-4 before:w-px before:bg-gradient-to-b before:from-[#E62429] before:via-[#F5C451]/60 before:to-sky-400/50 sm:before:left-8">
        {filtered.map((work, idx) => {
          const watched = watchedSlugs.includes(work.slug);
          const numberDisplay = orderMode === "cronologica" ? work.chronologicalOrder : work.releaseOrder;

          return (
            <li key={work.slug} className="relative pl-14 sm:pl-20">
              {/* Marcador na Linha do Tempo */}
              <div
                className="absolute left-0 top-5 flex h-10 w-10 items-center justify-center rounded-full border-2 bg-[#06070A] font-cinema text-lg text-white shadow-lg sm:left-3"
                style={{ borderColor: work.accentColor }}
              >
                {String(numberDisplay).padStart(2, "0")}
              </div>

              <CinematicReveal
                variant={
                  work.slug.includes("wolverine") || work.slug.includes("x-men")
                    ? "claw-slash"
                    : work.saga === "multiverso"
                      ? "multiverse"
                      : "fade-up"
                }
              >
                <article
                  className={`rounded-2xl border p-5 transition ${
                    watched
                      ? "border-emerald-500/35 bg-emerald-950/15"
                      : "border-white/10 bg-[#0D1017] hover:border-white/25"
                  }`}
                >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
                      <span
                        className="rounded px-2 py-0.5 text-white"
                        style={{ backgroundColor: `${work.accentColor}40`, border: `1px solid ${work.accentColor}80` }}
                      >
                        Fase {work.phase}
                      </span>
                      <span className="rounded bg-white/10 px-2 py-0.5 text-slate-300">
                        {work.format === "serie" ? "Série Disney+" : "Filme"}
                      </span>
                      <span className="text-[#F5C451]">Ano na história: {work.timelineYear}</span>
                      <span className="text-slate-500">•</span>
                      <span className="text-slate-400">Lançamento: {work.displayDate}</span>
                    </div>

                    <h3 className="font-cinema text-3xl tracking-wide text-white">
                      <Link href={`/obras/${work.slug}`} className="hover:text-[#F5C451]">
                        {work.title}
                      </Link>
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWatched(work.slug)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                      watched
                        ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                        : "border-white/15 bg-white/5 text-slate-300 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    {watched ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
                    {watched ? "Assistido" : "Marcar assistido"}
                  </button>
                </div>

                <div className="mt-3">
                  {spoilerFree ? (
                    <p className="text-xs italic text-slate-400">
                      <Sparkles className="mr-1.5 inline h-3.5 w-3.5 text-[#F5C451]" />
                      Modo sem spoilers ativo — &ldquo;{work.posterTagline}&rdquo;. Direção/Criação:{" "}
                      {work.directorOrCreator} ({work.runtime}).
                    </p>
                  ) : (
                    <>
                      <p className="text-sm leading-relaxed text-slate-300">{work.summary60s}</p>
                      <p className="mt-2 text-xs text-sky-300/90">
                        <strong>Impacto na Saga:</strong> {work.universeImpact}
                      </p>
                    </>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {(work.infinityStonesOrArtifacts || []).slice(0, 3).map((art) => (
                      <span
                        key={art}
                        className="rounded-full border border-white/10 bg-black/40 px-2.5 py-0.5 text-[11px] text-slate-300"
                      >
                        {art}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/obras/${work.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F5C451] hover:text-white"
                  >
                    <Film className="h-3.5 w-3.5" />
                    Abrir Resumo Completo #{idx + 1} →
                  </Link>
                </div>
                </article>
              </CinematicReveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
