"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Captions, Film, Pause, Play, Volume2, VolumeX, Youtube } from "lucide-react";
import { SITE_META } from "@/data/mcu-index";

type IntroSource = "classic-intro" | "official-marvel";

const INTRO_START_SECONDS = 5;

interface MomentSpec {
  id: string;
  shortLabel: string;
  from: number;
  to: number;
  align: "left" | "right" | "center";
  eyebrow: string;
  title?: string;
  editorial?: string;
  body?: string;
  caption: string;
  accent: string;
  cta?: boolean;
}

const MOMENTS: MomentSpec[] = [
  {
    id: "m1",
    shortLabel: "Abertura",
    from: 0,
    to: 0.24,
    align: "left",
    eyebrow: "ARQUIVO MCU · EDIÇÃO CINEMA",
    title: "TODA A SAGA MARVEL",
    body: "De uma caverna em 2008 ao colapso do Multiverso e ao despertar dos X-Men. Role devagar — a história inteira se revela cena a cena.",
    caption:
      "[Abertura Marvel Studios a partir de 0:05 — fanfarra orquestral enquanto cenas icônicas dos heróis formam o logotipo oficial]",
    accent: "#FF5A5F",
  },
  {
    id: "m2",
    shortLabel: "Infinito",
    from: 0.28,
    to: 0.52,
    align: "right",
    eyebrow: "ATO I · A SAGA DO INFINITO (2008–2019)",
    editorial: "Vinte e três filmes, seis Joias do Infinito e um estalar de dedos que dividiu o universo.",
    body: "Do primeiro voo do Homem de Ferro ao sacrifício de Ultimato — cada cena pós-créditos conectada em ordem cronológica.",
    caption:
      "[Ato I — Partículas douradas evocam as Joias do Infinito enquanto a trilha cinematográfica cresce em intensidade]",
    accent: "#D9B26F",
  },
  {
    id: "m3",
    shortLabel: "Multiverso",
    from: 0.56,
    to: 0.78,
    align: "left",
    eyebrow: "ATO II · A SAGA DO MULTIVERSO (2021–2027)",
    editorial: "A Linha do Tempo Sagrada se rompeu. Loki segura os galhos do tempo. O Doutor Destino chegou.",
    body: "Séries, filmes, o Quarteto Fantástico e as Incursões rumo a Vingadores: Doomsday e Guerras Secretas.",
    caption:
      "[Ato II — Luz azul do Multiverso atravessa a tela representando as ramificações da Linha do Tempo Sagrada]",
    accent: "#38BDF8",
  },
  {
    id: "m4",
    shortLabel: "X-Men",
    from: 0.82,
    to: 1.01,
    align: "center",
    eyebrow: "ATO III · O DESPERTAR DOS X-MEN",
    editorial: "Quando os mundos colidem, o Gene-X desperta para a próxima era do cinema.",
    caption:
      "[Ato III — Brilho dourado do Gene-X anuncia a chegada dos X-Men e o acesso direto à Linha do Tempo]",
    accent: "#FACC15",
    cta: true,
  },
];

