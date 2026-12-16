"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Accessibility,
  Captions,
  Check,
  Copy,
  Ear,
  Eye,
  Hand,
  Maximize2,
  MessageSquareText,
  Pause,
  Play,
  RotateCcw,
  Ruler,
  Square,
  Type,
  Volume2,
  X,
} from "lucide-react";

type ColorBlindMode = "none" | "protanopia" | "deuteranopia" | "tritanopia" | "achromatopsia";
type TabId = "visao" | "voz" | "surdos" | "comunicacao";

interface A11yPrefs {
  fontScale: 100 | 112 | 125 | 140;
  highContrast: boolean;
  colorBlind: ColorBlindMode;
  dyslexiaFont: boolean;
  readingGuide: boolean;
  highlightLinks: boolean;
  reducedMotion: boolean;
  captions: boolean;
  readOnFocus: boolean;
  speechRate: number;
  vlibrasEnabled: boolean;
}

const DEFAULT_PREFS: A11yPrefs = {
  fontScale: 100,
  highContrast: false,
  colorBlind: "none",
  dyslexiaFont: false,
  readingGuide: false,
  highlightLinks: false,
  reducedMotion: false,
  captions: false,
  readOnFocus: false,
  speechRate: 1,
  vlibrasEnabled: false,
};

const QUICK_PHRASES = [
  "Olá! Prefiro me comunicar por texto.",
  "Qual filme ou série da Marvel você quer assistir agora?",
  "Vamos seguir a linha do tempo na ordem cronológica!",
  "Pode repetir mais devagar ou escrever para mim, por favor?",
  "Obrigado pela ajuda!",
];

const STORAGE_KEY = "mcu_a11y_prefs_v1";

