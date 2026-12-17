export type SagaId = "infinito" | "multiverso" | "futuro";

export type WorkFormat = "filme" | "serie" | "especial" | "animacao";

export type WorkStatus =
  | "lancado"
  | "em-cartaz"
  | "estreia-iminente"
  | "em-pos-producao"
  | "em-filmagem"
  | "confirmado"
  | "em-desenvolvimento";

export interface PostCreditScene {
  type: "Meio dos Créditos" | "Pós-Créditos Final";
  title: string;
  explanation: string;
}

export interface McuWork {
  slug: string;
  title: string;
  originalTitle: string;
  tmdbId?: number;
  tmdbType?: "movie" | "tv";
  format: WorkFormat;
  saga: SagaId;
  phase: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  releaseOrder: number;
  chronologicalOrder: number;
  timelineYear: string;
  releaseDate: string; // YYYY-MM-DD (or YYYY-MM for future windows)
  displayDate: string;
  runtime: string;
  status: WorkStatus;
  directorOrCreator: string;
  summary60s: string;
  fullStory: string[];
  universeImpact: string;
  postCredits: PostCreditScene[];
  characterSlugs: string[];
  watchBeforeSlugs: string[];
  watchAfterSlugs: string[];
  infinityStonesOrArtifacts?: string[];
  youtubeTrailerId?: string;
  accentColor: string;
  secondaryColor: string;
  posterTagline: string;
  /** Preenchido automaticamente quando TMDB_API_KEY estiver configurada */
  livePosterUrl?: string;
  liveBackdropUrl?: string;
  liveOverview?: string;
  liveVoteAverage?: number;
}

export interface McuCharacter {
  slug: string;
  name: string;
  alias: string;
  actor: string;
  affiliation: string[];
  alignment: "Herói" | "Vilão" | "Anti-Herói" | "Entidade Cósmica";
  status: "Ativo" | "Legado / Falecido" | "Desaparecido / Multiverso" | "Variante Ativa";
  firstAppearanceSlug: string;
  appearanceSlugs: string[];
  summary60s: string;
  biography: string[];
  powersAndArtifacts: string[];
  multiverseNote?: string;
  accentColor: string;
  secondaryColor: string;
  iconicQuote: string;
  tmdbPersonId?: number;
  posterUrl: string;
  backdropUrl: string;
  actorPhotoUrl: string;
}

export interface SagaInfo {
  id: SagaId;
  name: string;
  englishName: string;
  phases: number[];
  years: string;
  tagline: string;
  summary: string;
  keyTurningPoints: string[];
  accentColor: string;
  glowClass: string;
}

export interface MarvelYouTubeVideo {
  id: string;
  title: string;
  publishedAt: string;
  thumbnail: string;
  url: string;
  channelName: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
