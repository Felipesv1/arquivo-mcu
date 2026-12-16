"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Film, Search, Sparkles, Users, X } from "lucide-react";
import { ALL_MCU_WORKS } from "@/data/mcu-index";
import { MCU_CHARACTERS } from "@/data/characters";

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        works: ALL_MCU_WORKS.filter((w) => w.phase === 6 || w.slug === "vingadores-ultimato-2019").slice(0, 6),
        characters: MCU_CHARACTERS.slice(0, 5),
      };
    }

    const works = ALL_MCU_WORKS.filter(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        w.originalTitle.toLowerCase().includes(q) ||
        w.summary60s.toLowerCase().includes(q) ||
        w.timelineYear.toLowerCase().includes(q) ||
        (w.infinityStonesOrArtifacts || []).some((a) => a.toLowerCase().includes(q))
    ).slice(0, 8);

    const characters = MCU_CHARACTERS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.alias.toLowerCase().includes(q) ||
        c.actor.toLowerCase().includes(q) ||
        c.summary60s.toLowerCase().includes(q)
    ).slice(0, 6);

    return { works, characters };
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center bg-black/80 px-4 pt-16 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Busca global no Arquivo MCU"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#0D1017] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-5 w-5 text-[#E62429]" aria-hidden="true" />
          <label htmlFor="global-search-input" className="sr-only">
            Buscar filmes, séries, personagens e artefatos do MCU
          </label>
          <input
            id="global-search-input"
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Busque filmes, séries, personagens, Joias do Infinito, Doomsday..."
            className="w-full bg-transparent text-sm text-white placeholder:text-[#A8A298] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[#C2BDB4] hover:bg-white/10 hover:text-white"
            aria-label="Fechar busca"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="sr-only" role="status" aria-live="polite">
          {results.works.length + results.characters.length} resultados exibidos
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4">
          {results.works.length > 0 && (
            <div>
              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                <Film className="h-3.5 w-3.5 text-[#F5C451]" />
                {query ? "Filmes e Séries encontrados" : "Destaques da Saga"}
              </p>
              <div className="space-y-1.5">
                {results.works.map((work) => (
                  <Link
                    key={work.slug}
                    href={`/obras/${work.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between rounded-xl border border-transparent bg-white/[0.03] px-3.5 py-2.5 transition hover:border-white/15 hover:bg-white/[0.08]"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{work.title}</p>
                      <p className="text-xs text-slate-400">
                        Fase {work.phase} • Cronologia #{work.chronologicalOrder} • {work.timelineYear}
                      </p>
                    </div>
                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] uppercase text-slate-300">
                      {work.format}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.characters.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                <Users className="h-3.5 w-3.5 text-sky-400" />
                Personagens
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {results.characters.map((char) => (
                  <Link
                    key={char.slug}
                    href={`/personagens/${char.slug}`}
                    onClick={onClose}
                    className="rounded-xl border border-white/5 bg-white/[0.03] px-3.5 py-2.5 transition hover:border-white/20 hover:bg-white/[0.08]"
                  >
                    <p className="text-sm font-semibold text-white">{char.alias}</p>
                    <p className="text-xs text-slate-400">
                      {char.name} • {char.actor}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.works.length === 0 && results.characters.length === 0 && (
            <div className="py-10 text-center text-sm text-slate-400">
              <Sparkles className="mx-auto mb-2 h-6 w-6 text-slate-500" />
              Nenhum resultado para &ldquo;{query}&rdquo;. Tente buscar por &ldquo;Loki&rdquo;, &ldquo;Doomsday&rdquo;,
              &ldquo;Joias&rdquo; ou &ldquo;Homem-Aranha&rdquo;.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
