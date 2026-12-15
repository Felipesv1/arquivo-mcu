"use client";

import { useState } from "react";
import { Eye, EyeOff, Sparkles } from "lucide-react";
import type { PostCreditScene } from "@/types/mcu";

export function PostCreditsSection({ scenes }: { scenes: PostCreditScene[] }) {
  const [revealed, setRevealed] = useState(false);

  if (scenes.length === 0) return null;

  return (
    <section className="rounded-2xl border border-amber-400/25 bg-[#0D1017] p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#F5C451]">
            <Sparkles className="h-3.5 w-3.5" />
            Cenas Pós-Créditos Explicadas
          </p>
          <h2 className="mt-1 font-cinema text-3xl text-white">
            {scenes.length} {scenes.length === 1 ? "Cena Extra" : "Cenas Extras"}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setRevealed((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-500/25"
        >
          {revealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          {revealed ? "Ocultar Spoilers" : "Revelar Pós-Créditos"}
        </button>
      </div>

      {revealed ? (
        <div className="mt-5 space-y-4">
          {scenes.map((scene, i) => (
            <div key={i} className="rounded-xl border border-white/10 bg-black/40 p-4">
              <span className="rounded bg-[#E62429]/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-300">
                {scene.type}
              </span>
              <h3 className="mt-2 text-base font-bold text-white">{scene.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-300">{scene.explanation}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-4 rounded-xl border border-dashed border-white/15 bg-black/30 p-4 text-xs text-slate-400">
          Conteúdo protegido contra spoilers. Clique em <strong>&ldquo;Revelar Pós-Créditos&rdquo;</strong> para ler as
          conexões ocultas desta obra com os próximos capítulos do MCU.
        </p>
      )}
    </section>
  );
}
