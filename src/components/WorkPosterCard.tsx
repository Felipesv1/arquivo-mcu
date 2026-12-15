import Link from "next/link";
import { Calendar, Clock, Sparkles } from "lucide-react";
import type { McuWork } from "@/types/mcu";

const FORMAT_BADGE: Record<McuWork["format"], string> = {
  filme: "Filme",
  serie: "Série Disney+",
  especial: "Especial",
  animacao: "Animação",
};

const STATUS_BADGE: Record<McuWork["status"], { label: string; cls: string }> = {
  lancado: { label: "Lançado", cls: "bg-white/10 text-slate-200 border-white/15" },
  "estreia-iminente": {
    label: "Estreia Iminente",
    cls: "bg-[#E62429]/90 text-white border-red-400/50 shadow-[0_0_16px_rgba(230,36,41,0.6)]",
  },
  "em-pos-producao": { label: "Pós-Produção", cls: "bg-amber-500/20 text-amber-200 border-amber-400/40" },
  "em-filmagem": { label: "Em Filmagem", cls: "bg-sky-500/20 text-sky-200 border-sky-400/40" },
  confirmado: { label: "Confirmado", cls: "bg-violet-500/20 text-violet-200 border-violet-400/40" },
  "em-desenvolvimento": { label: "Fase 7 • Futuro", cls: "bg-fuchsia-500/20 text-fuchsia-200 border-fuchsia-400/40" },
};

interface WorkPosterCardProps {
  work: McuWork;
  orderBadge?: string;
}

export function WorkPosterCard({ work, orderBadge }: WorkPosterCardProps) {
  const statusInfo = STATUS_BADGE[work.status];

  return (
    <Link
      href={`/obras/${work.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D1017] transition duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
    >
      {/* Arte de Pôster Cinematográfico (TMDB HD quando ativo ou Pôster IMAX vetorial dedicado) */}
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{
          background: `radial-gradient(circle at 20% 20%, ${work.accentColor}66 0%, transparent 55%), radial-gradient(circle at 85% 80%, ${work.secondaryColor}55 0%, transparent 55%), linear-gradient(155deg, #0b0f19 0%, #050609 100%)`,
        }}
      >
        {work.liveBackdropUrl || work.livePosterUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={work.liveBackdropUrl || work.livePosterUrl}
            alt={`Pôster de ${work.title}`}
            className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-95"
            loading="lazy"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-4">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-2xl"
              style={{ backgroundColor: `${work.accentColor}40` }}
            />
            <div className="flex items-center justify-between">
              <span className="rounded bg-black/55 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/85 backdrop-blur-sm">
                Fase {work.phase} • {FORMAT_BADGE[work.format]}
              </span>
              {orderBadge && (
                <span className="font-cinema text-2xl leading-none text-white/40 group-hover:text-[#F5C451]">
                  {orderBadge}
                </span>
              )}
            </div>

            <div className="relative z-10">
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/65">{work.timelineYear}</p>
              <p className="mt-1 line-clamp-2 font-cinema text-3xl leading-[0.98] text-white drop-shadow">
                {work.title}
              </p>
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D1017] via-transparent to-black/30" />

        <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusInfo.cls}`}>
            {statusInfo.label}
          </span>
          {work.liveVoteAverage ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-black/70 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
              <Sparkles className="h-2.5 w-2.5" />
              {work.liveVoteAverage}
            </span>
          ) : null}
        </div>
      </div>

      {/* Resumo editorial */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="font-cinema text-2xl tracking-wide text-white transition group-hover:text-[#F5C451]">
            {work.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-300">{work.summary60s}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#E62429]" />
            {work.releaseDate.slice(0, 4)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-sky-400" />
            {work.runtime}
          </span>
        </div>
      </div>
    </Link>
  );
}
