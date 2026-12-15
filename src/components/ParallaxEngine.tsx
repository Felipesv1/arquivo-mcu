"use client";

import { useEffect } from "react";

/**
 * Motor global leve de parallax cinematográfico (mesma técnica do Barbearia Braga):
 * move suavemente todas as imagens `.cine-art` conforme a posição da seção na viewport.
 * Desliga automaticamente quando `prefers-reduced-motion: reduce` está ativo.
 */
export function ParallaxEngine() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const arts = document.querySelectorAll<HTMLElement>(".cine-art[data-parallax]");
      const vh = window.innerHeight || 1;
      for (const art of arts) {
        const parent = art.parentElement;
        if (!parent) continue;
        const rect = parent.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const offset = (rect.top + rect.height / 2 - vh / 2) / vh;
        const strength = Number(art.dataset.parallax || "56");
        art.style.transform = `translate3d(0, ${(offset * -strength).toFixed(1)}px, 0) scale(1.08)`;
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
