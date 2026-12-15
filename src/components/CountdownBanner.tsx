"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarClock, Flame, Radio } from "lucide-react";
import type { McuWork } from "@/types/mcu";

interface CountdownBannerProps {
  premiere: McuWork;
  isLiveApi?: boolean;
}

function getTimeLeft(targetIso: string) {
  const target = new Date(`${targetIso}T00:00:00-03:00`).getTime();
  const diff = Math.max(0, target - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, reached: diff === 0 };
}

export function CountdownBanner({ premiere, isLiveApi }: CountdownBannerProps) {
  const [time, setTime] = useState(() => getTimeLeft(premiere.releaseDate));

  useEffect(() => {
    const id = setInterval(() => {
      setTime(getTimeLeft(premiere.releaseDate));
    }, 1000);
    return () => clearInterval(id);
  }, [premiere.releaseDate]);

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-white/15 p-6 sm:p-8"
      style={{
        background: `radial-gradient(circle at 85% 20%, ${premiere.accentColor}40 0%, transparent 55%), linear-gradient(135deg, #0c1220 0%, #07090f 100%)`,
      }}
    >
      <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          {premiere.livePosterUrl && (
            <div className="relative h-48 w-32 shrink-0 overflow-hidden rounded-2xl border border-white/20 shadow-[0_16px_40px_rgba(0,0,0,0.75)] sm:h-56 sm:w-40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={premiere.livePosterUrl}
                alt={`Pôster oficial de ${premiere.title}`}
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E62429]/50 bg-[#E62429]/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-red-200">
                <Flame className="h-3.5 w-3.5 text-[#E62429]" />
                Próximo Grande Capítulo • Fase {premiere.phase}
              </span>
              {isLiveApi && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                  <Radio className="h-3 w-3 animate-pulse" />
                  API MCU Ao Vivo
                </span>
              )}
            </div>

            <h2 className="mt-4 font-cinema text-4xl tracking-wide text-white sm:text-6xl">
              {premiere.title}
            </h2>
            <p className="mt-2 flex items-center gap-2 text-sm font-medium text-[#F5C451]">
              <CalendarClock className="h-4 w-4" />
              Data oficial (API): {premiere.releaseDate} • {premiere.displayDate}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{premiere.summary60s}</p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={`/obras/${premiere.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#E62429] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-red-500"
              >
                Ver dossiê completo
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/proximos-lancamentos"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-100 transition hover:bg-white/15"
              >
                Calendário Completo
              </Link>
            </div>
          </div>
        </div>

        {/* Relógio ao vivo */}
        <div className="grid shrink-0 grid-cols-4 gap-2.5 sm:gap-3.5" aria-live="polite">
          {[
            { label: "Dias", value: time.days },
            { label: "Horas", value: time.hours },
            { label: "Min", value: time.minutes },
            { label: "Seg", value: time.seconds },
          ].map((slot) => (
            <div
              key={slot.label}
              className="flex min-w-[68px] flex-col items-center justify-center rounded-2xl border border-white/15 bg-black/60 px-2.5 py-4 backdrop-blur-md sm:min-w-[84px]"
            >
              <span className="font-cinema text-4xl leading-none text-white sm:text-5xl">
                {String(slot.value).padStart(2, "0")}
              </span>
              <span className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                {slot.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
