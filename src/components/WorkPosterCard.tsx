import Image from "next/image";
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
  lancado: { label: "Lançado", cls: "bg-black/60 text-[#F4F0E8]/85 border-white/15" },
  "em-cartaz": {
    label: "Em Cartaz nos Cinemas",
    cls: "bg-[#E62429]/90 text-white border-red-400/50 shadow-[0_0_16px_rgba(230,36,41,0.55)]",
  },
  "estreia-iminente": {
    label: "Estreia Iminente",
    cls: "bg-[#E62429]/90 text-white border-red-400/50 shadow-[0_0_16px_rgba(230,36,41,0.55)]",
  },
  "em-pos-producao": { label: "Pós-Produção", cls: "bg-amber-500/20 text-amber-200 border-amber-400/35" },
  "em-filmagem": { label: "Em Filmagem", cls: "bg-sky-500/20 text-sky-200 border-sky-400/35" },
  confirmado: { label: "Confirmado", cls: "bg-violet-500/20 text-violet-200 border-violet-400/35" },
  "em-desenvolvimento": { label: "Fase 7 · Futuro", cls: "bg-[#FACC15]/20 text-amber-200 border-[#FACC15]/40" },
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
      className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#0E0E13]/80 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:border-[#D9B26F]/45 hover:shadow-[0_28px_70px_rgba(0,0,0,0.85)]"
    >
      <div
        className="relative aspect-[16/10] w-full overflow-hidden"
        style={{
          background: `radial-gradient(circle at 20% 20%, ${work.accentColor}55 0%, transparent 55%), radial-gradient(circle at 85% 80%, ${work.secondaryColor}45 0%, transparent 55%), linear-gradient(155deg, #0d0d12 0%, #070709 100%)`,
        }}
      >
        {work.liveBackdropUrl || work.livePosterUrl ? (
          <Image
            src={work.liveBackdropUrl || work.livePosterUrl!}
            alt={`Cena oficial de ${work.title}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            quality={70}
            className="object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col justify-between p-4">
            <div className="flex items-center justify-between">
              <span className="rounded bg-black/55 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F4F0E8]/85">
                Fase {work.phase} · {FORMAT_BADGE[work.format]}
              </span>
              {orderBadge && (
                <span className="font-cinema text-2xl leading-none text-white/35 group-hover:text-[#D9B26F]">
                  {orderBadge}
                </span>
              )}
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/65">{work.timelineYear}</p>
              <p className="mt-1 line-clamp-2 font-cinema text-3xl leading-[0.98] text-[#F4F0E8]">
                {work.title}
              </p>
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E13] via-transparent to-black/35" />

        <div className="absolute bottom-3 left-3 flex flex-wrap items-center gap-1.5">
          <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold backdrop-blur-sm ${statusInfo.cls}`}>
            {statusInfo.label}
          </span>
          {work.liveVoteAverage ? (
            <span className="inline-flex items-center gap-1 rounded-full border border-[#D9B26F]/35 bg-black/70 px-2 py-0.5 text-[10px] font-semibold text-[#D9B26F]">
              <Sparkles className="h-2.5 w-2.5" />
              {work.liveVoteAverage}
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9B26F]">
            Fase {work.phase} · {FORMAT_BADGE[work.format]}
          </p>
          <h3 className="mt-1 font-cinema text-2xl tracking-wide text-[#F4F0E8] transition group-hover:text-[#D9B26F]">
            {work.title}
          </h3>
          <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#B4AFA6]">{work.summary60s}</p>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-[#9A948A]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#E62429]" />
            {work.releaseDate.slice(0, 4)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#D9B26F]" />
            {work.runtime}
          </span>
        </div>
      </div>
    </Link>
  );
}
