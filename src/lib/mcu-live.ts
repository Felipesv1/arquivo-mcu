import { ALL_MCU_WORKS, SITE_META } from "@/data/mcu-index";
import type { MarvelYouTubeVideo, McuWork } from "@/types/mcu";

const TMDB_BASE = "https://api.themoviedb.org/3";
const TMDB_IMG = "https://image.tmdb.org/t/p";
const NEXT_MCU_API = "https://whenisthenextmcufilm.com/api";
const TVMAZE_BASE = "https://api.tvmaze.com/singlesearch/shows?q=";

export interface NextMcuApiPayload {
  id?: number;
  title: string;
  release_date: string;
  days_until: number;
  overview?: string;
  poster_url?: string;
  type?: string;
  following_production?: {
    id?: number;
    title: string;
    release_date: string;
    days_until: number;
    overview?: string;
    poster_url?: string;
    type?: string;
  };
}

const FALLBACK_OFFICIAL_VIDEOS: MarvelYouTubeVideo[] = [
  {
    id: "QdpxoFcdORI",
    title: "Marvel Studios Celebrates The Movies (Oficial @marvel)",
    publishedAt: "2021-05-03",
    thumbnail: "https://i.ytimg.com/vi/QdpxoFcdORI/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=QdpxoFcdORI",
    channelName: "Marvel Entertainment",
  },
  {
    id: "f17J3AXVK5w",
    title: "AVENGERS: DOOMSDAY — Relógio Oficial",
    publishedAt: "2026-12-01",
    thumbnail: "https://i.ytimg.com/vi/f17J3AXVK5w/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=f17J3AXVK5w",
    channelName: "Marvel Entertainment",
  },
  {
    id: "pAsmrKyMqaA",
    title: "The Fantastic Four: First Steps | Official Trailer",
    publishedAt: "2025-04-17",
    thumbnail: "https://i.ytimg.com/vi/pAsmrKyMqaA/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=pAsmrKyMqaA",
    channelName: "Marvel Entertainment",
  },
  {
    id: "v-94Snw-H4o",
    title: "Marvel Studios' Thunderbolts* | Official Trailer",
    publishedAt: "2025-02-09",
    thumbnail: "https://i.ytimg.com/vi/v-94Snw-H4o/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=v-94Snw-H4o",
    channelName: "Marvel Entertainment",
  },
];