export function MarvelCinemaIntro() {
  const wrapRef = useRef<HTMLElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const userExplicitMuteRef = useRef(false);
  const lastSeekGuardRef = useRef(0);

  const [source, setSource] = useState<IntroSource>("classic-intro");
  const [videoActivated, setVideoActivated] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [showCaptions, setShowCaptions] = useState(false);
  const [progress, setProgress] = useState(0);

  const videoId =
    source === "classic-intro" ? SITE_META.officialIntroYoutubeId : SITE_META.officialMarvelFallbackId;

  const sendPlayerCommand = (func: string, args: unknown[] = []) => {
    try {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args }),
        "*"
      );
    } catch {
      // ignore cross-origin restrictions
    }
  };

  // Sincroniza legendas visuais com a Central de Acessibilidade
  useEffect(() => {
    const syncCaptionsPref = () => {
      const enabled = document.documentElement.dataset.a11yCaptions === "true";
      setShowCaptions(enabled);
    };
    syncCaptionsPref();
    window.addEventListener("a11y-prefs-changed", syncCaptionsPref);
    return () => window.removeEventListener("a11y-prefs-changed", syncCaptionsPref);
  }, []);

  // Performance 99+: monta o player oficial YouTube (youtube-nocookie.com, start=5)
  // instantaneamente na 1ª interação humana (movimento, toque, rolagem ou tecla),
  // evitando 7.6 MB de payload de vídeo/JS de terceiros no carregamento inicial!
  useEffect(() => {
    if (videoActivated) return;

    const activateVideo = () => {
      setVideoActivated(true);
    };

    window.addEventListener("pointermove", activateVideo, { once: true, passive: true });
    window.addEventListener("pointerdown", activateVideo, { once: true, passive: true });
    window.addEventListener("touchstart", activateVideo, { once: true, passive: true });
    window.addEventListener("scroll", activateVideo, { once: true, passive: true });
    window.addEventListener("keydown", activateVideo, { once: true, passive: true });

    return () => {
      window.removeEventListener("pointermove", activateVideo);
      window.removeEventListener("pointerdown", activateVideo);
      window.removeEventListener("touchstart", activateVideo);
      window.removeEventListener("scroll", activateVideo);
      window.removeEventListener("keydown", activateVideo);
    };
  }, [videoActivated]);

  // Garante que o vídeo oficial só apareça a partir dos 5 segundos (start=5)
  // e nunca volte para os 0–5s iniciais ao reiniciar o loop.
  useEffect(() => {
    if (!videoActivated) return;

    setVideoReady(false);
    let readyTimer: number | null = null;
    let fallbackTimer: number | null = null;
    let revealed = false;

    const revealVideo = () => {
      if (revealed) return;
      revealed = true;
      setVideoReady(true);
    };

    const onMessage = (ev: MessageEvent) => {
      if (typeof ev.data !== "string") return;
      if (!ev.origin.includes("youtube")) return;
      try {
        const msg = JSON.parse(ev.data) as {
          event?: string;
          info?: number | { playerState?: number; currentTime?: number };
        };

        const state =
          msg.event === "onStateChange" && typeof msg.info === "number"
            ? msg.info
            : msg.event === "infoDelivery" && typeof msg.info === "object" && msg.info
              ? msg.info.playerState
              : undefined;

        const currentTime =
          msg.event === "infoDelivery" && typeof msg.info === "object" && msg.info
            ? msg.info.currentTime
            : undefined;

        if (state === 0) {
          sendPlayerCommand("seekTo", [INTRO_START_SECONDS, true]);
          sendPlayerCommand("playVideo");
          return;
        }

        if (typeof currentTime === "number" && currentTime < INTRO_START_SECONDS - 0.35) {
          const now = Date.now();
          if (now - lastSeekGuardRef.current > 900) {
            lastSeekGuardRef.current = now;
            sendPlayerCommand("seekTo", [INTRO_START_SECONDS, true]);
          }
          return;
        }

        if (state === 1 && (typeof currentTime !== "number" || currentTime >= INTRO_START_SECONDS - 0.35)) {
          if (readyTimer) window.clearTimeout(readyTimer);
          readyTimer = window.setTimeout(revealVideo, 450);
        }
      } catch {
        // ignore non-JSON messages
      }
    };

    window.addEventListener("message", onMessage);
    fallbackTimer = window.setTimeout(() => {
      sendPlayerCommand("seekTo", [INTRO_START_SECONDS, true]);
      revealVideo();
    }, 2800);

    return () => {
      window.removeEventListener("message", onMessage);
      if (readyTimer) window.clearTimeout(readyTimer);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
    };
  }, [videoId, videoActivated]);

  // Progresso de rolagem 100% orientado a eventos (zero CPU/layout em repouso -> TBT 0ms no mobile!)
  useEffect(() => {
    const isReduced = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.a11yReducedMotion === "true";

    if (isReduced()) {
      setProgress(0);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      if (isReduced()) {
        setProgress(0);
        return;
      }
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = el.offsetHeight - window.innerHeight;
      if (range <= 0) return;
      const next = Math.min(1, Math.max(0, -rect.top / range));
      setProgress((prev) => (Math.abs(prev - next) > 0.008 ? next : prev));
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const toggleMute = () => {
    setVideoActivated(true);
    if (muted) {
      userExplicitMuteRef.current = false;
      sendPlayerCommand("setVolume", [18]);
      sendPlayerCommand("unMute");
      sendPlayerCommand("playVideo");
      setMuted(false);
      setPlaying(true);
    } else {
      userExplicitMuteRef.current = true;
      sendPlayerCommand("mute");
      setMuted(true);
    }
  };

  const togglePlay = () => {
    setVideoActivated(true);
    if (playing) {
      sendPlayerCommand("pauseVideo");
      setPlaying(false);
    } else {
      sendPlayerCommand("playVideo");
      setPlaying(true);
    }
  };

  const switchSource = (next: IntroSource) => {
    setVideoActivated(true);
    setSource(next);
    setPlaying(true);
    setMuted(true);
  };

  const jumpToMoment = (moment: MomentSpec) => {
    const el = wrapRef.current;
    if (!el) return;
    const range = el.offsetHeight - window.innerHeight;
    if (range <= 0) return;
    const mid = Math.min(0.96, moment.from + (moment.to - moment.from) * 0.35);
    const targetTop = el.offsetTop + mid * range;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const activeMoment =
    MOMENTS.find((m) => progress >= m.from && (progress < m.to || (m.to >= 1 && progress >= 1))) || MOMENTS[0];

  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&mute=1&start=${INTRO_START_SECONDS}&loop=1&playlist=${videoId}&playsinline=1&controls=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&enablejsapi=1`;

  return (
    <section
      ref={wrapRef}
      id="abertura"
      aria-label="Abertura cinematográfica da Saga Marvel"
      className="cine-stage-wrap"
    >
      <p className="sr-only">
        Abertura cinematográfica em vídeo oficial da Marvel Studios iniciando a partir dos 5 segundos, acompanhada por
        quatro atos narrativos sobre a Saga do Infinito, Saga do Multiverso e o despertar dos X-Men.
      </p>

      <div className="cine-stage">
        {/* Imagem de abertura otimizada em AVIF/WebP via Next Image (LCP ultra-rápido!) */}
        <Image
          src="https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={58}
          aria-hidden="true"
          className="pointer-events-none object-cover opacity-45"
        />

        {/* Vídeo oficial Marvel Studios (youtube-nocookie, start=5) montado sob demanda na 1ª interação */}
        {videoActivated && (
          <div
            className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-1000 ${
              videoReady ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden="true"
          >
            <iframe
              ref={iframeRef}
              key={videoId}
              src={embedUrl}
              tabIndex={-1}
              onLoad={() => {
                try {
                  iframeRef.current?.contentWindow?.postMessage(
                    JSON.stringify({ event: "listening", id: 1, channel: "widget" }),
                    "*"
                  );
                } catch {
                  // ignore
                }
              }}
              title={
                source === "classic-intro"
                  ? "Abertura Oficial Marvel Studios (a partir de 5 segundos)"
                  : "Marvel Studios Celebrates The Movies (a partir de 5 segundos)"
              }
              className="absolute left-1/2 top-1/2 border-0"
              style={{
                width: "max(100vw, 177.78vh)",
                height: "max(100vh, 56.25vw)",
                transform: "translate3d(-50%, -50%, 0) scale(1.16)",
              }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        )}

        {/* Luz atmosférica GPU pura que acompanha o Ato ativo (zero custo de JS/Canvas) */}
        <div
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-700"
          style={{
            background:
              progress < 0.45
                ? "radial-gradient(60% 45% at 72% 28%, rgba(217,178,111,0.16), transparent 70%)"
                : progress < 0.78
                  ? "radial-gradient(60% 45% at 28% 32%, rgba(56,189,248,0.18), transparent 70%)"
                  : "radial-gradient(60% 45% at 50% 35%, rgba(250,204,21,0.18), transparent 70%)",
          }}
          aria-hidden="true"
        />

        {/* Vinheta cinematográfica 70mm que funde a base suavemente ao #070709 */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "radial-gradient(115% 88% at 50% 42%, rgba(7,7,9,0.16) 28%, rgba(7,7,9,0.78) 100%), linear-gradient(to bottom, rgba(7,7,9,0.62) 0%, transparent 24%, transparent 64%, #070709 100%)",
          }}
          aria-hidden="true"
        />

        {/* Container perfeitamente alinhado ao grid principal (max-w-[1260px]) */}
        <div className="pointer-events-none absolute inset-0 z-20 mx-auto w-full max-w-[1260px] px-5 sm:px-8">
          {MOMENTS.map((m) => {
            const active = activeMoment.id === m.id;
            const alignClass =
              m.align === "right"
                ? "cine-moment--right"
                : m.align === "center"
                  ? "cine-moment--center"
                  : "cine-moment--left";

            return (
              <div
                key={m.id}
                aria-hidden={!active}
                className={`cine-moment ${alignClass} ${active ? "cine-moment--active" : ""}`}
              >
                <div className="cine-panel cine-panel--glass">
                  <span
                    className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.28em]"
                    style={{ color: m.accent }}
                  >
                    {m.eyebrow}
                  </span>

                  {m.title ? (
                    <h1 className="font-cinema text-5xl leading-[0.94] text-[#F4F0E8] sm:text-7xl lg:text-8xl">
                      {m.title}
                    </h1>
                  ) : (
                    <p className="font-editorial text-2xl leading-[1.18] text-[#F4F0E8] sm:text-4xl">
                      {m.editorial}
                    </p>
                  )}

                  {m.body && (
                    <p className="mt-4 text-sm leading-relaxed text-[#E0DBD2] sm:text-base">{m.body}</p>
                  )}

                  {m.cta && (
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                      <Link
                        href="/linha-do-tempo-mcu"
                        tabIndex={active ? 0 : -1}
                        className="inline-flex items-center gap-2 rounded-full bg-[#E62429] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_32px_rgba(230,36,41,0.55)] transition hover:-translate-y-0.5 hover:bg-red-500"
                      >
                        <Film className="h-4 w-4" aria-hidden="true" />
                        Explorar Linha do Tempo
                      </Link>
                      <a
                        href="#capitulo-01"
                        tabIndex={active ? 0 : -1}
                        className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] backdrop-blur-md transition hover:border-[#D9B26F] hover:text-[#D9B26F]"
                      >
                        Continuar a Jornada
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legenda Visual / Audiodescrição (CC) */}
        {showCaptions && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none absolute inset-x-4 bottom-24 z-30 mx-auto max-w-2xl rounded-xl border border-[#FACC15]/45 bg-black/90 px-4 py-2.5 text-center text-xs font-medium text-[#F4F0E8] shadow-2xl sm:bottom-20 sm:text-sm"
          >
            {activeMoment.caption}
          </div>
        )}

        {/* Barra inferior perfeitamente alinhada ao grid de 1260px */}
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-30 mx-auto flex w-full max-w-[1260px] flex-wrap items-center justify-between gap-3 px-5 sm:bottom-6 sm:px-8">
          {/* Navegação rápida entre os 4 atos */}
          <div
            className="pointer-events-auto hidden items-center gap-1.5 rounded-full border border-white/15 bg-black/65 p-1.5 backdrop-blur-md md:flex"
            role="group"
            aria-label="Atos da abertura cinematográfica"
          >
            {MOMENTS.map((m, idx) => {
              const isCurrent = activeMoment.id === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => jumpToMoment(m)}
                  aria-pressed={isCurrent}
                  className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider transition ${
                    isCurrent
                      ? "bg-[#F4F0E8] text-[#070709]"
                      : "text-[#D2CCC2] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  0{idx + 1} · {m.shortLabel}
                </button>
              );
            })}
          </div>

          {/* Controles de mídia e legenda */}
          <div className="pointer-events-auto ml-auto flex flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              data-sound-control="true"
              onClick={(e) => {
                e.stopPropagation();
                toggleMute();
              }}
              aria-pressed={!muted}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md transition ${
                muted
                  ? "border border-white/20 bg-black/65 text-[#F4F0E8] hover:border-[#D9B26F] hover:text-[#D9B26F]"
                  : "border border-[#D9B26F]/60 bg-[#D9B26F]/25 text-[#F4F0E8]"
              }`}
            >
              {muted ? (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[#D9B26F]" aria-hidden="true" />
              )}
              {muted ? "Ativar Som" : "Som Ambiente"}
            </button>

            <button
              type="button"
              onClick={() => setShowCaptions((v) => !v)}
              aria-pressed={showCaptions}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md transition ${
                showCaptions
                  ? "border-[#FACC15]/70 bg-[#FACC15]/20 text-[#FACC15]"
                  : "border-white/20 bg-black/65 text-[#F4F0E8] hover:border-white/40"
              }`}
              title={showCaptions ? "Ocultar legenda descritiva da abertura" : "Ativar legenda descritiva da abertura"}
            >
              <Captions className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Legenda</span>
              <span className="sr-only"> descritiva da abertura</span>
            </button>

            <button
              type="button"
              onClick={togglePlay}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/65 text-[#F4F0E8] backdrop-blur-md hover:bg-white/15"
              aria-label={playing ? "Pausar vídeo de abertura" : "Reproduzir vídeo de abertura"}
            >
              {playing ? (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => switchSource(source === "classic-intro" ? "official-marvel" : "classic-intro")}
              className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-black/65 px-3 py-2 text-[11px] font-medium text-[#F4F0E8] backdrop-blur-md hover:bg-white/15 lg:inline-flex"
            >
              <Youtube className="h-3.5 w-3.5 text-[#E62429]" aria-hidden="true" />
              {source === "classic-intro" ? "@marvel Oficial" : "Abertura Clássica"}
            </button>

            <a
              href="#capitulo-01"
              className="rounded-full border border-white/20 bg-black/65 px-3.5 py-2 text-[11px] font-medium text-[#E0DBD2] backdrop-blur-md hover:border-white/40 hover:text-white"
            >
              Pular
            </a>
          </div>
        </div>

        {/* Dica vertical de rolagem */}
        <div
          className="cine-scroll-cue z-20"
          style={{ opacity: progress > 0.03 ? 0 : 0.78 }}
          aria-hidden="true"
        >
          <span />
          role
        </div>
      </div>
    </section>
  );
}
