"use client";

import { useState } from "react";
import { Eye, EyeOff, Sparkles } from "lucide-react";
import type { PostCreditScene } from "@/types/mcu";

export function PostCreditsSection({ scenes }: { scenes: PostCreditScene[] }) {
  const [revealed, setRevealed] = useState(false);

  if (scenes.length === 0) return null;

  return (
    <section className="cine-panel !border-[#D9B26F]/30">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#D9B26F]">
            <Sparkles className="h-3.5 w-3.5" />
            Cenas Pós-Créditos Explicadas
          </p>
          <h2 className="mt-1 font-editorial text-2xl text-[#F4F0E8] sm:text-3xl">
            {scenes.length} {scenes.length === 1 ? "Cena Extra" : "Cenas Extras"}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setRevealed((v) => !v)}
          className="inline-flex items-center gap-2 rounded-full border border-[#D9B26F]/45 bg-[#D9B26F]/15 px-4 py-2 text-xs font-semibold text-[#D9B26F] transition hover:bg-[#D9B26F]/25"
        >
          {revealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          {revealed ? "Ocultar Spoilers" : "Revelar Pós-Créditos"}
        </button>
      </div>

      {revealed ? (
        <div className="mt-5 space-y-4">
          {scenes.map((scene, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-black/45 p-4">
              <span className="rounded bg-[#E62429]/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-200">
                {scene.type}
              </span>
              <h3 className="mt-2 text-base font-bold text-[#F4F0E8]">{scene.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#D2CCC2]">{scene.explanation}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-4 rounded-2xl border border-dashed border-white/15 bg-black/30 p-4 text-xs text-[#9A948A]">
          Protegido contra spoilers. Clique em <strong className="text-[#F4F0E8]">&ldquo;Revelar Pós-Créditos&rdquo;</strong> para ver as conexões ocultas desta obra com o resto do MCU.
        </p>
      )}
    </section>
  );
}