function decodeXmlEntities(value: string): string {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

async function fetchJsonWithTimeout<T>(
  url: string,
  timeoutMs = 4500,
  extraHeaders?: Record<string, string>
): Promise<T | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const res = await fetch(url, {
      signal: controller.signal,
      next: { revalidate: 3600 },
      headers: { "User-Agent": "ArquivoMCU-Bot/1.0", ...(extraHeaders || {}) },
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/**
 * API 1 (100% Gratuita e Sem Chave): WhenIsNextMCU API
 * Retorna em tempo real o próximo filme/série oficial do MCU, data de estreia exata,
 * pôster oficial HD da TMDB e a produção seguinte na fila.
 */
let nextMcuCache: { expires: number; promise: Promise<{ data: NextMcuApiPayload | null; isLive: boolean }> } | null = null;

export async function getNextMcuFromLiveApi(): Promise<{
  data: NextMcuApiPayload | null;
  isLive: boolean;
}> {
  const now = Date.now();
  if (nextMcuCache && nextMcuCache.expires > now) {
    return nextMcuCache.promise;
  }
  const promise = (async () => {
    const data = await fetchJsonWithTimeout<NextMcuApiPayload>(NEXT_MCU_API, 5000);
    if (data && data.title && data.release_date) {
      return { data, isLive: true };
    }
    return { data: null, isLive: false };
  })();
  nextMcuCache = { expires: now + 300_000, promise };
  return promise;
}

/**
 * API 2 (100% Gratuita e Sem Chave): TVMaze API
 * Enriquece automaticamente séries oficiais do MCU com pôsteres HD reais e notas.
 */
const TVMAZE_QUERIES: Record<string, string> = {
  "wandavision-2021": "WandaVision",
  "falcao-e-o-soldado-invernal-2021": "The Falcon and the Winter Soldier",
  "loki-serie": "Loki",
  "demolidor-renascido-serie": "Daredevil: Born Again",
  "magnum-wonder-man-2026": "Wonder Man",
};

let tvMazeCache: { expires: number; promise: Promise<Record<string, { poster?: string; rating?: number }>> } | null = null;

async function fetchTvMazeMap(): Promise<
  Record<string, { poster?: string; rating?: number }>
> {
  const now = Date.now();
  if (tvMazeCache && tvMazeCache.expires > now) {
    return tvMazeCache.promise;
  }
  const promise = (async () => {
    const entries = Object.entries(TVMAZE_QUERIES);
    const results = await Promise.all(
      entries.map(async ([slug, query]) => {
        const data = await fetchJsonWithTimeout<{
          image?: { original?: string; medium?: string };
          rating?: { average?: number | null };
        }>(`${TVMAZE_BASE}${encodeURIComponent(query)}`, 4000);

        if (!data) return [slug, null] as const;
        return [
          slug,
          {
            poster: data.image?.original || data.image?.medium,
            rating: typeof data.rating?.average === "number" ? Number(data.rating.average.toFixed(1)) : undefined,
          },
        ] as const;
      })
    );

    const map: Record<string, { poster?: string; rating?: number }> = {};
    for (const [slug, val] of results) {
      if (val) map[slug] = val;
    }
    return map;
  })();
  tvMazeCache = { expires: now + 300_000, promise };
  return promise;
}

/**
 * API 3 (100% Gratuita e Sem Chave): YouTube Atom/RSS Oficial @marvel
 * Busca os vídeos e trailers mais recentes direto do canal Marvel Entertainment.
 */
export async function getOfficialMarvelVideos(limit = 6): Promise<{
  videos: MarvelYouTubeVideo[];
  syncedAt: string;
  isLive: boolean;
}> {
  const rssUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${SITE_META.officialMarvelChannelId}`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(rssUrl, {
      signal: controller.signal,
      next: { revalidate: 3600 },
      headers: { "User-Agent": "ArquivoMCU-Bot/1.0" },
    });
    clearTimeout(timer);

    if (!res.ok) throw new Error(`RSS status ${res.status}`);
    const xml = await res.text();
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];
    const parsed: MarvelYouTubeVideo[] = [];

    for (const entry of entries.slice(0, limit)) {
      const id = entry.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
      const title = entry.match(/<title>([^<]+)<\/title>/)?.[1];
      const published = entry.match(/<published>([^<]+)<\/published>/)?.[1];

      if (id && title) {
        parsed.push({
          id,
          title: decodeXmlEntities(title),
          publishedAt: (published || "").slice(0, 10),
          thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
          url: `https://www.youtube.com/watch?v=${id}`,
          channelName: "Marvel Entertainment",
        });
      }
    }

    if (parsed.length > 0) {
      return {
        videos: parsed,
        syncedAt: new Date().toISOString(),
        isLive: true,
      };
    }
  } catch {
    // Fallback elegante caso offline ou timeout
  }

  return {
    videos: FALLBACK_OFFICIAL_VIDEOS.slice(0, limit),
    syncedAt: new Date().toISOString(),
    isLive: false,
  };
}

/**
 * API 4 (Opcional — Gratuita com chave TMDB_API_KEY): TMDB API em pt-BR
 * Quando a chave estiver no .env.local, puxa pôsteres/backdrops HD, notas e sinopses de todos os 43 títulos.
 */
