"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, Film, Pause, Play, Volume2, VolumeX, Youtube } from "lucide-react";
import { SITE_META } from "@/data/mcu-index";

type IntroSource = "classic-intro" | "official-marvel";

interface MomentSpec {
  id: string;
  from: number;
  to: number;
  align: "left" | "right" | "center";
  eyebrow: string;
  title?: string;
  editorial?: string;
  body?: string;
  accent: string;
  cta?: boolean;
}

const MOMENTS: MomentSpec[] = [
  {
    id: "m1",
    from: 0,
    to: 0.24,
    align: "left",
    eyebrow: "ARQUIVO MCU · EDIÇÃO CINEMA",
    title: "TODA A SAGA MARVEL",
    body: "De uma caverna em 2008 ao colapso do Multiverso e ao despertar dos X-Men. Role devagar — a história inteira se revela cena a cena.",
    accent: "#E62429",
  },
  {
    id: "m2",
    from: 0.28,
    to: 0.52,
    align: "right",
    eyebrow: "ATO I · A SAGA DO INFINITO (2008–2019)",
    editorial: "Vinte e três filmes, seis Joias do Infinito e um estalar de dedos que dividiu o universo.",
    body: "Do primeiro voo do Homem de Ferro ao sacrifício de Ultimato — cada cena pós-créditos conectada em ordem cronológica.",
    accent: "#D9B26F",
  },
  {
    id: "m3",
    from: 0.56,
    to: 0.78,
    align: "left",
    eyebrow: "ATO II · A SAGA DO MULTIVERSO (2021–2027)",
    editorial: "A Linha do Tempo Sagrada se rompeu. Loki segura os galhos do tempo. O Doutor Destino chegou.",
    body: "Séries, filmes, o Quarteto Fantástico e as Incursões rumo a Vingadores: Doomsday e Guerras Secretas.",
    accent: "#38BDF8",
  },
  {
    id: "m4",
    from: 0.82,
    to: 1.01,
    align: "center",
    eyebrow: "ATO III · O DESPERTAR DOS X-MEN",
    editorial: "Quando os mundos colidem, o Gene-X desperta para a próxima era do cinema.",
    accent: "#FACC15",
    cta: true,
  },
];

