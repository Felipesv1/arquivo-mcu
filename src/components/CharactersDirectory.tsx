"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Users, X } from "lucide-react";
import type { McuCharacter } from "@/types/mcu";
import { CinematicReveal } from "./CinematicReveal";

interface CharactersDirectoryProps {
  characters: McuCharacter[];
}

const ALIGNMENTS = ["Todos", "Herói", "Anti-Herói", "Vilão", "Entidade Cósmica"] as const;

const TEAM_GROUPS = [
  { id: "todos", label: "Todos os núcleos" },
  { id: "vingadores", label: "Vingadores" },
  { id: "guardioes", label: "Guardiões" },
  { id: "quarteto", label: "Quarteto Fantástico" },
  { id: "xmen", label: "X-Men / Mutantes" },
  { id: "thunderbolts", label: "Novos Vingadores" },
  { id: "wakanda", label: "Wakanda & Talokan" },
  { id: "asgard", label: "Asgard" },
  { id: "urbano", label: "Urbano (NY)" },
] as const;

type TeamGroupId = (typeof TEAM_GROUPS)[number]["id"];

function matchesTeamGroup(char: McuCharacter, group: TeamGroupId): boolean {
  if (group === "todos") return true;
  const hay = `${char.affiliation.join(" ")} ${char.slug}`.toLowerCase();
  if (group === "vingadores") {
    return hay.includes("vingadores") && !hay.includes("novos vingadores");
  }
  if (group === "guardioes") {
    return hay.includes("guardiões") || hay.includes("luganenhum") || hay.includes("saqueadores");
  }
  if (group === "quarteto") {
    return hay.includes("quarteto") || hay.includes("fundação futuro") || hay.includes("galactus") || char.slug === "doutor-destino";
  }
  if (group === "xmen") {
    return (
      hay.includes("x-men") ||
      hay.includes("mutante") ||
      hay.includes("terra-10005") ||
      hay.includes("vazio") ||
      char.slug === "ms-marvel" ||
      char.slug === "namor"
    );
  }
  if (group === "thunderbolts") {
    return hay.includes("thunderbolts") || hay.includes("novos vingadores");
  }
  if (group === "wakanda") {
    return hay.includes("wakanda") || hay.includes("talokan");
  }
  if (group === "asgard") {
    return hay.includes("asgard") || hay.includes("valhalla") || char.slug === "gorr";
  }
  if (group === "urbano") {
    return (
      hay.includes("hell's kitchen") ||
      hay.includes("nova york") ||
      hay.includes("defensores") ||
      hay.includes("homem-aranha") ||
      char.slug === "homem-aranha" ||
      char.slug === "abutre" ||
      char.slug === "mysterio" ||
      char.slug === "duende-verde" ||
      char.slug === "doutor-octopus"
    );
  }
  return true;
}

const INITIAL_VISIBLE = 36;

