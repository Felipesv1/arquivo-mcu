"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Film, Play, RotateCcw, SkipForward, Sparkles, Volume2, Youtube } from "lucide-react";
import { SITE_META } from "@/data/mcu-index";

type IntroSource = "classic-intro" | "official-marvel";

export function MarvelCinemaIntro() {
  const [mode, setMode] = useState<"curtain" | "playing" | "skipped">("curtain");
  const [source, setSource] = useState<IntroSource>("classic-intro");

  useEffect(() => {
    try {
      const skipped = sessionStorage.getItem("mcu_intro_skipped");
      if (skipped === "1") {
        setMode("skipped");
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const videoId =
    source === "classic-intro" ? SITE_META.officialIntroYoutubeId : SITE_META.officialMarvelFallbackId;

  const handlePlay = (targetSource?: IntroSource) => {
    if (targetSource) setSource(targetSource);
    setMode("playing");
    try {
      sessionStorage.removeItem("mcu_intro_skipped");
    } catch {
      // ignore
    }
  };

  const handleSkip = () => {
    setMode("skipped");
    try {
      sessionStorage.setItem("mcu_intro_skipped", "1");
    } catch {
      // ignore
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#040508]">
      {/* Barras anamórficas IMAX */}
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-slate-400">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#E62429]" />
            <span>Experiência IMAX • Abertura Oficial YouTube</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handlePlay("classic-intro")}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                source === "classic-intro" && mode === "playing"
                  ? "bg-[#E62429] text-white"
                  : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              Abertura Clássica (Fanfarra)
            </button>
            <button
              type="button"
              onClick={() => handlePlay("official-marvel")}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                source === "official-marvel" && mode === "playing"
                  ? "bg-[#E62429] text-white"
                  : "border border-white/15 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              Vídeo Oficial @marvel
            </button>
            {mode !== "skipped" ? (
              <button
                type="button"
                onClick={handleSkip}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs text-slate-300 hover:border-white/35 hover:text-white"
              >
                <SkipForward className="h-3.5 w-3.5" />
                Pular Abertura
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handlePlay()}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E62429]/50 bg-[#E62429]/15 px-3 py-1 text-xs text-red-200 hover:bg-[#E62429]/30"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Rever Abertura Marvel
              </button>
            )}
          </div>
        </div>

        {/* Tela Cinema Widescreen */}
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_30px_100px_rgba(230,36,41,0.22)]">
          {/* Barra superior anamórfica */}
          <div className="h-3 w-full bg-black sm:h-5" aria-hidden="true" />

          {mode === "playing" ? (
            <div className="relative aspect-[16/9] max-h-[620px] w-full bg-black">
              <iframe
                key={videoId}
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&color=white`}
                title={
                  source === "classic-intro"
                    ? "Abertura Oficial Marvel Studios (Fanfarra)"
                    : "Marvel Studios Celebrates The Movies — Canal Oficial @marvel"
                }
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="comic-flipbook-bg relative flex min-h-[420px] flex-col items-center justify-center px-6 py-14 text-center sm:min-h-[500px]">
              {/* Vinheta cinematográfica */}
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_18%,rgba(4,5,8,0.92)_92%)]"
                aria-hidden="true"
              />
              {/* Linhas sutis de página de quadrinho */}
              <div
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
                  backgroundSize: "72px 72px",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 mx-auto max-w-4xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#F5C451]/40 bg-black/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#F5C451] backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  Fases 1 a 7 • 2008 até o Multiverso
                </div>

                <h1 className="font-cinema text-5xl leading-[0.94] tracking-wider text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.85)] sm:text-7xl lg:text-8xl">
                  TODA A SAGA <span className="bg-[#E62429] px-3 text-white">MCU</span> EM UM SÓ LUGAR
                </h1>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                  Assista à abertura cinematográfica oficial da Marvel, explore a linha do tempo cronológica e de
                  lançamento, leia resumos completos em 60 segundos e acompanhe os próximos capítulos rumo a{" "}
                  <strong className="text-[#F5C451]">Vingadores: Doomsday</strong> e{" "}
                  <strong className="text-sky-300">Guerras Secretas</strong>.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => handlePlay("classic-intro")}
                    className="group inline-flex items-center gap-3 rounded-full bg-[#E62429] px-7 py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-[0_0_40px_rgba(230,36,41,0.65)] transition hover:scale-[1.03] hover:bg-red-500"
                  >
                    <Play className="h-4 w-4 fill-white" />
                    Assistir Abertura Oficial (Com Som)
                    <Volume2 className="h-4 w-4 opacity-80" />
                  </button>

                  <Link
                    href="/linha-do-tempo-mcu"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/60 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#F5C451] hover:bg-black/80"
                  >
                    <Film className="h-4 w-4 text-[#F5C451]" />
                    Explorar Linha do Tempo
                  </Link>

                  <button
                    type="button"
                    onClick={() => handlePlay("official-marvel")}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-100 backdrop-blur-md transition hover:bg-white/20"
                  >
                    <Youtube className="h-4 w-4 text-[#E62429]" />
                    Marvel Celebrates (@marvel)
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Barra inferior anamórfica */}
          <div className="flex items-center justify-between bg-black px-4 py-2 text-[11px] text-slate-400">
            <span>
              Fonte verificada:{" "}
              <a
                href={`https://www.youtube.com/watch?v=${videoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 underline decoration-white/30 hover:text-white"
              >
                YouTube ({source === "classic-intro" ? "Marvel Studios Intro" : "Marvel Entertainment Oficial"})
              </a>
            </span>
            <span className="hidden sm:inline">Formato Widescreen • Respeita prefers-reduced-motion</span>
          </div>
        </div>
      </div>
    </section>
  );
}
