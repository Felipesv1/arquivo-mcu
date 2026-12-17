import { INFINITY_SAGA_WORKS } from "./works-infinity";
import { MULTIVERSE_SAGA_WORKS } from "./works-multiverse";
import { MCU_CHARACTERS } from "./characters";
import type { McuCharacter, McuWork } from "@/types/mcu";

export const ALL_MCU_WORKS: McuWork[] = [...INFINITY_SAGA_WORKS, ...MULTIVERSE_SAGA_WORKS];

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://arquivo-mcu.vercel.app";
}

export const SITE_META = {
  name: "ARQUIVO MCU",
  fullTitle: "Arquivo MCU — Toda a História, Linha do Tempo e Próximos Capítulos da Saga Marvel",
  description:
    "Portal cinematográfico sempre atualizado com toda a história do Universo Cinematográfico Marvel (MCU): linha do tempo cronológica e de lançamento, resumos em 60 segundos, personagens e radar dos próximos filmes e séries.",
  siteUrl: resolveSiteUrl(),
  officialIntroYoutubeId: "os2C0TdDphc",
  officialIntroHdYoutubeId: "-NX1urQtBcg",
  officialMarvelFallbackId: "QdpxoFcdORI",
  officialMarvelChannelUrl: "https://www.youtube.com/@marvel",
  officialMarvelChannelId: "UCvC4D8onUfXzvjTOM-dBfEA",
};

export function getWorksByReleaseOrder(works: McuWork[] = ALL_MCU_WORKS): McuWork[] {
  return [...works].sort((a, b) => a.releaseOrder - b.releaseOrder);
}

export function getWorksByChronologicalOrder(works: McuWork[] = ALL_MCU_WORKS): McuWork[] {
  return [...works].sort((a, b) => a.chronologicalOrder - b.chronologicalOrder);
}

export function getWorkBySlug(slug: string, works: McuWork[] = ALL_MCU_WORKS): McuWork | undefined {
  return works.find((w) => w.slug === slug);
}

export function getCharacterBySlug(slug: string): McuCharacter | undefined {
  return MCU_CHARACTERS.find((c) => c.slug === slug);
}

export function getUpcomingWorks(works: McuWork[] = ALL_MCU_WORKS): McuWork[] {
  return [...works]
    .filter((w) => w.status !== "lancado" || w.phase >= 6)
    .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));
}

export function getNextMajorPremiere(works: McuWork[] = ALL_MCU_WORKS): McuWork {
  const nowIso = new Date().toISOString().slice(0, 10);
  const future = [...works]
    .filter((w) => w.releaseDate >= nowIso)
    .sort((a, b) => a.releaseDate.localeCompare(b.releaseDate));

  return (
    future[0] ||
    works.find((w) => w.slug === "vingadores-guerras-secretas-2027") ||
    works[works.length - 1]
  );
}

export function getRelatedCharacters(work: McuWork): McuCharacter[] {
  const seen = new Set<string>();
  const result: McuCharacter[] = [];

  for (const slug of work.characterSlugs) {
    const found = getCharacterBySlug(slug);
    if (found && !seen.has(found.slug)) {
      seen.add(found.slug);
      result.push(found);
    }
  }

  for (const character of MCU_CHARACTERS) {
    if (!seen.has(character.slug) && character.appearanceSlugs.includes(work.slug)) {
      seen.add(character.slug);
      result.push(character);
    }
  }

  return result;
}

export function getCharacterWorks(character: McuCharacter, works: McuWork[] = ALL_MCU_WORKS): McuWork[] {
  return character.appearanceSlugs
    .map((slug) => getWorkBySlug(slug, works))
    .filter((w): w is McuWork => Boolean(w))
    .sort((a, b) => a.chronologicalOrder - b.chronologicalOrder);
}
