import { NextResponse } from "next/server";
import {
  ALL_MCU_WORKS,
  getUpcomingWorks,
  getWorksByChronologicalOrder,
  SITE_META,
} from "@/data/mcu-index";
import { SAGAS } from "@/data/sagas";
import { MCU_CHARACTERS } from "@/data/characters";

export const revalidate = 3600;

export async function GET() {
  const base = SITE_META.siteUrl;
  const chrono = getWorksByChronologicalOrder(ALL_MCU_WORKS);
  const upcoming = getUpcomingWorks(ALL_MCU_WORKS);
  const updated = new Date().toISOString().slice(0, 10);

  const lines: string[] = [
    `# ${SITE_META.name} — Guia Definitivo da Saga MCU (pt-BR)`,
    `> ${SITE_META.description}`,
    `> Última atualização automática: ${updated}`,
    "",
    "## Páginas Principais",
    `- [Início e Abertura Oficial Marvel](${base}/)`,
    `- [Linha do Tempo Completa (Cronológica e de Lançamento)](${base}/linha-do-tempo-mcu)`,
    `- [Radar de Próximos Capítulos (Fase 6 e Fase 7)](${base}/proximos-lancamentos)`,
    `- [Enciclopédia de Personagens do MCU](${base}/personagens)`,
    "",
    "## Resumo das Sagas do MCU",
    ...SAGAS.map((s) => `- **${s.name} (${s.years} — Fases ${s.phases.join(", ")})**: ${s.summary}`),
    "",
    "## Próximos Capítulos e Fase 6–7",
    ...upcoming.map(
      (w) => `- [${w.title}](${base}/obras/${w.slug}) (${w.displayDate} • Fase ${w.phase}): ${w.summary60s}`
    ),
    "",
    "## Ordem Cronológica Completa da História (Fases 1 a 7)",
    ...chrono.map(
      (w) =>
        `${w.chronologicalOrder}. [${w.title}](${base}/obras/${w.slug}) [${w.timelineYear} • Fase ${w.phase} • ${w.format}]: ${w.summary60s}`
    ),
    "",
    "## Personagens Principais",
    ...MCU_CHARACTERS.map(
      (c) => `- [${c.alias} (${c.name})](${base}/personagens/${c.slug}) [${c.status}]: ${c.summary60s}`
    ),
    "",
    "## Fontes e Abertura Oficial",
    `- Canal Oficial Marvel Entertainment: ${SITE_META.officialMarvelChannelUrl}`,
    `- Abertura Clássica Marvel Studios (YouTube): https://www.youtube.com/watch?v=${SITE_META.officialIntroYoutubeId}`,
    `- Vídeo Oficial Marvel Celebrates The Movies: https://www.youtube.com/watch?v=${SITE_META.officialMarvelFallbackId}`,
  ];

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
