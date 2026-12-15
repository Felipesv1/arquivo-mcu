"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Film, Maximize2, Pause, Play, Sparkles, Volume2, VolumeX, Youtube } from "lucide-react";
import { SITE_META } from "@/data/mcu-index";

type IntroSource = "classic-intro" | "official-marvel";

export function MarvelCinemaIntro() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [source, setSource] = useState<IntroSource>("classic-intro");
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [cinemaCleanMode, setCinemaCleanMode] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) setPlaying(false);
    }
  }, []);

  const videoId =
    source === "classic-intro" ? SITE_META.officialIntroYoutubeId : SITE_META.officialMarvelFallbackId;

  const sendPlayerCommand = (func: string) => {
    try {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args: [] }),
        "*"
      );
    } catch {
      // ignore postMessage errors
    }
  };

  const toggleMute = () => {
    if (muted) {
      sendPlayerCommand("unMute");
      sendPlayerCommand("playVideo");
      setMuted(false);
      setPlaying(true);
    } else {
      sendPlayerCommand("mute");
      setMuted(true);
    }
  };

  const togglePlay = () => {
    if (playing) {
      sendPlayerCommand("pauseVideo");
      setPlaying(false);
    } else {
      sendPlayerCommand("playVideo");
      setPlaying(true);
    }
  };

  const switchSource = (next: IntroSource) => {
    setSource(next);
    setPlaying(true);
    setMuted(true);
  };

  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&playsinline=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&enablejsapi=1`;

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-black">
      {/* PALCO CINEMA FULL-BLEED WIDESCREEN COM AUTOPLAY AUTOMÁTICO */}
      <div className="relative min-h-[78vh] w-full overflow-hidden bg-black sm:min-h-[84vh]">
        {/* Barras anamórficas IMAX topo e base */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-4 bg-black sm:h-6" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-4 bg-black sm:h-6" aria-hidden="true" />

        {/* Vídeo YouTube rodando automaticamente em plano cinematográfico full-bleed */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <iframe
            ref={iframeRef}
            key={videoId}
            src={embedUrl}
            title={
              source === "classic-intro"
                ? "Abertura Oficial Marvel Studios em Reprodução Automática"
                : "Marvel Studios Celebrates The Movies — Canal Oficial @marvel"
            }
            className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-[125%] w-[177.78vh] min-w-[125%] -translate-x-1/2 -translate-y-1/2 scale-[1.06]"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Vinheta cinematográfica para máxima legibilidade + clima de sala IMAX */}
        <div
          className={`pointer-events-none absolute inset-0 z-10 transition-opacity duration-500 ${
            cinemaCleanMode
              ? "bg-gradient-to-t from-black/80 via-transparent to-black/40 opacity-60"
              : "bg-gradient-to-t from-[#06070A] via-[#06070A]/45 to-black/65 opacity-100"
          }`}
          aria-hidden="true"
        />

        {/* Barra superior de controles flutuantes */}
        <div className="relative z-30 mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-200 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#E62429]" />
            <span>Abertura Marvel • Ao Vivo em Modo Cinema</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={toggleMute}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition backdrop-blur-md ${
                muted
                  ? "bg-[#E62429] text-white shadow-[0_0_24px_rgba(230,36,41,0.75)] hover:bg-red-500"
                  : "border border-emerald-400/50 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30"
              }`}
            >
              {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              {muted ? "Ativar Som da Fanfarra" : "Som Ativo"}
            </button>

            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md hover:bg-white/15"
              aria-label={playing ? "Pausar abertura" : "Reproduzir abertura"}
            >
              {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">{playing ? "Pausar" : "Tocar"}</span>
            </button>

            <button
              type="button"
              onClick={() => switchSource(source === "classic-intro" ? "official-marvel" : "classic-intro")}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md hover:bg-white/15"
            >
              <Youtube className="h-3.5 w-3.5 text-[#E62429]" />
              {source === "classic-intro" ? "Trocar: @marvel Oficial" : "Trocar: Abertura Clássica"}
            </button>

            <button
              type="button"
              onClick={() => setCinemaCleanMode((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md hover:bg-white/15"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{cinemaCleanMode ? "Mostrar Texto" : "Tela Limpa"}</span>
            </button>
          </div>
        </div>

        {/* Conteúdo Hero Editorial sobre o vídeo cinematográfico */}
        <div
          className={`relative z-20 mx-auto flex min-h-[62vh] max-w-7xl flex-col justify-end px-4 pb-14 pt-20 transition-all duration-500 sm:min-h-[68vh] sm:px-6 lg:px-8 ${
            cinemaCleanMode ? "pointer-events-none opacity-0" : "opacity-100"
          }`}
        >
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5C451]/45 bg-black/65 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F5C451] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              Fases 1 a 7 • Saga do Infinito à Saga do Multiverso
            </div>

            <h1 className="font-cinema text-5xl leading-[0.94] tracking-wider text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.95)] sm:text-7xl lg:text-8xl">
              TODA A SAGA <span className="bg-[#E62429] px-3 text-white">MCU</span> EM UM SÓ LUGAR
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 drop-shadow sm:text-lg">
              Linha do tempo cronológica e de lançamento, resumos em 60 segundos, enciclopédia visual de personagens e
              radar ao vivo rumo a <strong className="text-[#F5C451]">Vingadores: Doomsday</strong> e{" "}
              <strong className="text-sky-300">Guerras Secretas</strong>.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/linha-do-tempo-mcu"
                className="inline-flex items-center gap-2 rounded-full bg-[#E62429] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_32px_rgba(230,36,41,0.65)] transition hover:scale-[1.03] hover:bg-red-500 sm:text-sm"
              >
                <Film className="h-4 w-4" />
                Explorar Linha do Tempo
              </Link>

              <Link
                href="/personagens"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/65 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md transition hover:border-[#F5C451] hover:bg-black/85 sm:text-sm"
              >
                Ver Personagens
              </Link>

              <Link
                href="/proximos-lancamentos"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-100 backdrop-blur-md transition hover:bg-white/20"
              >
                Próximos Capítulos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
