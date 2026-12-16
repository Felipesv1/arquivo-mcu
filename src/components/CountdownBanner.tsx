"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarClock } from "lucide-react";
import type { McuWork } from "@/types/mcu";

export type CountdownPremiere = Pick<
  McuWork,
  "slug" | "title" | "phase" | "displayDate" | "releaseDate" | "summary60s" | "livePosterUrl"
>;

interface CountdownBannerProps {
  premiere: CountdownPremiere;
  isLiveApi?: boolean;
}

function getTimeLeft(targetIso: string) {
  const target = new Date(`${targetIso}T00:00:00-03:00`).getTime();
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function CountdownBanner({ premiere }: CountdownBannerProps) {
  const [time, setTime] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    setTime(getTimeLeft(premiere.releaseDate));
    const id = setInterval(() => {
      setTime(getTimeLeft(premiere.releaseDate));
    }, 1000);
    return () => clearInterval(id);
  }, [premiere.releaseDate]);

  return (
    <div className="cine-panel overflow-hidden">
      <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          {premiere.livePosterUrl && (
            <div className="relative h-48 w-32 shrink-0 overflow-hidden rounded-2xl border border-white/15 shadow-[0_18px_48px_rgba(0,0,0,0.85)] sm:h-56 sm:w-40">
              <Image
                src={premiere.livePosterUrl}
                alt={`Pôster de ${premiere.title}`}
                fill
                sizes="160px"
                quality={72}
                className="object-cover"
              />
            </div>
          )}

          <div className="max-w-xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.28em] text-[#FF5A5F]">
              Próxima Grande Estreia · Fase {premiere.phase}
            </span>

            <h3 className="mt-2 font-cinema text-4xl tracking-wide text-[#F4F0E8] sm:text-6xl">
              {premiere.title}
            </h3>
            <p className="mt-2 flex items-center gap-2 text-sm font-medium text-[#D9B26F]">
              <CalendarClock className="h-4 w-4" />
              Nos cinemas em {premiere.displayDate}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#B4AFA6]">{premiere.summary60s}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/obras/${premiere.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#E62429] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:-translate-y-0.5 hover:bg-red-500"
              >
                Ver Dossiê Completo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/proximos-lancamentos"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F4F0E8] transition hover:border-[#D9B26F] hover:text-[#D9B26F]"
              >
                Calendário de Estreias
              </Link>
            </div>
          </div>
        </div>

        {/* Contagem regressiva limpa e acessível (sem aria-live por segundo para não travar leitores de tela) */}
        <div
          className="grid shrink-0 grid-cols-4 gap-2.5 sm:gap-3.5"
          role="timer"
          aria-label={
            time
              ? `Contagem regressiva para ${premiere.title}: faltam ${time.days} dias, ${time.hours} horas e ${time.minutes} minutos`
              : `Contagem regressiva para ${premiere.title}`
          }
        >
          {[
            { label: "Dias", value: time ? String(time.days).padStart(2, "0") : "--" },
            { label: "Horas", value: time ? String(time.hours).padStart(2, "0") : "--" },
            { label: "Min", value: time ? String(time.minutes).padStart(2, "0") : "--" },
            { label: "Seg", value: time ? String(time.seconds).padStart(2, "0") : "--" },
          ].map((slot) => (
            <div
              key={slot.label}
              className="flex min-w-[68px] flex-col items-center justify-center rounded-2xl border border-white/12 bg-black/55 px-2.5 py-4 backdrop-blur-md sm:min-w-[84px]"
            >
              <span className="font-cinema text-4xl leading-none text-[#F4F0E8] sm:text-5xl">{slot.value}</span>
              <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B8B2A8]">
                {slot.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