export function CharactersDirectory({ characters }: CharactersDirectoryProps) {
  const [query, setQuery] = useState("");
  const [alignment, setAlignment] = useState<(typeof ALIGNMENTS)[number]>("Todos");
  const [teamGroup, setTeamGroup] = useState<TeamGroupId>("todos");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return characters.filter((char) => {
      if (alignment !== "Todos" && char.alignment !== alignment) return false;
      if (!matchesTeamGroup(char, teamGroup)) return false;
      if (!q) return true;
      return (
        char.alias.toLowerCase().includes(q) ||
        char.name.toLowerCase().includes(q) ||
        char.actor.toLowerCase().includes(q) ||
        char.summary60s.toLowerCase().includes(q) ||
        char.affiliation.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [characters, query, alignment, teamGroup]);

  const isFiltered = Boolean(query.trim()) || alignment !== "Todos" || teamGroup !== "todos";
  const displayed = isFiltered ? filtered : filtered.slice(0, visibleCount);
  const hasMore = !isFiltered && visibleCount < filtered.length;

  return (
    <div className="space-y-8">
      {/* Barra de busca e filtros acessíveis */}
      <div className="cine-panel !p-5 sm:!p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-md">
            <label htmlFor="filtro-personagens" className="sr-only">
              Buscar personagem por nome, identidade ou ator
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#A8A298]"
              aria-hidden="true"
            />
            <input
              id="filtro-personagens"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por nome (ex.: Thor, Loki, Tony Stark, Wolverine)..."
              className="w-full rounded-xl border border-white/15 bg-black/50 py-2.5 pl-10 pr-9 text-sm text-white placeholder:text-[#9A948A] focus:border-[#D9B26F] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#A8A298] hover:text-white"
                aria-label="Limpar busca de personagens"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrar personagens por alinhamento">
            {ALIGNMENTS.map((item) => {
              const active = alignment === item;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setAlignment(item)}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    active
                      ? "border-[#D9B26F] bg-[#D9B26F] text-[#070709] shadow-[0_0_20px_rgba(217,178,111,0.35)]"
                      : "border-white/15 bg-black/40 text-[#E0DBD2] hover:border-[#D9B26F]/55 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtros rápidos por equipe / núcleo */}
        <div
          className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4"
          role="group"
          aria-label="Filtrar personagens por equipe ou núcleo"
        >
          {TEAM_GROUPS.map((group) => {
            const active = teamGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTeamGroup(group.id)}
                className={`rounded-full border px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition ${
                  active
                    ? "border-[#E62429] bg-[#E62429] text-white shadow-[0_0_16px_rgba(230,36,41,0.35)]"
                    : "border-white/12 bg-black/35 text-[#D2CCC2] hover:border-white/30 hover:text-white"
                }`}
              >
                {group.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#B4AFA6]">
          <p className="flex items-center gap-2" role="status" aria-live="polite">
            <Users className="h-3.5 w-3.5 text-[#D9B26F]" aria-hidden="true" />
            Exibindo <strong className="text-[#F4F0E8]">{displayed.length}</strong> de{" "}
            <strong className="text-[#F4F0E8]">{filtered.length}</strong> personagens
            {filtered.length !== characters.length ? ` (total no arquivo: ${characters.length})` : ""}
          </p>
          {hasMore && (
            <button
              type="button"
              onClick={() => setVisibleCount(filtered.length)}
              className="font-semibold text-[#D9B26F] underline-offset-4 hover:underline"
            >
              Ver todos os {filtered.length} de uma vez
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="cine-panel text-center">
          <p className="text-base font-medium text-[#F4F0E8]">
            Nenhum personagem encontrado para os filtros selecionados{query ? ` ("${query}")` : ""}.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setAlignment("Todos");
              setTeamGroup("todos");
            }}
            className="mt-4 inline-flex items-center rounded-full bg-[#E62429] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-red-500"
          >
            Mostrar todos os personagens
          </button>
        </div>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {displayed.map((char, idx) => {
            const showRealName = char.name.toLowerCase() !== char.alias.toLowerCase();
            return (
              <CinematicReveal
                key={char.slug}
                variant={char.slug === "wolverine" || char.slug === "deadpool" ? "claw-slash" : "fade-up"}
                delayMs={(idx % 4) * 60}
              >
                <Link
                  href={`/personagens/${char.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#0E0E13]/85 backdrop-blur-md transition duration-500 hover:-translate-y-2 hover:border-[#D9B26F]/55 hover:shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-black">
                    <Image
                      src={char.posterUrl}
                      alt={`Retrato oficial de ${char.alias}${showRealName ? ` (${char.name})` : ""}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      quality={70}
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E13] via-[#0E0E13]/35 to-black/25" />

                    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5 text-[10px] font-semibold uppercase tracking-wider">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-white backdrop-blur-sm"
                        style={{ backgroundColor: `${char.accentColor}cc` }}
                      >
                        {char.alignment}
                      </span>
                      <span className="rounded-full border border-white/20 bg-black/70 px-2.5 py-0.5 text-[#F4F0E8] backdrop-blur-sm">
                        {char.status}
                      </span>
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                      <div>
                        <h2 className="font-cinema text-3xl leading-none text-white drop-shadow group-hover:text-[#D9B26F]">
                          {char.alias}
                        </h2>
                        {showRealName && (
                          <p className="mt-1 text-xs font-semibold text-[#F4F0E8] drop-shadow">{char.name}</p>
                        )}
                        <p className="mt-0.5 text-[11px] font-medium text-[#D2CCC2] drop-shadow">{char.actor}</p>
                      </div>
                      <Image
                        src={char.actorPhotoUrl}
                        alt=""
                        width={40}
                        height={40}
                        quality={70}
                        aria-hidden="true"
                        className="h-10 w-10 shrink-0 rounded-full object-cover object-top ring-2 ring-white/30"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <p className="line-clamp-3 text-xs leading-relaxed text-[#C2BDB4]">{char.summary60s}</p>
                    <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px]">
                      <span className="text-[#B4AFA6]">{char.appearanceSlugs.length} aparições</span>
                      <span className="font-bold uppercase tracking-wider text-[#D9B26F]">Abrir ficha →</span>
                    </div>
                  </div>
                </Link>
              </CinematicReveal>
            );
          })}
          </div>

          {hasMore && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => Math.min(prev + 36, filtered.length))}
                className="inline-flex items-center rounded-full bg-[#E62429] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(230,36,41,0.4)] transition hover:-translate-y-0.5 hover:bg-red-500"
              >
                Carregar mais personagens ({filtered.length - displayed.length} restantes)
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filtered.length)}
                className="inline-flex items-center rounded-full border border-white/20 bg-black/40 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#F4F0E8] transition hover:border-[#D9B26F] hover:text-[#D9B26F]"
              >
                Mostrar todos os {filtered.length}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
