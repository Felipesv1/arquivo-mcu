import { NextResponse } from "next/server";
import { getLiveMcuCatalog, getOfficialMarvelVideos } from "@/lib/mcu-live";
import { getNextMajorPremiere } from "@/data/mcu-index";

export const revalidate = 3600;

export async function GET() {
  const [catalog, youtube] = await Promise.all([getLiveMcuCatalog(), getOfficialMarvelVideos(6)]);
  const nextPremiere = getNextMajorPremiere(catalog.works);

  return NextResponse.json({
    status: "online",
    lastUpdated: catalog.lastUpdated,
    apis: {
      whenIsNextMcu: {
        connected: catalog.nextMcuApiActive,
        endpoint: "https://whenisthenextmcufilm.com/api",
        requiresKey: false,
      },
      tvMazeSeries: {
        connected: catalog.tvMazeActive,
        endpoint: "https://api.tvmaze.com",
        requiresKey: false,
      },
      youtubeOfficialMarvelRss: {
        connected: youtube.isLive,
        channel: "Marvel Entertainment (@marvel)",
        requiresKey: false,
      },
      tmdbApi: {
        connected: catalog.tmdbActive,
        endpoint: "https://api.themoviedb.org/3",
        requiresKey: true,
        hint: "Adicione TMDB_API_KEY no arquivo .env.local para pôsteres e backdrops HD de todos os 43 títulos.",
      },
    },
    nextPremiere: {
      slug: nextPremiere.slug,
      title: nextPremiere.title,
      releaseDate: nextPremiere.releaseDate,
      posterUrl: nextPremiere.livePosterUrl || null,
      rawApi: catalog.nextMcuRaw,
    },
    totalWorks: catalog.works.length,
    latestOfficialVideos: youtube.videos,
  });
}
