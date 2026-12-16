"use client";

import { useEffect } from "react";

/**
 * Motor global leve de parallax cinematográfico:
 * executa apenas durante a rolagem em telas desktop (>= 860px) para evitar
 * trabalho desnecessário de Style/Layout na hidratação inicial do celular.
 */
export function ParallaxEngine() {
  useEffect(() => {
    const isDisabled = () =>
      window.innerWidth < 860 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.a11yReducedMotion === "true";

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const arts = document.querySelectorAll<HTMLElement>(".cine-art[data-parallax]");
      if (isDisabled()) {
        for (const art of arts) art.style.transform = "";
        return;
      }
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

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("a11y-prefs-changed", onScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("a11y-prefs-changed", onScroll);
    };
  }, []);

  return null;
}