export async function enrichWorkWithTmdb(work: McuWork): Promise<McuWork> {
  const apiKey = process.env.TMDB_API_KEY?.trim();
  if (apiKey && work.tmdbId && work.tmdbType) {
    const isBearerToken = apiKey.startsWith("eyJ") || apiKey.length > 60;
    const endpoint = isBearerToken
      ? `${TMDB_BASE}/${work.tmdbType}/${work.tmdbId}?language=pt-BR`
      : `${TMDB_BASE}/${work.tmdbType}/${work.tmdbId}?api_key=${encodeURIComponent(apiKey)}&language=pt-BR`;

    const data = await fetchJsonWithTimeout<{
      poster_path?: string;
      backdrop_path?: string;
      overview?: string;
      vote_average?: number;
      release_date?: string;
      first_air_date?: string;
    }>(endpoint, 4500, isBearerToken ? { Authorization: `Bearer ${apiKey}` } : undefined);

    if (data) {
      return {
        ...work,
        livePosterUrl: data.poster_path ? `${TMDB_IMG}/w500${data.poster_path}` : work.livePosterUrl,
        liveBackdropUrl: data.backdrop_path ? `${TMDB_IMG}/w1280${data.backdrop_path}` : work.liveBackdropUrl,
        liveOverview: data.overview || work.liveOverview,
        liveVoteAverage: typeof data.vote_average === "number" ? Number(data.vote_average.toFixed(1)) : work.liveVoteAverage,
        releaseDate: data.release_date || data.first_air_date || work.releaseDate,
      };
    }
  }

  // Sem chave TMDB: ainda enriquece via WhenIsNextMCU ou TVMaze automaticamente!
  const [nextApi, tvMazeMap] = await Promise.all([
    work.phase >= 6 ? getNextMcuFromLiveApi() : Promise.resolve({ data: null, isLive: false }),
    TVMAZE_QUERIES[work.slug] ? fetchTvMazeMap() : Promise.resolve({} as Record<string, { poster?: string; rating?: number }>),
  ]);

  let updated = { ...work };
  const tv = tvMazeMap[work.slug];
  if (tv) {
    updated = {
      ...updated,
      livePosterUrl: tv.poster || updated.livePosterUrl,
      liveVoteAverage: tv.rating ?? updated.liveVoteAverage,
    };
  }

  const nextItems = [nextApi.data, nextApi.data?.following_production].filter(Boolean);
  for (const item of nextItems) {
    if (item && work.tmdbId && item.id === work.tmdbId) {
      updated = {
        ...updated,
        livePosterUrl: item.poster_url || updated.livePosterUrl,
        releaseDate: item.release_date || updated.releaseDate,
      };
    }
  }

  return updated;
}

/**
 * Sincronização unificada de todo o catálogo com todas as APIs ativas.
 */
export async function getLiveMcuCatalog(): Promise<{
  works: McuWork[];
  tmdbActive: boolean;
  nextMcuApiActive: boolean;
  tvMazeActive: boolean;
  nextMcuRaw: NextMcuApiPayload | null;
  lastUpdated: string;
}> {
  const apiKey = process.env.TMDB_API_KEY;

  const [nextApi, tvMazeMap] = await Promise.all([getNextMcuFromLiveApi(), fetchTvMazeMap()]);

  let works = ALL_MCU_WORKS.map((work) => {
    let next = { ...work };

    // Aplica enriquecimento TVMaze nas séries (sem precisar de chave)
    const tv = tvMazeMap[work.slug];
    if (tv) {
      next = {
        ...next,
        livePosterUrl: tv.poster || next.livePosterUrl,
        liveVoteAverage: tv.rating ?? next.liveVoteAverage,
      };
    }

    // Aplica enriquecimento ao vivo da WhenIsNextMCU API (datas exatas + pôsteres HD oficiais TMDB)
    const liveNextItems = [nextApi.data, nextApi.data?.following_production].filter(Boolean);
    for (const item of liveNextItems) {
      if (item && work.tmdbId && item.id === work.tmdbId) {
        next = {
          ...next,
          livePosterUrl: item.poster_url || next.livePosterUrl,
          releaseDate: item.release_date || next.releaseDate,
        };
      }
    }

    return next;
  });

  if (apiKey) {
    works = await Promise.all(works.map((w) => enrichWorkWithTmdb(w)));
  }

  return {
    works,
    tmdbActive: Boolean(apiKey),
    nextMcuApiActive: nextApi.isLive,
    tvMazeActive: Object.keys(tvMazeMap).length > 0,
    nextMcuRaw: nextApi.data,
    lastUpdated: new Date().toISOString(),
  };
}
