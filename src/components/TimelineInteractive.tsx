"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Eye,
  EyeOff,
  Film,
  ListOrdered,
  MousePointerClick,
  Search,
  Sparkles,
  UserCheck,
  X,
} from "lucide-react";
import type { McuWork, SagaId, WorkFormat } from "@/types/mcu";
import { PHASE_LABELS } from "@/data/sagas";
import { SpeakButton } from "./SpeakButton";

export type TimelineWork = Omit<
  McuWork,
  "fullStory" | "postCredits" | "characterSlugs" | "watchBeforeSlugs" | "watchAfterSlugs"
>;

interface TimelineInteractiveProps {
  works: TimelineWork[];
}

export function TimelineInteractive({ works }: TimelineInteractiveProps) {
  const [orderMode, setOrderMode] = useState<"cronologica" | "lancamento">("cronologica");
  const [sagaFilter, setSagaFilter] = useState<"todas" | SagaId>("todas");
  const [phaseFilter, setPhaseFilter] = useState<number | "todas">("todas");
  const [formatFilter, setFormatFilter] = useState<"todos" | WorkFormat>("todos");
  const [spoilerFree, setSpoilerFree] = useState(false);
  const [query, setQuery] = useState("");
  const [watchedSlugs, setWatchedSlugs] = useState<string[]>([]);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const railRef = useRef<HTMLDivElement | null>(null);
  const detailRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Lê progresso salvo + eventual parâmetro ?q= da URL
  useEffect(() => {
    try {
      const saved = localStorage.getItem("mcu_watched_slugs");
      if (saved) setWatchedSlugs(JSON.parse(saved));
    } catch {
      // ignore storage error
    }

    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get("q");
      if (q) setQuery(q);
    } catch {
      // ignore
    }
  }, []);

  // Fecha o painel de informações ao pressionar Escape
  useEffect(() => {
    if (!selectedSlug) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedSlug(null);
        setAnnouncement("Painel de informações fechado.");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedSlug]);

  const toggleWatched = (slug: string, title: string) => {
    setWatchedSlugs((prev) => {
      const exists = prev.includes(slug);
      const next = exists ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        localStorage.setItem("mcu_watched_slugs", JSON.stringify(next));
      } catch {
        // ignore
      }
      setAnnouncement(exists ? `${title} desmarcado como assistido.` : `${title} marcado como assistido.`);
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

  const selectedIndex = useMemo(
    () => (selectedSlug ? filtered.findIndex((w) => w.slug === selectedSlug) : -1),
    [filtered, selectedSlug]
  );

  const selectedWork = selectedIndex >= 0 ? filtered[selectedIndex] : null;
  const prevWork = selectedIndex > 0 ? filtered[selectedIndex - 1] : null;
  const nextWork = selectedIndex >= 0 && selectedIndex < filtered.length - 1 ? filtered[selectedIndex + 1] : null;

  const progressPct = Math.round((watchedSlugs.length / Math.max(1, works.length)) * 100);

  const centerNodeInRail = (slug: string) => {
    const btn = itemRefs.current[slug];
    if (btn && railRef.current) {
      btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  };

  const handleSelectWork = (work: TimelineWork, toggleIfSame = true) => {
    if (toggleIfSame && selectedSlug === work.slug) {
      setSelectedSlug(null);
      setAnnouncement(`Informações de ${work.title} ocultadas.`);
      return;
    }
    setSelectedSlug(work.slug);
    setAnnouncement(
      `Exibindo informações de ${work.title}, Fase ${work.phase}, ano na história ${work.timelineYear}.`
    );
    centerNodeInRail(work.slug);
  };

  const scrollRail = (direction: "left" | "right") => {
    if (!railRef.current) return;
    const distance = Math.max(320, Math.round(railRef.current.clientWidth * 0.72));
    railRef.current.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const jumpToPhase = (phase: number) => {
    const firstInPhase = filtered.find((w) => w.phase === phase);
    if (!firstInPhase) return;
    centerNodeInRail(firstInPhase.slug);
    setAnnouncement(`Linha do tempo posicionada na Fase ${phase}: ${firstInPhase.title}.`);
  };

  const availablePhases = useMemo(() => {
    const set = new Set<number>();
    filtered.forEach((w) => set.add(w.phase));
    return Array.from(set).sort((a, b) => a - b);
  }, [filtered]);

  const handleRailKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const target = filtered[idx + 1];
      if (target) {
        itemRefs.current[target.slug]?.focus();
        centerNodeInRail(target.slug);
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const target = filtered[idx - 1];
      if (target) {
        itemRefs.current[target.slug]?.focus();
        centerNodeInRail(target.slug);
      }
    } else if (e.key === "Home") {
      e.preventDefault();
      const first = filtered[0];
      if (first) {
        itemRefs.current[first.slug]?.focus();
        centerNodeInRail(first.slug);
      }
    } else if (e.key === "End") {
      e.preventDefault();
      const last = filtered[filtered.length - 1];
      if (last) {
        itemRefs.current[last.slug]?.focus();
        centerNodeInRail(last.slug);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Região silenciosa de anúncios para leitores de tela */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Painel de Controles + Progresso de Maratona */}
      <div className="cine-panel !p-5 sm:!p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          {/* Alternador Cronológica vs Lançamento */}
          <div
            className="inline-flex flex-wrap rounded-full border border-white/15 bg-black/55 p-1"
            role="group"
            aria-label="Modo de ordenação da linha do tempo"
          >
            <button
              type="button"
              aria-pressed={orderMode === "cronologica"}
              onClick={() => {
                setOrderMode("cronologica");
                setAnnouncement("Linha do tempo ordenada em ordem cronológica da história.");
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                orderMode === "cronologica"
                  ? "bg-[#E62429] text-white shadow-[0_0_20px_rgba(230,36,41,0.5)]"
                  : "text-[#D2CCC2] hover:text-white"
              }`}
            >
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Ordem Cronológica
            </button>
            <button
              type="button"
              aria-pressed={orderMode === "lancamento"}
              onClick={() => {
                setOrderMode("lancamento");
                setAnnouncement("Linha do tempo ordenada por data de lançamento.");
              }}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                orderMode === "lancamento"
                  ? "bg-[#E62429] text-white shadow-[0_0_20px_rgba(230,36,41,0.5)]"
                  : "text-[#D2CCC2] hover:text-white"
              }`}
            >
              <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
              Ordem de Lançamento
            </button>
          </div>

          {/* Modo Sem Spoilers */}
          <button
            type="button"
            aria-pressed={spoilerFree}
            onClick={() => {
              setSpoilerFree((v) => {
                const next = !v;
                setAnnouncement(next ? "Modo sem spoilers ativado." : "Resumos completos reativados.");
                return next;
              });
            }}
            className={`inline-flex items-center gap-2 self-start rounded-full border px-4 py-2 text-xs font-semibold transition lg:self-auto ${
              spoilerFree
                ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-100"
                : "border-white/15 bg-white/5 text-[#E0DBD2] hover:bg-white/10"
            }`}
          >
            {spoilerFree ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
            {spoilerFree ? "Modo Sem Spoilers ATIVO" : "Exibindo Resumos Completos"}
          </button>
        </div>

        {/* Filtros e Busca */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <label htmlFor="timeline-search" className="sr-only">
              Filtrar linha do tempo por título, ano ou evento
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A298]"
              aria-hidden="true"
            />
            <input
              id="timeline-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filtrar título, ano ou evento..."
              className="w-full rounded-xl border border-white/15 bg-black/50 py-2.5 pl-10 pr-3 text-xs text-white placeholder:text-[#9A948A] focus:border-[#E62429] focus:outline-none"
            />
          </div>

          <select
            aria-label="Filtrar por Saga"
            value={sagaFilter}
            onChange={(e) => setSagaFilter(e.target.value as "todas" | SagaId)}
            className="rounded-xl border border-white/15 bg-black/55 px-3 py-2.5 text-xs text-[#F4F0E8] focus:border-[#E62429] focus:outline-none"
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
            className="rounded-xl border border-white/15 bg-black/55 px-3 py-2.5 text-xs text-[#F4F0E8] focus:border-[#E62429] focus:outline-none"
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
            className="rounded-xl border border-white/15 bg-black/55 px-3 py-2.5 text-xs text-[#F4F0E8] focus:border-[#E62429] focus:outline-none"
          >
            <option value="todos">Filmes e Séries</option>
            <option value="filme">Apenas Filmes</option>
            <option value="serie">Apenas Séries Disney+</option>
          </select>
        </div>

        {/* Barra de Progresso de Maratona */}
        <div className="mt-4 rounded-2xl border border-white/10 bg-black/45 p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-[#F4F0E8]">
              Seu Progresso na Maratona:{" "}
              <strong className="text-[#F5C451]">
                {watchedSlugs.length} de {works.length} obras ({progressPct}%)
              </strong>
            </span>
            <span className="text-[#B4AFA6]">
              {filtered.length} {filtered.length === 1 ? "título na linha" : "títulos na linha"}
            </span>
          </div>
          <div
            className="mt-2 h-2 overflow-hidden rounded-full bg-white/10"
            role="progressbar"
            aria-label="Progresso de obras assistidas na maratona MCU"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#E62429] via-[#F5C451] to-sky-400 transition-all duration-500"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* ====================================================================
          LINHA DO TEMPO HORIZONTAL — APENAS OS TÍTULOS (CLIQUE PARA ABRIR)
         ==================================================================== */}
      <div className="cine-panel !p-5 sm:!p-7">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D9B26F]">
              Linha do Tempo Horizontal · {orderMode === "cronologica" ? "Ordem da História" : "Ordem de Lançamento"}
            </p>
            <p className="mt-1 text-xs text-[#C2BDB4]">
              Deslize na horizontal ou use as setas. Clique em qualquer título para abrir as informações completas.
            </p>
          </div>

          {/* Atalhos rápidos por Fase + setas de rolagem horizontal */}
          <div className="flex flex-wrap items-center gap-2">
            {availablePhases.length > 1 && (
              <div className="hidden items-center gap-1 lg:flex" role="group" aria-label="Pular para fase">
                {availablePhases.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => jumpToPhase(p)}
                    className="rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#D2CCC2] transition hover:border-[#D9B26F] hover:text-[#D9B26F]"
                  >
                    F{p}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollRail("left")}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-[#F4F0E8] transition hover:border-[#D9B26F] hover:text-[#D9B26F]"
                aria-label="Rolar linha do tempo para a esquerda"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollRail("right")}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-[#F4F0E8] transition hover:border-[#D9B26F] hover:text-[#D9B26F]"
                aria-label="Rolar linha do tempo para a direita"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-[#E0DBD2]">Nenhuma obra corresponde aos filtros aplicados.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSagaFilter("todas");
                setPhaseFilter("todas");
                setFormatFilter("todos");
              }}
              className="mt-4 rounded-full bg-[#E62429] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-red-500"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="relative mt-4">
            {/* Gradientes laterais suaves indicando continuidade horizontal */}
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#0e0e13] to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#0e0e13] to-transparent"
              aria-hidden="true"
            />

            {/* Trilho horizontal rolável */}
            <div
              ref={railRef}
              className="timeline-horizontal-scroll relative overflow-x-auto pb-5 pt-4"
              role="region"
              aria-label="Linha do tempo horizontal do MCU — selecione um título para abrir as informações"
              tabIndex={0}
            >
              <ol className="relative inline-flex min-w-full items-start gap-4 px-4 sm:gap-5 sm:px-6">
                {/* Eixo luminoso contínuo da Linha do Tempo Sagrada */}
                <div
                  className="pointer-events-none absolute left-6 right-6 top-[19px] h-[2px] bg-gradient-to-r from-[#E62429] via-[#D9B26F] to-[#38BDF8] opacity-75"
                  aria-hidden="true"
                />

                {filtered.map((work, idx) => {
                  const isSelected = selectedSlug === work.slug;
                  const watched = watchedSlugs.includes(work.slug);

                  return (
                    <li key={work.slug} className="relative z-10 flex w-[188px] shrink-0 flex-col items-center sm:w-[205px]">
                      <button
                        ref={(el) => {
                          itemRefs.current[work.slug] = el;
                        }}
                        type="button"
                        onClick={() => handleSelectWork(work, true)}
                        onKeyDown={(e) => handleRailKeyDown(e, idx)}
                        aria-expanded={isSelected}
                        aria-controls="timeline-work-details"
                        className="group flex w-full flex-col items-center text-center focus:outline-none"
                      >
                        {/* Ponto luminoso na linha horizontal */}
                        <span
                          className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 bg-[#070709] transition-all duration-300 ${
                            isSelected
                              ? "scale-115 shadow-[0_0_24px_rgba(245,196,81,0.75)]"
                              : "group-hover:scale-110"
                          }`}
                          style={{
                            borderColor: isSelected ? "#F5C451" : watched ? "#34D399" : work.accentColor,
                            backgroundColor: isSelected ? work.accentColor : "#070709",
                          }}
                          aria-hidden="true"
                        >
                          {watched ? (
                            <Check className={`h-4 w-4 ${isSelected ? "text-white" : "text-emerald-400"}`} />
                          ) : (
                            <span
                              className={`h-2.5 w-2.5 rounded-full transition ${
                                isSelected ? "bg-white" : "bg-[#F4F0E8]/75 group-hover:bg-[#F5C451]"
                              }`}
                            />
                          )}
                        </span>

                        {/* Haste vertical conectando o ponto ao título */}
                        <span
                          className={`h-4 w-px transition-colors ${
                            isSelected ? "bg-[#F5C451]" : "bg-white/20 group-hover:bg-[#D9B26F]"
                          }`}
                          aria-hidden="true"
                        />

                        {/* Cartão limpo contendo APENAS o título */}
                        <span
                          className={`flex min-h-[74px] w-full items-center justify-center rounded-2xl border px-3.5 py-3 transition-all duration-300 ${
                            isSelected
                              ? "border-[#F5C451] bg-[#F5C451]/15 text-white shadow-[0_12px_36px_rgba(245,196,81,0.22)]"
                              : watched
                                ? "border-emerald-400/35 bg-emerald-950/25 text-[#F4F0E8] hover:border-emerald-300/70"
                                : "border-white/12 bg-black/60 text-[#F4F0E8] group-hover:-translate-y-0.5 group-hover:border-[#D9B26F]/65 group-hover:bg-black/80"
                          }`}
                        >
                          <span className="font-cinema text-xl leading-[1.08] tracking-wide sm:text-[22px]">
                            {work.title}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        )}
      </div>

      {/* ====================================================================
          PAINEL DE INFORMAÇÕES — APARECE QUANDO O USUÁRIO CLICA EM UM TÍTULO
         ==================================================================== */}
      {selectedWork ? (
        <section
          id="timeline-work-details"
          ref={detailRef}
          aria-label={`Informações completas de ${selectedWork.title}`}
          className="cine-panel overflow-hidden !border-[#D9B26F]/45"
        >
          {/* Cabeçalho da obra selecionada */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
                <span
                  className="rounded px-2.5 py-0.5 text-white"
                  style={{
                    backgroundColor: `${selectedWork.accentColor}45`,
                    border: `1px solid ${selectedWork.accentColor}90`,
                  }}
                >
                  Fase {selectedWork.phase}
                </span>
                <span className="rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[#E0DBD2]">
                  {selectedWork.format === "serie" ? "Série Disney+" : "Filme MCU"}
                </span>
                <span className="rounded-full border border-[#D9B26F]/40 bg-[#D9B26F]/15 px-2.5 py-0.5 text-[#F5C451]">
                  Cronologia #{String(selectedWork.chronologicalOrder).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-2.5 py-0.5 text-sky-200">
                  Lançamento #{String(selectedWork.releaseOrder).padStart(2, "0")}
                </span>
              </div>

              <h2 className="font-cinema text-4xl leading-[0.96] text-[#F4F0E8] sm:text-6xl">
                {selectedWork.title}
              </h2>
              <p className="font-editorial text-sm italic text-[#D2CCC2] sm:text-base">
                {selectedWork.originalTitle} — &ldquo;{selectedWork.posterTagline}&rdquo;
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <SpeakButton
                compact
                label="Ouvir informações"
                text={`${selectedWork.title}. Fase ${selectedWork.phase}. Ano na história: ${selectedWork.timelineYear}. Estreia: ${selectedWork.displayDate}. ${
                  spoilerFree
                    ? `Modo sem spoilers ativo. Direção de ${selectedWork.directorOrCreator}. Duração: ${selectedWork.runtime}.`
                    : `${selectedWork.summary60s} Impacto na saga: ${selectedWork.universeImpact}`
                }`}
              />

              <button
                type="button"
                aria-pressed={watchedSlugs.includes(selectedWork.slug)}
                onClick={() => toggleWatched(selectedWork.slug, selectedWork.title)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  watchedSlugs.includes(selectedWork.slug)
                    ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-100"
                    : "border-white/20 bg-white/5 text-[#F4F0E8] hover:border-white/40"
                }`}
              >
                {watchedSlugs.includes(selectedWork.slug) ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                ) : (
                  <Circle className="h-4 w-4" aria-hidden="true" />
                )}
                {watchedSlugs.includes(selectedWork.slug) ? "Assistido" : "Marcar assistido"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedSlug(null);
                  setAnnouncement("Painel de informações fechado.");
                }}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50 text-[#D2CCC2] transition hover:border-white/45 hover:text-white"
                aria-label="Fechar informações da obra"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Corpo com informações detalhadas + pôster */}
          <div className="mt-6 grid gap-6 md:grid-cols-[1fr_210px]">
            <div className="space-y-5">
              {/* Metadados essenciais */}
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#C2BDB4]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#F5C451]" aria-hidden="true" />
                  <strong className="text-[#F4F0E8]">Ano na história:</strong> {selectedWork.timelineYear}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
                  <strong className="text-[#F4F0E8]">Estreia:</strong> {selectedWork.displayDate}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Film className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <strong className="text-[#F4F0E8]">Duração:</strong> {selectedWork.runtime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <strong className="text-[#F4F0E8]">Direção:</strong> {selectedWork.directorOrCreator}
                </span>
              </div>

              {/* Resumo / Impacto */}
              {spoilerFree ? (
                <div className="rounded-2xl border border-emerald-400/35 bg-emerald-950/25 p-4 text-sm text-emerald-100">
                  <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Modo Sem Spoilers Ativo
                  </p>
                  <p className="mt-2 leading-relaxed">
                    &ldquo;{selectedWork.posterTagline}&rdquo; — Direção/Criação de{" "}
                    <strong>{selectedWork.directorOrCreator}</strong> ({selectedWork.runtime}). Desative o modo sem
                    spoilers acima para ler o resumo da trama e seu impacto na saga.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm leading-relaxed text-[#F4F0E8] sm:text-base">{selectedWork.summary60s}</p>
                  <div className="rounded-2xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#38BDF8]">
                      Impacto na Saga
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F4F0E8]">{selectedWork.universeImpact}</p>
                  </div>
                </div>
              )}

              {/* Artefatos / Joias */}
              {selectedWork.infinityStonesOrArtifacts && selectedWork.infinityStonesOrArtifacts.length > 0 && (
                <div>
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D9B26F]">
                    Artefatos & Conceitos-Chave
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedWork.infinityStonesOrArtifacts.map((art) => (
                      <span
                        key={art}
                        className="rounded-full border border-[#D9B26F]/35 bg-black/50 px-3 py-1 text-xs text-[#F4F0E8]"
                      >
                        {art}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Pôster oficial (se disponível) */}
            {(selectedWork.livePosterUrl || selectedWork.liveBackdropUrl) && (
              <div className="mx-auto w-44 overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl md:w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedWork.livePosterUrl || selectedWork.liveBackdropUrl}
                  alt={`Pôster oficial de ${selectedWork.title}`}
                  className="aspect-[2/3] w-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Rodapé de navegação: obra anterior / dossiê completo / próxima obra */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={!prevWork}
                onClick={() => prevWork && handleSelectWork(prevWork, false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs font-semibold text-[#F4F0E8] transition hover:border-[#D9B26F] hover:text-[#D9B26F] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                {prevWork ? prevWork.title : "Início da linha"}
              </button>

              <button
                type="button"
                disabled={!nextWork}
                onClick={() => nextWork && handleSelectWork(nextWork, false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs font-semibold text-[#F4F0E8] transition hover:border-[#D9B26F] hover:text-[#D9B26F] disabled:cursor-not-allowed disabled:opacity-40"
              >
                {nextWork ? nextWork.title : "Fim da linha"}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <Link
              href={`/obras/${selectedWork.slug}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#E62429] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(230,36,41,0.45)] transition hover:-translate-y-0.5 hover:bg-red-500"
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              Abrir Dossiê Completo →
            </Link>
          </div>
        </section>
      ) : (
        <div
          id="timeline-work-details"
          className="flex flex-col items-center justify-center gap-2 rounded-[22px] border border-dashed border-white/18 bg-[#0E0E13]/70 px-6 py-9 text-center backdrop-blur-md"
        >
          <MousePointerClick className="h-6 w-6 text-[#D9B26F]" aria-hidden="true" />
          <p className="font-editorial text-xl text-[#F4F0E8] sm:text-2xl">
            Clique em qualquer título na linha do tempo acima
          </p>
          <p className="max-w-lg text-xs leading-relaxed text-[#C2BDB4] sm:text-sm">
            As informações completas — ano na história, resumo, impacto na saga, artefatos e acesso ao dossiê —
            aparecerão aqui assim que você selecionar uma obra.
          </p>
        </div>
      )}
    </div>
  );
}
