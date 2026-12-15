"use client";

import { useEffect, useState } from "react";

export interface ScrollChapter {
  id: string;
  label: string;
  accent: string;
}

interface SagaScrollRailProps {
  chapters: ScrollChapter[];
}

/**
 * Barra superior da Linha do Tempo Sagrada + Navegador lateral flutuante por capítulos.
 * Atualização consolidada por requestAnimationFrame para zero travamento na rolagem.
 */
export function SagaScrollRail({ chapters }: SagaScrollRailProps) {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState(chapters[0]?.id || "");

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(ratio);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const sectionEls = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -50% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sectionEls.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
    };
  }, [chapters]);

  return (
    <>
      {/* Feixe superior de progresso das Joias do Infinito -> Multiverso -> Gene-X */}
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-[60] h-[3px] bg-white/5"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#E62429] via-[#F5C451] via-[#10B981] via-[#38BDF8] to-[#FACC15] shadow-[0_0_14px_rgba(245,196,81,0.8)]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Navegador flutuante por capítulos (apenas telas largas) */}
      <nav
        aria-label="Capítulos da página"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2 rounded-2xl border border-white/10 bg-[#06070A]/80 p-2.5 backdrop-blur-xl 2xl:flex"
      >
        {chapters.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className="group flex items-center justify-end gap-2.5 py-0.5 text-right"
              aria-current={isActive ? "true" : undefined}
            >
              <span
                className={`text-[10px] font-bold uppercase tracking-[0.18em] transition ${
                  isActive
                    ? "text-white opacity-100"
                    : "text-slate-400 opacity-60 group-hover:text-white group-hover:opacity-100"
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`h-2.5 w-2.5 rounded-full border transition-all ${
                  isActive ? "scale-125 border-white shadow-[0_0_12px_currentColor]" : "border-white/30 bg-white/15"
                }`}
                style={{
                  backgroundColor: isActive ? chapter.accent : undefined,
                  color: chapter.accent,
                }}
              />
            </a>
          );
        })}
      </nav>
    </>
  );
}