export function AccessibilityHub() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("visao");
  const [prefs, setPrefs] = useState<A11yPrefs>(DEFAULT_PREFS);
  const [statusMessage, setStatusMessage] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  // Leitor de voz (TTS)
  const [ttsState, setTtsState] = useState<"idle" | "speaking" | "paused">("idle");
  const [ttsSnippet, setTtsSnippet] = useState("");
  const [ttsSupported, setTtsSupported] = useState(true);

  // Guia de leitura (régua horizontal)
  const [guideY, setGuideY] = useState(240);

  // Prancha de comunicação (CAA para pessoas mudas / não-oralizadas)
  const [caaText, setCaaText] = useState("");
  const [caaFullscreen, setCaaFullscreen] = useState(false);
  const [copiedCaa, setCopiedCaa] = useState(false);

  // VLibras
  const [vlibrasStatus, setVlibrasStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const closePanel = useCallback(() => {
    setOpen(false);
    const navTrigger = document.querySelector<HTMLElement>('[data-a11y-control="true"]');
    navTrigger?.focus();
  }, []);

  const announce = useCallback((msg: string, showVisualToast = false) => {
    setStatusMessage(msg);
    if (showVisualToast) {
      setToast(msg);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
    }
  }, []);

  // Carrega preferências salvas
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("speechSynthesis" in window)) {
      setTtsSupported(false);
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<A11yPrefs>;
        setPrefs({ ...DEFAULT_PREFS, ...parsed });
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Aplica todas as preferências no DOM e persiste no localStorage
  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${prefs.fontScale}%`;
    root.dataset.a11yContrast = prefs.highContrast ? "high" : "normal";
    root.dataset.a11yColorblind = prefs.colorBlind;
    root.dataset.a11yDyslexia = prefs.dyslexiaFont ? "true" : "false";
    root.dataset.a11yLinks = prefs.highlightLinks ? "true" : "false";
    root.dataset.a11yReducedMotion = prefs.reducedMotion ? "true" : "false";
    root.dataset.a11yCaptions = prefs.captions ? "true" : "false";
    root.dataset.a11ySpeechRate = String(prefs.speechRate);

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }

    window.dispatchEvent(new Event("a11y-prefs-changed"));
  }, [prefs]);

  // Atalho global Alt+A e evento customizado da Navbar / Skip Link
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        if (caaFullscreen) {
          setCaaFullscreen(false);
        } else if (open) {
          closePanel();
        }
      }
    };

    const onOpenEvent = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-accessibility-hub", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-accessibility-hub", onOpenEvent);
    };
  }, [open, caaFullscreen, closePanel]);

  // Move foco para o painel ao abrir
  useEffect(() => {
    if (open) {
      window.setTimeout(() => {
        dialogRef.current?.focus();
      }, 40);
    }
  }, [open]);

  // Régua / Guia de leitura acompanhando o ponteiro
  useEffect(() => {
    if (!prefs.readingGuide) return;
    const onPointerMove = (e: PointerEvent) => setGuideY(e.clientY);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [prefs.readingGuide]);

  // Fala um texto em português via Web Speech API
  const speakText = useCallback(
    (text: string) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      const clean = text.replace(/\s+/g, " ").trim();
      if (!clean) return;
      const synth = window.speechSynthesis;
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.lang = "pt-BR";
      utterance.rate = prefs.speechRate;
      const voices = synth.getVoices();
      const ptVoice = voices.find((v) => v.lang.toLowerCase().startsWith("pt"));
      if (ptVoice) utterance.voice = ptVoice;
      utterance.onstart = () => {
        setTtsState("speaking");
        setTtsSnippet(clean.slice(0, 140) + (clean.length > 140 ? "..." : ""));
      };
      utterance.onend = () => {
        setTtsState("idle");
        setTtsSnippet("");
      };
      utterance.onerror = () => {
        setTtsState("idle");
      };
      synth.speak(utterance);
    },
    [prefs.speechRate]
  );

  // Modo "Ler ao clicar ou focar" para usuários cegos / baixa visão
  useEffect(() => {
    if (!prefs.readOnFocus || !ttsSupported) return;

    const handleInteract = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target || target.closest("[data-a11y-panel]")) return;
      const readable = target.closest("h1, h2, h3, p, a, button, li, summary, blockquote") as HTMLElement | null;
      if (!readable) return;
      const label = readable.getAttribute("aria-label") || readable.innerText || "";
      if (label.trim().length > 1) {
        speakText(label.trim().slice(0, 320));
      }
    };

    document.addEventListener("focusin", handleInteract);
    document.addEventListener("click", handleInteract);
    return () => {
      document.removeEventListener("focusin", handleInteract);
      document.removeEventListener("click", handleInteract);
    };
  }, [prefs.readOnFocus, ttsSupported, speakText]);

  // Carrega VLibras sob demanda (Gov.br oficial) quando ativado pelo usuário
  useEffect(() => {
    if (!prefs.vlibrasEnabled || typeof window === "undefined") return;
    const win = window as unknown as {
      VLibras?: { Widget: new (url: string) => unknown };
      __vlibrasLoaded?: boolean;
    };

    if (win.__vlibrasLoaded) {
      setVlibrasStatus("ready");
      return;
    }

    setVlibrasStatus("loading");
    let container = document.getElementById("vlibras-widget-root");
    if (!container) {
      container = document.createElement("div");
      container.id = "vlibras-widget-root";
      container.setAttribute("vw", "");
      container.className = "enabled";
      container.innerHTML =
        '<div vw-access-button="" class="active"></div><div vw-plugin-wrapper=""><div class="vw-plugin-top-wrapper"></div></div>';
      document.body.appendChild(container);
    }

    const existingScript = document.getElementById("vlibras-plugin-script");
    if (existingScript) {
      setVlibrasStatus("ready");
      return;
    }

    const script = document.createElement("script");
    script.id = "vlibras-plugin-script";
    script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
    script.async = true;
    script.onload = () => {
      try {
        if (win.VLibras?.Widget) {
          new win.VLibras.Widget("https://vlibras.gov.br/app");
          win.__vlibrasLoaded = true;
          setVlibrasStatus("ready");
          announce("Tradutor VLibras ativado na tela.", true);
        } else {
          setVlibrasStatus("error");
        }
      } catch {
        setVlibrasStatus("error");
      }
    };
    script.onerror = () => {
      setVlibrasStatus("error");
    };
    document.body.appendChild(script);
  }, [prefs.vlibrasEnabled, announce]);

  const readCurrentPage = () => {
    const main = document.getElementById("conteudo-principal");
    if (!main) return;
    const text = main.innerText.replace(/\s+/g, " ").trim().slice(0, 4500);
    if (!text) return;
    speakText(text);
    announce("Iniciando leitura em voz alta do conteúdo principal.", true);
  };

  const pauseOrResumeTts = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    if (ttsState === "speaking") {
      synth.pause();
      setTtsState("paused");
    } else if (ttsState === "paused") {
      synth.resume();
      setTtsState("speaking");
    }
  };

  const stopTts = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    setTtsState("idle");
    setTtsSnippet("");
    announce("Leitura em voz alta interrompida.");
  };

  const updatePref = <K extends keyof A11yPrefs>(key: K, value: A11yPrefs[K], label?: string) => {
    setPrefs((prev) => ({ ...prev, [key]: value }));
    if (label) announce(label, prefs.captions);
  };

  const resetAll = () => {
    stopTts();
    setPrefs(DEFAULT_PREFS);
    announce("Todas as configurações de acessibilidade foram restauradas para o padrão.", true);
  };

  const applyProfile = (profile: "cego" | "baixa-visao" | "surdo" | "mudo") => {
    if (profile === "cego") {
      setPrefs((prev) => ({
        ...prev,
        readOnFocus: true,
        highlightLinks: true,
        reducedMotion: true,
      }));
      setActiveTab("voz");
      announce("Perfil para pessoas cegas ativado: leitura ao focar e foco ampliado ligados.", true);
    } else if (profile === "baixa-visao") {
      setPrefs((prev) => ({
        ...prev,
        fontScale: 125,
        highContrast: true,
        highlightLinks: true,
        dyslexiaFont: true,
      }));
      setActiveTab("visao");
      announce("Perfil de baixa visão ativado: fonte 125%, alto contraste e links destacados.", true);
    } else if (profile === "surdo") {
      setPrefs((prev) => ({
        ...prev,
        captions: true,
        vlibrasEnabled: true,
      }));
      setActiveTab("surdos");
      announce("Perfil para pessoas surdas ativado: legendas visuais e tradutor VLibras ligados.", true);
    } else if (profile === "mudo") {
      setActiveTab("comunicacao");
      announce("Prancha de comunicação por texto e sintetizador de voz aberta.", true);
    }
  };

  const copyCaaMessage = async () => {
    if (!caaText.trim()) return;
    try {
      await navigator.clipboard.writeText(caaText);
      setCopiedCaa(true);
      window.setTimeout(() => setCopiedCaa(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      {/* Filtros SVG reais para daltonismo (aplicados via CSS em #a11y-filter-scope) */}
      <svg className="pointer-events-none fixed h-0 w-0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="a11y-protanopia">
            <feColorMatrix
              type="matrix"
              values="0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="a11y-deuteranopia">
            <feColorMatrix
              type="matrix"
              values="0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="a11y-tritanopia">
            <feColorMatrix
              type="matrix"
              values="0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="a11y-achromatopsia">
            <feColorMatrix
              type="matrix"
              values="0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0.299 0.587 0.114 0 0  0 0 0 1 0"
            />
          </filter>
        </defs>
      </svg>

      {/* Anunciador global para leitores de tela */}
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {statusMessage}
      </div>

      {/* Notificação visual de confirmação (na base central para não cobrir o painel) */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[95] -translate-x-1/2 rounded-full border border-[#FACC15]/70 bg-black/95 px-5 py-2.5 text-center text-xs font-semibold text-[#F4F0E8] shadow-2xl"
        >
          {toast}
        </div>
      )}

      {/* Guia de Leitura (régua horizontal translúcida) */}
      {prefs.readingGuide && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 z-[85] h-14 -translate-y-1/2 border-y-2 border-[#FACC15]/80 bg-[#FACC15]/10"
          style={{ top: `${guideY}px` }}
        />
      )}

      {/* Painel Lateral / Modal da Central de Acessibilidade */}
      {open && (
        <div
          data-a11y-panel="true"
          className="fixed inset-0 z-[92] flex justify-end bg-black/80 backdrop-blur-sm"
          onClick={closePanel}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="a11y-dialog-title"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col border-l border-white/15 bg-[#0B0C10] text-[#F4F0E8] shadow-2xl focus:outline-none"
          >
            {/* Cabeçalho */}
            <div className="flex items-center justify-between gap-3 border-b border-white/12 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FACC15] text-black">
                  <Accessibility className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 id="a11y-dialog-title" className="text-base font-bold text-white">
                    Central de Acessibilidade
                  </h2>
                  <p className="text-[11px] text-[#C2BDB4]">
                    Visão, audição, fala, Libras e leitura em voz alta · Atalho Alt+A
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closePanel}
                aria-label="Fechar Central de Acessibilidade"
                className="rounded-lg border border-white/15 p-2 text-[#D2CCC2] hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Perfis Rápidos de 1 clique */}
            <div className="border-b border-white/10 bg-white/[0.02] px-5 py-3.5">
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#D9B26F]">
                Perfis rápidos (1 clique)
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => applyProfile("cego")}
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-left text-xs font-semibold text-[#F4F0E8] transition hover:border-[#FACC15] hover:text-[#FACC15]"
                >
                  <Volume2 className="h-4 w-4 shrink-0 text-[#FACC15]" aria-hidden="true" />
                  <span>Cego / Leitor Voz</span>
                </button>
                <button
                  type="button"
                  onClick={() => applyProfile("baixa-visao")}
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-left text-xs font-semibold text-[#F4F0E8] transition hover:border-[#FACC15] hover:text-[#FACC15]"
                >
                  <Eye className="h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                  <span>Baixa Visão</span>
                </button>
                <button
                  type="button"
                  onClick={() => applyProfile("surdo")}
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-left text-xs font-semibold text-[#F4F0E8] transition hover:border-[#FACC15] hover:text-[#FACC15]"
                >
                  <Ear className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>Surdo / Libras</span>
                </button>
                <button
                  type="button"
                  onClick={() => applyProfile("mudo")}
                  className="flex items-center gap-2 rounded-xl border border-white/15 bg-black/50 px-3 py-2 text-left text-xs font-semibold text-[#F4F0E8] transition hover:border-[#FACC15] hover:text-[#FACC15]"
                >
                  <MessageSquareText className="h-4 w-4 shrink-0 text-[#E62429]" aria-hidden="true" />
                  <span>Mudo / Prancha Voz</span>
                </button>
              </div>
            </div>

            {/* Abas */}
            <div
              className="grid grid-cols-4 gap-1 border-b border-white/10 px-4 py-2"
              role="tablist"
              aria-label="Categorias de acessibilidade"
            >
              {(
                [
                  { id: "visao", label: "Visão", icon: Eye },
                  { id: "voz", label: "Voz", icon: Volume2 },
                  { id: "surdos", label: "Libras/CC", icon: Captions },
                  { id: "comunicacao", label: "Falar/CAA", icon: MessageSquareText },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[11px] font-semibold transition ${
                      active
                        ? "bg-[#FACC15] text-black"
                        : "text-[#D2CCC2] hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Conteúdo rolável da aba selecionada */}
            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {activeTab === "visao" && (
                <>
                  {/* Tamanho da Fonte */}
                  <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-4">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F4F0E8]">
                      <Type className="h-4 w-4 text-[#D9B26F]" aria-hidden="true" />
                      Tamanho do Texto ({prefs.fontScale}%)
                    </p>
                    <div className="mt-3 grid grid-cols-4 gap-2" role="group" aria-label="Tamanho da fonte">
                      {([100, 112, 125, 140] as const).map((scale) => (
                        <button
                          key={scale}
                          type="button"
                          aria-pressed={prefs.fontScale === scale}
                          onClick={() => updatePref("fontScale", scale, `Tamanho do texto ajustado para ${scale}%.`)}
                          className={`rounded-xl border py-2 text-xs font-bold transition ${
                            prefs.fontScale === scale
                              ? "border-[#FACC15] bg-[#FACC15] text-black"
                              : "border-white/15 bg-black/50 text-[#F4F0E8] hover:border-white/35"
                          }`}
                        >
                          {scale === 100 ? "Normal" : `${scale}%`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Controles de Visão e Leitura */}
                  <div className="space-y-2.5">
                    {(
                      [
                        {
                          key: "highContrast",
                          title: "Alto Contraste (WCAG AAA)",
                          desc: "Fundo preto puro, texto branco nítido e bordas amarelas sem transparência.",
                        },
                        {
                          key: "dyslexiaFont",
                          title: "Modo Dislexia & Leitura Clara",
                          desc: "Fonte sem serifa limpa, maior espaçamento entre letras e linhas.",
                        },
                        {
                          key: "readingGuide",
                          title: "Guia de Leitura (Régua)",
                          desc: "Faixa luminosa horizontal que acompanha o cursor para facilitar a leitura.",
                        },
                        {
                          key: "highlightLinks",
                          title: "Destacar Links e Foco",
                          desc: "Sublinha todos os links e reforça o contorno amarelo de foco por teclado.",
                        },
                        {
                          key: "reducedMotion",
                          title: "Pausar Animações e Efeitos",
                          desc: "Desliga grão de película, parallax, partículas e animações de rolagem.",
                        },
                      ] as const
                    ).map((item) => {
                      const checked = prefs[item.key];
                      return (
                        <button
                          key={item.key}
                          type="button"
                          role="switch"
                          aria-checked={checked}
                          onClick={() =>
                            updatePref(
                              item.key,
                              !checked,
                              `${item.title} ${!checked ? "ativado" : "desativado"}.`
                            )
                          }
                          className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition ${
                            checked
                              ? "border-[#FACC15]/70 bg-[#FACC15]/12"
                              : "border-white/12 bg-white/[0.03] hover:border-white/25"
                          }`}
                        >
                          <div>
                            <p className="text-sm font-semibold text-white">{item.title}</p>
                            <p className="mt-0.5 text-xs text-[#C2BDB4]">{item.desc}</p>
                          </div>
                          <span
                            className={`inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition ${
                              checked ? "bg-[#FACC15]" : "bg-white/20"
                            }`}
                            aria-hidden="true"
                          >
                            <span
                              className={`h-5 w-5 rounded-full bg-black transition-transform ${
                                checked ? "translate-x-5" : "translate-x-0"
                              }`}
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Modos de Daltonismo */}
                  <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-4">
                    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F4F0E8]">
                      <Ruler className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                      Filtros para Daltonismo & Visão de Cores
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2" role="group" aria-label="Filtro de daltonismo">
                      {(
                        [
                          { id: "none", label: "Cores Padrão" },
                          { id: "protanopia", label: "Protanopia (Vermelho)" },
                          { id: "deuteranopia", label: "Deuteranopia (Verde)" },
                          { id: "tritanopia", label: "Tritanopia (Azul)" },
                          { id: "achromatopsia", label: "Monocromático" },
                        ] as const
                      ).map((mode) => (
                        <button
                          key={mode.id}
                          type="button"
                          aria-pressed={prefs.colorBlind === mode.id}
                          onClick={() =>
                            updatePref("colorBlind", mode.id, `Filtro visual alterado para ${mode.label}.`)
                          }
                          className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                            prefs.colorBlind === mode.id
                              ? "border-[#38BDF8] bg-[#38BDF8]/20 text-white"
                              : "border-white/15 bg-black/50 text-[#D2CCC2] hover:border-white/35"
                          }`}
                        >
                          {mode.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activeTab === "voz" && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-4">
                    <h3 className="text-sm font-bold text-white">Leitor de Tela / Narração em Voz Alta (pt-BR)</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#C2BDB4]">
                      Ideal para pessoas cegas, com baixa visão ou dislexia. O portal também é 100% compatível com NVDA,
                      JAWS, VoiceOver e TalkBack.
                    </p>

                    {!ttsSupported ? (
                      <p className="mt-3 rounded-xl border border-amber-400/40 bg-amber-500/10 p-3 text-xs text-amber-200">
                        Este navegador não expõe síntese de voz (Web Speech API). Use seu leitor de tela nativo (NVDA,
                        VoiceOver ou TalkBack) — toda a semântica ARIA está ativa.
                      </p>
                    ) : (
                      <>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={readCurrentPage}
                            className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-amber-300"
                          >
                            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                            Ler Página Atual
                          </button>

                          {ttsState !== "idle" && (
                            <>
                              <button
                                type="button"
                                onClick={pauseOrResumeTts}
                                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3.5 py-2 text-xs font-semibold text-white hover:border-white/40"
                              >
                                {ttsState === "paused" ? (
                                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                                ) : (
                                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                                )}
                                {ttsState === "paused" ? "Retomar" : "Pausar"}
                              </button>

                              <button
                                type="button"
                                onClick={stopTts}
                                className="inline-flex items-center gap-1.5 rounded-full border border-red-400/50 bg-red-500/20 px-3.5 py-2 text-xs font-semibold text-red-100 hover:bg-red-500/30"
                              >
                                <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                                Parar
                              </button>
                            </>
                          )}
                        </div>

                        {ttsSnippet && (
                          <div className="mt-3 rounded-xl border border-[#FACC15]/35 bg-black/60 p-3 text-xs text-[#F4F0E8]">
                            <span className="font-bold uppercase tracking-wider text-[#FACC15]">Lendo agora: </span>
                            {ttsSnippet}
                          </div>
                        )}

                        <div className="mt-4">
                          <p className="text-xs font-semibold text-[#E0DBD2]">
                            Velocidade da narração: <strong className="text-[#FACC15]">{prefs.speechRate}x</strong>
                          </p>
                          <div className="mt-2 grid grid-cols-4 gap-2">
                            {[0.8, 1, 1.25, 1.5].map((rate) => (
                              <button
                                key={rate}
                                type="button"
                                aria-pressed={prefs.speechRate === rate}
                                onClick={() => updatePref("speechRate", rate, `Velocidade da voz definida para ${rate}x.`)}
                                className={`rounded-xl border py-1.5 text-xs font-bold ${
                                  prefs.speechRate === rate
                                    ? "border-[#FACC15] bg-[#FACC15] text-black"
                                    : "border-white/15 bg-black/50 text-[#F4F0E8]"
                                }`}
                              >
                                {rate}x
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Modo Ler ao Clicar ou Focar */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={prefs.readOnFocus}
                    onClick={() =>
                      updatePref(
                        "readOnFocus",
                        !prefs.readOnFocus,
                        `Modo ler ao clicar ou focar ${!prefs.readOnFocus ? "ativado" : "desativado"}.`
                      )
                    }
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                      prefs.readOnFocus
                        ? "border-[#FACC15]/70 bg-[#FACC15]/12"
                        : "border-white/12 bg-white/[0.03]"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">Ler automaticamente ao clicar ou focar (Tab)</p>
                      <p className="mt-1 text-xs text-[#C2BDB4]">
                        Ao clicar ou navegar pelo teclado em qualquer título, botão ou parágrafo, o app narra o texto em
                        português.
                      </p>
                    </div>
                    <span
                      className={`inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition ${
                        prefs.readOnFocus ? "bg-[#FACC15]" : "bg-white/20"
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className={`h-5 w-5 rounded-full bg-black transition-transform ${
                          prefs.readOnFocus ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </span>
                  </button>
                </div>
              )}

              {activeTab === "surdos" && (
                <div className="space-y-4">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={prefs.captions}
                    onClick={() =>
                      updatePref(
                        "captions",
                        !prefs.captions,
                        `Legendas visuais e alertas na tela ${!prefs.captions ? "ativados" : "desativados"}.`
                      )
                    }
                    className={`flex w-full items-center justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                      prefs.captions
                        ? "border-emerald-400/70 bg-emerald-500/12"
                        : "border-white/12 bg-white/[0.03]"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">Legendas Visuais (CC) & Descrição de Áudio</p>
                      <p className="mt-1 text-xs text-[#C2BDB4]">
                        Exibe legenda descritiva da abertura cinematográfica, mantém áudio silenciado e mostra alertas
                        visuais para cada ação.
                      </p>
                    </div>
                    <span
                      className={`inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition ${
                        prefs.captions ? "bg-emerald-400" : "bg-white/20"
                      }`}
                      aria-hidden="true"
                    >
                      <span
                        className={`h-5 w-5 rounded-full bg-black transition-transform ${
                          prefs.captions ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </span>
                  </button>

                  {/* VLibras Oficial */}
                  <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-4">
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
                        <Hand className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="flex-1">
                        <h3 className="text-sm font-bold text-white">Tradutor de Libras (VLibras Oficial)</h3>
                        <p className="mt-1 text-xs leading-relaxed text-[#C2BDB4]">
                          Ative o intérprete virtual oficial do Governo Brasileiro para traduzir textos do Arquivo MCU
                          para a Língua Brasileira de Sinais (Libras).
                        </p>
                        <button
                          type="button"
                          onClick={() => updatePref("vlibrasEnabled", true, "Carregando intérprete VLibras...")}
                          className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black hover:brightness-110"
                        >
                          <Hand className="h-3.5 w-3.5" aria-hidden="true" />
                          {vlibrasStatus === "ready"
                            ? "VLibras Ativo na Tela"
                            : vlibrasStatus === "loading"
                              ? "Carregando VLibras..."
                              : "Ativar Intérprete VLibras"}
                        </button>
                        {vlibrasStatus === "error" && (
                          <p className="mt-2 text-xs text-amber-300">
                            Não foi possível carregar o servidor externo do VLibras agora (verifique sua conexão ou
                            bloqueador de scripts). As legendas visuais continuam 100% disponíveis.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "comunicacao" && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-4">
                    <h3 className="text-sm font-bold text-white">
                      Prancha de Comunicação & Voz (Pessoas Mudas / Não-Oralizadas)
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#C2BDB4]">
                      Todo o site funciona 100% sem comandos de voz. Use o sintetizador abaixo para digitar uma frase e
                      falar em voz alta ou exibir em tela cheia para alguém ao seu lado.
                    </p>

                    <label htmlFor="caa-message-input" className="mt-3 block text-xs font-semibold text-[#D9B26F]">
                      Sua mensagem:
                    </label>
                    <textarea
                      id="caa-message-input"
                      rows={3}
                      value={caaText}
                      onChange={(e) => setCaaText(e.target.value)}
                      placeholder="Digite aqui o que deseja falar ou mostrar na tela..."
                      className="mt-1.5 w-full rounded-xl border border-white/20 bg-black/60 p-3 text-sm text-white placeholder:text-[#9A948A] focus:border-[#FACC15] focus:outline-none"
                    />

                    <div className="mt-3 flex flex-wrap gap-2">
                      {ttsSupported && (
                        <button
                          type="button"
                          disabled={!caaText.trim()}
                          onClick={() => speakText(caaText)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-amber-300 disabled:opacity-40"
                        >
                          <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Falar em Voz Alta
                        </button>
                      )}

                      <button
                        type="button"
                        disabled={!caaText.trim()}
                        onClick={() => setCaaFullscreen(true)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#FACC15] hover:text-[#FACC15] disabled:opacity-40"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Mostrar em Tela Grande
                      </button>

                      <button
                        type="button"
                        disabled={!caaText.trim()}
                        onClick={copyCaaMessage}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-3.5 py-2 text-xs font-semibold text-[#E0DBD2] hover:border-white/40 disabled:opacity-40"
                      >
                        {copiedCaa ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {copiedCaa ? "Copiado" : "Copiar"}
                      </button>
                    </div>
                  </div>

                  {/* Frases Rápidas (1 toque) */}
                  <div className="rounded-2xl border border-white/12 bg-white/[0.03] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#D9B26F]">Frases Rápidas (1 toque)</p>
                    <div className="mt-2.5 flex flex-col gap-2">
                      {QUICK_PHRASES.map((phrase) => (
                        <button
                          key={phrase}
                          type="button"
                          onClick={() => {
                            setCaaText(phrase);
                            if (ttsSupported) speakText(phrase);
                          }}
                          className="rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-left text-xs font-medium text-[#F4F0E8] transition hover:border-[#FACC15] hover:text-[#FACC15]"
                        >
                          {phrase}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Rodapé do painel */}
            <div className="flex items-center justify-between gap-3 border-t border-white/12 px-5 py-3.5">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-[#E0DBD2] hover:border-white/40 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Restaurar Padrão
              </button>

              <button
                type="button"
                onClick={closePanel}
                className="rounded-full bg-[#E62429] px-5 py-2 text-xs font-bold uppercase tracking-wider text-white hover:bg-red-500"
              >
                Concluir
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cartão em Tela Grande (CAA) para mostrar presencialmente */}
      {caaFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mensagem em tela grande"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black p-8 text-center"
        >
          <p className="max-w-4xl text-4xl font-bold leading-tight text-[#FACC15] sm:text-6xl">{caaText}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {ttsSupported && (
              <button
                type="button"
                onClick={() => speakText(caaText)}
                className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-6 py-3 text-sm font-bold uppercase tracking-wider text-black"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                Falar Novamente
              </button>
            )}
            <button
              type="button"
              onClick={() => setCaaFullscreen(false)}
              className="rounded-full border-2 border-white px-6 py-3 text-sm font-bold uppercase tracking-wider text-white"
            >
              Fechar Tela Grande
            </button>
          </div>
        </div>
      )}
    </>
  );
}
