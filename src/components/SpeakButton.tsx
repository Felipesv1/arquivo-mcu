"use client";

import { useEffect, useState } from "react";
import { Square, Volume2 } from "lucide-react";

interface SpeakButtonProps {
  text: string;
  label?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Botão de leitura em voz alta (Web Speech API em pt-BR) para pessoas cegas,
 * com baixa visão, dislexia ou usuários que preferem ouvir o conteúdo.
 */
export function SpeakButton({
  text,
  label = "Ouvir resumo",
  compact = false,
  className = "",
}: SpeakButtonProps) {
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSupported(false);
    }
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!supported) return null;

  const handleToggle = () => {
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }

    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    const savedRate = Number(document.documentElement.dataset.a11ySpeechRate || "1");
    utterance.rate = Number.isFinite(savedRate) && savedRate >= 0.6 && savedRate <= 2 ? savedRate : 1;

    const voices = synth.getVoices();
    const ptVoice = voices.find((v) => v.lang.toLowerCase().startsWith("pt"));
    if (ptVoice) utterance.voice = ptVoice;

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={speaking}
      aria-label={speaking ? "Parar leitura em voz alta" : label}
      className={`inline-flex items-center gap-1.5 rounded-full border transition ${
        speaking
          ? "border-[#FACC15] bg-[#FACC15]/20 text-[#FACC15]"
          : "border-white/20 bg-black/50 text-[#F4F0E8] hover:border-[#D9B26F] hover:text-[#D9B26F]"
      } ${compact ? "px-3 py-1.5 text-[11px] font-semibold" : "px-4 py-2 text-xs font-semibold"} ${className}`}
    >
      {speaking ? (
        <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
      ) : (
        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{speaking ? "Parar leitura" : label}</span>
    </button>
  );
}