export function MarvelCinemaIntro() {
  const wrapRef = useRef<HTMLElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const userExplicitMuteRef = useRef(false);

  const [source, setSource] = useState<IntroSource>("classic-intro");
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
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
      // ignore
    }
  };

  // Oculta completamente o ícone/spinner inicial de "despause" do YouTube:
  // o vídeo só faz fade-in suave depois de confirmar que já está fluindo (playerState === 1).
  useEffect(() => {
    setVideoReady(false);
    let fallbackTimer: number | null = null;

    const onMessage = (ev: MessageEvent) => {
      if (typeof ev.data !== "string") return;
      if (!ev.origin.includes("youtube.com")) return;
      try {
        const msg = JSON.parse(ev.data) as {
          event?: string;
          info?: number | { playerState?: number };
        };
        const state =
          msg.event === "onStateChange" && typeof msg.info === "number"
            ? msg.info
            : msg.event === "infoDelivery" && typeof msg.info === "object" && msg.info
              ? msg.info.playerState
              : undefined;

        if (state === 1) {
          // Pequeno atraso de 350ms após começar a tocar garante que o ícone central do YouTube já sumiu
          window.setTimeout(() => setVideoReady(true), 350);
        }
      } catch {
        // ignore non-JSON messages
      }
    };

    window.addEventListener("message", onMessage);
    fallbackTimer = window.setTimeout(() => setVideoReady(true), 2400);

    return () => {
      window.removeEventListener("message", onMessage);
      if (fallbackTimer) window.clearTimeout(fallbackTimer);
    };
  }, [videoId]);

  // Assim que o visitante interage com a página pela 1ª vez, libera o áudio bem baixinho (18%)
  useEffect(() => {
    const enableSoftAmbientSound = () => {
      if (userExplicitMuteRef.current) return;
      sendPlayerCommand("setVolume", [18]);
      sendPlayerCommand("unMute");
      sendPlayerCommand("playVideo");
      setMuted(false);
      setPlaying(true);
    };

    const onFirstGesture = (ev: Event) => {
      const target = ev.target as HTMLElement | null;
      if (target?.closest("[data-sound-control]")) {
        window.removeEventListener("pointerdown", onFirstGesture);
        window.removeEventListener("keydown", onFirstGesture);
        return;
      }
      enableSoftAmbientSound();
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("keydown", onFirstGesture);
    };

    window.addEventListener("pointerdown", onFirstGesture, { passive: true });
    window.addEventListener("keydown", onFirstGesture, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("keydown", onFirstGesture);
    };
  }, [videoId]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setProgress(0);
      return;
    }

    let rafId = 0;
    let current = 0;
    let target = 0;

    // Partículas cinematográficas sutis que mudam de cor conforme o Ato (Infinito -> Multiverso -> X-Men)
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d") || null;
    const particles = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 37) % 100) / 100,
      r: 1 + (i % 3) * 0.9,
      speed: 0.00018 + (i % 5) * 0.00008,
      drift: ((i % 7) - 3) * 0.00008,
      phase: i * 0.7,
    }));

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
    };

    const computeProgress = () => {
      const el = wrapRef.current;
      if (!el) return 0;
      const rect = el.getBoundingClientRect();
      const range = el.offsetHeight - window.innerHeight;
      if (range <= 0) return 0;
      return Math.min(1, Math.max(0, -rect.top / range));
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    let frameTick = 0;
    const loop = () => {
      target = computeProgress();
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0008) current = target;

      setProgress((prev) => (Math.abs(prev - current) > 0.004 ? current : prev));

      if (ctx && canvas) {
        frameTick += 0.016;
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        // Cor da luz atmosférica varia com a rolagem: Vermelho/Ouro -> Azul Multiverso -> Amarelo X-Men
        const color =
          current < 0.45
            ? "217, 178, 111"
            : current < 0.78
              ? "56, 189, 248"
              : "250, 204, 21";

        for (const p of particles) {
          p.y -= p.speed + current * 0.00035;
          p.x += p.drift;
          if (p.y < -0.05) p.y = 1.05;
          if (p.x < -0.05) p.x = 1.05;
          if (p.x > 1.05) p.x = -0.05;

          const alpha = 0.14 + 0.22 * Math.sin(frameTick * 1.4 + p.phase);
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, p.r * 1.6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  const toggleMute = () => {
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
    <section ref={wrapRef} id="abertura" className="cine-stage-wrap">
      <div className="cine-stage">
        {/* Fundo cinematográfico imediato (evita tela preta ou salto enquanto o vídeo carrega) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://image.tmdb.org/t/p/w1280/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
        />

        {/* Vídeo oficial Marvel Studios estável em 16:9 real full-bleed:
            entra com crossfade suave apenas quando já está fluindo (nunca mostra ícone de despause/carregando) */}
        <div
          className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-1000 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <iframe
            ref={iframeRef}
            key={videoId}
            src={embedUrl}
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
                ? "Abertura Oficial Marvel Studios em Modo Cinema"
                : "Marvel Studios Celebrates The Movies — Canal Oficial @marvel"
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

        {/* Partículas atmosféricas 60fps sincronizadas com o progresso da rolagem */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
          aria-hidden="true"
        />

        {/* Vinheta cinematográfica 70mm que funde a base suavemente ao #070709 */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "radial-gradient(115% 88% at 50% 42%, rgba(7,7,9,0.14) 30%, rgba(7,7,9,0.72) 100%), linear-gradient(to bottom, rgba(7,7,9,0.52) 0%, transparent 26%, transparent 66%, #070709 100%)",
          }}
          aria-hidden="true"
        />

        {/* 4 Momentos Narrativos estilo Barbearia Braga conduzidos pela rolagem */}
        {MOMENTS.map((m) => {
          const active = progress >= m.from && (progress < m.to || (m.to >= 1 && progress >= 1));
          const alignClass =
            m.align === "right" ? "cine-moment--right" : m.align === "center" ? "cine-moment--center" : "";

          return (
            <div key={m.id} className={`cine-moment z-20 ${alignClass} ${active ? "cine-moment--active" : ""}`}>
              <div className="cine-panel cine-panel--glass">
                <span
                  className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.28em]"
                  style={{ color: m.accent }}
                >
                  {m.eyebrow}
                </span>

                {m.title ? (
                  <h1 className="font-cinema text-5xl leading-[0.95] text-[#F4F0E8] sm:text-7xl lg:text-8xl">
                    {m.title}
                  </h1>
                ) : (
                  <p className="font-editorial text-2xl leading-[1.18] text-[#F4F0E8] sm:text-4xl">
                    {m.editorial}
                  </p>
                )}

                {m.body && (
                  <p className="mt-4 text-sm leading-relaxed text-[#D2CCC2] sm:text-base">{m.body}</p>
                )}

                {m.cta && (
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <Link
                      href="/linha-do-tempo-mcu"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E62429] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_32px_rgba(230,36,41,0.55)] transition hover:-translate-y-0.5 hover:bg-red-500"
                    >
                      <Film className="h-4 w-4" />
                      Explorar Linha do Tempo
                    </Link>
                    <a
                      href="#capitulo-01"
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] backdrop-blur-md transition hover:border-[#D9B26F] hover:text-[#D9B26F]"
                    >
                      Continuar a Jornada
                      <ArrowDown className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Controles discretos de cinema no canto inferior direito */}
        <div className="absolute bottom-6 right-5 z-30 flex flex-wrap items-center justify-end gap-2 sm:right-8">
          <button
            type="button"
            data-sound-control="true"
            onClick={(e) => {
              e.stopPropagation();
              toggleMute();
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider backdrop-blur-md transition ${
              muted
                ? "border border-white/20 bg-black/60 text-[#F4F0E8] hover:border-[#D9B26F] hover:text-[#D9B26F]"
                : "border border-[#D9B26F]/50 bg-[#D9B26F]/20 text-[#F4F0E8]"
            }`}
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-[#D9B26F]" />}
            {muted ? "Ativar Som" : "Som Ambiente"}
          </button>

          <button
            type="button"
            onClick={togglePlay}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/55 text-[#F4F0E8] backdrop-blur-md hover:bg-white/15"
            aria-label={playing ? "Pausar abertura" : "Reproduzir abertura"}
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => switchSource(source === "classic-intro" ? "official-marvel" : "classic-intro")}
            className="hidden items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3 py-2 text-[11px] font-medium text-[#F4F0E8] backdrop-blur-md hover:bg-white/15 sm:inline-flex"
          >
            <Youtube className="h-3.5 w-3.5 text-[#E62429]" />
            {source === "classic-intro" ? "@marvel Oficial" : "Abertura Clássica"}
          </button>

          <a
            href="#capitulo-01"
            className="rounded-full border border-white/15 bg-black/50 px-3 py-2 text-[11px] text-[#B4AFA6] backdrop-blur-md hover:border-white/35 hover:text-white"
          >
            Pular
          </a>
        </div>

        {/* Dica vertical de rolagem (desaparece assim que o usuário começa a rolar) */}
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
