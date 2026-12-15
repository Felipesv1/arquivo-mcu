"use client";

import { useEffect, useRef, useState } from "react";

export type RevealVariant =
  | "fade-up"
  | "portal"
  | "bifrost"
  | "multiverse"
  | "claw-slash"
  | "cerebro";

interface CinematicRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}

/**
 * Revelação cinematográfica guiada pela rolagem (IntersectionObserver).
 * - Preserva 100% do HTML no SSR para SEO/IAs.
 * - Aplica efeitos temáticos Marvel/X-Men apenas quando entra na tela.
 * - Respeita prefers-reduced-motion automaticamente.
 */
export function CinematicReveal({
  children,
  variant = "fade-up",
  delayMs = 0,
  className = "",
}: CinematicRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    setMounted(true);
    const el = ref.current;
    if (!el) return;

    // Se já estiver dentro ou acima da viewport na carga inicial, mostra imediatamente
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -48px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const showClaws = variant === "claw-slash" && visible && mounted;
  const showPortalHalo = variant === "portal" && visible && mounted;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delayMs}ms` : "0ms" }}
      className={`relative ${
        mounted ? `reveal-ready reveal-${variant} ${visible ? "reveal-visible" : ""}` : ""
      } ${className}`}
    >
      {/* Brilho sutil das 3 garras de Adamantium ao revelar seções X-Men/Wolverine */}
      {showClaws && (
        <div
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-3xl"
          aria-hidden="true"
        >
          <span className="claw-slash-line absolute left-1/4 top-0 h-[160%] w-[2px] bg-gradient-to-b from-transparent via-amber-300 to-transparent shadow-[0_0_16px_#FACC15]" />
          <span
            className="claw-slash-line absolute left-[30%] top-0 h-[160%] w-[2.5px] bg-gradient-to-b from-transparent via-white to-transparent shadow-[0_0_20px_#38BDF8]"
            style={{ animationDelay: "70ms" }}
          />
          <span
            className="claw-slash-line absolute left-[35%] top-0 h-[160%] w-[2px] bg-gradient-to-b from-transparent via-amber-300 to-transparent shadow-[0_0_16px_#FACC15]"
            style={{ animationDelay: "140ms" }}
          />
        </div>
      )}

      {/* Halo místico sutil estilo Sling Ring do Doutor Estranho */}
      {showPortalHalo && (
        <div
          className="pointer-events-none absolute -inset-px z-0 rounded-3xl bg-[radial-gradient(circle_at_top_right,rgba(245,196,81,0.18),transparent_45%)]"
          aria-hidden="true"
        />
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
